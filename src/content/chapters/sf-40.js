// Part IV · Chapter 40 — Mieten, Preise, Wellness & Work-Life-Balance
export default {
  id: 'sf-40',
  level: 'IV',
  unit: 'gesellschaft',
  status: 'ready',
  scene: 'cafe-counter',
  title: {
    de: 'Mieten, Preise, Wellness & Work-Life-Balance',
    en: 'Cost of Living, Rent, Wellness Trends & Modern Work',
    ne: 'महँगी, भाडा, स्वास्थ्य ट्रेन्ड र काम–जीवन सन्तुलन',
  },

  canDo: [
    {
      en: 'Commiserate warmly about rising rents and grocery prices without crossing German money boundaries.',
      ne: 'जर्मन शिष्टाचार ननाघी बढ्दो कोठा भाडा र दैनिक महँगीबारे सहजै गफ गर्न सक्छु।',
    },
    {
      en: 'Celebrate flea-market bargains and guilt-free little treats with "Das gönn ich mir!"',
      ne: 'फ्ली मार्केटको सस्तो-राम्रो किनमेल र कहिलेकाहीँको रमाइलो खर्च ("Das gönn ich mir!") बारे बोल्न सक्छु।',
    },
    {
      en: 'Share podcast wellness takeaways humbly and discuss Homeoffice and work-life balance clearly.',
      ne: 'पोडकास्टका स्वास्थ्य कुरा सहजै सुनाउन अनि Homeoffice र काम-जीवन सन्तुलनबारे स्पष्ट कुरा गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Walking out of a Köln supermarket with Lena, Lakshmi marvels at grocery totals, celebrates a vintage coat bargain, and defends good coffee as worth the splurge. Later she jokes about wellness trends with Tobias and clarifies hybrid Homeoffice days with Herr Schmidt.',
    ne: 'कोलोनको सुपरमार्केटबाट निस्कँदै लक्ष्मी लेनासँग बढ्दो महँगी र कोठा भाडाबारे गफ गर्छिन्, फ्ली मार्केटको सस्तो कोटमा रमाउँछिन् र राम्रो कफीमा खर्च गर्नु ठिक ठान्छिन्। पछि उनी तोबियाससँग स्वास्थ्य ट्रेन्ड र हेर श्मिटसँग Homeoffice तालिकाबारे कुरा गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Grocery prices, rents, thrifting & worth-the-splurge',
        ne: 'बढ्दो भाउ, कोठा भाडा र सस्तो-राम्रो किनमेल',
      },
      setting: {
        en: 'Leaving the supermarket with Lena in Köln, looking at the receipt — casual "du".',
        ne: 'कोलोनको सुपरमार्केटबाट निस्कँदै बिल हेरेर लेनासँग गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'grocery-checkout',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Fünfundvierzig Euro für eine kleine Tüte! Krass, wie teuer alles geworden ist.',
          en: 'Forty-five euros for one small bag! Wild how expensive everything has gotten.',
          ne: 'एउटा सानो झोलाको ४५ युरो! सबै सामान कति महँगो भइसक्यो है।',
          focus: ['wie teuer alles geworden ist'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Total irre! Vor zwei Jahren hab ich dafür locker zehn Euro weniger gezahlt.',
          en: 'Totally wild! Two years ago I easily paid ten euros less for that.',
          ne: 'साँच्चै अचम्म! दुई वर्षअघि त यत्तिकै सामानको १० युरो कम पर्थ्यो।',
          focus: ['Total irre'],
        },
        {
          id: 'd1-3',
          speaker: 'lena',
          de: 'Und von den Mieten in Köln reden wir lieber gar nicht — kaum bezahlbar!',
          en: 'And let’s better not even talk about Köln rents — barely affordable!',
          ne: 'अनि कोलोनको कोठा भाडाको त कुरै नगरौँ — धान्नै गाह्रो भइसक्यो!',
          focus: ['Mieten', 'kaum bezahlbar'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Oh ja! Dafür war mein Mantel ein echtes Schnäppchen vom Flohmarkt — zwölf Euro!',
          en: 'So true! On the bright side, my coat was a real flea-market bargain — twelve euros!',
          ne: 'हो त नि! बरु मेरो यो कोट चाहिँ फ्ली मार्केटमा बबाल सस्तोमा पर्‍यो — जम्मा १२ युरो!',
          focus: ['echtes Schnäppchen'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Mega Fund! Ich versuch zwar zu sparen, aber beim Bäcker werd ich schwach.',
          en: 'Awesome find! I do try to save, yet at the bakery I always cave.',
          ne: 'गजब फेला पार्‍यौ! म पनि पैसा बचाउन खोज्छु, तर बेकरी देखेपछि मन थामिँदैन।',
          focus: ['zu sparen'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Bei gutem Kaffee genauso — den gönn ich mir einfach ab und zu!',
          en: 'Same with good coffee — I just treat myself to that now and then!',
          ne: 'राम्रो कफीमा मलाई नि त्यस्तै हुन्छ — कहिलेकाहीँ आफैँलाई रमाइलो गर्न दिन्छु!',
          focus: ['gönn ich mir'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Podcast facts, sleep/coffee habits & hybrid work',
        ne: 'पोडकास्टका रोचक कुरा, निद्रा र होम-अफिस',
      },
      setting: {
        en: 'Coffee break at the office café with coworker Tobias — casual "du".',
        ne: 'अफिसको कफी ब्रेकमा सहकर्मी तोबियाससँग गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Schon der zweite Kaffee? Machst du nicht bei diesem Eisbad-Trend aus dem Netz mit?',
          en: 'Already your second coffee? Aren’t you joining that online ice-bath trend?',
          ne: 'दोस्रो कप कफी भइसक्यो? अनलाइनको त्यो चिसो बरफमा नुहाउने ट्रेन्डमा लागेकी छैनौ?',
          focus: ['Eisbad-Trend'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Haha, niemals! Lieber acht Stunden Schlaf als morgens freiwillig ins Eiswasser springen.',
          en: 'Haha, never! Rather eight hours of sleep than jumping into ice water voluntarily.',
          ne: 'हाहा, कहिल्यै होइन! बिहानै चिसो बरफमा हाम फाल्नुभन्दा ८ घण्टा मज्जाले सुत्नु बेस।',
          focus: ['acht Stunden Schlaf'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Kluge Wahl! Ich hab neulich sogar gehört, Kaffee wirkt später am Morgen besser.',
          en: 'Smart choice! I even heard recently coffee works better later in the morning.',
          ne: 'बढिया निर्णय! मैले नि अस्ति सुनेको, कफी बिहान अलि ढिलो खाँदा बढी काम गर्छ रे।',
          focus: ['hab neulich'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Ja, hab ich auch in ’nem Podcast gehört — keine Ahnung, ob’s echt stimmt!',
          spoken: 'Hab ich auch im Podcast gehört — kein Plan, ob da was dran ist!',
          en: 'Yeah, I heard that on a podcast too — no idea if it’s actually true!',
          ne: 'हो, मैले नि एउटा पोडकास्टमा सुनेकी थिएँ — साँच्चै हो कि होइन कुन्नि!',
          focus: ['in ’nem Podcast gehört', 'keine Ahnung'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Hauptsache, die Work-Life-Balance stimmt! Wie klappt dein Homeoffice-Mix gerade?',
          en: 'Main thing is your work-life balance feels right! How’s your hybrid mix working lately?',
          ne: 'मुख्य कुरा काम र जीवनको सन्तुलन मिल्नुपर्छ! अनि तिम्रो होम-अफिसको तालिका कस्तो चल्दै छ?',
          focus: ['Work-Life-Balance', 'Homeoffice'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Zwei Tage Homeoffice, drei im Büro — für mich genau die richtige Balance!',
          en: 'Two days from home, three in the office — just the right balance for me!',
          ne: 'दुई दिन होम-अफिस, तीन दिन अफिस — मेरो लागि त ठ्याक्कै मिल्दो सन्तुलन भयो!',
          focus: ['richtige Balance'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Confirming hybrid days & protecting Feierabend',
        ne: 'होम-अफिस दिन तय गर्ने र अफिसपछिको आराम जोगाउने',
      },
      setting: {
        en: 'Quick quarterly check-in at the desk with office manager Herr Schmidt — polite "Sie".',
        ne: 'अफिस म्यानेजर हेर श्मिटसँग डेस्कमा छोटो कुराकानी — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd3-1',
          speaker: 'schmidt',
          de: 'Frau Shrestha, passt unsere neue Homeoffice-Regelung für Ihren Arbeitsalltag gut?',
          en: 'Ms. Shrestha, is our new work-from-home arrangement working well for your routine?',
          ne: 'फ्राउ श्रेष्ठ, हाम्रो नयाँ होम-अफिस नियम तपाईंको दैनिक काममा राम्ररी मिलिरहेको छ?',
          focus: ['Homeoffice-Regelung'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, sehr! Dienstags und donnerstags spare ich so fast zwei Stunden Pendelzeit.',
          en: 'Yes, very much! On Tuesdays and Thursdays I save almost two hours of commuting.',
          ne: 'हजुर, धेरै नै! मंगलबार र बिहीबार आउजाउको झन्डै दुई घण्टा समय बच्छ।',
          focus: ['Pendelzeit'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Das freut mich! Achten Sie zu Hause aber bitte genauso auf echte Erholung.',
          en: 'Glad to hear it! Please just make sure you get real rest at home too.',
          ne: 'सुनेर खुसी लाग्यो! तर घरबाट काम गर्दा पनि पूरा आराम (Erholung) गर्न नबिर्सनुहोला है।',
          focus: ['echte Erholung'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Auf jeden Fall! Um siebzehn Uhr klappe ich den Laptop konsequent zu.',
          en: 'Definitely! At five p.m. I consistently shut my laptop.',
          ne: 'पक्का! बेलुका पाँच बजेपछि म सधैँ ल्यापटप बन्द गरिदिन्छु।',
          focus: ['klappe ich den Laptop', 'zu'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Genau richtig — bei steigenden Lebenshaltungskosten ist auch unser Jobticket eine Hilfe, oder?',
          en: 'Just right — with rising living costs, our transit pass is a help too, right?',
          ne: 'एकदम सही — बढ्दो महँगीमा हाम्रो अफिसको Jobticket ले पनि अलि सघाउँछ होला है?',
          focus: ['Lebenshaltungskosten'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Absolut! Das macht den Arbeitsweg bezahlbar und entlastet mein Budget spürbar.',
          en: 'Absolutely! That keeps the commute affordable and noticeably eases my budget.',
          ne: 'एकदम! त्यसले यात्रा खर्च धान्न सजिलो बनाउँछ र मेरो बजेटमा निकै राहत दिन्छ।',
          focus: ['bezahlbar'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-40-p-1',
      de: 'Echt krass — vor zwei Jahren hab ich für den gleichen Einkauf zehn Euro weniger gezahlt.',
      spoken: 'Es ist echt irre, was man mittlerweile an der Kasse lässt.',
      register: 'informal',
      en: 'Really wild — two years ago I paid ten euros less for the exact same groceries.',
      ne: 'साँच्चै अचम्म — दुई वर्षअघि यत्तिकै किनमेलमा १० युरो कम पर्थ्यो।',
      note: {
        en: '"an der Kasse lassen" (leave at the checkout) is vivid, authentic spoken German.',
        ne: '"an der Kasse lassen" (काउन्टरमै यति पैसा छोडिन्छ) बोलचालमा एकदम जीवन्त सुनिन्छ।',
      },
    },
    {
      id: 'sf-40-p-2',
      de: 'Die Mieten in der Stadt sind inzwischen echt kaum noch bezahlbar.',
      register: 'neutral',
      en: 'Rents in the city have honestly become barely affordable by now.',
      ne: 'सहरमा कोठा भाडा त अहिले धान्नै नसकिने भइसक्यो।',
      note: {
        en: 'Safe, relatable money small talk in Germany — complain about prices, never pry into exact salaries.',
        ne: 'जर्मनीमा महँगी र भाडाबारे गफ गर्नु सामान्य हो, तर कसैको ठ्याक्कै तलब चाहिँ सोधिँदैन।',
      },
    },
    {
      id: 'sf-40-p-3',
      de: 'Schau mal, die Jacke war ein echtes Schnäppchen vom Flohmarkt!',
      register: 'informal',
      en: 'Look, this jacket was a real bargain from the flea market!',
      ne: 'हेर न, यो ज्याकेट त फ्ली मार्केटमा बबाल सस्तोमा पर्‍यो!',
      note: {
        en: '"Schnäppchen" (bargain) is a cheerful word Germans love using proudly.',
        ne: 'राम्रो सामान सस्तोमा पाउँदा जर्मनहरू खुसीसाथ "Schnäppchen" भन्छन्।',
      },
    },
    {
      id: 'sf-40-p-4',
      de: 'Ich achte schon aufs Geld, aber guten Kaffee beim kleinen Röster gönn ich mir einfach!',
      spoken: 'Das gönn ich mir einfach mal!',
      register: 'informal',
      en: 'I do watch my money, yet I simply treat myself to good coffee from the local roaster!',
      ne: 'म पैसाको हिसाब त राख्छु, तर सानो क्याफेको मिठो कफी चाहिँ म आफैँलाई खान दिन्छु!',
      note: {
        en: '"sich etwas gönnen" = to treat yourself guilt-free — one of the warmest German verbs.',
        ne: 'मनमा अप्ठ्यारो नमानी आफ्नो रहर पूरा गर्नुलाई जर्मनमा "sich etwas gönnen" भनिन्छ।',
      },
    },
    {
      id: 'sf-40-p-5',
      de: 'Zwei Tage Homeoffice, drei im Büro — für mich genau die richtige Mischung.',
      register: 'neutral',
      en: 'Two days working from home, three in the office — just the right mix for me.',
      ne: 'दुई दिन होम-अफिस, तीन दिन अफिस — मेरो लागि ठ्याक्कै मिल्दो तालिका हो।',
      note: {
        en: 'Germans always say "Homeoffice" (never "working from home" in German).',
        ne: 'जर्मनमा घरबाट काम गर्नुलाई सधैँ "Homeoffice" भनिन्छ।',
      },
    },
    {
      id: 'sf-40-p-6',
      de: 'Ich bin dienstags und donnerstags im Homeoffice.',
      register: 'neutral',
      en: 'I work from home on Tuesdays and Thursdays.',
      ne: 'म मंगलबार र बिहीबार होम-अफिसबाट काम गर्छु।',
      note: {
        en: 'Adding "-s" to weekdays ("dienstags") means "every Tuesday" — super crisp spoken German.',
        ne: 'बारको पछाडि "-s" ("dienstags") थप्दा "हरेक मंगलबार" भन्ने अर्थ लाग्छ।',
      },
    },
    {
      id: 'sf-40-p-7',
      de: 'Ich hab neulich im Podcast gehört, dass Kaffee erst eine Stunde nach dem Aufstehen richtig wirkt.',
      register: 'informal',
      en: 'I heard on a podcast recently that coffee works best an hour after waking up.',
      ne: 'मैले अस्ति एउटा पोडकास्टमा सुनेकी थिएँ, कफी उठेको एक घण्टापछि खाँदा राम्रो काम गर्छ रे।',
      note: {
        en: 'Sharing fun facts with "Hab ich neulich gehört …" sounds lively without acting like a know-it-all.',
        ne: '"Hab ich neulich gehört …" बाट सुरु गर्दा घमन्डी नदेखिई रोचक जानकारी बाँड्न सकिन्छ।',
      },
    },
    {
      id: 'sf-40-p-8',
      de: 'Keine Ahnung, ob das echt stimmt — aber es klang irgendwie logisch!',
      register: 'informal',
      en: 'No idea if that’s actually true — yet it sounded kind of logical!',
      ne: 'साँच्चै हो कि होइन थाहा छैन — तर सुन्दा चाहिँ ठिकैजस्तो लाग्यो!',
      note: {
        en: 'Humble qualifier that keeps wellness and science small talk relaxed and fun.',
        ne: 'यसरी हल्का शंका जोडेर भन्दा गफ सहज र रमाइलो रहन्छ।',
      },
    },
    {
      id: 'sf-40-p-9',
      de: 'Auf meine Work-Life-Balance achte ich inzwischen echt bewusst.',
      register: 'neutral',
      en: 'I really pay conscious attention to my work-life balance by now.',
      ne: 'अहिले म मेरो काम र व्यक्तिगत जीवनको सन्तुलनमा निकै ध्यान दिन्छु।',
      note: {
        en: 'In Germany, respecting rest and Feierabend is seen as healthy and smart, not lazy.',
        ne: 'जर्मनीमा आराम र कामपछिको समय जोगाउनुलाई अल्छीपन होइन, समझदारी मानिन्छ।',
      },
    },
    {
      id: 'sf-40-p-10',
      de: 'Nach Feierabend klappe ich den Laptop zu und schalte richtig ab.',
      register: 'neutral',
      en: 'After work I shut my laptop and truly switch off.',
      ne: 'अफिसको समय सकिएपछि म ल्यापटप बन्द गरेर पूरै आराम गर्छु।',
      note: {
        en: '"abschalten" (switch off mentally) is the heart of German Feierabend culture.',
        ne: 'कामको तनाव बिर्सेर मन हल्का बनाउनुलाई जर्मनमा "abschalten" भनिन्छ।',
      },
    },
    {
      id: 'sf-40-p-11',
      de: 'Bei jedem neuen Wellness-Trend bin ich erst mal ein bisschen skeptisch.',
      register: 'neutral',
      en: 'With every new wellness trend I’m a little skeptical at first.',
      ne: 'हरेक नयाँ स्वास्थ्य ट्रेन्ड देख्दा सुरुमा म अलि शंका नै गर्छु।',
      note: {
        en: 'Great humorous line when ice baths, miracle supplements, or 5 a.m. routines come up.',
        ne: 'नयाँ-नयाँ अनौठा फिटनेस ट्रेन्डको कुरा आउँदा हल्का ठट्टा गर्न यो वाक्य गजब मिल्छ।',
      },
    },
    {
      id: 'sf-40-p-12',
      de: 'Guter Schlaf und ein kurzer Spaziergang bringen mir mehr als jeder teure Trend.',
      register: 'neutral',
      en: 'Good sleep and a short walk do more for me than any pricey trend.',
      ne: 'राम्रो निद्रा र एकछिनको हिँडाइले मलाई जुनसुकै महँगो ट्रेन्डभन्दा बढी फाइदा गर्छ।',
      note: {
        en: 'Grounded, relatable perspective that almost everyone nods along to.',
        ne: 'व्यावहारिक र सरल कुरा — यो सुन्दा लगभग सबैले "सही भन्यौ!" भन्छन्।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Talking about money in Germany: prices yes, exact salary no',
        ne: 'जर्मनीमा पैसाको गफ: महँगी र सस्तो किनमेल चल्छ, ठ्याक्कै तलब सोधिँदैन',
      },
      body: {
        en: 'In Nepal, relatives or friends might casually ask "तिम्रो तलब कति छ?" out of warmth and care. In Germany, exact personal salary is still quite private with casual acquaintances — asking straight out feels intrusive.\n\nInstead, bonding over supermarket totals, Köln rents, Jobticket savings, Flohmarkt bargains ("Schnäppchen!"), and little treats ("Das gönn ich mir!") is 100% open and builds instant warmth.',
        ne: 'नेपालमा आफन्त वा साथीहरूले माया र चासोले "तलब कति छ?" भनेर सोध्नु सामान्य हो। तर जर्मनीमा सामान्य चिनजानका मान्छेलाई ठ्याक्कै तलब सोध्नु अलि निजी कुरा कोट्याएजस्तो मानिन्छ।\n\nत्यसको सट्टा सुपरमार्केटको महँगी, कोठा भाडा, फ्ली मार्केटको सस्तो किनमेल ("Schnäppchen!") र कहिलेकाहीँको रमाइलो खर्च ("Das gönn ich mir!") बारे मज्जाले गफ गर्न सकिन्छ।',
      },
      examples: [
        {
          de: 'Es ist echt irre, was man mittlerweile an der Kasse lässt.',
          en: 'It’s truly wild what you leave at the checkout nowadays.',
          ne: 'आजभोलि काउन्टरमा कति पैसा जान्छ, साँच्चै अचम्म लाग्छ।',
        },
        {
          de: 'Schau mal, ein echtes Schnäppchen vom Flohmarkt!',
          en: 'Look, a real bargain from the flea market!',
          ne: 'हेर न, फ्ली मार्केटमा बबाल सस्तोमा पर्‍यो!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'The joy of "sich etwas gönnen" & German Feierabend',
        ne: '"sich etwas gönnen" र जर्मनीको Feierabend संस्कृति',
      },
      body: {
        en: 'Two words reveal a lot about modern German life:\n\n1) "sich etwas gönnen" means letting yourself enjoy a small, well-earned treat (specialty coffee, a good meal, a sunny weekend trip) without guilt.\n2) "Feierabend" isn’t just "leaving the office" — even in Homeoffice, shutting your laptop on time and truly resting ("abschalten") is respected as part of doing good work.',
        ne: 'यी दुई शब्दले आधुनिक जर्मन जीवनशैली मज्जाले बुझाउँछन्:\n\n१) "sich etwas gönnen" भनेको मिहिनेतपछि मन नखुम्च्याई आफैँलाई सानो रमाइलो (मिठो कफी, राम्रो खाना वा घुमफिर) दिनु हो।\n२) "Feierabend" भनेको अफिस छुट्नु मात्र होइन — होम-अफिसमा पनि समयमै ल्यापटप बन्द गरेर पूरा आराम गर्नु ("abschalten") राम्रो कामको हिस्सा मानिन्छ।',
      },
      examples: [
        {
          de: 'Nach der langen Woche gönn ich mir heute Abend ein richtig gutes Essen.',
          en: 'After this long week I’m treating myself to a really good meal tonight.',
          ne: 'यति लामो हप्तापछि आज बेलुका म आफैँलाई मिठो खाना खुवाउँछु।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Sharing podcast trivia warmly ("Hab ich neulich gehört …")',
        ne: 'पोडकास्टका रोचक कुरा घमन्ड नगरी सुनाउने तरिका',
      },
      body: {
        en: 'Want to drop an interesting sleep, coffee, or psychology fact into coffee-break chat without sounding like a walking encyclopedia? Frame it lightly:\n\n• "Ich hab neulich in ’nem Podcast gehört, dass …"\n• "… keine Ahnung, ob’s echt stimmt, aber es klang spannend!"\n\nThat tiny disclaimer invites curiosity instead of debate.',
        ne: 'कफी ब्रेकमा निद्रा, कफी वा स्वास्थ्यसम्बन्धी रोचक कुरा सुनाउँदा धेरै जान्नेजस्तो नसुनिने सजिलो उपाय छ:\n\n• "Ich hab neulich in ’nem Podcast gehört, dass …"\n• "… keine Ahnung, ob’s echt stimmt!" (साँच्चै हो कि होइन कुन्नि!)\n\nयसरी भन्दा बहस होइन, रमाइलो गफ सुरु हुन्छ।',
      },
      examples: [
        {
          de: 'Hab ich neulich im Podcast gehört — keine Ahnung, ob’s echt stimmt!',
          en: 'I heard that on a podcast recently — no idea if it’s actually true!',
          ne: 'अस्ति पोडकास्टमा सुनेकी थिएँ — साँच्चै हो कि होइन कुन्नि!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Die Lebenshaltungskosten sind erheblich gestiegen.',
      spoken: 'Es ist echt irre, was man mittlerweile an der Kasse lässt.',
      note: {
        en: 'Warm everyday phrasing everyone in Germany instantly nods along to.',
        ne: 'जर्मनीमा जो-कोहीले तुरुन्तै हो मा हो मिलाउने स्वाभाविक बोलचाल।',
      },
    },
    {
      textbook: 'Das ist eine lohnende Investition in mein Wohlbefinden.',
      spoken: 'Das gönn ich mir einfach mal!',
      note: {
        en: '"Sich etwas gönnen" (to treat yourself guilt-free) is a beloved everyday German verb.',
        ne: 'आफैँलाई खुसीसाथ सानो रमाइलो दिन "sich etwas gönnen" एकदम प्यारो शब्द हो।',
      },
    },
    {
      textbook: 'Ich arbeite teilweise ortsunabhängig.',
      spoken: 'Ich bin dienstags und donnerstags im Homeoffice.',
      note: {
        en: '"Homeoffice" is the universal German word (even though English says "working from home").',
        ne: 'अङ्ग्रेजीमा "working from home" भनिए पनि जर्मनमा सधैँ "Homeoffice" नै चल्छ।',
      },
    },
    {
      textbook: 'Ich habe dieses Kleidungsstück sehr preiswert erworben.',
      spoken: 'Schau mal, das war ein echtes Schnäppchen vom Flohmarkt!',
      note: {
        en: 'Sharing a great thrift bargain is peak friendly small talk.',
        ne: 'सस्तोमा राम्रो सामान पाएको खुसी बाँड्न "Schnäppchen" शब्द गजब सुहाउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-40-v-1',
      de: 'Lebenshaltungskosten',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'cost of living (plural)',
      ne: 'दैनिक जीवनयापन खर्च (बहुवचन)',
      example: {
        de: 'Die Lebenshaltungskosten in Großstädten sind spürbar gestiegen.',
        en: 'The cost of living in big cities has noticeably risen.',
        ne: 'ठूला सहरमा दैनिक जीवनयापन खर्च निकै बढेको छ।',
      },
    },
    {
      id: 'sf-40-v-2',
      de: 'Miete',
      article: 'die',
      plural: 'die Mieten',
      pos: 'noun',
      en: 'rent',
      ne: 'कोठा/घर भाडा',
      example: {
        de: 'Ein großer Teil meines Budgets geht jeden Monat für die Miete drauf.',
        en: 'A large part of my budget goes toward rent every month.',
        ne: 'मेरो महिनाको बजेटको ठूलो हिस्सा कोठा भाडामै जान्छ।',
      },
    },
    {
      id: 'sf-40-v-3',
      de: 'Schnäppchen',
      article: 'das',
      plural: 'die Schnäppchen',
      pos: 'noun',
      en: 'bargain / steal',
      ne: 'सस्तोमा पाएको राम्रो सामान',
      example: {
        de: 'Auf dem Flohmarkt habe ich ein richtiges Schnäppchen gemacht.',
        en: 'At the flea market I scored a real bargain.',
        ne: 'फ्ली मार्केटमा मैले बबाल सस्तोमा राम्रो सामान भेट्टाएँ।',
      },
    },
    {
      id: 'sf-40-v-4',
      de: 'Homeoffice',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'working from home',
      ne: 'होम-अफिस (घरबाटै काम)',
      example: {
        de: 'Im Homeoffice kann ich mich morgens super konzentrieren.',
        en: 'Working from home I can concentrate really well in the morning.',
        ne: 'होम-अफिसमा बिहानतिर मेरो काममा राम्रो ध्यान लाग्छ।',
      },
    },
    {
      id: 'sf-40-v-5',
      de: 'Balance',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'balance',
      ne: 'सन्तुलन',
      example: {
        de: 'Eine gute Balance zwischen Arbeit, Studium und Freizeit ist mir wichtig.',
        en: 'A good balance between work, studies, and free time matters to me.',
        ne: 'काम, पढाइ र फुर्सदको समयबीच राम्रो सन्तुलन मेरो लागि महत्त्वपूर्ण छ।',
      },
    },
    {
      id: 'sf-40-v-6',
      de: 'Erholung',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'rest / recovery / relaxation',
      ne: 'आराम / थकान मेट्नु',
      example: {
        de: 'Am Wochenende brauche ich nach einer vollen Woche echte Erholung.',
        en: 'On the weekend I need real rest after a packed week.',
        ne: 'व्यस्त हप्तापछि विकएन्डमा मलाई साँच्चिकै आराम चाहिन्छ।',
      },
    },
    {
      id: 'sf-40-v-7',
      de: 'Trend',
      article: 'der',
      plural: 'die Trends',
      pos: 'noun',
      en: 'trend / fad',
      ne: 'ट्रेन्ड / नयाँ चलन',
      example: {
        de: 'Man muss wirklich nicht jeden neuen Fitness-Trend mitmachen.',
        en: 'You really don’t have to jump on every new fitness trend.',
        ne: 'हरेक नयाँ फिटनेस ट्रेन्डको पछि लाग्नैपर्छ भन्ने छैन।',
      },
    },
    {
      id: 'sf-40-v-8',
      de: 'Schlaf',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'sleep',
      ne: 'निद्रा',
      example: {
        de: 'Genug Schlaf hilft mir besser als die dritte Tasse Kaffee.',
        en: 'Enough sleep helps me better than a third cup of coffee.',
        ne: 'तेस्रो कप कफीभन्दा पूरा निद्राले मलाई बढी फुर्ती दिन्छ।',
      },
    },
    {
      id: 'sf-40-v-9',
      de: 'teuer',
      pos: 'adj',
      en: 'expensive',
      ne: 'महँगो',
      example: {
        de: 'Essen gehen ist in letzter Zeit leider ziemlich teuer geworden.',
        en: 'Eating out has sadly gotten pretty expensive lately.',
        ne: 'आजभोलि बाहिर खाना खान निकै महँगो भइसक्यो।',
      },
    },
    {
      id: 'sf-40-v-10',
      de: 'bezahlbar',
      pos: 'adj',
      en: 'affordable',
      ne: 'धान्न सकिने / बजेटमा मिल्ने',
      example: {
        de: 'Ein bezahlbares WG-Zimmer zu finden, braucht manchmal etwas Geduld.',
        en: 'Finding an affordable WG room sometimes takes a bit of patience.',
        ne: 'बजेटमा मिल्ने WG कोठा पाउन कहिलेकाहीँ अलि धैर्य चाहिन्छ।',
      },
    },
    {
      id: 'sf-40-v-11',
      de: 'sich gönnen',
      pos: 'verb',
      en: 'to treat oneself to',
      ne: 'आफैँलाई रमाइलो/रहर पूरा गर्न दिनु',
      example: {
        de: 'Nach der Prüfung gönne ich mir ein großes Stück Käsekuchen.',
        en: 'After the exam I’m treating myself to a big slice of cheesecake.',
        ne: 'परीक्षा सकिएपछि म आफैँलाई ठूलो टुक्रा चिजकेक खुवाउँछु।',
      },
    },
    {
      id: 'sf-40-v-12',
      de: 'sparen',
      pos: 'verb',
      en: 'to save (money or time)',
      ne: 'बचाउनु / जोगाउनु',
      example: {
        de: 'Durch Selberkochen spare ich jeden Monat richtig viel Geld.',
        en: 'By cooking myself I save quite a lot of money every month.',
        ne: 'आफैँ पकाएर खाँदा मेरो हरेक महिना राम्रै पैसा बच्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena sighs about her supermarket receipt. Commiserate warmly about how much prices jumped.',
        ne: 'लेनाले सुपरमार्केटको बिल देखेर सुस्केरा हाल्छिन्। बढेको भाउबारे सहजै साथ दिनुहोस्।',
      },
      cue: { de: 'Fast fünfzig Euro und der Korb ist halb leer — echt krass, oder?', speaker: 'lena' },
      model: { de: 'Total irre! Vor zwei Jahren hab ich dafür zehn Euro weniger gezahlt.', speaker: 'lakshmi' },
      explain: {
        en: 'Relatable everyday commiseration — feels totally natural walking out of Rewe or Edeka.',
        ne: 'सुपरमार्केटबाट निस्कँदा जो-कोहीले सहजै जोड्ने स्वाभाविक गफ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah teases you about buying a specialty coffee. Say happily that it’s your little guilt-free treat.',
        ne: 'हान्नाले राम्रो कफी किनेकोमा हल्का जिस्क्याउँछिन्। कहिलेकाहीँ आफैँलाई रमाइलो गर्न दिन्छु भन्नुहोस्।',
      },
      cue: { de: 'Oho, Kaffee vom kleinen Röster — wir leben heute aber schick!', speaker: 'hannah' },
      model: { de: 'Ich achte schon aufs Geld, aber guten Kaffee gönn ich mir einfach!', speaker: 'lakshmi' },
      explain: {
        en: '"Das gönn ich mir!" is warm, playful, and instantly understood by everyone in Germany.',
        ne: '"Das gönn ich mir!" ले रमाइलो र आत्मविश्वासका साथ आफ्नो सानो रहर बताउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks how your hybrid work schedule is set up. Tell him your split clearly.',
        ne: 'तोबियासले तपाईंको होम-अफिस तालिका कस्तो छ भनेर सोध्छन्। स्पष्ट जवाफ दिनुहोस्।',
      },
      cue: { de: 'Wie machst du’s gerade eigentlich mit Homeoffice und Büro?', speaker: 'tobias' },
      model: { de: 'Zwei Tage Homeoffice, drei im Büro — für mich genau die richtige Mischung.', speaker: 'lakshmi' },
      explain: {
        en: 'Crisp, modern workplace German — "genau die richtige Mischung" sounds super polished.',
        ne: 'छोटो र आधुनिक अफिस बोलचाल — "genau die richtige Mischung" एकदम मिठो सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you’re trying a trendy 5 a.m. ice-bath routine. Joke warmly that good sleep beats trends.',
        ne: 'जोनासले बिहानै चिसो पानीमा नुहाउने ट्रेन्ड गर्दै हुनुहुन्छ कि सोध्छन्। राम्रो निद्रा नै बेस भनेर ठट्टा गर्नुहोस्।',
      },
      cue: { de: 'Und, probierst du auch schon dieses Eisbad-Ding am Morgen aus?', speaker: 'jonas' },
      model: { de: 'Haha, niemals! Lieber acht Stunden Schlaf als morgens ins Eiswasser!', speaker: 'lakshmi' },
      explain: {
        en: 'Light self-aware humor keeps wellness-trend banter fun and relatable.',
        ne: 'हल्का रमाइलो ठट्टाले स्वास्थ्य ट्रेन्डको कुरा अझै जीवन्त बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt checks if you protect your rest when working from home. Confirm your clear Feierabend boundary.',
        ne: 'हेर श्मिटले होम-अफिसमा आराममा ध्यान दिनुहुन्छ कि भनेर सोध्छन्। समयमै ल्यापटप बन्द गर्छु भन्नुहोस्।',
      },
      cue: { de: 'Schaffen Sie es im Homeoffice, abends auch gut abzuschalten?', speaker: 'schmidt' },
      model: { de: 'Auf jeden Fall! Um siebzehn Uhr klappe ich den Laptop konsequent zu.', speaker: 'lakshmi' },
      explain: {
        en: 'Clear boundaries after Feierabend earn respect in healthy German workplaces.',
        ne: 'काम सकिएपछि स्पष्ट सीमा राख्दा जर्मन अफिसमा सम्मान नै बढ्छ।',
      },
    },
  ],

  mission: {
    en: 'Name one little treat you allow yourself guilt-free this week aloud in German ("… gönn ich mir einfach!") and one simple habit that keeps your Work-Life-Balance healthy.',
    ne: 'यो हप्ता आफैँलाई खुसीसाथ दिने एउटा सानो रमाइलो ("… gönn ich mir einfach!") र काम-जीवन सन्तुलन राख्ने एउटा बानी आज जर्मनमा मुखले भन्नुहोस्।',
  },
};
