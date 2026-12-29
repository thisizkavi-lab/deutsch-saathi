// Goethe-Zertifikat C1 (2024/2026 Modular) — Master Walkthrough & Distractor Decode
// 4 Hören (1× / 2× / 1× / 2×, 3m transfer) · 4 Lesen · 2 Schreiben (60 + 40 Pkt.) · 2 Sprechen (20m prep)

const hoeren = [
  {
    teil: 1,
    title: 'Podcast / Rezension',
    plays: 1,
    transferMin: 3,
    preReadSec: 25,
    directionsDe: 'Sie hören einen Radiobeitrag mit drei kurzen Podcast-Rezensionen. Sie hören den Text einmal. Ordnen Sie die Aussagen den passenden Podcasts (a, b oder c) zu.',
    scenario: {
      de: 'Kulturmagazin „Wissen im Ohr“: Drei neue deutschsprachige Sachbuch-Podcasts im Kurzcheck',
      en: 'Culture radio “Wissen im Ohr”: Rapid review of three new German non-fiction podcasts',
      ne: 'रेडियो कार्यक्रम “Wissen im Ohr”: तीनवटा नयाँ जर्मन नन-फिक्सन पडकास्टको छोटो समीक्षा',
    },
    turns: [
      {
        speaker: 'Moderatorin',
        gender: 'female',
        de: 'Willkommen bei „Wissen im Ohr“. Diesmal hat unser Redakteur Jonas Weber drei neue Sachbuch-Podcasts getestet, die aktuelle Forschungsfragen für den Alltag greifbar machen wollen.',
        marks: [
          ['drei neue Sachbuch-Podcasts getestet', 'clue'],
        ],
      },
      {
        speaker: 'Jonas Weber',
        gender: 'male',
        de: 'Den Anfang macht „Stadt der Stille“. Wer hinter dem Titel Forderungen nach strengeren Lärmschutzverordnungen oder kommunalen Fahrverboten erwartet, irrt sich allerdings: Genau solche politischen Regelwerke klammert das Format bewusst aus. Stattdessen fangen die Macher mit erstaunlichen Außenaufnahmen ein, wie Architektur und Materialien den Klang unserer Plätze prägen.',
        marks: [
          ['strengeren Lärmschutzverordnungen', 'trap'],
          ['Genau solche politischen Regelwerke klammert das Format bewusst aus', 'clue'],
          ['wie Architektur und Materialien den Klang unserer Plätze prägen', 'clue'],
        ],
      },
      {
        speaker: 'Jonas Weber',
        gender: 'male',
        de: 'Ganz anders geht „Daten statt Bauchgefühl“ vor. Der Name klingt zwar zunächst nach trockener Statistik für Fachleute, doch man braucht keinerlei mathematisches Vorwissen, um die zerlegten Gesundheitsstudien zu durchschauen. Die Hostin erklärt Schritt für Schritt, warum reißerische Schlagzeilen oft täuschen, auch wenn einzelne Folgen mit fast einer Stunde etwas langatmig geraten.',
        marks: [
          ['trockener Statistik für Fachleute', 'trap'],
          ['doch man braucht keinerlei mathematisches Vorwissen, um die zerlegten Gesundheitsstudien zu durchschauen', 'answer'],
        ],
      },
      {
        speaker: 'Jonas Weber',
        gender: 'male',
        de: 'Am pointiertesten fand ich schließlich „Rohstoff Müll“. Viele Hörerinnen dürften hier praktische Alltagstipps zum Mülltrennen oder zum plastikfreien Einkauf erwarten. Genau darauf verzichtet die Redaktion jedoch zugunsten einer scharfen Analyse, weshalb nur verbindliche Vorgaben für Hersteller und Lieferketten die Kreislaufwirtschaft wirklich voranbringen.',
        marks: [
          ['praktische Alltagstipps zum Mülltrennen', 'trap'],
          ['Genau darauf verzichtet die Redaktion jedoch', 'clue'],
          ['nur verbindliche Vorgaben für Hersteller und Lieferketten', 'answer'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'match',
        prompt: 'Welcher Podcast lehnt bloße Alltagstipps für Privatpersonen ab und verlangt stattdessen klare Regeln für Unternehmen?',
        options: [
          { key: 'a', text: 'Stadt der Stille' },
          { key: 'b', text: 'Daten statt Bauchgefühl' },
          { key: 'c', text: 'Rohstoff Müll' },
        ],
        answer: 'c',
        trapTag: {
          de: '1:1-Wort- & Kontrast-Falle',
          en: 'Keyword-echo & contrast reversal trap',
          ne: 'शब्द-दोहोरिने र उल्टो अर्थको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: mentions “Lärmschutzverordnungen” (rules), but immediately says the show leaves policy rules out.',
            ne: 'जाल: यहाँ “Lärmschutzverordnungen” (नियम) को नाम आउँछ, तर तुरुन्तै पडकास्टले यस्ता नियम समेट्दैन भन्छ।',
          },
          b: {
            en: 'Focuses on decoding medical headlines and health studies, not consumer tips vs. industry rules.',
            ne: 'यो स्वास्थ्यसम्बन्धी समाचार र अध्ययन बुझाउने पडकास्ट हो, उद्योगको नियमबारे होइन।',
          },
          c: {
            en: 'Exact match: explicitly drops household tips (“Genau darauf verzichtet die Redaktion”) in favor of binding rules for manufacturers.',
            ne: 'ठ्याक्कै मिल्छ: घरायसी टिप्स छोडेर उत्पादक कम्पनीका लागि बाध्यकारी नियम चाहिन्छ भन्छ।',
          },
        },
        evidence: 'Genau darauf verzichtet die Redaktion jedoch zugunsten einer scharfen Analyse, weshalb nur verbindliche Vorgaben für Hersteller und Lieferketten die Kreislaufwirtschaft wirklich voranbringen.',
        decodeNote: {
          en: 'At C1 1× audio, Goethe loves the “Wer ... erwartet, irrt sich / Genau darauf verzichtet ...” flip. Never lock in the first keyword you hear before the pivot word (“allerdings”, “jedoch”).',
          ne: 'C1 को १× अडियोमा “Wer ... erwartet, irrt sich” वा “Genau darauf verzichtet” भनेर अर्थ पल्टाइन्छ। “allerdings” वा “jedoch” नसुनी उत्तरमा टिक नलाउनुहोस्।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt: 'Welcher Podcast macht komplizierte wissenschaftliche Zahlen auch ohne Vorbildung verständlich?',
        options: [
          { key: 'a', text: 'Stadt der Stille' },
          { key: 'b', text: 'Daten statt Bauchgefühl' },
          { key: 'c', text: 'Rohstoff Müll' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Korrektur-Falle',
          en: 'First-impression correction trap',
          ne: 'पहिलो धारणा सच्याउने जाल',
        },
        whyOptions: {
          a: {
            en: 'Deals with urban acoustics and architecture recordings, not statistical numbers.',
            ne: 'यो सहरको आवाज र आर्किटेक्चरबारे हो, वैज्ञानिक तथ्याङ्कबारे होइन।',
          },
          b: {
            en: 'Exact match: corrects the dry-statistics stereotype with “man braucht keinerlei mathematisches Vorwissen”.',
            ne: 'सही उत्तर: पहिला कडा तथ्याङ्कजस्तो सुनिए पनि गणितको पूर्वज्ञान पटक्कै नचाहिने स्पष्ट भन्छ।',
          },
          c: {
            en: 'Analyzes industrial recycling policies rather than explaining statistical studies to lay listeners.',
            ne: 'यो रिसाइकलिङ नीतिबारे विश्लेषण हो, तथ्याङ्क सजिलै बुझाउने पडकास्ट होइन।',
          },
        },
        evidence: 'Der Name klingt zwar zunächst nach trockener Statistik für Fachleute, doch man braucht keinerlei mathematisches Vorwissen, um die zerlegten Gesundheitsstudien zu durchschauen.',
        decodeNote: {
          en: 'Listen for “zwar zunächst ... doch”: the first half sets up a false expectation (“Statistik für Fachleute”), and the real answer lives right after “doch”.',
          ne: '“zwar zunächst ... doch” संरचनामा ध्यान दिनुहोस्: पहिलो भागले झुक्याउँछ र असली उत्तर “doch” पछि आउँछ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Pre-read & split', ne: '१. पहिला पढ्ने र छुट्याउने' },
        en: 'In the 25s pause, underline the core verb + contrast in each item (e.g. “lehnt ab / verlangt stattdessen”) before the single playback starts.',
        ne: '२५ सेकेन्डमा हरेक प्रश्नको मुख्य क्रिया र विरोध बुझाउने भाग (जस्तै “lehnt ab / stattdessen”) चिनो लगाउनुहोस्।',
      },
      {
        label: { en: '2. Wait out the pivot', ne: '२. मोडिने शब्द कुर्नुहोस्' },
        en: 'C1 reviews open with what listeners wrongly expect (“Wer erwartet...”, “klingt zwar...”). Wait for “allerdings / doch / jedoch” before marking.',
        ne: 'C1 समीक्षामा पहिला गलत अपेक्षा बोलिन्छ (“klingt zwar...”)। “allerdings / doch / jedoch” आएपछि मात्र निर्णय गर्नुहोस्।',
      },
      {
        label: { en: '3. Guard the 3m transfer', ne: '३. ३ मिनेटको ट्रान्सफर जोगाउनुहोस्' },
        en: 'C1 gives only 3 minutes at the end to copy answers onto the Antwortbogen — jot clean letters in the margin during the clip.',
        ne: 'C1 मा उत्तरपत्रमा सार्न अन्तिममा जम्मा ३ मिनेट पाइन्छ — सुन्दासुन्दै छेउमा सफा अक्षर लेखिहाल्नुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Experteninterview',
    plays: 2,
    transferMin: 3,
    preReadSec: 30,
    directionsDe: 'Sie hören ein Radiointerview mit der Chronobiologin Prof. Dr. Miriam Vogt. Sie hören den Text zweimal. Entscheiden Sie für jede Aussage: a = stimmt, b = stimmt nicht, c = dazu wird nichts gesagt.',
    scenario: {
      de: 'Wissenschaftsgespräch: Schichtarbeit, innere Uhr und Gesundheit in Kliniken',
      en: 'Science interview: Shift work, circadian rhythms, and hospital staff health',
      ne: 'विज्ञान इन्टरभ्यू: शिफ्ट काम, शरीरको आन्तरिक घडी र अस्पताल कर्मचारीको स्वास्थ्य',
    },
    turns: [
      {
        speaker: 'Moderator',
        gender: 'male',
        de: 'Frau Professor Vogt, Sie haben über drei Jahre hinweg Schichtpläne in Kliniken untersucht. Hält sich nicht hartnäckig die Idee, dass feste Dauernachtschichten den Körper weniger belasten als ständige Wechsel?',
        marks: [
          ['feste Dauernachtschichten den Körper weniger belasten', 'clue'],
        ],
      },
      {
        speaker: 'Prof. Vogt',
        gender: 'female',
        de: 'Tatsächlich glauben viele Betriebe nach wie vor, dass dauerhafte Nachtschichten die innere Uhr langfristig stabilisieren. Unsere Messungen belegen jedoch das Gegenteil: Selbst nach mehreren Jahren passt sich der Biorhythmus kaum vollständig an, weil fast alle Beschäftigten an freien Tagen wieder zum normalen Tagleben zurückkehren. Deutlich günstiger schnitten in unserer Studie kurz getaktete, vorwärts rotierende Schichtpläne ab.',
        marks: [
          ['glauben viele Betriebe nach wie vor, dass dauerhafte Nachtschichten die innere Uhr langfristig stabilisieren', 'trap'],
          ['Unsere Messungen belegen jedoch das Gegenteil', 'answer'],
          ['passt sich der Biorhythmus kaum vollständig an', 'answer'],
          ['vorwärts rotierende Schichtpläne', 'clue'],
        ],
      },
      {
        speaker: 'Moderator',
        gender: 'male',
        de: 'Lässt sich eine solche Umstellung auf kürzere, vorwärts rotierende Blöcke im Klinikalltag denn überhaupt problemlos organisieren?',
        marks: [
          ['im Klinikalltag denn überhaupt problemlos organisieren', 'clue'],
        ],
      },
      {
        speaker: 'Prof. Vogt',
        gender: 'female',
        de: 'Sie erfordert anfangs spürbar mehr Planungsaufwand in der Verwaltung und eine engere Absprache zwischen den Stationen. Auch spezielle Tageslichtlampen zu Beginn einer Spätschicht helfen zwar kurzfristig gegen akute Müdigkeit, ersetzen aber keineswegs den erholsamen Tiefschlaf. Welche finanziellen Auswirkungen der Umbau auf die Budgets der Häuser hatte, haben wir im Rahmen dieser medizinischen Erhebung bewusst nicht ausgewertet.',
        marks: [
          ['spürbar mehr Planungsaufwand in der Verwaltung', 'trap'],
          ['Welche finanziellen Auswirkungen der Umbau auf die Budgets der Häuser hatte, haben wir im Rahmen dieser medizinischen Erhebung bewusst nicht ausgewertet', 'answer'],
        ],
      },
      {
        speaker: 'Moderator',
        gender: 'male',
        de: 'Welche konkrete Maßnahme würden Sie Krankenhäusern sofort empfehlen?',
        marks: [],
      },
      {
        speaker: 'Prof. Vogt',
        gender: 'female',
        de: 'Am wirkungsvollsten war es, bei der Dienstvergabe den individuellen Chronotyp einzubeziehen – also späte Schichten eher an ausgeprägte Abendmenschen zu vergeben. In den beteiligten Kliniken sank der Krankenstand binnen eines halben Jahres spürbar.',
        marks: [
          ['den individuellen Chronotyp einzubeziehen', 'answer'],
          ['sank der Krankenstand binnen eines halben Jahres spürbar', 'answer'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'mc3',
        prompt: 'Laut Prof. Vogt gewöhnt sich der Körper bei dauerhaften Nachtschichten auf Dauer gut an den veränderten Schlafrhythmus.',
        options: [
          { key: 'a', text: 'stimmt' },
          { key: 'b', text: 'stimmt nicht' },
          { key: 'c', text: 'dazu wird nichts gesagt' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Meinung-vs.-Befund-Falle',
          en: 'Common myth vs. actual finding trap',
          ne: 'प्रचलित भ्रम र अध्ययनको नतिजाबीचको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: “stabilisieren” is only what many employers *believe* (“glauben viele Betriebe”), NOT what Prof. Vogt’s study found.',
            ne: 'जाल: “stabilisieren” भन्ने कुरा धेरै कम्पनीको विश्वास मात्र हो, Prof. Vogt को अध्ययनको नतिजा होइन।',
          },
          b: {
            en: 'Exact match: she directly refutes it (“belegen jedoch das Gegenteil”) — the body clock almost never adapts fully.',
            ne: 'सही उत्तर: उहाँले सिधै उल्टो प्रमाण भेटिएको बताउनुहुन्छ — शरीरको घडी कहिल्यै पूरै मिल्दैन।',
          },
          c: {
            en: 'She explicitly addresses and contradicts the claim, so “nicht gesagt” is wrong.',
            ne: 'यो कुरा स्पष्ट रूपमा खण्डन गरिएको छ, त्यसैले “भनिएको छैन” मिल्दैन।',
          },
        },
        evidence: 'Unsere Messungen belegen jedoch das Gegenteil: Selbst nach mehreren Jahren passt sich der Biorhythmus kaum vollständig an',
        decodeNote: {
          en: 'Distinguish who owns a claim: “viele glauben X, unsere Messungen belegen jedoch das Gegenteil” always flips X into “stimmt nicht”.',
          ne: 'कुन भनाइ कसको हो छुट्याउनुहोस्: “viele glauben X, unsere Messungen belegen jedoch das Gegenteil” आउँदा X पक्का “stimmt nicht” हुन्छ।',
        },
      },
      {
        num: 2,
        format: 'mc3',
        prompt: 'Durch die Umstellung auf vorwärts rotierende Schichtpläne sind die Personalkosten der teilnehmenden Kliniken gestiegen.',
        options: [
          { key: 'a', text: 'stimmt' },
          { key: 'b', text: 'stimmt nicht' },
          { key: 'c', text: 'dazu wird nichts gesagt' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Nicht-gesagt-Falle',
          en: 'Not-stated inference trap',
          ne: 'नभनिएको कुरा अनुमान गर्ने जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: extra administrative planning effort (“mehr Planungsaufwand”) does NOT prove staff costs went up — don’t assume!',
            ne: 'जाल: प्रशासनमा “Planungsaufwand” (योजनाको मिहिनेत) बढ्यो भन्दैमा कर्मचारी खर्च बढ्यो भनेर आफैँ अनुमान गर्न मिल्दैन।',
          },
          b: {
            en: 'Trap: she does not say costs stayed low or fell either — she states financial effects were not evaluated at all.',
            ne: 'जाल: खर्च बढेन वा घट्यो भनेर पनि भनिएको छैन — आर्थिक पक्ष जाँच नै गरिएन भनिएको छ।',
          },
          c: {
            en: 'Exact match: she explicitly leaves financial/budget effects unexamined (“bewusst nicht ausgewertet”).',
            ne: 'ठ्याक्कै मिल्छ: बजेट र आर्थिक असर यो अध्ययनमा जाँच नगरिएको स्पष्ट बताइएको छ।',
          },
        },
        evidence: 'Welche finanziellen Auswirkungen der Umbau auf die Budgets der Häuser hatte, haben wir im Rahmen dieser medizinischen Erhebung bewusst nicht ausgewertet.',
        decodeNote: {
          en: 'The golden C1 T2 rule: choose “stimmt nicht” ONLY when the text proves the opposite. When a topic is skipped or left unmeasured, it is strictly “dazu wird nichts gesagt”.',
          ne: 'C1 T2 को मुख्य नियम: अडियोले ठ्याक्कै उल्टो प्रमाणित गरे मात्र “stimmt nicht” छान्नुहोस्; ननापिएको वा नसमेटिएको कुरा जहिले “dazu wird nichts gesagt” हुन्छ।',
        },
      },
      {
        num: 3,
        format: 'mc3',
        prompt: 'Wenn Dienstpläne den persönlichen Chronotyp berücksichtigen, melden sich Beschäftigte seltener krank.',
        options: [
          { key: 'a', text: 'stimmt' },
          { key: 'b', text: 'stimmt nicht' },
          { key: 'c', text: 'dazu wird nichts gesagt' },
        ],
        answer: 'a',
        trapTag: {
          de: 'Paraphrasen-Falle',
          en: 'Academic paraphrase trap',
          ne: 'उस्तै अर्थको फरक शब्दको जाल',
        },
        whyOptions: {
          a: {
            en: 'Exact match: “melden sich seltener krank” directly paraphrases “sank der Krankenstand ... spürbar”.',
            ne: 'सही उत्तर: “melden sich seltener krank” र “sank der Krankenstand spürbar” को अर्थ ठ्याक्कै एउटै हो।',
          },
          b: {
            en: 'The interview reports a clear drop in sick leave, not an increase or flat trend.',
            ne: 'इन्टरभ्यूमा बिरामी बिदा स्पष्ट घटेको भनिएको छ, बढेको होइन।',
          },
          c: {
            en: 'Both chronotype matching and the 6-month drop in sick leave are directly reported in the final turn.',
            ne: 'क्रोनोटाइप मिलाउने र ६ महिनामा बिरामी बिदा घटेको कुरा अन्तिम खण्डमा सिधै भनिएको छ।',
          },
        },
        evidence: 'bei der Dienstvergabe den individuellen Chronotyp einzubeziehen ... sank der Krankenstand binnen eines halben Jahres spürbar.',
        decodeNote: {
          en: 'In C1, “stimmt” answers almost never copy the question’s words verbatim — expect verb-to-noun shifts like “seltener krank melden” ↔ “Krankenstand sinkt”.',
          ne: 'C1 मा “stimmt” हुने उत्तरमा प्रश्नको जस्ताको तस्तै शब्द दोहोरिँदैन — “seltener krank” को सट्टा “Krankenstand sank” जस्तो रूपान्तरण हुन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Split b vs. c sharply', ne: '१. b र c को फरक पक्का गर्नुहोस्' },
        en: 'Before Play 1, remind yourself: b (“stimmt nicht”) requires a direct contradiction; c (“nicht gesagt”) means missing proof, even if a related word appears.',
        ne: 'पहिलो प्लेअघि याद राख्नुहोस्: b का लागि सिधा खण्डन चाहिन्छ; सम्बन्धित शब्द आए पनि प्रमाण नभए c हुन्छ।',
      },
      {
        label: { en: '2. Track stance on Play 1', ne: '२. पहिलो प्लेमा धारणा समात्नुहोस्' },
        en: 'On Play 1, mark tentative letters and star any tricky b/c borderline item instead of freezing while the interview moves on.',
        ne: 'पहिलो प्लेमा शङ्का लागेको b/c प्रश्नमा तारा चिह्न लगाएर अगाडि बढ्नुहोस्, एउटैमा नअड्किनुहोस्।',
      },
      {
        label: { en: '3. Audit starred items on Play 2', ne: '३. दोस्रो प्लेमा शङ्का जाँच्नुहोस्' },
        en: 'Use Play 2 specifically to verify who owns each claim (“Betriebe glauben” vs. “Messungen belegen”) and confirm “nicht gesagt” gaps.',
        ne: 'दोस्रो प्लेमा कुन भनाइ कसको हो (“Betriebe glauben” विरुद्ध “Messungen belegen”) पक्का गरेर उत्तर लक गर्नुहोस्।',
      },
    ],
  },
  {
    teil: 3,
    title: 'Radiodiskussion',
    plays: 1,
    transferMin: 3,
    preReadSec: 30,
    directionsDe: 'Sie hören einen Ausschnitt aus einer Radiodiskussion zum Thema autofreie Innenstädte. Sie hören das Gespräch einmal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
    scenario: {
      de: 'Streitgespräch im Radio: Moderatorin Katrin Seidel diskutiert mit Markus Brandt (Einzelhandelsverband) und der Verkehrsplanerin Dr. Leyla Kaya.',
      en: 'Radio panel debate: Host Katrin Seidel with Markus Brandt (Retail Association) and urban planner Dr. Leyla Kaya.',
      ne: 'रेडियो बहस: प्रस्तोता Katrin Seidel, खुद्रा व्यापारी सङ्घका Markus Brandt र यातायात योजनाकार Dr. Leyla Kaya बीच छलफल।',
    },
    turns: [
      {
        speaker: 'Katrin Seidel',
        gender: 'female',
        de: 'Immer mehr mittelgroße Städte testen autofreie Zentren. Herr Brandt, Ihr Verband warnt häufig vor Umsatzverlusten. Zeigen die ersten Pilotprojekte diese Befürchtung denn tatsächlich?',
        marks: [
          ['warnt häufig vor Umsatzverlusten', 'clue'],
        ],
      },
      {
        speaker: 'Markus Brandt',
        gender: 'male',
        de: 'Man muss fairerweise differenzieren: Cafés und kleine Boutiquen in historischen Altstädten profitieren durchaus von mehr Laufkundschaft. Unser eigentliches Problem betrifft aber Fachgeschäfte für sperrige Waren oder Sanitätshäuser. Wenn Zufahrten und Lieferzonen gestrichen werden, bevor ein verlässlicher Nahverkehr aus dem Umland existiert, geraten genau diese Betriebe unter massiven Druck.',
        marks: [
          ['Cafés und kleine Boutiquen in historischen Altstädten profitieren durchaus', 'trap'],
          ['Unser eigentliches Problem betrifft aber Fachgeschäfte', 'answer'],
          ['bevor ein verlässlicher Nahverkehr aus dem Umland existiert, geraten genau diese Betriebe unter massiven Druck', 'answer'],
        ],
      },
      {
        speaker: 'Dr. Leyla Kaya',
        gender: 'female',
        de: 'Gleichzeitig zeigen europäische Zählungen, dass Händler den Anteil der Autofahrer unter ihrer Kundschaft systematisch überschätzen. Fußgänger und Radfahrende kaufen pro Besuch zwar manchmal für einen etwas kleineren Betrag ein, kommen aber deutlich häufiger vorbei – im Monatsdurchschnitt bleibt der Umsatz also stabil oder wächst sogar.',
        marks: [
          ['pro Besuch zwar manchmal für einen etwas kleineren Betrag ein', 'trap'],
          ['kommen aber deutlich häufiger vorbei – im Monatsdurchschnitt bleibt der Umsatz also stabil oder wächst sogar', 'clue'],
        ],
      },
      {
        speaker: 'Katrin Seidel',
        gender: 'female',
        de: 'Frau Kaya, trotzdem schlägt solchen Versuchen oft heftiger Protest entgegen. Woran entzündet sich dieser Widerstand aus Ihrer Sicht vor allem?',
        marks: [
          ['Woran entzündet sich dieser Widerstand', 'clue'],
        ],
      },
      {
        speaker: 'Dr. Leyla Kaya',
        gender: 'female',
        de: 'Ein Missverständnis zuerst: Autofrei heißt nie völlig fahrzeugfrei – Ausnahmen für Rettungsdienste, Lieferfenster und Menschen mit Mobilitätseinschränkung sind längst Standard. Der eigentliche Auslöser für Frust ist vielmehr, dass Kommunen solche Testphasen oft über die Köpfe der Anwohner und Betriebe hinweg ansetzen, statt sie frühzeitig an der Planung zu beteiligen.',
        marks: [
          ['Ausnahmen für Rettungsdienste, Lieferfenster und Menschen mit Mobilitätseinschränkung sind längst Standard', 'trap'],
          ['Der eigentliche Auslöser für Frust ist vielmehr, dass Kommunen solche Testphasen oft über die Köpfe der Anwohner und Betriebe hinweg ansetzen', 'answer'],
        ],
      },
      {
        speaker: 'Markus Brandt',
        gender: 'male',
        de: 'Bei der fehlenden Einbindung vorab stimme ich Frau Kaya ausdrücklich zu. Nur darf das Fazit nicht lauten, zuerst Straßen zu sperren und erst Jahre später Park-and-Ride-Plätze nachzurüsten.',
        marks: [
          ['Bei der fehlenden Einbindung vorab stimme ich Frau Kaya ausdrücklich zu', 'clue'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'mc3',
        prompt: 'Worin sieht Herr Brandt das Hauptproblem bei autofreien Innenstädten?',
        options: [
          { key: 'a', text: 'Auch Cafés und kleine Boutiquen verlieren durch weniger Laufkundschaft Umsatz.' },
          { key: 'b', text: 'Bestimmte Fachgeschäfte geraten unter Druck, wenn Nahverkehr und Lieferzugang fehlen.' },
          { key: 'c', text: 'Kommunen verzögern Modellprojekte durch endlose Befragungen der Anwohner.' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Konzessiv- & Sprecher-Verwechslung',
          en: 'Concession & speaker mix-up trap',
          ne: 'स्वीकारोक्ति र स्पिकर मिसिने जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: reverses his concession — he explicitly says cafés and boutiques DO benefit (“profitieren durchaus”).',
            ne: 'जाल: उहाँले क्याफे र बुटिकलाई त फाइदा नै हुन्छ (“profitieren durchaus”) भन्नुभएको छ, यो ठ्याक्कै उल्टो हो।',
          },
          b: {
            en: 'Exact match: his “eigentliches Problem” is specialty/bulky-goods shops when access and suburban transit are missing.',
            ne: 'सही उत्तर: उहाँको मुख्य चिन्ता नै पर्याप्त सार्वजनिक यातायात र डेलिभरी बाटो नहुँदा विशेष पसललाई पर्ने दबाब हो।',
          },
          c: {
            en: 'Trap: flips Dr. Kaya’s complaint about *too little* early involvement into “endless surveys”.',
            ne: 'जाल: Dr. Kaya ले सहभागिता *कम* भयो भनेकी थिइन्, यहाँ उल्टो “लामो सर्वेक्षण” भनेर झुक्याइएको छ।',
          },
        },
        evidence: 'Unser eigentliches Problem betrifft aber Fachgeschäfte für sperrige Waren oder Sanitätshäuser. Wenn Zufahrten und Lieferzonen gestrichen werden, bevor ein verlässlicher Nahverkehr aus dem Umland existiert',
        decodeNote: {
          en: 'C1 panelists almost always open with a polite concession (“fairerweise ... durchaus”) before stating their true point after “aber / unser eigentliches Problem”.',
          ne: 'C1 बहसका स्पिकरले पहिला अलिअलि सहमति (“fairerweise ... durchaus”) जनाउँछन् र असली तर्क “aber” पछि राख्छन्।',
        },
      },
      {
        num: 2,
        format: 'mc3',
        prompt: 'Was löst laut Frau Dr. Kaya häufig Widerstand gegen autofreie Testphasen aus?',
        options: [
          { key: 'a', text: 'Fußgänger geben im Monat insgesamt deutlich weniger Geld aus als Autofahrer.' },
          { key: 'b', text: 'Rettungsfahrzeuge und Menschen mit Behinderung bekommen keine Zufahrtsrechte.' },
          { key: 'c', text: 'Städte starten Projekte, ohne Anwohner und Geschäfte vorher genügend einzubeziehen.' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Detail- & Verneinungs-Falle',
          en: 'Scope-twist & negation-flip trap',
          ne: 'विवरण बंग्याउने र नकारात्मक उल्ट्याउने जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: twists “pro Besuch kleinerer Betrag” (per visit) into “im Monat insgesamt” (monthly total, which actually stays stable or grows).',
            ne: 'जाल: एक पटकको किनमेल सानो हुन्छ भनिएको थियो, मासिक कुल होइन — महिनामा त कारोबार उस्तै वा बढी हुन्छ।',
          },
          b: {
            en: 'Trap: direct opposite — she states exemptions for emergency services and disabled residents are already standard.',
            ne: 'जाल: ठ्याक्कै उल्टो — आपत्कालीन सवारी र अपाङ्गता भएकालाई छुट पहिलेदेखि नै नियमित नियम हो भनिएको छ।',
          },
          c: {
            en: 'Exact match: paraphrases “über die Köpfe der Anwohner und Betriebe hinweg ansetzen”.',
            ne: 'ठ्याक्कै मिल्छ: बासिन्दा र व्यापारीलाई पहिले नै नसमेट्नु नै असन्तुष्टिको मुख्य कारण हो।',
          },
        },
        evidence: 'Der eigentliche Auslöser für Frust ist vielmehr, dass Kommunen solche Testphasen oft über die Köpfe der Anwohner und Betriebe hinweg ansetzen',
        decodeNote: {
          en: 'Watch idiomatic C1 metaphors: “über die Köpfe hinweg entscheiden/ansetzen” = deciding over people’s heads without involving them.',
          ne: 'C1 का मुहावरा चिन्नुहोस्: “über die Köpfe hinweg ansetzen” को अर्थ सम्बन्धित मान्छेलाई नसोधी माथिबाटै निर्णय थोपर्नु हो।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Tag each speaker’s role', ne: '१. बोल्नेको भूमिका चिन्नुहोस्' },
        en: 'Before the single play starts, map voices to roles (Host = steers, Brandt = retail/access, Kaya = planner/data) so you never mix up attribution.',
        ne: 'एक मात्र प्ले सुरु हुनुअघि कुन स्पिकरको भूमिका के हो छुट्याउनुहोस् — यसले स्पिकर मिसिने गल्ती रोक्छ।',
      },
      {
        label: { en: '2. Ignore polite warm-ups', ne: '२. औपचारिक सुरुवातमा नझुक्किनुहोस्' },
        en: 'In 1× debates, the first sentence of a turn is often a concession (“zwar ...”, “durchaus ...”). Lock in only what comes after “aber / vielmehr”.',
        ne: '१× बहसमा पहिलो वाक्य अक्सर आंशिक सहमति (“zwar”, “durchaus”) हुन्छ; “aber / vielmehr” पछिको कुरा मात्र पक्का मान्नुहोस्।',
      },
      {
        label: { en: '3. Check time/scope qualifiers', ne: '३. समय र सीमाको शब्द जाँच्नुहोस्' },
        en: 'Compare exact scope words in options (“pro Besuch” vs. “im Monat”; “nie völlig” vs. “keine”) before transferring your letter.',
        ne: 'विकल्पमा भएका साना सीमा-शब्द (“pro Besuch” विरुद्ध “im Monat”) दाँजेर मात्र उत्तर सार्नुहोस्।',
      },
    ],
  },
  {
    teil: 4,
    title: 'Vortrag',
    plays: 2,
    transferMin: 3,
    preReadSec: 30,
    directionsDe: 'Sie hören einen Vortrag des Arbeitspsychologen Dr. Tobias Kröger über Entscheidungsmüdigkeit. Sie hören den Vortrag zweimal. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
    scenario: {
      de: 'Fachvortrag an einer Wirtschaftshochschule: Entscheidungsmüdigkeit in der digitalen Wissensarbeit',
      en: 'Academic lecture at a business school: Decision fatigue in digital knowledge work',
      ne: 'शैक्षिक व्याख्यान: डिजिटल अफिस काममा निर्णय-थकान (Entscheidungsmüdigkeit)',
    },
    turns: [
      {
        speaker: 'Dr. Tobias Kröger',
        gender: 'male',
        de: 'Guten Abend. Wer über sogenannte Entscheidungsmüdigkeit spricht, beruft sich fast reflexartig auf die bekannte Studie zu gerichtlichen Bewährungsentscheidungen, wonach Richter vor der Mittagspause strenger urteilten als unmittelbar danach. Spätere statistische Nachanalysen zeigten jedoch, dass dieser viel zitierte Befund zumindest teilweise bloß auf der organisatorischen Reihenfolge beruhte, in der die Fälle terminiert wurden.',
        marks: [
          ['bekannte Studie zu gerichtlichen Bewährungsentscheidungen', 'trap'],
          ['Spätere statistische Nachanalysen zeigten jedoch', 'clue'],
          ['zumindest teilweise bloß auf der organisatorischen Reihenfolge beruhte, in der die Fälle terminiert wurden', 'answer'],
        ],
      },
      {
        speaker: 'Dr. Tobias Kröger',
        gender: 'male',
        de: 'Das heißt keineswegs, dass das Phänomen im digitalen Berufsalltag bedeutungslos wäre – im Gegenteil. Unsere Feldbeobachtungen legen nahe, dass nicht die seltenen strategischen Grundsatzentscheidungen unsere geistigen Reserven am stärksten aufzehren, sondern hunderte winzige Mikroentscheidungen: Sofort antworten oder später? An der optionalen Videokonferenz teilnehmen oder das Protokoll lesen?',
        marks: [
          ['nicht die seltenen strategischen Grundsatzentscheidungen', 'trap'],
          ['hunderte winzige Mikroentscheidungen', 'clue'],
        ],
      },
      {
        speaker: 'Dr. Tobias Kröger',
        gender: 'male',
        de: 'Spannend ist die Verhaltensfolge am späten Nachmittag. Erschöpfte Wissensarbeiter brechen ihre Aufgaben keineswegs einfach ab und schließen den Laptop. Vielmehr weichen sie unbewusst auf den Weg des geringsten Widerstands aus: Komplexe Freigaben werden vertagt, und Standardvorschläge werden ohne gründliche Prüfung durchgewinkt.',
        marks: [
          ['brechen ihre Aufgaben keineswegs einfach ab', 'trap'],
          ['weichen sie unbewusst auf den Weg des geringsten Widerstands aus', 'answer'],
          ['Standardvorschläge werden ohne gründliche Prüfung durchgewinkt', 'answer'],
        ],
      },
      {
        speaker: 'Dr. Tobias Kröger',
        gender: 'male',
        de: 'Welche Gegenmaßnahmen greifen nun tatsächlich? Ein pauschales Verbot digitaler Chatkanäle geht an der betrieblichen Realität vorbei. Deutlich wirksamer erwies es sich in unseren Pilotabteilungen, feste Kommunikationsfenster zu vereinbaren und wiederkehrende Routineabläufe über klare Teamregeln zu bündeln – so sinkt die Entscheidungsdichte, ohne die Eigenverantwortung zu beschneiden.',
        marks: [
          ['Ein pauschales Verbot digitaler Chatkanäle geht an der betrieblichen Realität vorbei', 'trap'],
          ['feste Kommunikationsfenster zu vereinbaren', 'clue'],
        ],
      },
    ],
    questions: [
      {
        num: 1,
        format: 'mc3',
        prompt: 'Wie schätzt Dr. Kröger die viel zitierte Studie zu gerichtlichen Bewährungsentscheidungen ein?',
        options: [
          { key: 'a', text: 'Sie liefert den unwiderlegbaren Nachweis für geistige Erschöpfung vor Pausen.' },
          { key: 'b', text: 'Ihr Ergebnis geht zum Teil schlicht auf die zeitliche Anordnung der Verhandlungen zurück.' },
          { key: 'c', text: 'Sie wurde wegen manipulierter Fallzahlen offiziell aus der Forschung zurückgezogen.' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Korrektur- & Übertreibungs-Falle',
          en: 'Qualification & overstatement trap',
          ne: 'तथ्य सच्याउने र बढाइचढाइ गर्ने जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: captures the popular belief, ignoring the “jedoch” correction from later re-analyses.',
            ne: 'जाल: यो प्रचलित बुझाइ मात्र हो; पछि “jedoch” भनेर आएको पुनर्विश्लेषणलाई बेवास्ता गर्छ।',
          },
          b: {
            en: 'Exact match: paraphrases “zumindest teilweise bloß auf der organisatorischen Reihenfolge beruhte”.',
            ne: 'सही उत्तर: “zumindest teilweise ... organisatorischen Reihenfolge” लाई ठ्याक्कै सरल रूपमा भनिएको छ।',
          },
          c: {
            en: 'Trap: extreme invention — he mentions methodological re-analysis, never faked data or retraction.',
            ne: 'जाल: धेरै बढाइचढाइ — तथ्याङ्क नक्कली भएको वा अध्ययन फिर्ता लिइएको कतै भनिएको छैन।',
          },
        },
        evidence: 'Spätere statistische Nachanalysen zeigten jedoch, dass dieser viel zitierte Befund zumindest teilweise bloß auf der organisatorischen Reihenfolge beruhte',
        decodeNote: {
          en: 'Academic C1 lectures rarely deal in absolutes (“unwiderlegbar”, “komplett zurückgezogen”). Hedged phrasing like “zumindest teilweise” is a major accuracy signal.',
          ne: 'शैक्षिक C1 व्याख्यानमा “पक्का/पूर्ण” जस्ता चरम दाबी कमै सही हुन्छन्; “zumindest teilweise” जस्तो सन्तुलित भाषा नै सही संकेत हो।',
        },
      },
      {
        num: 2,
        format: 'mc3',
        prompt: 'Wie wirkt sich Entscheidungsmüdigkeit laut dem Vortrag am späten Nachmittag typischerweise aus?',
        options: [
          { key: 'a', text: 'Mitarbeitende beenden anspruchsvolle Aufgaben vorzeitig und machen früher Feierabend.' },
          { key: 'b', text: 'Teams schalten sämtliche digitalen Nachrichtenkanäle dauerhaft ab.' },
          { key: 'c', text: 'Beschäftigte greifen eher zu bequemen Routineoptionen, statt sorgfältig abzuwägen.' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Verneinungs- & Abschnitt-Vermischung',
          en: 'Negation & cross-section mix-up trap',
          ne: 'नकारात्मक उल्ट्याउने र खण्ड मिसिने जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: directly contradicts “brechen ihre Aufgaben keineswegs einfach ab”.',
            ne: 'जाल: काम बीचमै छोडेर ल्यापटप बन्द गर्दैनन् (“keineswegs”) भनिएको छ, त्यसैले गलत हो।',
          },
          b: {
            en: 'Trap: grabs a rejected countermeasure from Section 4 (“pauschales Verbot ... geht an der Realität vorbei”) and mislabels it as an effect.',
            ne: 'जाल: चौथो खण्डमा अस्वीकार गरिएको उपाय (“pauschales Verbot”) तानेर यहाँ असरका रूपमा झुक्क्याइएको छ।',
          },
          c: {
            en: 'Exact match: paraphrases “Weg des geringsten Widerstands” and approving “Standardvorschläge ohne gründliche Prüfung”.',
            ne: 'सही उत्तर: सजिलो बाटो रोज्ने र राम्ररी नजाँची नियमित प्रस्ताव पास गर्ने कुरा ठ्याक्कै मिल्छ।',
          },
        },
        evidence: 'Vielmehr weichen sie unbewusst auf den Weg des geringsten Widerstands aus: Komplexe Freigaben werden vertagt, und Standardvorschläge werden ohne gründliche Prüfung durchgewinkt.',
        decodeNote: {
          en: 'Track lecture signposts (“Spannend ist die Verhaltensfolge...”, “Welche Gegenmaßnahmen greifen...”). Options often steal a phrase from the wrong section.',
          ne: 'व्याख्यानका मोड बुझाउने वाक्य (“Verhaltensfolge...”, “Gegenmaßnahmen...”) पछ्याउनुहोस्; गलत विकल्प अक्सर अर्को खण्डबाट तानिएको हुन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Map the lecture arc', ne: '१. व्याख्यानको क्रम बुझ्नुहोस्' },
        en: 'Questions in Hören T4 always follow the exact sequence of the lecture. Keep your eye on the current question AND the next one.',
        ne: 'Hören T4 का प्रश्नहरू व्याख्यानकै क्रममा आउँछन्; हालको प्रश्नसँगै अर्को प्रश्नमा पनि आँखा राख्नुहोस्।',
      },
      {
        label: { en: '2. Flag extreme traps', ne: '२. चरम शब्दबाट जोगिनुहोस्' },
        en: 'Distractors love absolutes (“unwiderlegbar”, “sämtliche”, “vollständig”). Check whether the lecturer actually hedged with “teilweise” or “eher”.',
        ne: 'झुक्याउने विकल्पमा “sämtliche / unwiderlegbar” जस्ता चरम शब्द हुन्छन्; बोल्नेले “teilweise / eher” भनेको जाँच्नुहोस्।',
      },
      {
        label: { en: '3. Verify on Play 2', ne: '३. दोस्रो प्लेमा प्रमाण पक्का गर्नुहोस्' },
        en: 'During Play 2, don’t just confirm your pick — verify why the other two options fail so a sneaky “keineswegs” never slips past you.',
        ne: 'दोस्रो प्लेमा आफ्नो उत्तर मात्र होइन, अरू दुई विकल्प किन गलत हुन् (“keineswegs”) भनेर पनि प्रमाणित गर्नुहोस्।',
      },
    ],
  },
]

const lesen = [
  {
    teil: 1,
    title: 'Wortschatz-Lückentext',
    suggestedMin: 10,
    directionsDe: 'Lesen Sie den folgenden Fachtext und wählen Sie für jede Lücke das passende Wort (a, b, c oder d).',
    document: {
      docType: 'cloze',
      header: 'Schwammstädte: Wie Beton wieder Wasser speichern lernt',
      subhead: 'Wissenschaftsjournal · Stadtökologie & Klimaanpassung',
      paragraphs: [
        {
          de: 'Jahrzehntelang folgte die europäische Stadtplanung einer einfachen Regel: Regenwasser sollte über versiegelte Flächen möglichst rasch in die Kanalisation abgeleitet werden. Angesichts häufiger Starkregenereignisse und anhaltender Hitzeperioden stößt dieses Prinzip jedoch zunehmend an seine Grenzen. Immer mehr Kommunen [1 ...] daher Konzepte der sogenannten Schwammstadt in Erwägung, bei denen begrünte Dächer, offene Mulden und durchlässige Pflastersteine Niederschläge vor Ort zurückhalten.',
          marks: [
            ['stößt dieses Prinzip jedoch zunehmend an seine Grenzen', 'clue'],
            ['in Erwägung', 'answer'],
          ],
        },
        {
          de: 'Entscheidend für den Erfolg ist allerdings nicht bloß der bauliche Umbau, sondern die dauerhafte Pflege der Grünflächen. Wenn gespeichertes Regenwasser in trockenen Sommermonaten wieder verdunstet, [2 ...] dies die Umgebungsluft spürbar ab und entlastet besonders dicht bebaute Viertel. Fachleute betonen gleichwohl, dass einzelne Vorzeigeprojekte allein keinen flächendeckenden Schutz vor Extremwetter garantieren.',
          marks: [
            ['in trockenen Sommermonaten wieder verdunstet', 'clue'],
            ['die Umgebungsluft spürbar ab', 'answer'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'mc4',
        prompt: 'Welches Verb passt in Lücke [1 ...]?',
        options: [
          { key: 'a', text: 'nehmen' },
          { key: 'b', text: 'ziehen' },
          { key: 'c', text: 'stellen' },
          { key: 'd', text: 'setzen' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Funktionsverb-Falle',
          en: 'Fixed verb-noun pairing trap',
          ne: 'निश्चित क्रिया-नाम जोडीको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: “nehmen” pairs with “in Kauf / in Anspruch”, NOT with “in Erwägung”.',
            ne: 'जाल: “nehmen” शब्द “in Kauf” वा “in Anspruch” सँग आउँछ, “in Erwägung” सँग मिल्दैन।',
          },
          b: {
            en: 'Exact match: “etwas in Erwägung ziehen” is the fixed C1 expression for considering an option.',
            ne: 'ठ्याक्कै मिल्छ: “etwas in Erwägung ziehen” (विचार गर्नु) जर्मनको निश्चित C1 जोडी हो।',
          },
          c: {
            en: 'Trap: “stellen” pairs with “in Frage / in Aussicht”, NOT “in Erwägung”.',
            ne: 'जाल: “stellen” चाहिँ “in Frage” वा “in Aussicht” सँग मात्र जान्छ।',
          },
          d: {
            en: 'Trap: “setzen” pairs with “in Gang / in Kraft”, NOT “in Erwägung”.',
            ne: 'जाल: “setzen” शब्द “in Gang” वा “in Kraft” सँग मिल्छ, यहाँ मिल्दैन।',
          },
        },
        evidence: 'Immer mehr Kommunen [1 ...] daher Konzepte der sogenannten Schwammstadt in Erwägung',
        decodeNote: {
          en: 'Never read only the word right next to the gap! In German, the partner noun (“in Erwägung”) often sits 6–8 words farther down the clause.',
          ne: 'खाली ठाउँको छेउको शब्द मात्र नपढ्नुहोस्! जर्मनमा क्रियाको जोडी (“in Erwägung”) ६–८ शब्द पर बसिरहेको हुन्छ।',
        },
      },
      {
        num: 2,
        format: 'mc4',
        prompt: 'Welches Verb passt in Lücke [2 ...]?',
        options: [
          { key: 'a', text: 'verringert' },
          { key: 'b', text: 'schwächt' },
          { key: 'c', text: 'kühlt' },
          { key: 'd', text: 'entzieht' },
        ],
        answer: 'c',
        trapTag: {
          de: 'Satzklammer- & Bedeutungs-Falle',
          en: 'Clause-end prefix & meaning trap',
          ne: 'वाक्यको अन्त्यको उपसर्ग र अर्थको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: “verringern” cannot take the separable prefix “ab” at the end of the clause.',
            ne: 'जाल: “verringern” वाक्यको अन्त्यमा रहेको “ab” उपसर्गसँग जोडिँदैन।',
          },
          b: {
            en: 'Trap: “abschwächen” IS a real prefix verb, but you weaken an effect or storm — you cannot “weaken ambient air” (“Umgebungsluft”).',
            ne: 'जाल: “abschwächen” सही शब्द भए पनि यसले असर कम गर्छ, “Umgebungsluft” (वरपरको हावा) लाई कमजोर पार्ने भनिँदैन।',
          },
          c: {
            en: 'Exact match: “kühlt ... die Umgebungsluft spürbar ab” (“abkühlen”) fits both the separable prefix “ab” and the meaning of evaporation cooling air.',
            ne: 'सही उत्तर: “abkühlen” ले “ab” उपसर्ग र बाफ उड्दा वरपरको हावा चिसो पार्ने अर्थ दुवै ठ्याक्कै पूरा गर्छ।',
          },
          d: {
            en: 'Trap: “entziehen” requires a dative + accusative pair (e.g. “der Luft Wärme entziehen”) and never pairs with “ab”.',
            ne: 'जाल: “entziehen” लाई Dativ + Akkusativ चाहिन्छ र “ab” सँग कहिल्यै मिल्दैन।',
          },
        },
        evidence: 'Wenn gespeichertes Regenwasser in trockenen Sommermonaten wieder verdunstet, [2 ...] dies die Umgebungsluft spürbar ab',
        decodeNote: {
          en: 'Always scan to the comma or period before picking a verb: the trailing “ab” instantly kills options without a matching separable verb, then the object (“Umgebungsluft”) narrows down to “abkühlen”.',
          ne: 'क्रिया छान्नुअघि जहिले कमा वा पूर्णविरामसम्म पढ्नुहोस्: अन्त्यको “ab” देख्नेबित्तिकै नमिल्ने विकल्प काटिन्छन् र “Umgebungsluft” ले “kühlt ... ab” पक्का गर्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Scan the full sentence bracket', ne: '१. पूरा वाक्यको घेरा हेर्नुहोस्' },
        en: 'Before reading the 4 options, scan right to the end of the clause for fixed partners (“in Erwägung”), prepositions, or separable prefixes (“ab”).',
        ne: '४ विकल्प हेर्नुअघि वाक्यको अन्त्यसम्म पुगेर निश्चित जोडी (“in Erwägung”), प्रपोजिसन वा छुटिने उपसर्ग (“ab”) खोज्नुहोस्।',
      },
      {
        label: { en: '2. Test grammar AND object fit', ne: '२. व्याकरण र शब्दको मेल जाँच्नुहोस्' },
        en: 'At C1, at least one wrong option fits the grammar (“abschwächen”) yet clashes with the noun (“Umgebungsluft”). Check both.',
        ne: 'C1 मा एउटा गलत विकल्प व्याकरणमा मिल्ने (“abschwächen”) तर नामसँग नमिल्ने हुन्छ; दुवै पक्ष जाँच्नुहोस्।',
      },
      {
        label: { en: '3. Cap T1 at 10 minutes', ne: '३. T1 १० मिनेटमै सक्नुहोस्' },
        en: 'Lesen T1 is your speed bank for the 65-minute module. Don’t stall over one gap — mark your best grammatical fit and move to T2.',
        ne: '६५ मिनेटको Lesen मा T1 छिटो सकाउने भाग हो; एउटै खाली ठाउँमा नअड्की १० मिनेटभित्र T2 मा जानुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Fachtext / Studie',
    suggestedMin: 20,
    directionsDe: 'Lesen Sie den folgenden Artikel über eine europäische Lesestudie. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.',
    document: {
      docType: 'article',
      header: 'Lesen auf Papier oder Bildschirm? Was die Gedächtnisforschung tatsächlich zeigt',
      subhead: 'Forschung & Bildung · Metastudie zur digitalen Lesekompetenz',
      paragraphs: [
        {
          de: 'Wer komplexe Inhalte nachhaltig erfassen will, greift nicht selten lieber zum Ausdruck als zum Tablet. Eine groß angelegte europäische Metastudie mit Daten von über 170.000 Teilnehmenden bestätigt dieses Bauchgefühl – allerdings differenzierter als oft behauptet. Bei belletristischen Texten wie Romanen oder Kurzgeschichten traten zwischen Papier und Bildschirm kaum messbare Leistungsunterschiede auf. Bei anspruchsvollen Sachtexten hingegen behauptete das gedruckte Medium einen kleinen, aber stabilen Vorsprung, insbesondere unter knapp bemessenem Zeitdruck.',
          marks: [
            ['Bei belletristischen Texten wie Romanen oder Kurzgeschichten traten zwischen Papier und Bildschirm kaum messbare Leistungsunterschiede auf', 'trap'],
            ['Bei anspruchsvollen Sachtexten hingegen behauptete das gedruckte Medium einen kleinen, aber stabilen Vorsprung, insbesondere unter knapp bemessenem Zeitdruck', 'answer'],
          ],
        },
        {
          de: 'Entgegen verbreiteten Annahmen liegt dies weniger an der Bildschirmstrahlung oder rascher Augenermüdung. Kognitionspsychologen verweisen stattdessen auf die sogenannte Hypothese der oberflächlichen Verarbeitung: Weil wir digitale Geräte im Alltag vorwiegend für schnelles Überfliegen, Scrollen und Kurznachrichten nutzen, schalten wir auch bei Fachartikeln unbewusst in einen oberflächlicheren Lesemodus. In der Folge überschätzen Lesende am Bildschirm systematisch ihr eigenes Textverständnis und investieren zu wenig mentale Kontrolle.',
          marks: [
            ['Entgegen verbreiteten Annahmen liegt dies weniger an der Bildschirmstrahlung oder rascher Augenermüdung', 'trap'],
            ['überschätzen Lesende am Bildschirm systematisch ihr eigenes Textverständnis', 'clue'],
          ],
        },
        {
          de: 'Bemerkenswert ist zudem der Blick auf die Generation der sogenannten Digital Natives, die mit Smartphones und Laptops aufgewachsen ist. Anders als lange vermutet, hat sich der Vorsprung des gedruckten Textes in jüngeren Erhebungen keineswegs nivelliert, sondern sogar leicht vergrößert. Dennoch warnen die Forschenden ausdrücklich vor pauschalen Technikverboten im Studium: Wer beim digitalen Lesen gezielt Randnotizen anlegt und Benachrichtigungen abschaltet, kann den Rückstand weitgehend ausgleichen.',
          marks: [
            ['hat sich der Vorsprung des gedruckten Textes in jüngeren Erhebungen keineswegs nivelliert, sondern sogar leicht vergrößert', 'answer'],
            ['warnen die Forschenden ausdrücklich vor pauschalen Technikverboten im Studium', 'trap'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'mc3',
        prompt: 'Was ergibt die europäische Metastudie zum Vergleich zwischen Papier und Bildschirm?',
        options: [
          { key: 'a', text: 'Bei Romanen und Kurzgeschichten schneiden gedruckte Bücher klar besser ab als Bildschirme.' },
          { key: 'b', text: 'Bei komplexen Sachtexten bleibt Papier vor allem bei Zeitknappheit leicht im Vorteil.' },
          { key: 'c', text: 'Schwächere Leseergebnisse am Bildschirm entstehen hauptsächlich durch müde Augen.' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Textsorten- & Mythos-Falle',
          en: 'Genre swap & debunked-myth trap',
          ne: 'पाठको प्रकार साट्ने र खण्डित भ्रमको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: swaps the two genres — for fiction (“belletristische Texte”), the study found almost NO measurable difference.',
            ne: 'जाल: दुई खालको पाठ साटिएको छ — उपन्यास वा कथामा कागज र स्क्रिनबीच खासै फरक भेटिएन।',
          },
          b: {
            en: 'Exact match: mirrors “Bei anspruchsvollen Sachtexten ... stabilen Vorsprung, insbesondere unter knapp bemessenem Zeitdruck”.',
            ne: 'सही उत्तर: गहिरो विषयगत लेखमा र विशेषगरी समय कम हुँदा कागज अलि अगाडि देखिएको कुरा ठ्याक्कै मिल्छ।',
          },
          c: {
            en: 'Trap: repeats the debunked assumption (“Entgegen verbreiteten Annahmen liegt dies weniger an ... rascher Augenermüdung”).',
            ne: 'जाल: आँखा थाकेर हुन्छ भन्ने त गलत धारणा हो भनेर लेखमै खण्डन गरिएको छ (“liegt dies weniger an...”)।',
          },
        },
        evidence: 'Bei anspruchsvollen Sachtexten hingegen behauptete das gedruckte Medium einen kleinen, aber stabilen Vorsprung, insbesondere unter knapp bemessenem Zeitdruck.',
        decodeNote: {
          en: 'In C1 study texts, watch for “Entgegen verbreiteten Annahmen” and “hingegen”: Goethe tests whether you can separate the myth from the finding and Genre A from Genre B.',
          ne: 'C1 अध्ययन लेखमा “Entgegen verbreiteten Annahmen” र “hingegen” हेर्नुहोस्: भ्रम र वास्तविक नतिजा छुट्याउनु नै मुख्य जाँच हो।',
        },
      },
      {
        num: 2,
        format: 'mc3',
        prompt: 'Welches Bild zeigen neuere Erhebungen bei jungen, digital geprägten Lesenden?',
        options: [
          { key: 'a', text: 'Der Vorteil gedruckter Texte ist auch bei dieser Generation nicht verschwunden.' },
          { key: 'b', text: 'Die Studienautoren fordern daher ein grundsätzliches Verbot von Tablets an Hochschulen.' },
          { key: 'c', text: 'Jüngere Lesende erkennen ihre eigenen Verständnislücken am Bildschirm besonders genau.' },
        ],
        answer: 'a',
        trapTag: {
          de: 'Erwartungsbruch- & Übertreibungs-Falle',
          en: 'Broken-expectation & overstatement trap',
          ne: 'अपेक्षा उल्टिने र बढाइचढाइको जाल',
        },
        whyOptions: {
          a: {
            en: 'Exact match: paraphrases “hat sich der Vorsprung ... keineswegs nivelliert, sondern sogar leicht vergrößert”.',
            ne: 'सही उत्तर: नयाँ पुस्तामा पनि कागजको फाइदा घटेको छैन बरु थोरै बढेको छ भन्ने कुरा ठ्याक्कै मिल्छ।',
          },
          b: {
            en: 'Trap: flips “warnen ausdrücklich vor pauschalen Technikverboten” into demanding a ban.',
            ne: 'जाल: अनुसन्धानकर्ताले त प्रविधि निषेध नगर्न चेतावनी दिएका छन्, निषेध मागेका होइनन्।',
          },
          c: {
            en: 'Trap: unsupported twist — Paragraph 2 says screen readers systematically *overestimate* comprehension, with no exception for younger readers.',
            ne: 'जाल: अनुच्छेद २ मा स्क्रिनमा पढ्नेले आफ्नो बुझाइ चाहिनेभन्दा बढी ठान्छन् भनिएको छ; युवा अपवाद हुन् भनिएको छैन।',
          },
        },
        evidence: 'Anders als lange vermutet, hat sich der Vorsprung des gedruckten Textes in jüngeren Erhebungen keineswegs nivelliert, sondern sogar leicht vergrößert.',
        decodeNote: {
          en: 'High-value C1 vocabulary check: “sich nivellieren” = to level out / disappear. Paired with “keineswegs ... sondern sogar vergrößert”, it confirms the gap persisted.',
          ne: 'महत्त्वपूर्ण C1 शब्द: “sich nivellieren” भनेको बराबर भएर हराउनु हो; “keineswegs” लागेपछि फाइदा नहराएको पक्का हुन्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Read question stems first', ne: '१. प्रश्नको मूल वाक्य पहिला पढ्नुहोस्' },
        en: 'Scan the stems (not all 3 options yet) to anchor each item to its paragraph — T2 questions strictly follow paragraph order.',
        ne: 'पहिले प्रश्नको मुख्य लाइन पढेर कुन अनुच्छेदमा उत्तर छ पत्ता लगाउनुहोस् — T2 का प्रश्न अनुच्छेदकै क्रममा हुन्छन्।',
      },
      {
        label: { en: '2. Hunt contrast markers', ne: '२. विरोध जनाउने शब्द खोज्नुहोस्' },
        en: 'Circle “hingegen”, “Entgegen”, “Anders als vermutet”, and “Dennoch” — almost every C1 T2 answer sits right beside a contrast pivot.',
        ne: '“hingegen”, “Entgegen”, “Anders als vermutet”, र “Dennoch” मा घेरा लगाउनुहोस् — धेरैजसो C1 उत्तर यिनैसँगै हुन्छन्।',
      },
      {
        label: { en: '3. Verify against common sense', ne: '३. अनुमान होइन पाठलाई विश्वास गर्नुहोस्' },
        en: 'C1 deliberately picks findings that go against everyday intuition (e.g. Digital Natives still doing better on paper). Trust the text, never assumptions.',
        ne: 'C1 ले जानाजानी सामान्य अनुमानभन्दा उल्टो नतिजा छान्छ (जस्तै युवामा पनि कागज राम्रो)। आफ्नै सोच होइन, पाठको प्रमाण मान्नुहोस्।',
      },
    ],
  },
  {
    teil: 3,
    title: 'Text mit Sätzen rekonstruieren',
    suggestedMin: 20,
    directionsDe: 'Lesen Sie die Reportage über europäische Nachtzüge. Welcher der Sätze (a–d) passt in welche Lücke ([1] und [2])? Zwei Sätze bleiben übrig.',
    document: {
      docType: 'article',
      header: 'Nachtzüge auf dem Prüfstand: Warum das Comeback auf Schienen stockt',
      subhead: 'Verkehrsreportage · Europäische Mobilität',
      paragraphs: [
        {
          de: 'Auf den ersten Blick erlebt der europäische Nachtzug eine bemerkenswerte Renaissance. Neue Linien verbinden wieder Wien, Zürich, Brüssel und Berlin, und gerade in den Sommermonaten sind Liegewagen oft Wochen im Voraus ausgebucht. [1] Denn hinter den vollen Buchungsportalen verbergen sich hohe Betriebskosten, veraltete Waggons und ein kompliziertes Geflecht nationaler Bahnregeln.',
          marks: [
            ['Neue Linien verbinden wieder Wien, Zürich, Brüssel und Berlin', 'clue'],
            ['Wochen im Voraus ausgebucht', 'clue'],
            ['Denn hinter den vollen Buchungsportalen verbergen sich hohe Betriebskosten', 'answer'],
          ],
        },
        {
          de: 'Ein weiteres Nadelöhr entsteht, sobald ein Zug eine Staatsgrenze überquert. Jedes Land nutzt teils eigene Stromsysteme, Signalsprachen und Zulassungsverfahren, sodass Lokomotiven und Personal unterwegs gewechselt werden müssen. [2] Erst wenn einheitliche europäische Standards und verlässliche Nachttrassen für den Personenverkehr gesichert sind, kann die Schiene im Fernverkehr wirklich mit dem Flugzeug mithalten.',
          marks: [
            ['Lokomotiven und Personal unterwegs gewechselt werden müssen', 'clue'],
            ['Erst wenn einheitliche europäische Standards und verlässliche Nachttrassen', 'answer'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'match',
        prompt: 'Welcher Satz passt in Lücke [1]?',
        options: [
          { key: 'a', text: 'Aus diesem Grund entscheiden sich immer mehr Reisende für günstige Schlafkabinen statt für Kurzstreckenflüge.' },
          { key: 'b', text: 'Wirtschaftlich betrachtet stehen viele dieser Verbindungen jedoch auf wackligen Beinen.' },
          { key: 'c', text: 'Allerdings senken moderne Mehrsystemlokomotiven diese technischen Hürden bereits vollständig ab.' },
          { key: 'd', text: 'Hinzu kommt, dass nächtliche Gleiskapazitäten oft vorrangig an Güterzüge und Baustellen vergeben werden.' },
        ],
        answer: 'b',
        trapTag: {
          de: 'Kohäsions- & Kausalbrücken-Falle',
          en: 'Cohesion & cause-bridge trap',
          ne: 'वाक्य-जडान र कारण पुलको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: “Aus diesem Grund” doesn’t follow “ausgebucht”, and it completely breaks the “Denn ... hohe Betriebskosten” explanation right after [1].',
            ne: 'जाल: “Aus diesem Grund” बुकिङ भरिएको कुरापछि मिल्दैन, अनि [1] पछि आउने “Denn ... hohe Betriebskosten” सँग त झन् जोडिँदैन।',
          },
          b: {
            en: 'Exact match: “dieser Verbindungen” links back to “Neue Linien”, “jedoch” flips the upbeat opening, and “auf wackligen Beinen” directly sets up “Denn ... hohe Betriebskosten”.',
            ne: 'ठ्याक्कै मिल्छ: “dieser Verbindungen” ले “Neue Linien” समात्छ, “jedoch” ले सकारात्मक सुरुवात उल्ट्याउँछ र पछाडिको “Denn” को कारण खुलाउँछ।',
          },
          c: {
            en: 'Trap: refers to “diese technischen Hürden” and locomotives, which have NOT been introduced yet in Paragraph 1.',
            ne: 'जाल: “diese technischen Hürden” र लोकोमोटिभको कुरा अनुच्छेद १ मा अझै आएको नै छैन।',
          },
          d: {
            en: 'Trap: “Hinzu kommt” adds a second problem, whereas before [1] only positive demand was described — no first problem exists yet.',
            ne: 'जाल: “Hinzu kommt” ले अर्को समस्या थप्छ, तर [1] अघि त सकारात्मक माग मात्र थियो, पहिलो समस्या आएकै छैन।',
          },
        },
        evidence: 'Wochen im Voraus ausgebucht. [1] Denn hinter den vollen Buchungsportalen verbergen sich hohe Betriebskosten',
        decodeNote: {
          en: 'In Lesen T3, read the sentence AFTER the gap with double care! Here, “Denn” demands a critical claim inside [1] that high operating costs can explain.',
          ne: 'Lesen T3 मा खाली ठाउँपछिको वाक्य दोब्बर ध्यानले पढ्नुहोस्! यहाँको “Denn” ले [1] भित्र कुनै नकारात्मक वा आर्थिक कमजोरीको वाक्य खोजिरहेको छ।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt: 'Welcher Satz passt in Lücke [2]?',
        options: [
          { key: 'a', text: 'Aus diesem Grund entscheiden sich immer mehr Reisende für günstige Schlafkabinen statt für Kurzstreckenflüge.' },
          { key: 'b', text: 'Wirtschaftlich betrachtet stehen viele dieser Verbindungen jedoch auf wackligen Beinen.' },
          { key: 'c', text: 'Allerdings senken moderne Mehrsystemlokomotiven diese technischen Hürden bereits vollständig ab.' },
          { key: 'd', text: 'Hinzu kommt, dass nächtliche Gleiskapazitäten oft vorrangig an Güterzüge und Baustellen vergeben werden.' },
        ],
        answer: 'd',
        trapTag: {
          de: 'Wort-Echo- & Logikbruch-Falle',
          en: 'Word-echo & logic-clash trap',
          ne: 'शब्द-इको र तर्क टकरावको जाल',
        },
        whyOptions: {
          a: {
            en: 'Trap: makes no logical sense after cross-border locomotive swaps and doesn’t explain “verlässliche Nachttrassen”.',
            ne: 'जाल: सिमानामा इन्जिन फेर्नुपर्ने समस्यापछि यात्रु बढे भन्ने तर्क मिल्दैन।',
          },
          b: {
            en: 'Already fits [1]; here it would break the transition from border logistics to night track slots.',
            ne: 'यो [1] मा मिल्छ; यहाँ राख्दा सिमानाको समस्याबाट रात्रि ट्र्याकको कुरामा जाने प्रवाह टुट्छ।',
          },
          c: {
            en: 'Trap: echoes “Lokomotiven” as bait, but “bereits vollständig” directly contradicts the next sentence (“Erst wenn einheitliche Standards ... gesichert sind”).',
            ne: 'जाल: “Lokomotiven” शब्द दोहोरिएर झुक्याउँछ, तर “bereits vollständig” ले लगत्तै आउने “Erst wenn ...” सँग सिधै बाझिन्छ।',
          },
          d: {
            en: 'Exact match: “Hinzu kommt” adds a track-capacity obstacle after border friction, and “nächtliche Gleiskapazitäten” unlocks “verlässliche Nachttrassen” in the closing sentence.',
            ne: 'ठ्याक्कै मिल्छ: “Hinzu kommt” ले अर्को बाधा थप्छ र “nächtliche Gleiskapazitäten” ले अन्तिम वाक्यको “verlässliche Nachttrassen” सँग सिधा पुल बनाउँछ।',
          },
        },
        evidence: 'Lokomotiven und Personal unterwegs gewechselt werden müssen. [2] Erst wenn einheitliche europäische Standards und verlässliche Nachttrassen',
        decodeNote: {
          en: 'Never match a sentence just because it repeats a noun (“Lokomotiven”). Check BOTH seams: back-link (“Hinzu kommt”) + forward-link (“Gleiskapazitäten” → “Nachttrassen”).',
          ne: 'शब्द दोहोरियो (“Lokomotiven”) भन्दैमा वाक्य नछान्नुहोस्। अगाडि (“Hinzu kommt”) र पछाडि (“Gleiskapazitäten” → “Nachttrassen”) दुवै जोर्नी मिलाउनुहोस्।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Lock onto link words', ne: '१. जोड्ने शब्द पक्रिनुहोस्' },
        en: 'Underline pronouns and connectors in every candidate sentence (“dieser”, “jedoch”, “Hinzu kommt”, “Allerdings”) — they tell you what MUST precede it.',
        ne: 'हरेक विकल्प वाक्यका जोड्ने शब्द (“dieser”, “jedoch”, “Hinzu kommt”) रेखांकित गर्नुहोस् — यिनले अगाडि के हुनुपर्छ भन्छन्।',
      },
      {
        label: { en: '2. Check the sentence AFTER the gap', ne: '२. खाली ठाउँपछिको वाक्य जाँच्नुहोस्' },
        en: 'Half of all T3 traps pass the left seam and crash on the right seam (“Denn...”, “Erst wenn...”). Always read 1 sentence back AND 1 forward.',
        ne: 'आधा T3 जाल देब्रेतिर मिल्छन् तर दायाँतिर (“Denn...”, “Erst wenn...”) टुट्छन्। एक वाक्य अगाडि र एक पछाडि दुवै पढ्नुहोस्।',
      },
      {
        label: { en: '3. Beware word-echo bait', ne: '३. शब्द दोहोरिने चाराबाट बच्नुहोस्' },
        en: 'If a candidate repeats a rare word from the paragraph (“Lokomotiven”), pause immediately and check whether it contradicts the next line.',
        ne: 'यदि विकल्पमा अनुच्छेदको खास शब्द (“Lokomotiven”) जस्ताको तस्तै दोहोरियो भने, तुरुन्त अर्को लाइनसँग बाझिन्छ कि जाँच्नुहोस्।',
      },
    ],
  },
  {
    teil: 4,
    title: 'Standpunkte verorten',
    suggestedMin: 15,
    directionsDe: 'Sie lesen vier kurze Fachkommentare zum Einsatz künstlicher Intelligenz im Hochschulstudium (A–D). Welcher Text passt zu welcher Aussage?',
    document: {
      docType: 'opinions',
      header: 'Debatte: Künstliche Intelligenz im Hochschulstudium — vier Fachstimmen',
      cards: [
        {
          key: 'A',
          title: 'Prof. Dr. M. Lindner',
          meta: 'Sprachwissenschaft',
          de: 'Wer Rohfassungen von Seminararbeiten an Sprachmodelle delegiert, verliert weit mehr als bloße Schreibübung. Erst im mühsamen Ringen um den passenden Ausdruck klären sich unscharfe Gedanken zu belastbaren Argumenten. Da Erkennungssoftware ohnehin unzuverlässig bleibt, müssen Hochschulen stärker auf Prozessprotokolle und mündliche Rückfragen setzen, statt auf Verbote zu hoffen.',
          marks: [
            ['Rohfassungen von Seminararbeiten an Sprachmodelle delegiert', 'answer'],
            ['Erst im mühsamen Ringen um den passenden Ausdruck klären sich unscharfe Gedanken', 'answer'],
            ['Prozessprotokolle und mündliche Rückfragen', 'trap'],
          ],
        },
        {
          key: 'B',
          title: 'Dr. S. Farouk',
          meta: 'Hochschuldidaktik',
          de: 'In der Debatte wird oft übersehen, wie ungleich sprachliche Startbedingungen im Hörsaal sind. Gerade internationale Studierende oder Erstakademiker gewinnen durch gezieltes sprachliches Feedback eine fairere Chance, ihre fachliche Eigenleistung sichtbar zu machen. Voraussetzung sind allerdings transparente Leitlinien, wo stilistische Überarbeitung endet und unzulässige Textübernahme beginnt.',
          marks: [
            ['sprachliche Startbedingungen', 'trap'],
            ['fachliche Eigenleistung sichtbar zu machen', 'trap'],
            ['transparente Leitlinien', 'clue'],
          ],
        },
        {
          key: 'C',
          title: 'Prof. Dr. H. Baumann',
          meta: 'Informatik & Recht',
          de: 'Mich beunruhigt weniger das Verhalten einzelner Studierender als die Sorglosigkeit vieler Hochschulleitungen. Überhastete Lizenzverträge mit kommerziellen Cloud-Anbietern werfen ungelöste Fragen zu Datenschutz, Urheberrecht und dauerhafter Abhängigkeit auf. Statt Lehrende zu Kontrolleuren zu machen, sollte der Staat datensichere, offene Campus-Systeme finanzieren.',
          marks: [
            ['Lizenzverträge mit kommerziellen Cloud-Anbietern', 'clue'],
            ['datensichere, offene Campus-Systeme', 'clue'],
          ],
        },
        {
          key: 'D',
          title: 'Dr. E. Novak',
          meta: 'Bildungsökonomie',
          de: 'In fast allen akademischen Berufen gehört es künftig zum Alltag, maschinelle Entwürfe kritisch zu überprüfen, erfundene Quellen aufzudecken und einseitige Zusammenfassungen zu korrigieren. Universitäten sollten genau diese Prüfkompetenz ins Zentrum ihrer Benotung rücken: Wer einen KI-Text fachlich seziert und belegt nachbessert, beweist mehr Souveränität als jemand, der alte Aufgabenformate reproduziert.',
          marks: [
            ['maschinelle Entwürfe kritisch zu überprüfen, erfundene Quellen aufzudecken', 'answer'],
            ['genau diese Prüfkompetenz ins Zentrum ihrer Benotung rücken', 'answer'],
          ],
        },
      ],
    },
    questions: [
      {
        num: 1,
        format: 'match',
        prompt: 'Wer plädiert dafür, das kritische Überprüfen fehlerhafter KI-Entwürfe direkt als Prüfungsleistung zu bewerten?',
        options: [
          { key: 'A', text: 'Prof. Dr. M. Lindner (Sprachwissenschaft)' },
          { key: 'B', text: 'Dr. S. Farouk (Hochschuldidaktik)' },
          { key: 'C', text: 'Prof. Dr. H. Baumann (Informatik & Recht)' },
          { key: 'D', text: 'Dr. E. Novak (Bildungsökonomie)' },
        ],
        answer: 'D',
        trapTag: {
          de: 'Stichwort-Überlappung',
          en: 'Shared-topic overlap trap',
          ne: 'उस्तै विषय मिसिने जाल',
        },
        whyOptions: {
          A: {
            en: 'Trap: also proposes changing exams (“Prozessprotokolle und mündliche Rückfragen”), but to verify writing process — NOT grading how students audit flawed AI drafts.',
            ne: 'जाल: यहाँ पनि परीक्षा बदल्ने कुरा छ (“Prozessprotokolle”), तर KI को गलत ड्राफ्ट जाँचेर अङ्क दिने प्रस्ताव होइन।',
          },
          B: {
            en: 'Calls for clear rules on language editing, not turning AI fact-checking into the graded exam task.',
            ne: 'यहाँ भाषा सुधारको स्पष्ट नियम मात्र मागिएको छ, KI जाँचलाई परीक्षाको अङ्क बनाउने कुरा छैन।',
          },
          C: {
            en: 'Focuses on privacy, copyright, and publicly funded campus servers, not student grading formats.',
            ne: 'यो डेटा सुरक्षा, कपिराइट र खुला क्याम्पस सिस्टमबारे हो, परीक्षा मूल्याङ्कनबारे होइन।',
          },
          D: {
            en: 'Exact match: puts checking drafts and exposing invented sources (“erfundene Quellen aufzudecken”) right at the heart of grading (“ins Zentrum ihrer Benotung”).',
            ne: 'ठ्याक्कै मिल्छ: नक्कली स्रोत पत्ता लगाउने र मेसिनको ड्राफ्ट जाँच्ने सीपलाई नै अङ्क दिने केन्द्र बनाउनु पर्छ भनिएको छ।',
          },
        },
        evidence: 'maschinelle Entwürfe kritisch zu überprüfen, erfundene Quellen aufzudecken ... genau diese Prüfkompetenz ins Zentrum ihrer Benotung rücken',
        decodeNote: {
          en: 'In Lesen T4, two authors often touch the same broad theme (here: assessment in A and D). Match the exact mechanism, not the broad topic.',
          ne: 'Lesen T4 मा दुई लेखकले एउटै व्यापक विषय (यहाँ A र D दुवैमा मूल्याङ्कन) छुन्छन्। विषय होइन, ठ्याक्कै उपाय मिलाउनुहोस्।',
        },
      },
      {
        num: 2,
        format: 'match',
        prompt: 'Wer befürchtet, dass das Auslagern von Entwürfen einen zentralen Schritt des eigenen Denkprozesses zerstört?',
        options: [
          { key: 'A', text: 'Prof. Dr. M. Lindner (Sprachwissenschaft)' },
          { key: 'B', text: 'Dr. S. Farouk (Hochschuldidaktik)' },
          { key: 'C', text: 'Prof. Dr. H. Baumann (Informatik & Recht)' },
          { key: 'D', text: 'Dr. E. Novak (Bildungsökonomie)' },
        ],
        answer: 'A',
        trapTag: {
          de: 'Themen-Nachbarschafts-Falle',
          en: 'Adjacent-concept trap',
          ne: 'नजिकको धारणा मिसिने जाल',
        },
        whyOptions: {
          A: {
            en: 'Exact match: warns that delegating drafts destroys the struggle where vague thoughts become solid arguments (“klären sich unscharfe Gedanken”).',
            ne: 'सही उत्तर: ड्राफ्ट अरूलाई जिम्मा लगाउँदा अस्पष्ट विचार स्पष्ट तर्क बन्ने प्रक्रिया नै हराउँछ भनिएको छ।',
          },
          B: {
            en: 'Trap: mentions “fachliche Eigenleistung”, yet argues AI language feedback *helps* reveal it rather than destroying thinking.',
            ne: 'जाल: यहाँ “fachliche Eigenleistung” शब्द आए पनि यसले KI को भाषा सहयोगलाई सकारात्मक अवसर मानेको छ।',
          },
          C: {
            en: 'Worries about institutional contracts and legal risks, not cognitive writing struggles.',
            ne: 'यहाँ संस्थागत सम्झौता र कानुनी जोखिमको चिन्ता छ, लेखन-चिन्तन प्रक्रियाको होइन।',
          },
          D: {
            en: 'Embraces working with machine drafts as a real-world analytical skill rather than warning against them.',
            ne: 'यहाँ मेसिनको ड्राफ्टलाई जाँच्ने सीपको रूपमा समर्थन गरिएको छ, सोच हराउँछ भनिएको छैन।',
          },
        },
        evidence: 'Wer Rohfassungen von Seminararbeiten an Sprachmodelle delegiert ... Erst im mühsamen Ringen um den passenden Ausdruck klären sich unscharfe Gedanken zu belastbaren Argumenten.',
        decodeNote: {
          en: 'Check polarity first! Text B mentions “Eigenleistung” positively, while Text A expresses a warning (“verliert weit mehr...”) matching “befürchtet ... zerstört”.',
          ne: 'पहिले दृष्टिकोण सकारात्मक कि नकारात्मक जाँच्नुहोस्! Text B ले सकारात्मक कुरा गर्छ, तर प्रश्नको “befürchtet” सँग Text A को चेतावनी मात्र मिल्छ।',
        },
      },
    ],
    protocol: [
      {
        label: { en: '1. Tag each card in 3 words', ne: '१. हरेक कार्डलाई ३ शब्दमा चिनो लगाउनुहोस्' },
        en: 'Skim Cards A–D once and write a 3-word core thesis next to each letter (A: writing = thinking, B: equity/rules, C: privacy/open-source, D: grade AI-checking).',
        ne: 'A–D छिटो पढेर हरेकको छेउमा ३ शब्दमा मूल कुरा लेख्नुहोस् (A: लेखाइ=सोचाइ, B: समान अवसर, C: डेटा/कानुन, D: जाँच-मूल्याङ्कन)।',
      },
      {
        label: { en: '2. Match attitude, not buzzwords', ne: '२. शब्द होइन, धारणा मिलाउनुहोस्' },
        en: 'All four cards use the same topic vocabulary (“Studierende”, “KI”, “Prüfung”). Match the verb of stance (“befürchtet”, “plädiert”) plus the exact mechanism.',
        ne: 'चारै कार्डमा उस्तै शब्द दोहोरिन्छन्; “befürchtet” वा “plädiert” जस्तो दृष्टिकोण र ठ्याक्कै उपाय मिलाउनुहोस्।',
      },
      {
        label: { en: '3. Cross-check the runner-up', ne: '३. दोस्रो नजिकको कार्ड पक्का काट्नुहोस्' },
        en: 'Always identify the second-closest card and verify why it fails — that 5-second check catches almost every C1 T4 trap.',
        ne: 'सधैँ दोस्रो नजिक देखिने कार्ड किन गलत हो भनेर ५ सेकेन्ड जाँच्नुहोस् — यसले लगभग सबै T4 जाल समात्छ।',
      },
    ],
  },
]

const schreiben = [
  {
    teil: 1,
    title: 'Stellungnahme / Essay',
    taskType: 'essay',
    suggestedMin: 50,
    targetWords: 230,
    minWordsKillSwitch: 115,
    pointsLabel: '60 / 100 Pkt.',
    register: 'neutral',
    directionsDe: 'In einem Online-Debattenforum einer überregionalen Zeitung wird diskutiert, ob nach dem Schulabschluss ein verpflichtendes Gesellschaftsjahr für alle jungen Erwachsenen eingeführt werden sollte. Verfassen Sie eine strukturierte Stellungnahme (ca. 230 Wörter) und gehen Sie auf alle vier Punkte ein.',
    bullets: [
      {
        de: 'Legen Sie dar, warum ein verpflichtendes Gesellschaftsjahr derzeit intensiv diskutiert wird.',
        en: 'Explain why a mandatory civic-service year is being hotly debated right now.',
        ne: 'अनिवार्य सामाजिक सेवा वर्षबारे अहिले किन तीव्र बहस भइरहेको छ स्पष्ट पार्नुहोस्।',
      },
      {
        de: 'Nennen Sie zentrale Argumente für ein solches Pflichtjahr und bewerten Sie diese kritisch.',
        en: 'Give key arguments in favor of such a mandatory year and evaluate them critically.',
        ne: 'यसको पक्षमा मुख्य तर्कहरू दिनुहोस् र तिनको आलोचनात्मक मूल्याङ्कन गर्नुहोस्।',
      },
      {
        de: 'Erläutern Sie mögliche Nachteile für junge Menschen und die wirtschaftliche Entwicklung.',
        en: 'Explain possible drawbacks for young people and economic development.',
        ne: 'युवापुस्ता र आर्थिक विकासमा पर्न सक्ने बेफाइदाहरू व्याख्या गर्नुहोस्।',
      },
      {
        de: 'Skizzieren Sie eine überzeugende Alternative und formulieren Sie ein abgewogenes Fazit.',
        en: 'Outline a convincing alternative and draw a balanced conclusion.',
        ne: 'बलियो विकल्प प्रस्तुत गर्नुहोस् र सन्तुलित निष्कर्ष लेख्नुहोस्।',
      },
    ],
    rubric: [
      {
        criterion: 'Aufgabenerfüllung',
        en: 'Covers all 4 prompt bullets in full depth, maintains a clear analytical line, and hits ~230 words without padding.',
        ne: 'चारै बुँदा गहिराइमा समेटिएको, स्पष्ट विश्लेषणात्मक धारणा भएको र गफ नगरी करिब २३० शब्द पुर्‍याएको।',
      },
      {
        criterion: 'Kohärenz / Textaufbau',
        en: 'Logical paragraph flow (context → pros + critique → cons → alternative + conclusion) joined by C1 transitions.',
        ne: 'अनुच्छेदहरूको तार्किक क्रम र C1 स्तरका जोड्ने शब्दहरूले बनेको सहज प्रवाह।',
      },
      {
        criterion: 'Ausdruck / Wortschatz',
        en: 'Precise public-debate German, varied noun-verb phrases, no repetitive B1 fillers (“ich finde”, “sehr gut”).',
        ne: 'सटीक बहसको जर्मन, विविध क्रिया-नाम अभिव्यक्ति, र “ich finde / sehr gut” जस्ता सामान्य दोहोरिने शब्द नभएको।',
      },
      {
        criterion: 'Korrektheit',
        en: 'Accurate complex clauses (passive, Konjunktiv II, participial phrases), reliable case endings, and clean commas.',
        ne: 'जटिल वाक्य संरचना (Passiv, Konjunktiv II), सही कारक र शुद्ध विरामचिह्न।',
      },
    ],
    model100: {
      score: '100 / 100',
      text: `Angesichts des demografischen Wandels, spürbarer Personalengpässe im Pflegebereich und wachsender gesellschaftlicher Polarisierung gewinnt der Vorschlag eines verpflichtenden Gesellschaftsjahres erneut an Gewicht. Befürworter sehen darin ein Instrument, um soziale Einrichtungen zu entlasten und zugleich Begegnungen jenseits vertrauter Milieus zu fördern.

Zwar lässt sich kaum bestreiten, dass ein Jahr im Sozial-, Umwelt- oder Katastrophenschutz persönliche Reife stärken und das Bewusstsein für das Gemeinwohl schärfen kann. Kritisch betrachtet greift die Hoffnung auf schnellen Personalersatz jedoch zu kurz: Ungelernte Kräfte lassen sich kaum ohne erheblichen Betreuungsaufwand einsetzen und ersetzen weder qualifizierte Fachkräfte noch faire Arbeitsbedingungen. Zudem besteht die Gefahr, dass Träger reguläre Stellen durch kurzfristige Pflichtkräfte verdrängen, statt dringend benötigte Ausbildungsplätze auszubauen.

Dem steht zudem ein gravierender Eingriff in die Lebens- und Berufswahl junger Erwachsener entgegen. Gerade in Zeiten akuten Fachkräftemangels verzögert ein generelles Pflichtjahr den Einstieg in Ausbildung oder Studium um zwölf Monate. Darüber hinaus belastet ein verpflichtender Dienst jene Jahrgänge überproportional, die ohnehin unter steigenden Lebenshaltungskosten leiden. Gleichzeitig würden erhebliche Verwaltungs- und Betreuungskosten entstehen, die dem Bildungs- und Pflegesystem unmittelbar fehlten.

Zielführender als staatlicher Zwang wäre es daher, bestehende Freiwilligendienste spürbar aufzuwerten. Eine existenzsichernde Vergütung, kostenlose Mobilität im Nahverkehr sowie anrechenbare Pluspunkte für Studium und Ausbildung könnten deutlich mehr junge Menschen aus eigenem Antrieb gewinnen.

Zusammenfassend lässt sich festhalten, dass gesellschaftlicher Zusammenhalt nicht per Verordnung entsteht. Ein gut ausgestattetes, attraktives Freiwilligensystem verbindet individuelle Freiheit überzeugender mit solidarischem Engagement als jede neue Dienstpflicht.`,
      marks: [
        ['Angesichts des demografischen Wandels', 'clue'],
        ['Zwar lässt sich kaum bestreiten, dass', 'answer'],
        ['Kritisch betrachtet greift die Hoffnung auf schnellen Personalersatz jedoch zu kurz', 'answer'],
        ['Dem steht zudem ein gravierender Eingriff in die Lebens- und Berufswahl junger Erwachsener entgegen', 'clue'],
        ['Zielführender als staatlicher Zwang wäre es daher, bestehende Freiwilligendienste spürbar aufzuwerten', 'answer'],
        ['Zusammenfassend lässt sich festhalten, dass gesellschaftlicher Zusammenhalt nicht per Verordnung entsteht', 'answer'],
      ],
      why: {
        en: 'Hits 230 crisp academic words, evaluates pros critically right after naming them (“Zwar ... Kritisch betrachtet ... jedoch”), weighs labor-market and fiscal drawbacks, proposes a realistic funded alternative with Konjunktiv II (“wäre es ... könnten”), and closes with a memorable thesis.',
        ne: 'ठ्याक्कै २३० शब्दमा सटीक शैक्षिक जर्मन छ; पक्षको तर्क लेख्नासाथ त्यसको आलोचनात्मक जाँच गरिएको छ (“Zwar ... jedoch”), श्रम-बजार र बजेटको असर तथा व्यावहारिक विकल्प Konjunktiv II सहित राखिएको छ।',
      },
    },
    model65: {
      score: '65 / 100',
      text: `Ich finde das Thema Gesellschaftsjahr sehr interessant, weil man heute oft darüber spricht. Viele Politiker sagen, dass es in Krankenhäusern und Altenheimen zu wenig Leute gibt. Deshalb wollen manche ein Pflichtjahr machen.

Einerseits ist es gut, wenn junge Menschen anderen helfen. Sie lernen neue Dinge und treffen andere Leute. Das ist natürlich sehr positiv für die Gesellschaft und macht die Jugendlichen erwachsener.

Andererseits finde ich Zwang total unfair. Junge Leute haben nach der Schule eigene Pläne und wollen direkt studieren oder Geld verdienen. Wenn alle ein Jahr warten müssen, verliert die Wirtschaft auch Zeit. Außerdem bekommen sie sicher nur sehr wenig Geld, und das gefällt niemandem.

Meiner Meinung nach sollte man das nicht zur Pflicht machen. Der Staat kann einfach mehr Werbung für freiwillige Arbeit machen, dann machen bestimmt mehr Leute mit. Insgesamt bin ich klar gegen ein Pflichtjahr, weil Freiheit wichtiger ist.`,
      marks: [
        ['Ich finde das Thema Gesellschaftsjahr sehr interessant', 'trap'],
        ['zu wenig Leute gibt', 'trap'],
        ['Das ist natürlich sehr positiv', 'trap'],
        ['finde ich Zwang total unfair', 'trap'],
        ['einfach mehr Werbung für freiwillige Arbeit machen', 'clue'],
      ],
      why: {
        en: 'Drops to ~65% because of B1/B2 vocabulary (“Leute”, “neue Dinge”, “total unfair”), an empty formulaic intro, NO critical evaluation of the pros (Bullet 2 half-missed), a vague alternative (“mehr Werbung”), and ~143 words lacking C1 sentence variety.',
        ne: '“Leute”, “total unfair” जस्ता सामान्य B1/B2 शब्द, कमजोर सुरुवात, पक्षको तर्कमा आलोचनात्मक मूल्याङ्कन नपुगेको र “mehr Werbung” जस्तो फितलो विकल्पका कारण अङ्क ६५% मै झर्छ।',
      },
    },
    protocol: [
      {
        label: { en: '1. Spend 6m outlining all 4 bullets', ne: '१. ६ मिनेटमा ४ बुँदाको खाका बनाउनुहोस्' },
        en: 'Map 1 paragraph per bullet (Intro+Why · Pros+Critique · Cons · Alternative+Conclusion) so no sub-requirement (“und bewerten Sie diese kritisch”) gets dropped.',
        ne: 'हरेक बुँदाका लागि १ अनुच्छेद छुट्ट्याउनुहोस् ताकि “bewerten Sie diese kritisch” जस्तो उप-भाग नछुटोस्।',
      },
      {
        label: { en: '2. Upgrade B1 verbs to C1 frames', ne: '२. सामान्य क्रियालाई C1 ढाँचामा बदल्नुहोस्' },
        en: 'Swap “Ich finde” and “Es gibt” for objective C1 openers (“Angesichts...”, “Zwar lässt sich kaum bestreiten...”, “Zielführender wäre es...”).',
        ne: '“Ich finde” र “Es gibt” को सट्टा वस्तुनिष्ठ C1 संरचना (“Angesichts...”, “Zielführender wäre es...”) चलाउनुहोस्।',
      },
      {
        label: { en: '3. Reserve 7m for C1 proof-check', ne: '३. अन्तिम ७ मिनेट शुद्धता जाँच्नुहोस्' },
        en: 'Check word count (>210w, never under 115w kill switch), verb-final order in subordinate clauses, comma before “dass/weil/obwohl”, and noun capitalization.',
        ne: 'शब्द सङ्ख्या (२१०+, ११५ भन्दा कम कहिल्यै होइन), सहायक वाक्यको अन्त्यको क्रिया, कमा र नामको ठूलो अक्षर जाँच्नुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Formelle Korrespondenz',
    taskType: 'formal-letter',
    suggestedMin: 25,
    targetWords: 120,
    minWordsKillSwitch: 60,
    pointsLabel: '40 / 100 Pkt.',
    register: 'Sie',
    directionsDe: 'Sie absolvieren eine berufsbegleitende Weiterbildung für Datenanalyse an der Akademie für Weiterbildung Nord. In den letzten vier Wochen fielen drei Pflichtseminare kurzfristig ersatzlos aus, und angekündigte Übungsdatensätze wurden nicht bereitgestellt. Schreiben Sie eine höfliche, aber bestimmte Beschwerde-E-Mail (ca. 120 Wörter) an die Lehrgangsleitung, Frau Dr. Lindemann.',
    bullets: [
      {
        de: 'Schildern Sie sachlich die wiederholten Ausfälle und fehlenden Lernunterlagen.',
        en: 'State the repeated cancellations and missing course materials calmly and factually.',
        ne: 'बारम्बार कक्षा रद्द भएको र अभ्यास सामग्री नआएको तथ्य शान्त र स्पष्ट रूपमा लेख्नुहोस्।',
      },
      {
        de: 'Erklären Sie, welche konkreten Folgen dies für Ihre bevorstehende Zertifikatsprüfung hat.',
        en: 'Explain the concrete impact on your upcoming certification exam.',
        ne: 'यसले आउँदै गरेको प्रमाणपत्र परीक्षामा पार्ने ठोस असर व्याख्या गर्नुहोस्।',
      },
      {
        de: 'Unterbreiten Sie einen konstruktiven Vorschlag zur Nachholung oder Teilrückerstattung.',
        en: 'Propose a constructive fix such as make-up sessions or a partial fee refund.',
        ne: 'छुटेको कक्षा पूरा गर्ने वा आंशिक शुल्क फिर्ता जस्तो रचनात्मक समाधान प्रस्ताव गर्नुहोस्।',
      },
      {
        de: 'Bitten Sie verbindlich um eine Rückmeldung bis zu einem konkreten Datum.',
        en: 'Politely yet firmly ask for a response by a specific date.',
        ne: 'निश्चित मितिसम्म उत्तर पठाउन विनम्र तर स्पष्ट अनुरोध गर्नुहोस्।',
      },
    ],
    rubric: [
      {
        criterion: 'Aufgabenerfüllung',
        en: 'All 4 bullets covered concisely at ~120 words with concrete details and a clear deadline.',
        ne: 'करिब १२० शब्दभित्रै चारै बुँदा ठोस विवरण र निश्चित मितिसहित पूरा भएको।',
      },
      {
        criterion: 'Situationsangemessenheit',
        en: 'Diplomatic formal “Sie” tone: firm on facts, courteous in phrasing, zero angry blaming.',
        ne: 'कूटनीतिक औपचारिक “Sie” शैली: तथ्यमा दृढ, भाषामा शिष्ट र रिस नपोखिएको।',
      },
      {
        criterion: 'Textaufbau & Kohärenz',
        en: 'Clear subject line, proper formal salutation/sign-off, tight progression from facts → impact → proposal → deadline.',
        ne: 'स्पष्ट विषय (Betreff), औपचारिक सम्बोधन/अन्त्य, र तथ्य → असर → प्रस्ताव → मितिको क्रम।',
      },
      {
        criterion: 'Ausdruck & Korrektheit',
        en: 'Idiomatic institutional German, Konjunktiv II requests, accurate grammar and punctuation.',
        ne: 'स्तरीय संस्थागत जर्मन, Konjunktiv II विनम्र अनुरोध, र शुद्ध व्याकरण।',
      },
    ],
    model100: {
      score: '100 / 100',
      text: `Betreff: Ausgefallene Pflichtseminare im Lehrgang Datenanalyse (Kurs DA-24)

Sehr geehrte Frau Dr. Lindemann,

ich wende mich heute mit einem wichtigen Anliegen bezüglich unseres laufenden Weiterbildungslehrgangs an Sie. In den vergangenen vier Wochen wurden drei zentrale Pflichtseminare sehr kurzfristig und bislang ersatzlos abgesagt; zudem stehen die angekündigten Übungsdatensätze auf der Lernplattform weiterhin nicht zur Verfügung.

Da unsere Zertifikatsprüfung bereits in sechs Wochen stattfindet, gefährdet dieser Rückstand eine seriöse Prüfungsvorbereitung erheblich, insbesondere im prüfungsrelevanten Praxismodul.

Wäre es möglich, bis Monatsende kompakte Nachholtermine am Wochenende anzusetzen und die fehlenden Datensätze umgehend freizuschalten? Sollte sich eine Nachholung organisatorisch nicht realisieren lassen, bitte ich um eine angemessene Teilrückerstattung der Kursgebühren.

Für eine verbindliche Rückmeldung bis zum 14. November wäre ich Ihnen sehr dankbar.

Mit freundlichen Grüßen
Lukas Bergmann`,
      marks: [
        ['Betreff: Ausgefallene Pflichtseminare im Lehrgang Datenanalyse (Kurs DA-24)', 'clue'],
        ['ich wende mich heute mit einem wichtigen Anliegen', 'answer'],
        ['gefährdet dieser Rückstand eine seriöse Prüfungsvorbereitung erheblich', 'answer'],
        ['Wäre es möglich, bis Monatsende kompakte Nachholtermine am Wochenende anzusetzen', 'answer'],
        ['Für eine verbindliche Rückmeldung bis zum 14. November wäre ich Ihnen sehr dankbar', 'answer'],
      ],
      why: {
        en: 'Textbook C1 institutional diplomacy (~123 words): crisp subject line, zero hostility, sharp cause-and-effect link to the exam, constructive Konjunktiv II options (make-up sessions OR fair partial refund), and a courteous yet firm response date.',
        ne: 'उत्कृष्ट C1 औपचारिक कूटनीति (~१२३ शब्द): स्पष्ट विषय, रिसरहित तथ्य, परीक्षामा पर्ने असरको स्पष्ट लिङ्क, Konjunktiv II मा रचनात्मक विकल्प र शिष्ट तर पक्का समयसीमा।',
      },
    },
    model65: {
      score: '65 / 100',
      text: `Hallo Frau Lindemann,

ich bin sehr unzufrieden mit dem Kurs Datenanalyse. In den letzten vier Wochen sind drei Seminare einfach ausgefallen und wir haben auch keine Übungsdaten bekommen. Das geht so wirklich nicht weiter, denn wir bezahlen viel Geld für diese Akademie.

Bald haben wir die Prüfung und ich kann nicht richtig lernen. Sie müssen sofort neue Termine machen oder mir mein Geld zurückgeben. Bitte schreiben Sie mir so schnell wie möglich eine Antwort.

Viele Grüße
Lukas Bergmann`,
      marks: [
        ['Hallo Frau Lindemann,', 'trap'],
        ['ich bin sehr unzufrieden', 'trap'],
        ['Das geht so wirklich nicht weiter', 'trap'],
        ['Sie müssen sofort neue Termine machen', 'trap'],
        ['so schnell wie möglich', 'trap'],
        ['Viele Grüße', 'trap'],
      ],
      why: {
        en: 'Loses heavy marks on register & completeness: informal greeting/closing (“Hallo”, “Viele Grüße”), omits subject line and Dr. title, accusatory phrasing (“Das geht so nicht weiter”, “Sie müssen sofort”), misses a concrete deadline (“so schnell wie möglich”), and falls short at ~78 words.',
        ne: '“Hallo / Viele Grüße” र “Dr.” छुटाएकोले औपचारिक शैली बिग्रियो; “Sie müssen sofort” रुखो सुनियो; निश्चित मिति नलेखी “so schnell wie möglich” मात्र लेखियो र शब्द पनि कम (~७८) भयो।',
      },
    },
    protocol: [
      {
        label: { en: '1. Lock formal frame first', ne: '१. पहिले औपचारिक ढाँचा मिलाउनुहोस्' },
        en: 'Always write “Betreff: ...”, full title (“Sehr geehrte Frau Dr. ...”), and “Mit freundlichen Grüßen”. Register slips cost instant points at C1.',
        ne: 'सधैँ “Betreff:”, पूरा पद (“Sehr geehrte Frau Dr.”) र “Mit freundlichen Grüßen” लेख्नुहोस् — शैली बिग्रिए सिधै अङ्क काटिन्छ।',
      },
      {
        label: { en: '2. Soften demands with Konjunktiv II', ne: '२. मागलाई Konjunktiv II ले नरम बनाउनुहोस्' },
        en: 'Never write “Sie müssen sofort”. Frame solutions diplomatically (“Wäre es möglich...”, “Sollte sich ... nicht realisieren lassen, bitte ich um...”).',
        ne: '“Sie müssen sofort” कहिल्यै नलेख्नुहोस्; “Wäre es möglich...” जस्तो शिष्ट Konjunktiv II संरचना प्रयोग गर्नुहोस्।',
      },
      {
        label: { en: '3. Name a real calendar date', ne: '३. वास्तविक मिति तोक्नुहोस्' },
        en: 'Whenever a prompt asks for “bis zu einem konkreten Termin”, invent a crisp date (e.g. “bis zum 14. November”) instead of vague “bald”.',
        ne: 'प्रश्नमा निश्चित मिति मागेको बेला “bald” होइन, “bis zum 14. November” जस्तो ठोस मिति लेख्नुहोस्।',
      },
    ],
  },
]

const sprechen = [
  {
    teil: 1,
    title: 'Vortrag (ca. 5 Min.)',
    cardType: 'seminar-talk',
    prepMin: 20,
    speakMin: 5,
    modeLabel: {
      en: 'Structured seminar talk + Q&A',
      ne: 'संरचित प्रस्तुति + प्रश्नोत्तर',
    },
    directionsDe: 'Halten Sie einen strukturierten Vortrag von ca. 5 Minuten zu dem gewählten Thema. Vergleichen Sie verschiedene Aspekte, beziehen Sie begründet Stellung und beantworten Sie anschließend Rückfragen Ihres Partners bzw. der Prüfenden.',
    promptTitle: 'Thema: Sollte Homeoffice ein gesetzlich verankerter Rechtsanspruch werden?',
    cards: [
      {
        head: '1. Einordnung & Abgrenzung',
        prompt: 'Ordnen Sie die Debatte gesellschaftlich ein und klären Sie, für welche Berufsgruppen ein Rechtsanspruch überhaupt anwendbar wäre.',
        cue: 'Stichwörter: Wissensarbeit vs. Präsenzberufe · Wandel seit 2020',
      },
      {
        head: '2. Modelle vergleichen',
        prompt: 'Stellen Sie einen verbindlichen Rechtsanspruch freiwilligen Betriebsvereinbarungen gegenüber.',
        cue: 'Stichwörter: Planungssicherheit · Flexibilität für kleinere Betriebe',
      },
      {
        head: '3. Folgen abwägen',
        prompt: 'Wägen Sie Vorteile (Pendelzeit, Vereinbarkeit) gegen Risiken (Teamzusammenhalt, soziale Spaltung) ab.',
        cue: 'Stichwörter: hybride Praxis · Karrierechancen · Büroimmobilien',
      },
      {
        head: '4. Begründetes Fazit & Rückfragen',
        prompt: 'Formulieren Sie eine differenzierte eigene Position und reagieren Sie souverän auf kritische Nachfragen.',
        cue: 'Stichwörter: gesetzlicher Erörterungsanspruch statt starrer Quote',
      },
    ],
    partnerCues: [
      {
        speaker: 'Partner (Jonas)',
        gender: 'male',
        de: 'Du hast vorhin kleine Betriebe als Gegenargument genannt. Sollte nicht gerade ein Gesetz verhindern, dass nur große Konzerne attraktive Homeoffice-Modelle anbieten?',
        en: 'You mentioned small firms earlier. Shouldn’t a law specifically stop big corporations from being the only ones offering attractive remote options?',
        ne: 'तिमीले साना कम्पनीको चुनौती भन्यौ। तर ठूला कम्पनीले मात्र आकर्षक होमअफिस दिने अवस्था रोक्न नै कानुन चाहिँदैन र?',
      },
      {
        speaker: 'Prüferin',
        gender: 'female',
        de: 'Wie schätzen Sie das Risiko ein, dass Beschäftigte im Homeoffice bei Beförderungen langfristig übersehen werden?',
        en: 'How do you assess the risk that remote workers get overlooked for promotions in the long run?',
        ne: 'होमअफिसमा काम गर्ने कर्मचारी लामो समयमा पदोन्नतिमा पछि पर्ने जोखिमलाई कसरी हेर्नुहुन्छ?',
      },
    ],
    modelTurns: [
      {
        speaker: 'Du (Vortrag · Einstieg & Vergleich)',
        gender: 'female',
        de: 'Herzlichen Dank für Ihre Aufmerksamkeit. Ich möchte heute der Frage nachgehen, ob Homeoffice gesetzlich als Rechtsanspruch verankert werden sollte. Zunächst lohnt eine klare Abgrenzung: Über die Hälfte aller Erwerbstätigen arbeitet in Präsenzberufen wie Pflege, Handwerk oder Logistik – die Debatte betrifft also vor allem klassische Wissensarbeit. Vergleicht man ein starres Gesetz mit freiwilligen Betriebsvereinbarungen, zeigt sich ein deutliches Spannungsfeld: Ein gesetzlicher Anspruch schafft Verlässlichkeit, droht aber kleinere Betriebe organisatorisch zu überfordern.',
        marks: [
          ['Zunächst lohnt eine klare Abgrenzung', 'clue'],
          ['die Debatte betrifft also vor allem klassische Wissensarbeit', 'answer'],
          ['Vergleicht man ein starres Gesetz mit freiwilligen Betriebsvereinbarungen, zeigt sich ein deutliches Spannungsfeld', 'answer'],
        ],
      },
      {
        speaker: 'Du (Vortrag · Abwägung & Fazit)',
        gender: 'female',
        de: 'Auf der Habenseite sprechen geringere Pendelzeiten, eine bessere Vereinbarkeit von Familie und Beruf sowie höhere Konzentration bei Einzelaufgaben klar für mobiles Arbeiten. Dem steht allerdings entgegen, dass informeller Austausch, die Einarbeitung neuer Kolleginnen und das Wir-Gefühl bei dauerhafter Distanz leiden können. Mein Fazit fällt daher differenziert aus: Statt einer starren Pflichtquote halte ich einen gesetzlichen Erörterungsanspruch für überzeugender – Arbeitgeber müssten eine Ablehnung also sachlich begründen, während hybride Lösungen betriebsnah gestaltet bleiben.',
        marks: [
          ['Auf der Habenseite sprechen', 'clue'],
          ['Dem steht allerdings entgegen, dass', 'clue'],
          ['Statt einer starren Pflichtquote halte ich einen gesetzlichen Erörterungsanspruch für überzeugender', 'answer'],
        ],
      },
      {
        speaker: 'Du (Antwort auf Partner)',
        gender: 'female',
        de: 'Das ist ein sehr berechtigter Einwand, Jonas. Tatsächlich geraten kleinere Unternehmen im Wettbewerb um Fachkräfte ohnehin schon unter Druck. Gerade deshalb wirkt der Markt hier teilweise bereits steuernd – ein gesetzlicher Begründungszwang würde Willkür abbauen, ohne einem zehnköpfigen Betrieb dieselbe Struktur aufzuzwingen wie einem Weltkonzern.',
        marks: [
          ['Das ist ein sehr berechtigter Einwand', 'clue'],
          ['ein gesetzlicher Begründungszwang würde Willkür abbauen', 'answer'],
        ],
      },
      {
        speaker: 'Du (Antwort auf Prüferin)',
        gender: 'female',
        de: 'Dieses Risiko schätze ich durchaus als real ein – in der Forschung spricht man ja vom sogenannten Präsenzbias. Entscheidend ist aus meiner Sicht weniger das Gesetz selbst als eine moderne Führungskultur, die Leistung nach klaren Ergebnissen statt nach sichtbarer Anwesenheitszeit im Büro bewertet.',
        marks: [
          ['Dieses Risiko schätze ich durchaus als real ein', 'clue'],
          ['Leistung nach klaren Ergebnissen statt nach sichtbarer Anwesenheitszeit im Büro bewertet', 'answer'],
        ],
      },
    ],
    examinerWatch: {
      en: 'C1 examiners deduct immediately if you read scripted sentences off your prep sheet or dodge a nuance. Anchor your talk with clear signposts (“Zunächst lohnt...”, “Dem steht entgegen...”), mention who is excluded (non-remote jobs), and answer Q&A by conceding the point before refining your stance.',
      ne: 'तयारी पानाबाट पूरै वाक्य पढेर सुनाए वा सूक्ष्म पक्ष छोडे परीक्षकले तुरुन्त अङ्क काट्छन्। स्पष्ट सङ्केत शब्द (“Zunächst lohnt...”, “Dem steht entgegen...”) चलाउनुहोस् र प्रश्नोत्तरमा पहिले तर्क स्वीकारेर अनि आफ्नो धारणा तिखार्नुहोस्।',
    },
    protocol: [
      {
        label: { en: '1. Use 20m prep for keywords only', ne: '१. २० मिनेटमा मुख्य शब्द मात्र टिप्नुहोस्' },
        en: 'Split the 20-minute prep room cleanly: 12 min for Teil 1 (4-box mindmap, 3–4 words per box — never prose) and 8 min for Teil 2 arguments.',
        ne: '२० मिनेटको तयारी समय बाँड्नुहोस्: १२ मिनेट T1 को ४-बक्स किवर्ड नोटका लागि र ८ मिनेट T2 का तर्कका लागि।',
      },
      {
        label: { en: '2. Signpost every shift aloud', ne: '२. हरेक मोड स्पष्ट सुनाउनुहोस्' },
        en: 'Guide the examiner through your 5 minutes with audible transitions (“Zunächst...”, “Auf der Habenseite...”, “Dem steht entgegen...”, “Mein Fazit...”).',
        ne: '५ मिनेटको प्रस्तुतिमा “Zunächst...”, “Dem steht entgegen...”, “Mein Fazit...” जस्ता सङ्केत शब्दले परीक्षकलाई बाटो देखाउनुहोस्।',
      },
      {
        label: { en: '3. Acknowledge before countering in Q&A', ne: '३. प्रश्नोत्तरमा पहिले स्वीकार अनि जवाफ' },
        en: 'Open every Q&A answer by validating the question (“Berechtigter Einwand...”, “Durchaus real...”) before giving a sharp 2-sentence reply.',
        ne: 'हरेक प्रश्नको सुरुवात प्रश्नलाई मान दिएर (“Berechtigter Einwand...”) अनि २ सटीक वाक्यमा जवाफ दिएर गर्नुहोस्।',
      },
    ],
  },
  {
    teil: 2,
    title: 'Diskussion (ca. 5 Min.)',
    cardType: 'debate',
    prepMin: 20,
    speakMin: 5,
    modeLabel: {
      en: 'Nuanced 2-person policy debate',
      ne: '२ जनाको गहन नीतिगत बहस',
    },
    directionsDe: 'Diskutieren Sie mit Ihrer Gesprächspartnerin ca. 5 Minuten lang kontrovers über die folgende Streitfrage. Gehen Sie aktiv auf Argumente ein, wägen Sie Alternativen ab und versuchen Sie, ein gemeinsames Fazit zu formulieren.',
    promptTitle: 'Streitfrage: Sollten Hochschulen wieder strengere Zulassungsbeschränkungen (Numerus clausus) einführen, um die Studienqualität zu sichern?',
    cards: [
      {
        head: 'Position A · Qualität & Betreuung',
        prompt: 'Strenge Plätze verhindern überfüllte Hörsäle, sichern enge Betreuung und könnten hohe Abbruchquoten senken.',
        cue: 'Stichwörter: Ressourcen · Betreuungsrelation · Abbrecherquote',
      },
      {
        head: 'Position B · Chancengerechtigkeit',
        prompt: 'Schulnoten spiegeln oft eher soziale Herkunft als fachliche Eignung wider; strikte Quoten blockieren Talente.',
        cue: 'Stichwörter: Erstakademiker · Aussagekraft des Abiturs',
      },
      {
        head: 'Ziel · Differenzierter Kompromiss',
        prompt: 'Prüfen Sie Mittelwege (Orientierungssemester, fachspezifische Tests) und finden Sie ein tragfähiges gemeinsames Ergebnis.',
        cue: 'Stichwörter: Beratung + Selbsttest + gezielte Förderung',
      },
    ],
    partnerCues: [
      {
        speaker: 'Partnerin (Hannah)',
        gender: 'female',
        de: 'Wenn wir die Hörsäle ohne zusätzliches Lehrpersonal für alle öffnen, leidet am Ende doch genau die Qualität, auf die vor allem Studierende mit weniger Vorwissen angewiesen sind – findest du nicht?',
        en: 'If we open lecture halls to everyone without hiring more teaching staff, doesn’t the exact quality suffer that students with less background need most?',
        ne: 'थप शिक्षक नराखी सबैका लागि कक्षा खोल्यौँ भने कम आधार भएका विद्यार्थीलाई नै चाहिने गुणस्तर खस्किँदैन र?',
      },
      {
        speaker: 'Partnerin (Hannah)',
        gender: 'female',
        de: 'Einverstanden, reine Abiturnoten sind oft verzerrt. Aber wären aufwendige Auswahlgespräche für tausende Bewerber nicht schlicht unbezahlbar?',
        en: 'Agreed, pure high-school grades are often skewed. Yet wouldn’t elaborate admissions interviews for thousands of applicants simply be unaffordable?',
        ne: 'ठीकै हो, स्कुलको ग्रेड मात्र निष्पक्ष हुँदैन। तर हजारौँ आवेदकसँग लामो इन्टरभ्यू लिनु त खर्चले नै धान्दैन नि, होइन र?',
      },
    ],
    modelTurns: [
      {
        speaker: 'Du',
        gender: 'male',
        de: 'Da sprichst du einen entscheidenden Punkt an, Hannah: Überfüllte Seminare nutzen tatsächlich niemandem. Trotzdem greift der reflexartige Ruf nach einem strengeren Numerus clausus aus meiner Sicht zu kurz. Zahlreiche Studien zeigen, dass die bloße Abiturdurchschnittsnote stark vom Elternhaus abhängt und oft wenig darüber aussagt, ob jemand im konkreten Fach durchhält.',
        marks: [
          ['Da sprichst du einen entscheidenden Punkt an', 'clue'],
          ['Trotzdem greift der reflexartige Ruf nach einem strengeren Numerus clausus aus meiner Sicht zu kurz', 'answer'],
          ['stark vom Elternhaus abhängt', 'clue'],
        ],
      },
      {
        speaker: 'Partnerin (Hannah)',
        gender: 'female',
        de: 'Einverstanden, reine Abiturnoten sind oft verzerrt. Aber wären aufwendige Auswahlgespräche für tausende Bewerber nicht schlicht unbezahlbar?',
        marks: [
          ['reine Abiturnoten sind oft verzerrt', 'clue'],
          ['schlicht unbezahlbar', 'trap'],
        ],
      },
      {
        speaker: 'Du',
        gender: 'male',
        de: 'Vollkommen richtig – persönliche Einzelgespräche ließen sich in Massenfächern kaum finanzieren. Genau deshalb schlage ich einen realistischeren Mittelweg vor: erstens standardisierte, fachspezifische Eignungstests, die deutlich gezielter messen als eine Gesamtnote, und zweitens ein verbindliches Orientierungssemester mit klaren Leistungsrückmeldungen statt einer harten Mauer schon vor dem ersten Tag.',
        marks: [
          ['Vollkommen richtig – persönliche Einzelgespräche ließen sich in Massenfächern kaum finanzieren', 'clue'],
          ['Genau deshalb schlage ich einen realistischeren Mittelweg vor', 'answer'],
          ['ein verbindliches Orientierungssemester mit klaren Leistungsrückmeldungen', 'answer'],
        ],
      },
      {
        speaker: 'Du (Gemeinsames Fazit)',
        gender: 'male',
        de: 'Wenn wir unsere Positionen zusammenführen, könnten wir uns also darauf einigen: Qualität sichern wir nicht durch strengere Schulnoten-Hürden, sondern durch eine Kombination aus besserer Grundfinanzierung der Lehre, fachbezogenen Eingangstests und ehrlicher Studienberatung im ersten Semester. Trägst du dieses Fazit so mit?',
        marks: [
          ['Wenn wir unsere Positionen zusammenführen, könnten wir uns also darauf einigen', 'answer'],
          ['Kombination aus besserer Grundfinanzierung der Lehre, fachbezogenen Eingangstests und ehrlicher Studienberatung', 'answer'],
          ['Trägst du dieses Fazit so mit?', 'clue'],
        ],
      },
    ],
    examinerWatch: {
      en: 'In C1 Teil 2, examiners score “Interaktion” heavily. Two side-by-side mini-speeches fail even with flawless grammar. Echo a key phrase from your partner (“persönliche Einzelgespräche”, “überfüllte Seminare”), concede what is true, pivot to a concrete compromise, and explicitly invite agreement at minute 4:30.',
      ne: 'C1 Teil 2 मा “Interaktion” (दोहोरो संवाद) को ठूलो अङ्क हुन्छ। शुद्ध व्याकरण भए पनि एकअर्काको कुरा नसुनी आ-आफ्नो भाषण गरे अङ्क घट्छ। साथीको मुख्य शब्द दोहोर्‍याएर आंशिक सहमति जनाउँदै ठोस मध्यमार्गी निष्कर्षमा पुग्नुहोस्।',
    },
    protocol: [
      {
        label: { en: '1. Hook onto your partner’s last line', ne: '१. साथीको पछिल्लो वाक्यमै जोड्नुहोस्' },
        en: 'Start every turn by reacting directly to what your partner just said (“Da sprichst du... an”, “Vollkommen richtig, genau deshalb...”) — never jump to an unrelated note.',
        ne: 'हरेक पालो साथीले भर्खर बोलेको बुँदामै टेकेर सुरु गर्नुहोस् (“Da sprichst du... an”) — असम्बन्धित नोटतिर नहाम्फाल्नुहोस्।',
      },
      {
        label: { en: '2. Keep turns punchy (35–45s)', ne: '२. हरेक पालो ३५–४५ सेकेन्डमा सीमित राख्नुहोस्' },
        en: 'Deliver 1 sharp argument + 1 concrete example, then hand the floor back with a real question (“Siehst du das ähnlich?”) to maximize interaction marks.',
        ne: 'एक चोटिलो तर्क र एउटा उदाहरण दिएर तुरुन्त प्रश्नसहित पालो साथीलाई दिनुहोस् — यसले संवाद अङ्क बढाउँछ।',
      },
      {
        label: { en: '3. Steer to a joint verdict at 4:15', ne: '३. ४:१५ मा साझा निष्कर्ष निकाल्नुहोस्' },
        en: 'In the final 45 seconds, synthesize BOTH sides into one concrete compromise (“Wenn wir unsere Positionen zusammenführen... Trägst du das mit?”).',
        ne: 'अन्तिम ४५ सेकेन्डमा दुवै पक्ष समेट्ने एउटै व्यावहारिक निष्कर्ष प्रस्ताव गरेर साथीको सहमति लिनुहोस्।',
      },
    ],
  },
]

export const WALKTHROUGH_C1 = { hoeren, lesen, schreiben, sprechen }
