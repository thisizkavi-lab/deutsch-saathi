// Part IV · Chapter 37 — Jahreszeiten, Wandern, Klima & Alltag-Öko
export default {
  id: 'sf-37',
  level: 'IV',
  unit: 'kultur-natur',
  status: 'ready',
  scene: 'weather-elements',
  title: {
    de: 'Jahreszeiten, Wandern, Klima & Alltag-Öko',
    en: 'Seasons, Outdoors, Weather News & Eco Habits',
    ne: 'मौसम, हाइकिङ, बदलिँदो मौसम र वातावरण जोगाउने बानी',
  },

  canDo: [
    {
      en: 'Bond over German seasons, daylight saving time, Sunday walks, and honest camping preferences.',
      ne: 'जर्मनीका मौसम, घडी सार्ने चलन (Zeitumstellung), आइतबारको घुमफिर र क्याम्पिङबारे सहजै गफ गर्न सक्छु।',
    },
    {
      en: 'Check in warmly with friends during extreme weather alerts like heatwaves or heavy storms.',
      ne: 'चर्को गर्मी (Hitzewelle) वा भारी वर्षा हुँदा साथीहरूको हालखबर न्यानोसँग सोध्न सक्छु।',
    },
    {
      en: 'Chat naturally about secondhand finds, biking, and everyday eco habits without sounding preachy.',
      ne: 'अरूलाई उपदेश नदिई सेकेन्डह्यान्ड किनमेल, साइकल चलाउने र वातावरण जोगाउने ससाना बानीबारे कुरा गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'After the autumn clock change in Köln, Lakshmi plans a Sunday hike with Jonas and jokes that she is firmly Team Hotel over wet tents. She checks in on Lena after heavy rain and swaps low-key Flohmarkt tips with Herr Schmidt.',
    ne: 'कोलोनमा घडी पछाडि सारेको हप्ता लक्ष्मी जोनाससँग आइतबार हाइकिङ जाने प्लान बनाउँछिन् र टेन्टभन्दा होटल नै मन पर्ने ठट्टा गर्छिन्। भारी वर्षापछि उनी लेनाको हालखबर बुझ्छिन् र फ्ली मार्केटमा हेर श्मिटसँग सेकेन्डह्यान्ड ज्याकेटबारे कुरा गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Daylight saving, hiking & playful camping honesty',
        ne: 'घडी सार्ने चलन, हाइकिङ र क्याम्पिङको रमाइलो',
      },
      setting: {
        en: 'Thursday evening chatting with Jonas about a Sunday trip to the Siebengebirge — casual "du".',
        ne: 'बिहीबार बेलुका जोनाससँग आइतबार हाइकिङ जाने योजना बनाउँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'gym-outdoors',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Boah, schon halb fünf und stockdunkel! Die Zeitumstellung haut mich echt raus.',
          en: 'Whoa, already 4:30 and pitch dark! Daylight saving really throws me off.',
          ne: 'बाफ रे, साढे चारमै निस्पट्ट अँध्यारो! यो घडी सार्ने चलनले त मलाई पूरै अलमल्याउँछ।',
          focus: ['Zeitumstellung', 'haut mich echt raus'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Mich auch total! Ich brauch Sonntag dringend mal frische Luft im Grünen.',
          en: 'Me too, totally! I badly need some fresh air in nature on Sunday.',
          ne: 'मलाई पनि त्यस्तै भएको छ! आइतबार त मलाई हरियालीमा ताजा हावा खान जानैपर्छ।',
          focus: ['frische Luft'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Lust auf eine kleine Wanderung im Siebengebirge? Selbst wenn’s ’n bisschen nieselt?',
          spoken: 'Lust auf ’ne kleine Wanderung im Siebengebirge? Auch bei Nieselregen?',
          en: 'Up for a little hike in the Siebengebirge? Even if it drizzles a bit?',
          ne: 'Siebengebirge तिर सानो हाइकिङ जाने हो त? अलिअलि सिमसिमे पानी परे नि?',
          focus: ['kleine Wanderung'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Klar! Wie sagt man hier? Es gibt kein schlechtes Wetter, nur falsche Kleidung!',
          en: 'Sure! How do people say it here? There’s no bad weather, only wrong clothes!',
          ne: 'पक्का! यहाँ के भन्छन् रे? खराब मौसम हुँदैन, लुगा मात्र नमिल्ने हो!',
          focus: ['kein schlechtes Wetter'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Haha, perfekt! Im Sommer könnten wir sogar mal mit dem Zelt losziehen.',
          en: 'Haha, perfect! In summer we could even head out with a tent sometime.',
          ne: 'हाहा, गजब! गर्मीमा त बरु टेन्ट बोकेर क्याम्पिङ नि जान सकिन्छ नि।',
          focus: ['mit dem Zelt'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Beim Wandern bin ich dabei — aber beim Zelten eher Team Hotel und Dusche!',
          en: 'Count me in for hiking — but for camping I’m more Team Hotel and shower!',
          ne: 'हाइकिङमा त म तयार छु — तर टेन्टमा भन्दा म होटल र तातो पानीकै पक्षमा छु!',
          focus: ['Team Hotel'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Extreme weather check-ins & low-key eco habits',
        ne: 'ठूलो वर्षा र गर्मीमा हालखबर अनि सेकेन्डह्यान्ड बानी',
      },
      setting: {
        en: 'Meeting Lena after a stormy night with heavy rain alerts in the news — casual "du".',
        ne: 'रातिको ठूलो झरी र हावाहुरीपछि लेनासँग भेट हुँदा — सहज "du"।',
      },
      register: 'informal',
      scene: 'weather-elements',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Hey Lakshmi, alles heil überstanden beim Sturm? Der Starkregen war echt krass!',
          en: 'Hey Lakshmi, made it through the storm okay? That heavy rain was really wild!',
          ne: 'हे लक्ष्मी, हुरीबतासमा सब ठिकै रह्यो नि? त्यो भारी वर्षा त साँच्चै डरलाग्दो थियो!',
          focus: ['alles heil überstanden', 'Starkregen'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Zum Glück ja! Erst Hitzewelle, jetzt Überschwemmung — man merkt den Klimawandel echt!',
          en: 'Luckily yes! First heatwave, now flooding — you really feel climate change!',
          ne: 'भाग्यले ठिक छ! पहिले चर्को गर्मी, अहिले बाढी — जलवायु परिवर्तन त साँच्चै देखिन थाल्यो!',
          focus: ['Hitzewelle', 'Klimawandel'],
        },
        {
          id: 'd2-3',
          speaker: 'lena',
          de: 'Total. Apropos Wetter: Deine Regenjacke ist mega cool — woher hast du die?',
          en: 'Totally. Speaking of weather: your rain jacket is super cool — where’d you get it?',
          ne: 'एकदम। अनि मौसमको कुरा गर्दा तिम्रो रेन ज्याकेट त कस्तो राम्रो — कहाँबाट लिएको?',
          focus: ['Apropos Wetter'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Von Vinted! Ich kauf total gern gebraucht — spart Geld und schont die Umwelt.',
          en: 'From Vinted! I really love buying secondhand — saves money and protects the environment.',
          ne: 'Vinted बाट! मलाई सेकेन्डह्यान्ड किन्न साह्रै मन पर्छ — पैसा पनि बच्छ, वातावरण नि जोगिन्छ।',
          focus: ['gebraucht'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Mega gut! Ich versuch zumindest, im Alltag öfter das Fahrrad zu nehmen.',
          en: 'Super nice! I at least try to take my bike more often in daily life.',
          ne: 'बबाल! म पनि दैनिक काममा अलि बढी साइकल चलाउन खोज्दै छु।',
          focus: ['zumindest'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Klar, niemand ist perfekt — Hauptsache, man lebt halbwegs achtsam.',
          en: 'Sure, nobody’s perfect — main thing is living somewhat mindfully.',
          ne: 'हो नि, कोही पनि शतप्रतिशत हुँदैन — मुख्य कुरा अलि सचेत भएर जिइदिए पुग्छ।',
          focus: ['achtsam'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Secondhand treasure hunting at a Sunday Flohmarkt',
        ne: 'आइतबारको फ्ली मार्केटमा सेकेन्डह्यान्ड किनमेल',
      },
      setting: {
        en: 'Browsing outdoor gear at a sunny Köln Flohmarkt stall with seller Herr Schmidt — polite "Sie".',
        ne: 'कोलोनको घमाइलो फ्ली मार्केटमा पसले हेर श्मिटसँग गफ — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'afternoon-park',
      lines: [
        {
          id: 'd3-1',
          speaker: 'schmidt',
          de: 'Guten Morgen! Suchen Sie etwas Bestimmtes für den nächsten Spaziergang oder Ausflug?',
          en: 'Good morning! Looking for anything specific for your next walk or outing?',
          ne: 'नमस्ते! अर्को घुमफिर वा हाइकिङका लागि केही खास सामान खोज्दै हुनुहुन्छ?',
          focus: ['Spaziergang'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, einen stabilen Wanderrucksack. Der grüne hier sieht ja fast wie neu aus!',
          en: 'Yes, a sturdy hiking backpack. This green one here looks almost brand new!',
          ne: 'हजुर, एउटा बलियो हाइकिङ ब्याग। यो हरियो त झन्डै नयाँजस्तै देखिन्छ नि!',
          focus: ['fast wie neu'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Der ist gebraucht, aber super gepflegt — hält selbst kräftigen Aprilregen locker aus.',
          en: 'It’s secondhand, yet super well cared for — easily handles heavy April rain too.',
          ne: 'यो सेकेन्डह्यान्ड हो, तर राम्ररी जोगाएर राखेको छ — ठूलो झरी पनि मज्जाले धान्छ।',
          focus: ['hält', 'locker aus'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Perfekt fürs Kölner Wetter! In Sachen Nachhaltigkeit finde ich Flohmärkte einfach klasse.',
          en: 'Perfect for Köln weather! When it comes to sustainability, I think flea markets are just awesome.',
          ne: 'कोलोनको मौसमलाई त ठ्याक्कै मिल्छ! वातावरण जोगाउने कुरामा फ्ली मार्केट मलाई एकदम राम्रो लाग्छ।',
          focus: ['Nachhaltigkeit'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Absolut, gute Sachen wirft man nicht weg. Für zwanzig Euro gehört er Ihnen.',
          en: 'Absolutely, you don’t throw good gear away. For twenty euros it’s yours.',
          ne: 'एकदम सही, राम्रा सामान फाल्नु हुँदैन। २० युरोमा यो तपाईंको भयो।',
          focus: ['gehört er Ihnen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Wunderbar, den nehme ich sehr gern! Vielen Dank und noch einen sonnigen Sonntag.',
          en: 'Wonderful, I’ll gladly take it! Thank you very much and have a sunny Sunday.',
          ne: 'बढिया, म यो खुसीसाथ लिन्छु! धेरै धन्यवाद अनि तपाईंको आइतबार रमाइलो बितोस्।',
          focus: ['nehme ich sehr gern'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-37-p-1',
      de: 'Boah, die Zeitumstellung haut mich jedes Jahr wieder raus!',
      register: 'informal',
      en: 'Whoa, the clock change throws me off every single year!',
      ne: 'बाफ रे, यो घडी सार्ने चलनले त मलाई हरेक वर्ष अलमल्याउँछ!',
      note: {
        en: 'Every March ("Uhr vor") and October ("Uhr zurück"), Germany debates daylight saving non-stop.',
        ne: 'हरेक मार्च (घडी अगाडि) र अक्टोबर (घडी पछाडि) मा जर्मनीभरि यही कुराको चर्चा चल्छ।',
      },
    },
    {
      id: 'sf-37-p-2',
      de: 'Wie sagt man hier? Es gibt kein schlechtes Wetter, nur falsche Kleidung!',
      register: 'neutral',
      en: 'How do people say it here? There is no bad weather, only the wrong clothes!',
      ne: 'यहाँ भन्छन् नि — खराब मौसम हुँदैन, लुगा मात्र नमिल्ने हो!',
      note: {
        en: 'Quoting this beloved German outdoor motto with a smile earns instant local respect.',
        ne: 'यो चर्चित जर्मन भनाइ हाँसेर सुनाउँदा स्थानीय साथीहरू तुरुन्तै रमाउँछन्।',
      },
    },
    {
      id: 'sf-37-p-3',
      de: 'Lust auf ’ne kleine Runde spazieren? Einfach mal raus an die frische Luft!',
      register: 'informal',
      en: 'Up for a short walk? Just get out into the fresh air!',
      ne: 'एकछिन घुमेर आउन मन छ? यसो बाहिर ताजा हावा खाएर आऊँ न!',
      note: {
        en: 'The German "Sonntagsspaziergang" is practically a national ritual — rain or shine.',
        ne: 'घाम लागोस् वा पानी परोस्, आइतबार एकछिन हिँड्न निस्कनु जर्मनीको खास चलन हो।',
      },
    },
    {
      id: 'sf-37-p-4',
      de: 'Wandern find ich super — beim Zelten bin ich raus, ich brauch ’ne heiße Dusche.',
      spoken: 'Wandern find ich mega — aber beim Zelten bin ich raus, Team Hotel!',
      register: 'informal',
      en: 'I love hiking — but for camping I’m honestly out, I need a hot shower.',
      ne: 'हाइकिङ त मलाई मन पर्छ — तर टेन्टमा सुत्न चाहिँ म सक्दिनँ, तातो पानी चाहिन्छ।',
      note: {
        en: 'Playful honesty ("da bin ich raus" / "Team Hotel") keeps outdoor banter fun.',
        ne: '"da bin ich raus" (म यसमा चाहिँ छैन) भनेर हाँस्दै सीमा बताउन एकदम सजिलो हुन्छ।',
      },
    },
    {
      id: 'sf-37-p-5',
      de: 'Hey, alles okay bei euch? Hab grad die Bilder vom Starkregen gesehen!',
      register: 'informal',
      en: 'Hey, everything okay on your end? I just saw the pictures of the heavy rain!',
      ne: 'हे, त्यता सब ठिक छ नि? भर्खरै भारी वर्षाको फोटो देखेँ!',
      note: {
        en: 'A warm, caring check-in text or call when extreme weather hits the German news.',
        ne: 'समाचारमा ठूलो बाढी वा आँधी देख्दा साथीलाई हालखबर सोध्ने न्यानो तरिका।',
      },
    },
    {
      id: 'sf-37-p-6',
      de: 'Habt ihr den Sturm alle heil überstanden?',
      register: 'informal',
      en: 'Did you make it through the storm safe and sound?',
      ne: 'हुरीबतासमा तिमीहरू सुरक्षित रह्यौ नि?',
      note: {
        en: '"heil überstehen" = to come through unscathed — super common after storms or floods.',
        ne: 'आँधीबेहरी वा ठूलो झरीपछि "सबै सुरक्षित छ नि?" भन्न यो वाक्यांश धेरै चल्छ।',
      },
    },
    {
      id: 'sf-37-p-7',
      de: 'Bei so einer Hitzewelle hilft echt nur viel trinken und früh morgens lüften.',
      register: 'neutral',
      en: 'In a heatwave like this, only drinking plenty and airing out early really helps.',
      ne: 'यस्तो चर्को गर्मीमा धेरै पानी पिउने र बिहानै झ्याल खोल्नेबाहेक अरू उपाय छैन।',
      note: {
        en: 'Most German flats have zero air conditioning — early-morning Stoßlüften is summer survival.',
        ne: 'जर्मनीका धेरैजसो घरमा AC हुँदैन — बिहानै झ्याल खोलेर दिउँसो पर्दा लगाउने चलन छ।',
      },
    },
    {
      id: 'sf-37-p-8',
      de: 'Ich kauf total gern auf’m Flohmarkt oder bei Vinted — spart Geld und Müll.',
      register: 'informal',
      en: 'I really love shopping at flea markets or on Vinted — saves money and waste.',
      ne: 'मलाई फ्ली मार्केट वा Vinted मा किनमेल गर्न साह्रै मन पर्छ — पैसा र फोहोर दुवै कम हुन्छ।',
      note: {
        en: 'Vinted, Kleinanzeigen, and Sunday Flohmärkte are huge among students and young adults in Germany.',
        ne: 'जर्मनीका युवाहरूमाझ सेकेन्डह्यान्ड कपडा र सामानका लागि Vinted र फ्ली मार्केट निकै लोकप्रिय छन्।',
      },
    },
    {
      id: 'sf-37-p-9',
      de: 'Klar, niemand ist perfekt, aber im Alltag versuch ich zumindest, das Rad zu nehmen.',
      register: 'neutral',
      en: 'Sure, nobody’s perfect, yet day to day I at least try to take my bike.',
      ne: 'हो नि, कोही पनि पूरै पर्फेक्ट हुँदैन, तर म दैनिक कम्तीमा साइकल चलाउन कोसिस गर्छु।',
      note: {
        en: 'Humble "zumindest" ("at least") keeps sustainability talk relatable rather than lecturing.',
        ne: '"zumindest" ("कम्तीमा") जोड्दा कुराकानी घमन्डी नलागी सहज सुनिन्छ।',
      },
    },
    {
      id: 'sf-37-p-10',
      de: 'Ich versuch schon drauf zu achten — ohne jetzt ’ne Religion draus zu machen.',
      register: 'informal',
      en: 'I do try to pay attention to it — without turning it into a whole religion.',
      ne: 'म त्यसमा ध्यान दिन त खोज्छु — तर अनावश्यक कडाइ वा देखावटी नगरी।',
      note: {
        en: 'Classic everyday German phrase for doing your best without being judgmental.',
        ne: 'कुनै कुरामा ध्यान दिने तर अरूलाई नच्याप्ने भाव जनाउन जर्मनमा यो ठट्टा एकदम चल्छ।',
      },
    },
    {
      id: 'sf-37-p-11',
      de: 'Im April weiß man nie — am besten Zwiebellook anziehen!',
      register: 'informal',
      en: 'In April you never know — best to dress in layers!',
      ne: 'अप्रिलमा मौसमको भर हुँदैन — प्याजको बोक्राजस्तै तह-तह लुगा लगाउनु बेस!',
      note: {
        en: '"Zwiebellook" (onion look = layering) is Germany’s favorite spring/autumn fashion word.',
        ne: 'एकै दिन घाम, पानी र चिसो चल्ने हुँदा तह-तह लुगा लगाउनुलाई जर्मनमा "Zwiebellook" भनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Kathmandu monsoon & sunshine vs. German seasons & Zeitumstellung',
        ne: 'काठमाडौंको घाम-बर्खा र जर्मनीको चार मौसम अनि घडी सार्ने चलन',
      },
      body: {
        en: 'Kathmandu gets bright winter sun even when mornings are crisp. In Germany, the biggest surprise isn’t just winter cold — it’s how short daylight gets after late October’s Zeitumstellung (clocks go 1 hour back, sunset hits 4:30 p.m.!), balanced by magical summer nights when the sky stays bright past 9:30 p.m.\n\nTalking about light, Vitamin D, and "raus an die frische Luft" is peak everyday bonding.',
        ne: 'काठमाडौंमा जाडोमा पनि दिउँसो चहकिलो घाम लाग्छ। जर्मनीमा सबैभन्दा अनौठो कुरा जाडो मात्र होइन — अक्टोबरको अन्त्यमा घडी १ घण्टा पछाडि सरेपछि (Zeitumstellung) दिउँसो साढे चार बजे नै रात पर्छ! अर्कोतिर गर्मीमा चाहिँ बेलुका साढे नौ बजेसम्म उज्यालो रहन्छ।\n\nघाम, ताजा हावा र मौसमको कुरा गर्नु जर्मनीमा सबैभन्दा सजिलो गफको विषय हो।',
      },
      examples: [
        {
          de: 'Im Winter wird’s schon um halb fünf dunkel — im Sommer erst um zehn!',
          en: 'In winter it gets dark at 4:30 already — in summer not until ten!',
          ne: 'जाडोमा साढे चारमै अँध्यारो हुन्छ — गर्मीमा चाहिँ बेलुका दश बजेतिर मात्र!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'The sacred German "Spaziergang" & outdoor love',
        ne: 'जर्मनीको खास "Spaziergang" (घुमफिर) र हाइकिङ संस्कृति',
      },
      body: {
        en: 'In Germany, going for a "Spaziergang" isn’t just getting from A to B — walking through a park or forest on Sunday afternoon with friends or family is a beloved social ritual, even in light grey drizzle. Throw on a rain jacket ("Zwiebellook") and a thermos of tea, and you’ll fit right in!',
        ne: 'जर्मनीमा "Spaziergang" भनेको कतै कामले हिँड्नु होइन — आइतबार दिउँसो साथी वा परिवारसँग पार्क वा जङ्गलतिर यत्तिकै टहलिनु निकै प्यारो चलन हो, हल्का सिमसिमे पानीमै पनि। रेन ज्याकेट र थर्मसमा चिया बोकेर निस्कनुभयो भने पूरै स्थानीयजस्तै घुलमिल हुनुहुन्छ!',
      },
      examples: [
        {
          de: 'Lust auf ’ne kleine Runde spazieren am Rhein?',
          en: 'Up for a quick stroll along the Rhine?',
          ne: 'राइन नदीको किनारमा एकछिन टहलिन जाने हो?',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Eco talk without the raised finger ("ohne Zeigefinger")',
        ne: 'उपदेश नदिई वातावरणका कुरा कसरी गर्ने?',
      },
      body: {
        en: 'Everyday eco habits — Flohmarkt, Vinted, Pfand bottles, cloth bags ("Stoffbeutel"), biking, saving leftovers — are totally normal in Germany. The key social trick is talking in "Ich"-statements ("Ich versuch zumindest …") instead of lecturing with "Man muss …". Warm, practical, zero guilt-tripping.',
        ne: 'फ्ली मार्केट, Vinted, Pfand बोतल, कपडाको झोला, साइकल चलाउनु र खाना खेर नफाल्नु जर्मनीमा सामान्य बानी हुन्। गफ गर्दा "सबैले यसो गर्नुपर्छ (Man muss …)" भन्नुभन्दा "म चाहिँ कम्तीमा यसो गर्छु (Ich versuch zumindest …)" भन्दा कुराकानी सहज र रमाइलो रहन्छ।',
      },
      examples: [
        {
          de: 'Ich kauf total gern gebraucht — spart Geld und Müll.',
          en: 'I love buying secondhand — saves money and trash.',
          ne: 'मलाई सेकेन्डह्यान्ड किन्न मन पर्छ — पैसा नि बच्छ, फोहोर नि कम हुन्छ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Wollen wir am Sonntag einen Spaziergang an der frischen Luft machen?',
      spoken: 'Lust auf ’ne kleine Runde spazieren? Einfach mal raus an die frische Luft!',
      note: {
        en: 'The sacred German Sunday "Spaziergang" (even in grey drizzle!) is a classic social ritual.',
        ne: 'जर्मनीमा आइतबार बाहिर ताजा हावा खान निस्कने निम्तो यसरी सहज पाराले दिइन्छ।',
      },
    },
    {
      textbook: 'Man muss konsequent nachhaltig konsumieren.',
      spoken: 'Ich versuch schon drauf zu achten — ohne jetzt ’ne Religion draus zu machen.',
      note: {
        en: 'Warm, non-preachy eco phrasing keeps conversations relaxed.',
        ne: 'उपदेश नदिई आफ्नो प्रयास सुनाउँदा गफ हल्का र मिलनसार बन्छ।',
      },
    },
    {
      textbook: 'Bei schlechtem Wetter braucht man lediglich geeignete Kleidung.',
      spoken: 'Wie sagt man hier? Es gibt kein schlechtes Wetter, nur falsche Kleidung!',
      note: {
        en: 'Every German outdoor lover quotes this — usually while handing you a rain jacket.',
        ne: 'बाहिर घुम्न मन पराउने हरेक जर्मनले यो भनाइ प्रयोग गर्छन् — प्रायः रेन ज्याकेट दिँदै!',
      },
    },
    {
      textbook: 'Ich bevorzuge komfortable Unterkünfte gegenüber dem Zelten.',
      spoken: 'Wandern find ich super — aber beim Zelten bin ich ehrlich raus, Team Hotel!',
      note: {
        en: '"Team X" is lively contemporary German for playfully stating your preference.',
        ne: '"Team Hotel" जस्तो बोलचालले आफ्नो रोजाइ हाँसोठट्टामै प्रस्ट पार्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-37-v-1',
      de: 'Jahreszeit',
      article: 'die',
      plural: 'die Jahreszeiten',
      pos: 'noun',
      en: 'season (of the year)',
      ne: 'ऋतु / मौसम',
      example: {
        de: 'Der Frühling ist meine liebste Jahreszeit in Köln.',
        en: 'Spring is my favorite season in Köln.',
        ne: 'कोलोनमा मलाई सबैभन्दा मन पर्ने मौसम वसन्त हो।',
      },
    },
    {
      id: 'sf-37-v-2',
      de: 'Zeitumstellung',
      article: 'die',
      plural: 'die Zeitumstellungen',
      pos: 'noun',
      en: 'daylight saving clock change',
      ne: 'घडी अगाडि/पछाडि सार्ने चलन',
      example: {
        de: 'Nach der Zeitumstellung im Oktober wird es abends super früh dunkel.',
        en: 'After the clock change in October it gets dark super early in the evening.',
        ne: 'अक्टोबरमा घडी सारेपछि बेलुका एकदम छिट्टै अँध्यारो हुन्छ।',
      },
    },
    {
      id: 'sf-37-v-3',
      de: 'Spaziergang',
      article: 'der',
      plural: 'die Spaziergänge',
      pos: 'noun',
      en: 'walk / stroll',
      ne: 'टहलिनु / घुमफिर',
      example: {
        de: 'Nach dem Mittagessen machen wir oft einen kleinen Spaziergang im Park.',
        en: 'After lunch we often go for a short stroll in the park.',
        ne: 'दिउँसोको खानापछि हामी प्रायः पार्कतिर एकछिन टहलिन निस्कन्छौँ।',
      },
    },
    {
      id: 'sf-37-v-4',
      de: 'Wanderung',
      article: 'die',
      plural: 'die Wanderungen',
      pos: 'noun',
      en: 'hike',
      ne: 'हाइकिङ / पदयात्रा',
      example: {
        de: 'Unsere Wanderung im Siebengebirge hatte eine tolle Aussicht.',
        en: 'Our hike in the Siebengebirge had a great view.',
        ne: 'Siebengebirge को हाम्रो हाइकिङबाट दृश्य एकदमै सुन्दर देखियो।',
      },
    },
    {
      id: 'sf-37-v-5',
      de: 'Starkregen',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'heavy downpour / torrential rain',
      ne: 'भारी वर्षा / मुसलधारे पानी',
      example: {
        de: 'Wegen des Starkregens fuhren heute früh einige Straßenbahnen nicht.',
        en: 'Because of the heavy rain a few trams didn’t run early today.',
        ne: 'भारी वर्षाले गर्दा आज बिहान केही ट्राम चलेनन्।',
      },
    },
    {
      id: 'sf-37-v-6',
      de: 'Hitzewelle',
      article: 'die',
      plural: 'die Hitzewellen',
      pos: 'noun',
      en: 'heatwave',
      ne: 'चर्को गर्मीको लहर / लू',
      example: {
        de: 'Während der Hitzewelle bleiben unsere Rollläden mittags unten.',
        en: 'During the heatwave our window shutters stay down at midday.',
        ne: 'चर्को गर्मीको बेला हामी दिउँसो झ्यालका सटर बन्द राख्छौँ।',
      },
    },
    {
      id: 'sf-37-v-7',
      de: 'Nachhaltigkeit',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'sustainability',
      ne: 'दिगोपन / वातावरणमैत्री जीवनशैली',
      example: {
        de: 'Für mich fängt Nachhaltigkeit schon bei kleinen Alltagsentscheidungen an.',
        en: 'For me sustainability starts right with small everyday choices.',
        ne: 'मेरो विचारमा वातावरण जोगाउने काम दैनिक ससाना बानीबाटै सुरु हुन्छ।',
      },
    },
    {
      id: 'sf-37-v-8',
      de: 'Klimawandel',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'climate change',
      ne: 'जलवायु परिवर्तन',
      example: {
        de: 'Man merkt den Klimawandel sowohl im Himalaya als auch in Europa.',
        en: 'You notice climate change both in the Himalayas and in Europe.',
        ne: 'जलवायु परिवर्तनको असर हिमालय र युरोप दुवैतिर देखिन थालेको छ।',
      },
    },
    {
      id: 'sf-37-v-9',
      de: 'Zelt',
      article: 'das',
      plural: 'die Zelte',
      pos: 'noun',
      en: 'tent',
      ne: 'टेन्ट / पाल',
      example: {
        de: 'Im Sommer schlafen meine Freunde am See gern im Zelt.',
        en: 'In summer my friends like sleeping in a tent by the lake.',
        ne: 'गर्मीमा मेरा साथीहरू तालको छेउमा टेन्ट टाँगेर सुत्न मन पराउँछन्।',
      },
    },
    {
      id: 'sf-37-v-10',
      de: 'gebraucht',
      pos: 'adj',
      en: 'used / secondhand',
      ne: 'सेकेन्डह्यान्ड / पहिले प्रयोग भइसकेको',
      example: {
        de: 'Ich habe mein Fahrrad günstig gebraucht über Kleinanzeigen gekauft.',
        en: 'I bought my bike cheaply secondhand via Kleinanzeigen.',
        ne: 'मैले मेरो साइकल Kleinanzeigen बाट सस्तोमा सेकेन्डह्यान्ड किनेकी हुँ।',
      },
    },
    {
      id: 'sf-37-v-11',
      de: 'achtsam',
      pos: 'adj',
      en: 'mindful / considerate',
      ne: 'सचेत / ध्यान पुर्‍याउने',
      example: {
        de: 'Wir gehen im Alltag möglichst achtsam mit Lebensmitteln um.',
        en: 'We try to handle food as mindfully as possible in daily life.',
        ne: 'हामी दैनिक जीवनमा खानेकुरा खेर नजाओस् भनेर सचेत रहन्छौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas invites you for a weekend camping trip in a tent. Say playfully that you love hiking, but prefer a hotel.',
        ne: 'जोनासले टेन्टमा क्याम्पिङ जाने प्रस्ताव गर्छन्। हाइकिङ मन पर्छ तर टेन्टमा होइन भनेर रमाइलोसँग भन्नुहोस्।',
      },
      cue: { de: 'Kommst du am Wochenende mit zum Zelten an den See?', speaker: 'jonas' },
      model: { de: 'Wandern find ich super — aber beim Zelten bin ich eher Team Hotel!', speaker: 'lakshmi' },
      explain: {
        en: 'Warmly praising part one before declining part two keeps the vibe upbeat.',
        ne: 'पहिले मन परेको कुरा भनेर त्यसपछि आफ्नो रोजाइ राख्दा कुराकानी रमाइलो रहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You saw heavy storm news in Lena’s city. Check in warmly to see if everything is okay.',
        ne: 'लेनाको सहरमा भारी वर्षाको समाचार देख्नुभयो। सब ठिक छ कि भनेर न्यानोसँग सोध्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, danke fürs Anrufen — hier ging gestern echt die Welt unter!', speaker: 'lena' },
      model: { de: 'Oh je, alles okay bei euch? Habt ihr den Sturm heil überstanden?', speaker: 'lakshmi' },
      explain: {
        en: '"Heil überstanden?" is the warm, idiomatic German way to check someone came through safely.',
        ne: 'आँधी वा झरीपछि सुरक्षित रह्यौ नि भनेर सोध्न "heil überstanden?" एकदम मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah compliments your jacket. Mention happily that you found it secondhand.',
        ne: 'हान्नाले तपाईंको ज्याकेट राम्रो छ भन्छिन्। सेकेन्डह्यान्ड लिएको भनेर खुसीसाथ भन्नुहोस्।',
      },
      cue: { de: 'Deine Jacke sieht mega gut aus! Wo hast du die her?', speaker: 'hannah' },
      model: { de: 'Vom Flohmarkt! Ich kauf total gern gebraucht — spart Geld und Müll.', speaker: 'lakshmi' },
      explain: {
        en: 'Mentioning secondhand finds proudly is totally normal and appreciated in Germany.',
        ne: 'जर्मनीमा फ्ली मार्केट वा सेकेन्डह्यान्डबाट राम्रो सामान पाएको कुरा गर्वसाथ सुनाउने चलन छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias complains about the grey drizzle before your walk. Drop the famous German weather saying with a grin.',
        ne: 'तोबियासले घुम्न निस्कनुअघि सिमसिमे पानीको गुनासो गर्छन्। चर्चित जर्मन भनाइ हाँस्दै सुनाउनुहोस्।',
      },
      cue: { de: 'Oh Mann, es nieselt schon wieder — sollen wir überhaupt rausgehen?', speaker: 'tobias' },
      model: { de: 'Klar! Es gibt kein schlechtes Wetter, nur falsche Kleidung!', speaker: 'lakshmi' },
      explain: {
        en: 'Using this classic German proverb playfully turns dreary weather into a shared laugh.',
        ne: 'यो चर्चित भनाइ रमाइलोसँग भन्दा चिसो मौसममा पनि रमाइलो वातावरण बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks how you handle eco habits day to day. Answer naturally without sounding preachy.',
        ne: 'हान्नाले दैनिक वातावरण जोगाउन के गर्नुहुन्छ भनेर सोध्छिन्। उपदेश नदिई सहज जवाफ दिनुहोस्।',
      },
      cue: { de: 'Achtest du im Alltag eigentlich stark auf Nachhaltigkeit?', speaker: 'hannah' },
      model: { de: 'Ich versuch schon drauf zu achten — ohne ’ne Religion draus zu machen.', speaker: 'lakshmi' },
      explain: {
        en: 'Down-to-earth phrasing shows care without sounding judgmental.',
        ne: 'सरल र व्यावहारिक जवाफले कुराकानीलाई सहज बनाइराख्छ।',
      },
    },
  ],

  mission: {
    en: 'Check today’s weather outside your window and say one natural German line aloud — either inviting a friend for a "kleine Runde spazieren" or naming one tiny eco habit you do.',
    ne: 'झ्यालबाहिरको आजको मौसम हेरेर एउटा जर्मन वाक्य ठूलो स्वरमा भन्नुहोस् — साथीलाई "kleine Runde spazieren" बोलाउने वा आफ्नो एउटा सानो वातावरणमैत्री बानी बताउने।',
  },
};
