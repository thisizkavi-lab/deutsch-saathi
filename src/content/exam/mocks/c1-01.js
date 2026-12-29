// Goethe-Zertifikat C1 (2024 Modular Format) — Übungssatz 01 · Wissenschaft & Gesellschaft
// 100% original official-length exam: 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen
// Themes: Behavioral economics, climate science communication, urban sociology, academic integrity

export const MOCK_C1_01 = {
  id: 'c1-01',
  level: 'c1',
  title: 'Übungssatz 01 · Wissenschaft & Gesellschaft',

  // ===========================================================================
  // MODUL HÖREN · 40 Minuten (+ 3 Minuten Übertragungszeit) · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 3,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Podcast / Buchrezensionen (1× · 6 Aufgaben: 1–6 · Match a–h)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Podcast / Buchrezensionen',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören einen Wissenschaftspodcast, in dem sechs neue Sachbücher aus Ökonomie, Klimaforschung und Soziologie kurz besprochen werden. Sie hören den Text EINMAL. Ordnen Sie jeder Rezension (1–6) das passende Urteil (a–h) zu. Zwei Urteile bleiben übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel (Rezension 0 – „Zahlen ohne Kontext“): Welches Urteil fällt die Redaktion?',
          answer: 'Anschauliche Beispiele, aber theoretisch zu oberflächlich.',
        },
        clips: [
          {
            label: 'Podcast „Denkraum Sachbuch“ · Sechs Kurzrezensionen (1–6)',
            turns: [
              {
                speaker: 'Moderatorin (Clara)',
                gender: 'female',
                de: 'Willkommen bei „Denkraum Sachbuch“. Heute stellen unsere Rezensentinnen und Rezensenten sechs Neuerscheinungen vor, die sich mit menschlichem Verhalten, Klimakommunikation, Stadtentwicklung und wissenschaftlicher Glaubwürdigkeit befassen. Beginnen wir mit Rezension eins.',
                marks: [
                  ['sechs Neuerscheinungen', 'clue'],
                ],
              },
              {
                speaker: 'Rezension 1 (Henrik)',
                gender: 'male',
                de: 'In „Sanfte Schubserei im Alltag“ dokumentiert der Verhaltensökonom Moritz Lindner beeindruckend sauber durchgeführte Feldversuche aus Kantinen und Behörden. Seine empirische Basis überzeugt auf ganzer Linie. Bedauerlich finde ich allerdings, wie beiläufig er abtut, dass private Digitalplattformen exakt dieselben psychologischen Mechanismen längst für intransparente Abofallen ausnutzen – dieser kommerzielle Missbrauch hätte ein eigenes kritisches Kapitel verdient.',
                marks: [
                  ['Seine empirische Basis überzeugt auf ganzer Linie', 'clue'],
                  ['wie beiläufig er abtut, dass private Digitalplattformen exakt dieselben psychologischen Mechanismen längst für intransparente Abofallen ausnutzen', 'answer'],
                ],
              },
              {
                speaker: 'Rezension 2 (Nora)',
                gender: 'female',
                de: 'Wer Klimaberichte sonst nach drei Seiten entnervt zuklappt, sollte zu „Klima begreifbar machen“ von Elena Vogt greifen. Statt die Leserschaft mit trockenen Kurven und Fachjargon zu erschlagen, übersetzt die Physikerin komplexe Kipppunkte in präzise regionale Fallgeschichten aus den Alpen und der Nordseeküste. Selbst anspruchsvolle Modelle werden dadurch für Laien sofort nachvollziehbar, ohne an fachlicher Genauigkeit einzubüßen.',
                marks: [
                  ['Statt die Leserschaft mit trockenen Kurven und Fachjargon zu erschlagen', 'clue'],
                  ['übersetzt die Physikerin komplexe Kipppunkte in präzise regionale Fallgeschichten', 'answer'],
                  ['für Laien sofort nachvollziehbar, ohne an fachlicher Genauigkeit einzubüßen', 'answer'],
                ],
              },
              {
                speaker: 'Rezension 3 (David)',
                gender: 'male',
                de: 'Die Stadtsoziologin Petra Kramer zeichnet in „Die verdichtete Metropole“ ein einfühlsames Porträt gewachsener Altbauviertel und lässt langjährige Mieterinnen ausführlich zu Wort kommen. Gerade wegen dieser Stärke fällt jedoch ein blinder Fleck ins Gewicht: Während sie jeden Innenstadtbezirk minutiös seziert, bleiben die umliegenden Pendlergemeinden, in die viele Familien verdrängt werden, vollständig ausgeklammert.',
                marks: [
                  ['lässt langjährige Mieterinnen ausführlich zu Wort kommen', 'trap'],
                  ['fällt jedoch ein blinder Fleck ins Gewicht', 'clue'],
                  ['bleiben die umliegenden Pendlergemeinden, in die viele Familien verdrängt werden, vollständig ausgeklammert', 'answer'],
                ],
              },
              {
                speaker: 'Rezension 4 (Miriam)',
                gender: 'female',
                de: 'In „Wissen auf dem Prüfstand“ liefert ein ehemaliger Fachredakteur schonungslose Einblicke in zurückgezogene Studien, gefälschte Bilddaten und überlastete Gutachterverfahren. Die Diagnose sitzt perfekt. Weniger überzeugend gerät hingegen der Schlussteil: Die vorgeschlagenen Prüfstellen mit doppelter statistischer Nachkontrolle verschlingen derart hohe Budgets, dass kleinere Hochschulen sie realistischerweise niemals finanzieren könnten.',
                marks: [
                  ['schonungslose Einblicke in zurückgezogene Studien', 'clue'],
                  ['Weniger überzeugend gerät hingegen der Schlussteil', 'clue'],
                  ['verschlingen derart hohe Budgets, dass kleinere Hochschulen sie realistischerweise niemals finanzieren könnten', 'answer'],
                ],
              },
              {
                speaker: 'Rezension 5 (Tarek)',
                gender: 'male',
                de: 'Mit „Knappheit im Kopf“ gelingt der Ökonomin Hannah Seifert ein herausragendes Plädoyer gegen voreilige Urteile über verschuldete Haushalte. Gestützt auf Langzeitdaten zeigt sie messerscharf, wie chronischer Geldmangel mentale Kapazitäten bindet und dadurch kurzfristige Fehlentscheidungen begünstigt. Ein Werk, das nicht nur im Hörsaal diskutiert werden sollte, sondern auf den Schreibtisch jeder Sozialpolitikerin gehört.',
                marks: [
                  ['zeigt sie messerscharf, wie chronischer Geldmangel mentale Kapazitäten bindet', 'clue'],
                  ['sondern auf den Schreibtisch jeder Sozialpolitikerin gehört', 'answer'],
                ],
              },
              {
                speaker: 'Rezension 6 (Katja)',
                gender: 'female',
                de: 'Auf „Plätze ohne Bänke“ über den Verlust öffentlicher Begegnungsräume hatte ich mich sehr gefreut, denn die Grundthese ist zweifellos relevant. Leider vergräbt der Autor seine Beobachtungen unter verschachtelten Fremdwörtern und endlos wiederholten Tabellen aus denselben drei Umfragen. Ein strengeres Lektorat hätte den Band mühelos um die Hälfte kürzen und überhaupt erst lesbar machen können.',
                marks: [
                  ['die Grundthese ist zweifellos relevant', 'trap'],
                  ['vergräbt der Autor seine Beobachtungen unter verschachtelten Fremdwörtern und endlos wiederholten Tabellen', 'answer'],
                  ['hätte den Band mühelos um die Hälfte kürzen und überhaupt erst lesbar machen können', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 1 („Sanfte Schubserei im Alltag“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Lob-vor-Kritik-Wendung',
                  en: 'Praise-then-pivot criticism',
                  ne: 'सुरुमा प्रशंसा अनि मुख्य आलोचनाको मोड',
                },
                evidence: 'Seine empirische Basis überzeugt auf ganzer Linie. Bedauerlich finde ich allerdings, wie beiläufig er abtut, dass private Digitalplattformen exakt dieselben psychologischen Mechanismen längst für intransparente Abofallen ausnutzen',
                explain: {
                  en: 'Henrik praises the field experiments first, then pivots with “allerdings” to his key criticism: the book brushes off how private platforms misuse nudging for hidden subscription traps (d).',
                  ne: 'Henrik ले पहिला डेटाको प्रशंसा गर्छन् तर “allerdings” भन्दै डिजिटल प्लेटफर्मले त्यही मनोवैज्ञानिक तरिका दुरुपयोग गरेको पक्षलाई हलुका रूपमा टारेको आलोचना गर्छन् (d)।',
                },
              },
              {
                num: 2,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 2 („Klima begreifbar machen“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Paraphrase-Erkennung (Laien + Genauigkeit)',
                  en: 'Dual-criterion paraphrase match',
                  ne: 'दुई पक्ष जोड्ने समानार्थी मिलान',
                },
                evidence: 'Selbst anspruchsvolle Modelle werden dadurch für Laien sofort nachvollziehbar, ohne an fachlicher Genauigkeit einzubüßen.',
                explain: {
                  en: 'Nora praises how the physicist turns complex climate tipping points into vivid regional stories that non-experts grasp right away without losing scientific accuracy (a).',
                  ne: 'Nora भन्छिन् यो किताबले जटिल जलवायु मोडेललाई साधारण पाठकले सजिलै बुझ्ने बनाएको छ, त्यो पनि वैज्ञानिक शुद्धता नगुमाई (a)।',
                },
              },
              {
                num: 3,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 3 („Die verdichtete Metropole“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Blinder-Fleck-Signal',
                  en: 'Blind-spot signal (“blinder Fleck”)',
                  ne: 'छुटेको पक्ष संकेत (“blinder Fleck”)',
                },
                evidence: 'Während sie jeden Innenstadtbezirk minutiös seziert, bleiben die umliegenden Pendlergemeinden, in die viele Familien verdrängt werden, vollständig ausgeklammert.',
                explain: {
                  en: 'David values the close portraits of older inner-city neighborhoods, yet calls out a blind spot: surrounding commuter towns where displaced families move are completely left out (g).',
                  ne: 'David ले सहरभित्रका पुराना बस्तीको चित्रण मन पराए पनि सहरबाहिरका छिमेकी बस्ती पूरै छुटाइएको (“vollständig ausgeklammert”) कमजोरी औँल्याउँछन् (g)।',
                },
              },
              {
                num: 4,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 4 („Wissen auf dem Prüfstand“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Diagnose-vs.-Therapie-Kontrast',
                  en: 'Diagnosis-vs.-remedy contrast',
                  ne: 'समस्या विश्लेषण बनाम महँगो उपायको फरक',
                },
                evidence: 'Die Diagnose sitzt perfekt. Weniger überzeugend gerät hingegen der Schlussteil: Die vorgeschlagenen Prüfstellen mit doppelter statistischer Nachkontrolle verschlingen derart hohe Budgets, dass kleinere Hochschulen sie realistischerweise niemals finanzieren könnten.',
                explain: {
                  en: 'Miriam says the diagnosis of flawed peer review hits the mark, but the proposed double-audit centers cost far too much for smaller institutions to afford (c).',
                  ne: 'Miriam का अनुसार समस्याको विश्लेषण गजब छ, तर अन्तिम भागमा सुझाइएका जाँच केन्द्र साना कलेजले खर्च धान्नै नसक्ने गरी महँगा छन् (c)।',
                },
              },
              {
                num: 5,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 5 („Knappheit im Kopf“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Empfehlungs-Metapher (Schreibtisch)',
                  en: 'Policy-relevance idiom (“auf den Schreibtisch”)',
                  ne: 'नीतिगत महत्व देखाउने अभिव्यक्ति',
                },
                evidence: 'Gestützt auf Langzeitdaten zeigt sie messerscharf, wie chronischer Geldmangel mentale Kapazitäten bindet und dadurch kurzfristige Fehlentscheidungen begünstigt. Ein Werk, das … auf den Schreibtisch jeder Sozialpolitikerin gehört.',
                explain: {
                  en: 'Tarek highlights the clear bridge between long-term financial data and everyday decision-making, adding that every social policymaker should read it (f).',
                  ne: 'Tarek ले दीर्घकालीन तथ्याङ्कलाई दैनिक निर्णयसँग प्रस्ट जोडेको र हरेक सामाजिक नीति-निर्माताको टेबलमा हुनुपर्ने किताब भनेर प्रशंसा गर्छन् (f)।',
                },
              },
              {
                num: 6,
                format: 'match',
                prompt: 'Welches Urteil (a–h) trifft auf Rezension 6 („Plätze ohne Bänke“) zu?',
                options: [
                  { key: 'a', label: 'a', text: 'Macht schwierige Forschung ohne Qualitätsverlust allgemeinverständlich.' },
                  { key: 'b', label: 'b', text: 'Überzeugt vor allem durch frische Vergleichsdaten aus asiatischen Megastädten.' },
                  { key: 'c', label: 'c', text: 'Analysiert Missstände treffend, schlägt aber zu kostspielige Lösungen vor.' },
                  { key: 'd', label: 'd', text: 'Stark belegt, verharmlost jedoch den geschäftlichen Missbrauch der Methode.' },
                  { key: 'e', label: 'e', text: 'Verzichtet ärgerlicherweise fast vollständig auf Quellenangaben.' },
                  { key: 'f', label: 'f', text: 'Verknüpft Daten klar mit Alltagshandeln und ist politisch hochrelevant.' },
                  { key: 'g', label: 'g', text: 'Eindringliche Innenstadtporträts, lässt aber das Umland völlig außer Acht.' },
                  { key: 'h', label: 'h', text: 'Wichtige Idee, aber sprachlich überladen und unnötig langatmig.' },
                ],
                answer: 'h',
                trapTag: {
                  de: 'Konzessions-Falle (relevante Grundthese)',
                  en: 'Concession trap (“Grundthese ist relevant” → “Leider …”)',
                  ne: 'सुरुवाती स्वीकृतिपछिको आलोचना जाल',
                },
                evidence: 'Leider vergräbt der Autor seine Beobachtungen unter verschachtelten Fremdwörtern und endlos wiederholten Tabellen … Ein strengeres Lektorat hätte den Band mühelos um die Hälfte kürzen … können.',
                explain: {
                  en: 'Katja concedes the core idea matters, then slams the dense jargon and repetitive tables—saying a stricter editor should have cut the book in half (h).',
                  ne: 'Katja ले मुख्य विचार राम्रो माने पनि जटिल शब्द र दोहोरिने तालिकाले किताब पट्यारलाग्दो भएको र सम्पादकले आधा घटाउनुपर्थ्यो भन्छिन् (h)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Experteninterview (2× · 1 Clip · 9 Aufgaben: 7–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Experteninterview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Interview mit dem Klimakommunikationsforscher Prof. Dr. Tobias Kroner. Sie hören das Gespräch ZWEIMAL. Entscheiden Sie bei jeder Aussage (7–15), ob sie stimmt (a), nicht stimmt (b) oder ob dazu im Text nichts gesagt wird (c). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Prof. Dr. Tobias Kroner forscht in Potsdam dazu, wie Menschen auf Klimainformationen reagieren.',
          options: [
            { key: 'a', label: 'a', text: 'stimmt' },
            { key: 'b', label: 'b', text: 'stimmt nicht' },
            { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Experteninterview · Prof. Dr. Tobias Kroner über wirksame Klimakommunikation',
            turns: [
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Guten Abend, Herr Professor Kroner, schön, dass Sie aus Potsdam in unser Studio gekommen sind. Seit über dreißig Jahren veröffentlichen Klimaforscher präzise Daten zur Erderwärmung – dennoch hinkt das politische und private Handeln hinterher. Reichen die Fakten in der Öffentlichkeit schlicht noch nicht aus?',
                marks: [
                  ['Reichen die Fakten in der Öffentlichkeit schlicht noch nicht aus?', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Genau diese Annahme nennen wir in der Umweltpsychologie das Informationsdefizit-Modell – und es gilt heute als empirisch widerlegt. Die breite Mehrheit der Bevölkerung weiß längst um den menschengemachten Klimawandel. Noch mehr Kurven und Temperaturtabellen allein lösen selten Verhaltensänderungen aus, wenn soziale Normen und praktische Alternativen fehlen.',
                marks: [
                  ['es gilt heute als empirisch widerlegt', 'answer'],
                  ['Noch mehr Kurven und Temperaturtabellen allein lösen selten Verhaltensänderungen aus', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Viele Medien setzen deshalb auf drastische Schlagzeilen und Katastrophenbilder, um endlich aufzurütteln. Funktioniert zumindest die Angst als Antrieb?',
                marks: [
                  ['drastische Schlagzeilen und Katastrophenbilder', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Kurzfristig erzeugen apokalyptische Schlagzeilen zwar Klicks und Aufmerksamkeit, mittelfristig schlägt die Strategie aber oft ins Gegenteil um. Wenn Bedrohungsszenarien ohne konkrete Handlungsperspektive serviert werden, reagieren viele Menschen mit Ohnmacht, Verdrängung oder zynischem Rückzug. In den sozialen Netzwerken verstärken Algorithmen zudem genau solche zugespitzten Beiträge.',
                marks: [
                  ['schlägt die Strategie aber oft ins Gegenteil um', 'clue'],
                  ['reagieren viele Menschen mit Ohnmacht, Verdrängung oder zynischem Rückzug', 'answer'],
                  ['In den sozialen Netzwerken verstärken Algorithmen', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Welche Art von Botschaften erreicht denn Menschen, die beim Stichwort globale Erwärmung eher abschalten?',
                marks: [
                  ['Welche Art von Botschaften erreicht denn Menschen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Entscheidend ist es, die abstrakte globale Ebene mit der unmittelbaren Lebenswelt zu verknüpfen. Ein abstraktes Zwei-Grad-Ziel für das Jahr zweitausendachtzig fühlt sich weit weg an. Sprechen Kommunen hingegen über begrünte Innenstädte gegen Sommerhitze, Hochwasserschutz am eigenen Fluss oder stabile Heizkosten durch Fernwärme, steigt die Gesprächsbereitschaft drastisch.',
                marks: [
                  ['Ein abstraktes Zwei-Grad-Ziel für das Jahr zweitausendachtzig fühlt sich weit weg an', 'clue'],
                  ['begrünte Innenstädte gegen Sommerhitze, Hochwasserschutz am eigenen Fluss oder stabile Heizkosten', 'answer'],
                  ['steigt die Gesprächsbereitschaft drastisch', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Ein heikler Punkt in der Wissenschaftskommunikation sind statistische Schwankungsbreiten. Manche Berater raten Forschenden, Unsicherheiten lieber wegzulassen, damit die Botschaft eindeutiger klingt. Teilen Sie diesen Rat?',
                marks: [
                  ['Unsicherheiten lieber wegzulassen, damit die Botschaft eindeutiger klingt', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Ganz im Gegenteil, das wäre ein schwerer Fehler! Unsere Experimente belegen, dass Menschen eine offene Angabe von Bandbreiten – also etwa „zwischen zwei und vier Grad“ – keineswegs als Schwäche werten. Im Gegenteil: Transparenz über das, was wir sicher wissen und wo Modelle noch Streuung zeigen, stärkt die Glaubwürdigkeit nachhaltig, während überzogene Gewissheit bei späteren Korrekturen Vertrauen zerstört.',
                marks: [
                  ['Ganz im Gegenteil, das wäre ein schwerer Fehler!', 'clue'],
                  ['Transparenz über das, was wir sicher wissen und wo Modelle noch Streuung zeigen, stärkt die Glaubwürdigkeit nachhaltig', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Spielt neben dem Inhalt auch die Frage eine Rolle, wer die Botschaft überbringt? Oft treten ja immer dieselben Professorinnen und Professoren in Talkshows auf.',
                marks: [
                  ['wer die Botschaft überbringt', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Der Absender ist sogar einer der stärksten Hebel überhaupt. Skeptische Gruppen lassen sich selten von fernen Großstadt-Experten überzeugen, hören aber sehr aufmerksam zu, wenn lokale Vertrauenspersonen sprechen: Hausärztinnen über Hitzebelastung, Feuerwehrleute über Waldbrandgefahr oder Handwerksmeister über Wärmepumpen. Solche Brückenbauer knüpfen an geteilte Alltagswerte an.',
                marks: [
                  ['wenn lokale Vertrauenspersonen sprechen: Hausärztinnen über Hitzebelastung, Feuerwehrleute über Waldbrandgefahr oder Handwerksmeister', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Manche Klimawissenschaftler gehen inzwischen noch einen Schritt weiter und engagieren sich offen im Wahlkampf oder treten Parteien bei, um schneller politische Mehrheiten zu gewinnen. Halten Sie das für geboten?',
                marks: [
                  ['engagieren sich offen im Wahlkampf oder treten Parteien bei', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Als Privatpersonen steht Forschenden selbstverständlich jedes Grundrecht zu. Für meine Rolle als Wissenschaftler halte ich eine klare Trennung zwischen fachlicher Politikberatung und parteipolitischer Kampagne jedoch für unverzichtbar. Wer beide Rollen vermischt, riskiert, dass wissenschaftliche Befunde von Andersdenkenden pauschal als Parteipropaganda abgetan werden.',
                marks: [
                  ['halte ich eine klare Trennung zwischen fachlicher Politikberatung und parteipolitischer Kampagne jedoch für unverzichtbar', 'answer'],
                  ['pauschal als Parteipropaganda abgetan werden', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Hannah)',
                gender: 'female',
                de: 'Zum Schluss ein Blick nach vorn: Lernen junge Forschende denn inzwischen besser, verständlich und dialogorientiert mit der Gesellschaft zu sprechen?',
                marks: [
                  ['dialogorientiert mit der Gesellschaft zu sprechen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Kroner',
                gender: 'male',
                de: 'Da tut sich erfreulich viel. In vielen Fachbereichen bieten wir bereits freiwillige Workshops an, in denen Nachwuchskräfte Zuhören und klare Sprache trainieren. Entscheidend bleibt aber, dass Hochschulen dieses Engagement auch bei Berufungen anerkennen – sonst bleibt gute Kommunikation eine unbezahlte Zusatzlast am Wochenende.',
                marks: [
                  ['bieten wir bereits freiwillige Workshops an', 'clue'],
                  ['dass Hochschulen dieses Engagement auch bei Berufungen anerkennen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'mc3',
                prompt: 'Laut Prof. Kroner handeln Menschen vor allem deshalb zu wenig fürs Klima, weil ihnen grundlegende wissenschaftliche Fakten fehlen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Widerlegtes-Modell-Falle',
                  en: 'Refuted-theory trap',
                  ne: 'खण्डन गरिएको सिद्धान्तको जाल',
                },
                evidence: 'Genau diese Annahme nennen wir in der Umweltpsychologie das Informationsdefizit-Modell – und es gilt heute als empirisch widerlegt.',
                explain: {
                  en: 'Kroner directly rejects this idea: the “information-deficit model” has been disproved, and most people already know about climate change.',
                  ne: 'Kroner ले यो धारणा सीधै काट्छन् — सूचनाको कमीले काम नभएको भन्ने मोडेल गलत प्रमाणित भइसकेको छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Katastrophenmeldungen ohne konkrete Lösungswege führen häufig eher zu Hilflosigkeit und Wegschauen als zu aktivem Handeln.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Synonym-Kette (Ohnmacht = Hilflosigkeit)',
                  en: 'Paraphrase chain (“Ohnmacht, Verdrängung”)',
                  ne: 'समानार्थी शृङ्खला (“Ohnmacht” = असहायपन)',
                },
                evidence: 'Wenn Bedrohungsszenarien ohne konkrete Handlungsperspektive serviert werden, reagieren viele Menschen mit Ohnmacht, Verdrängung oder zynischem Rückzug.',
                explain: {
                  en: 'He says doom scenarios without practical options backfire, triggering powerlessness (“Ohnmacht”), denial (“Verdrängung”), or cynical withdrawal.',
                  ne: 'उनी भन्छन् ठोस उपायबिना डरलाग्दो खबर मात्र दिँदा मान्छेमा असहायपन र बेवास्ता गर्ने बानी बढ्छ।',
                },
              },
              {
                num: 9,
                format: 'mc3',
                prompt: 'Prof. Kroner ist der Ansicht, dass gedruckte Tageszeitungen sachlicher über das Klima berichten als das Fernsehen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-erwähnt-Vergleich (Zeitung vs. TV)',
                  en: 'Unmentioned media comparison (c)',
                  ne: 'नबोलिएको तुलना जाल (c)',
                },
                evidence: 'In den sozialen Netzwerken verstärken Algorithmen zudem genau solche zugespitzten Beiträge.',
                explain: {
                  en: 'Kroner mentions dramatic headlines and social-media algorithms, but never compares printed newspapers against television news at all → “dazu wird nichts gesagt” (c).',
                  ne: 'उनले हेडलाइन र सोसल मिडिया अल्गोरिदमको कुरा गरे तर छापा पत्रिका र टिभीबीच तुलना कतै गरेका छैनन् (c)।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Bürgerinnen und Bürger zeigen sich offener für Klimathemen, wenn greifbare Folgen und Nutzen im eigenen Umfeld angesprochen werden.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Abstrakt-vs.-Lokal-Kontrast',
                  en: 'Abstract-vs.-local contrast',
                  ne: 'अमूर्त बनाम स्थानीय प्रभावको तुलना',
                },
                evidence: 'Sprechen Kommunen hingegen über begrünte Innenstädte gegen Sommerhitze, Hochwasserschutz am eigenen Fluss oder stabile Heizkosten durch Fernwärme, steigt die Gesprächsbereitschaft drastisch.',
                explain: {
                  en: 'Abstract global targets for 2080 feel distant, whereas local green cooling, flood protection, and steady heating bills raise willingness to engage sharply (a).',
                  ne: 'सन् २०८० को विश्व लक्ष्य टाढा लाग्छ, तर आफ्नै सहरको गर्मी, बाढी सुरक्षा र तताउने खर्चको कुरा गर्दा मान्छे कुरा सुन्न धेरै तयार हुन्छन् (a)।',
                },
              },
              {
                num: 11,
                format: 'mc3',
                prompt: 'Um in der Öffentlichkeit glaubwürdiger zu wirken, sollten Klimaforscher statistische Unsicherheiten in ihren Modellen möglichst verschweigen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Interviewer-Köder-Falle',
                  en: 'Interviewer-bait trap (expert rejects it)',
                  ne: 'प्रश्नकर्ताको सुझाव विज्ञले काट्ने जाल',
                },
                evidence: 'Ganz im Gegenteil, das wäre ein schwerer Fehler! … Transparenz über das, was wir sicher wissen und wo Modelle noch Streuung zeigen, stärkt die Glaubwürdigkeit nachhaltig',
                explain: {
                  en: 'The host mentions advisors who suggest hiding uncertainty, and Kroner rejects it flatly (“Ganz im Gegenteil”): open ranges build lasting trust (b).',
                  ne: 'होस्टले अनिश्चितता लुकाउने सल्लाहको कुरा उठाउँछिन्, तर Kroner ले त्यो ठूलो गल्ती हुने र पारदर्शिताले नै विश्वास बढाउने बताउँछन् (b)।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Deutsche Forschungsinstitute geben laut Kroner bislang zu wenig Geld für ihre eigenen Presseabteilungen aus.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Plausibles-Weltwissen-Falle',
                  en: 'Plausible-outside-fact trap (c)',
                  ne: 'बाहिरी ज्ञान मिसाउने जाल (c)',
                },
                evidence: 'Entscheidend bleibt aber, dass Hochschulen dieses Engagement auch bei Berufungen anerkennen – sonst bleibt gute Kommunikation eine unbezahlte Zusatzlast am Wochenende.',
                explain: {
                  en: 'Kroner says universities should reward communication in hiring decisions, yet he never says a word about funding levels for institutional press offices (c).',
                  ne: 'उनले नियुक्तिका बेला संचार कार्यको मूल्याङ्कन हुनुपर्छ भने तर प्रेस विभागको बजेटबारे कतै केही बोलेका छैनन् (c)।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Glaubwürdige Stimmen aus dem lokalen Alltag wie Ärztinnen oder Handwerker erreichen skeptische Zielgruppen oft besser als auswärtige Fachleute.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Beispiel-zu-Kategorie-Brücke',
                  en: 'Example-to-category match',
                  ne: 'उदाहरणबाट मुख्य समूह मिलाउने तरिका',
                },
                evidence: 'Skeptische Gruppen lassen sich selten von fernen Großstadt-Experten überzeugen, hören aber sehr aufmerksam zu, wenn lokale Vertrauenspersonen sprechen: Hausärztinnen … Feuerwehrleute … oder Handwerksmeister',
                explain: {
                  en: 'Kroner explicitly says skeptical groups rarely listen to distant big-city experts, but pay close attention to local trusted voices like family doctors, firefighters, and master tradespeople (a).',
                  ne: 'टाढाका विज्ञभन्दा आफ्नै ठाउँका डाक्टर, दमकलकर्मी वा मिस्त्रीको कुरा शंका गर्ने समूहले ध्यान दिएर सुन्छन् भनेर उनले प्रस्ट भनेका छन् (a)।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Prof. Kroner empfiehlt Klimaforscherinnen und Klimaforschern, sich aktiv in politischen Parteien für Klimaschutzgesetze einzusetzen.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Privat-vs.-Berufsrolle-Falle',
                  en: 'Private-right vs. professional-role trap',
                  ne: 'व्यक्तिगत अधिकार र पेशागत भूमिकाको फरक',
                },
                evidence: 'Für meine Rolle als Wissenschaftler halte ich eine klare Trennung zwischen fachlicher Politikberatung und parteipolitischer Kampagne jedoch für unverzichtbar.',
                explain: {
                  en: 'While conceding their private civic rights, Kroner advises keeping scientific advising strictly separate from party campaigning so findings are not dismissed as partisan propaganda (b).',
                  ne: 'निजी अधिकार भए पनि वैज्ञानिक भूमिकामा दलगत प्रचार र नीतिगत सल्लाह अलग राख्नुपर्छ भन्दै उनले पार्टीमा लाग्न सिफारिस गर्दैनन् (b)।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'An Prof. Kroners Institut wird ab dem kommenden Wintersemester ein verpflichtender Kommunikationskurs für alle Promovierenden eingeführt.',
                options: [
                  { key: 'a', label: 'a', text: 'stimmt' },
                  { key: 'b', label: 'b', text: 'stimmt nicht' },
                  { key: 'c', label: 'c', text: 'dazu wird nichts gesagt' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erweiterungs-Falle (freiwillige Workshops → Pflichtkurs)',
                  en: 'Unstated-future-plan trap (c)',
                  ne: 'नभनिएको भावी नियमको जाल (c)',
                },
                evidence: 'In vielen Fachbereichen bieten wir bereits freiwillige Workshops an, in denen Nachwuchskräfte Zuhören und klare Sprache trainieren.',
                explain: {
                  en: 'He mentions existing voluntary workshops across departments, but says nothing at all about introducing a mandatory course for doctoral candidates next winter semester (c).',
                  ne: 'उनले अहिले ऐच्छिक वर्कशप चलिरहेको बताए तर आउँदो हिउँदे सत्रदेखि अनिवार्य कोर्स सुरु गर्नेबारे केही बोलेका छैनन् (c)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Radiodiskussion (4 Abschnitte · 1× · 4 × 2 = 8 Items: 16–23)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Radiodiskussion (4 Abschnitte)',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Radiodiskussion in vier Abschnitten zum Thema „Wem gehört die Stadt? Nachverdichtung, Mieten und soziale Mischung“. Sie hören jeden Abschnitt EINMAL. Zu jedem Abschnitt lösen Sie zwei Aufgaben (16–23). Wählen Sie a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worüber diskutieren Dr. Sabine Köhler und Jan-Philipp Braun in der Sendung?',
          options: [
            { key: 'a', label: 'a', text: 'Über den Rückbau leer stehender Dörfer.' },
            { key: 'b', label: 'b', text: 'Über bezahlbaren Wohnraum und Stadtverdichtung.' },
            { key: 'c', label: 'c', text: 'Über neue Förderkredite für Einfamilienhäuser.' },
          ],
          answer: 'b',
        },
        clips: [
          // Abschnitt 1 (Items 16–17)
          {
            label: 'Abschnitt 1',
            turns: [
              {
                speaker: 'Moderator (Martin)',
                gender: 'male',
                de: 'Wohnraum in deutschen Ballungsräumen bleibt knapp, gleichzeitig regt sich in vielen Vierteln Widerstand, sobald auf Hinterhöfen oder grünen Brachen neu gebaut werden soll. Herr Braun, blockieren Anwohner da aus reinem Egoismus den dringend nötigen Wohnungsbau?',
                marks: [
                  ['aus reinem Egoismus', 'trap'],
                ],
              },
              {
                speaker: 'Jan-Philipp Braun',
                gender: 'male',
                de: 'Das Wort Egoismus greift mir deutlich zu kurz. Natürlich gibt es vereinzelt das bekannte Sankt-Florians-Prinzip – Wohnungen ja, aber bitte im Nachbarbezirk. Doch in meinen Planungsgesprächen erlebe ich meist sehr nachvollziehbare Sorgen: Die Menschen fragen sich schlicht, wo ihre Kinder spielen sollen oder ob die überlastete Straßenbahn noch tausend zusätzliche Fahrgäste verkraftet.',
                marks: [
                  ['Das Wort Egoismus greift mir deutlich zu kurz', 'clue'],
                  ['wo ihre Kinder spielen sollen oder ob die überlastete Straßenbahn noch tausend zusätzliche Fahrgäste verkraftet', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Und ein zweiter Grund für die Skepsis wird in Bauämtern gern verdrängt: Nachverdichtung senkt die Mieten eben nicht automatisch, wenn fast ausschließlich hochpreisige Eigentumswohnungen für Kapitalanleger entstehen. Wer erlebt, dass nebenan ein luxuriöser Neubau den Mietspiegel nach oben treibt, verliert das Vertrauen in das Versprechen, mehr Bauen helfe schon allen.',
                marks: [
                  ['Nachverdichtung senkt die Mieten eben nicht automatisch', 'clue'],
                  ['wenn fast ausschließlich hochpreisige Eigentumswohnungen für Kapitalanleger entstehen', 'answer'],
                  ['den Mietspiegel nach oben treibt', 'answer'],
                ],
              },
              {
                speaker: 'Jan-Philipp Braun',
                gender: 'male',
                de: 'Da bin ich ganz bei Ihnen, Frau Köhler. Wo Städte Grundstücke nach Höchstgebot verkaufen, produzieren sie zwangsläufig Luxussegment statt Entlastung.',
                marks: [
                  ['Wo Städte Grundstücke nach Höchstgebot verkaufen, produzieren sie zwangsläufig Luxussegment', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'mc3',
                prompt: 'Wie erklärt Jan-Philipp Braun den Widerstand vieler Anwohner gegen neue Bauprojekte?',
                options: [
                  { key: 'a', label: 'a', text: 'Er führt ihn fast ausschließlich auf mangelnde Solidarität mit Zuziehenden zurück.' },
                  { key: 'b', label: 'b', text: 'Er sieht darin vor allem Angst vor sinkenden Immobilienwerten im Viertel.' },
                  { key: 'c', label: 'c', text: 'Er hält Bedenken wegen fehlender Freiflächen und überlasteter Infrastruktur für zentral.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Moderator-Wort-Falle (Egoismus)',
                  en: 'Host-framing rejection (“greift zu kurz”)',
                  ne: 'होस्टको शब्द अस्वीकार गर्ने जाल',
                },
                evidence: 'Die Menschen fragen sich schlicht, wo ihre Kinder spielen sollen oder ob die überlastete Straßenbahn noch tausend zusätzliche Fahrgäste verkraftet.',
                explain: {
                  en: 'Braun says calling it “selfishness” misses the mark: most residents raise reasonable worries about play spaces for children and overcrowded transit (c).',
                  ne: 'Braun भन्छन् स्वार्थ मात्र भन्नु गलत हो; धेरै बासिन्दाको असली चिन्ता बच्चा खेल्ने ठाउँ र भीडभाड हुने ट्राम जस्ता पूर्वाधारबारे हुन्छ (c)।',
                },
              },
              {
                num: 17,
                format: 'mc3',
                prompt: 'Was kritisiert Dr. Sabine Köhler an vielen aktuellen Nachverdichtungsprojekten?',
                options: [
                  { key: 'a', label: 'a', text: 'Teure Anlageobjekte verteuern oft das gesamte Viertel, statt den Mietmarkt zu entspannen.' },
                  { key: 'b', label: 'b', text: 'Sie werden architektonisch zu schlicht geplant und schrecken junge Familien ab.' },
                  { key: 'c', label: 'c', text: 'Städtische Bauämter verzögern Genehmigungen absichtlich über mehrere Jahre.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Marktmechanismus-Widerlegung',
                  en: 'Refuted supply assumption',
                  ne: 'बजार मान्यताको खण्डन',
                },
                evidence: 'Nachverdichtung senkt die Mieten eben nicht automatisch, wenn fast ausschließlich hochpreisige Eigentumswohnungen für Kapitalanleger entstehen. Wer erlebt, dass nebenan ein luxuriöser Neubau den Mietspiegel nach oben treibt',
                explain: {
                  en: 'Köhler argues that building luxury investor condos drives up the local rent index instead of lowering rents for ordinary residents (a).',
                  ne: 'Köhler का अनुसार लगानीकर्ताका लागि महँगा फ्ल्याट मात्र बनाउँदा भाडा घट्नुको सट्टा पूरै टोलको भाडा दर झन् माथि जान्छ (a)।',
                },
              },
            ],
          },

          // Abschnitt 2 (Items 18–19)
          {
            label: 'Abschnitt 2',
            turns: [
              {
                speaker: 'Moderator (Martin)',
                gender: 'male',
                de: 'Welche Alternativen haben Kommunen denn überhaupt, wenn städtische Kassen leer sind? Herr Braun, Sie beraten seit Jahren Wohnungsbaugenossenschaften. Sind die das Allheilmittel?',
                marks: [
                  ['Sind die das Allheilmittel?', 'trap'],
                ],
              },
              {
                speaker: 'Jan-Philipp Braun',
                gender: 'male',
                de: 'Ein Allheilmittel sicher nicht, denn auch Genossenschaften leiden unter gestiegenen Baukosten und hohen Zinsen. Ihr großer Vorteil liegt aber in der dauerhaften Preisbindung: Weil keine Rendite an Börsenaktionäre abgeführt werden muss, bleiben die Mieten über Jahrzehnte stabil. Voraussetzung ist allerdings, dass Städte ihnen Flächen im Erbbaurecht zu fairen Konditionen statt zum Spekulationspreis überlassen.',
                marks: [
                  ['Ein Allheilmittel sicher nicht', 'clue'],
                  ['Weil keine Rendite an Börsenaktionäre abgeführt werden muss, bleiben die Mieten über Jahrzehnte stabil', 'answer'],
                  ['dass Städte ihnen Flächen im Erbbaurecht zu fairen Konditionen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Dem stimme ich zu, möchte aber noch auf ein kaum beachtetes Paradox hinweisen: die sogenannte grüne Gentrifizierung. Wenn Kommunen ein benachteiligtes Quartier mit neuen Parks, Bäumen und energetisch sanierten Fassaden aufwerten – was klimatisch absolut notwendig ist –, steigen prompt die Bodenpreise und verdrängen genau jene Haushalte mit geringem Einkommen, die unter der Sommerhitze zuvor am meisten litten.',
                marks: [
                  ['die sogenannte grüne Gentrifizierung', 'clue'],
                  ['steigen prompt die Bodenpreise und verdrängen genau jene Haushalte mit geringem Einkommen, die unter der Sommerhitze zuvor am meisten litten', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Martin)',
                gender: 'male',
                de: 'Klimaschutz im Quartier braucht also gleichzeitig sozialen Mieterschutz?',
                marks: [
                  ['Klimaschutz im Quartier braucht also gleichzeitig sozialen Mieterschutz?', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Unbedingt. Ökologische Aufwertung ohne soziale Absicherung verlagert soziale Ungleichheit bloß an den Stadtrand.',
                marks: [
                  ['Ökologische Aufwertung ohne soziale Absicherung verlagert soziale Ungleichheit bloß an den Stadtrand', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 18,
                format: 'mc3',
                prompt: 'Was hebt Jan-Philipp Braun als Stärke von Wohnungsbaugenossenschaften hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bleiben von steigenden Zinsen und Materialpreisen weitgehend unberührt.' },
                  { key: 'b', label: 'b', text: 'Sie halten Mieten langfristig bezahlbar, sofern Kommunen günstige Grundstücke bereitstellen.' },
                  { key: 'c', label: 'c', text: 'Sie können ohne städtische Hilfe rasch alle fehlenden Wohnungen errichten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Bedingungs-Falle (Voraussetzung ist allerdings)',
                  en: 'Condition-qualifier trap (“Voraussetzung ist allerdings”)',
                  ne: 'सर्त छुट्याउने जाल (“Voraussetzung ist allerdings”)',
                },
                evidence: 'Weil keine Rendite an Börsenaktionäre abgeführt werden muss, bleiben die Mieten über Jahrzehnte stabil. Voraussetzung ist allerdings, dass Städte ihnen Flächen im Erbbaurecht zu fairen Konditionen … überlassen.',
                explain: {
                  en: 'Braun admits cooperatives also feel high rates and building costs (ruling out a and c), but keep rents steady for decades if cities grant land on fair lease terms (b).',
                  ne: 'सहकारीलाई पनि ब्याज र निर्माण खर्चले छुन्छ (a/c गलत), तर सहरले उचित दरमा जग्गा दिए दशौँ वर्षसम्म भाडा स्थिर रहन्छ (b)।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Welches Problem beschreibt Dr. Köhler mit dem Begriff „grüne Gentrifizierung“?',
                options: [
                  { key: 'a', label: 'a', text: 'Neue Stadtparks werden von einkommensschwachen Familien kaum genutzt.' },
                  { key: 'b', label: 'b', text: 'Energetische Sanierungen bringen im Sommer messbar weniger Kühlung als erhofft.' },
                  { key: 'c', label: 'c', text: 'Ökologische Verbesserungen erhöhen Mieten und vertreiben gerade ärmere Altbewohner.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fachbegriff-Definition im Kontext',
                  en: 'In-context definition match',
                  ne: 'सन्दर्भभित्रको परिभाषा मिलान',
                },
                evidence: 'steigen prompt die Bodenpreise und verdrängen genau jene Haushalte mit geringem Einkommen, die unter der Sommerhitze zuvor am meisten litten.',
                explain: {
                  en: 'Adding parks and green retrofits pushes up land values and prices out the very lower-income households who suffered most from heat before (c).',
                  ne: 'पार्क र हरियाली थप्दा जग्गाको भाउ बढ्छ र पहिला गर्मीले सबैभन्दा सताएका कम आय भएका परिवार नै त्यहाँबाट विस्थापित हुन्छन् (c)।',
                },
              },
            ],
          },

          // Abschnitt 3 (Items 20–21)
          {
            label: 'Abschnitt 3',
            turns: [
              {
                speaker: 'Moderator (Martin)',
                gender: 'male',
                de: 'Ein weiteres Streitthema in europäischen Großstädten sind verkehrsberuhigte Wohnblöcke nach dem Vorbild Barcelonas, sogenannte Superblocks. Frau Köhler, vertreibt man damit nicht Gewerbe und ältere Menschen, die auf das Auto angewiesen sind?',
                marks: [
                  ['vertreibt man damit nicht Gewerbe und ältere Menschen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Diese Befürchtung taucht in jeder Debatte auf, doch die empirischen Auswertungen aus Barcelona und Wien zeichnen ein differenzierteres Bild. Der Durchgangsverkehr wird umgeleitet, während Lieferwagen, Pflegedienste und Menschen mit Mobilitätseinschränkung weiterhin zufahren dürfen. Zudem profitieren kleinere Läden erstaunlich oft, weil Fußgänger im ruhigen Straßenraum häufiger verweilen und einkaufen.',
                marks: [
                  ['Lieferwagen, Pflegedienste und Menschen mit Mobilitätseinschränkung weiterhin zufahren dürfen', 'answer'],
                  ['profitieren kleinere Läden erstaunlich oft, weil Fußgänger im ruhigen Straßenraum häufiger verweilen und einkaufen', 'answer'],
                ],
              },
              {
                speaker: 'Jan-Philipp Braun',
                gender: 'male',
                de: 'Entscheidend für die gesellschaftliche Akzeptanz ist allerdings die Reihenfolge bei der Umsetzung. Wenn eine Stadt zuerst Parkplätze streicht und erst drei Jahre später die Taktung der Busse verbessert, provoziert sie völlig zu Recht massiven Frust – besonders bei Schichtarbeitenden aus den Außenbezirken. Wer Menschen zum Umstieg bewegen will, muss das verlässliche Alternativangebot vorab ausbauen und Probeläufe transparent auswerten.',
                marks: [
                  ['Entscheidend für die gesellschaftliche Akzeptanz ist allerdings die Reihenfolge', 'clue'],
                  ['muss das verlässliche Alternativangebot vorab ausbauen und Probeläufe transparent auswerten', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Ganz richtig – eine Mobilitätswende, die nur im wohlhabenden Zentrum funktioniert, spaltet die Stadtgesellschaft.',
                marks: [
                  ['die nur im wohlhabenden Zentrum funktioniert, spaltet die Stadtgesellschaft', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 20,
                format: 'mc3',
                prompt: 'Was zeigen die Erfahrungen aus Barcelona und Wien laut Dr. Köhler über Superblocks?',
                options: [
                  { key: 'a', label: 'a', text: 'Notwendige Zufahrten bleiben erhalten und lokale Geschäfte gewinnen oft Laufkundschaft.' },
                  { key: 'b', label: 'b', text: 'Sämtliche Kraftfahrzeuge einschließlich Lieferdiensten werden vollständig ausgeschlossen.' },
                  { key: 'c', label: 'c', text: 'Die Umsätze kleiner Läden brechen im ersten Jahr drastisch ein.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Absolutheits-Falle (sämtliche)',
                  en: 'All-or-nothing distractor (“sämtliche”)',
                  ne: '“सबै बन्द” भन्ने अतिरञ्जित विकल्पको जाल',
                },
                evidence: 'während Lieferwagen, Pflegedienste und Menschen mit Mobilitätseinschränkung weiterhin zufahren dürfen. Zudem profitieren kleinere Läden erstaunlich oft, weil Fußgänger im ruhigen Straßenraum häufiger verweilen',
                explain: {
                  en: 'Delivery vans, care services, and people with mobility limits keep access (ruling out b), and small shops often gain business as pedestrians linger longer (a).',
                  ne: 'डेलिभरी भ्यान, केयर सेवा र हिँडडुलमा समस्या भएकालाई प्रवेश कायमै रहन्छ, अनि शान्त बाटोमा पैदलयात्री रोकिँदा साना पसललाई फाइदा हुन्छ (a)।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wovon hängt laut Jan-Philipp Braun die Akzeptanz verkehrsberuhigter Viertel maßgeblich ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Parkplätze möglichst rasch und ohne vorherige Testphase abgeschafft werden.' },
                  { key: 'b', label: 'b', text: 'Dass verlässliche öffentliche Verbindungen vorab ausgebaut und Versuche offen geprüft werden.' },
                  { key: 'c', label: 'c', text: 'Dass Schichtarbeitende finanzielle Entschädigungen für eigene Fahrzeuge erhalten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Reihenfolge-Falle (vorab vs. später)',
                  en: 'Sequence-order check (“vorab”)',
                  ne: 'कामको क्रम छुट्ट्याउने जाल (“vorab”)',
                },
                evidence: 'Wer Menschen zum Umstieg bewegen will, muss das verlässliche Alternativangebot vorab ausbauen und Probeläufe transparent auswerten.',
                explain: {
                  en: 'Braun stresses timing: removing parking before improving bus frequencies breeds justified anger; cities must expand reliable transit FIRST and review trials openly (b).',
                  ne: 'पार्किङ हटाउनुअघि नै भरपर्दो बस सेवा विस्तार गर्ने र परीक्षणको नतिजा खुलस्त मूल्याङ्कन गर्ने क्रम सबैभन्दा मुख्य हो भन्छन् Braun (b)।',
                },
              },
            ],
          },

          // Abschnitt 4 (Items 22–23)
          {
            label: 'Abschnitt 4',
            turns: [
              {
                speaker: 'Moderator (Martin)',
                gender: 'male',
                de: 'Zum Abschluss: Wie gelingt es Städten, Bürgerinnen und Bürger frühzeitig einzubinden? Viele Verwaltungen setzen heute vor allem auf Online-Portale, über die man Baupläne kommentieren kann.',
                marks: [
                  ['vor allem auf Online-Portale', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Digitale Plattformen sind bequem, täuschen aber häufig über eine Schieflage hinweg: Wer dort am lautesten kommentiert, ist überproportional oft akademisch gebildet, zeitlich flexibel und selbst Wohneigentümer. Alleinerziehende im Schichtdienst oder ältere Mieter erreichen wir hingegen nur über aufsuchende Formate direkt im Viertel – etwa auf dem Wochenmarkt oder über mehrsprachige Stadtteilrunden.',
                marks: [
                  ['täuschen aber häufig über eine Schieflage hinweg', 'clue'],
                  ['überproportional oft akademisch gebildet, zeitlich flexibel und selbst Wohneigentümer', 'answer'],
                  ['nur über aufsuchende Formate direkt im Viertel', 'answer'],
                ],
              },
              {
                speaker: 'Jan-Philipp Braun',
                gender: 'male',
                de: 'Diesen Befund kann ich aus der Praxis nur unterstreichen. Und ebenso wichtig ist Ehrlichkeit über die Grenzen der Mitsprache: Bürgerbeteiligung scheitert vor allem dann, wenn Menschen Monate investieren und am Ende merken, dass die zentralen Entscheidungen längst hinter verschlossenen Türen gefallen waren.',
                marks: [
                  ['Diesen Befund kann ich aus der Praxis nur unterstreichen', 'clue'],
                  ['Ehrlichkeit über die Grenzen der Mitsprache', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Sabine Köhler',
                gender: 'female',
                de: 'Genau das ist unser gemeinsamer Nenner: Vorher klar benennen, was tatsächlich noch verhandelbar ist – und dann die Ergebnisse verbindlich in den Stadtrat einbringen.',
                marks: [
                  ['Genau das ist unser gemeinsamer Nenner', 'clue'],
                  ['Vorher klar benennen, was tatsächlich noch verhandelbar ist – und dann die Ergebnisse verbindlich in den Stadtrat einbringen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 22,
                format: 'mc3',
                prompt: 'Welches Problem sieht Dr. Köhler bei rein digitalen Bürgerportalen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verursachen für kleine Gemeinden unverhältnismäßig hohe Wartungskosten.' },
                  { key: 'b', label: 'b', text: 'Sie bilden vor allem privilegierte Gruppen ab und lassen benachteiligte Bewohner außen vor.' },
                  { key: 'c', label: 'c', text: 'Sie liefern wegen anonymer Kommentare kaum fachlich brauchbare Hinweise.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Repräsentations-Schieflage',
                  en: 'Representation-bias match (“Schieflage”)',
                  ne: 'प्रतिनिधित्व असन्तुलन पहिचान (“Schieflage”)',
                },
                evidence: 'Wer dort am lautesten kommentiert, ist überproportional oft akademisch gebildet, zeitlich flexibel und selbst Wohneigentümer. Alleinerziehende im Schichtdienst oder ältere Mieter erreichen wir hingegen nur über aufsuchende Formate',
                explain: {
                  en: 'Köhler warns that online portals skew toward well-educated, time-flexible homeowners while missing shift-working single parents and older tenants (b).',
                  ne: 'अनलाइन पोर्टलमा समय भएका र आफ्नै घर भएका शिक्षित वर्ग मात्र हावी हुने र शिफ्टमा काम गर्ने वा वृद्ध भाडावाल छुट्ने समस्या Köhler ले औँल्याउँछिन् (b)।',
                },
              },
              {
                num: 23,
                format: 'mc3',
                prompt: 'Worüber sind sich Dr. Köhler und Herr Braun am Ende der Diskussion einig?',
                options: [
                  { key: 'a', label: 'a', text: 'Städte müssen offenlegen, worüber wirklich mitentschieden werden darf, und Resultate ernst nehmen.' },
                  { key: 'b', label: 'b', text: 'Bauvorhaben sollten künftig ausschließlich per Online-Abstimmung entschieden werden.' },
                  { key: 'c', label: 'c', text: 'Bürgerbeteiligung verlängert Planungsverfahren unnötig und sollte stark verkürzt werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Konsens-Signal (gemeinsamer Nenner)',
                  en: 'Consensus cue (“unser gemeinsamer Nenner”)',
                  ne: 'सहमति संकेत (“unser gemeinsamer Nenner”)',
                },
                evidence: 'Genau das ist unser gemeinsamer Nenner: Vorher klar benennen, was tatsächlich noch verhandelbar ist – und dann die Ergebnisse verbindlich in den Stadtrat einbringen.',
                explain: {
                  en: 'Both agree that honesty about what is still genuinely open for debate—and feeding outcomes bindingly into the city council—is essential for trust (a).',
                  ne: 'दुवै जना सुरुमै कुन कुरामा फेरबदल गर्न मिल्छ स्पष्ट भन्नुपर्ने र नागरिकको नतिजालाई नगर परिषद्ले गम्भीर रूपमा लागू गर्नुपर्नेमा सहमत हुन्छन् (a)।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Wissenschaftlicher Vortrag (2× · 1 Clip · 7 Items: 24–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Wissenschaftlicher Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen wissenschaftlichen Vortrag von Prof. Dr. Katrin Albrecht über die Replikationskrise und neue Wege zu guter wissenschaftlicher Praxis. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe (24–30) die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worum geht es im Vortrag von Prof. Dr. Katrin Albrecht?',
          options: [
            { key: 'a', label: 'a', text: 'Um die Finanzierung privater Forschungslabore.' },
            { key: 'b', label: 'b', text: 'Um Vertrauensprobleme in der Forschung und Reformen für mehr Transparenz.' },
            { key: 'c', label: 'c', text: 'Um historische Entdeckungen in der Astronomie.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag · Prof. Dr. Katrin Albrecht: „Zwischen Publikationsdruck und Wahrheitssuche“',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Meine Damen und Herren, ich begrüße Sie herzlich zur Ringvorlesung Wissenschaftsethik. Prof. Dr. Katrin Albrecht spricht heute darüber, wie die sogenannte Replikationskrise die empirische Forschung verändert hat und welche Reformen tatsächlich greifen.',
                marks: [
                  ['Replikationskrise', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Vielen Dank für die Einladung. Vor rund fünfzehn Jahren erschütterte ein internationales Großprojekt die Psychologie und kurz darauf auch Teile der Verhaltensökonomie: Als über zweihundert Forschende hundert vielzitierte Experimente penibel wiederholten, ließen sich kaum vierzig Prozent der ursprünglichen Effekte in vergleichbarer Stärke bestätigen.',
                marks: [
                  ['ließen sich kaum vierzig Prozent der ursprünglichen Effekte in vergleichbarer Stärke bestätigen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Wichtig ist dabei eine nüchterne Einordnung: Nur ein winziger Bruchteil dieser fehlgeschlagenen Wiederholungen beruhte auf bewusstem Betrug oder erfundenen Zahlen. Weit häufiger waren fragwürdige Routinen, die damals fast als normal galten – winzige Versuchsgruppen sowie das nachträgliche Ausprobieren zahlreicher statistischer Rechenwege, bis endlich ein scheinbar bedeutsamer Effekt auftauchte.',
                marks: [
                  ['Nur ein winziger Bruchteil dieser fehlgeschlagenen Wiederholungen beruhte auf bewusstem Betrug', 'trap'],
                  ['winzige Versuchsgruppen sowie das nachträgliche Ausprobieren zahlreicher statistischer Rechenwege', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Verschärft wurde dieses Problem durch eine hartnäckige Verzerrung im Verlagswesen, den sogenannten Publikationsbias. Fachzeitschriften drucken mit Vorliebe spektakuläre, positive Befunde. Wenn ein sauberes Experiment hingegen zeigt, dass eine beliebte Theorie keinen messbaren Effekt erzeugt, landet das Manuskript meist in der Schublade – und die Fachwelt überschätzt die tatsächliche Wirkung systematisch.',
                marks: [
                  ['Publikationsbias', 'clue'],
                  ['landet das Manuskript meist in der Schublade – und die Fachwelt überschätzt die tatsächliche Wirkung systematisch', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Dahinter steht kein individuelles Moralversagen, sondern ein fehlerhaftes Anreizsystem. Wer eine Professur oder Fördergelder anstrebt, wird nach wie vor stark an der schieren Anzahl von Artikeln in prestigeträchtigen Blättern gemessen. Unter diesem Zeitdruck lohnt sich eine riskante Schnellstudie für die eigene Karriere oft mehr als eine jahrelange, methodisch wasserdichte Überprüfung.',
                marks: [
                  ['kein individuelles Moralversagen, sondern ein fehlerhaftes Anreizsystem', 'clue'],
                  ['an der schieren Anzahl von Artikeln in prestigeträchtigen Blättern gemessen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Die gute Nachricht lautet jedoch: Die Wissenschaft hat diese Krise nicht vertuscht, sondern als Auslöser einer tiefgreifenden Selbstkorrektur genutzt. Eines der wirksamsten Werkzeuge heißt Präregistrierung. Dabei hinterlegen Forschungsteams ihre Hypothesen, Stichprobengröße und exakten Auswertungsschritte zeitgestempelt in einem öffentlichen Register, noch bevor die erste Testperson den Raum betritt.',
                marks: [
                  ['Präregistrierung', 'clue'],
                  ['hinterlegen Forschungsteams ihre Hypothesen, Stichprobengröße und exakten Auswertungsschritte zeitgestempelt in einem öffentlichen Register, noch bevor die erste Testperson den Raum betritt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Wohlgemerkt verbietet die Präregistrierung keineswegs überraschende Zufallsentdeckungen während der Analyse. Sie zieht lediglich eine klare Trennlinie: Die Leserschaft erkennt sofort, welche Befunde vorab gezielt geprüft wurden und welche erst nachträglich beim Erkunden der Daten entstanden sind und daher neu überprüft werden müssen.',
                marks: [
                  ['verbietet die Präregistrierung keineswegs überraschende Zufallsentdeckungen', 'trap'],
                  ['welche Befunde vorab gezielt geprüft wurden und welche erst nachträglich beim Erkunden der Daten entstanden sind', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Noch einen Schritt weiter geht das Format der sogenannten Registered Reports. Hier begutachten unabhängige Fachleute nicht das fertige Ergebnis, sondern bereits das geplante Forschungsdesign. Überzeugen Fragestellung und Methode, garantiert die Zeitschrift die Veröffentlichung im Voraus – völlig unabhängig davon, ob am Ende ein dramatischer Effekt oder ein unspektakuläres Nullergebnis herauskommt.',
                marks: [
                  ['Registered Reports', 'clue'],
                  ['begutachten unabhängige Fachleute nicht das fertige Ergebnis, sondern bereits das geplante Forschungsdesign', 'answer'],
                  ['garantiert die Zeitschrift die Veröffentlichung im Voraus – völlig unabhängig davon, ob am Ende ein dramatischer Effekt oder ein unspektakuläres Nullergebnis herauskommt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Parallel dazu fordern Förderorganisationen heute zunehmend offene Forschungsdaten, damit andere Teams Berechnungen nachprüfen können. Doch auch hier warne ich vor blinder Pauschalität: In der klinischen Medizin oder bei vertraulichen soziologischen Interviews über sensible Lebenslagen lassen sich Rohdaten oft nicht ohne Risiko für die Anonymität ins offene Netz stellen.',
                marks: [
                  ['warne ich vor blinder Pauschalität', 'clue'],
                  ['lassen sich Rohdaten oft nicht ohne Risiko für die Anonymität ins offene Netz stellen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Für solche Fälle haben Forschungsdatenzentren abgestufte Zugangsmodelle entwickelt: Externe Wissenschaftlerinnen erhalten erst nach fachlicher Prüfung und strenger Vertraulichkeitsvereinbarung Einsicht in geschützte Datenräume. Offenheit und Datenschutz schließen einander also keineswegs aus, erfordern aber professionelle Infrastruktur.',
                marks: [
                  ['abgestufte Zugangsmodelle', 'clue'],
                  ['Offenheit und Datenschutz schließen einander also keineswegs aus', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Schließlich müssen sich die Spielregeln bei Berufungen und Förderanträgen dauerhaft ändern. Erste europäische Universitäten verzichten inzwischen darauf, bloße Publikationszahlen gegeneinander aufzurechnen, und lassen Bewerbende stattdessen ihre fünf gehaltvollsten Beiträge auswählen – ausdrücklich einschließlich gepflegter Datensätze, offener Software und sauber durchgeführter Replikationsstudien.',
                marks: [
                  ['verzichten inzwischen darauf, bloße Publikationszahlen gegeneinander aufzurechnen', 'clue'],
                  ['ihre fünf gehaltvollsten Beiträge auswählen – ausdrücklich einschließlich gepflegter Datensätze, offener Software und sauber durchgeführter Replikationsstudien', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Albrecht',
                gender: 'female',
                de: 'Wenn wir Qualität wieder sichtbar höher gewichten als bloßes Tempo, verliert die Wissenschaft zwar gelegentlich die schnelle Schlagzeile – gewinnt aber das zurück, worauf sie in einer demokratischen Gesellschaft angewiesen ist: belastbares Vertrauen. Ich danke Ihnen für Ihre Aufmerksamkeit.',
                marks: [
                  ['verliert die Wissenschaft zwar gelegentlich die schnelle Schlagzeile – gewinnt aber das zurück', 'clue'],
                  ['belastbares Vertrauen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 24,
                format: 'mc3',
                prompt: 'Worauf führt Prof. Albrecht die meisten fehlgeschlagenen Wiederholungsstudien zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf gezielte Fälschung von Messdaten durch einzelne Forschungsgruppen.' },
                  { key: 'b', label: 'b', text: 'Auf zu kleine Stichproben und flexibles Ausprobieren verschiedener Rechenwege.' },
                  { key: 'c', label: 'c', text: 'Auf ungenaue Übersetzungen englischer Versuchsprotokolle.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Betrug-vs.-Routine-Falle',
                  en: 'Fraud-vs.-habit trap (“winziger Bruchteil”)',
                  ne: 'ठगी बनाम गलत बानीको फरक',
                },
                evidence: 'Nur ein winziger Bruchteil dieser fehlgeschlagenen Wiederholungen beruhte auf bewusstem Betrug … Weit häufiger waren … winzige Versuchsgruppen sowie das nachträgliche Ausprobieren zahlreicher statistischer Rechenwege',
                explain: {
                  en: 'Deliberate fraud accounts for only a tiny fraction (ruling out a); the main culprits were tiny sample sizes and trying different statistical analyses until an effect appeared (b).',
                  ne: 'जानीजानी गरिएको ठगी निकै सानो अंश मात्र हो (a गलत); मुख्य कारण सानो नमुना आकार र नतिजा नआउन्जेल तथ्याङ्कीय तरिका फेरिरहने बानी थियो (b)।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche Folge hat der sogenannte Publikationsbias laut dem Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Ergebnisse ohne nachweisbaren Effekt bleiben unveröffentlicht, wodurch Effekte verzerrt stark erscheinen.' },
                  { key: 'b', label: 'b', text: 'Fachzeitschriften lehnen neue Theorien grundsätzlich ab und bevorzugen Wiederholungen.' },
                  { key: 'c', label: 'c', text: 'Autorinnen und Autoren müssen hohe Gebühren zahlen, um Studien im Archiv abzulegen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Schubladen-Metapher',
                  en: 'File-drawer effect explanation',
                  ne: 'नछापिएका नतिजाको असर पहिचान',
                },
                evidence: 'Wenn ein sauberes Experiment hingegen zeigt, dass eine beliebte Theorie keinen messbaren Effekt erzeugt, landet das Manuskript meist in der Schublade – und die Fachwelt überschätzt die tatsächliche Wirkung systematisch.',
                explain: {
                  en: 'Because journals favor dramatic positive results, clean null findings sit unpublished in drawers, causing the field to systematically overestimate real effect sizes (a).',
                  ne: 'जर्नलले रोचक सकारात्मक नतिजा मात्र छाप्ने हुँदा प्रभाव नदेखिएका अध्ययन घर्रामा थन्किन्छन् र समग्र क्षेत्रले वास्तविक असरलाई चाहिनेभन्दा ठूलो ठान्छ (a)।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Warum entstehen nach Ansicht der Referentin viele hastige und methodisch schwache Studien?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil junge Forschende kaum noch in Statistik ausgebildet werden.' },
                  { key: 'b', label: 'b', text: 'Weil private Stiftungen ausschließlich kurze Studien unter sechs Monaten fördern.' },
                  { key: 'c', label: 'c', text: 'Weil akademische Karrieren stark von der bloßen Menge an Fachartikeln abhängen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'System-vs.-Moral-Unterscheidung',
                  en: 'Incentive-system focus',
                  ne: 'प्रणालीगत प्रोत्साहनको मुख्य कारण',
                },
                evidence: 'Wer eine Professur oder Fördergelder anstrebt, wird nach wie vor stark an der schieren Anzahl von Artikeln in prestigeträchtigen Blättern gemessen.',
                explain: {
                  en: 'Albrecht blames faulty career incentives rather than personal morals: hiring and grants still weigh raw article volume heavily, rewarding fast studies over careful checks (c).',
                  ne: 'उनका अनुसार व्यक्तिगत कमजोरी होइन, पदोन्नति र अनुदानमा लेखको संख्या धेरै गनिने प्रणालीगत दबाबले हतारका कमजोर अध्ययन जन्माउँछ (c)।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Was leistet die Präregistrierung einer Studie laut Prof. Albrecht?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie macht transparent, welche Annahmen vor der Datenerhebung festgelegt wurden und welche erst danach entstanden.' },
                  { key: 'b', label: 'b', text: 'Sie untersagt es Forschungsteams strikt, unerwartete Muster in ihren Daten weiterzuverfolgen.' },
                  { key: 'c', label: 'c', text: 'Sie ersetzt die nachträgliche Begutachtung durch andere Wissenschaftler vollständig.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Keineswegs-Verbot-Falle',
                  en: 'Refuted-ban trap (“verbietet keineswegs”)',
                  ne: 'निषेध नगर्ने स्पष्टीकरणको जाल',
                },
                evidence: 'Wohlgemerkt verbietet die Präregistrierung keineswegs überraschende Zufallsentdeckungen … Die Leserschaft erkennt sofort, welche Befunde vorab gezielt geprüft wurden und welche erst nachträglich beim Erkunden der Daten entstanden sind',
                explain: {
                  en: 'Preregistration does NOT ban exploratory discoveries (ruling out b); it simply draws a clear line between pre-planned tests and later findings found while exploring the data (a).',
                  ne: 'प्रि-रजिस्ट्रेसनले नयाँ आकस्मिक खोज रोक्दैन (b गलत); बरु कुन कुरा पहिले नै तय गरिएको थियो र कुन पछि देखियो भनेर पाठकलाई प्रस्ट छुट्ट्याइदिन्छ (a)।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Was ist das Besondere am Publikationsformat der „Registered Reports“?',
                options: [
                  { key: 'a', label: 'a', text: 'Studien werden erst veröffentlicht, wenn drei unabhängige Labore dasselbe Ergebnis erzielt haben.' },
                  { key: 'b', label: 'b', text: 'Die Autorinnen bleiben dauerhaft anonym, um persönliche Befangenheit zu verhindern.' },
                  { key: 'c', label: 'c', text: 'Eine Zeitschrift sagt den Druck bereits nach Prüfung des Studienplans zu, unabhängig vom späteren Ausgang.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zeitpunkt-der-Begutachtung',
                  en: 'Timing-of-review distinction',
                  ne: 'मूल्याङ्कन हुने समयको फरक',
                },
                evidence: 'Hier begutachten unabhängige Fachleute nicht das fertige Ergebnis, sondern bereits das geplante Forschungsdesign. Überzeugen Fragestellung und Methode, garantiert die Zeitschrift die Veröffentlichung im Voraus',
                explain: {
                  en: 'In Registered Reports, reviewers judge the planned research design before data are gathered, and the journal promises publication regardless of whether the final result is dramatic or null (c).',
                  ne: 'Registered Reports मा नतिजा आउनुअघि नै अनुसन्धानको योजना र विधि जाँचेर छाप्ने ग्यारेन्टी दिइन्छ, पछि नतिजा जस्तोसुकै आए पनि (c)।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Weshalb rät Prof. Albrecht bei der Forderung nach offenen Rohdaten zur Differenzierung?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil andere Teams mit fremden Rohdaten selten sinnvolle Nachprüfungen durchführen können.' },
                  { key: 'b', label: 'b', text: 'Weil bei sensiblen medizinischen oder biografischen Daten die Anonymität der Befragten gefährdet sein kann.' },
                  { key: 'c', label: 'c', text: 'Weil offene Datenbestände den Speicherplatz von Universitätsservern überlasten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausnahme-Begründung (Datenschutz)',
                  en: 'Privacy-boundary reason',
                  ne: 'गोपनीयताको सीमा कारण',
                },
                evidence: 'In der klinischen Medizin oder bei vertraulichen soziologischen Interviews über sensible Lebenslagen lassen sich Rohdaten oft nicht ohne Risiko für die Anonymität ins offene Netz stellen.',
                explain: {
                  en: 'She warns against blanket open-data rules because clinical or sensitive interview raw data can put participant anonymity at risk, requiring controlled access rooms instead (b).',
                  ne: 'चिकित्सा वा संवेदनशील व्यक्तिगत विवरण भएका कच्चा डाटा खुला इन्टरनेटमा राख्दा सहभागीको गोपनीयता जोखिममा पर्न सक्छ भन्ने उनको चेतावनी छ (b)।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wie verändern einige europäische Hochschulen neuerdings ihre Auswahlverfahren für Professuren?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie bewerten eine kleine Auswahl qualitätsvoller Leistungen einschließlich Datensätzen und Replikationen.' },
                  { key: 'b', label: 'b', text: 'Sie berücksichtigen künftig nur noch Studien, die in den Medien große Resonanz fanden.' },
                  { key: 'c', label: 'c', text: 'Sie schreiben eine Mindestzahl von zwanzig Fachartikeln in zwei Jahren vor.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Qualität-statt-Menge-Wandel',
                  en: 'Quality-over-quantity reform',
                  ne: 'संख्याको सट्टा गुणस्तर रोज्ने सुधार',
                },
                evidence: 'verzichten inzwischen darauf, bloße Publikationszahlen gegeneinander aufzurechnen, und lassen Bewerbende stattdessen ihre fünf gehaltvollsten Beiträge auswählen – ausdrücklich einschließlich gepflegter Datensätze, offener Software und sauber durchgeführter Replikationsstudien.',
                explain: {
                  en: 'Pioneering universities stop counting raw article totals and instead ask applicants for their five strongest contributions, explicitly counting curated datasets, open software, and replication studies (a).',
                  ne: 'केही युरोपेली युनिभर्सिटीले लेखको संख्या नगिनी उम्मेदवारका ५ उत्कृष्ट योगदान (डाटासेट, ओपन सफ्टवेयर र रिप्लिकेसन अध्ययनसमेत) हेर्न थालेका छन् (a)।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 65 Minuten · 30 Aufgaben
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Wortschatz-Lückentext (8 Aufgaben: 1–8 · MC4 a–d)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Wortschatz-Lückentext',
        suggestedMin: 10,
        directionsDe:
          'Sie lesen einen populärwissenschaftlichen Fachartikel über Entscheidungsmüdigkeit in der Verhaltensökonomie. Ergänzen Sie die acht Lücken ([1 ...]–[8 ...]) mit dem jeweils passenden Wort (a, b, c oder d). Lesen Sie zuerst das Beispiel [0 ...].',
        beispiel: {
          num: '0',
          format: 'mc4',
          prompt: 'Beispiel [0 ...]: Lange Zeit ging die klassische Wirtschaftstheorie [0 ...] aus, dass Verbraucher stets rational entscheiden.',
          options: [
            { key: 'a', label: 'a', text: 'daran' },
            { key: 'b', label: 'b', text: 'davon' },
            { key: 'c', label: 'c', text: 'darauf' },
            { key: 'd', label: 'd', text: 'damit' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Wenn die Fülle lähmt: Was die Verhaltensökonomie über moderne Entscheidungsmüdigkeit weiß',
            subhead: 'Warum mehr Optionen nicht automatisch zufriedener machen – und wo hilfreiche Orientierung in Manipulation kippt',
            paragraphs: [
              {
                de: 'Lange Zeit ging die klassische Wirtschaftstheorie [0 ...] aus, dass größere Wahlfreiheit automatisch den Nutzen für Verbraucherinnen und Verbraucher erhöht. Wer zwischen fünfzig Stromtarifen, dutzenden Rentenmodellen und hundert Streamingangeboten wählen kann, müsste demnach genau das Produkt finden, das seinen Vorlieben entspricht. Diese scheinbar selbstverständliche Gewissheit ist durch die empirische Verhaltensökonomie jedoch zunehmend ins [1 ...] geraten.',
                marks: [
                  ['klassische Wirtschaftstheorie', 'clue'],
                  ['scheinbar selbstverständliche Gewissheit ist durch die empirische Verhaltensökonomie jedoch zunehmend ins', 'clue'],
                  ['geraten', 'answer'],
                ],
              },
              {
                de: 'In vielbeachteten Feldexperimenten zeigten Psychologinnen schon vor zwei Jahrzehnten, dass Kundschaft an einem Stand mit vierundzwanzig Marmeladensorten zwar neugieriger stehen blieb, aber deutlich seltener tatsächlich kaufte als bei lediglich sechs Sorten. Inzwischen liegen hunderte Folgestudien aus Finanzberatung, Medizin und Onlinehandel vor, die dieses Muster zwar nach Zielgruppe differenzieren, den Grundbefund aber keineswegs [2 ...]. Verhaltensökonomen sprechen von kognitiver Überlastung, die insbesondere dann zum [3 ...] kommt, wenn komplexe Güter unter Zeitdruck verglichen werden müssen.',
                marks: [
                  ['dieses Muster zwar nach Zielgruppe differenzieren, den Grundbefund aber keineswegs', 'clue'],
                  ['die insbesondere dann zum', 'clue'],
                  ['kommt, wenn komplexe Güter unter Zeitdruck verglichen werden müssen', 'answer'],
                ],
              },
              {
                de: 'Anstatt mühsam sämtliche Vertragsbedingungen gegeneinander abzuwägen, greifen überforderte Menschen häufig auf die voreingestellte Option zurück oder vertagen ihre Wahl unbegrenzt – ein psychologisches Muster, dem große Online-Plattformen gezielt [4 ...] tragen. Verbraucherschützer kritisieren daher sogenannte „Dark Patterns“ und werfen manchen Anbietern vor, menschliche Bequemlichkeit und Zeitnot systematisch zu [5 ...], etwa durch versteckte Kündigungsbuttons oder vorab angekreuzte Zusatzversicherungen.',
                marks: [
                  ['ein psychologisches Muster, dem große Online-Plattformen gezielt', 'clue'],
                  ['tragen', 'answer'],
                  ['menschliche Bequemlichkeit und Zeitnot systematisch zu', 'clue'],
                ],
              },
              {
                de: 'Dabei sind klug gestaltete Entscheidungshilfen keineswegs grundsätzlich [6 ...]. Richtig eingesetzt können sie Bürgerinnen und Bürger spürbar entlasten, etwa wenn kommunale Energieversorger standardmäßig Ökostrom anbieten oder betriebliche Altersvorsorge automatisch startet, sich aber mit einem Klick abwählen lässt. Entscheidend für die ethische Legitimität solcher Eingriffe ist allerdings, inwieweit die gewählte Voreinstellung den wohlverstandenen Interessen der Betroffenen [7 ...]. Nur wenn verbindliche Transparenzregeln und kritische Verbraucherbildung ineinandergreifen, lässt sich der [8 ...] zwischen nützlicher Orientierung und unlauterer Steuerung verlässlich ziehen.',
                marks: [
                  ['klug gestaltete Entscheidungshilfen keineswegs grundsätzlich', 'clue'],
                  ['den wohlverstandenen Interessen der Betroffenen', 'clue'],
                  ['zwischen nützlicher Orientierung und unlauterer Steuerung verlässlich ziehen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [1 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'Rollen' },
              { key: 'b', label: 'b', text: 'Wanken' },
              { key: 'c', label: 'c', text: 'Treiben' },
              { key: 'd', label: 'd', text: 'Laufen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Feste Wendung (ins Wanken geraten)',
              en: 'Fixed phrase (“ins Wanken geraten”)',
              ne: 'निश्चित वाक्यांश (“ins Wanken geraten”)',
            },
            evidence: 'Diese scheinbar selbstverständliche Gewissheit ist durch die empirische Verhaltensökonomie jedoch zunehmend ins [1 ...] geraten.',
            explain: {
              en: '“Ins Wanken geraten” means a once-solid certainty starts to wobble or be doubted. “Ins Rollen kommen” (get rolling) does not fit “geraten” or a challenged assumption.',
              ne: '“ins Wanken geraten” को अर्थ पुरानो पक्का मान्यता हल्लिनु वा शंकामा पर्नु हो; अन्य विकल्प यहाँ मिल्दैनन्।',
            },
          },
          {
            num: 2,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [2 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'entfalten' },
              { key: 'b', label: 'b', text: 'entziehen' },
              { key: 'c', label: 'c', text: 'entkräften' },
              { key: 'd', label: 'd', text: 'entbinden' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Vorsilben-Falle (ent-)',
              en: 'Prefix look-alike trap (“ent-”)',
              ne: 'उस्तै उपसर्गको जाल (“ent-”)',
            },
            evidence: 'die dieses Muster zwar nach Zielgruppe differenzieren, den Grundbefund aber keineswegs [2 ...].',
            explain: {
              en: '“Einen Befund entkräften” means to weaken or refute a finding. The other “ent-” verbs mean unfold (entfalten), withdraw (entziehen), or release from duty (entbinden).',
              ne: '“den Grundbefund entkräften” भन्नाले मूल निष्कर्षलाई खण्डन वा कमजोर पार्नु बुझिन्छ; अरू “ent-” क्रियाको अर्थ फरक हुन्छ।',
            },
          },
          {
            num: 3,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [3 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'Tragen' },
              { key: 'b', label: 'b', text: 'Stehen' },
              { key: 'c', label: 'c', text: 'Liegen' },
              { key: 'd', label: 'd', text: 'Fallen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Funktionsverbgefüge (zum Tragen kommen)',
              en: 'Fixed verb phrase (“zum Tragen kommen”)',
              ne: 'निश्चित क्रिया जोडी (“zum Tragen kommen”)',
            },
            evidence: 'kognitiver Überlastung, die insbesondere dann zum [3 ...] kommt, wenn komplexe Güter unter Zeitdruck verglichen werden müssen.',
            explain: {
              en: '“Zum Tragen kommen” is a standard C1 expression meaning “to take effect / come into play”. None of the other posture verbs form this phrase.',
              ne: '“zum Tragen kommen” भनेको प्रभावमा आउनु वा प्रस्ट देखिनु हो, जुन C1 स्तरको चर्चित अभिव्यक्ति हो।',
            },
          },
          {
            num: 4,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [4 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'Sorge' },
              { key: 'b', label: 'b', text: 'Folge' },
              { key: 'c', label: 'c', text: 'Anteil' },
              { key: 'd', label: 'd', text: 'Rechnung' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Kasus- & Wendungs-Falle (Dativ + Rechnung tragen)',
              en: 'Dative-phrase trap (“Rechnung tragen”)',
              ne: 'डाटिभ र वाक्यांश जाल (“Rechnung tragen”)',
            },
            evidence: 'ein psychologisches Muster, dem große Online-Plattformen gezielt [4 ...] tragen.',
            explain: {
              en: '“Einer Sache (Dativ) Rechnung tragen” means to take something into account. “Sorge tragen” requires “für”, “Folge” pairs with “leisten”, and “Anteil” pairs with “nehmen an”.',
              ne: 'डाटिभ “dem” सँग “Rechnung tragen” (ध्यानमा राख्नु) मात्र मिल्छ; “Sorge tragen” लाई “für” चाहिन्छ र “Folge” सँग “leisten” लाग्छ।',
            },
          },
          {
            num: 5,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [5 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'validieren' },
              { key: 'b', label: 'b', text: 'kompensieren' },
              { key: 'c', label: 'c', text: 'instrumentalisieren' },
              { key: 'd', label: 'd', text: 'konzipieren' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wertung-im-Fremdwort',
              en: 'Critical-tone word choice',
              ne: 'आलोचनात्मक अर्थ मिल्ने शब्द छनोट',
            },
            evidence: 'werfen manchen Anbietern vor, menschliche Bequemlichkeit und Zeitnot systematisch zu [5 ...]',
            explain: {
              en: '“Vorwerfen” signals criticism: platforms exploit (“instrumentalisieren”) human laziness and time pressure for profit—not validate (a), compensate (b), or design (d) them.',
              ne: '“vorwerfen” ले आलोचना देखाउँछ: कम्पनीले मान्छेको अल्छीपन र हतारलाई आफ्नो फाइदाका लागि दुरुपयोग (“instrumentalisieren”) गर्छन्।',
            },
          },
          {
            num: 6,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [6 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'verträglich' },
              { key: 'b', label: 'b', text: 'verwerflich' },
              { key: 'c', label: 'c', text: 'verbindlich' },
              { key: 'd', label: 'd', text: 'verlässlich' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Klangähnliche Adjektive (ver-…-lich)',
              en: 'Look-alike adjective trap (“ver-…-lich”)',
              ne: 'उस्तै सुनिने विशेषणको जाल (“ver-…-lich”)',
            },
            evidence: 'Dabei sind klug gestaltete Entscheidungshilfen keineswegs grundsätzlich [6 ...]. Richtig eingesetzt können sie Bürgerinnen und Bürger spürbar entlasten',
            explain: {
              en: 'After criticizing Dark Patterns, the paragraph shifts: well-designed nudges are by no means inherently reprehensible (“verwerflich”). The other three adjectives are positive or binding.',
              ne: 'Dark Patterns को आलोचनापछि अनुच्छेदले मोड्दै भन्छ — राम्रा सहयोगी उपाय स्वतः निन्दनीय (“verwerflich”) होइनन्।',
            },
          },
          {
            num: 7,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [7 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'übereinstimmt' },
              { key: 'b', label: 'b', text: 'zutrifft' },
              { key: 'c', label: 'c', text: 'gleicht' },
              { key: 'd', label: 'd', text: 'entspricht' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Rektions-Falle (Dativ ohne Präposition)',
              en: 'Preposition-vs.-dative grammar trap',
              ne: 'प्रिपोजीसन चाहिने कि डाटिभ चाहिने जाल',
            },
            evidence: 'inwieweit die gewählte Voreinstellung den wohlverstandenen Interessen der Betroffenen [7 ...].',
            explain: {
              en: '“Den Interessen” is plain dative with no preposition, which requires “entspricht”. “Übereinstimmen” needs “mit”, “zutreffen” needs “auf”, and “gleichen” means “resemble” (wrong meaning).',
              ne: '“den Interessen” प्रिपोजीसनबिनाको डाटिभ हो, जससँग “entspricht” मात्र मिल्छ; “übereinstimmen” लाई “mit” र “zutreffen” लाई “auf” चाहिन्छ।',
            },
          },
          {
            num: 8,
            format: 'mc4',
            prompt: 'Welches Wort passt in Lücke [8 ...]?',
            options: [
              { key: 'a', label: 'a', text: 'Trennstrich' },
              { key: 'b', label: 'b', text: 'Schlussstrich' },
              { key: 'c', label: 'c', text: 'Querschnitt' },
              { key: 'd', label: 'd', text: 'Durchschnitt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Fast-Synonym-Falle (Trennstrich vs. Schlussstrich)',
              en: 'Near-twin compound trap (“Trennstrich” vs. “Schlussstrich”)',
              ne: 'उस्तै जोडिएको शब्द जाल (“Trennstrich” बनाम “Schlussstrich”)',
            },
            evidence: 'lässt sich der [8 ...] zwischen nützlicher Orientierung und unlauterer Steuerung verlässlich ziehen.',
            explain: {
              en: '“Einen Trennstrich ziehen zwischen A und B” means to draw a clear dividing line between two things. “Einen Schlussstrich ziehen unter” means to put an end to something in the past.',
              ne: 'दुई कुराबीच स्पष्ट सीमा रेखा कोर्नुलाई “einen Trennstrich ziehen” भनिन्छ, जबकि “Schlussstrich” ले कुनै पुरानो कुरा सधैँका लागि टुंग्याउनु बुझाउँछ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Fachtext / Studie (6 Absätze · 7 MC3-Aufgaben: 9–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Fachtext / Studie',
        suggestedMin: 20,
        directionsDe:
          'Sie lesen einen ausführlichen Fachbeitrag über empirische Studien zur Klimakommunikation. Wählen Sie bei jeder Aufgabe (9–15) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Alarm und Abstumpfung: Wie klimawissenschaftliche Befunde in der Öffentlichkeit ankommen',
            subhead: 'Eine Auswertung europäischer Feldstudien zeigt, warum bloße Aufklärung scheitert – und welche Gesprächsformen gesellschaftliche Brücken bauen',
            paragraphs: [
              {
                de: 'Selten in der modernen Wissenschaftsgeschichte war ein naturwissenschaftlicher Konsens so breit dokumentiert und zugleich im Alltag so schwer in kollektives Handeln zu übersetzen wie beim Klimawandel. Während regelmäßige Sachstandsberichte des Weltklimarats weltweit auf breite Zustimmung in der Bevölkerung stoßen, stagniert die Bereitschaft, eigene Konsum- und Mobilitätsmuster dauerhaft anzupassen. Psychologinnen bezeichnen diese Kluft als Einstellungs-Verhaltens-Lücke. Eine zentrale Ursache liegt in der sogenannten psychologischen Distanz: Solange Risiken abstrakt in globalen Durchschnittstemperaturen für kommende Jahrzehnte beschrieben werden, stuft das menschliche Gehirn sie als nachrangig gegenüber unmittelbaren Alltagssorgen wie Mieten, Arbeitsplatzsicherheit oder Kinderbetreuung ein.',
                marks: [
                  ['breite Zustimmung in der Bevölkerung stoßen, stagniert die Bereitschaft', 'clue'],
                  ['Solange Risiken abstrakt in globalen Durchschnittstemperaturen für kommende Jahrzehnte beschrieben werden, stuft das menschliche Gehirn sie als nachrangig gegenüber unmittelbaren Alltagssorgen', 'answer'],
                ],
              },
              {
                de: 'Um diese Barriere zu überwinden, untersuchte ein europäischer Forschungsverbund über drei Jahre hinweg, wie unterschiedliche sprachliche Rahmungen derselben Klimamaßnahmen auf heterogene Bevölkerungsgruppen wirken. Dabei zeigte sich ein aufschlussreicher Befund: Wurde etwa die energetische Sanierung von Wohngebäuden primär als moralische Pflicht zur Rettung des Planeten gerahmt, löste dies bei politisch konservativen oder finanziell belasteten Teilnehmenden häufig Ablehnung aus. Verwiesen die Texte hingegen auf konkrete Nebennutzen – sauberere Atemluft für Kinder, geringere Anfälligkeit für Energiepreisschocks und regionale Handwerksaufträge –, stieg die Zustimmung über sämtliche politischen Lager hinweg signifikant an.',
                marks: [
                  ['als moralische Pflicht zur Rettung des Planeten gerahmt, löste dies', 'trap'],
                  ['konkrete Nebennutzen – sauberere Atemluft für Kinder, geringere Anfälligkeit für Energiepreisschocks und regionale Handwerksaufträge –, stieg die Zustimmung über sämtliche politischen Lager hinweg signifikant an', 'answer'],
                ],
              },
              {
                de: 'Ein weiteres verbreitetes Missverständnis betrifft den Umgang mit wissenschaftlicher Unsicherheit. Lange herrschte in Pressestellen die Sorge vor, Konfidenzintervalle oder probabilistische Aussagen könnten von Skeptikern als Beleg für Unwissenheit ausgeschlachtet werden. Kontrollierte Experimente mit über sechstausend Versuchspersonen widerlegen diese Befürchtung jedoch weitgehend. Wenn Forschende präzise darlegten, welcher Kernbefund als gesichert gilt und innerhalb welcher Bandbreite künftige Extremwetter schwanken können, sank das Vertrauen keineswegs. Vertrauensverluste traten vielmehr dann auf, wenn eine ursprünglich vereinfachte, absolut formulierte Prognose später korrigiert werden musste.',
                marks: [
                  ['die Sorge vor, Konfidenzintervalle oder probabilistische Aussagen könnten von Skeptikern als Beleg für Unwissenheit ausgeschlachtet werden', 'trap'],
                  ['sank das Vertrauen keineswegs. Vertrauensverluste traten vielmehr dann auf, wenn eine ursprünglich vereinfachte, absolut formulierte Prognose später korrigiert werden musste', 'answer'],
                ],
              },
              {
                de: 'Deutlich problematischer für die öffentliche Meinungsbildung erweist sich hingegen eine journalistische Routine, die in der Medienforschung als falsche Ausgewogenheit beschrieben wird. Um dem Gebot der Neutralität gerecht zu werden, laden Redaktionen mitunter eine Klimaforscherin gemeinsam mit einem einzelnen Zweifler ein, der außerhalb der begutachteten Fachliteratur argumentiert. Für das Publikum entsteht durch diese visuelle Eins-zu-eins-Gegenüberstellung unbewusst der Eindruck, die Forschung selbst sei in zwei gleich starke Lager gespalten. Selbst ein kurzer Hinweis in der Moderation, dass über neunzig Prozent der Fachstudien die Erwärmung bestätigen, hebt diesen Verzerrungseffekt in Nachbefragungen kaum vollständig auf.',
                marks: [
                  ['falsche Ausgewogenheit', 'clue'],
                  ['entsteht durch diese visuelle Eins-zu-eins-Gegenüberstellung unbewusst der Eindruck, die Forschung selbst sei in zwei gleich starke Lager gespalten', 'answer'],
                  ['hebt diesen Verzerrungseffekt in Nachbefragungen kaum vollständig auf', 'clue'],
                ],
              },
              {
                de: 'Hoffnungsvolle Gegenbeispiele liefern indes dialogorientierte Verfahren auf kommunaler Ebene, insbesondere zufällig ausgeloste Bürgerräte zur lokalen Hitze- und Hochwasseranpassung. Begleitstudien aus Frankreich, Irland und mehreren deutschen Mittelstädten zeigen, dass frühzeitige Mitsprache die psychologische Reaktanz – also den reflexhaften Widerstand gegen bevormundend empfundene Vorgaben – spürbar verringert. Bemerkenswerterweise akzeptierten selbst jene Teilnehmenden spätere Ratsbeschlüsse eher, deren eigener Vorschlag keine Mehrheit gefunden hatte, sofern sie das Verfahren als fair nachvollziehen konnten und ihre Einwände sichtbar in die Abwägung eingegangen waren.',
                marks: [
                  ['die psychologische Reaktanz – also den reflexhaften Widerstand gegen bevormundend empfundene Vorgaben – spürbar verringert', 'clue'],
                  ['akzeptierten selbst jene Teilnehmenden spätere Ratsbeschlüsse eher, deren eigener Vorschlag keine Mehrheit gefunden hatte, sofern sie das Verfahren als fair nachvollziehen konnten', 'answer'],
                ],
              },
              {
                de: 'Trotz dieser ermutigenden Ergebnisse warnen die Autorinnen und Autoren der Metastudie eindringlich vor einer Überfrachtung der Wissenschaftskommunikation. Gute Sprache könne Missverständnisse abbauen, Polarisierung dämpfen und gesellschaftliche Lernprozesse anstoßen – strukturelle Hürden beseitige sie jedoch nicht. Solange klimafreundliche Bahnverbindungen unzuverlässig bleiben oder energetische Gebäudesanierungen einkommensschwache Miethaushalte überfordern, verpufft selbst die brillanteste Informationsstrategie. Wirkungsvolle Klimakommunikation versteht sich daher nicht als Ersatz für mutige Infrastruktur- und Sozialpolitik, sondern als deren unverzichtbare demokratische Begleitung.',
                marks: [
                  ['warnen die Autorinnen und Autoren der Metastudie eindringlich vor einer Überfrachtung der Wissenschaftskommunikation', 'clue'],
                  ['Solange klimafreundliche Bahnverbindungen unzuverlässig bleiben oder energetische Gebäudesanierungen einkommensschwache Miethaushalte überfordern, verpufft selbst die brillanteste Informationsstrategie', 'answer'],
                  ['nicht als Ersatz für mutige Infrastruktur- und Sozialpolitik, sondern als deren unverzichtbare demokratische Begleitung', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 9,
            format: 'mc3',
            prompt: 'Worin sieht der Text in Absatz 1 eine Hauptursache für die „Einstellungs-Verhaltens-Lücke“?',
            options: [
              { key: 'a', label: 'a', text: 'Die Mehrheit der Bevölkerung bezweifelt weiterhin die Berichte des Weltklimarats.' },
              { key: 'b', label: 'b', text: 'Es liegen noch zu wenige wissenschaftliche Daten über langfristige Klimafolgen vor.' },
              { key: 'c', label: 'c', text: 'Weit entfernte globale Kennzahlen treten im Alltag hinter dringendere persönliche Sorgen zurück.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Konzept-Übersetzung (psychologische Distanz)',
              en: 'Concept-to-plain-meaning match',
              ne: 'अवधारणाको सरल अर्थ मिलान',
            },
            evidence: 'Solange Risiken abstrakt in globalen Durchschnittstemperaturen für kommende Jahrzehnte beschrieben werden, stuft das menschliche Gehirn sie als nachrangig gegenüber unmittelbaren Alltagssorgen wie Mieten, Arbeitsplatzsicherheit oder Kinderbetreuung ein.',
            explain: {
              en: 'IPCC reports already enjoy broad public support (ruling out a and b), but abstract global averages decades away get ranked behind immediate worries like rent and job security (c).',
              ne: 'विश्व जलवायु प्रतिवेदनमा जनसमर्थन छँदैछ (a र b गलत), तर दशौँ वर्षपछिको विश्व औसत तापक्रमभन्दा भाडा र जागिरजस्ता तत्कालका चिन्ताले दिमागमा प्राथमिकता पाउँछन् (c)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Welche Rahmung von Klimamaßnahmen erwies sich laut Absatz 2 über politische Grenzen hinweg als besonders wirksam?',
            options: [
              { key: 'a', label: 'a', text: 'Die Betonung praktischer Alltagsvorteile wie besserer Luft, Preisstabilität und lokaler Arbeit.' },
              { key: 'b', label: 'b', text: 'Der eindringliche moralische Appell an die persönliche Verantwortung für den Planeten.' },
              { key: 'c', label: 'c', text: 'Die Beschränkung der Debatte auf streng wirtschaftliche Berechnungen ohne Umweltbezug.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kontrast-Falle (moralische Pflicht vs. Nebennutzen)',
              en: 'Moral-duty vs. co-benefit contrast',
              ne: 'नैतिक दबाब बनाम व्यावहारिक फाइदाको फरक',
            },
            evidence: 'Verwiesen die Texte hingegen auf konkrete Nebennutzen – sauberere Atemluft für Kinder, geringere Anfälligkeit für Energiepreisschocks und regionale Handwerksaufträge –, stieg die Zustimmung über sämtliche politischen Lager hinweg signifikant an.',
            explain: {
              en: 'Moral duty framing triggered pushback among conservative and cash-strapped groups (ruling out b), while highlighting co-benefits—cleaner air, steadier energy costs, local trades jobs—boosted support across all camps (a).',
              ne: 'नैतिक कर्तव्यको भाषाले विरोध जन्मायो (b गलत), तर सफा हावा, स्थिर ऊर्जा खर्च र स्थानीय रोजगारीजस्ता प्रत्यक्ष फाइदा देखाउँदा सबै पक्षमा समर्थन बढ्यो (a)।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wann leidet das Vertrauen der Öffentlichkeit in Klimaforscher laut den Experimenten in Absatz 3 am stärksten?',
            options: [
              { key: 'a', label: 'a', text: 'Wenn Forschende statistische Bandbreiten und Konfidenzintervalle offen ausweisen.' },
              { key: 'b', label: 'b', text: 'Wenn zunächst übermäßig vereinfachte, als absolut dargestellte Vorhersagen später revidiert werden müssen.' },
              { key: 'c', label: 'c', text: 'Wenn Pressestellen Fachbegriffe für ein breites Publikum leicht verständlich erklären.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Widerlegte-Sorge-Falle',
              en: 'Disproved-fear trap (“widerlegen diese Befürchtung”)',
              ne: 'गलत साबित भएको डरको जाल',
            },
            evidence: 'Vertrauensverluste traten vielmehr dann auf, wenn eine ursprünglich vereinfachte, absolut formulierte Prognose später korrigiert werden musste.',
            explain: {
              en: 'Openly stating ranges did NOT lower trust (ruling out a); trust dropped when oversimplified, absolute predictions later had to be walked back (b).',
              ne: 'अनिश्चितताको दायरा देखाउँदा विश्वास घटेन (a गलत); बरु सुरुमा अति सरल र शतप्रतिशत पक्का भनिएको अनुमान पछि सच्याउनुपर्दा विश्वास गुम्यो (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum hält die Medienforschung die sogenannte „falsche Ausgewogenheit“ (Absatz 4) für irreführend?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Redaktionen grundsätzlich keine kritischen Nachfragen an Klimaforscher zulassen.' },
              { key: 'b', label: 'b', text: 'Weil die Zuschauerinnen und Zuschauer Fachbegriffe in Fernsehrunden selten verstehen.' },
              { key: 'c', label: 'c', text: 'Weil die gleichberechtigte Gegenüberstellung zweier Gäste eine nicht vorhandene wissenschaftliche Pattsituation vortäuscht.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wirkung-trotz-Hinweis-Falle',
              en: 'Visual-framing distortion match',
              ne: 'दृश्य प्रस्तुतिले पार्ने भ्रमको पहिचान',
            },
            evidence: 'Für das Publikum entsteht durch diese visuelle Eins-zu-eins-Gegenüberstellung unbewusst der Eindruck, die Forschung selbst sei in zwei gleich starke Lager gespalten.',
            explain: {
              en: 'Pairing one consensus scientist with one outlier skeptic visually creates the false impression of a 50:50 split in science—an effect even brief moderator caveats fail to erase (c).',
              ne: 'एक मूलधारका वैज्ञानिक र एक शंकावादीलाई बराबर स्थान दिँदा विज्ञान नै आधा-आधा बाँडिएको छ भन्ने गलत छाप दर्शकमा पर्छ (c)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Welchen überraschenden Effekt beobachteten Begleitstudien bei kommunalen Bürgerräten (Absatz 5)?',
            options: [
              { key: 'a', label: 'a', text: 'Auch unterlegene Teilnehmende trugen Beschlüsse eher mit, wenn sie das Verfahren als gerecht erlebten.' },
              { key: 'b', label: 'b', text: 'Alle eingeladenen Bürgerinnen und Bürger einigten sich am Ende ohne Gegenstimme.' },
              { key: 'c', label: 'c', text: 'Bürgerräte machten gewählte Stadträte bei der Hitzeanpassung vollständig überflüssig.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Konzessions-Detail (deren Vorschlag keine Mehrheit fand)',
              en: 'Procedural-fairness nuance',
              ne: 'निष्पक्ष प्रक्रियाको सूक्ष्म प्रभाव',
            },
            evidence: 'Bemerkenswerterweise akzeptierten selbst jene Teilnehmenden spätere Ratsbeschlüsse eher, deren eigener Vorschlag keine Mehrheit gefunden hatte, sofern sie das Verfahren als fair nachvollziehen konnten',
            explain: {
              en: 'Even participants whose own proposal lost were more willing to accept council decisions as long as the process felt fair and their objections were visibly weighed (a).',
              ne: 'आफ्नो प्रस्तावले बहुमत नपाएका सहभागीले पनि प्रक्रिया निष्पक्ष लागेमा र आफ्नो कुरा सुनिएको महसुस गरेमा अन्तिम निर्णय सहजै स्वीकारे (a)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Welche Grenze der Wissenschaftskommunikation betonen die Studienautorinnen in Absatz 6?',
            options: [
              { key: 'a', label: 'a', text: 'Sie erreicht ausschließlich gebildete Zielgruppen in Großstädten.' },
              { key: 'b', label: 'b', text: 'Sie bleibt wirkungslos, wenn praktische Infrastruktur und soziale Absicherung fehlen.' },
              { key: 'c', label: 'c', text: 'Sie verzögert notwendige Gesetzgebungsverfahren durch zu lange Bürgerdebatten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kein-Ersatz-Argument',
              en: 'Structural-limit argument (“verpufft”)',
              ne: 'संरचनागत सीमाको मुख्य तर्क',
            },
            evidence: 'Solange klimafreundliche Bahnverbindungen unzuverlässig bleiben oder energetische Gebäudesanierungen einkommensschwache Miethaushalte überfordern, verpufft selbst die brillanteste Informationsstrategie.',
            explain: {
              en: 'The authors warn that even brilliant messaging fizzles out (“verpufft”) if trains remain unreliable and green retrofits overburden lower-income renters (b).',
              ne: 'भरपर्दो रेल सेवा र कम आय भएका भाडावालको आर्थिक सुरक्षा नभएसम्म जतिसुकै राम्रो प्रचार रणनीति पनि बेकार जान्छ भन्ने चेतावनी छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Welche Gesamtaussage fasst die Perspektive des gesamten Fachbeitrags am treffendsten zusammen?',
            options: [
              { key: 'a', label: 'a', text: 'Klimakommunikation sollte eingestellt werden, da allein gesetzliche Verbote Wirkung zeigen.' },
              { key: 'b', label: 'b', text: 'Glaubwürdige, alltagsnahe und dialogische Kommunikation ist wichtig, wirkt aber nur im Zusammenspiel mit konkreter Politik.' },
              { key: 'c', label: 'c', text: 'Medien sollten künftig vollständig auf Interviews mit Klimawissenschaftlern verzichten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Globalverständnis-Synthese (Weder-noch-Falle)',
              en: 'Whole-text synthesis vs. extreme traps',
              ne: 'सम्पूर्ण लेखको सन्तुलित सार (अतिवादी विकल्पबाट बच्नुहोस्)',
            },
            evidence: 'Wirkungsvolle Klimakommunikation versteht sich daher nicht als Ersatz für mutige Infrastruktur- und Sozialpolitik, sondern als deren unverzichtbare demokratische Begleitung.',
            explain: {
              en: 'Options a and c push extreme positions the article never supports. Across all six paragraphs, the text argues for honest, local, participatory communication paired with bold infrastructure and social policy (b).',
              ne: 'विकल्प a र c अतिवादी छन्। पूरै लेखको सार प्रस्ट छ — विश्वासिलो र संवादमुखी संचार आवश्यक छ, तर त्यो ठोस नीति र पूर्वाधारसँग मिलेर मात्र सफल हुन्छ (b)।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Text rekonstruieren (8 Lücken [16]–[23] · 10 Sätze a–j)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Text rekonstruieren',
        suggestedMin: 20,
        directionsDe:
          'Sie lesen einen stadtsoziologischen Essay über öffentliche Begegnungsorte („Dritte Orte“). Acht Sätze wurden aus dem Text entfernt ([16]–[23]). Ordnen Sie jeder Lücke den passenden Satz (a–j) zu. Zwei Sätze bleiben übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel (Lösungsstrategie): Prüfen Sie Verweiswörter vor und nach jeder Lücke (z. B. „Dieser Begriff“, „Solche Räume“, „Demgegenüber“).',
          answer: 'Vor- und Rückverweise exakt abgleichen',
        },
        documents: [
          {
            docType: 'article',
            header: 'Dritte Orte unter Druck: Warum Bibliotheken, Parks und Nachbarschaftscafés über den Zusammenhalt entscheiden',
            subhead: 'Wie die schleichende Kommerzialisierung des Stadtraums zufällige Begegnungen erschwert – und was erfolgreiche Kommunen anders machen',
            paragraphs: [
              {
                de: 'Wenn Stadtsoziologinnen die Lebensqualität einer wachsenden Metropole vermessen, blicken sie längst nicht mehr nur auf Mietpreise und Arbeitslosenquoten. Ebenso aufschlussreich ist die Dichte sogenannter „Dritter Orte“ jenseits der eigenen Wohnung und des Arbeitsplatzes. [16] Genau dort entstehen jene flüchtigen, aber vertrauensbildenden Alltagskontakte, die eine anonyme Ansammlung von Haushalten überhaupt erst zu einer belastbaren Nachbarschaft verbinden.',
                marks: [
                  ['Dichte sogenannter „Dritter Orte“ jenseits der eigenen Wohnung und des Arbeitsplatzes', 'clue'],
                  ['Genau dort entstehen jene flüchtigen, aber vertrauensbildenden Alltagskontakte', 'answer'],
                ],
              },
              {
                de: 'In vielen europäischen Innenstädten gerät genau dieses feine Netz allerdings seit Jahren unter erheblichen wirtschaftlichen Druck. Steigende Gewerbemieten drängen inhabergeführte Eckkneipen, kleine Buchhandlungen und alteingesessene Cafés systematisch aus zentralen Lagen. [17] Wer in einem solchen Viertel heute zwei Stunden verweilen möchte, ohne ein teures Spezialgetränk zu bestellen, findet schlicht kaum noch einen legalen Sitzplatz.',
                marks: [
                  ['drängen inhabergeführte Eckkneipen, kleine Buchhandlungen und alteingesessene Cafés systematisch aus zentralen Lagen', 'clue'],
                  ['ohne ein teures Spezialgetränk zu bestellen, findet schlicht kaum noch einen legalen Sitzplatz', 'answer'],
                ],
              },
              {
                de: 'Selbst vermeintlich offene Freiflächen wie Bahnhofsvorplätze, Einkaufspassagen oder neu gestaltete Uferpromenaden erfüllen die frühere Ausgleichsfunktion nur noch eingeschränkt. Immer häufiger setzen Eigentümer und kommunale Sicherheitskonzepte auf sogenannte abweisende Architektur – etwa Bänke mit harten Metallbügeln oder bewusst schmale Sitzkanten. [18] Auf den ersten Blick wirken die Plätze dadurch zwar aufgeräumter, doch faktisch schließen sie ältere Menschen, Jugendliche und erschöpfte Passanten gleichermaßen vom Verweilen aus.',
                marks: [
                  ['abweisende Architektur – etwa Bänke mit harten Metallbügeln oder bewusst schmale Sitzkanten', 'clue'],
                  ['schließen sie ältere Menschen, Jugendliche und erschöpfte Passanten gleichermaßen vom Verweilen aus', 'answer'],
                ],
              },
              {
                de: 'Parallel zu diesem physischen Rückgang verändert auch die Digitalisierung den Alltag vieler Stadtbewohnerinnen tiefgreifend. Lieferdienste, Homeoffice und algorithmisch kuratierte Nachbarschafts-Apps sparen zwar wertvolle Zeit, reduzieren jedoch unbewusst die Reibungspunkte mit fremden Lebenswelten. [19] Wer kaum noch zufällig Menschen mit anderem Einkommen, Alter oder biografischem Hintergrund begegnet, verliert auf Dauer das Gespür dafür, welche Probleme jenseits des eigenen Milieus tatsächlich drängen.',
                marks: [
                  ['reduzieren jedoch unbewusst die Reibungspunkte mit fremden Lebenswelten', 'clue'],
                  ['verliert auf Dauer das Gespür dafür, welche Probleme jenseits des eigenen Milieus tatsächlich drängen', 'answer'],
                ],
              },
              {
                de: 'Vor diesem Hintergrund erleben kommunale Bibliotheken derzeit eine bemerkenswerte Renaissance weit über ihre klassische Rolle als Buchausleihe hinaus. Moderne Häuser in Helsinki, Aarhus oder auch in mehreren deutschen Großstädten verstehen sich ausdrücklich als konsumfreie Wohnzimmer für das gesamte Quartier. [20] Gerade in heißen Sommermonaten bieten sie zudem kostenlose klimatisierte Zufluchtsorte für Haushalte in schlecht gedämmten Dachwohnungen.',
                marks: [
                  ['verstehen sich ausdrücklich als konsumfreie Wohnzimmer für das gesamte Quartier', 'clue'],
                  ['bieten sie zudem kostenlose klimatisierte Zufluchtsorte', 'answer'],
                ],
              },
              {
                de: 'Wie stark solche niedrigschwelligen Orte den sozialen Zusammenhalt stützen, belegt eine jüngst veröffentlichte Langzeitstudie aus zwölf europäischen Stadtteilen. Die Forschenden verglichen Quartiere mit vergleichbarem Durchschnittseinkommen, aber sehr unterschiedlicher Ausstattung an Parks, Stadtteilzentren und offenen Werkstätten. [21] Besonders deutlich zeigte sich dieser Schutzfaktor während extremer Hitzewellen, in denen nachbarschaftliche Hilfsnetze über Gesundheit und im Ernstfall sogar über Menschenleben entschieden.',
                marks: [
                  ['Quartiere mit vergleichbarem Durchschnittseinkommen, aber sehr unterschiedlicher Ausstattung an Parks, Stadtteilzentren und offenen Werkstätten', 'clue'],
                  ['zeigte sich dieser Schutzfaktor während extremer Hitzewellen', 'answer'],
                ],
              },
              {
                de: 'Angesichts knapper Gemeindehaushalte greifen fortschrittliche Städte inzwischen zu kreativen Instrumenten, um bezahlbare Treffpunkte dauerhaft zu sichern. Statt Erdgeschossflächen in Neubaugebieten dem freien Markt zu überlassen, verpflichten Bebauungspläne Investoren zunehmend zu gemeinnützigen Quoten. [22] Dadurch entstehen selbst in teuren Entwicklungsgebieten bezahlbare Räume für Repair-Cafés, Sprachkurse oder ehrenamtliche Hausaufgabenhilfe.',
                marks: [
                  ['verpflichten Bebauungspläne Investoren zunehmend zu gemeinnützigen Quoten', 'clue'],
                  ['Dadurch entstehen selbst in teuren Entwicklungsgebieten bezahlbare Räume', 'answer'],
                ],
              },
              {
                de: 'Dennoch warnen erfahrene Stadtplanerinnen davor, gesellschaftlichen Zusammenhalt allein architektonisch erzwingen zu wollen. Ein prächtig gestalteter Pavillon bleibt leer, wenn die Bevölkerung im Viertel das Gefühl hat, der Raum sei über ihre Köpfe hinweg verordnet worden. [23] Nur wenn Anwohnerinnen selbst mitbestimmen dürfen, welche Nutzungen vor ihrer Haustür entstehen, verwandelt sich bloße Betonfläche tatsächlich in gelebte Gemeinschaft.',
                marks: [
                  ['wenn die Bevölkerung im Viertel das Gefühl hat, der Raum sei über ihre Köpfe hinweg verordnet worden', 'clue'],
                  ['Nur wenn Anwohnerinnen selbst mitbestimmen dürfen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dort sitzen Studierende neben Rentnerinnen, während im Nebenraum Nähmaschinen, 3D-Drucker und kostenlose Beratungsangebote ohne jeden Kaufzwang genutzt werden.',
              },
              {
                key: 'b',
                de: 'An ihre Stelle treten zumeist Filialketten mit schnellem Durchlauf oder hochpreisige Konzeptgastronomie, die klar auf zahlungskräftige Laufkundschaft zielt.',
              },
              {
                key: 'c',
                de: 'Dauerhafte Akzeptanz wächst vielmehr dort, wo Kommunen lediglich verlässliche Rahmenbedingungen finanzieren und die tägliche Ausgestaltung gemeinsam mit lokalen Initiativen entwickeln.',
              },
              {
                key: 'd',
                de: 'So bewegen sich viele Großstädter im Alltag in sozial weitgehend homogenen Blasen, obwohl sie rein geografisch Tür an Tür mit völlig anderen Gruppen leben.',
              },
              {
                key: 'e',
                de: 'Ergänzend dazu kaufen kommunale Stiftungen gezielt leer stehende Ladenlokale auf und vermieten sie zu gedeckelten Konditionen an Nachbarschaftsvereine weiter.',
              },
              {
                key: 'f',
                de: 'Aus diesem Grund verlegen immer mehr internationale Konzerne ihre Europazentralen inzwischen wieder in weitläufige Gewerbegebiete am Stadtrand.',
              },
              {
                key: 'g',
                de: 'Dieser vom amerikanischen Soziologen Ray Oldenburg geprägte Begriff umfasst öffentlich zugängliche Treffpunkte wie Parks, Stadtbibliotheken, Märkte oder unkomplizierte Eckcafés.',
              },
              {
                key: 'h',
                de: 'Demgegenüber belegen historische Archivfunde, dass mittelalterliche Marktplätze noch keine elektrischen Straßenlaternen kannten.',
              },
              {
                key: 'i',
                de: 'Offiziell sollen solche baulichen Eingriffe Vandalismus eindämmen und das Übernachten Obdachloser im öffentlichen Raum verhindern.',
              },
              {
                key: 'j',
                de: 'Das Ergebnis fiel eindeutig aus: Wo frei zugängliche Treffpunkte intakt waren, berichteten Bewohner signifikant häufiger von gegenseitigem Vertrauen und schneller Hilfe im Notfall.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [16]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Begriffs-Rückverweis (Dieser … Begriff)',
              en: 'Term-definition hook (“Dieser … Begriff”)',
              ne: 'परिभाषा जोड्ने संकेत (“Dieser … Begriff”)',
            },
            evidence: 'Dichte sogenannter „Dritter Orte“ jenseits der eigenen Wohnung und des Arbeitsplatzes. [16] Genau dort entstehen jene flüchtigen, aber vertrauensbildenden Alltagskontakte',
            explain: {
              en: '“Dieser … Begriff” in g defines the term “Dritte Orte” just introduced before [16] (parks, libraries, markets, corner cafés), setting up “Genau dort” right after.',
              ne: 'वाक्य g को “Dieser … Begriff” ले [16] अघिको “Dritte Orte” शब्दको अर्थ खुलाउँछ र लगत्तै आउने “Genau dort” सँग ठ्याक्कै जोडिन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [17]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ersetzungs-Brücke (An ihre Stelle treten)',
              en: 'Replacement bridge (“An ihre Stelle treten”)',
              ne: 'प्रतिस्थापन जडान (“An ihre Stelle treten”)',
            },
            evidence: 'drängen inhabergeführte Eckkneipen, kleine Buchhandlungen und alteingesessene Cafés systematisch aus zentralen Lagen. [17] Wer in einem solchen Viertel heute zwei Stunden verweilen möchte, ohne ein teures Spezialgetränk zu bestellen',
            explain: {
              en: '“An ihre Stelle” in b points straight back to the displaced corner pubs, bookshops, and old cafés, introducing the expensive chains that explain “teures Spezialgetränk” right after.',
              ne: 'वाक्य b को “An ihre Stelle” विस्थापित साना क्याफे र किताब पसलतिर फर्कन्छ र त्यसपछिको “teures Spezialgetränk” सँग जोडिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [18]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'i',
            trapTag: {
              de: 'Zweck-vs.-Nebenwirkung-Kette (solche baulichen Eingriffe)',
              en: 'Official-goal vs. side-effect link',
              ne: 'औपचारिक उद्देश्य र वास्तविक असरको जडान',
            },
            evidence: 'abweisende Architektur – etwa Bänke mit harten Metallbügeln oder bewusst schmale Sitzkanten. [18] Auf den ersten Blick wirken die Plätze dadurch zwar aufgeräumter',
            explain: {
              en: '“Solche baulichen Eingriffe” in i refers directly to benches with metal dividers and narrow edges, giving the official rationale before the next sentence contrasts its exclusionary impact.',
              ne: 'वाक्य i को “solche baulichen Eingriffe” अघिल्लो फलामे बार भएका बेन्चसँग जोडिन्छ र आधिकारिक कारण दिएर अर्को वाक्यको नकारात्मक असरतिर लैजान्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [19]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Folge-Signal (So bewegen sich … in homogenen Blasen)',
              en: 'Consequence bridge (“So bewegen sich …”)',
              ne: 'परिणाम संकेत (“So bewegen sich …”)',
            },
            evidence: 'reduzieren jedoch unbewusst die Reibungspunkte mit fremden Lebenswelten. [19] Wer kaum noch zufällig Menschen mit anderem Einkommen, Alter oder biografischem Hintergrund begegnet',
            explain: {
              en: 'Sentence d draws the immediate consequence (“So bewegen sich … in sozial weitgehend homogenen Blasen”) of fewer digital-age encounters, leading straight into losing empathy across social lines.',
              ne: 'वाक्य d ले डिजिटल सुविधाले मान्छेलाई एउटै खाले सामाजिक घेरा (“homogenen Blasen”) मा सीमित पारेको परिणाम देखाएर अर्को वाक्यसँग जोड्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [20]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Orts- & Zusatz-Klammer (Dort … zudem)',
              en: 'Place-anchor + addition (“Dort …” → “zudem”)',
              ne: 'स्थान र थप जानकारीको जडान (“Dort” → “zudem”)',
            },
            evidence: 'verstehen sich ausdrücklich als konsumfreie Wohnzimmer für das gesamte Quartier. [20] Gerade in heißen Sommermonaten bieten sie zudem kostenlose klimatisierte Zufluchtsorte',
            explain: {
              en: '“Dort” in a vividly illustrates what happens inside those purchase-free library living rooms (students next to retirees, sewing machines, 3D printers), and “zudem” right after adds summer cooling.',
              ne: 'वाक्य a को “Dort” ले किनमेल बाध्यता नभएका आधुनिक पुस्तकालयभित्रको दृश्य देखाउँछ, अनि [20] पछिको “zudem” ले गर्मीमा शीतल आश्रयको थप भूमिका जोड्छ।',
            },
          },
          {
            num: 21,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [21]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'j',
            trapTag: {
              de: 'Studie-Ergebnis-Brücke (Das Ergebnis → dieser Schutzfaktor)',
              en: 'Study-to-result link (“Das Ergebnis” → “dieser Schutzfaktor”)',
              ne: 'अध्ययनबाट नतिजातिरको जडान (“Das Ergebnis”)',
            },
            evidence: 'Die Forschenden verglichen Quartiere mit vergleichbarem Durchschnittseinkommen, aber sehr unterschiedlicher Ausstattung … [21] Besonders deutlich zeigte sich dieser Schutzfaktor während extremer Hitzewellen',
            explain: {
              en: 'After introducing the twelve-district study, j supplies “Das Ergebnis fiel eindeutig aus” (mutual trust and quick emergency help), which explains “dieser Schutzfaktor” in the heatwave sentence right after.',
              ne: 'अध्ययनको तुलनापछि वाक्य j ले स्पष्ट नतिजा (आपसी विश्वास र आपत्कालीन मद्दत) दिन्छ, जसलाई अर्को वाक्यले “dieser Schutzfaktor” भनेर जोडेको छ।',
            },
          },
          {
            num: 22,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [22]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Ergänzungs-Signal (Ergänzend dazu → Dadurch)',
              en: 'Second-measure hook (“Ergänzend dazu” → “Dadurch”)',
              ne: 'दोस्रो उपाय जोड्ने कडी (“Ergänzend dazu”)',
            },
            evidence: 'verpflichten Bebauungspläne Investoren zunehmend zu gemeinnützigen Quoten. [22] Dadurch entstehen selbst in teuren Entwicklungsgebieten bezahlbare Räume',
            explain: {
              en: 'Sentence e adds a second municipal policy tool (“Ergänzend dazu kaufen kommunale Stiftungen … Ladenlokale auf”), and “Dadurch” summarizes what both tools create.',
              ne: 'वाक्य e ले पहिलो नीतिको पूरक रूपमा नगरपालिकाको फाउन्डेसनले खाली सटर किनेर सस्तोमा भाडामा दिने दोस्रो उपाय थप्छ, जुन “Dadurch” सँग जोडिन्छ।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Welcher Satz (a–j) passt in Lücke [23]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
              { key: 'i', label: 'i', text: 'Satz i' },
              { key: 'j', label: 'j', text: 'Satz j' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Korrektur-Konnektor (vielmehr dort, wo …)',
              en: 'Contrastive-remedy hook (“vielmehr”)',
              ne: 'वैकल्पिक समाधान देखाउने शब्द (“vielmehr”)',
            },
            evidence: 'wenn die Bevölkerung im Viertel das Gefühl hat, der Raum sei über ihre Köpfe hinweg verordnet worden. [23] Nur wenn Anwohnerinnen selbst mitbestimmen dürfen',
            explain: {
              en: 'Sentence c flips top-down planning with “vielmehr”: lasting acceptance grows when cities fund reliable basics and co-design everyday use with local initiatives, directly setting up “Nur wenn Anwohnerinnen selbst mitbestimmen dürfen”.',
              ne: 'माथिबाट लादिएको योजनाको विपरीत वाक्य c ले “vielmehr” भन्दै स्थानीय पहलसँग मिलेर विकास गर्दा मात्र स्वीकार्यता बढ्छ भन्छ, जुन अन्तिम वाक्यसँग मिल्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Standpunkte verorten (4 Fachtexte a–d · 7 Aufgaben: 24–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Standpunkte verorten',
        suggestedMin: 15,
        directionsDe:
          'Sie lesen vier fachliche Stellungnahmen (a–d) zur Frage, wie wissenschaftliche Integrität im Zeitalter generativer KI und hohen Publikationsdrucks gesichert werden kann. Ordnen Sie jede Aussage (24–30) dem passenden Text (a, b, c oder d) zu. Die Texte können mehrfach gewählt werden.',
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Fachtexte (a–d)',
            cards: [
              {
                key: 'a',
                title: 'Prof. Dr. Miriam Feldmann',
                meta: 'Wissenschaftssoziologie · Zürich',
                de: 'In der aktuellen Aufregung über generative Sprachmodelle wird leicht übersehen, dass akademisches Fehlverhalten kein plötzliches Technikproblem ist. Lange bevor erste Textgeneratoren aufkamen, erzeugten befristete Kettenverträge, knappe Drittmittel und die Fixierung auf Zitationskennzahlen wie den Impact-Faktor einen enormen Druck, möglichst rasch spektakuläre Artikel vorzulegen. KI-Werkzeuge verschärfen diese bestehende Schieflage bloß. Wer Integrität nachhaltig schützen will, muss deshalb an den Karriereanreizen ansetzen: Statt lange Publikationslisten abzuzählen, sollten Berufungskommissionen Bewerbende künftig anhand eines bewusst kleinen Portfolios ihrer fünf gehaltvollsten Arbeiten beurteilen – und dabei sorgfältige Methodik ausdrücklich höher gewichten als bloßes Tempo.',
                marks: [
                  ['dass akademisches Fehlverhalten kein plötzliches Technikproblem ist', 'answer'],
                  ['befristete Kettenverträge, knappe Drittmittel und die Fixierung auf Zitationskennzahlen', 'answer'],
                  ['anhand eines bewusst kleinen Portfolios ihrer fünf gehaltvollsten Arbeiten beurteilen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Dr. Lukas Bergner',
                meta: 'Open-Science-Beauftragter · Berlin',
                de: 'Viele Hochschulen reagieren auf KI-gestütztes Schreiben reflexhaft mit dem Einkauf teurer Prüfsoftware, die maschinell erzeugte Absätze entlarven soll. Aus technischer Sicht halte ich dieses Wettrüsten für aussichtslos: Jede neue Modellgeneration unterläuft bestehende Erkennungsprogramme binnen weniger Monate, während zugleich fehlerhafte Verdachtsmeldungen vor allem nicht-muttersprachliche Forschende ungerecht treffen. Wirksamer als nachträgliche Kontrolle ist radikale Nachvollziehbarkeit von Beginn an. Fachzeitschriften sollten verpflichtend verlangen, dass neben Rohdaten und ausführbarem Analysecode auch jedes eingesetzte KI-Werkzeug samt den verwendeten Eingabeaufforderungen offen dokumentiert wird.',
                marks: [
                  ['halte ich dieses Wettrüsten für aussichtslos: Jede neue Modellgeneration unterläuft bestehende Erkennungsprogramme binnen weniger Monate', 'answer'],
                  ['fehlerhafte Verdachtsmeldungen vor allem nicht-muttersprachliche Forschende ungerecht treffen', 'clue'],
                  ['neben Rohdaten und ausführbarem Analysecode auch jedes eingesetzte KI-Werkzeug samt den verwendeten Eingabeaufforderungen offen dokumentiert wird', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Prof. Dr. Nadia Al-Mansoor',
                meta: 'Forschungsethik & Hochschuldidaktik · Wien',
                de: 'Wenn über wissenschaftliche Redlichkeit diskutiert wird, dominieren rasch Rufe nach schärferen Sanktionen, öffentlichen Sperrlisten und härteren Prüfungsordnungen. Dabei verkennt eine reine Strafkultur, wie viele Verstöße in frühen Qualifikationsphasen aus schierer Unsicherheit entstehen – insbesondere bei internationalen Promovierenden, die sich erst in ungewohnte Zitierkonventionen einarbeiten müssen. Wer ehrliche Fehler sofort mit Rufschädigung bedroht, erreicht genau das Gegenteil von Transparenz: Nachwuchskräfte verbergen zweifelhafte Messreihen aus Angst vor dem Abbruch ihrer Laufbahn. Entscheidend sind deshalb verlässliche Betreuung, frühzeitige Methodenseminare und geschützte Anlaufstellen, an denen Zweifelsfälle sanktionsfrei geklärt werden können.',
                marks: [
                  ['verkennt eine reine Strafkultur, wie viele Verstöße in frühen Qualifikationsphasen aus schierer Unsicherheit entstehen', 'clue'],
                  ['Wer ehrliche Fehler sofort mit Rufschädigung bedroht, erreicht genau das Gegenteil von Transparenz: Nachwuchskräfte verbergen zweifelhafte Messreihen', 'answer'],
                  ['geschützte Anlaufstellen, an denen Zweifelsfälle sanktionsfrei geklärt werden können', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Dr. Christoph Hagen',
                meta: 'Chefredakteur · Fachzeitschrift Empirische Sozialforschung',
                de: 'Trotz berechtigter Kritik bleibt das doppelt verblindete Peer-Review-Verfahren nach meiner Überzeugung der verlässlichste Qualitätsfilter der Wissenschaft – allerdings stößt es im bisherigen Ehrenamtsmodell an seine Belastungsgrenze. Immer häufiger lehnen qualifizierte Fachleute Gutachten ab, weil sie neben Lehre und Projektleitung schlicht keine Zeit finden, komplexe Manuskripte gründlich zu prüfen. Verlage und Hochschulen müssen diese Kernarbeit endlich strukturell anerkennen, etwa durch spürbare Lehrdeputatsentlastungen oder angemessene Honorare. Bei besonders einflussreichen Studien sollte zudem vor der Drucklegung standardmäßig eine unabhängige statistische Nachprüfung der Berechnungen erfolgen.',
                marks: [
                  ['stößt es im bisherigen Ehrenamtsmodell an seine Belastungsgrenze', 'clue'],
                  ['durch spürbare Lehrdeputatsentlastungen oder angemessene Honorare', 'answer'],
                  ['vor der Drucklegung standardmäßig eine unabhängige statistische Nachprüfung der Berechnungen erfolgen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 24,
            format: 'match',
            prompt: 'Welcher Text bezweifelt, dass automatisierte Erkennungssoftware langfristig mit neuen KI-Textgeneratoren Schritt halten kann?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'KI-Stichwort-Falle (a vs. b)',
              en: 'Shared AI-keyword trap (a vs. b)',
              ne: 'AI शब्द दोहोरिने जाल (a बनाम b)',
            },
            evidence: 'Aus technischer Sicht halte ich dieses Wettrüsten für aussichtslos: Jede neue Modellgeneration unterläuft bestehende Erkennungsprogramme binnen weniger Monate',
            explain: {
              en: 'Both a and b mention AI, yet only Dr. Bergner (b) specifically evaluates detection software and calls the arms race hopeless because newer models bypass detectors within months.',
              ne: 'a र b दुवैमा AI को चर्चा छ, तर पत्ता लगाउने सफ्टवेयर केही महिनामै पछि पर्छ र यो दौड निरर्थक छ भन्ने तर्क Dr. Bergner (b) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Welcher Text warnt davor, dass eine zu strenge Bestrafungspraxis junge Forschende davon abhält, Irrtümer früh offenzulegen?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kontraproduktive-Strafkultur',
              en: 'Backfiring-punishment argument',
              ne: 'कडा सजायले उल्टो असर पार्ने तर्क',
            },
            evidence: 'Wer ehrliche Fehler sofort mit Rufschädigung bedroht, erreicht genau das Gegenteil von Transparenz: Nachwuchskräfte verbergen zweifelhafte Messreihen aus Angst vor dem Abbruch ihrer Laufbahn.',
            explain: {
              en: 'Prof. Al-Mansoor (c) warns that punitive rules scare early-career scholars into hiding doubtful data instead of clarifying honest mistakes openly.',
              ne: 'Prof. Al-Mansoor (c) ले कडा सजाय र बदनामीको डरले नयाँ अनुसन्धानकर्ताले गल्ती सुधार्नुको सट्टा शंकास्पद डाटा लुकाउने चेतावनी दिएकी छिन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Welcher Text sieht die Hauptursache für wissenschaftliche Abkürzungen nicht in neuer Software, sondern in karrierebezogenen Bewertungskennzahlen?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ursachen-Verlagerung (Technik → Kennzahlen)',
              en: 'Root-cause distinction (software vs. metrics)',
              ne: 'मूल कारण छुट्ट्याउने जाल (प्रविधि बनाम मूल्याङ्कन प्रणाली)',
            },
            evidence: 'dass akademisches Fehlverhalten kein plötzliches Technikproblem ist. Lange bevor erste Textgeneratoren aufkamen, erzeugten befristete Kettenverträge, knappe Drittmittel und die Fixierung auf Zitationskennzahlen … einen enormen Druck',
            explain: {
              en: 'Prof. Feldmann (a) argues misconduct predates AI tools and stems chiefly from short-term contracts, grant pressure, and obsession with citation metrics like the impact factor.',
              ne: 'Prof. Feldmann (a) का अनुसार समस्या प्रविधि होइन, अस्थायी करार, अनुदानको दबाब र इम्प्याक्ट फ्याक्टरजस्ता सूचकको पछि लाग्ने संस्कृति हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Welcher Text schlägt vor, wissenschaftliche Gutachtertätigkeit künftig finanziell zu vergüten oder auf die Lehrverpflichtung anzurechnen?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Fachwort-Paraphrase (Lehrdeputatsentlastungen)',
              en: 'Academic-term paraphrase (“Lehrdeputatsentlastungen”)',
              ne: 'प्राज्ञिक शब्दको अर्थ (“Lehrdeputatsentlastungen”)',
            },
            evidence: 'Verlage und Hochschulen müssen diese Kernarbeit endlich strukturell anerkennen, etwa durch spürbare Lehrdeputatsentlastungen oder angemessene Honorare.',
            explain: {
              en: 'Dr. Hagen (d) says volunteer peer review is overloaded and proposes recognizing it through teaching-load reductions (“Lehrdeputatsentlastungen”) or fair fees (“Honorare”).',
              ne: 'Dr. Hagen (d) ले स्वयंसेवी पियर-रिभ्युमा चाप बढेकाले पढाउने भार घटाएर वा उचित पारिश्रमिक दिएर मूल्याङ्कन गरिनुपर्छ भन्छन्।',
            },
          },
          {
            num: 28,
            format: 'match',
            prompt: 'Welcher Text fordert von Fachzeitschriften, neben ausführbarem Code auch konkrete KI-Eingaben offenlegen zu lassen?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitschriften-Stichwort-Falle (b vs. d)',
              en: 'Journal-role overlap trap (b vs. d)',
              ne: 'जर्नल शब्द दोहोरिने जाल (b बनाम d)',
            },
            evidence: 'Fachzeitschriften sollten verpflichtend verlangen, dass neben Rohdaten und ausführbarem Analysecode auch jedes eingesetzte KI-Werkzeug samt den verwendeten Eingabeaufforderungen offen dokumentiert wird.',
            explain: {
              en: 'Dr. Hagen (d) is a journal editor, which makes d a tempting decoy, yet Dr. Bergner (b) is the one demanding mandatory open code plus full disclosure of AI tools and prompts (“Eingabeaufforderungen”).',
              ne: 'Dr. Hagen (d) जर्नल सम्पादक भएकाले झुक्किन सकिन्छ, तर कोड र AI प्रम्प्ट (“Eingabeaufforderungen”) खुला राख्नुपर्ने माग Dr. Bergner (b) को हो।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welcher Text plädiert dafür, bei der Besetzung von Professuren nur noch eine eng begrenzte Auswahl der wichtigsten Publikationen heranzuziehen?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Berufungs-Reform (Portfolio statt Liste)',
              en: 'Hiring-reform match (“fünf gehaltvollsten Arbeiten”)',
              ne: 'नियुक्ति सुधार मिलान (सूचीको सट्टा ५ उत्कृष्ट काम)',
            },
            evidence: 'Statt lange Publikationslisten abzuzählen, sollten Berufungskommissionen Bewerbende künftig anhand eines bewusst kleinen Portfolios ihrer fünf gehaltvollsten Arbeiten beurteilen',
            explain: {
              en: 'Prof. Feldmann (a) proposes replacing long publication counts in hiring committees (“Berufungskommissionen”) with a curated portfolio of five substantive works.',
              ne: 'Prof. Feldmann (a) ले नियुक्ति समितिले लामो लेख सूची गन्नुको सट्टा ५ वटा सबैभन्दा गुणस्तरीय कामको पोर्टफोलियो हेर्नुपर्छ भनेकी छिन्।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welcher Text empfiehlt bei besonders einflussreichen Manuskripten eine zusätzliche unabhängige Überprüfung der statistischen Auswertung vor der Veröffentlichung?',
            options: [
              { key: 'a', label: 'a', text: 'Text a · Prof. Feldmann' },
              { key: 'b', label: 'b', text: 'Text b · Dr. Bergner' },
              { key: 'c', label: 'c', text: 'Text c · Prof. Al-Mansoor' },
              { key: 'd', label: 'd', text: 'Text d · Dr. Hagen' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Daten-vs.-Statistikprüfung-Falle (b vs. d)',
              en: 'Open-data vs. pre-print audit trap (b vs. d)',
              ne: 'ओपन-डाटा बनाम छपाइअघिको तथ्याङ्कीय जाँच जाल',
            },
            evidence: 'Bei besonders einflussreichen Studien sollte zudem vor der Drucklegung standardmäßig eine unabhängige statistische Nachprüfung der Berechnungen erfolgen.',
            explain: {
              en: 'While Dr. Bergner (b) asks authors to publish raw data and code openly, Dr. Hagen (d) specifically recommends an independent statistical check before high-impact manuscripts go to print (“vor der Drucklegung”).',
              ne: 'Dr. Bergner (b) ले कच्चा डाटा खुला राख्न भन्छन्, तर प्रभावशाली लेख छापिनुअघि स्वतन्त्र तथ्याङ्कीय पुनर्जाँच गर्ने सुझाव Dr. Hagen (d) को हो।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SCHREIBEN · 75 Minuten · 2 Aufgaben (60 + 40 = 100 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Stellungnahme / Essay (~230 Wörter · 60 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'essay',
        title: 'Stellungnahme / Essay',
        suggestedMin: 50,
        targetWords: 230,
        minWordsKillSwitch: 115,
        pointsLabel: '60 Punkte',
        register: 'neutral',
        directionsDe:
          'Sie schreiben für ein gesellschaftswissenschaftliches Debattenportal eine ausführliche Stellungnahme zum Thema „Sanfte Steuerung statt Verbote? Wie sinnvoll ist staatliches Nudging in der Klimapolitik?“. Gehen Sie in einem kohärenten, argumentativ aufgebauten Text auf alle vier Inhaltspunkte ein. Schreiben Sie mindestens 230 Wörter.',
        bullets: [
          {
            de: 'Legen Sie dar, warum klassische Informationskampagnen allein oft nicht ausreichen, um klimafreundliches Alltagshandeln zu erreichen.',
            en: 'Explain why classic awareness campaigns alone often fail to shift everyday climate behavior.',
            ne: 'केवल जनचेतना अभियान मात्र किन दैनिक जलवायुमैत्री बानी बदल्न पर्याप्त हुँदैनन् स्पष्ट पार्नुहोस्।',
          },
          {
            de: 'Erläutern Sie anhand mindestens eines konkreten Beispiels, wie staatliche Entscheidungshilfen („Nudges“) wirken und welche Stärken sie haben.',
            en: 'Illustrate with at least one concrete example how public nudges work and what strengths they offer.',
            ne: 'कम्तीमा एउटा ठोस उदाहरणसहित सरकारी निर्णय-सहयोग (“Nudges”) ले कसरी काम गर्छ र यसका सबल पक्ष के हुन् खुलाउनुहोस्।',
          },
          {
            de: 'Diskutieren Sie kritisch mögliche ethische Grenzen sowie praktische Schwächen dieser Steuerungsform.',
            en: 'Critically weigh ethical limits as well as practical weaknesses of this policy approach.',
            ne: 'यस तरिकाका नैतिक सीमा र व्यावहारिक कमजोरीमाथि आलोचनात्मक चर्चा गर्नुहोस्।',
          },
          {
            de: 'Formulieren Sie abschließend einen differenzierten eigenen Standpunkt zum sinnvollen Zusammenspiel von Nudging und verbindlichen Gesetzen.',
            en: 'Close with a balanced stance on how nudging and binding laws should work together.',
            ne: 'अन्त्यमा नरम प्रोत्साहन र बाध्यकारी कानुनबीच कस्तो सन्तुलन उचित हुन्छ भन्ने आफ्नो स्पष्ट धारणा राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (Inhalt)',
            en: 'All 4 bullets developed with analytical depth, concrete examples, and clear counter-arguments. Falling below 115 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा गहिरो विश्लेषण, ठोस उदाहरण र प्रतिवादसहित लेखिनुपर्छ। ११५ शब्दभन्दा कम भए सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Textaufbau & Kohärenz',
            en: 'Tight C1 flow across 4–5 paragraphs with smooth linking (“Zwar … dennoch”, “Dem steht jedoch entgegen”, “Abschließend lässt sich festhalten”).',
            ne: '४–५ अनुच्छेदमा कसिलो C1 प्रवाह र उच्चस्तरीय संयोजक (“Zwar … dennoch”, “Dem steht jedoch entgegen”) को प्रयोग।',
          },
          {
            criterion: 'Sprachliche Angemessenheit (C1)',
            en: 'Varied C1 phrasing (fixed verb phrases like “Rechnung tragen”, extended modifier phrases, balanced hedging) instead of casual everyday repetitions.',
            ne: 'साधारण शब्द नदोहोर्‍याई C1 स्तरको औपचारिक शब्दावली, सन्तुलित तर्क र सफा वाक्य संरचना।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate subordinate clause word order, passive alternatives (“lässt sich …”), gender/case agreement, and clean post-1996 spelling (`ß`/`ss`).',
            ne: 'शुद्ध सहायक वाक्य क्रम, प्यासिभ विकल्प (“lässt sich …”), सही लिङ्ग/कारक र शुद्ध हिज्जे (`ß`/`ss`)।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der klimapolitischen Debatte wächst seit Jahren die Ernüchterung über klassische Aufklärungsplakate und Informationsbroschüren. Obwohl die große Mehrheit der Bevölkerung den Handlungsbedarf beim Klimaschutz grundsätzlich anerkennt, klafft zwischen dieser Einsicht und dem alltäglichen Verhalten eine hartnäckige Lücke. Im hektischen Alltag dominieren Routine, Zeitknappheit und Bequemlichkeit; abstrakte Appelle verpuffen daher rasch, wenn klimafreundliche Optionen mit zusätzlichem Aufwand verbunden sind.

Vor diesem Hintergrund gewinnen verhaltensökonomische Entscheidungshilfen, sogenannte Nudges, zunehmend an Attraktivität. Ein eindrückliches Beispiel sind kommunale Energieversorger, die Haushalte standardmäßig einem geprüften Ökostromtarif zuordnen, den Kundinnen jedoch jederzeit kostenfrei und mit wenigen Klicks abwählen können. Ebenso wirksam zeigen sich in öffentlichen Kantinen übersichtlich platzierte vegetarische Tagesgerichte an prominenter Position. Der zentrale Vorteil solcher Maßnahmen liegt darin, dass sie die formale Wahlfreiheit unangetastet lassen, kaum bürokratische Konflikte auslösen und dennoch messbar hohe Wirkungen entfalten.

Gleichwohl darf dieser Ansatz nicht unkritisch als politische Wunderwaffe verklärt werden. Aus ethischer Sicht droht die Grenze zur unzulässigen Bevormundung zu verschwimmen, sobald staatliche Stellen psychologische Trägheit verdeckt ausnutzen, ohne das eigene Ziel transparent zu machen. Hinzu kommt ein gewichtiges strukturelles Defizit: Durch sanfte Voreinstellungen allein lassen sich weder veraltete Stromnetze modernisieren noch der industrielle Ausstoß wirksam senken. Wer Nudging als bequemen Ersatz für unpopuläre Reformen missbraucht, verschleppt notwendige Entscheidungen.

Abschließend lässt sich daher festhalten, dass staatliches Nudging ein sinnvolles Ergänzungsinstrument darstellt – vorausgesetzt, es bleibt offen erkennbar, demokratisch legitimiert und jederzeit leicht umkehrbar. Seine eigentliche Stärke entfaltet es jedoch erst im Zusammenspiel mit verbindlichen gesetzlichen Leitplanken, verlässlicher Infrastruktur und klaren CO2-Preisen.`,
          marks: [
            ['klafft zwischen dieser Einsicht und dem alltäglichen Verhalten eine hartnäckige Lücke', 'answer'],
            ['kommunale Energieversorger, die Haushalte standardmäßig einem geprüften Ökostromtarif zuordnen, den Kundinnen jedoch jederzeit kostenfrei und mit wenigen Klicks abwählen können', 'answer'],
            ['dass sie die formale Wahlfreiheit unangetastet lassen', 'clue'],
            ['Gleichwohl darf dieser Ansatz nicht unkritisch als politische Wunderwaffe verklärt werden', 'clue'],
            ['droht die Grenze zur unzulässigen Bevormundung zu verschwimmen, sobald staatliche Stellen psychologische Trägheit verdeckt ausnutzen', 'answer'],
            ['Durch sanfte Voreinstellungen allein lassen sich weder veraltete Stromnetze modernisieren noch der industrielle Ausstoß wirksam senken', 'answer'],
            ['Abschließend lässt sich daher festhalten, dass staatliches Nudging ein sinnvolles Ergänzungsinstrument darstellt', 'clue'],
            ['erst im Zusammenspiel mit verbindlichen gesetzlichen Leitplanken, verlässlicher Infrastruktur und klaren CO2-Preisen', 'answer'],
          ],
          why: {
            en: '243 words. Hits every bullet at true C1 depth: explains the attitude-behavior gap, gives two concrete public nudges (default green electricity + canteen layout), critiques both ethics (hidden paternalism) and structural limits (grids/industry), and closes with a crisp, well-reasoned synthesis.',
            ne: '२४३ शब्द। चारै बुँदामा गहिरो C1 विश्लेषण छ: ज्ञान र बानीबीचको खाडल, दुई ठोस उदाहरण (स्वतः हरित बिजुली र क्यान्टिन), नैतिक तथा संरचनागत सीमा, र अन्त्यमा कानुनसँगको सन्तुलित निष्कर्ष।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Heute reden viele Politiker über Klimaschutz und Nudging. Ich finde, dass Informationskampagnen oft nicht genug sind, weil die Menschen im Alltag wenig Zeit haben und alte Gewohnheiten schwer ändern können.

Deshalb nutzen manche Städte jetzt Nudging. Zum Beispiel stellen Kantinen das vegetarische Essen nach vorne, damit mehr Leute es kaufen. Das ist gut, weil es nichts verbietet und die Menschen selbst entscheiden dürfen.

Auf der anderen Seite gibt es auch Kritik. Manche Leute sagen, der Staat manipuliert die Bürger damit. Das stimmt manchmal, wenn man es nicht deutlich sagt. Außerdem reicht Nudging nicht für alle großen Klimaprobleme aus.

Zusammenfassend denke ich, dass Nudging eine ganz gute Idee ist. Aber der Staat braucht trotzdem auch Gesetze, weil nur mit sanften Tipps das Klima nicht gerettet wird.`,
          marks: [
            ['Ich finde, dass Informationskampagnen oft nicht genug sind', 'trap'],
            ['Das ist gut, weil es nichts verbietet', 'trap'],
            ['Das stimmt manchmal, wenn man es nicht deutlich sagt', 'trap'],
            ['Außerdem reicht Nudging nicht für alle großen Klimaprobleme aus', 'clue'],
            ['eine ganz gute Idee ist', 'trap'],
          ],
          why: {
            en: 'Only 125 words (well short of the 230-word C1 target). Uses B1/B2 wording (“ganz gute Idee”, “das ist gut”, “viele Politiker”), barely develops the ethical critique or structural limits, and lacks strong academic transitions.',
            ne: 'जम्मा १२५ शब्द (२३० को C1 लक्ष्यभन्दा निकै कम)। शब्द छनोट B1/B2 स्तरमै सीमित छ (“ganz gute Idee”, “das ist gut”), नैतिक र संरचनागत आलोचना सतही छ र C1 संयोजक कमजोर छन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 tight blocks (~60w each)', ne: '१. चार कसिलो अनुच्छेद (~६० शब्द)' },
            en: 'Map each prompt bullet to one paragraph (Gap → Example & strengths → Ethical + practical limits → Nuanced verdict) to land cleanly around 240–260 words.',
            ne: 'हरेक बुँदालाई एउटा ~६० शब्दको अनुच्छेदमा बाँड्नुहोस् ताकि २४०–२६० शब्द सहजै र तर्कसंगत रूपमा पुगोस्।',
          },
          {
            label: { en: '2. Upgrade B2 fillers to C1', ne: '२. C1 स्तरको भाषा छान्नुहोस्' },
            en: 'Swap “Ich finde das gut / schlecht” for neutral academic framing: “Vor diesem Hintergrund …”, “Gleichwohl …”, “Abschließend lässt sich festhalten, dass …”.',
            ne: '“Ich finde das gut” को सट्टा “Vor diesem Hintergrund …”, “Gleichwohl …”, “Abschließend lässt sich festhalten …” चलाउनुहोस्।',
          },
          {
            label: { en: '3. Audit both sides of Bullet 3', ne: '३. दोहोरो आलोचना नछुटाउनुहोस्' },
            en: 'Notice Bullet 3 asks for BOTH ethical limits AND practical weaknesses — covering only one half caps your content score.',
            ne: 'बुँदा ३ ले नैतिक सीमा र व्यावहारिक कमजोरी दुवै मागेको छ — एउटा मात्र लेख्दा विषयवस्तुको अंक घट्छ।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Korrespondenz (~120 Wörter · 40 Punkte)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'email',
        title: 'Formelle Korrespondenz',
        suggestedMin: 25,
        targetWords: 120,
        minWordsKillSwitch: 60,
        pointsLabel: '40 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie arbeiten als wissenschaftliche Mitarbeiterin an einer Fakultät für Sozialwissenschaften und vertreten den Mittelbau im Fachbereich. In letzter Zeit kommt es bei Master- und Promotionsarbeiten häufiger zu Unsicherheiten über den erlaubten Einsatz von KI-Werkzeugen zur Sprachkorrektur und Datenauswertung. Schreiben Sie eine formelle E-Mail an die Vorsitzende der Kommission für gute wissenschaftliche Praxis, Frau Prof. Dr. Meinhardt. Berücksichtigen Sie alle vier Punkte (ca. 120 Wörter).',
        bullets: [
          {
            de: 'Schildern Sie kurz die aktuelle Unsicherheit unter Masterstudierenden und Promovierenden in Ihrem Fachbereich.',
            en: 'Briefly describe the current uncertainty among master’s and doctoral researchers in your department.',
            ne: 'आफ्नो विभागका मास्टर्स र पीएचडी विद्यार्थीबीच देखिएको हालको अन्योल छोटकरीमा खुलाउनुहोस्।',
          },
          {
            de: 'Erklären Sie, welche negativen Folgen das Fehlen klarer fakultätsweiter Vorgaben bereits hat.',
            en: 'Explain what negative consequences the lack of clear faculty-wide rules is already causing.',
            ne: 'विभागभरि स्पष्ट नियम नहुँदा अहिले नै के नकारात्मक असर परिरहेको छ बताउनुहोस्।',
          },
          {
            de: 'Unterbreiten Sie zwei konkrete Vorschläge für transparente Dokumentationsregeln oder Begleitangebote.',
            en: 'Put forward two concrete proposals for transparent disclosure rules or guidance sessions.',
            ne: 'पारदर्शी कागजात नियम वा मार्गदर्शन कार्यशालाका लागि दुई ठोस सुझाव दिनुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um eine Rückmeldung sowie ein kurzes Abstimmungsgespräch vor der nächsten Kommissionssitzung.',
            en: 'Politely ask for feedback and a brief planning meeting before the next committee session.',
            ne: 'अर्को समितिको बैठकअघि सल्लाह र छोटो भेटको समयका लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (Inhalt)',
            en: 'All 4 bullets addressed concretely (uncertainty, current consequences, TWO clear proposals, feedback + meeting before next session). Under 60 words = 0 points.',
            ne: 'चारै बुँदा ठोस रूपमा समेटिनुपर्छ (अन्योल, असर, दुई स्पष्ट सुझाव, बैठकअघिको भेट अनुरोध)। ६० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Register & Höflichkeit',
            en: 'Consistent formal academic “Sie” register with full academic title (“Sehr geehrte Frau Prof. Dr. Meinhardt,”), precise subject line, and respectful Konjunktiv II.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक “Sie” शैली, पूरा प्राज्ञिक उपाधि (“Frau Prof. Dr. Meinhardt”) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Textaufbau & Kohärenz',
            en: 'Crisp professional email layout: Betreff → Anrede → Situation & Impact → Two structured proposals → Polite call to action → Grußformel.',
            ne: 'सफा औपचारिक इमेल संरचना: Betreff → सम्बोधन → समस्या र असर → दुई सुझाव → भेट अनुरोध → बिदाइ।',
          },
          {
            criterion: 'Wortschatz & Korrektheit',
            en: 'Precise academic administration phrasing (“einheitliche Handreichung”, “Eigenständigkeitserklärung”, “kurzfristige Rücksprache”) and clean grammar.',
            ne: 'औपचारिक प्रशासनिक शब्दावली (“einheitliche Handreichung”, “Eigenständigkeitserklärung”) र शुद्ध व्याकरण।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Anregung zu einheitlichen Transparenzregeln für KI-Werkzeuge im Fachbereich

Sehr geehrte Frau Prof. Dr. Meinhardt,

in meiner Funktion als Mittelbauvertreterin möchte ich ein drängendes Anliegen aus unserem Fachbereich an Sie herantragen. Bei Master- und Promotionsarbeiten herrscht derzeit erhebliche Unsicherheit darüber, in welchem Umfang KI-gestützte Programme für sprachliches Lektorat oder zur Fehlersuche in Statistikskripten zulässig sind.

Da bislang keine einheitliche fakultätsweite Vorgabe vorliegt, bewerten einzelne Lehrstühle identische Hilfsmittel höchst unterschiedlich. Dies verunsichert insbesondere internationale Promovierende und birgt das Risiko unbeabsichtigter Regelverstöße.

Ich möchte daher zwei praxisnahe Maßnahmen anregen: Zum einen schlage ich ein standardisiertes Offenlegungsformular als Anhang zur Eigenständigkeitserklärung vor, in dem genutzte Werkzeuge und Zweck präzise benannt werden. Zum anderen ließe sich zu Semesterbeginn ein kurzer gemeinsamer Leitfaden-Workshop mit konkreten Fallbeispielen anbieten.

Über Ihre Einschätzung sowie die Möglichkeit zu einem kurzen Abstimmungsgespräch vor der kommenden Kommissionssitzung wäre ich Ihnen sehr dankbar.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Anregung zu einheitlichen Transparenzregeln für KI-Werkzeuge im Fachbereich', 'clue'],
            ['Sehr geehrte Frau Prof. Dr. Meinhardt,', 'clue'],
            ['herrscht derzeit erhebliche Unsicherheit darüber, in welchem Umfang KI-gestützte Programme für sprachliches Lektorat oder zur Fehlersuche in Statistikskripten zulässig sind', 'answer'],
            ['bewerten einzelne Lehrstühle identische Hilfsmittel höchst unterschiedlich. Dies verunsichert insbesondere internationale Promovierende', 'answer'],
            ['ein standardisiertes Offenlegungsformular als Anhang zur Eigenständigkeitserklärung', 'answer'],
            ['ein kurzer gemeinsamer Leitfaden-Workshop mit konkreten Fallbeispielen', 'answer'],
            ['Über Ihre Einschätzung sowie die Möglichkeit zu einem kurzen Abstimmungsgespräch vor der kommenden Kommissionssitzung wäre ich Ihnen sehr dankbar', 'answer'],
          ],
          why: {
            en: '146 words. Perfect C1 academic email tone: sharp Betreff, full title, clear problem and consequence, TWO concrete proposals structured cleanly with “Zum einen … Zum anderen …”, polite Konjunktiv II closing, and formal signature by Lakshmi Shrestha.',
            ne: '१४६ शब्द। उत्कृष्ट C1 प्राज्ञिक इमेल शैली: स्पष्ट Betreff, पूरा उपाधि, समस्या र असरको सटीक बयान, “Zum einen … Zum anderen …” बाट दुई ठोस सुझाव, र विनम्र अन्त्य।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Liebe Frau Meinhardt,

ich schreibe Ihnen wegen KI an unserer Fakultät. Viele Studenten wissen im Moment gar nicht genau, ob sie Programme für Grammatik oder Daten benutzen dürfen oder nicht. Das ist ein Problem, weil es sehr verwirrend ist.

Ich denke, die Kommission sollte endlich eine neue Regel machen und allen eine E-Mail schicken. Können wir bald mal darüber reden?

Viele Grüße
Lakshmi`,
          marks: [
            ['Liebe Frau Meinhardt,', 'trap'],
            ['Das ist ein Problem, weil es sehr verwirrend ist.', 'trap'],
            ['endlich eine neue Regel machen', 'trap'],
            ['Können wir bald mal darüber reden?', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 63 words (barely above the 60-word kill switch). Drops Prof. Dr. title, uses casual “Liebe / Viele Grüße / bald mal”, gives only ONE vague suggestion instead of two concrete proposals, sounds pushy (“endlich”), and skips the specific consequences.',
            ne: 'जम्मा ६३ शब्द (६० को शून्य-अंक सीमाको एकदम नजिक)। Prof. Dr. उपाधि छुटेको छ, अनौपचारिक “Liebe / Viele Grüße” चलाइएको छ, दुई ठोस सुझावको सट्टा एउटै अस्पष्ट कुरा छ, र असर स्पष्ट छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Protect formal titles', ne: '१. औपचारिक उपाधि जोगाउनुहोस्' },
            en: 'In German academia, always write “Sehr geehrte Frau Prof. Dr. Meinhardt,” (lowercase next word!) and close with “Mit freundlichen Grüßen” + full name.',
            ne: 'जर्मन अकादमिक इमेलमा सधैँ “Sehr geehrte Frau Prof. Dr. Meinhardt,” (अल्पविरामपछि सानो अक्षर!) र पूरा नामसहित “Mit freundlichen Grüßen” लेख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost two proposals', ne: '२. दुई सुझाव स्पष्ट छुट्ट्याउनुहोस्' },
            en: 'Use “Zum einen … Zum anderen …” so the grader sees immediately that you delivered TWO distinct, concrete proposals.',
            ne: 'परीक्षकले दुवै सुझाव तुरुन्तै देख्ने गरी “Zum einen … Zum anderen …” को संरचना प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Soften requests with Konjunktiv II', ne: '३. Konjunktiv II ले विनम्रता देखाउनुहोस्' },
            en: 'Write “Ich möchte anregen …” and “Über ein kurzes Gespräch … wäre ich Ihnen sehr dankbar” instead of blunt imperatives or “endlich”.',
            ne: 'ठाडो आदेश वा “endlich” को सट्टा “Ich möchte anregen …” र “wäre ich Ihnen sehr dankbar” प्रयोग गर्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 20 Minuten Vorbereitung · 2 Teile (Vortrag + Diskussion)
  // ===========================================================================
  sprechen: {
    prepMin: 20,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag (ca. 5 Min. · 4 Strukturkarten · 5 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag (ca. 5 Min.)',
        cardType: 'prompt',
        prepMin: 20,
        speakMin: 5,
        modeLabel: {
          en: '5-min academic talk',
          ne: '५-मिनेट शैक्षिक प्रस्तुति',
        },
        directionsDe:
          'Halten Sie einen klar gegliederten, frei formulierten Vortrag (ca. 5 Minuten) zum Thema „Hitzefeste und soziale Großstädte: Wie lassen sich Klimaanpassung und bezahlbares Wohnen verbinden?“. Bearbeiten Sie alle vier Leitpunkte und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden. Sie haben 20 Minuten Vorbereitungszeit für Teil 1 und Teil 2 gemeinsam.',
        promptTitle: 'Thema: Hitzefeste und soziale Großstädte – Klimaanpassung und bezahlbares Wohnen verbinden',
        cards: [
          {
            head: '1. Ausgangslage & Relevanz',
            prompt: 'Erläutern Sie, weshalb städtische Hitzeinseln und knapper Wohnraum zugleich soziale Gerechtigkeitsfragen sind.',
            cue: 'Stichwörter: Versiegelung · Dachwohnungen · verwundbare Gruppen',
          },
          {
            head: '2. Konkrete Lösungsansätze',
            prompt: 'Stellen Sie mindestens zwei wirksame städtebauliche oder wohnungspolitische Maßnahmen genauer vor.',
            cue: 'z. B. Entsiegelung & Schwammstadt · gemeinnützige Genossenschaften',
          },
          {
            head: '3. Zielkonflikte & Risiken',
            prompt: 'Wägen Sie typische Konflikte ab (z. B. Nachverdichtung vs. Grünflächen, grüne Gentrifizierung durch Sanierungskosten).',
            cue: 'Einerseits … andererseits · soziale Verdrängung vermeiden',
          },
          {
            head: '4. Eigenes Fazit & Rückfragen',
            prompt: 'Formulieren Sie eine differenzierte Schlussfolgerung und reagieren Sie souverän auf kritische Nachfragen.',
            cue: 'Zusammenfassend plädiere ich dafür … · Vielen Dank, ich freue mich auf Ihre Fragen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Vielen Dank für deinen fundierten Vortrag! Du hast die Gefahr der grünen Gentrifizierung angesprochen. Wie können Kommunen denn konkret verhindern, dass energetische Sanierungen und neue Parks am Ende genau die ärmeren Mieterinnen aus dem Viertel verdrängen?',
            en: 'Thanks for your well-grounded talk! You mentioned the risk of green gentrification. How can cities concretely stop green retrofits and new parks from pushing lower-income tenants out of the neighborhood?',
            ne: 'तपाईंको गहन प्रस्तुतिको लागि धन्यवाद! तपाईंले हरित विस्थापन (grüne Gentrifizierung) को जोखिम बताउनुभयो। नयाँ पार्क र मर्मतपछि कम आय भएका भाडावाल नलखेटिऊन् भनेर नगरपालिकाले ठोस रूपमा के गर्न सक्छ?',
          },
          {
            speaker: 'Prüferin (Dr. Weber)',
            gender: 'female',
            de: 'Sollte der Klimaschutz im Zweifel Vorrang vor neuen Wohngebäuden auf innerstädtischen Grünflächen haben, oder sehen Sie Wege, beides gleichzeitig zu erreichen?',
            en: 'When push comes to shove, should climate protection take priority over building new apartments on inner-city green spaces, or do you see ways to achieve both at once?',
            ne: 'द्वन्द्वको स्थितिमा सहरभित्रको हरियो ठाउँ जोगाउन जलवायु संरक्षणलाई प्राथमिकता दिनुपर्छ कि नयाँ घर निर्माण र हरियाली दुवै सँगै लैजाने बाटो छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Sehr geehrte Prüfende, lieber Jonas, in meinem Vortrag möchte ich der Frage nachgehen, wie wachsende Großstädte gleichzeitig hitzefest und sozial bezahlbar bleiben können. Auf den ersten Blick wirken Klimaanpassung und Wohnungsbau oft wie Gegensätze, doch tatsächlich hängen beide eng mit sozialer Gerechtigkeit zusammen. In dicht bebauten Innenstädten heizen versiegelte Flächen die Umgebung nachts erheblich auf – und am stärksten betroffen sind häufig Haushalte mit geringem Einkommen in schlecht gedämmten Wohnungen ohne Zugang zu privaten Gärten.',
            marks: [
              ['in meinem Vortrag möchte ich der Frage nachgehen', 'clue'],
              ['tatsächlich hängen beide eng mit sozialer Gerechtigkeit zusammen', 'answer'],
              ['am stärksten betroffen sind häufig Haushalte mit geringem Einkommen in schlecht gedämmten Wohnungen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Welche konkreten Instrumente stehen Kommunen also zur Verfügung? Erstens zeigt das Prinzip der sogenannten Schwammstadt große Wirkung: Durch entsiegelte Höfe, begrünte Dächer, Schattenbäume und offene Wasserflächen wird Regenwasser gespeichert und die Umgebungstemperatur spürbar gesenkt. Zweitens müssen Städte Flächenpolitik und Wohnungsbau neu denken – etwa durch die Aufstockung bestehender Supermärkte oder Bürogebäude in Holzbauweise sowie durch langfristige Vergabe kommunaler Grundstücke im Erbbaurecht an gemeinnützige Genossenschaften.',
            marks: [
              ['Prinzip der sogenannten Schwammstadt', 'answer'],
              ['Aufstockung bestehender Supermärkte oder Bürogebäude in Holzbauweise', 'answer'],
              ['Vergabe kommunaler Grundstücke im Erbbaurecht an gemeinnützige Genossenschaften', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Gleichwohl dürfen wir die erheblichen Zielkonflikte nicht verschweigen. Werden Grünflächen blindlings zugebaut, verlieren Viertel wichtige Kaltluftschneisen. Umgekehrt droht bei aufwendigen Klimasanierungen und neuen Parks das Phänomen der grünen Gentrifizierung: Die Wohnlage wird attraktiver, die Bodenpreise klettern und einkommensschwache Altbewohnerinnen können sich die Miete nicht mehr leisten. Zusammenfassend plädiere ich daher dafür, ökologische Aufwertung verbindlich an sozialen Mieterschutz zu koppeln – etwa über gestaffelte Förderzuschüsse, die an dauerhafte Mietpreisbindungen geknüpft sind. Vielen Dank für Ihre Aufmerksamkeit; ich freue mich nun auf Ihre Rückfragen.',
            marks: [
              ['Gleichwohl dürfen wir die erheblichen Zielkonflikte nicht verschweigen', 'clue'],
              ['das Phänomen der grünen Gentrifizierung', 'answer'],
              ['Zusammenfassend plädiere ich daher dafür, ökologische Aufwertung verbindlich an sozialen Mieterschutz zu koppeln', 'answer'],
              ['ich freue mich nun auf Ihre Rückfragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für die klare Gliederung! Wie können Kommunen denn ganz konkret verhindern, dass energetische Sanierungen und neue Parks am Ende ärmere Mieterinnen aus dem Viertel verdrängen?',
            marks: [
              ['dass energetische Sanierungen und neue Parks am Ende ärmere Mieterinnen aus dem Viertel verdrängen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Das berührt tatsächlich den Kern des Problems. Zwei Hebel greifen in der Praxis besonders gut: Zum einen können Städte sogenannte soziale Erhaltungssatzungen – oft Milieuschutz genannt – erlassen, die Luxusmodernisierungen begrenzen. Zum anderen sollten staatliche Sanierungszuschüsse so konstruiert sein, dass Vermieter nur dann hohe Fördermittel erhalten, wenn die Warmmiete nach dem Umbau weitgehend stabil bleibt. So kommt die eingesparte Heizenergie tatsächlich den Mieterinnen zugute, statt in höhere Renditen abzufließen.',
            marks: [
              ['Das berührt tatsächlich den Kern des Problems', 'clue'],
              ['soziale Erhaltungssatzungen – oft Milieuschutz genannt – erlassen, die Luxusmodernisierungen begrenzen', 'answer'],
              ['nur dann hohe Fördermittel erhalten, wenn die Warmmiete nach dem Umbau weitgehend stabil bleibt', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'At C1, examiners reward clear academic signposting (“Auf den ersten Blick …”, “Erstens … Zweitens …”, “Gleichwohl …”, “Zusammenfassend plädiere ich dafür …”), real analytical depth on trade-offs, and calm, well-structured spontaneous answers during Q&A without reading full sentences off notes.',
          ne: 'C1 मा परीक्षकले स्पष्ट शैक्षिक संरचना (“Auf den ersten Blick …”, “Gleichwohl …”, “Zusammenfassend …”), द्वन्द्व र समाधानको गहिरो विश्लेषण, र नोट नपढी स्वाभाविक रूपमा प्रश्नोत्तर सम्हाल्ने क्षमतामा उच्च अंक दिन्छन्।',
        },
        protocol: [
          {
            label: { en: '1. Split 20m prep (12m + 8m)', ne: '१. २० मिनेट तयारी बाँड्नुहोस् (१२+८)' },
            en: 'Use 12 minutes to draft keyword clusters and 2 concrete examples for Teil 1, leaving 8 solid minutes for Teil 2 debate prep.',
            ne: '२० मिनेटमध्ये १२ मिनेट भाग १ का मुख्य शब्द र २ उदाहरण तयार गर्न र ८ मिनेट भाग २ को बहसका लागि छुट्याउनुहोस्।',
          },
          {
            label: { en: '2. Name a real trade-off', ne: '२. वास्तविक द्वन्द्व खुलाउनुहोस्' },
            en: 'C1 talks must go beyond a pros/cons list — explicitly analyze a structural conflict like green gentrification or densification vs. urban cooling.',
            ne: 'C1 प्रस्तुति सामान्य फाइदा–बेफाइदाभन्दा माथि हुनुपर्छ — हरित विस्थापन वा हरियाली बनाम घर निर्माणको द्वन्द्व प्रस्ट विश्लेषण गर्नुहोस्।',
          },
          {
            label: { en: '3. Answer Q&A in two steps', ne: '३. प्रश्नोत्तर दुई चरणमा दिनुहोस्' },
            en: 'Acknowledge the question (“Das berührt den Kern des Problems”), then deliver 2 crisp mechanisms instead of rambling.',
            ne: 'पहिला प्रश्नको मर्म स्वीकार्नुहोस् (“Das berührt den Kern …”) अनि लामो नतन्काई २ ठोस उपाय बताउनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (ca. 5 Min. · 6 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Diskussion (ca. 5 Min.)',
        cardType: 'debate',
        prepMin: 20,
        speakMin: 5,
        modeLabel: {
          en: 'Complex debate',
          ne: 'गहन बहस',
        },
        directionsDe:
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt differenziert, greifen Sie die Einwände Ihres Partners präzise auf, wägen Sie Chancen und Risiken ab und entwickeln Sie am Schluss einen tragfähigen gemeinsamen Vorschlag.',
        promptTitle: 'Streitfrage: Sollten öffentlich geförderte Forschungsergebnisse verpflichtend frei zugänglich (Open Access) und allgemeinverständlich zusammengefasst werden?',
        cards: [
          {
            head: '1. Demokratischer Anspruch',
            prompt: 'Steuerfinanzierte Forschung sollte nicht hinter teuren Bezahlschranken verschwinden · Transparenz stärkt gesellschaftliches Vertrauen.',
            cue: 'Standpunkt klar eröffnen · Gemeinwohl betonen',
          },
          {
            head: '2. Verständlichkeit vs. Vereinfachung',
            prompt: 'Laienfreundliche Zusammenfassungen bekämpfen Fehlinformationen – bergen aber das Risiko unzulässiger Verkürzung.',
            cue: 'Spannungsfeld präzise herausarbeiten',
          },
          {
            head: '3. Finanzierung & Zeitdruck',
            prompt: 'Publikationsgebühren (APCs) belasten ärmere Institute · Forschende leiden ohnehin unter hoher Arbeitslast.',
            cue: 'Praktische Gegenargumente realistisch prüfen',
          },
          {
            head: '4. Tragfähiger Kompromiss',
            prompt: 'Verbinden Sie freien Zugang mit fairer Finanzierung und professioneller Unterstützung bei der Wissenschaftskommunikation.',
            cue: 'Lass uns prüfen, ob wir uns auf folgendes Modell einigen können …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ich verstehe das Argument mit den Steuergeldern gut, aber sieh dir mal die Praxis an: Viele Open-Access-Verlage verlangen tausende Euro Publikationsgebühr pro Artikel! Schließen wir damit nicht erst recht kleinere Hochschulen und Forschende aus ärmeren Ländern vom Publizieren aus?',
            en: 'I get the taxpayer-money argument, yet look at what happens in practice: many open-access publishers charge thousands of euros per article! Wouldn’t that lock out smaller colleges and researchers from poorer countries even more?',
            ne: 'करदाताको पैसाको तर्क ठीक छ, तर व्यवहारमा हेर्नुहोस्: धेरै ओपन-एक्सेस प्रकाशकले एउटा लेख छाप्न हजारौँ युरो शुल्क लिन्छन्! यसले साना कलेज र गरिब देशका अनुसन्धानकर्तालाई झन् बाहिर पार्दैन र?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und was die laienfreundlichen Zusammenfassungen betrifft: Nicht jede Physikerin oder jeder Jurist ist automatisch eine gute Journalistin. Droht bei einer starren Pflicht nicht eine Flut oberflächlicher Texte, die komplexe Unsicherheiten verfälschen?',
            en: 'And regarding plain-language summaries: not every physicist or legal scholar is automatically a skilled journalist. Wouldn’t a strict mandate produce a flood of shallow summaries that distort complex uncertainty?',
            ne: 'अनि सरल भाषाको सारांशबारे: हरेक भौतिकशास्त्री वा कानुनविद् स्वतः राम्रो पत्रकार हुँदैनन्। बाध्यकारी नियम बनाउँदा जटिल अनिश्चितता बिगार्ने सतही लेखको बाढी आउने डर हुँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Steigen wir gern direkt in die Frage ein. Ich plädiere entschieden dafür, öffentlich finanzierte Forschungsergebnisse verpflichtend frei zugänglich zu machen – allerdings mit einer wichtigen Einschränkung bei der Finanzierung und Umsetzung. Es ist der Öffentlichkeit schlicht kaum vermittelbar, dass Steuerzahlerinnen erst die Forschung finanzieren und anschließend noch einmal hohe Gebühren zahlen sollen, um die Ergebnisse hinter kommerziellen Bezahlschranken überhaupt lesen zu dürfen.',
            marks: [
              ['Ich plädiere entschieden dafür, öffentlich finanzierte Forschungsergebnisse verpflichtend frei zugänglich zu machen', 'answer'],
              ['mit einer wichtigen Einschränkung bei der Finanzierung und Umsetzung', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Im Grundsatz teile ich deine Kritik an den Bezahlschranken absolut. Mich überzeugt eine pauschale Pflicht aber erst dann, wenn wir ein enormes Folgeproblem lösen: Viele kommerzielle Verlage haben das Geschäftsmodell einfach umgedreht und kassieren heute enorme Publikationsgebühren von den Autorinnen. Kleinere Institute oder Teams aus Ländern mit knappen Forschungsbudgets geraten dadurch massiv ins Hintertreffen.',
            marks: [
              ['Im Grundsatz teile ich deine Kritik', 'clue'],
              ['kassieren heute enorme Publikationsgebühren von den Autorinnen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Da triffst du einen wunden Punkt – dieses bezahlte Open-Access-Modell verschiebt die Hürde lediglich vom Lesen zum Veröffentlichen. Genau deshalb sollten öffentliche Fördergeber künftig vorrangig gemeinnützige Plattformen ohne Autorengebühren, das sogenannte Diamond Open Access, finanzieren oder verpflichtende Zweitveröffentlichungen in Universitätsrepositorien rechtlich absichern. Damit bliebe der Zugang sowohl für Lesende als auch für Forschende weltweit kostenfrei.',
            marks: [
              ['Da triffst du einen wunden Punkt', 'clue'],
              ['gemeinnützige Plattformen ohne Autorengebühren, das sogenannte Diamond Open Access, finanzieren oder verpflichtende Zweitveröffentlichungen in Universitätsrepositorien', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Das leuchtet mir deutlich eher ein. Skeptisch bleibe ich jedoch beim zweiten Teil der Streitfrage, also der Pflicht zu allgemeinverständlichen Zusammenfassungen. Wer hochkomplexe Klimamodelle oder Verhaltensstudien auf zehn einfache Sätze herunterbricht, verkürzt leicht statistische Grenzen – und außerdem fehlt den meisten Forschenden zwischen Lehre und Anträgen schlicht die Zeit und journalistische Ausbildung dafür.',
            marks: [
              ['Skeptisch bleibe ich jedoch beim zweiten Teil der Streitfrage', 'clue'],
              ['fehlt den meisten Forschenden zwischen Lehre und Anträgen schlicht die Zeit und journalistische Ausbildung', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Diesen Einwand nehme ich sehr ernst; schlechte oder hastig hingeschriebene Kurztexte schaden der Glaubwürdigkeit mehr, als sie nützen. Könnten wir uns daher auf ein abgestuftes Modell einigen? Freier Zugang über gemeinnützige Repositorien wird verbindlicher Standard für alle öffentlich geförderten Studien, während allgemeinverständliche Zusammenfassungen vor allem für gesellschaftlich relevante Forschungsprojekte gelten – und dort professionell durch geschulte Wissenschaftsredaktionen an den Hochschulen begleitet werden?',
            marks: [
              ['Diesen Einwand nehme ich sehr ernst', 'clue'],
              ['Könnten wir uns daher auf ein abgestuftes Modell einigen?', 'clue'],
              ['Freier Zugang über gemeinnützige Repositorien wird verbindlicher Standard', 'answer'],
              ['professionell durch geschulte Wissenschaftsredaktionen an den Hochschulen begleitet werden', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ja, diesem gestuften Kompromiss kann ich voll zustimmen! Er vermeidet unfaire Publikationsgebühren, entlastet einzelne Forschende von überfordernden Schreibpflichten und sorgt dennoch dafür, dass wichtige Ergebnisse verständlich in der Gesellschaft ankommen. Dann fassen wir genau diese Lösung als unser gemeinsames Ergebnis zusammen.',
            marks: [
              ['diesem gestuften Kompromiss kann ich voll zustimmen', 'clue'],
              ['fassen wir genau diese Lösung als unser gemeinsames Ergebnis zusammen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'In C1 Teil 2, examiners look for genuine intellectual push-and-pull rather than two parallel speeches. Validate sharp counterpoints (“Da triffst du einen wunden Punkt …”, “Diesen Einwand nehme ich sehr ernst …”), address BOTH halves of the prompt (open access AND plain-language summaries), and forge a concrete, tiered compromise.',
          ne: 'C1 भाग २ मा परीक्षकले समानान्तर भाषण होइन, वास्तविक बौद्धिक आदानप्रदान हेर्छन्। साथीको बलियो तर्क स्वीकार्दै काट्नुहोस् (“Da triffst du einen wunden Punkt …”), विषयका दुवै पाटा समेट्नुहोस् र अन्त्यमा तहगत ठोस सम्झौता बनाउनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split dual-part prompts', ne: '१. दोहोरो प्रश्न दुवै समेट्नुहोस्' },
            en: 'Notice this debate has TWO linked questions (Open Access + plain summaries) — address both systematically so neither side gets dropped.',
            ne: 'यो बहसमा दुई जोडिएका पाटा छन् (ओपन एक्सेस र सरल सारांश) — दुवैमा व्यवस्थित तर्क राख्नुहोस्।',
          },
          {
            label: { en: '2. Pivot instead of repeating', ne: '२. नदोहोर्‍याई तर्क अगाडि बढाउनुहोस्' },
            en: 'When your partner raises a valid drawback (APCs, time crunch), concede it in one sentence and introduce a sharper mechanism (e.g., Diamond Open Access).',
            ne: 'साथीले बलियो कमजोरी उठाउँदा अस्वीकार नगरी एक वाक्यमा स्वीकार्नुहोस् र अझ परिष्कृत समाधान थप्नुहोस्।',
          },
          {
            label: { en: '3. Close with a tiered deal', ne: '३. तहगत सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, offer an “abgestuftes Modell” that preserves both partners’ core concerns and confirm agreement explicitly.',
            ne: 'चौथो मिनेटतिर दुवैको मुख्य चिन्ता समेट्ने तहगत मोडेल (“abgestuftes Modell”) राखेर स्पष्ट सहमतिमा टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_C1_01
