// Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom (Mar 2026 Format)
// Übungssatz 02 · Wissenschaft, Recht & Kultur
// 100% original official-length exam: 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen
// Themes: Epistemology & expertise, environmental law, modern German literature, civic institutions

export const MOCK_C2_02 = {
  id: 'c2-02',
  level: 'c2',
  title: 'Übungssatz 02 · Wissenschaft, Recht & Kultur',

  // ===========================================================================
  // MODUL HÖREN · 35 Minuten (+ 3 Minuten Übertragungszeit) · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 35,
    transferMin: 3,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Radiobeiträge (1× · 5 Clips × 3 Ja/Nein = 15 Items)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Radiobeiträge',
        plays: 1,
        preReadSec: 20,
        directionsDe:
          'Sie hören fünf Ausschnitte aus Radiosendungen. Sie hören jeden Ausschnitt nur EINMAL. Entscheiden Sie beim Hören, ob die jeweils drei Aussagen zutreffen (Ja) oder nicht zutreffen (Nein). Lesen Sie zunächst das Beispiel.',
        beispiel: [
          {
            num: '0',
            format: 'jn',
            prompt:
              'Die meisten deutschen Universitätsbibliotheken verzichten inzwischen vollständig auf gedruckte Fachzeitschriften.',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
          },
        ],
        clips: [
          // Beitrag 1 · Replikationskrise und Preprint-Server (Items 1–3)
          {
            label: 'Beitrag 1',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Kaum ein Schlagwort hat die empirische Forschung im vergangenen Jahrzehnt stärker verunsichert als die sogenannte Replikationskrise. Während Vorabdruck-Plattformen Ergebnisse binnen Stunden weltweit zugänglich machen, bleibt die Überprüfung älterer Studien oft auf der Strecke. Martin Breuer hat mit Wissenschaftsforschern gesprochen.',
                marks: [
                  ['Replikationskrise', 'clue'],
                  ['Vorabdruck-Plattformen Ergebnisse binnen Stunden weltweit zugänglich machen', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Auf den ersten Blick scheinen Preprint-Server das klassische Begutachtungsverfahren aus den Angeln zu heben. Tatsächlich ersetzen sie das anonyme Peer-Review aber keineswegs: Sie schalten lediglich eine offene Diskussionsphase vor, bevor ein Manuskript – oft Monate später – in einer begutachteten Fachzeitschrift erscheint. Nur eine verschwindend kleine Minderheit neuer Journale experimentiert überhaupt damit, Gutachten ganz durch öffentliche Kommentare abzulösen.',
                marks: [
                  ['scheinen Preprint-Server das klassische Begutachtungsverfahren aus den Angeln zu heben', 'trap'],
                  ['ersetzen sie das anonyme Peer-Review aber keineswegs', 'answer'],
                  ['verschwindend kleine Minderheit neuer Journale', 'trap'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Weitaus zäher hält sich das Anreizproblem bei Wiederholungsstudien. Zwar verpflichten große Förderorganisationen inzwischen nahezu alle Projektteams dazu, Rohdaten und Auswertungsskripte offen zu hinterlegen. Doch im Wettbewerb um Professuren und renommierte Titelblätter zählen nach wie vor spektakuläre Erstbefunde, während gründliche Nachprüfungen selten akademische Lorbeeren einbringen.',
                marks: [
                  ['verpflichten große Förderorganisationen inzwischen nahezu alle Projektteams', 'clue'],
                  ['zählen nach wie vor spektakuläre Erstbefunde, während gründliche Nachprüfungen selten akademische Lorbeeren einbringen', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Voreilig wäre es allerdings, hinter jeder gescheiterten Replikation sofort vorsätzliche Fälschung zu wittern. Weit häufiger geben zu klein geratene Stichproben, leicht veränderte Laborbedingungen oder stillschweigend vorausgesetzte kulturelle Rahmenfaktoren den Ausschlag dafür, dass ein Effekt im zweiten Anlauf verblasst.',
                marks: [
                  ['Voreilig wäre es allerdings, hinter jeder gescheiterten Replikation sofort vorsätzliche Fälschung zu wittern.', 'answer'],
                  ['zu klein geratene Stichproben, leicht veränderte Laborbedingungen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'jn',
                prompt:
                  'Vorabdruck-Plattformen haben das herkömmliche Begutachtungsverfahren in der Wissenschaft inzwischen weitgehend abgelöst.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Schein-vs.-Realität-Falle',
                  en: 'Appearance-vs.-reality trap',
                  ne: 'देखिने र वास्तविकता बीचको जाल',
                },
                evidence:
                  'Tatsächlich ersetzen sie das anonyme Peer-Review aber keineswegs: Sie schalten lediglich eine offene Diskussionsphase vor',
                explain: {
                  en: 'The opening phrase sounds dramatic (“aus den Angeln zu heben”), but it starts with “Auf den ersten Blick scheinen…” and is immediately overturned by “keineswegs”: preprints only add an open discussion phase before peer review.',
                  ne: 'सुरुमा „aus den Angeln zu heben“ सुन्दा हो जस्तो लाग्छ, तर लगत्तै „keineswegs“ भनेर खण्डन गरिएको छ — प्रिप्रिन्टले पियर-रिभ्यु हटाएको होइन, अगाडि खुला बहस थपेको मात्र हो।',
                },
              },
              {
                num: 2,
                format: 'jn',
                prompt:
                  'Obwohl Geldgeber offene Forschungsdaten verlangen, bringen Nachprüfungen bestehender Studien für die eigene Laufbahn meist wenig Anerkennung.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Idiomatische Paraphrase-Falle',
                  en: 'Idiom-to-plain paraphrase trap',
                  ne: 'टुक्का र फरक शब्दको जाल',
                },
                evidence:
                  'während gründliche Nachprüfungen selten akademische Lorbeeren einbringen',
                explain: {
                  en: 'The report contrasts funding mandates for open raw data with career reality: “selten akademische Lorbeeren einbringen” (= rarely win academic prestige) matches “wenig Anerkennung für die eigene Laufbahn”.',
                  ne: 'दाताहरूले खुला डाटा मागे पनि „selten akademische Lorbeeren einbringen“ (करियरमा कम प्रतिष्ठा मिल्नु) ले प्रश्नको भनाइसँग ठ्याक्कै मेल खान्छ।',
                },
              },
              {
                num: 3,
                format: 'jn',
                prompt:
                  'Lässt sich eine Studie nicht erfolgreich wiederholen, deutet dies nach Ansicht der Fachleute in den meisten Fällen auf bewusste Manipulation hin.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Häufigkeits-Umkehr-Falle',
                  en: 'Frequency-reversal trap',
                  ne: 'धेरै र थोरै उल्ट्याउने जाल',
                },
                evidence:
                  'Voreilig wäre es allerdings, hinter jeder gescheiterten Replikation sofort vorsätzliche Fälschung zu wittern. Weit häufiger geben zu klein geratene Stichproben',
                explain: {
                  en: 'The reporter warns that blaming deliberate fraud (“vorsätzliche Fälschung”) is hasty; far more often, tiny samples, changed lab settings, or hidden context factors cause a result not to repeat.',
                  ne: 'रिपोर्टरले हरेक असफल दोहोरिँदो अध्ययनलाई जानीजानी गरिएको झूट भन्नु हतार हुने बताउँछन् — धेरैजसो सानो नमुना वा फेरिएको परिस्थितिले यस्तो हुन्छ।',
                },
              },
            ],
          },

          // Beitrag 2 · Verbandsklagerecht im Umweltrecht (Items 4–6)
          {
            label: 'Beitrag 2',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn neue Stromtrassen, Windparks oder Bahnstrecken Jahre hinter dem Zeitplan liegen, gerät rasch ein Schuldiger ins Visier: das Klagerecht von Umweltverbänden. Doch hält diese Kritik einer nüchternen Bestandsaufnahme vor Gericht stand? Katja Lorenz berichtet.',
                marks: [
                  ['gerät rasch ein Schuldiger ins Visier: das Klagerecht von Umweltverbänden', 'trap'],
                  ['hält diese Kritik einer nüchternen Bestandsaufnahme vor Gericht stand?', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Wer die jüngste Auswertung der Verwaltungsgerichte durchsieht, erlebt eine kleine Ernüchterung für die Verfechter schneller Einschnitte. Nicht die vergleichsweise überschaubare Zahl der Verbandsklagen bremst Großprojekte am stärksten aus, sondern mangelhafte Planungsunterlagen, fehlende Fachkräfte in den Genehmigungsbehörden und politische Kurswechsel während laufender Verfahren.',
                marks: [
                  ['Nicht die vergleichsweise überschaubare Zahl der Verbandsklagen bremst Großprojekte am stärksten aus', 'answer'],
                  ['mangelhafte Planungsunterlagen, fehlende Fachkräfte in den Genehmigungsbehörden', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Zudem kursiert in der Debatte häufig das Zerrbild, jeder lokale Verein könne nach Belieben gegen private Bauvorhaben vor Gericht ziehen. Tatsächlich steht dieses Instrument ausschließlich staatlich anerkannten Vereinigungen offen – und auch dort greift es allein bei klar umrissenen Verfahren mit erheblichen Umweltauswirkungen.',
                marks: [
                  ['Zerrbild, jeder lokale Verein könne nach Belieben gegen private Bauvorhaben vor Gericht ziehen', 'trap'],
                  ['ausschließlich staatlich anerkannten Vereinigungen offen', 'answer'],
                  ['allein bei klar umrissenen Verfahren mit erheblichen Umweltauswirkungen', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Staatsrechtler geben überdies zu bedenken, dass der nationale Gesetzgeber hier gar nicht nach Gutdünken kürzen darf. Wer den gerichtlichen Rechtsschutz für Naturbelange zu drastisch stutzt, gerät unweigerlich in Konflikt mit der völkerrechtlich verbindlichen Aarhus-Konvention und der Rechtsprechung des Europäischen Gerichtshofs.',
                marks: [
                  ['Wer den gerichtlichen Rechtsschutz für Naturbelange zu drastisch stutzt', 'clue'],
                  ['unweigerlich in Konflikt mit der völkerrechtlich verbindlichen Aarhus-Konvention und der Rechtsprechung des Europäischen Gerichtshofs', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'jn',
                prompt:
                  'Gerichtsdaten legen nahe, dass Planungsmängel und Personalengpässe Großprojekte stärker verzögern als Klagen von Umweltverbänden.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Ursachen-Gewichtungs-Falle',
                  en: 'Cause-weighting trap',
                  ne: 'मुख्य कारण छुट्ट्याउने जाल',
                },
                evidence:
                  'Nicht die vergleichsweise überschaubare Zahl der Verbandsklagen bremst Großprojekte am stärksten aus, sondern mangelhafte Planungsunterlagen, fehlende Fachkräfte',
                explain: {
                  en: 'Court data contradict the popular blame game: flawed plans, staff shortages at licensing offices, and political U-turns slow big projects down far more than NGO lawsuits.',
                  ne: 'अदालतको तथ्याङ्कले वातावरणीय संस्थाको मुद्दाभन्दा कमजोर योजना र कर्मचारी अभावले ठूला आयोजना बढी रोक्ने देखाउँछ।',
                },
              },
              {
                num: 5,
                format: 'jn',
                prompt:
                  'Nach geltendem Recht darf jede beliebige örtliche Bürgerinitiative gegen private Bauprojekte klagen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Zerrbild-Widerlegungs-Falle',
                  en: 'Caricature-rebuttal trap',
                  ne: 'गलत धारणा खण्डनको जाल',
                },
                evidence:
                  'Tatsächlich steht dieses Instrument ausschließlich staatlich anerkannten Vereinigungen offen – und auch dort greift es allein bei klar umrissenen Verfahren',
                explain: {
                  en: 'The reporter calls that claim a distortion (“Zerrbild”): only state-recognized associations have standing, and strictly in defined cases with major environmental impact.',
                  ne: 'रिपोर्टरले यसलाई गलत चित्रण („Zerrbild“) भन्दै राज्यबाट मान्यता पाएका संस्थाले मात्र तोकिएका ठूला वातावरणीय मुद्दामा जान पाउने स्पष्ट पारेकी छिन्।',
                },
              },
              {
                num: 6,
                format: 'jn',
                prompt:
                  'Eine starke Einschränkung dieses Klagerechts würde nach Einschätzung von Rechtswissenschaftlern gegen europäische und internationale Vorgaben verstoßen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Rechtsschranken-Paraphrase',
                  en: 'Legal-limit paraphrase trap',
                  ne: 'कानुनी सीमाको फरक शब्दावली',
                },
                evidence:
                  'gerät unweigerlich in Konflikt mit der völkerrechtlich verbindlichen Aarhus-Konvention und der Rechtsprechung des Europäischen Gerichtshofs',
                explain: {
                  en: 'Constitutional lawyers warn that sharply trimming legal standing (“zu drastisch stutzt”) inevitably clashes with both the binding Aarhus Convention and EU Court rulings.',
                  ne: 'कानुनविद्हरूले यो अधिकार धेरै कटौती गरेमा अन्तर्राष्ट्रिय आरहुस सन्धि र युरोपेली अदालतको फैसलासँग सीधा टकराव आउने बताएका छन्।',
                },
              },
            ],
          },

          // Beitrag 3 · Literarische Übersetzer im deutschen Buchmarkt (Items 7–9)
          {
            label: 'Beitrag 3',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Fast jeder zehnte neue Roman auf dem deutschen Buchmarkt ist eine Übersetzung – doch diejenigen, die fremdsprachige Literatur ins Deutsche übertragen, standen jahrzehntelang im Schatten der Originalautoren. Verändert sich diese Rollenverteilung gerade? Miriam Vogt hat sich auf der Buchmesse umgehört.',
                marks: [
                  ['jahrzehntelang im Schatten der Originalautoren', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Zumindest beim Honorar haben gemeinsame Vergütungsregeln zwischen Verbänden und großen Verlagen spürbare Untergrenzen eingezogen. Von einer generellen Gleichstellung mit den prozentualen Verkaufsanteilen der Originalautoren kann gleichwohl keine Rede sein: Nach wie vor dominiert das einmalige Seitenhonorar, während zusätzliche Beteiligungen meist erst ab hohen Auflagen greifen.',
                marks: [
                  ['spürbare Untergrenzen eingezogen', 'trap'],
                  ['Von einer generellen Gleichstellung mit den prozentualen Verkaufsanteilen der Originalautoren kann gleichwohl keine Rede sein', 'answer'],
                  ['dominiert das einmalige Seitenhonorar', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Gleichzeitig sorgt der rasche Fortschritt neuronaler Sprachmodelle für Unruhe in der Branche. Einige Publikumsverlage testen bereits maschinelle Rohfassungen im Bereich serieller Unterhaltungsliteratur, die anschließend redaktionell nachbearbeitet werden. Bei literarischen Auszeichnungen und anspruchsvoller Belletristik pochen Jurys indes unmissverständlich auf eigenständige menschliche Sprachgestaltung.',
                marks: [
                  ['testen bereits maschinelle Rohfassungen im Bereich serieller Unterhaltungsliteratur', 'answer'],
                  ['pochen Jurys indes unmissverständlich auf eigenständige menschliche Sprachgestaltung', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondentin',
                gender: 'female',
                de: 'Einen sichtbaren Achtungserfolg verzeichnen Übersetzer immerhin bei der Namensnennung: Immer mehr Häuser drucken sie mittlerweile direkt auf dem Buchumschlag ab. In kurzen Feuilleton-Besprechungen bleibt die eigentliche sprachliche Übertragungsleistung dennoch erstaunlich oft mit einem bloßen Nebensatz oder gar keinem Wort bedacht.',
                marks: [
                  ['Immer mehr Häuser drucken sie mittlerweile direkt auf dem Buchumschlag ab.', 'answer'],
                  ['bleibt die eigentliche sprachliche Übertragungsleistung dennoch erstaunlich oft mit einem bloßen Nebensatz oder gar keinem Wort bedacht', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'jn',
                prompt:
                  'Dank neuer Branchenregeln erhalten literarische Übersetzer heute in der Regel dieselbe prozentuale Umsatzbeteiligung wie die Verfasser der Originale.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Teilfortschritt-Übertreibungs-Falle',
                  en: 'Overstated-progress trap',
                  ne: 'आंशिक सुधारलाई पूरै मान्ने जाल',
                },
                evidence:
                  'Von einer generellen Gleichstellung mit den prozentualen Verkaufsanteilen der Originalautoren kann gleichwohl keine Rede sein',
                explain: {
                  en: 'Although minimum fee floors improved, the reporter firmly denies equal percentage royalties (“kann gleichwohl keine Rede sein”); one-off per-page fees still dominate.',
                  ne: 'न्यूनतम पारिश्रमिकमा केही सुधार आए पनि मूल लेखकजस्तै प्रतिशत हिस्सा मिल्ने कुरा „keine Rede sein“ भनेर अस्वीकार गरिएको छ।',
                },
              },
              {
                num: 8,
                format: 'jn',
                prompt:
                  'Während Verlage bei einfacher Unterhaltungsliteratur maschinelle Vorübersetzungen erproben, erwarten Literaturjurys weiterhin originäre menschliche Arbeit.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Zwei-Bereiche-Kontrast',
                  en: 'Two-tier contrast check',
                  ne: 'दुई क्षेत्रको तुलना जाँच',
                },
                evidence:
                  'testen bereits maschinelle Rohfassungen im Bereich serieller Unterhaltungsliteratur … Bei literarischen Auszeichnungen und anspruchsvoller Belletristik pochen Jurys indes unmissverständlich auf eigenständige menschliche Sprachgestaltung',
                explain: {
                  en: 'Both halves match exactly: commercial publishers test AI rough drafts in formulaic genre fiction, whereas literary award juries insist firmly on original human writing.',
                  ne: 'दुवै भाग ठ्याक्कै मिल्छन् — सामान्य मनोरञ्जनात्मक किताबमा मेसिनको ड्राफ्ट परीक्षण भए पनि साहित्यिक पुरस्कारका निर्णायकहरू मानवीय भाषाशैलीमै अडिग छन्।',
                },
              },
              {
                num: 9,
                format: 'jn',
                prompt:
                  'Übersetzer werden zwar häufiger auf dem Buchtitel genannt, doch Kritiker würdigen ihre sprachliche Leistung in Rezensionen noch immer selten.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Zwar-doch-Doppelprüfung',
                  en: 'Two-part concession match',
                  ne: 'दुवै खण्ड मिल्ने तुलना',
                },
                evidence:
                  'Immer mehr Häuser drucken sie mittlerweile direkt auf dem Buchumschlag ab. In kurzen Feuilleton-Besprechungen bleibt die eigentliche sprachliche Übertragungsleistung dennoch erstaunlich oft mit einem bloßen Nebensatz oder gar keinem Wort bedacht.',
                explain: {
                  en: 'Cover credit is rising (“direkt auf dem Buchumschlag”), yet reviews still frequently pass over the translation quality with a throwaway remark or complete silence.',
                  ne: 'कभरमा नाम छापिने क्रम बढे पनि समीक्षाहरूमा अनुवादको कला प्रायः बेवास्ता हुने वा सानो वाक्यमा टारिने कुरा स्पष्ट छ।',
                },
              },
            ],
          },

          // Beitrag 4 · Ausgeloste Bürgerräte als Ergänzung zum Parlament (Items 10–12)
          {
            label: 'Beitrag 4',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Mehr als hundert per Los ausgewählte Menschen sitzen wochenlang zusammen, hören Fachleute an und erarbeiten Empfehlungen für die Bundespolitik. Können solche Bürgerräte das schwindende Vertrauen in demokratische Institutionen stärken? Jonas Beck zieht eine erste Bilanz.',
                marks: [
                  ['per Los ausgewählte Menschen', 'clue'],
                  ['schwindende Vertrauen in demokratische Institutionen', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Der eigentliche Charme des Losverfahrens liegt darin, dass auch Lebensrealitäten an den Tisch gelangen, die im parteipolitischen Alltag oder bei organisierten Verbändeanhörungen kaum je Gehör finden – etwa Schichtarbeiter, Alleinerziehende oder Bewohner strukturschwacher Landkreise.',
                marks: [
                  ['dass auch Lebensrealitäten an den Tisch gelangen, die im parteipolitischen Alltag oder bei organisierten Verbändeanhörungen kaum je Gehör finden', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Verfassungsrechtlich bleibt jedoch eine klare Grenze gezogen: Da ein ausgelostes Gremium nicht durch allgemeine Wahlen legitimiert ist, entfalten seine Beschlüsse keinerlei bindende Rechtskraft. Der Bundestag nimmt das Gutachten entgegen, behält aber die alleinige Befugnis, Gesetze zu verabschieden oder Vorschläge ganz zu verwerfen.',
                marks: [
                  ['entfalten seine Beschlüsse keinerlei bindende Rechtskraft', 'answer'],
                  ['behält aber die alleinige Befugnis, Gesetze zu verabschieden oder Vorschläge ganz zu verwerfen', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Anders als Skeptiker zunächst befürchtet hatten, verhärten sich die Fronten in den moderierten Kleingruppen überraschend selten. Wenn unterschiedliche Milieus ohne Kameras über Sachfragen ringen, entstehen oft erstaunlich pragmatische Kompromisse – Ernüchterung droht vielmehr dann, wenn die Politik den Abschlussbericht später wortlos in der Schublade verschwinden lässt.',
                marks: [
                  ['Anders als Skeptiker zunächst befürchtet hatten, verhärten sich die Fronten in den moderierten Kleingruppen überraschend selten.', 'answer'],
                  ['entstehen oft erstaunlich pragmatische Kompromisse', 'clue'],
                  ['Ernüchterung droht vielmehr dann, wenn die Politik den Abschlussbericht später wortlos in der Schublade verschwinden lässt', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'jn',
                prompt:
                  'Durch die zufällige Auswahl sollen auch Bevölkerungsgruppen einbezogen werden, deren Sichtweisen im üblichen Politikbetrieb selten vorkommen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Abstrakt-zu-konkret-Paraphrase',
                  en: 'Abstract-to-concrete match',
                  ne: 'सारांश र उदाहरणको मेल',
                },
                evidence:
                  'dass auch Lebensrealitäten an den Tisch gelangen, die im parteipolitischen Alltag oder bei organisierten Verbändeanhörungen kaum je Gehör finden',
                explain: {
                  en: 'Random selection (“Losverfahren”) specifically brings everyday groups—like shift workers and rural residents—who rarely get heard in party politics or lobby hearings.',
                  ne: 'चिट्ठा छनोटबाट सामान्य राजनीति र सुनुवाइमा कम सुनिने वर्गका अनुभवलाई छलफलमा ल्याउने लक्ष्य स्पष्ट रूपमा मिल्छ।',
                },
              },
              {
                num: 11,
                format: 'jn',
                prompt:
                  'Die Empfehlungen eines Bürgerrats müssen vom Parlament innerhalb einer festen Frist gesetzlich umgesetzt werden.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Befugnis-Verwechslungs-Falle',
                  en: 'Authority-confusion trap',
                  ne: 'अधिकार झुक्याउने जाल',
                },
                evidence:
                  'entfalten seine Beschlüsse keinerlei bindende Rechtskraft. Der Bundestag nimmt das Gutachten entgegen, behält aber die alleinige Befugnis, Gesetze zu verabschieden oder Vorschläge ganz zu verwerfen.',
                explain: {
                  en: 'The decisions have zero binding legal force (“keinerlei bindende Rechtskraft”); parliament is completely free to reject proposals.',
                  ne: 'नागरिक परिषद्को सिफारिस कानुनी रूपमा बाध्यकारी हुँदैन („keinerlei bindende Rechtskraft“) र संसदले त्यसलाई अस्वीकार पनि गर्न सक्छ।',
                },
              },
              {
                num: 12,
                format: 'jn',
                prompt:
                  'Die Gespräche in den ausgelosten Arbeitsgruppen scheitern meistens daran, dass die Teilnehmenden unversöhnlich auf ihren Standpunkten beharren.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Befürchtung-vs.-Befund-Falle',
                  en: 'Fear-vs.-finding trap',
                  ne: 'आशङ्का र नतिजा बीचको जाल',
                },
                evidence:
                  'Anders als Skeptiker zunächst befürchtet hatten, verhärten sich die Fronten in den moderierten Kleingruppen überraschend selten.',
                explain: {
                  en: 'Hardening fronts was only what skeptics feared; in reality it happens rarely, and real frustration comes later if politicians shelve the final report.',
                  ne: 'कट्टर अडानमा अड्किन्छन् भन्ने कुरा शङ्कालुहरूको डर मात्र थियो; वास्तवमा त्यस्तो विरलै हुन्छ र बरु पछि नेताले रिपोर्ट थन्क्याउँदा निराशा आउँछ।',
                },
              },
            ],
          },

          // Beitrag 5 · Provenienzforschung in städtischen Kunstmuseen (Items 13–15)
          {
            label: 'Beitrag 5',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie gelangte ein Gemälde oder eine Bronzeplastik eigentlich in die Sammlung eines städtischen Museums? Die Herkunftsforschung – fachsprachlich Provenienzforschung – gilt heute als moralische Pflicht öffentlicher Kulturhäuser. Doch im Alltag stoßen die Teams auf handfeste Hürden, berichtet Stefan Lindemann.',
                marks: [
                  ['moralische Pflicht öffentlicher Kulturhäuser', 'clue'],
                  ['handfeste Hürden', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Ein struktureller Webfehler springt sofort ins Auge: Während die großen Bundesstiftungen inzwischen feste Referate eingerichtet haben, finanzieren viele kommunale Museen ihre Provenienzstellen noch immer über kurzfristige Drittmittelprojekte. Läuft die Förderung nach zwei Jahren aus, wandern die eingearbeiteten Fachleute ab – und mit ihnen geht mühsam aufgebautes Archivwissen verloren.',
                marks: [
                  ['finanzieren viele kommunale Museen ihre Provenienzstellen noch immer über kurzfristige Drittmittelprojekte', 'answer'],
                  ['wandern die eingearbeiteten Fachleute ab – und mit ihnen geht mühsam aufgebautes Archivwissen verloren', 'answer'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Selbst wenn eine zweifelhafte Erwerbsgeschichte eindeutig belegt ist, mündet der Befund keineswegs automatisch in eine reibungslose Rückgabe. Lückenhafte Ausfuhrakten, unklare Erbengemeinschaften oder geteilte Zuständigkeiten zwischen Kommune und Land ziehen gütliche Einigungen nicht selten über viele Jahre in die Länge.',
                marks: [
                  ['mündet der Befund keineswegs automatisch in eine reibungslose Rückgabe', 'answer'],
                  ['ziehen gütliche Einigungen nicht selten über viele Jahre in die Länge', 'clue'],
                ],
              },
              {
                speaker: 'Korrespondent',
                gender: 'male',
                de: 'Ein echter Durchbruch zeichnet sich immerhin durch offene Online-Bestandsverzeichnisse ab. Seit Museen ihre Depots schrittweise mit hochauflösenden Fotos und Besitzvermerken ins Netz stellen, können Nachfahren und ausländische Fachkollegen selbst Hinweise auf verdächtige Objekte liefern – statt auf zufällige Anfragen vor Ort angewiesen zu sein.',
                marks: [
                  ['offene Online-Bestandsverzeichnisse', 'clue'],
                  ['können Nachfahren und ausländische Fachkollegen selbst Hinweise auf verdächtige Objekte liefern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'jn',
                prompt:
                  'Weil städtische Museen Herkunftsforscher häufig nur befristet anstellen, geht wertvolles Fachwissen nach Projektende oft wieder verloren.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Kontrast-Bezugs-Falle',
                  en: 'Group-contrast trap',
                  ne: 'संस्था छुट्ट्याउने जाल',
                },
                evidence:
                  'finanzieren viele kommunale Museen ihre Provenienzstellen noch immer über kurzfristige Drittmittelprojekte. Läuft die Förderung nach zwei Jahren aus, wandern die eingearbeiteten Fachleute ab – und mit ihnen geht mühsam aufgebautes Archivwissen verloren.',
                explain: {
                  en: 'Federal foundations have permanent units, but the statement specifically asks about municipal (“städtische / kommunale”) museums, where short-term grant posts lead to departing staff and lost archive expertise.',
                  ne: 'संघीय संस्थामा स्थायी पद भए पनि प्रश्नले „städtische Museen“ (नगर संग्रहालय) को कुरा गरेको छ, जहाँ अस्थायी प्रोजेक्ट सकिएपछि विशेषज्ञसँगै ज्ञान पनि हराउँछ।',
                },
              },
              {
                num: 14,
                format: 'jn',
                prompt:
                  'Sobald eine unrechtmäßige Herkunft nachgewiesen ist, werden die betreffenden Werke in der Regel rasch und unkompliziert zurückgegeben.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Automatismus-Verneinung',
                  en: 'Automatic-outcome negation',
                  ne: 'सहज नतिजाको खण्डन जाल',
                },
                evidence:
                  'Selbst wenn eine zweifelhafte Erwerbsgeschichte eindeutig belegt ist, mündet der Befund keineswegs automatisch in eine reibungslose Rückgabe.',
                explain: {
                  en: 'The reporter explicitly denies quick, smooth returns (“keineswegs automatisch”): missing export files, unclear heirs, and split jurisdictions often drag settlements out for years.',
                  ne: 'गलत इतिहास प्रमाणित भए पनि फिर्ता प्रक्रिया सजिलै नटुङ्गिने („keineswegs automatisch“) र कागजात वा उत्तराधिकारीको विवादले वर्षौँ लाग्ने बताइएको छ।',
                },
              },
              {
                num: 15,
                format: 'jn',
                prompt:
                  'Frei zugängliche digitale Sammlungskataloge erleichtern es Betroffenen und Forschenden im Ausland, problematische Stücke selbst ausfindig zu machen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Synonym-Kette-Prüfung',
                  en: 'Synonym-chain check',
                  ne: 'पर्यायवाची शब्दको मेल',
                },
                evidence:
                  'Seit Museen ihre Depots schrittweise mit hochauflösenden Fotos und Besitzvermerken ins Netz stellen, können Nachfahren und ausländische Fachkollegen selbst Hinweise auf verdächtige Objekte liefern',
                explain: {
                  en: '“Offene Online-Bestandsverzeichnisse” maps straight to open digital catalogs, enabling descendants and foreign researchers to flag suspect pieces on their own.',
                  ne: 'खुला अनलाइन सूची („offene Online-Bestandsverzeichnisse“) ले सन्तान र विदेशी अनुसन्धानकर्तालाई शङ्कास्पद वस्तु आफैँ पहिचान गर्न सघाउने कुरा मिल्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Gespräch (Standpunkte) (1× · 1 Clip · 5 mc3 = Items 16–20)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Gespräch (Standpunkte)',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch zwischen der Rechtssoziologin Hannah Bergmann und dem Klimaphysiker Tobias Kremer über die Rolle wissenschaftlicher Expertise in der Politik. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, wer welche Ansicht vertritt: a = Sprecherin (Hannah Bergmann), b = Sprecher (Tobias Kremer), c = beide.',
        beispiel: [
          {
            num: '0',
            format: 'mc3',
            prompt:
              'Wissenschaftliche Beiräte werden von politischen Akteuren heute häufiger um Stellungnahmen gebeten als früher.',
            options: [
              { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
              { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
              { key: 'c', label: 'c', text: 'beide' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          {
            label: 'Gespräch · Wie politisch darf Wissenschaft sein?',
            turns: [
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Tobias, seit der Pandemie und den großen Klimadebatten sitzen Fachleute gefühlt jeden Abend im Politikbetrieb mit am Tisch. Grundsätzlich begrüße ich das, doch mich beunruhigt eine Entwicklung: Wenn Forschende im Namen ihrer Disziplin politische Protestaufrufe unterschreiben oder auf Demonstrationen konkrete Gesetze einfordern, verspielen sie genau jenes Vertrauen, das die Gesellschaft in ihre Unabhängigkeit setzt.',
                marks: [
                  ['Grundsätzlich begrüße ich das', 'trap'],
                  ['Wenn Forschende im Namen ihrer Disziplin politische Protestaufrufe unterschreiben', 'answer'],
                  ['verspielen sie genau jenes Vertrauen, das die Gesellschaft in ihre Unabhängigkeit setzt', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Das klingt im Hörsaal wunderbar sauber, Hannah, aber in der Realität ist Schweigen doch keine neutrale Haltung. Wenn meine Messreihen zeigen, dass Kipppunkte rasant näher rücken und Warnungen jahrelang folgenlos verhallen, dann ist öffentlicher Widerspruch keine Parteinahme – sondern staatsbürgerliche Redlichkeit.',
                marks: [
                  ['Das klingt im Hörsaal wunderbar sauber', 'trap'],
                  ['ist Schweigen doch keine neutrale Haltung', 'clue'],
                  ['öffentlicher Widerspruch keine Parteinahme – sondern staatsbürgerliche Redlichkeit', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Als Privatperson darf natürlich jede Wissenschaftlerin demonstrieren, gar keine Frage. Heikel wird es erst, sobald der akademische Titel wie ein moralisches Machtwort eingesetzt wird. Dann entsteht bei vielen Bürgern der Eindruck, ein ganzes Fachgebiet vertrete nur noch eine einzige politische Agenda – und am Ende wird selbst solide Forschung als bloße Lobbyarbeit abgetan.',
                marks: [
                  ['Als Privatperson darf natürlich jede Wissenschaftlerin demonstrieren', 'clue'],
                  ['sobald der akademische Titel wie ein moralisches Machtwort eingesetzt wird', 'answer'],
                  ['selbst solide Forschung als bloße Lobbyarbeit abgetan', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Wo ich dir allerdings völlig recht gebe: Vertrauen zerbricht vor allem dort, wo Fachleute vor der Kamera so tun, als gäbe es hundertprozentige Gewissheit. Wenn Modelle Bandbreiten haben und Annahmen revidiert werden müssen, dann muss man diese Vorläufigkeit offensiv benennen – auch wenn Journalisten lieber knackige Ja-oder-Nein-Sätze hätten.',
                marks: [
                  ['Wo ich dir allerdings völlig recht gebe', 'clue'],
                  ['Wenn Modelle Bandbreiten haben und Annahmen revidiert werden müssen, dann muss man diese Vorläufigkeit offensiv benennen', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Exakt das ist mein Punkt! Wer Unsicherheiten verschweigt, um politisch überzeugender zu klingen, erntet bei der nächsten Korrektur sofort den Vorwurf der Täuschung. Transparente Fehlerbalken und offene Grenzen des eigenen Wissens sind kein Zeichen von Schwäche, sondern das einzige Fundament für dauerhafte Glaubwürdigkeit.',
                marks: [
                  ['Exakt das ist mein Punkt!', 'answer'],
                  ['Transparente Fehlerbalken und offene Grenzen des eigenen Wissens', 'answer'],
                  ['das einzige Fundament für dauerhafte Glaubwürdigkeit', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Das heißt aber für mich nicht, dass wissenschaftliche Beratungsgremien sich hinter endlosen Wenn-dann-Tabellen verstecken sollten. Ministerien ertrinken doch in unverbindlichen Szenarien! Ein Sachverständigenrat darf und sollte durchaus eine klare Rangfolge benennen: welche Maßnahmen tatsächlich Wirkung entfalten und welche bloß Symbolpolitik bleiben.',
                marks: [
                  ['sich hinter endlosen Wenn-dann-Tabellen verstecken sollten', 'clue'],
                  ['Ein Sachverständigenrat darf und sollte durchaus eine klare Rangfolge benennen: welche Maßnahmen tatsächlich Wirkung entfalten', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Moment – genau dort ziehe ich als Juristin eine scharfe Linie. Zu beziffern, wie viel Kohlendioxid eine Maßnahme spart, ist Aufgabe der Wissenschaft. Welche sozialen Härten oder Freiheitsbeschränkungen wir dafür in Kauf nehmen wollen, ist hingegen eine reine Wertentscheidung, die ausschließlich gewählte Parlamente verantworten dürfen – keine noch so kluge Expertenkommission.',
                marks: [
                  ['genau dort ziehe ich als Juristin eine scharfe Linie', 'clue'],
                  ['eine reine Wertentscheidung, die ausschließlich gewählte Parlamente verantworten dürfen – keine noch so kluge Expertenkommission', 'trap'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Niemand will das Parlament entmachten, Hannah. Ich sage bloß: Wenn Gremien vor lauter Vorsicht alles gleichberechtigt nebeneinanderstellen, erleichtern sie es Regierungen, unbequeme Schlüsse einfach zu ignorieren. Und das Problem wird noch verschärft durch die Art, wie viele Fernsehredaktionen Debatten inszenieren.',
                marks: [
                  ['Niemand will das Parlament entmachten', 'clue'],
                  ['durch die Art, wie viele Fernsehredaktionen Debatten inszenieren', 'clue'],
                ],
              },
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Oh, da sprichst du etwas an, worüber ich mich seit Jahren ärgere! Diese falsch verstandene Ausgewogenheit in Talkshows: Auf dem einen Stuhl sitzt eine Forscherin, die den Stand von tausend Studien zusammenfasst, und gegenüber jemand mit einer kruden Außenseitermeinung – als stünde es in der Fachwelt fünfzig zu fünfzig. Das führt das Publikum systematisch in die Irre.',
                marks: [
                  ['worüber ich mich seit Jahren ärgere', 'clue'],
                  ['falsch verstandene Ausgewogenheit in Talkshows', 'answer'],
                  ['als stünde es in der Fachwelt fünfzig zu fünfzig. Das führt das Publikum systematisch in die Irre.', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Ganz genau, diese inszenierte Scheinsymmetrie richtet enormen Schaden an. Wer redaktionelle Vielfalt mit Parität zwischen Konsens und Randposition verwechselt, zerstört jedes Maß für wissenschaftliche Belegkraft. In dem Punkt liegen wir wirklich keinen Millimeter auseinander.',
                marks: [
                  ['Ganz genau, diese inszenierte Scheinsymmetrie richtet enormen Schaden an.', 'answer'],
                  ['In dem Punkt liegen wir wirklich keinen Millimeter auseinander.', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Bergmann',
                gender: 'female',
                de: 'Dann lass uns doch wenigstens über eine praktische Konsequenz nachdenken: Sollten Universitäten nicht endlich jede einzelne Forscherin gezielt in Öffentlichkeitsarbeit schulen und Medienauftritte in Berufungsverfahren honorieren? Im Moment gilt gutes Erklären für Laien oft noch als Zeitverschwendung.',
                marks: [
                  ['Sollten Universitäten nicht endlich jede einzelne Forscherin gezielt in Öffentlichkeitsarbeit schulen und Medienauftritte in Berufungsverfahren honorieren?', 'trap'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Ehrlich gesagt bin ich da deutlich zurückhaltender als du. Nicht jede brillante Laborforscherin eignet sich als Mediengesicht – und wenn öffentliches Auftreten plötzlich zum Pflichtkriterium bei der Karriere wird, belohnen wir am Ende bloß rhetorische Selbstdarstellung. Viel sinnvoller fände ich professionelle Transfer- und Pressestellen an den Instituten, die Forschungsergebnisse für Politik und Medien sauber übersetzen, während die einzelnen Wissenschaftler im Labor in Ruhe arbeiten können.',
                marks: [
                  ['bin ich da deutlich zurückhaltender als du', 'clue'],
                  ['Viel sinnvoller fände ich professionelle Transfer- und Pressestellen an den Instituten', 'answer'],
                  ['während die einzelnen Wissenschaftler im Labor in Ruhe arbeiten können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'mc3',
                prompt:
                  'Wer als Forschender unter Berufung auf sein Amt politische Forderungen erhebt, gefährdet das Vertrauen in die Neutralität der Wissenschaft.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Höflicher-Einstieg-Falle',
                  en: 'Polite-opening trap',
                  ne: 'सुरुको शिष्ट टिप्पणीको जाल',
                },
                evidence:
                  'Wenn Forschende im Namen ihrer Disziplin politische Protestaufrufe unterschreiben oder auf Demonstrationen konkrete Gesetze einfordern, verspielen sie genau jenes Vertrauen, das die Gesellschaft in ihre Unabhängigkeit setzt.',
                explain: {
                  en: 'Only Hannah holds this view; Tobias replies with a polite brush-off (“Das klingt im Hörsaal wunderbar sauber”) before arguing that staying silent in an ecological crisis is not neutral either.',
                  ne: 'यो विचार हन्नाको मात्र हो; टोबियसले सुरुमा शिष्ट टिप्पणी गरे पनि लगत्तै सङ्कटमा चुप बस्नु तटस्थता होइन भन्दै असहमति जनाउँछन्।',
                },
              },
              {
                num: 17,
                format: 'mc3',
                prompt:
                  'Wissenschaftliche Glaubwürdigkeit wächst auf lange Sicht eher, wenn Unsicherheiten und Grenzen von Studien offen benannt werden.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Bestätigungs-Folgeturn-Falle',
                  en: 'Next-turn confirmation trap',
                  ne: 'अर्को पालोको सहमतिको जाल',
                },
                evidence:
                  'muss man diese Vorläufigkeit offensiv benennen … Transparente Fehlerbalken und offene Grenzen des eigenen Wissens sind kein Zeichen von Schwäche, sondern das einzige Fundament für dauerhafte Glaubwürdigkeit.',
                explain: {
                  en: 'Tobias introduces the point about admitting model ranges (“Vorläufigkeit offensiv benennen”), and Hannah strongly endorses it in the next turn (“Exakt das ist mein Punkt!”).',
                  ne: 'टोबियसले अध्ययनको सीमा र अनिश्चितता खुलेर भन्नुपर्ने कुरा उठाउँछन् र अर्को पालोमा हन्नाले „Exakt das ist mein Punkt!“ भन्दै पूरा समर्थन गर्छिन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt:
                  'Beratungsgremien sollten konkrete politische Maßnahmen nach ihrer Wirksamkeit gewichten, statt nur unverbindliche Szenarien aufzulisten.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollentrennung-Kontrast',
                  en: 'Role-boundary contrast',
                  ne: 'भूमिका विभाजनको भिन्नता',
                },
                evidence:
                  'Ein Sachverständigenrat darf und sollte durchaus eine klare Rangfolge benennen: welche Maßnahmen tatsächlich Wirkung entfalten und welche bloß Symbolpolitik bleiben.',
                explain: {
                  en: 'Tobias argues that advisory boards should rank policy measures instead of hiding behind if-then tables, while Hannah draws a strict legal line reserving value trade-offs for elected parliaments.',
                  ne: 'टोबियसले सल्लाहकार समितिले प्रभावकारी कदमको प्राथमिकता तोक्नुपर्छ भन्छन्, तर हन्नाले मूल्य-मान्यताको निर्णय निर्वाचित संसदको मात्र अधिकार हो भन्दै अस्वीकार गर्छिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt:
                  'Wenn Talkshows breiten Forschungskonsens und Außenseiterthesen gleichberechtigt gegenüberstellen, entsteht ein verzerrtes Bild der Wirklichkeit.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Versteckte-Einigkeit-Falle',
                  en: 'Hidden-consensus trap',
                  ne: 'लुकेको सहमतिको जाल',
                },
                evidence:
                  'Diese falsch verstandene Ausgewogenheit in Talkshows … Ganz genau, diese inszenierte Scheinsymmetrie richtet enormen Schaden an. … In dem Punkt liegen wir wirklich keinen Millimeter auseinander.',
                explain: {
                  en: 'Hannah criticizes fake 50-50 balance in TV talk shows, and Tobias agrees completely (“keinen Millimeter auseinander”).',
                  ne: 'टक्सोमा देखाइने नक्कली सन्तुलनले दर्शकलाई झुक्याउँछ भन्ने हन्नाको तर्कमा टोबियसले „keinen Millimeter auseinander“ भन्दै पूर्ण सहमति जनाउँछन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt:
                  'Wissenschaftskommunikation sollte lieber von spezialisierten Institutsstellen gebündelt werden, anstatt Medienauftritte von jedem einzelnen Forschenden zu verlangen.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Hannah Bergmann)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schluss-Kontrast-Falle',
                  en: 'Closing-turn reversal trap',
                  ne: 'अन्तिम पालोको भिन्नता जाल',
                },
                evidence:
                  'Viel sinnvoller fände ich professionelle Transfer- und Pressestellen an den Instituten, die Forschungsergebnisse für Politik und Medien sauber übersetzen, während die einzelnen Wissenschaftler im Labor in Ruhe arbeiten können.',
                explain: {
                  en: 'Hannah proposes training and rewarding every individual researcher for media outreach, but Tobias pushes back and favors dedicated institute press and transfer units instead.',
                  ne: 'हन्नाले प्रत्येक अनुसन्धानकर्तालाई मिडिया तालिम दिनुपर्ने सुझाव दिन्छिन्, तर टोबियसले त्यसको साटो संस्थाको छुट्टै प्रेस तथा ट्रान्सफर एकाइ प्रभावकारी हुने तर्क राख्छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Experteninterview (2× · 1 Clip · 10 mc3 = Items 21–30)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Experteninterview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Interview mit der Umweltrechtlerin Prof. Dr. Sabine Lindner über das Konzept der „Eigenrechte der Natur“. Sie hören das Interview ZWEIMAL. Wählen Sie bei den Aufgaben 21 bis 30 jeweils die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: [
          {
            num: '0',
            format: 'mc3',
            prompt: 'Womit befasst sich Prof. Dr. Sabine Lindner schwerpunktmäßig?',
            options: [
              { key: 'a', label: 'a', text: 'Mit der juristischen Einordnung von Umweltschutz- und Klagekonzepten.' },
              { key: 'b', label: 'b', text: 'Mit der biologischen Kartierung bedrohter Flusslandschaften.' },
              { key: 'c', label: 'c', text: 'Mit der kommunalen Wasserversorgung in Südspanien.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Experteninterview · Eigenrechte der Natur im Umweltrecht',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Frau Professorin Lindner, ein Fluss, der vor Gericht klagt, oder ein Moor mit eigenem Rechtsanspruch auf Wiederherstellung – das klang lange nach juristischer Science-Fiction. Warum sorgt dieses Thema plötzlich auch an deutschen Fakultäten für ernsthafte Debatten?',
                marks: [
                  ['juristischer Science-Fiction', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Ein entscheidender Auslöser war das spanische Gesetz zur Lagune Mar Menor aus dem Jahr 2022. Natürlich hat das Parlament dort nicht über Nacht den gesamten Tourismus verboten, und auch in Deutschland gibt es bislang kein vergleichbares Bundesgesetz. Bemerkenswert war vielmehr die historische Zäsur: Zum allerersten Mal überhaupt hat ein Mitgliedstaat der Europäischen Union einem Ökosystem eine eigene Rechtspersönlichkeit zuerkannt.',
                marks: [
                  ['nicht über Nacht den gesamten Tourismus verboten', 'trap'],
                  ['bislang kein vergleichbares Bundesgesetz', 'trap'],
                  ['Zum allerersten Mal überhaupt hat ein Mitgliedstaat der Europäischen Union einem Ökosystem eine eigene Rechtspersönlichkeit zuerkannt.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Aber verfügen wir in Deutschland nicht bereits über ein dichtes Netz an Naturschutzgesetzen? Wo sehen Sie überhaupt eine Lücke?',
                marks: [
                  ['dichtes Netz an Naturschutzgesetzen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Unser Umweltrecht ist keineswegs zahnlos, und unsere Verwaltungsgerichte besitzen längst hochspezialisierte Kammern. Die strukturelle Schwäche liegt tiefer: Das klassische deutsche Recht denkt fast ausschließlich vom Menschen her. Gerichte werden im Regelfall erst aktiv, wenn menschliches Eigentum, Gesundheit oder behördliche Grenzwerte betroffen sind – das geschädigte Ökosystem selbst bleibt juristisch ein bloßes Objekt ohne eigenes Klagerecht.',
                marks: [
                  ['keineswegs zahnlos', 'trap'],
                  ['hochspezialisierte Kammern', 'trap'],
                  ['denkt fast ausschließlich vom Menschen her', 'clue'],
                  ['wenn menschliches Eigentum, Gesundheit oder behördliche Grenzwerte betroffen sind – das geschädigte Ökosystem selbst bleibt juristisch ein bloßes Objekt ohne eigenes Klagerecht', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Kritiker spotten an dieser Stelle gern: Ein Fluss kann weder eine Vollmacht unterschreiben noch vor dem Richter aussagen. Wie begegnen Sie diesem Einwand?',
                marks: [
                  ['kann weder eine Vollmacht unterschreiben noch vor dem Richter aussagen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Dieser Spott verkennt das kleine Einmaleins der Rechtsgeschichte. Auch eine Aktiengesellschaft, eine gemeinnützige Stiftung oder ein Kleinkind kann keinen Schriftsatz verfassen – dennoch erkennen wir ihnen selbstverständlich subjektive Rechte zu, die über gesetzliche Vertreter oder Vorstände wahrgenommen werden. Rechtspersönlichkeit war schon immer eine bewusste gesellschaftliche Setzung und niemals an menschliche Sprachfähigkeit gebunden.',
                marks: [
                  ['Auch eine Aktiengesellschaft, eine gemeinnützige Stiftung oder ein Kleinkind kann keinen Schriftsatz verfassen', 'answer'],
                  ['über gesetzliche Vertreter oder Vorstände wahrgenommen werden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Genau diese Stellvertretung dürfte aber in der Praxis heikel werden. Wer soll denn im Namen eines Waldes oder Flusses sprechen?',
                marks: [
                  ['Wer soll denn im Namen eines Waldes oder Flusses sprechen?', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Da treffen Sie den wundesten Punkt des gesamten Modells. Die Finanzierung ließe sich über Stiftungsfonds noch recht solide regeln, und auch an interessierten Bewerbern mangelt es nicht. Die eigentliche Gefahr besteht vielmehr in unklaren Mandaten und schleichender politischer Vereinnahmung: Wenn Treuhandgremien nicht wissenschaftlich unabhängig besetzt und transparent kontrolliert sind, drohen sie zum Spielball lokaler Machtinteressen zu werden.',
                marks: [
                  ['Finanzierung ließe sich über Stiftungsfonds noch recht solide regeln', 'trap'],
                  ['Die eigentliche Gefahr besteht vielmehr in unklaren Mandaten und schleichender politischer Vereinnahmung', 'answer'],
                  ['nicht wissenschaftlich unabhängig besetzt und transparent kontrolliert', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Aufsehen erregte kürzlich ein Verfahren am Landgericht Erfurt, in dem erstmals ausdrücklich auf Eigenrechte der Natur Bezug genommen wurde. Ist damit in Deutschland schon ein rechtlicher Damm gebrochen?',
                marks: [
                  ['Verfahren am Landgericht Erfurt', 'clue'],
                  ['rechtlicher Damm gebrochen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Da muss man kühlen Kopf bewahren. Juristisch betrachtet war diese Passage ein beachtenswertes Signal aus einer einzelnen Zivilkammer, mehr aber zunächst nicht. Eine einzelne erstinstanzliche Erwägung kann keine gefestigte Verfassungsdogmatik aushebeln – ohne ein ausdrückliches Mandat des parlamentarischen Gesetzgebers entsteht daraus noch kein tragfähiger Präzedenzfall.',
                marks: [
                  ['beachtenswertes Signal aus einer einzelnen Zivilkammer', 'clue'],
                  ['Eine einzelne erstinstanzliche Erwägung kann keine gefestigte Verfassungsdogmatik aushebeln – ohne ein ausdrückliches Mandat des parlamentarischen Gesetzgebers entsteht daraus noch kein tragfähiger Präzedenzfall.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wie reagieren eigentlich Wirtschafts- und Landwirtschaftsverbände auf Ihre Vorschläge?',
                marks: [
                  ['Wirtschafts- und Landwirtschaftsverbände', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Überwiegend mit großer Skepsis, was ich teilweise sogar nachvollziehen kann. Die Verbände malen das Schreckgespenst endloser Rechtsunsicherheit und blockierter Genehmigungen an die Wand. Dabei wird allerdings oft übersehen, dass schon das geltende europäische Artenschutzrecht strenge Schranken zieht – ein klares Treuhandmodell könnte Verfahren sogar berechenbarer machen, statt sie ins Bodenlose zu verzögern.',
                marks: [
                  ['Schreckgespenst endloser Rechtsunsicherheit und blockierter Genehmigungen', 'answer'],
                  ['dass schon das geltende europäische Artenschutzrecht strenge Schranken zieht', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Sie verweisen in Ihren Aufsätzen oft auf den berühmten Klimabeschluss des Bundesverfassungsgerichts von 2021. Dort taucht der Begriff „Rechte der Natur“ doch gar nicht auf.',
                marks: [
                  ['Klimabeschluss des Bundesverfassungsgerichts von 2021', 'clue'],
                  ['taucht der Begriff „Rechte der Natur“ doch gar nicht auf', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Richtig, die Karlsruher Richter blieben streng im Rahmen menschlicher Grundrechte. Dennoch hat das Urteil unseren juristischen Horizont verschoben: Indem es die Freiheitsrechte künftiger Generationen unmittelbar an heutige ökologische Belastungsgrenzen gekoppelt hat, wurde erstmals verbindlich anerkannt, dass Naturzerstörung kein bloßes Randproblem der Verwaltung mehr ist, sondern eine Frage grundrechtlicher Zeithorizonte.',
                marks: [
                  ['Indem es die Freiheitsrechte künftiger Generationen unmittelbar an heutige ökologische Belastungsgrenzen gekoppelt hat', 'answer'],
                  ['eine Frage grundrechtlicher Zeithorizonte', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Nehmen wir ein konkretes Beispiel: ein trockengelegtes Moor in Norddeutschland. Was würde ein eigener Rechtsanspruch dort praktisch verändern – und warum warnen Sie zugleich davor, Modelle aus Ecuador oder Neuseeland einfach zu übernehmen?',
                marks: [
                  ['trockengelegtes Moor in Norddeutschland', 'clue'],
                  ['Modelle aus Ecuador oder Neuseeland', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Sabine Lindner',
                gender: 'female',
                de: 'Beim Moor dreht sich vor allem die Beweislast: Bislang muss oft mühsam nachgewiesen werden, dass eine geplante Maßnahme verboten ist; mit einem ausdrücklichen Wiederherstellungsanspruch müssten Behörden umgekehrt rechtfertigen, warum sie untätig bleiben, bis der Schaden unumkehrbar wird. Was Ecuador oder den Whanganui-Fluss in Neuseeland betrifft, bewundere ich den Mut dahinter – doch diese Rechtsfiguren wurzeln in spezifischen indigenen Weltbildern und Verfassungstraditionen, die man nicht per Kopiervorlage auf das deutsche Verwaltungsrecht übertragen kann. Realistisch für die nächsten zehn Jahre ist deshalb kein spektakulärer Grundgesetzumbau, sondern ein schrittweiser Ausbau ökologischer Treuhandschaften und starker Verbandsklagerechte im europäischen Verbund.',
                marks: [
                  ['dreht sich vor allem die Beweislast', 'answer'],
                  ['müssten Behörden umgekehrt rechtfertigen, warum sie untätig bleiben, bis der Schaden unumkehrbar wird', 'answer'],
                  ['wurzeln in spezifischen indigenen Weltbildern und Verfassungstraditionen, die man nicht per Kopiervorlage auf das deutsche Verwaltungsrecht übertragen kann', 'answer'],
                  ['kein spektakulärer Grundgesetzumbau, sondern ein schrittweiser Ausbau ökologischer Treuhandschaften und starker Verbandsklagerechte im europäischen Verbund', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 21,
                format: 'mc3',
                prompt:
                  'Warum löste das spanische Gesetz zur Lagune Mar Menor laut Frau Lindner großes Interesse in der deutschen Rechtswissenschaft aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil es den Massentourismus an der Küste vollständig untersagt hat.' },
                  { key: 'b', label: 'b', text: 'Weil erstmals innerhalb der EU ein Ökosystem eine eigene Rechtspersönlichkeit erhielt.' },
                  { key: 'c', label: 'c', text: 'Weil Deutschland kurz darauf ein fast wortgleiches Bundesgesetz verabschiedet hat.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kontrast-Ausschluss-Falle',
                  en: 'Negated-distractor trap',
                  ne: 'नकारिएको विकल्पको जाल',
                },
                evidence:
                  'Zum allerersten Mal überhaupt hat ein Mitgliedstaat der Europäischen Union einem Ökosystem eine eigene Rechtspersönlichkeit zuerkannt.',
                explain: {
                  en: 'She explicitly rules out a total tourism ban (a) and a German federal equivalent (c); the milestone was that an EU country granted legal personhood to an ecosystem for the first time (b).',
                  ne: 'उनले पर्यटनमा पूर्ण प्रतिबन्ध (a) र जर्मन संघीय कानुन (c) दुवै अस्वीकार गर्दै युरोपेली संघभित्र पहिलोपटक पारिस्थितिक प्रणालीले कानुनी व्यक्तित्व पाउनु मुख्य कारण भएको बताउँछिन् (b)।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt:
                  'Welche grundlegende Schwäche sieht Frau Lindner im bisherigen deutschen Umweltrecht?',
                options: [
                  { key: 'a', label: 'a', text: 'Ökosysteme sind meist nur mittelbar geschützt, solange menschliche Rechte oder Grenzwerte berührt sind.' },
                  { key: 'b', label: 'b', text: 'Verwaltungsgerichten fehlen spezialisierte Kammern für komplexe Umweltfragen.' },
                  { key: 'c', label: 'c', text: 'Bestehende Naturschutzgesetze enthalten überhaupt keine wirksamen Sanktionen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einräumung-vs.-Kernkritik-Falle',
                  en: 'Concession-vs.-core-critique trap',
                  ne: 'स्वीकार र मुख्य आलोचनाको जाल',
                },
                evidence:
                  'Das klassische deutsche Recht denkt fast ausschließlich vom Menschen her. Gerichte werden im Regelfall erst aktiv, wenn menschliches Eigentum, Gesundheit oder behördliche Grenzwerte betroffen sind',
                explain: {
                  en: 'She rejects (b) and (c) right away—German courts have specialist chambers and laws are not toothless—before naming the core flaw: the law centers on human rights and leaves ecosystems without direct standing.',
                  ne: 'उनले अदालतमा विशेषज्ञ इजलास रहेको र कानुन कमजोर नभएको स्पष्ट पार्दै (b, c गलत) मुख्य कमजोरी चाहिँ कानुन मानिसकेन्द्रित हुनु हो भन्छिन् (a)।',
                },
              },
              {
                num: 23,
                format: 'mc3',
                prompt:
                  'Wie entkräftet Frau Lindner den Einwand, ein Fluss könne vor Gericht schließlich nicht selbst sprechen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie schlägt vor, Umweltverfahren künftig ganz ohne förmliche Schriftsätze zu führen.' },
                  { key: 'b', label: 'b', text: 'Sie meint, digitale Sensordaten könnten klassische Zeugenaussagen vollständig ersetzen.' },
                  { key: 'c', label: 'c', text: 'Sie verweist darauf, dass auch Unternehmen, Stiftungen und Kinder über rechtliche Vertreter handeln.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rechtsanalogie-Prüfung',
                  en: 'Legal-analogy check',
                  ne: 'कानुनी तुलनाको परीक्षण',
                },
                evidence:
                  'Auch eine Aktiengesellschaft, eine gemeinnützige Stiftung oder ein Kleinkind kann keinen Schriftsatz verfassen – dennoch erkennen wir ihnen selbstverständlich subjektive Rechte zu, die über gesetzliche Vertreter oder Vorstände wahrgenommen werden.',
                explain: {
                  en: 'She points to everyday legal actors—corporations, foundations, and small children—who hold legal rights exercised by appointed representatives.',
                  ne: 'उनले कम्पनी, प्रतिष्ठान र साना बालबालिकाले पनि कानुनी प्रतिनिधिमार्फत अधिकार प्रयोग गर्ने उदाहरण दिएर यो तर्क खण्डन गर्छिन् (c)।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt:
                  'Worin sieht Frau Lindner das größte praktische Risiko bei der Einrichtung ökologischer Treuhandgremien?',
                options: [
                  { key: 'a', label: 'a', text: 'In verschwommenen Aufgaben und einer möglichen Einflussnahme politischer Interessen.' },
                  { key: 'b', label: 'b', text: 'In einem akuten Mangel an Personen, die ein solches Ehrenamt übernehmen würden.' },
                  { key: 'c', label: 'c', text: 'In unlösbaren Finanzierungsproblemen, weil Stiftungsmodelle rechtlich unzulässig seien.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nebenaspekt-Ausschluss-Falle',
                  en: 'Minor-issue dismissal trap',
                  ne: 'सहायक विषय हटाउने जाल',
                },
                evidence:
                  'Die eigentliche Gefahr besteht vielmehr in unklaren Mandaten und schleichender politischer Vereinnahmung',
                explain: {
                  en: 'She notes that funding via foundations and finding applicants are manageable (ruling out b and c); the real risk is vague mandates and political capture without independent oversight (a).',
                  ne: 'बजेट र आवेदकको अभाव मुख्य समस्या होइन (b, c गलत); अस्पष्ट कार्यादेश र राजनीतिक हस्तक्षेप नै वास्तविक जोखिम भएको उनले बताइन् (a)।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt:
                  'Wie bewertet Frau Lindner die Bezugnahme auf „Eigenrechte der Natur“ in einem Verfahren am Landgericht Erfurt?',
                options: [
                  { key: 'a', label: 'a', text: 'Als bindende Leitentscheidung, der künftig alle deutschen Gerichte folgen müssen.' },
                  { key: 'b', label: 'b', text: 'Als bemerkenswertes Einzelzeichen, das aber ohne gesetzliche Grundlage keinen Umbruch auslöst.' },
                  { key: 'c', label: 'c', text: 'Als juristischen Formfehler, der die gesamte Fachdebatte um Jahre zurückwirft.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Übertreibungs-Dämpfungs-Falle',
                  en: 'Hype-tempering trap',
                  ne: 'अतिरञ्जना घटाउने जाल',
                },
                evidence:
                  'Eine einzelne erstinstanzliche Erwägung kann keine gefestigte Verfassungsdogmatik aushebeln – ohne ein ausdrückliches Mandat des parlamentarischen Gesetzgebers entsteht daraus noch kein tragfähiger Präzedenzfall.',
                explain: {
                  en: 'She calls for calm: it is an interesting signal from a single lower civil chamber, not a binding precedent (a) and not a setback (c), because only parliament can create a solid legal basis (b).',
                  ne: 'यो एक तल्लो इजलासको चाखलाग्दो संकेत मात्र हो; संसदको स्पष्ट कानुनबिना यसले बाध्यकारी नजिर नबनाउने उनको निष्कर्ष छ (b)।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt:
                  'Was hält Frau Lindner den Bedenken von Wirtschafts- und Landwirtschaftsverbänden entgegen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Unternehmen ihre Vorhaben künftig ohnehin nur noch außerhalb Europas planen sollten.' },
                  { key: 'b', label: 'b', text: 'Dass die Verbände ihre Ablehnung bereits weitgehend aufgegeben und Reformen begrüßt haben.' },
                  { key: 'c', label: 'c', text: 'Dass bereits das geltende europäische Artenschutzrecht enge Grenzen setzt und klare Regeln sogar Planungssicherheit schaffen könnten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Perspektivwechsel-Falle',
                  en: 'Perspective-shift trap',
                  ne: 'दृष्टिकोण मोडिने जाल',
                },
                evidence:
                  'Dabei wird allerdings oft übersehen, dass schon das geltende europäische Artenschutzrecht strenge Schranken zieht – ein klares Treuhandmodell könnte Verfahren sogar berechenbarer machen',
                explain: {
                  en: 'While industry fears endless delays, Lindner replies that EU species-protection law already sets strict limits and a well-defined trusteeship could make procedures more predictable (c).',
                  ne: 'उद्योगीहरूले अनिश्चितताको डर देखाए पनि युरोपेली प्रजाति संरक्षण कानुनले पहिले नै कडा सीमा तोकेको र स्पष्ट ट्रस्ट मोडलले प्रक्रिया अझ अनुमानयोग्य बनाउने उनी बताउँछिन् (c)।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt:
                  'Weshalb hält Frau Lindner den Klimabeschluss des Bundesverfassungsgerichts von 2021 trotz fehlender Nennung von „Naturrechten“ für wegweisend?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil er Flüssen und Wäldern indirekt ein Grundrecht auf Schadenersatz zugesprochen hat.' },
                  { key: 'b', label: 'b', text: 'Weil er die künftige Freiheit der Menschen verbindlich an heutige ökologische Grenzen geknüpft hat.' },
                  { key: 'c', label: 'c', text: 'Weil er sämtliche kommunalen Umweltbehörden direkt dem Verfassungsgericht unterstellt hat.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Präzise-Rechtsfolge-Falle',
                  en: 'Exact-legal-effect trap',
                  ne: 'ठ्याक्कै कानुनी प्रभावको जाल',
                },
                evidence:
                  'Indem es die Freiheitsrechte künftiger Generationen unmittelbar an heutige ökologische Belastungsgrenzen gekoppelt hat',
                explain: {
                  en: 'The court stayed within human constitutional rights—never granting compensation rights to forests (a)—yet broke new ground by tying future generations’ liberty directly to today’s ecological limits (b).',
                  ne: 'अदालतले मानवीय मौलिक हकभित्रै रहेर भावी पुस्ताको स्वतन्त्रतालाई आजको वातावरणीय सीमासँग जोडिदिएको हुनाले यो फैसला मार्गदर्शक बनेको हो (b)।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt:
                  'Welchen praktischen Vorteil verspricht sich Frau Lindner von einem eigenen Wiederherstellungsanspruch für geschädigte Moore?',
                options: [
                  { key: 'a', label: 'a', text: 'Behörden müssten künftig begründen, warum sie nicht handeln, statt dass Kritiker jeden Verstoß erst nachweisen müssen.' },
                  { key: 'b', label: 'b', text: 'Private Eigentümer würden automatisch entschädigungslos enteignet.' },
                  { key: 'c', label: 'c', text: 'Wissenschaftliche Gutachten vor Gericht würden dadurch vollständig überflüssig.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Beweislast-Umkehr-Falle',
                  en: 'Burden-of-proof shift trap',
                  ne: 'प्रमाणको भार उल्टिने जाल',
                },
                evidence:
                  'Beim Moor dreht sich vor allem die Beweislast: … mit einem ausdrücklichen Wiederherstellungsanspruch müssten Behörden umgekehrt rechtfertigen, warum sie untätig bleiben',
                explain: {
                  en: 'The key practical change is reversing the burden of proof (“Beweislast”): instead of challengers proving an action is unlawful, authorities must justify doing nothing before damage becomes irreversible (a).',
                  ne: 'यसले प्रमाणको भार („Beweislast“) उल्ट्याउँछ — अब आलोचकले गल्ती प्रमाणित गर्नुको साटो निकायले किन कदम नचालेको भनेर कारण दिनुपर्छ (a)।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt:
                  'Warum rät Frau Lindner davon ab, Rechtsmodelle aus Ecuador oder Neuseeland unverändert in Deutschland einzuführen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil diese Ansätze in ihren Herkunftsländern juristisch bereits vollständig gescheitert seien.' },
                  { key: 'b', label: 'b', text: 'Weil sie dort ausschließlich für Meeresküsten und nicht für Binnengewässer gelten.' },
                  { key: 'c', label: 'c', text: 'Weil sie aus anderen kulturellen Weltbildern und Verfassungstraditionen erwachsen sind.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Anerkennung-mit-Grenze-Falle',
                  en: 'Admiration-with-limit trap',
                  ne: 'प्रशंसासहितको सीमाको जाल',
                },
                evidence:
                  'doch diese Rechtsfiguren wurzeln in spezifischen indigenen Weltbildern und Verfassungstraditionen, die man nicht per Kopiervorlage auf das deutsche Verwaltungsrecht übertragen kann.',
                explain: {
                  en: 'She admires those pioneering models (ruling out a) and cites a river in New Zealand (ruling out b), explaining that they grew out of distinct indigenous worldviews and constitutional cultures that cannot be copy-pasted (c).',
                  ne: 'उनले ती मोडलको साहसको प्रशंसा गर्दै तिनीहरू फरक आदिवासी विश्वदृष्टिकोण र संवैधानिक परम्पराबाट आएकाले जर्मनीमा हुबहु सार्न नमिल्ने बताउँछिन् (c)।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt:
                  'Welchen Weg hält Frau Lindner für das deutsche Umweltrecht in den kommenden zehn Jahren für am realistischsten?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine schnelle, umfassende Neufassung des gesamten Grundgesetzes.' },
                  { key: 'b', label: 'b', text: 'Den schrittweisen Ausbau von Treuhandschaften und Verbandsklagen im europäischen Rahmen.' },
                  { key: 'c', label: 'c', text: 'Die Rückkehr zu rein freiwilligen Selbstverpflichtungen von Industrie und Kommunen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schlussfazit-Kontrast-Falle',
                  en: 'Closing-contrast trap',
                  ne: 'अन्तिम निष्कर्षको जाल',
                },
                evidence:
                  'Realistisch für die nächsten zehn Jahre ist deshalb kein spektakulärer Grundgesetzumbau, sondern ein schrittweiser Ausbau ökologischer Treuhandschaften und starker Verbandsklagerechte im europäischen Verbund.',
                explain: {
                  en: 'In her final sentence, she rejects a sweeping rewrite of the Basic Law (a) and favors step-by-step expansion of ecological trusteeships and collective standing within EU law (b).',
                  ne: 'अन्तिम वाक्यमा उनले संविधानको ठूलो फेरबदल (a) होइन, युरोपेली ढाँचाभित्र क्रमशः ट्रस्ट र सामुदायिक मुद्दाको अधिकार विस्तार गर्नु व्यावहारिक हुने बताउँछिन् (b)।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 80 Minuten · 30 Aufgaben (Teil 1: 10 · T2: 6 · T3: 6 · T4: 8)
  // ===========================================================================
  lesen: {
    minutes: 80,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Kommentar / Feuilleton (10 mc4 = Items 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Kommentar / Feuilleton',
        suggestedMin: 25,
        directionsDe:
          'Lesen Sie den folgenden Essay aus einer Wochenzeitung. Wählen Sie bei den Aufgaben 1 bis 10 jeweils die Lösung (a, b, c oder d), die am besten zum Text passt.',
        documents: [
          {
            docType: 'article',
            header: 'Die Erschöpfung der Gewissheit',
            subhead:
              'Warum unsere Gesellschaft Fachwissen zugleich vergöttert und beargwöhnt – ein Essay über Autorität, Zweifel und demokratische Urteilskraft',
            paragraphs: [
              {
                de: 'Man könnte meinen, das zwanzigste Jahrhundert habe die Frage nach der Autorität des Wissens endgültig zugunsten der Wissenschaft entschieden. Noch nie flossen so gewaltige Mittel in Labore, Denkfabriken und statistische Erhebungen; kaum ein politischer Entwurf wagt sich heute ohne begleitendes Gutachten an die Öffentlichkeit. Und doch durchzieht die Gegenwart ein merkwürdiger Zwiespalt: Dieselben Bürger, die sich im Ernstfall selbstverständlich auf modernste Diagnostik oder präzise Wettermodelle verlassen, begegnen wissenschaftlichen Empfehlungen in öffentlichen Streitfragen oft mit einer Gereiztheit, die weit über gesunde Skepsis hinausgeht.',
                marks: [
                  ['kaum ein politischer Entwurf wagt sich heute ohne begleitendes Gutachten an die Öffentlichkeit', 'clue'],
                  ['merkwürdiger Zwiespalt', 'clue'],
                  ['begegnen wissenschaftlichen Empfehlungen in öffentlichen Streitfragen oft mit einer Gereiztheit, die weit über gesunde Skepsis hinausgeht', 'answer'],
                ],
              },
              {
                de: 'Wer diese Gereiztheit vorschnell als bloße Bildungsferne oder irrationale Fortschrittsfeindschaft abtut, macht es sich zu bequem. Häufig entzündet sich das Unbehagen gerade an der unbewussten Verwechslung zweier völlig verschiedener Erwartungen. Im Alltag suchen Menschen verständlicherweise Verlässlichkeit – ein klares Ja oder Nein, an dem sich Lebenspläne ausrichten lassen. Forschung dagegen lebt von ihrer methodischen Vorläufigkeit: Sie korrigiert ältere Befunde im Licht neuer Daten, engt Fehlerkorridore ein und verwirft Hypothesen, sobald bessere Erklärungen vorliegen. Was innerhalb der Fachwelt als Ausweis intellektueller Redlichkeit gilt, wirkt nach außen allzu leicht wie wankelmütige Beliebigkeit.',
                marks: [
                  ['Wer diese Gereiztheit vorschnell als bloße Bildungsferne oder irrationale Fortschrittsfeindschaft abtut, macht es sich zu bequem.', 'answer'],
                  ['Forschung dagegen lebt von ihrer methodischen Vorläufigkeit', 'clue'],
                  ['Was innerhalb der Fachwelt als Ausweis intellektueller Redlichkeit gilt, wirkt nach außen allzu leicht wie wankelmütige Beliebigkeit.', 'answer'],
                ],
              },
              {
                de: 'Hinzu kommt eine stille Rollenverschiebung im politischen Raum. Je schwerer sich Regierungen damit tun, unbequeme Zumutungen offen als Wertentscheidungen zu begründen, desto lieber verstecken sie sich hinter dem Satz, man folge lediglich „den Fakten“. Das scheint kurzfristig entlastend, erweist sich langfristig aber als Bärendienst für beide Seiten. Denn sobald Experten als vermeintliche Schiedsrichter über Lebensweisen auftreten müssen, zieht die unvermeidliche Wut über politische Kompromisse direkt in die Hörsäle und Institute ein. Die Wissenschaft wird nicht etwa mächtiger, sondern verletzlicher.',
                marks: [
                  ['verstecken sie sich hinter dem Satz, man folge lediglich „den Fakten“', 'answer'],
                  ['erweist sich langfristig aber als Bärendienst für beide Seiten', 'clue'],
                  ['Die Wissenschaft wird nicht etwa mächtiger, sondern verletzlicher.', 'answer'],
                ],
              },
              {
                de: 'Ein Blick in die frühe Neuzeit zeigt, dass die Spannung zwischen Fachautorität und allgemeiner Urteilskraft keineswegs erst im Zeitalter sozialer Netzwerke erfunden wurde. Als die ersten naturforschenden Akademien im siebzehnten Jahrhundert öffentliche Experimente veranstalteten, luden sie bewusst auch gelehrte Laien als Zeugen ein. Wahrheit sollte nicht länger aus dem abgeschotteten Arkanum einzelner Gelehrter verkündet, sondern durch nachvollziehbare Verfahren vor aller Augen beglaubigt werden. Genau dieses Versprechen der Nachvollziehbarkeit gerät heute unter Druck, weil moderne Modelle so hochspezialisiert sind, dass selbst Nachbardisziplinen kaum noch jede Gleichung nachrechnen können.',
                marks: [
                  ['keineswegs erst im Zeitalter sozialer Netzwerke erfunden wurde', 'trap'],
                  ['luden sie bewusst auch gelehrte Laien als Zeugen ein', 'clue'],
                  ['weil moderne Modelle so hochspezialisiert sind, dass selbst Nachbardisziplinen kaum noch jede Gleichung nachrechnen können', 'answer'],
                ],
              },
              {
                de: 'Diese unvermeidliche Arbeitsteilung des Wissens hat eine heikle Konsequenz: Demokratische Gesellschaften kommen ohne ein begründetes Zutrauen in Institutionen schlicht nicht aus. Niemand kann zugleich Virologe, Energierechtler und Klimamodellierer sein. Das vielbeschworene Motto, man möge „selbst recherchieren“, verkennt deshalb die Architektur moderner Erkenntnis. Wer nach drei Stunden im Netz glaubt, jahrzehntelange Prüfverfahren aus dem Stand widerlegen zu können, übt nicht etwa mündige Kritik, sondern verwechselt Informationsfülle mit Urteilskompetenz.',
                marks: [
                  ['kommen ohne ein begründetes Zutrauen in Institutionen schlicht nicht aus', 'clue'],
                  ['Das vielbeschworene Motto, man möge „selbst recherchieren“, verkennt deshalb die Architektur moderner Erkenntnis.', 'answer'],
                  ['verwechselt Informationsfülle mit Urteilskompetenz', 'answer'],
                ],
              },
              {
                de: 'Zugleich darf dieses notwendige Vertrauen niemals in blinde Gefolgschaft umschlagen. Institutionen verdienen Glaubwürdigkeit nicht qua Briefkopf oder Tradition, sondern nur, solange ihre inneren Kontrollmechanismen tatsächlich greifen – von offengelegten Interessenkonflikten über replizierbare Daten bis zur fairen Einbindung abweichender Fachstimmen. Wo Akademien, Behörden oder Sachverständigenräte berechtigte Rückfragen von oben herab abbügeln, nähren sie unfreiwillig genau jenen Zynismus, den sie in Sonntagsreden beklagen.',
                marks: [
                  ['darf dieses notwendige Vertrauen niemals in blinde Gefolgschaft umschlagen', 'clue'],
                  ['solange ihre inneren Kontrollmechanismen tatsächlich greifen', 'answer'],
                  ['berechtigte Rückfragen von oben herab abbügeln, nähren sie unfreiwillig genau jenen Zynismus', 'answer'],
                ],
              },
              {
                de: 'Was wir heute erleben, ist daher weniger das Ende der Vernunft als vielmehr das Ende einer bequemen Illusion: der Illusion, Fachwissen könne der Demokratie den mühsamen Streit über Prioritäten abnehmen. Reife Bürgerschaften erkennen an, dass Wissenschaft uns verlässlich sagt, welche Folgen unser Handeln wahrscheinlich auslöst – aber nicht, wie wir gemeinsam leben wollen. Erst wenn diese Grenze wieder nüchtern geachtet wird, verliert die Gewissheit ihren falschen Glanz, und der fruchtbare Zweifel findet zurück an seinen eigentlichen Platz.',
                marks: [
                  ['weniger das Ende der Vernunft als vielmehr das Ende einer bequemen Illusion', 'answer'],
                  ['dass Wissenschaft uns verlässlich sagt, welche Folgen unser Handeln wahrscheinlich auslöst – aber nicht, wie wir gemeinsam leben wollen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc4',
            prompt: 'Welchen Widerspruch stellt die Verfasserin im ersten Absatz heraus?',
            options: [
              { key: 'a', label: 'a', text: 'Die Politik kürzt trotz steigender Krisen fortlaufend die Mittel für Forschungsinstitute.' },
              { key: 'b', label: 'b', text: 'Wissenschaftler verweigern zunehmend die Teilnahme an öffentlichen Gutachten.' },
              { key: 'c', label: 'c', text: 'Menschen nutzen im Alltag fraglos wissenschaftliche Technik, reagieren in öffentlichen Debatten aber oft misstrauisch auf Fachrat.' },
              { key: 'd', label: 'd', text: 'Wettermodelle und medizinische Verfahren gelten heute als ebenso unzuverlässig wie politische Prognosen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegensatz-Spannung-Falle',
              en: 'Core-paradox check',
              ne: 'मुख्य विरोधाभास पहिचान',
            },
            evidence:
              'Dieselben Bürger, die sich im Ernstfall selbstverständlich auf modernste Diagnostik oder präzise Wettermodelle verlassen, begegnen wissenschaftlichen Empfehlungen in öffentlichen Streitfragen oft mit einer Gereiztheit',
            explain: {
              en: 'Paragraph 1 highlights the split (“Zwiespalt”) between casually trusting science in medical care or weather forecasts while reacting with irritation to expert recommendations in public policy debates (c).',
              ne: 'पहिलो अनुच्छेदले दैनिक जीवनमा चिकित्सा वा मौसम पूर्वानुमानमा सहजै विश्वास गर्ने तर सार्वजनिक बहसमा विशेषज्ञको सल्लाहप्रति चिढिने विरोधाभास देखाएको छ (c)।',
            },
          },
          {
            num: 2,
            format: 'mc4',
            prompt: 'Wie bewertet der Essay gängige Erklärungen, nach denen Wissenschaftsskepsis schlicht aus mangelnder Bildung entsteht?',
            options: [
              { key: 'a', label: 'a', text: 'Er hält sie für zu vereinfachend, weil das Problem oft aus einem Missverständnis über die Vorläufigkeit von Forschung erwächst.' },
              { key: 'b', label: 'b', text: 'Er stimmt ihnen vollständig zu und fordert verbindliche Pflichtkurse in Statistik für Erwachsene.' },
              { key: 'c', label: 'c', text: 'Er widerlegt sie mit dem Hinweis, dass gebildete Bürger grundsätzlich keine Zweifel an Gutachten äußern.' },
              { key: 'd', label: 'd', text: 'Er sieht darin den einzigen plausiblen Grund für die schwindende Autorität klassischer Akademien.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Autorenhaltung-Falle',
              en: 'Author-stance trap',
              ne: 'लेखकको दृष्टिकोणको जाल',
            },
            evidence:
              'Wer diese Gereiztheit vorschnell als bloße Bildungsferne oder irrationale Fortschrittsfeindschaft abtut, macht es sich zu bequem.',
            explain: {
              en: 'The author calls that dismissal too easy (“macht es sich zu bequem”) and traces the tension to a clash between everyday hunger for certainty and science’s built-in habit of revising findings (a).',
              ne: 'लेखकले यसलाई केवल अशिक्षा भन्नु सजिलो बाटो रोज्नु मात्र हो भन्दै खास कारण वैज्ञानिक ज्ञानको अस्थायी र सुधारिने स्वभाव नबुझ्नु हो भनेका छन् (a)।',
            },
          },
          {
            num: 3,
            format: 'mc4',
            prompt: 'Warum wirken Korrekturen älterer Studienergebnisse auf Außenstehende laut Absatz 2 oft irritierend?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Fachzeitschriften ältere Irrtümer grundsätzlich unter Verschluss halten.' },
              { key: 'b', label: 'b', text: 'Weil Forschende sich weigern, neue Daten überhaupt in ihre Modelle einzubeziehen.' },
              { key: 'c', label: 'c', text: 'Weil politische Parteien jede wissenschaftliche Korrektur sofort gesetzlich verbieten wollen.' },
              { key: 'd', label: 'd', text: 'Weil ein normaler Qualitätsbeweis der Forschung im Alltag leicht als Unentschlossenheit fehlgedeutet wird.' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Innen-vs.-Außenperspektive',
              en: 'Insider-vs.-outsider contrast',
              ne: 'भित्री र बाहिरी बुझाइको फरक',
            },
            evidence:
              'Was innerhalb der Fachwelt als Ausweis intellektueller Redlichkeit gilt, wirkt nach außen allzu leicht wie wankelmütige Beliebigkeit.',
            explain: {
              en: 'Inside research, updating conclusions in light of new data proves honesty; to outsiders looking for fixed rules, it easily looks like wishy-washy inconsistency (“wankelmütige Beliebigkeit”) (d).',
              ne: 'अनुसन्धान क्षेत्रभित्र नयाँ तथ्यअनुसार सुधार गर्नु इमानदारी मानिन्छ, तर बाहिरबाट हेर्दा त्यो अस्थिरता र ढुलमुलेपनजस्तो देखिन पुग्छ (d)।',
            },
          },
          {
            num: 4,
            format: 'mc4',
            prompt: 'Was bedeutet die Aussage im dritten Absatz, die Berufung der Politik auf „die Fakten“ sei ein „Bärendienst“?',
            options: [
              { key: 'a', label: 'a', text: 'Sie verhilft den Universitäten zu dauerhaft größeren Budgets und mehr politischem Einfluss.' },
              { key: 'b', label: 'b', text: 'Sie schadet letztlich Politik und Forschung gleichermaßen, weil Unmut über Wertentscheidungen auf die Wissenschaft abgelenkt wird.' },
              { key: 'c', label: 'c', text: 'Sie beschleunigt parlamentarische Verfahren, ohne die Glaubwürdigkeit der Gutachter zu berühren.' },
              { key: 'd', label: 'd', text: 'Sie zwingt Regierungen dazu, künftig sämtliche Gutachten durch Volksabstimmungen zu ersetzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Idiomatik-Falle („Bärendienst“)',
              en: 'Idiom-meaning trap (“Bärendienst”)',
              ne: 'टुक्काको सही अर्थ („Bärendienst“)',
            },
            evidence:
              'erweist sich langfristig aber als Bärendienst für beide Seiten. Denn sobald Experten als vermeintliche Schiedsrichter über Lebensweisen auftreten müssen, zieht die unvermeidliche Wut über politische Kompromisse direkt in die Hörsäle und Institute ein.',
            explain: {
              en: '“Ein Bärendienst” means a well-intended or convenient move that backfires badly: hiding political value choices behind “the facts” makes science a lightning rod for public anger and leaves it more vulnerable (b).',
              ne: '„Bärendienst“ भनेको फाइदा खोज्दा उल्टै हानि हुनु हो — नेताले आफ्ना निर्णय „तथ्य“ पछाडि लुकाउँदा राजनीतिक रिस सीधै विज्ञानमाथि खनिन्छ (b)।',
            },
          },
          {
            num: 5,
            format: 'mc4',
            prompt: 'Welchen Zweck erfüllt der historische Rückblick auf das 17. Jahrhundert im vierten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Er soll belegen, dass frühe Akademien Laien grundsätzlich aus allen Experimenten ausschlossen.' },
              { key: 'b', label: 'b', text: 'Er macht deutlich, dass naturwissenschaftliche Modelle damals bereits ebenso kompliziert waren wie heute.' },
              { key: 'c', label: 'c', text: 'Er zeigt, dass das Ideal öffentlicher Nachvollziehbarkeit alt ist, heute aber durch extreme Spezialisierung schwerer einzulösen ist.' },
              { key: 'd', label: 'd', text: 'Er beweist, dass soziale Netzwerke die einzige Ursache moderner Zweifel an Fachleuten sind.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Textfunktion-Falle',
              en: 'Paragraph-function check',
              ne: 'अनुच्छेदको उद्देश्य पहिचान',
            },
            evidence:
              'Wahrheit sollte nicht länger aus dem abgeschotteten Arkanum einzelner Gelehrter verkündet, sondern durch nachvollziehbare Verfahren vor aller Augen beglaubigt werden. Genau dieses Versprechen der Nachvollziehbarkeit gerät heute unter Druck, weil moderne Modelle so hochspezialisiert sind',
            explain: {
              en: 'Early academies invited educated lay witnesses to make truth visibly verifiable; the author uses this history to contrast that old ideal with today’s hyper-specialization, where even neighboring fields cannot check every equation (c).',
              ne: '१७औँ शताब्दीका एकेडेमीले सर्वसाधारण साक्षी राखेर विश्वास निर्माण गरेका थिए; अहिलेको उच्च विशेषज्ञताले त्यो प्रत्यक्ष जाँचको वाचा कठिन बनाएको देखाउन यो इतिहास ल्याइएको हो (c)।',
            },
          },
          {
            num: 6,
            format: 'mc4',
            prompt: 'Warum kritisiert der Text im fünften Absatz die verbreitete Aufforderung, man solle „selbst recherchieren“?',
            options: [
              { key: 'a', label: 'a', text: 'Weil der bloße Zugriff auf viele Online-Quellen nicht die fachliche Urteilskraft arbeitsteiliger Prüfverfahren ersetzt.' },
              { key: 'b', label: 'b', text: 'Weil frei zugängliche Studien im Internet fast immer absichtlich gefälscht sind.' },
              { key: 'c', label: 'c', text: 'Weil normale Bürger grundsätzlich davon abgehalten werden sollten, sich über Politik zu informieren.' },
              { key: 'd', label: 'd', text: 'Weil die Recherche im Netz meist deutlich länger dauert als ein reguläres Hochschulstudium.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Schlagwort-Dekonstruktion',
              en: 'Slogan-critique check',
              ne: 'प्रचलित नाराको आलोचना जाँच',
            },
            evidence:
              'Wer nach drei Stunden im Netz glaubt, jahrzehntelange Prüfverfahren aus dem Stand widerlegen zu können, übt nicht etwa mündige Kritik, sondern verwechselt Informationsfülle mit Urteilskompetenz.',
            explain: {
              en: 'Because modern knowledge relies on specialized division of labor, mistaking three hours of web browsing (“Informationsfülle”) for trained judgment (“Urteilskompetenz”) misunderstands how inquiry works (a).',
              ne: 'तीन घण्टा इन्टरनेट खोजेर दशकौँको जाँच प्रक्रियालाई काट्न खोज्नु सूचनाको थुप्रोलाई नै सही निर्णय क्षमता ठान्ने भूल हो (a)।',
            },
          },
          {
            num: 7,
            format: 'mc4',
            prompt: 'Unter welcher Bedingung verdienen wissenschaftliche Institutionen laut Absatz 6 das Vertrauen der Öffentlichkeit?',
            options: [
              { key: 'a', label: 'a', text: 'Sobald sie eine lange historische Tradition und staatliche Anerkennung vorweisen können.' },
              { key: 'b', label: 'b', text: 'Nur wenn ihre Selbstkontrolle funktioniert und sie kritische Nachfragen ernsthaft sowie transparent behandeln.' },
              { key: 'c', label: 'c', text: 'Nur wenn abweichende Stimmen innerhalb des Fachs vollständig unterbunden werden.' },
              { key: 'd', label: 'd', text: 'Sobald alle Bürger ihre Ergebnisse ohne Rückfragen als endgültige Wahrheit akzeptieren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bedingungs-Umkehr-Falle',
              en: 'Condition-reversal trap',
              ne: 'सर्त उल्ट्याउने जाल',
            },
            evidence:
              'Institutionen verdienen Glaubwürdigkeit nicht qua Briefkopf oder Tradition, sondern nur, solange ihre inneren Kontrollmechanismen tatsächlich greifen – von offengelegten Interessenkonflikten über replizierbare Daten bis zur fairen Einbindung abweichender Fachstimmen.',
            explain: {
              en: 'The essay explicitly rules out prestige or letterhead (“nicht qua Briefkopf oder Tradition”) and demands functioning internal checks, transparent conflicts of interest, and respectful engagement with fair questions (b).',
              ne: 'संस्थाको पुरानो नाम वा लेटरहेडले होइन, भित्री जाँच प्रणाली, पारदर्शिता र जायज प्रश्नप्रतिको सम्मानले मात्र विश्वास टिकाउँछ (b)।',
            },
          },
          {
            num: 8,
            format: 'mc4',
            prompt: 'Was passiert nach Ansicht der Verfasserin, wenn Expertenräte berechtigte Fragen aus der Bevölkerung herablassend zurückweisen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Debatte beruhigt sich rasch, weil fachliche Autorität wiederhergestellt wird.' },
              { key: 'b', label: 'b', text: 'Die Parlamente übernehmen automatisch die wissenschaftliche Datenerhebung.' },
              { key: 'c', label: 'c', text: 'Journalisten verzichten fortan darauf, über Gutachten zu berichten.' },
              { key: 'd', label: 'd', text: 'Sie verstärken ungewollt genau jene zynische Ablehnung, die sie öffentlich bedauern.' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Ironie-Ursache-Wirkung',
              en: 'Unintended-consequence check',
              ne: 'उल्टो परिणाम पहिचान',
            },
            evidence:
              'Wo Akademien, Behörden oder Sachverständigenräte berechtigte Rückfragen von oben herab abbügeln, nähren sie unfreiwillig genau jenen Zynismus, den sie in Sonntagsreden beklagen.',
            explain: {
              en: 'Brushing off legitimate questions condescendingly (“von oben herab abbügeln”) unintentionally feeds the exact cynicism those bodies lament in ceremonial speeches (d).',
              ne: 'जायज प्रश्नलाई माथिबाट हेपेर टार्दा („von oben herab abbügeln“) संस्थाहरूले आफैँ निन्दा गर्ने अविश्वास र व्यङ्ग्यलाई नजानिँदो गरी मलजल गर्छन् (d)।',
            },
          },
          {
            num: 9,
            format: 'mc4',
            prompt: 'Wie grenzt der Schlussabsatz die Aufgaben von Wissenschaft und Demokratie voneinander ab?',
            options: [
              { key: 'a', label: 'a', text: 'Wissenschaft legt die gesellschaftlichen Ziele fest, während die Demokratie bloß für deren Finanzierung sorgt.' },
              { key: 'b', label: 'b', text: 'Beide Bereiche sollten künftig vollständig getrennt werden, damit kein Austausch mehr stattfindet.' },
              { key: 'c', label: 'c', text: 'Forschung klärt wahrscheinliche Folgen unseres Handelns, aber die Wahl gemeinsamer Lebensziele bleibt demokratische Entscheidung.' },
              { key: 'd', label: 'd', text: 'Demokratische Mehrheiten können naturwissenschaftliche Befunde jederzeit durch Abstimmung außer Kraft setzen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kernaussage-Präzision',
              en: 'Core-thesis precision check',
              ne: 'मुख्य निचोडको सटीकता',
            },
            evidence:
              'dass Wissenschaft uns verlässlich sagt, welche Folgen unser Handeln wahrscheinlich auslöst – aber nicht, wie wir gemeinsam leben wollen.',
            explain: {
              en: 'The closing paragraph draws a crisp boundary: science clarifies likely consequences of our choices, while deciding how we want to live together remains a democratic dispute over priorities (c).',
              ne: 'अन्तिम अनुच्छेदले स्पष्ट सीमा कोर्छ — विज्ञानले हाम्रा कदमका सम्भावित परिणाम बताउँछ, तर हामी कस्तो समाजमा बाँच्ने भन्ने निर्णय लोकतान्त्रिक बहसकै विषय हो (c)।',
            },
          },
          {
            num: 10,
            format: 'mc4',
            prompt: 'Welcher Gesamttitel würde den Grundton und die Hauptthese des Essays am treffendsten zusammenfassen?',
            options: [
              { key: 'a', label: 'a', text: 'Warum die Demokratie künftig ohne wissenschaftliche Beratung auskommen muss' },
              { key: 'b', label: 'b', text: 'Vertrauen mit offenen Augen: Über die richtige Arbeitsteilung zwischen Expertise und Demokratie' },
              { key: 'c', label: 'c', text: 'Das Ende der Vernunft: Wie das Internet jahrhundertealte Forschung zerstörte' },
              { key: 'd', label: 'd', text: 'Zurück ins siebzehnte Jahrhundert: Laien als die besseren Gutachter' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverständnis-Extrem-Falle',
              en: 'Extreme-summary trap',
              ne: 'अतिवादी सारांशको जाल',
            },
            evidence:
              'weniger das Ende der Vernunft als vielmehr das Ende einer bequemen Illusion … Erst wenn diese Grenze wieder nüchtern geachtet wird, verliert die Gewissheit ihren falschen Glanz, und der fruchtbare Zweifel findet zurück an seinen eigentlichen Platz.',
            explain: {
              en: 'Options (a), (c), and (d) push extreme positions the essay explicitly rejects (e.g., “weniger das Ende der Vernunft”); only (b) captures its balanced plea for open-eyed trust and clear role boundaries.',
              ne: 'विकल्प (a), (c) र (d) ले निबन्धले अस्वीकार गरेका अतिवादी कुरा गर्छन्; केवल (b) ले सचेत विश्वास र विशेषज्ञता-लोकतन्त्रको सन्तुलित भूमिका समेट्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Textabschnitte zuordnen (4 Cards a–d · 6 match = Items 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Textabschnitte zuordnen',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die vier Abschnitte (a–d) eines literaturkritischen Dossiers zur deutschsprachigen Gegenwartsliteratur. Ordnen Sie den Aussagen 11 bis 16 jeweils den passenden Abschnitt zu. Jeder Abschnitt kann mehrfach gewählt werden.',
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Abschnitte (a–d) · Gegenwartsliteratur im Umbruch',
            cards: [
              {
                key: 'a',
                title: 'Die Konjunktur der Autofiktion',
                de: 'Kaum eine Schreibweise prägt die deutschsprachige Prosa der letzten Jahre so stark wie das schillernde Grenzgebiet zwischen Autobiografie und Roman. Wenn Erzählerinnen den eigenen Namen tragen und familiäre Brüche, Herkunftsfragen oder Klassenerfahrungen ausbreiten, vermuten viele Leser dahinter ein ungefiltertes Bekenntnis. Doch diese scheinbare Unmittelbarkeit trügt: Gerade gelungene Autofiktion lebt von strenger Auswahl, bewussten Auslassungen und kalkulierter sprachlicher Distanz. Authentizität ist hier kein roher Lebensstoff, sondern ein kunstvoll hergestellter Effekt – wer ihn mit bloßem Tagebuchschreiben verwechselt, übersieht die eigentliche kompositorische Arbeit.',
                marks: [
                  ['vermuten viele Leser dahinter ein ungefiltertes Bekenntnis', 'trap'],
                  ['Gerade gelungene Autofiktion lebt von strenger Auswahl, bewussten Auslassungen und kalkulierter sprachlicher Distanz.', 'answer'],
                  ['Authentizität ist hier kein roher Lebensstoff, sondern ein kunstvoll hergestellter Effekt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Kleine Verlage als literarische Werkstätten',
                de: 'Schaut man auf die Shortlists großer Buchpreise, überrascht immer wieder, wie viele herausragende Debüts und kühne Übersetzungen zunächst in winzigen unabhängigen Verlagen erscheinen. Oft entdecken deren Lektorinnen formale Wagnisse lange bevor große Publikumsverlage die Autorinnen später mit üppigen Vorschüssen abwerben. Die Kehrseite dieser Pionierarbeit ist wirtschaftlich ernüchternd: Nicht ein Mangel an außergewöhnlichen Manuskripten bedroht viele Kleinverlage, sondern explodierende Papierpreise, hohe Rabattforderungen des Zwischenbuchhandels und der schwindende Platz auf den Auslagetischen der Kettenbuchhandlungen.',
                marks: [
                  ['entdecken deren Lektorinnen formale Wagnisse lange bevor große Publikumsverlage die Autorinnen später mit üppigen Vorschüssen abwerben', 'answer'],
                  ['Nicht ein Mangel an außergewöhnlichen Manuskripten bedroht viele Kleinverlage, sondern explodierende Papierpreise, hohe Rabattforderungen des Zwischenbuchhandels und der schwindende Platz auf den Auslagetischen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Literaturkritik im Zeitalter der Algorithmen',
                de: 'Jahrzehntelang entschieden wenige prominente Feuilletons darüber, welche Neuerscheinungen im Gespräch blieben. Heute entstehen Bestseller häufig binnen Tagen über kurze Videoclips, Lesepodcasts und vernetzte Empfehlungskanäle, die vor allem jüngere Käufer erreichen. Zweifellos hat diese Verschiebung den Zugang zur Literatur demokratisiert und verstaubte Eliten aufgebrochen. Zugleich verschiebt sich das Bewertungsmaß: Schnelle emotionale Identifikation und griffige Lesegefühle verdrängen nicht selten jene langsame, am Textaufbau geschulte Analyse, die Widersprüche aushält und auch sperrige Werke gegen den ersten Eindruck verteidigt.',
                marks: [
                  ['hat diese Verschiebung den Zugang zur Literatur demokratisiert', 'trap'],
                  ['Schnelle emotionale Identifikation und griffige Lesegefühle verdrängen nicht selten jene langsame, am Textaufbau geschulte Analyse', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Mehrsprachigkeit und neue Stimmen',
                de: 'Zu den vitalsten Impulsen der aktuellen deutschsprachigen Literatur zählen Autorinnen und Autoren, die aus anderen Sprachräumen ins Deutsche gewechselt sind oder zwischen mehreren Idiomen schreiben. Wer ihre Bücher reflexartig in die Schublade „Migrationsliteratur“ steckt, verengt den Blick jedoch unzulässig auf biografische Themen und entwertet ihre ästhetische Eigenständigkeit. Tatsächlich erweitern ungewohnte Bildwelten, fremde Satzrhythmen und feine Perspektivwechsel das Deutsche von innen heraus – weit entfernt von jedem behaupteten Sprachverfall erweisen sie sich als fruchtbare Erneuerung seiner Ausdruckskraft.',
                marks: [
                  ['reflexartig in die Schublade „Migrationsliteratur“ steckt, verengt den Blick jedoch unzulässig auf biografische Themen und entwertet ihre ästhetische Eigenständigkeit', 'answer'],
                  ['erweitern ungewohnte Bildwelten, fremde Satzrhythmen und feine Perspektivwechsel das Deutsche von innen heraus', 'answer'],
                  ['fruchtbare Erneuerung seiner Ausdruckskraft', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'match',
            prompt:
              'Unabhängige Häuser tragen oft das frühe Risiko für experimentelle Talente, bevor finanzkräftige Konzerne diese übernehmen.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Branchen-Rollen-Zuordnung',
              en: 'Market-role match',
              ne: 'बजार भूमिकाको मेल',
            },
            evidence:
              'Oft entdecken deren Lektorinnen formale Wagnisse lange bevor große Publikumsverlage die Autorinnen später mit üppigen Vorschüssen abwerben.',
            explain: {
              en: 'Section b describes how tiny independent presses take formal risks on debuts long before major publishers poach those writers with generous advances.',
              ne: 'खण्ड b मा साना स्वतन्त्र प्रकाशकले सुरुको जोखिम लिएर नयाँ लेखक चिनाउने र पछि ठूला प्रकाशकले बढी अग्रिम रकम दिएर तान्ने कुरा उल्लेख छ।',
            },
          },
          {
            num: 12,
            format: 'match',
            prompt:
              'Pauschale biografische Etiketten lenken davon ab, die künstlerische Leistung mehrsprachiger Schriftsteller angemessen zu würdigen.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Biografie-Querverweis-Falle',
              en: 'Biography-cross-over trap',
              ne: 'जीवनी शब्द झुक्याउने जाल',
            },
            evidence:
              'Wer ihre Bücher reflexartig in die Schublade „Migrationsliteratur“ steckt, verengt den Blick jedoch unzulässig auf biografische Themen und entwertet ihre ästhetische Eigenständigkeit.',
            explain: {
              en: 'Section a also mentions autobiographical material, which is a trap; only section d argues that pigeonholing multilingual writers by biography (“Migrationsliteratur”) obscures their artistic independence.',
              ne: 'खण्ड a मा पनि आत्मकथाको कुरा आउँछ (जाल), तर बहुभाषी लेखकलाई जीवनीको साँघुरो ट्याग लगाउँदा कलात्मक स्वतन्त्रता ओझेलमा पर्छ भन्ने कुरा खण्ड d मा मात्र छ।',
            },
          },
          {
            num: 13,
            format: 'match',
            prompt:
              'Auch scheinbar ganz persönliche Texte beruhen auf gezielter literarischer Gestaltung und bewusstem Weglassen.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Scheinbare-Echtheit-Paraphrase',
              en: 'Crafted-authenticity paraphrase',
              ne: 'बनावटी र कलात्मक स्वाभाविकताको मेल',
            },
            evidence:
              'Gerade gelungene Autofiktion lebt von strenger Auswahl, bewussten Auslassungen und kalkulierter sprachlicher Distanz.',
            explain: {
              en: 'Section a explains that persuasive autofiction is not raw diary writing but a crafted effect built on strict selection, deliberate omissions, and stylistic distance.',
              ne: 'खण्ड a ले सफल अटोफिक्सन सीधा डायरी होइन, सचेत छनोट, योजनाबद्ध छोडाइ र भाषिक दूरीबाट बनेको कला हो भन्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt:
              'Neue digitale Empfehlungsformate betonen unmittelbare Gefühle häufig auf Kosten gründlicher, geduldiger Textanalyse.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Demokratisierung-vs.-Verlust',
              en: 'Gain-vs.-loss check',
              ne: 'फाइदा र घाटाको सन्तुलन',
            },
            evidence:
              'Schnelle emotionale Identifikation und griffige Lesegefühle verdrängen nicht selten jene langsame, am Textaufbau geschulte Analyse',
            explain: {
              en: 'Section c notes that social clips and podcasts opened access to reading, yet quick emotional resonance often crowds out patient structural criticism.',
              ne: 'खण्ड c ले डिजिटल माध्यमले पढाइमा पहुँच बढाए पनि छिटो भावनात्मक प्रतिक्रियाले गहिरो र धैर्यशील पाठ-विश्लेषणलाई पछि पारेको बताउँछ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt:
              'Die wirtschaftliche Not vieler kleiner Buchhäuser entsteht weniger durch schwache Texte als durch Kosten- und Vertriebshürden.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-X-sondern-Y-Struktur',
              en: 'Not-X-but-Y structure',
              ne: 'X होइन तर Y संरचना',
            },
            evidence:
              'Nicht ein Mangel an außergewöhnlichen Manuskripten bedroht viele Kleinverlage, sondern explodierende Papierpreise, hohe Rabattforderungen des Zwischenbuchhandels und der schwindende Platz auf den Auslagetischen',
            explain: {
              en: 'Section b explicitly contrasts good manuscripts with structural cost and distribution barriers: paper prices, wholesale discount demands, and shrinking bookstore table space.',
              ne: 'खण्ड b ले स्पष्ट रूपमा राम्रो पाण्डुलिपिको कमीले होइन, कागजको मूल्य, वितरकको कमिसन र पसलमा ठाउँ नपाउनुले साना प्रकाशक सङ्कटमा परेको बताउँछ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt:
              'Einflüsse aus anderen Sprachen schwächen das Deutsche nicht, sondern bereichern seinen Ausdrucksspielraum.',
            options: [
              { key: 'a', label: 'a', text: 'a – Die Konjunktur der Autofiktion' },
              { key: 'b', label: 'b', text: 'b – Kleine Verlage als literarische Werkstätten' },
              { key: 'c', label: 'c', text: 'c – Literaturkritik im Zeitalter der Algorithmen' },
              { key: 'd', label: 'd', text: 'd – Mehrsprachigkeit und neue Stimmen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Verfall-vs.-Erneuerung-Kontrast',
              en: 'Decline-vs.-renewal contrast',
              ne: 'पतन होइन नवीकरणको तर्क',
            },
            evidence:
              'Tatsächlich erweitern ungewohnte Bildwelten, fremde Satzrhythmen und feine Perspektivwechsel das Deutsche von innen heraus – weit entfernt von jedem behaupteten Sprachverfall erweisen sie sich als fruchtbare Erneuerung seiner Ausdruckskraft.',
            explain: {
              en: 'Section d rejects claims of language decay (“behaupteten Sprachverfall”) and celebrates outside imagery and sentence rhythms as a rich renewal of German.',
              ne: 'खण्ड d ले भाषा बिग्रियो भन्ने दाबी खण्डन गर्दै अन्य भाषाका शैली र लयले जर्मन भाषालाई भित्रैबाट समृद्ध पारेको तर्क गर्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Absätze einfügen (6 gaps [17]–[22] · 7 options a–g)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Absätze einfügen',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie den folgenden Artikel über unscheinbare demokratische Institutionen. Aus dem Text wurden sechs Absätze entfernt. Wählen Sie für jede Lücke (17–22) den passenden Absatz aus der Liste (a–g). Ein Absatz bleibt übrig.',
        documents: [
          {
            docType: 'article',
            header: 'Die vergessene Infrastruktur der Demokratie',
            subhead:
              'Kommunale Archive, Amtsgerichte und Rechnungshöfe – warum leise Behörden das Vertrauen in den Rechtsstaat tragen',
            paragraphs: [
              {
                de: 'Wenn über den Zustand unserer Demokratie gestritten wird, richtet sich der Blick fast reflexartig auf Wahlkämpfe, Parteizentralen und große Verfassungsdebatten. Dabei entscheidet sich die alltägliche Standfestigkeit eines Rechtsstaats meist weit entfernt vom Scheinwerferlicht – in unscheinbaren Behörden, Archiven und Prüfstellen. [17]',
                marks: [
                  ['in unscheinbaren Behörden, Archiven und Prüfstellen', 'clue'],
                ],
              },
              {
                de: 'Dass diese geräuschlose Arbeit nur selten öffentliche Wertschätzung erfährt, hängt mit einem eigentümlichen Wahrnehmungsfehler zusammen: Funktionieren solche Einrichtungen verlässlich, bleiben sie im Alltag nahezu unsichtbar. [18]',
                marks: [
                  ['bleiben sie im Alltag nahezu unsichtbar', 'clue'],
                ],
              },
              {
                de: 'Dieses verzerrte Bild bleibt nicht folgenlos für kommunale Haushalte. Stehen Städte und Landkreise unter Spardruck, streichen Räte erfahrungsgemäß zuerst dort, wo der unmittelbare Protest der Wähler am leisesten ausfällt – bei Planstellen für Prüfer, Archivare und Rechtspfleger. [19]',
                marks: [
                  ['Dieses verzerrte Bild', 'clue'],
                  ['streichen Räte erfahrungsgemäß zuerst dort, wo der unmittelbare Protest der Wähler am leisesten ausfällt', 'clue'],
                ],
              },
              {
                de: 'Genau an diesem Engpass schlagen manche Reformer vor, den schleichenden Personalmangel kurzerhand durch umfassende Digitalisierung und automatisierte Verwaltungsbescheide auszugleichen. [20]',
                marks: [
                  ['Genau an diesem Engpass', 'clue'],
                  ['durch umfassende Digitalisierung und automatisierte Verwaltungsbescheide auszugleichen', 'clue'],
                ],
              },
              {
                de: 'Deshalb bedarf jede digitale Modernisierung zwingend verlässlicher Transparenz- und Kontrollrechte für die Bürger. [21]',
                marks: [
                  ['Deshalb bedarf jede digitale Modernisierung zwingend verlässlicher Transparenz- und Kontrollrechte', 'clue'],
                ],
              },
              {
                de: 'Gleichwohl wäre es zu kurz gegriffen, die Verantwortung allein bei überforderten Ministerien oder Softwareanbietern abzuladen. Auch die kritische Öffentlichkeit selbst trägt ihren Teil zur schleichenden Vernachlässigung bei. [22]',
                marks: [
                  ['Auch die kritische Öffentlichkeit selbst trägt ihren Teil zur schleichenden Vernachlässigung bei.', 'clue'],
                ],
              },
              {
                de: 'Wer die liberale Demokratie wetterfest machen will, sollte daher nicht nur über große Verfassungsreformen streiten. Oft beginnt ihre Verteidigung deutlich unspektakulärer: mit funktionsfähigen Amtsgerichten, zugänglichen Archiven und einer Bürgerschaft, die den Wert unsichtbarer Verlässlichkeit wieder schätzen lernt.',
                marks: [
                  ['mit funktionsfähigen Amtsgerichten, zugänglichen Archiven und einer Bürgerschaft', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Die Rechnung für solche vermeintlich schmerzlosen Einsparungen kommt meist zeitverzögert, fällt dafür aber umso höher aus. Überlastete Bauämter verzögern dringend benötigten Wohnungsbau, während unterbesetzte Gerichte selbst überschaubare Streitigkeiten über Jahre verschleppen.',
              },
              {
                key: 'b',
                de: 'Wer einen behördlichen Bescheid anfechten möchte, muss nachvollziehen können, auf welcher Rechtsgrundlage und aufgrund welcher Daten entschieden wurde. Bleiben Prüfalgorithmen eine undurchsichtige Blackbox, untergräbt die vermeintliche Effizienz genau jenes Vertrauen, das sie eigentlich stärken sollte.',
              },
              {
                key: 'c',
                de: 'Gemeint sind etwa kommunale Meldeämter, Rechnungshöfe, statistische Landesämter und erstinstanzliche Amtsgerichte. Sie liefern keine großen Schlagzeilen, sorgen aber stillschweigend dafür, dass Verträge gelten, öffentliche Haushalte geprüft werden und jeder Bürger seine Rechte einklagen kann.',
              },
              {
                key: 'd',
                de: 'Solange Lokalzeitungen immer seltener aus Kreistagen, Rechnungshofberichten und öffentlichen Gerichtssälen berichten, schwindet das alltägliche Wissen darüber, wie mühsam rechtsstaatliche Kontrolle tatsächlich erarbeitet wird. Wo diese stille Beobachtung versiegt, gedeihen pauschales Misstrauen und einfache Schuldzuweisungen besonders rasch.',
              },
              {
                key: 'e',
                de: 'Auch im privaten Bankensektor haben sich die Vorschriften zur langfristigen Aufbewahrung digitaler Vertragsunterlagen in den letzten Jahren spürbar verschärft. Viele mittelständische Kreditinstitute lagern ihre historischen Belege inzwischen an spezialisierte Rechenzentren aus, um die laufenden Betriebskosten im eigenen Haus zu senken.',
              },
              {
                key: 'f',
                de: 'Erst wenn ein Grundbuchamt monatelang stillsteht, ein kommunales Archiv nach einem Wasserschaden geschlossen bleibt oder ein Vergabeskandal auffliegt, rückt ihre Bedeutung schlagartig ins Bewusstsein. Bis dahin gelten ihre Mitarbeiter im öffentlichen Gespräch allzu oft bloß als lästige Bedenkenträger.',
              },
              {
                key: 'g',
                de: 'Tatsächlich lassen sich standardisierte Routinevorgänge – von der Wohnsitzummeldung bis zur einfachen Steuerprüfung – mithilfe sauberer Schnittstellen spürbar beschleunigen. Sobald es jedoch um Ermessensspielräume, soziale Härtefälle oder widersprüchliche Aktenlagen geht, stößt jede Software an rechtsstaatliche Grenzen.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 17,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [17]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konkretisierungs-Nahtstelle',
              en: 'Definition-hook seam',
              ne: 'परिभाषा जोड्ने सन्धि',
            },
            evidence:
              'in unscheinbaren Behörden, Archiven und Prüfstellen. → Gemeint sind etwa kommunale Meldeämter, Rechnungshöfe, statistische Landesämter und erstinstanzliche Amtsgerichte.',
            explain: {
              en: 'Paragraph c opens with “Gemeint sind etwa…” to unpack the phrase “unscheinbaren Behörden, Archiven und Prüfstellen”, and its “stillschweigend” directly leads into “diese geräuschlose Arbeit” right after the gap.',
              ne: 'अनुच्छेद c को सुरुवात „Gemeint sind etwa…“ ले अघिल्लो वाक्यका „unscheinbaren Behörden…“ खुलाउँछ र पछाडिको „diese geräuschlose Arbeit“ सँग ठ्याक्कै जोडिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [18]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Kontrast-und-Rückverweis-Naht',
              en: 'Visibility-contrast seam',
              ne: 'दृश्यता र पछाडिको जोड',
            },
            evidence:
              'bleiben sie im Alltag nahezu unsichtbar. → Erst wenn ein Grundbuchamt monatelang stillsteht … gelten ihre Mitarbeiter … bloß als lästige Bedenkenträger. → Dieses verzerrte Bild',
            explain: {
              en: 'Paragraph f flips “nahezu unsichtbar” with “Erst wenn … rückt ihre Bedeutung schlagartig ins Bewusstsein”, and its closing caricature (“lästige Bedenkenträger”) is the exact anchor for “Dieses verzerrte Bild” after the gap.',
              ne: 'अनुच्छेद f ले „unsichtbar“ लाई „Erst wenn…“ सँग उल्ट्याउँछ र अन्त्यमा आएको „lästige Bedenkenträger“ पछाडिको „Dieses verzerrte Bild“ को ठ्याक्कै आधार बन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [19]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Folgen-Kette-Naht',
              en: 'Cause-to-consequence seam',
              ne: 'कटौती र परिणामको जोड',
            },
            evidence:
              'streichen Räte erfahrungsgemäß zuerst dort … → Die Rechnung für solche vermeintlich schmerzlosen Einsparungen … → Genau an diesem Engpass',
            explain: {
              en: '“solche vermeintlich schmerzlosen Einsparungen” refers directly back to cutting staff where voter protest is quietest, and the resulting bottlenecks (“Überlastete Bauämter … unterbesetzte Gerichte”) set up “Genau an diesem Engpass”.',
              ne: '„solche vermeintlich schmerzlosen Einsparungen“ अघिल्लो बजेट कटौतीसँग जोडिन्छ र त्यसले निम्त्याउने ढिलाइ पछाडिको „Genau an diesem Engpass“ सँग मिल्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [20]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Einräumung-und-Grenze-Naht',
              en: 'Concession-and-limit seam',
              ne: 'स्वीकार र सीमाको जोड',
            },
            evidence:
              'automatisierte Verwaltungsbescheide auszugleichen. → Tatsächlich lassen sich standardisierte Routinevorgänge … stößt jede Software an rechtsstaatliche Grenzen. → Deshalb bedarf jede digitale Modernisierung',
            explain: {
              en: 'Paragraph g responds straight to the automation proposal (“Tatsächlich lassen sich … beschleunigen”), then introduces legal limits (“rechtsstaatliche Grenzen”) that motivate “Deshalb bedarf jede digitale Modernisierung…” right after.',
              ne: 'अनुच्छेद g ले डिजिटलाइजेसनको फाइदा स्वीकार्दै सफ्टवेयरको कानुनी सीमा देखाउँछ, जसकै आधारमा पछाडि „Deshalb bedarf jede digitale Modernisierung…“ सुरु हुन्छ।',
            },
          },
          {
            num: 21,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [21]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Transparenz-Begründungs-Naht',
              en: 'Transparency-justification seam',
              ne: 'पारदर्शिता व्याख्याको जोड',
            },
            evidence:
              'verlässlicher Transparenz- und Kontrollrechte für die Bürger. → Wer einen behördlichen Bescheid anfechten möchte, muss nachvollziehen können … Bleiben Prüfalgorithmen eine undurchsichtige Blackbox',
            explain: {
              en: 'Paragraph b spells out why transparency and review rights matter when challenging an automated ruling—avoiding opaque “Blackbox” algorithms—before the next paragraph pivots away from ministries and software vendors.',
              ne: 'अनुच्छेद b ले सरकारी निर्णयविरुद्ध चुनौती दिन डाटा र एल्गोरिदम बुझिने हुनुपर्ने कारण खुलाउँछ, र त्यसपछिको अनुच्छेदले सफ्टवेयर कम्पनीबाट विषय सर्वसाधारणतिर मोडिदिन्छ।',
            },
          },
          {
            num: 22,
            format: 'match',
            prompt: 'Welcher Absatz gehört in Lücke [22]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Öffentlichkeits-Beleg-Naht (vs. Bank-Falle e)',
              en: 'Public-sphere seam (vs. banking distractor e)',
              ne: 'सार्वजनिक निगरानी जोड (बैंक जाल e विरुद्ध)',
            },
            evidence:
              'Auch die kritische Öffentlichkeit selbst trägt ihren Teil zur schleichenden Vernachlässigung bei. → Solange Lokalzeitungen immer seltener aus Kreistagen, Rechnungshofberichten und öffentlichen Gerichtssälen berichten',
            explain: {
              en: 'Paragraph d illustrates the public’s own share via shrinking local journalism covering courts and audit reports, leading smoothly to the closing call for civic appreciation. Leftover paragraph e talks about private banks archiving contracts and fits nowhere.',
              ne: 'अनुच्छेद d ले स्थानीय पत्रिकाले अदालत र लेखापरीक्षण रिपोर्ट कम समेट्दा सार्वजनिक चेतना घट्ने देखाएर अन्त्यसँग जोड्छ। बाँकी अनुच्छेद e निजी बैंकको अभिलेखबारे भएकाले कतै मिल्दैन।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Vier Buchrezensionen (4 Cards a–d · 8 match = Items 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vier Buchrezensionen',
        suggestedMin: 15,
        directionsDe:
          'Lesen Sie die vier Kurzrezensionen (a–d) aktueller Neuerscheinungen aus Wissenschaft, Recht und Literatur. Ordnen Sie den Aussagen 23 bis 30 jeweils die passende Rezension zu. Jede Rezension kann mehrfach gewählt werden.',
        documents: [
          {
            docType: 'opinions',
            header: 'Kurzrezensionen (a–d) · Neuerscheinungen aus Sachbuch, Recht & Roman',
            cards: [
              {
                key: 'a',
                title: 'Klara M. Wendt: „Die vermessene Wahrheit“',
                meta: 'Sachbuch · Wissenschaftsgeschichte · 368 Seiten',
                de: 'Wie entsteht eigentlich wissenschaftlicher Konsens – vom ersten Messprotokoll bis zum Lehrbuch? Klara M. Wendt verfolgt diese Frage über drei Jahrhunderte und beweist ein seltenes Talent dafür, spröde Methodenstreitigkeiten durch anschauliche Fallgeschichten auch für Leser ohne naturwissenschaftliche Vorbildung greifbar zu machen. Ihre flüssige, kluge Prosa liest sich über weite Strecken wie ein historischer Krimi. Ein spürbarer blinder Fleck bleibt allerdings das Schlusskapitel: Ausgerechnet die immense Marktmacht großer Wissenschaftsverlage und kostspieliger Publikationsgebühren streift Wendt lediglich in einer knappen Fußnote.',
                marks: [
                  ['spröde Methodenstreitigkeiten durch anschauliche Fallgeschichten auch für Leser ohne naturwissenschaftliche Vorbildung greifbar zu machen', 'answer'],
                  ['Ausgerechnet die immense Marktmacht großer Wissenschaftsverlage und kostspieliger Publikationsgebühren streift Wendt lediglich in einer knappen Fußnote.', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Henning Roth: „Im Namen des Flusses“',
                meta: 'Monografie · Europäisches Umweltrecht · 440 Seiten',
                de: 'Henning Roth hat für seine rechtsgeschichtliche Studie zu europäischen Wasserrechten und ökologischen Klageformen Hunderte kaum erschlossener Archivakten aus fünf Ländern gesichtet. Seine akribische Auswertung maßgeblicher Gerichtsentscheidungen setzt Maßstäbe und dürfte für Fachjuristen auf Jahre hinaus ein Standardwerk bleiben. Wer nicht selbst vom Fach ist, braucht allerdings langen Atem: Die überfrachtete Juristensprache mit verschachtelten Paragrafenketten schreckt interessierte Laien unnötig ab, zumal kommunale Konflikte um Trinkwasserreserven leider vollständig ausgespart bleiben.',
                marks: [
                  ['Hunderte kaum erschlossener Archivakten aus fünf Ländern gesichtet. Seine akribische Auswertung maßgeblicher Gerichtsentscheidungen setzt Maßstäbe', 'answer'],
                  ['Die überfrachtete Juristensprache mit verschachtelten Paragrafenketten schreckt interessierte Laien unnötig ab', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Nadia Al-Mansoor: „Stille Kammern“',
                meta: 'Roman · Gegenwartsliteratur · 288 Seiten',
                de: 'In einer verschlafenen Kleinstadt kreuzen sich die Wege einer jungen Amtsrichterin und eines kurz vor dem Ruhestand stehenden Stadtarchivars, der ein verschwundenes Enteignungsprotokoll entdeckt. Nadia Al-Mansoor verzichtet wohltuend auf billige Dramatik: Gerade ihr zurückhaltender, unsentimentaler Tonfall und die fein gezeichneten Nebenfiguren verleihen dem Roman eine nachhaltige moralische Spannung. Nur auf den letzten dreißig Seiten verliert die Erzählung plötzlich ihre bewährte Ruhe – der Konflikt wird überraschend hastig aufgelöst, als habe die Autorin einen nahenden Abgabetermin gefürchtet.',
                marks: [
                  ['ihr zurückhaltender, unsentimentaler Tonfall und die fein gezeichneten Nebenfiguren', 'answer'],
                  ['Nur auf den letzten dreißig Seiten verliert die Erzählung plötzlich ihre bewährte Ruhe – der Konflikt wird überraschend hastig aufgelöst', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Dieter Falk: „Die Kunst des Zweifels“',
                meta: 'Essays · Politische Philosophie · 224 Seiten',
                de: 'Dieter Falk nimmt den Vertrauensverlust in Gerichte, Universitäten und Medien mit spitzer Feder aufs Korn. Seine pointierten, mitunter herrlich polemischen Thesen reizen zum Widerspruch und liefern reichlich Stoff für kontroverse Podiumsdiskussionen. Bei genauerer Lektüre zeigt sich jedoch eine gewisse Ermüdung: Zahlreiche Passagen wärmen allzu bekannte Medienskandale der vergangenen Jahre auf, ohne frisches empirisches Material beizusteuern. Zudem bleibt der Band merkwürdig vage, sobald die Frage nach konkreten institutionellen Reformen im Raum steht.',
                marks: [
                  ['reizen zum Widerspruch und liefern reichlich Stoff für kontroverse Podiumsdiskussionen', 'answer'],
                  ['wärmen allzu bekannte Medienskandale der vergangenen Jahre auf, ohne frisches empirisches Material beizusteuern', 'answer'],
                  ['merkwürdig vage, sobald die Frage nach konkreten institutionellen Reformen im Raum steht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 23,
            format: 'match',
            prompt:
              'Nach Einschätzung der Rezension erschwert ein überladener Fachstil den Zugang für ein breiteres Publikum.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zugänglichkeits-Kontrast (a vs. b)',
              en: 'Accessibility contrast (a vs. b)',
              ne: 'सहज र कठिन भाषाको तुलना (a बनाम b)',
            },
            evidence:
              'Die überfrachtete Juristensprache mit verschachtelten Paragrafenketten schreckt interessierte Laien unnötig ab',
            explain: {
              en: 'Review b faults Roth’s overloaded legal language (“überfrachtete Juristensprache”) for scaring off lay readers—the exact opposite of review a, which praises accessibility.',
              ne: 'समीक्षा b ले जटिल कानुनी शब्दावलीले सामान्य पाठकलाई तर्साउने आलोचना गरेको छ — यो समीक्षा a को ठ्याक्कै उल्टो हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt:
              'Das Buch vermittelt komplexe historische Zusammenhänge dank lebendiger Beispiele auch ohne fachliche Vorkenntnisse.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Laienfreundlichkeit-Paraphrase',
              en: 'Lay-reader accessibility match',
              ne: 'सामान्य पाठकमैत्री शैलीको मेल',
            },
            evidence:
              'spröde Methodenstreitigkeiten durch anschauliche Fallgeschichten auch für Leser ohne naturwissenschaftliche Vorbildung greifbar zu machen',
            explain: {
              en: 'Review a praises Wendt for turning dry historical disputes into vivid case stories accessible to readers without science training.',
              ne: 'समीक्षा a ले जीवन्त उदाहरणमार्फत विज्ञानको पृष्ठभूमि नभएका पाठकलाई पनि जटिल इतिहास बुझाउने कलाको प्रशंसा गरेको छ।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt:
              'Obwohl das Buch lebhafte Streitgespräche anregt, vermisst die Kritik greifbare Vorschläge für eine praktische Umgestaltung.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Lob-und-Defizit-Paar',
              en: 'Praise-and-gap pairing',
              ne: 'प्रशंसा र कमीको जोडी',
            },
            evidence:
              'liefern reichlich Stoff für kontroverse Podiumsdiskussionen … bleibt der Band merkwürdig vage, sobald die Frage nach konkreten institutionellen Reformen im Raum steht.',
            explain: {
              en: 'Review d highlights Falk’s debate-sparking theses while criticizing how vague the essays stay on concrete institutional reforms.',
              ne: 'समीक्षा d ले बहस जगाउने तर्कको तारिफ गर्दै ठोस संस्थागत सुधारका सुझावमा पुस्तक अस्पष्ट रहेको औँल्याउँछ।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt:
              'Gelobt werden eine nüchterne Erzählhaltung ohne Pathos sowie sorgfältig ausgearbeitete Randcharaktere.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stil-und-Figuren-Lob',
              en: 'Tone-and-character praise',
              ne: 'शैली र पात्र चित्रणको प्रशंसा',
            },
            evidence:
              'verzichtet wohltuend auf billige Dramatik: Gerade ihr zurückhaltender, unsentimentaler Tonfall und die fein gezeichneten Nebenfiguren',
            explain: {
              en: 'Review c praises Al-Mansoor’s restrained, unsentimental tone (“ohne billige Dramatik”) and finely drawn supporting characters (“Nebenfiguren”).',
              ne: 'समीक्षा c ले सस्तो नाटक नगरी संयमित शैलीमा लेखिएको र सहायक पात्र („Nebenfiguren“) सूक्ष्म रूपमा उतारिएको प्रशंसा गर्छ।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt:
              'Gegen Ende des Buches wird ein wesentlicher wirtschaftlicher Einflussfaktor des modernen Wissenschaftsbetriebs kaum behandelt.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Schlusskapitel-Lücke (a vs. c)',
              en: 'Ending-flaw distinction (a vs. c)',
              ne: 'अन्तिम भागको कमजोरी भिन्नता (a बनाम c)',
            },
            evidence:
              'Ein spürbarer blinder Fleck bleibt allerdings das Schlusskapitel: Ausgerechnet die immense Marktmacht großer Wissenschaftsverlage und kostspieliger Publikationsgebühren streift Wendt lediglich in einer knappen Fußnote.',
            explain: {
              en: 'Both a and c criticize the book’s ending, so check WHAT is wrong: review a faults the final chapter for burying the commercial power of academic publishers and fees in a tiny footnote.',
              ne: 'a र c दुवैमा अन्त्यको आलोचना छ, तर समीक्षा a मा अन्तिम अध्यायले ठूला शैक्षिक प्रकाशकको आर्थिक प्रभुत्वलाई फुटनोटमै टारेको कमजोरी देखाइएको छ।',
            },
          },
          {
            num: 28,
            format: 'match',
            prompt:
              'Die Arbeit besticht durch gründliche Quellenforschung in Archiven und eine herausragende Analyse von Urteilen.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Archiv-Stichwort-Falle (b vs. c)',
              en: 'Archive-keyword trap (b vs. c)',
              ne: 'अभिलेख शब्द झुक्याउने जाल (b बनाम c)',
            },
            evidence:
              'Hunderte kaum erschlossener Archivakten aus fünf Ländern gesichtet. Seine akribische Auswertung maßgeblicher Gerichtsentscheidungen setzt Maßstäbe',
            explain: {
              en: 'Review c features a fictional town archivist (keyword trap!), whereas review b praises Roth’s real archival source work across five countries and landmark case analysis.',
              ne: 'समीक्षा c मा काल्पनिक अभिलेखपाल पात्र छन् (जाल), तर वास्तविक अभिलेख अनुसन्धान र फैसलाको गहिरो विश्लेषणको प्रशंसा समीक्षा b मा गरिएको छ।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt:
              'Trotz eines sonst souveränen Aufbaus wirkt der Schluss im Vergleich zum übrigen Buch überstürzt.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Tempo-Kritik-Prüfung',
              en: 'Pacing-critique check',
              ne: 'अन्तिम गतिको आलोचना',
            },
            evidence:
              'Nur auf den letzten dreißig Seiten verliert die Erzählung plötzlich ihre bewährte Ruhe – der Konflikt wird überraschend hastig aufgelöst',
            explain: {
              en: 'Review c notes that only in the final thirty pages does the novel lose its calm pacing and resolve the conflict hastily (“überraschend hastig”).',
              ne: 'समीक्षा c ले अन्तिम तीस पृष्ठमा कथाको शान्त लय टुटेर द्वन्द्व हतारमा टुङ्ग्याइएको („überraschend hastig“) उल्लेख गरेको छ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt:
              'Der Verfasser stützt sich mehrfach auf hinlänglich bekannte Vorfälle aus jüngeren öffentlichen Debatten statt auf neue Befunde.',
            options: [
              { key: 'a', label: 'a', text: 'a – Klara M. Wendt: „Die vermessene Wahrheit“' },
              { key: 'b', label: 'b', text: 'b – Henning Roth: „Im Namen des Flusses“' },
              { key: 'c', label: 'c', text: 'c – Nadia Al-Mansoor: „Stille Kammern“' },
              { key: 'd', label: 'd', text: 'd – Dieter Falk: „Die Kunst des Zweifels“' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Originalitäts-Kritik-Falle',
              en: 'Recycled-examples critique',
              ne: 'पुराना उदाहरण दोहोरिएको आलोचना',
            },
            evidence:
              'Zahlreiche Passagen wärmen allzu bekannte Medienskandale der vergangenen Jahre auf, ohne frisches empirisches Material beizusteuern.',
            explain: {
              en: 'Review d criticizes Falk for reheating overly familiar recent media scandals (“wärmen allzu bekannte Medienskandale … auf”) instead of contributing fresh evidence.',
              ne: 'समीक्षा d ले नयाँ तथ्य नल्याई विगतका परिचित मिडिया काण्डहरू मात्र दोहोर्‍याएको („wärmen … auf“) भनी आलोचना गरेको छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SCHREIBEN · 80 Minuten · 2 Aufgaben (20 Punkte + 80 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 80,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Textstellen umformulieren (10 Aufgaben · 20 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'paraphrase',
        title: 'Textstellen umformulieren (10 Aufgaben)',
        suggestedMin: 20,
        pointsLabel: '20 Punkte',
        directionsDe:
          'Formulieren Sie die zehn markierten Textstellen aus einem Dossier zu Wissenschaft, Umweltrecht und Demokratie mithilfe der jeweiligen Vorgabe um, ohne den Sinn oder einschränkende Nuancen zu verändern. Arbeitszeit: ca. 20 Minuten.',
        passages: [
          {
            num: 1,
            original:
              'Weil die kommunalen Kassen seit Jahren chronisch leer sind, kürzen viele Städte zuerst bei Archiven und Prüfämtern.',
            marks: [
              ['Weil', 'clue'],
              ['die kommunalen Kassen seit Jahren chronisch leer sind', 'answer'],
              ['kürzen viele Städte zuerst', 'trap'],
            ],
            cueWord: 'angesichts',
            model:
              'Angesichts seit Jahren chronisch leerer kommunaler Kassen kürzen viele Städte zuerst bei Archiven und Prüfämtern.',
            why: {
              en: 'Turns the causal “weil”-clause into a formal Genitiv noun phrase with “angesichts”, preserving both modifiers (“seit Jahren chronisch”) directly before the noun.',
              ne: '„Weil“ वाक्यलाई „angesichts + Genitiv“ मा बदल्दा „seit Jahren chronisch“ जस्ता दुवै विवरण नछुटाई संज्ञाअगाडि मिलाएर राख्नुपर्छ।',
            },
          },
          {
            num: 2,
            original:
              'Die jahrelange Verzögerung der Stromtrasse entstand vor allem dadurch, dass die Genehmigungsunterlagen mehrfach nachgebessert werden mussten.',
            marks: [
              ['vor allem', 'clue'],
              ['dadurch, dass', 'trap'],
              ['die Genehmigungsunterlagen mehrfach nachgebessert werden mussten', 'answer'],
            ],
            cueWord: 'zurückzuführen',
            model:
              'Die jahrelange Verzögerung der Stromtrasse ist vor allem auf die mehrfache Nachbesserung der Genehmigungsunterlagen zurückzuführen.',
            why: {
              en: 'Uses the formal academic frame “auf (+ Akk.) … zurückzuführen sein” and converts the passive verb clause into “die mehrfache Nachbesserung der Genehmigungsunterlagen” without dropping “vor allem” or “mehrfach”.',
              ne: '„dadurch, dass“ लाई „auf + Akkusativ … zurückzuführen sein“ ढाँचामा लगिन्छ र „vor allem“ तथा „mehrfach“ नछुटाई „die mehrfache Nachbesserung…“ लेखिन्छ।',
            },
          },
          {
            num: 3,
            original:
              'Obwohl mehrere Umweltverbände fundierte Einwände erhoben hatten, hielt das Ministerium zunächst an der ursprünglichen Streckenführung fest.',
            marks: [
              ['Obwohl', 'clue'],
              ['mehrere Umweltverbände fundierte Einwände erhoben hatten', 'answer'],
              ['hielt das Ministerium zunächst', 'trap'],
            ],
            cueWord: 'ungeachtet',
            model:
              'Ungeachtet der fundierten Einwände mehrerer Umweltverbände hielt das Ministerium zunächst an der ursprünglichen Streckenführung fest.',
            why: {
              en: 'Replaces the concessive “obwohl”-clause with “ungeachtet” + Genitiv (“der fundierten Einwände mehrerer Umweltverbände”), keeping “fundiert”, “mehrerer”, and “zunächst” intact.',
              ne: '„Obwohl“ वाक्यलाई „ungeachtet + Genitiv“ मा लग्दा „fundierten“, „mehrerer“ र „zunächst“ जस्ता सबै सूक्ष्म शब्द जस्ताको तस्तै राखिन्छ।',
            },
          },
          {
            num: 4,
            original:
              'Bei großen Infrastrukturprojekten lassen sich vorübergehende Eingriffe in das Landschaftsbild kaum vollständig vermeiden.',
            marks: [
              ['vorübergehende Eingriffe in das Landschaftsbild', 'clue'],
              ['kaum vollständig vermeiden', 'answer'],
            ],
            cueWord: 'in Kauf nehmen',
            model:
              'Bei großen Infrastrukturprojekten muss man vorübergehende Eingriffe in das Landschaftsbild wohl in Kauf nehmen.',
            why: {
              en: 'Switches from the passive substitute “lassen sich kaum vollständig vermeiden” to the idiomatic verb-noun expression “in Kauf nehmen”, keeping the careful hedge (“wohl” / “kaum vollständig”).',
              ne: '„lassen sich kaum vermeiden“ लाई „in Kauf nehmen“ भन्ने सटीक अभिव्यक्तिमा बदल्दा „vorübergehende“ र हल्का अनिश्चितताको भाव नहटाई लेख्नुपर्छ।',
            },
          },
          {
            num: 5,
            original:
              'Bei der Auslegung neuer europäischer Naturschutzrichtlinien stoßen nationale Verwaltungsgerichte häufig auf widersprüchliche Fristen.',
            marks: [
              ['Bei der Auslegung neuer europäischer Naturschutzrichtlinien', 'answer'],
              ['stoßen nationale Verwaltungsgerichte häufig', 'clue'],
            ],
            cueWord: 'auslegen',
            model:
              'Wenn nationale Verwaltungsgerichte neue europäische Naturschutzrichtlinien auslegen, stoßen sie häufig auf widersprüchliche Fristen.',
            why: {
              en: 'Unpacks the dense noun phrase (“Bei der Auslegung…”) into a crisp active “wenn”-clause with the subject “nationale Verwaltungsgerichte” and verb “auslegen”, then resumes with “sie” in the main clause.',
              ne: 'लामो संज्ञा-पदावली („Bei der Auslegung…“) लाई सक्रिय „wenn“ वाक्यमा खोल्दा मुख्य वाक्यमा दोहोरिन नदिन „sie“ सर्वनाम प्रयोग गरिन्छ।',
            },
          },
          {
            num: 6,
            original:
              'Die Vergabeverfahren für öffentliche Forschungsdaten müssen nach Ansicht des Rechnungshofs dringend grundlegend überprüft werden.',
            marks: [
              ['nach Ansicht des Rechnungshofs', 'clue'],
              ['dringend grundlegend überprüft werden', 'answer'],
            ],
            cueWord: 'bedürfen',
            model:
              'Die Vergabeverfahren für öffentliche Forschungsdaten bedürfen nach Ansicht des Rechnungshofs dringend einer grundlegenden Überprüfung.',
            why: {
              en: 'Replaces modal passive “müssen … überprüft werden” with the high-register passive alternative “bedürfen” + Genitiv (“einer grundlegenden Überprüfung”), keeping both “dringend” and “grundlegend”.',
              ne: '„müssen … überprüft werden“ को साटो उच्च स्तरको „bedürfen + Genitiv“ („einer grundlegenden Überprüfung“) प्रयोग गर्दा „dringend“ र „grundlegend“ दुवै कायम रहन्छन्।',
            },
          },
          {
            num: 7,
            original:
              'Das Gesetz, das im Herbst nach zähen Verhandlungen vom Parlament verabschiedet wurde, stärkt die Unabhängigkeit der Landesarchive.',
            marks: [
              ['Das Gesetz', 'clue'],
              ['das im Herbst nach zähen Verhandlungen vom Parlament verabschiedet wurde', 'answer'],
            ],
            cueWord: 'verabschiedet',
            model:
              'Das im Herbst nach zähen Verhandlungen vom Parlament verabschiedete Gesetz stärkt die Unabhängigkeit der Landesarchive.',
            why: {
              en: 'Compresses the passive relative clause into an extended left-branching participle modifier directly before “Gesetz”, carrying all adverbials (“im Herbst nach zähen Verhandlungen vom Parlament”) inside the frame.',
              ne: 'सम्बन्धवाचक वाक्य („das … verabschiedet wurde“) लाई संज्ञा „Gesetz“ अगाडि लामो विशेषण संरचना („Das … verabschiedete Gesetz“) मा समेटिन्छ।',
            },
          },
          {
            num: 8,
            original:
              'In der Literaturwissenschaft zweifelt heute kaum noch jemand daran, dass kleine Verlage für die sprachliche Vielfalt unverzichtbar sind.',
            marks: [
              ['zweifelt heute kaum noch jemand daran', 'answer'],
              ['für die sprachliche Vielfalt unverzichtbar sind', 'clue'],
            ],
            cueWord: 'außer Frage',
            model:
              'In der Literaturwissenschaft steht heute praktisch außer Frage, dass kleine Verlage für die sprachliche Vielfalt unverzichtbar sind.',
            why: {
              en: 'Replaces “zweifelt heute kaum noch jemand daran” with the fixed verb-noun frame “außer Frage stehen”. Watch out for double negation: “kaum noch jemand zweifelt” means it is virtually undisputed, so use “praktisch außer Frage” instead of copying “kaum noch”.',
              ne: '„zweifelt heute kaum noch jemand daran“ लाई „außer Frage stehen“ मा बदल्दा दोहोरो नकारबाट जोगिनुपर्छ — अर्थ लगभग निर्विवाद भएकाले „kaum noch“ नदोहोर्‍याई „praktisch außer Frage“ लेखिन्छ।',
            },
          },
          {
            num: 9,
            original:
              'Werden Interessenkonflikte von Gutachtern konsequent offengelegt, wächst die Akzeptanz wissenschaftlicher Empfehlungen spürbar.',
            marks: [
              ['Werden Interessenkonflikte von Gutachtern konsequent offengelegt', 'answer'],
              ['wächst die Akzeptanz wissenschaftlicher Empfehlungen spürbar', 'clue'],
            ],
            cueWord: 'vorausgesetzt',
            model:
              'Die Akzeptanz wissenschaftlicher Empfehlungen wächst spürbar, vorausgesetzt, dass Interessenkonflikte von Gutachtern konsequent offengelegt werden.',
            why: {
              en: 'Turns the verb-first conditional clause (“Werden … offengelegt”) into a trailing conditional clause introduced by “vorausgesetzt, dass”, placing the finite verb “werden” at the very end.',
              ne: 'क्रियाबाट सुरु भएको सर्त वाक्य („Werden …“) लाई „vorausgesetzt, dass“ बाट जोड्दा सहायक क्रिया „werden“ वाक्यको अन्त्यमा पुग्छ।',
            },
          },
          {
            num: 10,
            original:
              'Dass in vielen Regionen Lokalredaktionen ausgedünnt werden, führt dazu, dass kommunale Gerichtsprozesse kaum noch öffentlich begleitet werden.',
            marks: [
              ['Dass in vielen Regionen Lokalredaktionen ausgedünnt werden', 'clue'],
              ['führt dazu, dass', 'trap'],
              ['kommunale Gerichtsprozesse kaum noch öffentlich begleitet werden', 'answer'],
            ],
            cueWord: 'zur Folge',
            model:
              'Die Ausdünnung von Lokalredaktionen in vielen Regionen hat zur Folge, dass kommunale Gerichtsprozesse kaum noch öffentlich begleitet werden.',
            why: {
              en: 'Replaces “führt dazu, dass” with the formal verb-noun phrase “zur Folge haben” and tightens the opening “dass”-clause into “Die Ausdünnung von Lokalredaktionen in vielen Regionen”.',
              ne: '„führt dazu, dass“ लाई „zur Folge haben“ मा लगिन्छ र सुरुको „Dass“-वाक्यलाई „Die Ausdünnung von Lokalredaktionen…“ बनाएर सटिक बनाइन्छ।',
            },
          },
        ],
        protocol: [
          {
            label: { en: '1. Watch double negations', ne: '१. दोहोरो नकारबाट जोगिऔँ' },
            en: 'When swapping into fixed phrases like “außer Frage stehen”, check whether adding “kaum” accidentally reverses the claim.',
            ne: '„außer Frage stehen“ जस्ता अभिव्यक्तिमा बदल्दा „kaum“ थपिँदा अर्थ उल्टिन्छ कि भनेर तुरुन्त जाँच्नुहोस्।',
          },
          {
            label: { en: '2. Keep every hedge word', ne: '२. हरेक सूक्ष्म शब्द जोगाऔँ' },
            en: 'Modifiers like “zunächst”, “vor allem”, “spürbar”, and “konsequent” carry grading weight—never trim them out when rewriting.',
            ne: '„zunächst“, „vor allem“, „spürbar“ जस्ता शब्दले अर्थको सन्तुलन राख्छन् — पुनर्लेखन गर्दा यिनलाई कहिल्यै नकाट्नुहोस्।',
          },
          {
            label: { en: '3. Lock verb position & case', ne: '३. क्रियाको स्थान र कारक पक्का गरौँ' },
            en: 'Verify case governance (“angesichts / ungeachtet / bedürfen” + Genitiv) and participle endings before moving on.',
            ne: '„angesichts“, „ungeachtet“, „bedürfen“ सँग Genitiv कारक र विशेषणको अन्त्य ठीक छ कि हेरेर मात्र अर्कोमा जानुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Freie Textproduktion (~350 Wörter · 80 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'essay',
        title: 'Freie Textproduktion (~350 Wörter)',
        suggestedMin: 60,
        targetWords: 350,
        minWordsKillSwitch: 175,
        pointsLabel: '80 Punkte',
        register: 'neutral',
        directionsDe:
          'Verfassen Sie einen klar gegliederten, stilistisch anspruchsvollen Aufsatz (ca. 350 Wörter) zum Thema: „Wissenschaft im Zeugenstand? Wie weit sollte der Einfluss wissenschaftlicher Beratungsgremien auf demokratische Gesetzgebung reichen?“ Gehen Sie dabei auf alle vier Leitpunkte ein.',
        bullets: [
          {
            de: 'Erläutern Sie, weshalb moderne Parlamente bei komplexen Gesetzesvorhaben – etwa im Umwelt- oder Gesundheitsrecht – kaum noch ohne wissenschaftliche Expertise auskommen.',
            en: 'Explain why modern parliaments can hardly craft complex laws—such as in environmental or health policy—without scientific expertise.',
            ne: 'वातावरण वा स्वास्थ्यजस्ता जटिल कानुन बनाउँदा आधुनिक संसदलाई किन वैज्ञानिक विशेषज्ञता नचाहिई नहुने भएको छ खुलाउनुहोस्।',
          },
          {
            de: 'Arbeiten Sie die Chancen und Risiken heraus, wenn Sachverständigenräte einen immer stärkeren politischen Einfluss gewinnen.',
            en: 'Examine both the benefits and the risks when expert advisory councils gain growing political sway.',
            ne: 'विशेषज्ञ सल्लाहकार समितिहरूको राजनीतिक प्रभाव बढ्दै जाँदा आउने फाइदा र जोखिम दुवैको विश्लेषण गर्नुहोस्।',
          },
          {
            de: 'Diskutieren Sie, wie mit widersprüchlichen Gutachten, wissenschaftlicher Unsicherheit und dem Vorwurf der mangelnden demokratischen Legitimation umzugehen ist.',
            en: 'Discuss how to handle clashing expert reports, remaining scientific uncertainty, and concerns over democratic accountability.',
            ne: 'फरक-फरक विज्ञ प्रतिवेदन, वैज्ञानिक अनिश्चितता र लोकतान्त्रिक वैधतामाथि उठ्ने प्रश्नलाई कसरी सम्हाल्ने चर्चा गर्नुहोस्।',
          },
          {
            de: 'Formulieren Sie eine differenzierte eigene Position zu transparenten Spielregeln zwischen Forschung und Gesetzgebung.',
            en: 'Present a balanced personal view on transparent rules governing the relationship between research and lawmaking.',
            ne: 'अनुसन्धान र कानुन निर्माणबीच पारदर्शी नियम कसरी तोक्नुपर्छ भन्नेबारे आफ्नो सन्तुलित धारणा राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung & Inhalt',
            en: 'All 4 prompt dimensions argued thoroughly with concrete institutional examples and a clear, original thesis (~350 words).',
            ne: 'चारै बुँदामा गहिरो विश्लेषण, ठोस संस्थागत उदाहरण र स्पष्ट आफ्नै तर्क (~३५० शब्द)।',
          },
          {
            criterion: 'Textaufbau & Kohärenz',
            en: 'Smooth paragraph architecture, logical stepping from necessity to tension to governance rules, and poised transitions.',
            ne: 'अनुच्छेदबीचको सहज प्रवाह, आवश्यकताबाट द्वन्द्व र समाधानतर्फको तर्कसङ्गत क्रम।',
          },
          {
            criterion: 'Ausdruck & Stil',
            en: 'Nuanced C2 editorial register, sharp verb choices, varied sentence rhythm, and zero colloquial fillers.',
            ne: 'उच्च-स्तरीय सम्पादकीय भाषाशैली, सटीक क्रिया र अनौपचारिक शब्दको पूर्ण अभाव।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Near-error-free grammar, comma placement, case control, and smooth handling of complex subordinate clauses.',
            ne: 'व्याकरण, अल्पविराम, कारक र जटिल वाक्य संरचनामा उच्च स्तरको शुद्धता।',
          },
        ],
        model100: {
          score: '80 / 80',
          text: `Ob beim Schutz bedrohter Grundwasserreserven, bei der Zulassung neuer Arzneistoffe oder bei der Regulierung selbstlernender Algorithmen: Moderne Gesetzgebung bewegt sich längst auf einem hochspezialisierten Terrain, das kein Abgeordneter allein überblicken kann. Wissenschaftliche Beiräte, Sachverständigenräte und unabhängige akademische Gutachten bilden daher ein unverzichtbares Korrektiv gegenüber kurzfristigem Wahlkampfkalkül. Sie klären kausale Zusammenhänge, beziffern ökologische wie finanzielle Folgekosten, legen langfristige Zielkonflikte frühzeitig offen und verhindern, dass weitreichende Gesetze auf bloßem Wunschdenken statt auf belastbaren empirischen Befunden ruhen. Gerade in unübersichtlichen Krisen schafft diese methodische Nüchternheit erst jene sachliche Grundlage, auf der verantwortliche Mehrheitsentscheidungen überhaupt tragfähig werden.

Gleichwohl birgt die wachsende Deutungsmacht solcher Gremien empfindliche Risiken für das demokratische Gleichgewicht. Einerseits verbessert fundierte Beratung nachweislich die handwerkliche Qualität komplexer Gesetzesentwürfe und stärkt den Schutz künftiger Generationen, die bei Wahlen noch keine eigene Stimme haben. Andererseits droht eine schleichende Entpolitisierung, sobald Regierungen strittige Wertentscheidungen als vermeintlich „alternativlose“ Konsequenz einzelner Gutachten verkaufen. Denn wissenschaftliche Befunde beschreiben zwar wahrscheinliche Wirkungen politischer Maßnahmen, beantworten aber niemals allein, welche sozialen Härten, Freiheitsbeschränkungen oder wirtschaftlichen Übergangskosten eine Gesellschaft zu tragen bereit ist.

Besonders deutlich tritt diese Grenze dort zutage, wo Gutachten einander widersprechen oder Prognosen mit erheblichen Bandbreiten behaftet sind. Anders als im politischen Schlagabtausch oft unterstellt, zeugt fachlicher Dissens nicht von mangelnder Seriosität, sondern vom regulären Gang der Erkenntnis. Gerade deshalb darf kein noch so renommiertes Expertengremium an die Stelle des gewählten Parlaments treten: Während Abgeordnete sich regelmäßig vor der Wählerschaft verantworten müssen und abgewählt werden können, fehlt Sachverständigen jede unmittelbare demokratische Legitimation. Wer sie dennoch in die Rolle faktischer Entscheidungsträger drängt, beschädigt letztlich beides – die Akzeptanz demokratischer Verfahren und den Ruf wissenschaftlicher Unabhängigkeit.

Erforderlich sind folglich klare, gesetzlich abgesicherte Spielregeln für das Zusammenspiel von Forschung und Politik. Beratungsgremien sollten zwingend interdisziplinär besetzt sein, abweichende Minderheitsvoten offen dokumentieren und mögliche wirtschaftliche oder institutionelle Interessenkonflikte lückenlos publik machen. Parlamente wiederum sollten verpflichtet sein, zentrale Empfehlungen öffentlich im Plenum zu beraten und bewusste Abweichungen nachvollziehbar zu begründen, statt unliebsame Berichte geräuschlos in Ausschüssen zu vertagen. Nur in dieser redlichen Arbeitsteilung – fundierte Beratung mit größtmöglicher Sachkunde, politische Entscheidung mit voller demokratischer Verantwortung – bleiben sowohl die Wissenschaft als auch der Rechtsstaat dauerhaft glaubwürdig.`,
          marks: [
            ['unverzichtbares Korrektiv gegenüber kurzfristigem Wahlkampfkalkül', 'clue'],
            ['Gleichwohl birgt die wachsende Deutungsmacht solcher Gremien empfindliche Risiken', 'answer'],
            ['beantworten aber niemals allein, welche sozialen Härten, Freiheitsbeschränkungen oder wirtschaftlichen Übergangskosten eine Gesellschaft zu tragen bereit ist', 'answer'],
            ['zeugt fachlicher Dissens nicht von mangelnder Seriosität, sondern vom regulären Gang der Erkenntnis', 'clue'],
            ['Beratungsgremien sollten zwingend interdisziplinär besetzt sein, abweichende Minderheitsvoten offen dokumentieren', 'answer'],
            ['fundierte Beratung mit größtmöglicher Sachkunde, politische Entscheidung mit voller demokratischer Verantwortung', 'answer'],
          ],
          why: {
            en: 'Hits ~350 words with crisp C2 balance: opens with concrete legal-policy domains, weighs gains against depoliticization risks, defends legitimate scholarly disagreement while upholding parliamentary accountability, and closes with concrete institutional rules (minority opinions, conflict disclosures, public parliamentary replies).',
            ne: 'करिब ३५० शब्दमा सन्तुलित C2 संरचना: ठोस कानुनी उदाहरणबाट सुरु गरी विशेषज्ञ प्रभावको फाइदा र जोखिम जोख्छ, वैज्ञानिक मतभेदलाई स्वाभाविक मान्दै संसदको जवाफदेहिता स्पष्ट पार्छ र पारदर्शी संस्थागत नियमसहित बलियो निष्कर्ष दिन्छ।',
          },
        },
        model65: {
          score: '52 / 80',
          text: `Heute sind viele Themen in der Politik sehr kompliziert, zum Beispiel Klimaschutz, neue Technik, Umweltgesetze oder Gesundheit. Politiker haben natürlich nicht alle diese Fächer studiert und deshalb brauchen sie regelmäßig die Hilfe von Wissenschaftlern. Das ist eigentlich eine gute Sache, weil Gesetze dann besser überlegt sind und weniger teure Fehler passieren.

Aber es gibt auch Nachteile, wenn Experten zu viel bestimmen dürfen. Manchmal verstehen normale Bürger nicht mehr, warum eine strenge Regel gemacht wird, und haben das Gefühl, dass nur noch Professoren entscheiden. Außerdem sind sich Wissenschaftler auch nicht immer einig. Ein Experte sagt das eine und ein anderer sagt etwas anderes. Dann wissen die Politiker und die Menschen gar nicht mehr, wem sie eigentlich glauben sollen. Und Experten wurden ja auch nicht vom Volk gewählt, was in einer Demokratie ein echtes Problem werden kann.

Meiner Meinung nach sollten Wissenschaftler die Regierung zwar gut beraten und wichtige Fakten verständlich erklären, aber am Ende müssen immer noch die gewählten Politiker die Entscheidung treffen. Wenn alles offen erklärt wird und man ehrlich sagt, was noch unsicher ist, dann können Wissenschaft und Demokratie auch in Zukunft gut zusammenarbeiten.`,
          marks: [
            ['sehr kompliziert', 'trap'],
            ['Das ist eigentlich eine gute Sache', 'trap'],
            ['Aber es gibt auch Nachteile', 'trap'],
            ['Ein Experte sagt das eine und ein anderer sagt etwas anderes.', 'trap'],
            ['am Ende müssen immer noch die gewählten Politiker die Entscheidung treffen', 'clue'],
            ['gut zusammenarbeiten.', 'trap'],
          ],
          why: {
            en: 'Passable content coverage (~185 words, barely above the 175-word kill switch!), but far below C2 editorial level: B1/B2 vocabulary (“sehr kompliziert”, “eine gute Sache”), simplistic connectors (“Aber”, “Außerdem”, “Und”), no concrete governance mechanisms, and thin paragraph development.',
            ne: 'करिब १८५ शब्दमा मुख्य विचार छोएकाले पास त हुन्छ (१७५ को शून्य-अंक सीमाभन्दा थोरै मात्र माथि), तर C2 स्तरअनुसार भाषा निकै सामान्य („eine gute Sache“), जोड्ने शब्द सरल र ठोस संस्थागत समाधानको कमी छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Guard the 175-word floor', ne: '१. १७५ शब्दको सीमा नाघौँ' },
            en: 'Aim for ~350 words across 4 tight paragraphs (~85–90 words each); dipping under 175 words triggers Goethe’s 0-point cutoff.',
            ne: '४ सन्तुलित अनुच्छेद (~८५–९० शब्द प्रत्येक) मा ~३५० शब्द पुर्‍याउनुहोस्; १७५ शब्दभन्दा कम भए सिधै ० अंक आउँछ।',
          },
          {
            label: { en: '2. Pair critique with remedies', ne: '२. आलोचनासँगै ठोस उपाय दिऔँ' },
            en: 'At C2, naming pros and cons is only half the job—propose concrete institutional safeguards (minority reports, conflict disclosures, public justification).',
            ne: 'C2 मा फाइदा-बेफाइदा लेख्नु मात्र पुग्दैन — अल्पमत राय सार्वजनिक गर्ने वा संसदले कारण दिनुपर्ने जस्ता ठोस उपाय पनि जोड्नुहोस्।',
          },
          {
            label: { en: '3. Elevate transitions', ne: '३. उच्च जोड्ने शब्द चलाऔँ' },
            en: 'Replace basic pivots (“Aber”, “Außerdem”) with C2 editorial transitions (“Gleichwohl”, “Besonders deutlich tritt…”, “Folglich”).',
            ne: '„Aber“, „Außerdem“ को साटो „Gleichwohl“, „Folglich“, „Einerseits … andererseits“ जस्ता परिपक्व जोड्ने शब्द प्रयोग गर्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 15 Minuten Vorbereitung · 2 Teile (SOLO mit 2 Prüfenden)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag (Solo, ca. 5 Min. · 4 Cards · 5 Model Turns)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag (Solo, ca. 5 Min.)',
        cardType: 'cards',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Solo academic monologue',
          ne: 'एकल शैक्षिक प्रस्तुति',
        },
        directionsDe:
          'Einzelprüfung mit zwei Prüfenden (15 Minuten gemeinsame Vorbereitungszeit für Teil 1 und Teil 2). Halten Sie einen klar gegliederten, flüssigen Vortrag (ca. 5 Minuten) zum Thema „Literaturkanon in der Schule – bewährtes Kulturgut oder überholte Pflichtlektüre?“. Beantworten Sie anschließend kritische Nachfragen der Prüfenden.',
        promptTitle: 'Literaturkanon in der Schule – bewährtes Kulturgut oder überholte Pflichtlektüre?',
        cards: [
          {
            head: '1 · Problemaufriss & Aktualität',
            prompt: 'Umreißen Sie, warum verbindliche Lektürelisten im Deutschunterricht heute kontrovers diskutiert werden.',
            cue: 'Gemeinsamer Bezugsrahmen vs. schwindende Lesemotivation',
          },
          {
            head: '2 · Stärken klassischer Pflichtwerke',
            prompt: 'Zeigen Sie auf, welchen Bildungs- und Sprachwert historische Klassiker für Jugendliche weiterhin entfalten können.',
            cue: 'Historische Tiefe · Sprachsensibilität · gemeinsame Debattenkultur',
          },
          {
            head: '3 · Kritik & Gegenwartsbezug',
            prompt: 'Beleuchten Sie Einwände gegen einen starren Kanon (z. B. fehlende Vielfalt, Überforderung, Ausblendung gegenwärtiger Stimmen).',
            cue: 'Mehrperspektivität · mehrsprachige Gegenwartsliteratur',
          },
          {
            head: '4 · Eigenes Reformmodell & Nachfragen',
            prompt: 'Entwerfen Sie ein tragfähiges Gleichgewicht zwischen Kernkanon und Wahlfreiheit und verteidigen Sie es im Gespräch.',
            cue: 'Offener Kernkanon · dialogische Werkpaare',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin 1',
            gender: 'female',
            de: 'Sie schlagen einen offenen Kernkanon mit Wahlmodulen vor. Führt mehr Wahlfreiheit in der Praxis nicht unweigerlich dazu, dass anspruchsvolle ältere Texte zugunsten leichter Unterhaltungsliteratur verdrängt werden?',
            en: 'You propose an open core canon with elective modules. In practice, doesn’t more choice inevitably push demanding older works aside in favor of light popular fiction?',
            ne: 'तपाईंले खुला मुख्य सूची र ऐच्छिक विकल्पको कुरा गर्नुभयो। व्यावहारिक रूपमा बढी छनोट दिँदा गम्भीर पुराना कृति हराएर सजिला मनोरञ्जनात्मक किताब मात्र पढिने डर हुँदैन र?',
          },
          {
            speaker: 'Prüfer 2',
            gender: 'male',
            de: 'Wenn jede Schule eigene Gegenwartswerke auswählt, verlieren junge Menschen dann nicht genau jenen gemeinsamen kulturellen Referenzraum, der eine Gesellschaft über Generationen hinweg verbindet?',
            en: 'If every school picks its own contemporary titles, won’t young people lose the shared cultural reference space that links a society across generations?',
            ne: 'हरेक स्कुलले आ-आफ्नै आधुनिक किताब छान्दै गए युवापुस्ताले पुस्ता-पुस्ता जोड्ने साझा सांस्कृतिक सन्दर्भ गुमाउँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Sehr geehrte Prüfende, kaum eine bildungspolitische Frage berührt so viele persönliche Erinnerungen – und so manche unterdrückte Abneigung – wie der schulische Literaturkanon. Während Befürworter in verbindlichen Klassikern das Rückgrat eines gemeinsamen kulturellen Gedächtnisses sehen, klagen Kritiker, starre Pflichtlisten erzeugten eher Leseüberdruss als literarische Neugier. In den kommenden Minuten möchte ich daher zunächst die Stärken klassischer Lektüre würdigen, dann die berechtigten Einwände benennen und abschließend für das Modell eines offenen, dialogischen Kanons plädieren.',
            marks: [
              ['das Rückgrat eines gemeinsamen kulturellen Gedächtnisses', 'clue'],
              ['eher Leseüberdruss als literarische Neugier', 'clue'],
              ['für das Modell eines offenen, dialogischen Kanons plädieren', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Zunächst wäre es verfehlt, ältere Werke pauschal als verstaubt abzutun. Wer sich auf Texte der Aufklärung, des Realismus oder der frühen Moderne einlässt, begegnet bewusst einer fremden Sprache und einer anderen historischen Weltsicht. Gerade diese Reibung schult genaues Lesen, historisches Urteilsvermögen und die Fähigkeit, Ambivalenzen auszuhalten – Kompetenzen, die in einer beschleunigten Medienwelt kostbarer sind denn je. Zudem eröffnet ein geteilter Kernbestand die Chance, über soziale Milieus hinweg an denselben kulturellen Anspielungen teilzuhaben.',
            marks: [
              ['wäre es verfehlt, ältere Werke pauschal als verstaubt abzutun', 'answer'],
              ['Gerade diese Reibung schult genaues Lesen, historisches Urteilsvermögen und die Fähigkeit, Ambivalenzen auszuhalten', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Gleichwohl hat die Kritik am traditionellen Kanon gewichtige Argumente auf ihrer Seite. Über Jahrzehnte spiegelten Lektürelisten eine bemerkenswert enge Auswahl vorwiegend männlicher, bürgerlicher Perspektiven wider und ließen sowohl vergessene Autorinnen als auch die lebendige, oft mehrsprachige Gegenwartsliteratur weitgehend außen vor. Hinzu kommt ein didaktisches Problem: Wenn anspruchsvolle Texte unter bloßem Klausurdruck in Interpretationsschablonen zerlegt werden, erstickt gerade jene Freude an der Sprache, die Literatur eigentlich wecken soll. Mein Vorschlag lautet daher: kein Abschied vom Kanon, sondern ein verbindlicher kleiner Kernbestand klassischer Werke, der gezielt im Dialog mit selbst gewählten Gegenwartstexten gelesen wird – etwa ein Drama über Recht und Gewissen im direkten Vergleich mit einem heutigen Roman über institutionelle Verantwortung. Vielen Dank für Ihre Aufmerksamkeit; ich freue mich auf Ihre Rückfragen.',
            marks: [
              ['Gleichwohl hat die Kritik am traditionellen Kanon gewichtige Argumente auf ihrer Seite.', 'clue'],
              ['unter bloßem Klausurdruck in Interpretationsschablonen zerlegt werden', 'clue'],
              ['ein verbindlicher kleiner Kernbestand klassischer Werke, der gezielt im Dialog mit selbst gewählten Gegenwartstexten gelesen wird', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin 1',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha. Ein kritischer Einwand zu Ihrem Wahlmodul: Besteht bei größerer Freiheit nicht die Gefahr, dass Lehrkräfte und Klassen aus Bequemlichkeit immer zu gefälligen Bestsellern greifen und die anspruchsvolle ältere Literatur hintenüberfällt?',
            marks: [
              ['aus Bequemlichkeit immer zu gefälligen Bestsellern greifen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Diesen Einwand nehme ich sehr ernst – reine Beliebigkeit wäre tatsächlich das falsche Signal. Genau deshalb plädiere ich ausdrücklich nicht für eine Abschaffung verbindlicher Vorgaben, sondern für kuratierte Wahlkorridore. Die Kultusministerien könnten anspruchsvolle Gegenwartswerke und wiederentdeckte Klassiker nach klaren literarischen Qualitätskriterien bündeln, aus denen Fachschaften und Klassen gezielt auswählen. So bleibt das sprachliche Anspruchsniveau gesichert, während gleichzeitig Raum für Aktualität und echte Eigenverantwortung entsteht.',
            marks: [
              ['Diesen Einwand nehme ich sehr ernst – reine Beliebigkeit wäre tatsächlich das falsche Signal.', 'answer'],
              ['für kuratierte Wahlkorridore', 'answer'],
              ['bleibt das sprachliche Anspruchsniveau gesichert, während gleichzeitig Raum für Aktualität und echte Eigenverantwortung entsteht', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'In C2 Sprechen Teil 1, you speak SOLO in front of two examiners. Open with a crisp 3-step roadmap, weave nuanced concessions (“Zunächst wäre es verfehlt…”, “Gleichwohl…”), avoid reciting memorized prose, and welcome tough examiner pushback by validating the risk before refining your own model.',
          ne: 'C2 Sprechen Teil 1 मा तपाईंले २ परीक्षकसामु एक्लै बोल्नुपर्छ। सुरुमै ३ खण्डको स्पष्ट खाका भन्नुहोस्, सन्तुलित भाषा („Zunächst wäre es verfehlt…“, „Gleichwohl…“) चलाउनुहोस्, र परीक्षकको कडा प्रश्न आउँदा नहडबडाई पहिले जोखिम स्वीकारेर आफ्नो समाधान तिखार्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Signpost your arc', ne: '१. सुरुमै खाका सुनाऔँ' },
            en: 'Announce your three-part structure in the first 30 seconds so both examiners can follow your argument effortlessly.',
            ne: 'पहिलो ३० सेकेन्डमै प्रस्तुतिको तीन खण्ड स्पष्ट बताउनुहोस् जसले दुवै परीक्षकलाई तपाईंको तर्क पछ्याउन सजिलो पार्छ।',
          },
          {
            label: { en: '2. Keep keywords only', ne: '२. मुख्य शब्द मात्र टिपौँ' },
            en: 'Jot 3–4 cues per card during prep (never full sentences); reading from a script drops your delivery grade sharply.',
            ne: 'तयारीमा हरेक कार्डका ३–४ मुख्य शब्द मात्र टिप्नुहोस् — कागज हेरेर पूरै वाक्य पढ्दा प्रस्तुति अंक घट्छ।',
          },
          {
            label: { en: '3. Refine under fire', ne: '३. प्रश्नमा समाधान तिखारौँ' },
            en: 'When an examiner attacks a weak spot, concede the real danger first (“Diesen Einwand nehme ich sehr ernst…”) and add one concrete safeguard.',
            ne: 'परीक्षकले कमजोरीमा प्रहार गर्दा पहिले त्यसको महत्व स्वीकार्नुहोस् र एउटा ठोस सुरक्षा उपाय थप्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Debatte mit Prüfer (Solo, ca. 5 Min. · 6 Model Turns)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Debatte mit Prüfer (Solo, ca. 5 Min.)',
        cardType: 'debate',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Solo debate with examiner',
          ne: 'परीक्षकसँग एकल बहस',
        },
        directionsDe:
          'Sie führen allein eine etwa fünfminütige kontroverse Debatte mit einem der beiden Prüfenden, der bewusst die Gegenposition vertritt. Beziehen Sie klar Stellung, greifen Sie die Einwände Ihres Gegenübers unmittelbar auf und verteidigen oder differenzieren Sie Ihre Argumentation sprachlich souverän.',
        promptTitle:
          'Sollten Umweltverbände auch gegen dringend benötigte Infrastrukturprojekte der Energiewende vor Gericht klagen dürfen?',
        cards: [
          {
            head: '1 · Klare Ausgangsthese',
            prompt: 'Legen Sie sofort fest, ob das Verbandsklagerecht auch bei Klimaschutz-Infrastruktur voll erhalten bleiben oder eingeschränkt werden sollte.',
            cue: 'Rechtsstaatliche Kontrolle vs. Beschleunigungsdruck',
          },
          {
            head: '2 · Rechtsstaat & Kontrollfunktion',
            prompt: 'Begründen Sie, warum unabhängige gerichtliche Prüfung Fehler aufdeckt und europarechtlich verankert ist.',
            cue: 'Aarhus-Konvention · Planungsqualität statt Schnellschüsse',
          },
          {
            head: '3 · Klimazeitdruck & Zielkonflikte',
            prompt: 'Setzen Sie sich mit dem Einwand auseinander, dass jahrelange Prozesse den Ausbau von Stromnetzen und Windkraft verzögern.',
            cue: 'Artenschutz vor Ort vs. globaler Klimaschutz',
          },
          {
            head: '4 · Differenzierte Lösung verteidigen',
            prompt: 'Entwickeln Sie unter Prüfungsdruck konkrete Reformansätze (z. B. personell starke Gerichte, frühe Beteiligung) statt bloßer Rechtskürzung.',
            cue: 'Verfahren beschleunigen ohne Rechtsschutz auszuhöhlen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Das klingt verfassungsrechtlich hübsch, Frau Shrestha, aber die Klimakrise wartet nicht auf drei Instanzen! Wenn eine einzige Klage wegen eines seltenen Käfers eine Stromtrasse für Millionen Haushalte um fünf Jahre verzögert, schadet das Klagerecht dem Umweltschutz doch mehr, als es ihm nützt!',
            en: 'That sounds neat constitutionally, Ms. Shrestha, yet the climate crisis will not wait for three rounds of appeals! When a single lawsuit over a rare beetle delays a power line for millions of homes by five years, doesn’t the right to sue hurt the environment more than it helps?',
            ne: 'संवैधानिक रूपमा त यो राम्रो सुनिन्छ, तर जलवायु सङ्कटले तीन तहको मुद्दा कुरेर बस्दैन! एउटा दुर्लभ किराका लागि परेको मुद्दाले लाखौँ घरको बिजुली लाइन पाँच वर्ष रोक्यो भने यो अधिकारले उल्टै वातावरणलाई घाटा पार्दैन र?',
          },
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Aber genau die Behörden prüfen die Umweltverträglichkeit doch ohnehin schon monatelang! Wozu brauchen wir dann zusätzlich private Verbände ohne demokratisches Mandat, die am Ende bloß als Blockierer auftreten?',
            en: 'Still, public authorities already spend months checking environmental impacts! Why do we also need private associations with no democratic mandate acting as blockers?',
            ne: 'तर सरकारी निकायले नै महिनौँ लगाएर वातावरणीय प्रभाव जाँच्छन् नि! अनि चुनाव नजितेका निजी संस्थालाई किन बाधक बन्ने अतिरिक्त अधिकार चाहियो?',
          },
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Und wer soll Ihrer Ansicht nach die enormen Mehrkosten tragen, wenn Investoren wegen jahrelanger Prozessrisiken einfach in andere Länder abwandern?',
            en: 'And who do you think should pay the huge extra costs if investors simply move to other countries because of years of litigation risk?',
            ne: 'अनि वर्षौँ चल्ने मुद्दाको जोखिम देखेर लगानीकर्ता अरू देशमा सरे भने त्यसको ठूलो आर्थिक भार कसले व्यहोर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Ich möchte von Beginn an klar Position beziehen: Trotz des gewaltigen Zeitdrucks in der Energiepolitik halte ich es für einen schweren Irrweg, das Verbandsklagerecht bei Infrastrukturprojekten der Energiewende pauschal zu beschneiden. Gerade wenn Vorhaben mit höchstem politischem Druck vorangetrieben werden, bleibt eine unabhängige gerichtliche Kontrolle unverzichtbar, um grobe Planungsfehler und dauerhafte ökologische Schäden zu verhindern.',
            marks: [
              ['halte ich es für einen schweren Irrweg, das Verbandsklagerecht bei Infrastrukturprojekten der Energiewende pauschal zu beschneiden', 'answer'],
              ['bleibt eine unabhängige gerichtliche Kontrolle unverzichtbar', 'clue'],
            ],
          },
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Mit Verlaub, Frau Shrestha, das verkennt die Dramatik der Lage. Wir reden hier nicht über Luxusprojekte, sondern über Windräder und Stromleitungen gegen die Erderwärmung. Wenn Umweltverbände den Ausbau über Jahre blockieren, sabotieren sie faktisch den Klimaschutz im Namen des Artenschutzes!',
            marks: [
              ['sabotieren sie faktisch den Klimaschutz im Namen des Artenschutzes', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Diesen Zielkonflikt zwischen lokalem Artenschutz und globalem Klimaschutz leugne ich keineswegs – der ist real und schmerzhaft. Allerdings trifft Ihre Zuspitzung nicht den empirischen Kern des Problems. Auswertungen der Verwaltungsgerichte zeigen nämlich deutlich, dass nur ein Bruchteil der Verzögerungen auf Verbandsklagen zurückgeht; weit schwerer wiegen unvollständige Planungsunterlagen, chronisch unterbesetzte Behörden und fehlende Fachkräfte. Wer nun das Klagerecht stutzt, kuriert nicht die Ursache, sondern schaltet lediglich das Frühwarnsystem ab.',
            marks: [
              ['Diesen Zielkonflikt zwischen lokalem Artenschutz und globalem Klimaschutz leugne ich keineswegs', 'clue'],
              ['weit schwerer wiegen unvollständige Planungsunterlagen, chronisch unterbesetzte Behörden und fehlende Fachkräfte', 'answer'],
              ['schaltet lediglich das Frühwarnsystem ab', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Bleiben wir doch praktisch: Selbst wenn Verbände nur einen Teil der Verzögerungen auslösen, reicht schon das bloße Klagerisiko aus, um Genehmigungen endlos aufzublähen und Investoren abzuschrecken. Warum überlassen wir die Umweltprüfung nicht einfach den ohnehin zuständigen staatlichen Fachbehörden?',
            marks: [
              ['reicht schon das bloße Klagerisiko aus, um Genehmigungen endlos aufzublähen', 'trap'],
              ['den ohnehin zuständigen staatlichen Fachbehörden', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Weil staatliche Genehmigungsbehörden selbst Teil der Verwaltung sind und häufig unter massivem politischem Erfolgsdruck stehen – genau deshalb sieht ja auch die europäische Aarhus-Konvention eine externe Kontrolle durch anerkannte Vereinigungen vor. Wenn wir Tempo und Verlässlichkeit für Investoren gewinnen wollen, gibt es weit wirksamere Hebel als den Abbau von Rechtsschutz: etwa eine frühzeitige, verbindliche Beteiligung der Verbände schon bei der Trassenplanung, bundesweit standardisierte Artenschutzgutachten und deutlich besser ausgestattete Spezialsenate an den Verwaltungsgerichten, die binnen Monaten statt Jahren entscheiden.',
            marks: [
              ['häufig unter massivem politischem Erfolgsdruck stehen', 'answer'],
              ['frühzeitige, verbindliche Beteiligung der Verbände schon bei der Trassenplanung', 'answer'],
              ['deutlich besser ausgestattete Spezialsenate an den Verwaltungsgerichten, die binnen Monaten statt Jahren entscheiden', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer (Gegenposition)',
            gender: 'male',
            de: 'Schnellere Gerichte und frühere Beteiligung klingen vernünftig – vorausgesetzt, die Verbände nutzen diese frühe Phase dann auch konstruktiv und reichen nicht trotzdem nach Fristende immer neue Gutachten nach. Darauf könnten wir uns zumindest als Diskussionsgrundlage verständigen.',
            marks: [
              ['vorausgesetzt, die Verbände nutzen diese frühe Phase dann auch konstruktiv', 'clue'],
              ['als Diskussionsgrundlage verständigen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'In C2 Sprechen Teil 2, you debate solo against an examiner who deliberately pushes hard counter-arguments. Stay poised, never surrender your core stance out of politeness, counter dramatic anecdotes with concrete institutional reasoning, and pivot to workable structural reforms.',
          ne: 'C2 Sprechen Teil 2 मा परीक्षकले जानीजानी कडा विपक्षमा बहस गर्छन्। नआत्तिनुहोस्, शिष्टाचारकै भरमा आफ्नो मूल अडान नछाड्नुहोस्, नाटकीय उदाहरणलाई तथ्य र संस्थागत तर्कले काट्नुहोस्, र व्यावहारिक सुधारका उपाय अघि सार्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Expect tough pushback', ne: '१. कडा प्रतिवादको तयारी गरौँ' },
            en: 'During prep, anticipate the 2 strongest counter-attacks the examiner will throw at your thesis and prepare a crisp rebuttal for each.',
            ne: 'तयारी समयमा परीक्षकले उठाउन सक्ने २ सबैभन्दा कडा प्रतिवाद पहिल्यै अनुमान गरेर सटिक जवाफ तयार राख्नुहोस्।',
          },
          {
            label: { en: '2. Separate tone from logic', ne: '२. भावना र तथ्य छुट्याऔँ' },
            en: 'Acknowledge genuine trade-offs (“Diesen Zielkonflikt leugne ich keineswegs…”) before refuting exaggerated claims calmly.',
            ne: 'वास्तविक द्वन्द्व स्वीकार्नुहोस् („Diesen Zielkonflikt leugne ich keineswegs…“) अनि मात्र शान्त भएर अतिरञ्जित दाबी काट्नुहोस्।',
          },
          {
            label: { en: '3. Propose sharper fixes', ne: '३. अझ राम्रा विकल्प दिऔँ' },
            en: 'Beat a binary yes/no trap by showing how institutional reforms solve the examiner’s worry better than cutting rights.',
            ne: 'हो/होइनको साँघुरो जाल तोड्न अधिकार कटौतीभन्दा संस्थागत सुधारले समस्या कसरी राम्रोसँग हल गर्छ देखाउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_C2_02
