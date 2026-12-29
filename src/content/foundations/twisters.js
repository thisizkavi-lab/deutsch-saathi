// Zungenbrecher — 13 authentic traditional German tongue twisters curated from
// German Sprecherziehung, Logopädie and Goethe DaF canons to train every oral
// motor muscle and phoneme family needed by a Nepali native speaker.

export default {
  intro: {
    ne: 'Zungenbrecher (शाब्दिक अर्थ: "जिब्रो भाँच्ने") जर्मन अभिनय, वाक्-शिक्षा (Sprecherziehung) र बाल्यकालका परम्परागत अभ्यास हुन्। यिनको लक्ष्य छिटो बोल्नु होइन — स्पष्टता र मुखका मांसपेशीको बानी (muscle memory) बनाउनु हो।\n\nकसरी अभ्यास गर्ने (Präzision vor Tempo — गतिभन्दा पहिले शुद्धता):\n• पहिले एकदम बिस्तारै र ओठ-जिब्रो अलि बढाएर बोल्नुहोस्, ताकि हरेक मांसपेशी महसुस होस्।\n• त्यसपछि स्थिर लयमा टुक्रा-टुक्रा जोड्दै भन्नुहोस्।\n• हरेक व्यञ्जन स्पष्ट बसेपछि मात्र सामान्य गतिमा जानुहोस्।',
    en: 'Zungenbrecher ("tongue breakers") are traditional German articulation drills used in theatre schools, speech therapy (Logopädie), and everyday childhood play. The goal is not speed — it is **clarity and oral muscle memory**.\n\nHow to train ("Präzision vor Tempo" — precision before speed):\n• Start very slowly and slightly exaggerate your lips and tongue so you feel each muscle move.\n• Build a steady rhythm chunk by chunk in Practice.\n• Speed up only once every sound lands cleanly.',
  },

  items: [
    // Level 1: Warm-up & core mouth positions (lips, vowel length, ich/ach, alveolar d)
    {
      id: 'ulm',
      level: 1,
      de: 'In Ulm, um Ulm und um Ulm herum.',
      ne: 'उल्म सहरभित्र, उल्मको वरिपरि र उल्मकै चारैतिर।',
      en: 'In Ulm, around Ulm, and all around Ulm.',
      focus: {
        ne: '**ओठ गोलो पार्ने (u / um)**, जिब्रोको टुप्पो माथि छुने **l** र घाँटीको नरम **r (herum)**। सुरुमा ओठको चाल राम्ररी महसुस हुने गरी बिस्तारै भन्नुहोस्।',
        en: '**Tight lip rounding (u / um)**, crisp tongue-tip **l**, and soft back-of-throat **r (herum)**. Exaggerate the lip rounding slowly at first so the mouth locks into the shape.',
      },
    },
    {
      id: 'esel',
      level: 1,
      de: 'Esel essen Nesseln nicht, Nesseln essen Esel nicht.',
      ne: 'गधाले सिस्नो खाँदैन, सिस्नोले गधा खाँदैन।',
      en: "Donkeys don't eat nettles, nettles don't eat donkeys.",
      focus: {
        ne: 'लामो **"e" (Esel)** र छोटो **"e" (essen, Nesseln)** को फरक; स्वरअघिको भुनभुनाउने **s (Esel = ज़)** र कडा **ss (essen)**; अनि अन्त्यको नरम **ch (nicht)**।',
        en: 'Long tense **"e" (Esel)** vs. short **"e" (essen, Nesseln)**; buzzing voiced **s (Esel = z)** vs. sharp **ss (essen)**; plus the soft **ich-sound (nicht)**.',
      },
    },
    {
      id: 'milch',
      level: 1,
      de: 'Milch macht müde Männer munter.',
      ne: 'दूधले थाकेका पुरुषलाई फुर्तिलो बनाउँछ।',
      en: 'Milk makes tired men lively.',
      focus: {
        ne: 'दुईवटा **ch** एकैछिनमा: अगाडि तालुको नरम **ich-आवाज (Milch)** बाट तुरुन्तै घाँटीको **ach-आवाज (macht)** मा सर्ने; अनि **ü (müde)** — जिब्रो "ई" मा, ओठ "ऊ" जस्तो गोलो — र **ä (Männer)**।',
        en: 'Both German **ch** sounds back-to-back: soft front **ich-sound (Milch)** straight into back-throat **ach-sound (macht)**, plus **ü (müde)** (tongue says "ee", lips round like "oo") and **ä (Männer)**.',
      },
    },
    {
      id: 'dachdecker',
      level: 1,
      de: 'Der dicke Dachdecker deckt dir dein Dach.',
      ne: 'मोटो छाना छाउने मान्छेले तिम्रो छाना छाइदिन्छ।',
      en: 'The plump roofer roofs your roof for you.',
      focus: {
        ne: 'माथिल्लो दाँतपछाडिको **d** (नेपाली "ड" जस्तो जिब्रो पछाडि नमोड्ने!), घाँटीको **ach-आवाज (Dach)** (क वा च होइन, उर्दू "ख़" जस्तो), र शब्दअन्त्यको नरम **-er (Der, Dachdecker, dir)**।',
        en: 'Alveolar **d** right behind the top teeth (avoid curling the tongue back like Nepali ड), back-throat **ach-sound (Dach)**, and relaxed vowel-like **-er (Der, Dachdecker, dir)**.',
      },
    },

    // Level 2: Sound contrasts & consonant agility (f/sch, bl/br, uvular r + w, kn + ö)
    {
      id: 'fischers-fritz',
      level: 2,
      de: 'Fischers Fritz fischt frische Fische, frische Fische fischt Fischers Fritz.',
      ne: 'माछा मार्नेको छोरो फ्रिट्स ताजा माछा मार्छ, ताजा माछा फ्रिट्सले मार्छ।',
      en: "Fisherman's Fritz fishes fresh fish, fresh fish Fisherman's Fritz fishes.",
      focus: {
        ne: 'माथिल्लो दाँतले तल्लो ओठ छोएर बोल्ने **f / fr** (नेपाली "फ" भन्दा फरक), ओठ अगाडि गोलो पारेर **sch ("श")**, र कडा **tz ("त्स")**।',
        en: 'Upper teeth resting on the lower lip for **f / fr**, rounded lips pushed forward for **sch ("sh")**, and crisp **tz ("ts")** in **Fritz**.',
      },
    },
    {
      id: 'blaukraut',
      level: 2,
      de: 'Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.',
      ne: 'रातो बन्दा रातो बन्दा नै रहन्छ, र दुलहीको लुगा दुलहीको लुगा नै रहन्छ।',
      en: 'Red cabbage stays red cabbage, and a wedding dress stays a wedding dress.',
      focus: {
        ne: '**bl / kl** (जिब्रोको टुप्पो **l**) र **br / kr** (घाँटीको **r**) बीच छिटो स्विच; **au** र **ei** स्वर-जोडी; अनि शब्दअन्त्यको **-d** कडा **t** जस्तो सुनिने (**Brautkleid**)।',
        en: 'Fast switching between **bl / kl** (tongue-tip **l**) and **br / kr** (throat **r**), clean **au / ei** diphthongs, and final devoicing (**Brautkleid** ends in crisp **t**).',
      },
    },
    {
      id: 'robben',
      level: 2,
      de: 'Wenn Robben hinter Robben robben, robben Robben Robben nach.',
      ne: 'जब सिल माछाहरू सिलपछाडि घिस्रिन्छन्, तब सिलहरू सिलको पछि-पछि घिस्रिन्छन्।',
      en: 'When seals crawl behind seals, seals crawl after seals.',
      focus: {
        ne: 'नेपाली र जस्तो जिब्रो नहल्लाई **घाँटीबाट आउने जर्मन R (Robben, robben)**, दाँत-ओठको **W = व (Wenn)**, र अन्त्यमा घाँटीको **ach-आवाज (nach)**।',
        en: 'Back-of-throat German **R (Robben, robben)** without rolling the tongue tip, teeth-on-lip **W = v (Wenn)**, and the throat **ach-sound (nach)**.',
      },
    },
    {
      id: 'kirschkerne',
      level: 2,
      de: 'Kleine Kinder können keine kleinen Kirschkerne knacken.',
      ne: 'साना बच्चाहरूले चेरीका साना बियाँ फोर्न सक्दैनन्।',
      en: "Little children can't crack little cherry stones.",
      focus: {
        ne: 'स्पष्ट हावासहितको **k**, दुवै अक्षर सुनिने **kn (knacken)** (अङ्ग्रेजी knee जस्तो k नछोड्ने!), र **ö (können)** — जिब्रो "ए" मा राखेर ओठ "ओ" जस्तो गोलो पार्ने।',
        en: 'Crisp aspirated **k**, pronouncing both letters in **kn (knacken)** (never silent like English "knee"), and front-rounded **ö (können)** — tongue set for "eh", lips rounded like "o".',
      },
    },

    // Level 3: Full mouth control & dense consonant clusters (ich×5, pf+ü×5, zw, p/t/k/tsch, sch-clusters)
    {
      id: 'fichtendickicht',
      level: 3,
      de: 'Im dichten Fichtendickicht picken die flinken Finken tüchtig.',
      ne: 'बाक्लो सल्लाको झाडीमा फुर्तिला फिन्च चराहरू जोडले ठुँग्दै छन्।',
      en: 'In the dense spruce thicket, the nimble finches peck vigorously.',
      focus: {
        ne: 'एउटै सासमा ५ पटक नरम **ich-आवाज [ç]** (**dichten, Fichten, dickicht, tüchtig** — अन्त्यको **-ig** पनि "इख्"!), **ü (tüchtig)**, र छरितो **p / t / k / fl / nk**।',
        en: 'Five soft palatal **ich-sounds [ç]** in one breath (**dichten, Fichten, dickicht, tüchtig** — final **-ig** sounds like **-ich** too!), **ü (tüchtig)**, and crisp **p / t / k** stops.',
      },
    },
    {
      id: 'schluempfe',
      level: 3,
      de: 'Fünf Schlümpfe hüpfen auf Strümpfen durch Sümpfe.',
      ne: 'पाँचवटा स्मर्फहरू मोजा लगाएर दलदलमाथि उफ्रिन्छन्।',
      en: 'Five smurfs hop in stockings through swamps.',
      focus: {
        ne: 'नेपालीमा नहुने दुई ठूला आवाज एकैसाथ: कडा **pf** (ओठ बन्द गरेर **p** बाट तुरुन्तै **f**: **Schlümpfe, hüpfen, Strümpfen, Sümpfe**) र ५ पटक छोटो गोलो **ü**, साथै **str = श्ट्र** र **durch**।',
        en: 'Two major sounds absent in Nepali trained together: explosive **pf** (closed-lip **p** releasing straight into **f**) and five short rounded **ü** vowels, plus **str = shtr** and **durch**.',
      },
    },
    {
      id: 'zwetschgen',
      level: 3,
      de: 'Zwischen zwei Zwetschgenzweigen sitzen zwei zwitschernde Schwalben.',
      ne: 'आलुबखडाका दुई हाँगाबीच दुईवटा चिरबिर गर्ने गौंथली बसेका छन्।',
      en: 'Between two plum branches sit two twittering swallows.',
      focus: {
        ne: '**z / tz = "त्स"** (अङ्ग्रेजी z कहिल्यै होइन!), दाँत-ओठको **w = "व"**, दुवै जोडिएर **zw = "त्स्व"** (**Zwischen, zwei, Zwetschgenzweigen, zwitschernde**), र **sch / schw**।',
        en: '**z / tz = "ts"** (never English z), teeth-on-lip **w = "v"**, fused together into **zw = "tsv"** (**Zwischen, zwei, Zwetschgenzweigen, zwitschernde**), plus **sch / schw**.',
      },
    },
    {
      id: 'postkutscher',
      level: 3,
      de: 'Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.',
      ne: 'कटबुस शहरको हुलाक-बग्गी चालकले कटबुसको हुलाक-बग्गीको बाकस सफा गर्छ।',
      en: 'The Cottbus mail-coach driver cleans the Cottbus mail-coach box.',
      focus: {
        ne: 'जर्मन अभिनय विद्यालयको प्रसिद्ध स्पष्टता अभ्यास: **p, t, k** को तीखो फड्काइ, **tsch**, **tz**, र शब्दअन्त्यको व्यञ्जन नखसाल्ने (**putzt, -kasten**)।',
        en: 'Classic German stage-diction drill: crisp aspirated **p, t, k** stops, **tsch** and **tz**, and keeping every final consonant sharp (**putzt, -kasten**).',
      },
    },
    {
      id: 'schnecken',
      level: 3,
      de: 'Schnecken erschrecken, wenn Schnecken an Schnecken schlecken, weil zum Schrecken vieler Schnecken Schnecken nicht schmecken.',
      ne: 'शंखेकीराले शंखेकीरालाई चाट्दा शंखेकीराहरू डराउँछन्, किनभने धेरै शंखेकीराको डरमा शंखेकीराको स्वाद नै राम्रो हुँदैन।',
      en: "Snails get scared when snails lick snails, because — to the horror of many snails — snails don't taste good.",
      focus: {
        ne: '**sch + व्यञ्जन** को चारै रूप (**schn, schr, schl, schm**) बीचमा अतिरिक्त स्वर नथपी बोल्ने, अनि **w = व (wenn, weil)** र **v = फ (vieler)** छुट्याउने।',
        en: 'All four **sch + consonant** clusters (**schn, schr, schl, schm**) without inserting an extra helper vowel, plus keeping **w = v (wenn, weil)** and **v = f (vieler)** cleanly apart.',
      },
    },
  ],
};
