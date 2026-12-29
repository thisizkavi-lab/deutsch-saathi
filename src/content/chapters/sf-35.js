// Part IV · Chapter 35 — Stadt, Kiez, Land & Geheimtipps
export default {
  id: 'sf-35',
  level: 'IV',
  unit: 'kultur-natur',
  status: 'ready',
  scene: 'afternoon-park',
  title: {
    de: 'Stadt, Kiez, Land & Geheimtipps',
    en: 'Neighborhood Vibes, Regions, Local Gems & Changing Cities',
    ne: 'सहर, टोल, गाउँ र लुकेका राम्रा ठाउँ',
  },

  canDo: [
    {
      en: 'Describe your neighborhood\'s energy, transit connections in minutes, and city-vs.-countryside trade-offs.',
      ne: 'आफ्नो टोलको चहलपहल, रेल/बस लाग्ने मिनेट र सहर अनि गाउँबीचको फरक सजिलै बताउन सक्छु।',
    },
    {
      en: 'Ask locals for real Geheimtipps away from tourist traps and comment on changing neighborhoods.',
      ne: 'भीडभाड र महँगा पर्यटक ठाउँ छोडेर लोकल राम्रा ठाउँ (Geheimtipps) सोध्न र सहरको परिवर्तनबारे गफ गर्न सक्छु।',
    },
    {
      en: 'Chat naturally about German Bundesländer and explain the Nepal-Germany time difference.',
      ne: 'जर्मनीका प्रदेशहरू (Bundesländer) र नेपाल–जर्मनीबीचको समय फरकबारे रमाइलो गफ गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Sitting in a sunny park in Köln-Ehrenfeld, Lakshmi compares her lively neighborhood with Jonas\'s quiet hometown village and laughs about doing Nepal-Germany time-zone math before calling home. Later, Lena shares her favorite hidden bakery away from Dom-square tourist traps, and Hannah chats about regions across Germany.',
    ne: 'कोलोनको एरेनफेल्डको घाम लागेको पार्कमा बसेर लक्ष्मीले जोनाससँग आफ्नो व्यस्त टोल र उनको शान्त गाउँबीचको फरक अनि नेपाल फोन गर्दाको समय हिसाबबारे गफ गर्छिन्। पछि लेनाले भीडभाडबाट टाढा रहेको आफ्नो मनपर्ने सानो बेकरी बताउँछिन्, र हान्नासँग जर्मनीका विभिन्न प्रदेशबारे कुरा हुन्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Neighborhood vibes, city vs. countryside & time zones',
        ne: 'आफ्नो टोलको चहलपहल, सहर-गाउँ र समय फरक',
      },
      setting: {
        en: '4:00 p.m. on a park bench in Köln with Jonas — casual "du".',
        ne: 'दिउँसो ४ बजे कोलोनको पार्कमा जोनाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'afternoon-park',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Wie fühlst du dich eigentlich in Ehrenfeld? Ganz schön lebendig, oder?',
          en: 'How are you liking Ehrenfeld, by the way? Pretty lively, right?',
          ne: 'अनि एरेनफेल्ड टोल कस्तो लाग्दै छ त? निकै चहलपहल छ, हैन?',
          focus: ['lebendig'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Total! Unser Viertel ist super angebunden — in \'ner Viertelstunde bin ich am Rhein.',
          en: 'Totally! Our neighborhood is super well connected — I\'m at the Rhine in fifteen minutes.',
          ne: 'एकदमै! हाम्रो टोलको यातायात गजब छ — पन्ध्र मिनेटमै म राइन नदी पुग्छु।',
          focus: ['super angebunden', 'Viertelstunde'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Auf dem Land hat man Ruhe, aber abends fährt bei uns kein Bus mehr.',
          en: 'In the countryside you get peace, but no bus runs at night in our village.',
          ne: 'गाउँतिर शान्ति त हुन्छ, तर हाम्रोमा बेलुका बस नै चल्दैन।',
          focus: ['Auf dem Land'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Versteh ich! Dafür genieße ich am Wochenende gern mal ruhige Ecken.',
          en: 'I get that! On weekends I do love enjoying quiet corners though.',
          ne: 'म बुझ्छु! तर विकएन्डमा चाहिँ मलाई पनि शान्त कुनातिर घुम्न रमाइलो लाग्छ।',
          focus: ['ruhige Ecken'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Rufst du nachher noch deine Familie an? Wie spät ist es grad in Nepal?',
          en: 'Are you calling your family later? What time is it in Nepal right now?',
          ne: 'एकछिनमा घरमा फोन गर्छ्यौ? अहिले नेपालमा कति बज्यो होला?',
          focus: ['Wie spät'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Im Sommer sind\'s drei Stunden fünfundvierzig Zeitunterschied — im Winter vier fünfundvierzig!',
          en: 'In summer it\'s a three-hour-forty-five time difference — in winter four forty-five!',
          ne: 'गर्मीमा तीन घण्टा पैंतालीस मिनेट समय फरक पर्छ — अनि जाडोमा चार घण्टा पैंतालीस मिनेट!',
          focus: ['Zeitunterschied'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Local gems, tourist traps & changing cities',
        ne: 'भीडभाड छोडेर लोकल राम्रा ठाउँ र बदलिँदो टोल',
      },
      setting: {
        en: '5:15 p.m. grabbing coffee in a side street with Lena — casual "du".',
        ne: 'बेलुका ५:१५ बजे भित्री गल्लीको कफी सपमा लेनासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Willst du mit deinem Besuch direkt zum Dom oder in eine ruhige Ecke?',
          en: 'With your visitors, do you want to head straight to the Cathedral or to a quiet corner?',
          ne: 'पाहुनासँग सिधै डोमतिर जाने कि कुनै शान्त कुनातिर जाने विचार छ?',
          focus: ['direkt zum Dom'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Rund um den Dom ist es total überlaufen! Hast du \'nen echten Geheimtipp?',
          en: 'Around the Cathedral it\'s totally overcrowded! Do you have a real local gem?',
          ne: 'डोमको वरिपरि त एकदमै भीडभाड हुन्छ! तिमीलाई कुनै असली लुकेको राम्रो ठाउँ थाहा छ?',
          focus: ['total überlaufen', 'Geheimtipp'],
        },
        {
          id: 'd2-3',
          speaker: 'lena',
          de: 'Die kleine Bäckerei um die Ecke wirkt unscheinbar, aber der Kuchen ist der Hammer!',
          en: 'The little bakery around the corner looks modest, but the cake is amazing!',
          ne: 'कुनापट्टिको त्यो सानो बेकरी हेर्दा सामान्य देखिन्छ, तर त्यहाँको केक बबाल मीठो छ!',
          focus: ['unscheinbar', 'der Hammer'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Perfekt, fernab von den Touristenfallen! Ist das dein Stammladen hier im Kiez?',
          en: 'Perfect, far away from the tourist traps! Is that your regular go-to spot in the neighborhood?',
          ne: 'ठ्याक्कै चाहिने, महँगो पर्यटक भीडबाट टाढा! यो टोलको तिम्रो सधैं जाने पसल यही हो?',
          focus: ['Touristenfallen', 'Stammladen'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Absolut! Und danach zehn Minuten zu Fuß runter ans Rheinufer zum Sonnenuntergang.',
          en: 'Absolutely! And after that, ten minutes on foot down to the Rhine bank for sunset.',
          ne: 'पक्कै नि! अनि त्यहाँबाट दस मिनेट हिँडेर सूर्यास्त हेर्न राइन किनार झर्न मिल्छ।',
          focus: ['zehn Minuten zu Fuß'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Klingt traumhaft! Krass, wie sehr sich das Viertel in den letzten Jahren verändert hat.',
          en: 'Sounds dreamy! Wild how much the neighborhood has changed over the last few years.',
          ne: 'सुन्दै रमाइलो लाग्यो! पछिल्ला केही वर्षमा यो टोल कति धेरै फेरिएछ है।',
          focus: ['verändert hat'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'German Bundesländer, old towns & weekend train trips',
        ne: 'जर्मनीका प्रदेशहरू, पुरानो सहर र रेल यात्रा',
      },
      setting: {
        en: '6:30 p.m. looking at a weekend map with Hannah — casual "du".',
        ne: 'बेलुका ६:३० बजे हान्नासँग विकएन्ड घुम्ने नक्सा हेर्दै — सहज "du"।',
      },
      register: 'informal',
      scene: 'directions-map',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Hast du schon mal ein anderes Bundesland außer NRW gesehen, Lakshmi?',
          en: 'Have you ever seen another German state besides NRW, Lakshmi?',
          ne: 'लक्ष्मी, NRW बाहेक जर्मनीको अरू कुनै प्रदेश (Bundesland) घुमेकी छ्यौ?',
          focus: ['Bundesland'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, ich war schon in Hamburg und Bayern — total verschiedene Gegenden!',
          en: 'Yes, I\'ve already been to Hamburg and Bavaria — totally different regions!',
          ne: 'अँ, म ह्याम्बर्ग र बाभारिया गइसकेकी छु — क्षेत्रहरू पूरै फरक रहेछन्!',
          focus: ['Gegenden'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Voll! Im Norden „Moin“, im Süden „Servus“ — selbst Brötchen heißen überall anders.',
          en: 'Totally! Up north "Moin", down south "Servus" — even bread rolls have different names everywhere.',
          ne: 'हो त नि! उत्तरतिर "Moin", दक्षिणतिर "Servus" — पाउरोटीको नामसमेत ठाउँअनुसार फरक छ।',
          focus: ['Im Norden', 'im Süden'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Haha, stimmt! Und was lohnt sich von Köln aus für einen kurzen Ausflug?',
          en: 'Haha, true! And what\'s worth a quick day trip from Köln?',
          ne: 'हाहा, साँच्चै हो! अनि कोलोनबाट छोटो एकदिने घुमघामको लागि कुन ठाउँ राम्रो होला?',
          focus: ['lohnt sich'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Mit der Bahn bist du in zwanzig Minuten in Bonn — super gemütliche Altstadt!',
          en: 'By train you\'re in Bonn in twenty minutes — super cozy old town!',
          ne: 'रेलमा बीस मिनेटमै बोन पुगिन्छ — त्यहाँको पुरानो सहर (Altstadt) एकदमै रमाइलो छ!',
          focus: ['in zwanzig Minuten', 'Altstadt'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Klingt perfekt! Nicht zu weit und da ist am Wochenende bestimmt was los.',
          en: 'Sounds perfect! Not too far and there\'s definitely something going on there on weekends.',
          ne: 'एकदम ठिक छ! धेरै टाढा पनि छैन अनि विकएन्डमा पक्कै राम्रै रमाइलो हुन्छ होला।',
          focus: ['bestimmt was los'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-35-p-1',
      de: 'Unser Viertel ist super angebunden — ich bin in \'ner Viertelstunde am Rhein.',
      register: 'informal',
      en: 'Our neighborhood is super well connected — I\'m at the Rhine in fifteen minutes.',
      ne: 'हाम्रो टोलको यातायात सुविधा गजब छ — पन्ध्र मिनेटमै म राइन नदी पुग्छु।',
      note: {
        en: '"Gut angebunden" = great U-Bahn, S-Bahn, or bus links (top compliment for a German neighborhood).',
        ne: 'जर्मनीमा कुनै टोलको राम्रो कुरा बताउँदा "gut angebunden" (यातायात सजिलो) सबैभन्दा धेरै बोलिन्छ।',
      },
    },
    {
      id: 'sf-35-p-2',
      de: 'Bei uns im Viertel ist abends immer richtig was los.',
      register: 'informal',
      en: 'In our neighborhood there\'s always plenty going on in the evenings.',
      ne: 'हाम्रो टोलतिर बेलुका सधैं मज्जाको चहलपहल हुन्छ।',
      note: {
        en: '"Hier ist was los" = lively, buzzing; opposite: "Hier ist tote Hose" (totally dead!).',
        ne: '"Hier ist was los" भनेको चहलपहल; यसको उल्टो सुनसानलाई बोलचालमा "tote Hose" भनिन्छ।',
      },
    },
    {
      id: 'sf-35-p-3',
      de: 'Auf dem Land hat man seine Ruhe, aber abends fährt halt kein Bus mehr.',
      register: 'informal',
      en: 'In the countryside you get peace and quiet, but well, no bus runs at night.',
      ne: 'गाउँतिर शान्ति त पाइन्छ, तर बेलुका भएपछि बस नै चल्दैन नि त।',
      note: {
        en: 'Notice the modal particle "halt" — adds a warm, shrugging "that\'s just how it is."',
        ne: 'यहाँको "halt" शब्दले "यस्तै त हो नि" भन्ने स्वाभाविक बोलचालको भाव थप्छ।',
      },
    },
    {
      id: 'sf-35-p-4',
      de: 'Mit der Bahn bist du in zwanzig Minuten mitten in der Altstadt.',
      register: 'informal',
      en: 'By train you\'re right in the middle of the old town in twenty minutes.',
      ne: 'रेलमा बीस मिनेटमै तिमी पुरानो सहरको बीचमा पुग्छौ।',
      note: {
        en: 'Locals almost always give distances in transit or walking minutes, not kilometers.',
        ne: 'स्थानको दूरी किलोमिटरमा होइन, रेल वा हिँड्न लाग्ने मिनेटमा बताउनु प्राकृतिक सुनिन्छ।',
      },
    },
    {
      id: 'sf-35-p-5',
      de: 'Wo gehst du selbst gern hin — fernab von den Touristenfallen?',
      spoken: 'Hast du \'nen echten Geheimtipp hier in der Gegend?',
      register: 'informal',
      en: 'Where do you like going yourself — away from the tourist traps?',
      ne: 'महँगो पर्यटक भीड छोडेर तिमी आफैँ चाहिँ कता जान मन पराउँछौ?',
      note: {
        en: 'Asking where locals go themselves unlocks way better tips than "What should I see?"',
        ne: '"के हेर्नुपर्छ?" भन्नुभन्दा "तिमी आफैँ कता जान्छौ?" सोध्दा असली लोकल ठाउँ थाहा हुन्छ।',
      },
    },
    {
      id: 'sf-35-p-6',
      de: 'Am Wochenende ist die Innenstadt oft total überlaufen.',
      register: 'neutral',
      en: 'On weekends the city center is often totally overcrowded.',
      ne: 'विकएन्डमा सहरको मुख्य बजारतिर प्रायः साह्रै भीड हुन्छ।',
      note: {
        en: '"Überlaufen" = swamped with crowds.',
        ne: '"Überlaufen" भनेको मान्छेको धेरै नै भीडभाड हुनु हो।',
      },
    },
    {
      id: 'sf-35-p-7',
      de: 'Der kleine Laden um die Ecke sieht unscheinbar aus, aber der Kuchen ist der Hammer!',
      register: 'informal',
      en: 'The little shop around the corner looks modest, but the cake is amazing!',
      ne: 'कुनाको त्यो सानो पसल हेर्दा सामान्य छ, तर त्यहाँको केक एकदम बबाल छ!',
      note: {
        en: '"Der Hammer!" = awesome / incredible (everyday German praise for food or places).',
        ne: 'खाना वा ठाउँको खुलेर राम्रो भन्दा बोलचालमा "der Hammer!" भनिन्छ।',
      },
    },
    {
      id: 'sf-35-p-8',
      de: 'Das ist mein absoluter Stammladen hier im Kiez.',
      register: 'informal',
      en: 'That\'s my absolute go-to regular spot here in the neighborhood.',
      ne: 'यो टोलमा मेरो सधैं जाने सबैभन्दा मनपर्ने पसल यही हो।',
      note: {
        en: '"Stamm-" turns any spot into your regular favorite: Stammcafé, Stammladen, Stammkneipe.',
        ne: '"Stamm-" जोडेर सधैं जाने मनपर्ने ठाउँ बताइन्छ: Stammcafé, Stammladen, Stammkneipe।',
      },
    },
    {
      id: 'sf-35-p-9',
      de: 'Krass, wie sehr sich das Viertel in den letzten fünf Jahren verändert hat.',
      register: 'informal',
      en: 'Wild how much the neighborhood has changed over the last five years.',
      ne: 'अचम्मै छ, पछिल्लो पाँच वर्षमा यो टोल कति धेरै फेरियो है।',
      note: {
        en: 'Great phrase for chatting about gentrification, new cafés, or hometown changes.',
        ne: 'सहरको विकास, नयाँ कफी सप वा टोलको परिवर्तनबारे गफ गर्न काम लाग्ने वाक्य।',
      },
    },
    {
      id: 'sf-35-p-10',
      de: 'Im Winter haben wir vier Stunden fünfundvierzig Zeitunterschied nach Nepal.',
      register: 'neutral',
      en: 'In winter we have a four-hour-forty-five time difference to Nepal.',
      ne: 'जाडो महिनामा नेपालसँग हाम्रो चार घण्टा पैंतालीस मिनेट समय फरक हुन्छ।',
      note: {
        en: 'Germany switches clocks in March and October (Sommerzeit/Winterzeit); Nepal doesn\'t — so it shifts between 3h45 and 4h45!',
        ne: 'जर्मनीमा घडी वर्षमा दुईपटक सर्छ तर नेपालमा सर्दैन — त्यसैले फरक ३:४५ र ४:४५ बीच बदलिन्छ!',
      },
    },
    {
      id: 'sf-35-p-11',
      de: 'Jedes Bundesland hat irgendwie seinen eigenen Vibe und Dialekt.',
      register: 'informal',
      en: 'Every German state kind of has its own vibe and dialect.',
      ne: 'जर्मनीको हरेक प्रदेशको आफ्नै छुट्टै रौनक र लवज रहेछ।',
      note: {
        en: 'Germany has 16 Bundesländer — from breezy Hamburg to alpine Bavaria.',
        ne: 'जर्मनीमा १६ वटा प्रदेश (Bundesländer) छन् — ह्याम्बर्गदेखि बाभारियासम्म फरक शैली भेटिन्छ।',
      },
    },
    {
      id: 'sf-35-p-12',
      de: 'Ich mag die Mischung aus lebendiger Stadt und ruhigen Parks.',
      register: 'neutral',
      en: 'I like the mix of lively city energy and quiet parks.',
      ne: 'मलाई सहरको चहलपहल र शान्त पार्कको यो सन्तुलन एकदम मन पर्छ।',
      note: {
        en: 'Works nicely in both casual small talk and formal intros when asked why you like your city.',
        ne: 'तपाईंलाई आफ्नो सहर किन मन पर्छ भनेर सोध्दा सहज र औपचारिक दुवै ठाउँमा काम लाग्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'Viertel, Kiez, Veedel — Germany\'s regional neighborhood words',
        ne: 'एउटै "टोल" लाई जर्मनीका सहरअनुसार फरक नामले बोलाउँछन्',
      },
      body: {
        en: 'Everywhere in Germany understands "das Viertel" or "die Gegend" for neighborhood. In Berlin and Hamburg, people lovingly call their neighborhood "der Kiez" — and right in Lakshmi\'s city Köln, locals proudly say "das Veedel"! Knowing local words makes you sound instantly plugged into German life.',
        ne: 'जर्मनीभरि टोललाई "das Viertel" वा "die Gegend" भन्दा सबैले बुझ्छन्। तर बर्लिन र ह्याम्बर्गमा "der Kiez" भन्छन्, अनि लक्ष्मी बस्ने कोलोनमा स्थानीयले मायाले "das Veedel" भन्छन्! यस्ता स्थानीय शब्द थाहा पाउँदा तपाईं त्यहीँको जीवनसँग घुलमिल भएको सुनिन्छ।',
      },
      table: {
        caption: {
          en: 'Neighborhood & everyday regional flavors',
          ne: 'जर्मनीका क्षेत्रअनुसार फरक बोलचालका शब्द',
        },
        head: ['Word', 'Where you hear it', 'Everyday meaning'],
        rows: [
          ['das Viertel / die Gegend', 'All over Germany', 'Neighborhood / area'],
          ['der Kiez', 'Berlin, Hamburg (and young speech everywhere)', 'Local neighborhood with its own vibe'],
          ['das Veedel', 'Köln (Cologne!)', 'Your proud home quarter in Köln'],
          ['die Altstadt', 'Historic German towns', 'Cobblestone old town center'],
        ],
      },
    },
    {
      kind: 'say',
      title: {
        en: 'Talk distance in minutes, never kilometers',
        ne: 'दूरी किलोमिटरमा होइन, रेल वा हिँड्ने मिनेटमा बताउनुहोस्',
      },
      body: {
        en: 'Textbooks love "Die Entfernung beträgt acht Kilometer", which almost nobody says aloud in a café. In real German, measure places by how long it takes to get there: "zehn Minuten zu Fuß", "\'ne Viertelstunde mit der Bahn", or "fünf Minuten mit dem Rad".',
        ne: 'किताबमा "दूरी आठ किलोमिटर छ" लेखिन्छ, तर बाहिर गफ गर्दा कोही त्यस्तो बोल्दैन। वास्तविक जर्मनमा कति समय लाग्छ त्यही भनिन्छ: "दस मिनेट हिँडेर", "पन्ध्र मिनेट रेलमा" वा "पाँच मिनेट साइकलमा"।',
      },
      examples: [
        {
          de: 'Von uns sind\'s nur fünf Minuten mit dem Rad zum Park.',
          en: 'From our place it\'s just five minutes by bike to the park.',
          ne: 'हाम्रो घरबाट साइकलमा पाँच मिनेटमै पार्क पुगिन्छ।',
        },
        {
          de: 'Mit der U-Bahn bist du in zehn Minuten am Hauptbahnhof.',
          en: 'By subway you\'re at the main station in ten minutes.',
          ne: 'U-Bahn मा दस मिनेटमै मुख्य स्टेसन पुगिन्छ।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Nepal\'s unique :45 time zone — your favorite German small-talk hook!',
        ne: 'नेपालको अनौठो :४५ मिनेटको समय फरक — गफ सुरु गर्ने रमाइलो विषय!',
      },
      body: {
        en: 'Germans are always fascinated when Lakshmi mentions that Nepal\'s time zone ends in :45 (UTC+5:45)! Because Germany switches between summer time (MESZ) and winter time (MEZ), calling Kathmandu means 3 hours 45 minutes difference in summer and 4 hours 45 minutes in winter — an instant icebreaker at any café table.',
        ne: 'नेपालको समयमा ४५ मिनेट अतिरिक्त (UTC+5:45) छ भन्दा जर्मन साथीहरू सधैं अचम्म र रमाइलो मान्छन्! जर्मनीमा गर्मी र जाडोमा घडी एक घण्टा सर्ने भएकाले काठमाडौंसँगको फरक गर्मीमा ३:४५ र जाडोमा ४:४५ घण्टा हुन्छ — यो क्याफेमा गफ खुलाउने गजबको विषय हो।',
      },
      examples: [
        {
          de: 'In Nepal haben wir wirklich eine Viertelstunde extra in der Zeitzone!',
          en: 'In Nepal we really do have an extra quarter-hour in our time zone!',
          ne: 'नेपालको समय क्षेत्रमा साँच्चै पन्ध्र मिनेट अतिरिक्त छ!',
        },
        {
          de: 'Wenn es hier im Winter abends sechs ist, ist es in Kathmandu schon kurz vor elf.',
          en: 'In winter, when it\'s six in the evening here, it\'s already almost eleven in Kathmandu.',
          ne: 'जाडोमा यहाँ बेलुका छ बज्दा काठमाडौंमा झन्डै एघार बजिसकेको हुन्छ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Die Entfernung beträgt ungefähr acht Kilometer.',
      spoken: 'Mit der Bahn bist du in zwanzig Minuten da.',
      note: {
        en: 'In daily life, locals talk about distance in transit or cycling minutes, not kilometers.',
        ne: 'दैनिक गफगाफमा किलोमिटर होइन, रेल वा साइकलमा लाग्ने मिनेट बताइन्छ।',
      },
    },
    {
      textbook: 'Dieses Lokal ist bei Einheimischen sehr beliebt.',
      spoken: 'Das ist mein absoluter Stammladen — ein echter Geheimtipp!',
      note: {
        en: '"Geheimtipp" and "Stammladen" immediately signal authentic local recommendations.',
        ne: '"Geheimtipp" र "Stammladen" भन्दा साँच्चै स्थानीयले मन पराएको खास ठाउँ बुझिन्छ।',
      },
    },
    {
      textbook: 'Im Stadtzentrum herrscht reges Treiben.',
      spoken: 'Da ist immer richtig was los — manchmal fast zu voll.',
      note: {
        en: '"Hier ist was los" = lively, buzzing.',
        ne: '"Hier ist was los" ले सहरको रमाइलो चहलपहल सजिलै बुझाउँछ।',
      },
    },
    {
      textbook: 'Dieser Stadtteil hat einen starken Strukturwandel erlebt.',
      spoken: 'Krass, wie sehr sich das Viertel in den letzten Jahren verändert hat!',
      note: {
        en: 'Natural way to talk about changing neighborhoods without sounding like a geography report.',
        ne: 'किताबी भाषा नबोली टोलको परिवर्तनबारे साथीसँग सहजै गफ गर्ने तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-35-v-1',
      de: 'Gegend',
      article: 'die',
      plural: 'die Gegenden',
      pos: 'noun',
      en: 'area / neighborhood / region',
      ne: 'क्षेत्र / वरपरको ठाउँ',
      example: {
        de: 'Ich wohne erst seit einem Jahr in dieser Gegend.',
        en: 'I\'ve only been living in this area for a year.',
        ne: 'म यो क्षेत्रमा बसेको भर्खर एक वर्ष भयो।',
      },
    },
    {
      id: 'sf-35-v-2',
      de: 'Kiez',
      article: 'der',
      plural: 'die Kieze',
      pos: 'noun',
      en: 'local neighborhood (esp. Berlin/Hamburg)',
      ne: 'टोल / स्थानीय बस्ती',
      example: {
        de: 'Im Kiez kennt man seine Lieblingsbäckerei nach zwei Wochen.',
        en: 'In the neighborhood you know your favorite bakery after two weeks.',
        ne: 'आफ्नो टोलमा दुई हप्तामै मनपर्ने बेकरी चिनिहालिन्छ।',
      },
    },
    {
      id: 'sf-35-v-3',
      de: 'Bundesland',
      article: 'das',
      plural: 'die Bundesländer',
      pos: 'noun',
      en: 'federal state (in Germany/Austria)',
      ne: 'प्रदेश / राज्य',
      example: {
        de: 'Köln liegt im Bundesland Nordrhein-Westfalen.',
        en: 'Cologne is in the federal state of North Rhine-Westphalia.',
        ne: 'कोलोन नर्थ राइन-वेस्टफेलिया प्रदेशमा पर्छ।',
      },
    },
    {
      id: 'sf-35-v-4',
      de: 'Geheimtipp',
      article: 'der',
      plural: 'die Geheimtipps',
      pos: 'noun',
      en: 'insider tip / hidden local gem',
      ne: 'लुकेको राम्रो ठाउँ / खास सल्लाह',
      example: {
        de: 'Das kleine Café im Hinterhof ist ein echter Geheimtipp.',
        en: 'That little café in the courtyard is a real hidden gem.',
        ne: 'भित्री चोकको त्यो सानो कफी सप साँच्चै लुकेको राम्रो ठाउँ हो।',
      },
    },
    {
      id: 'sf-35-v-5',
      de: 'Touristenfalle',
      article: 'die',
      plural: 'die Touristenfallen',
      pos: 'noun',
      en: 'tourist trap',
      ne: 'महँगो पर्यटक भीडको ठाउँ',
      example: {
        de: 'Direkt am Hauptplatz meide ich die teuren Touristenfallen.',
        en: 'Right on the main square I avoid the pricey tourist traps.',
        ne: 'मुख्य चोकका महँगा पर्यटक रेस्टुरेन्टहरू म सकेसम्म छल्छु।',
      },
    },
    {
      id: 'sf-35-v-6',
      de: 'Anbindung',
      article: 'die',
      plural: 'die Anbindungen',
      pos: 'noun',
      en: 'transit connection / link',
      ne: 'यातायातको पहुँच',
      example: {
        de: 'Mir war bei der Wohnungssuche eine gute Anbindung wichtig.',
        en: 'A good transit connection was important to me when apartment hunting.',
        ne: 'कोठा खोज्दा मलाई यातायातको राम्रो पहुँच मुख्य कुरा थियो।',
      },
    },
    {
      id: 'sf-35-v-7',
      de: 'Zeitunterschied',
      article: 'der',
      plural: 'die Zeitunterschiede',
      pos: 'noun',
      en: 'time difference',
      ne: 'समयको फरक',
      example: {
        de: 'Wegen des Zeitunterschieds rufe ich meistens morgens in Nepal an.',
        en: 'Because of the time difference, I usually call Nepal in the morning.',
        ne: 'समयको फरकले गर्दा म प्रायः बिहानतिर नेपालमा फोन गर्छु।',
      },
    },
    {
      id: 'sf-35-v-8',
      de: 'Altstadt',
      article: 'die',
      plural: 'die Altstädte',
      pos: 'noun',
      en: 'historic old town',
      ne: 'पुरानो ऐतिहासिक सहर',
      example: {
        de: 'Durch die kleine Altstadt kann man wunderbar spazieren.',
        en: 'You can take a lovely stroll through the little old town.',
        ne: 'सानो पुरानो सहरतिर डुल्न एकदम रमाइलो हुन्छ।',
      },
    },
    {
      id: 'sf-35-v-9',
      de: 'überlaufen',
      pos: 'adj',
      en: 'overcrowded / swamped',
      ne: 'धेरै भीडभाड भएको',
      example: {
        de: 'Im Sommer ist der Aussichtspunkt nachmittags völlig überlaufen.',
        en: 'In summer the viewpoint is completely packed in the afternoon.',
        ne: 'गर्मीमा दिउँसोतिर भ्यु-पोइन्टमा खचाखच भीड हुन्छ।',
      },
    },
    {
      id: 'sf-35-v-10',
      de: 'unscheinbar',
      pos: 'adj',
      en: 'unassuming / modest-looking',
      ne: 'बाहिरबाट सामान्य देखिने',
      example: {
        de: 'Von außen wirkt der Imbiss unscheinbar, aber die Falafel sind top!',
        en: 'From outside the snack shop looks modest, yet the falafel is awesome!',
        ne: 'बाहिरबाट खाजा पसल सामान्य देखिन्छ, तर त्यहाँको फलाफल गजब मीठो छ!',
      },
    },
    {
      id: 'sf-35-v-11',
      de: 'lebendig',
      pos: 'adj',
      en: 'lively / vibrant',
      ne: 'चहलपहल भएको / जीवन्त',
      example: {
        de: 'Ich mag lebendige Viertel mit kleinen Läden und Cafés.',
        en: 'I like lively neighborhoods with little shops and cafés.',
        ne: 'मलाई साना पसल र कफी सप भएको चहलपहल टोल मन पर्छ।',
      },
    },
    {
      id: 'sf-35-v-12',
      de: 'sich verändern',
      pos: 'verb',
      en: 'to change / transform',
      ne: 'बदलिनु / परिवर्तन हुनु',
      example: {
        de: 'Meine Heimatstadt hat sich in zehn Jahren enorm verändert.',
        en: 'My hometown has changed enormously in ten years.',
        ne: 'दस वर्षमा मेरो घर भएको सहर धेरै नै बदलिएको छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks how your neighborhood is connected. Say it\'s well connected and 15 minutes from the Rhine.',
        ne: 'जोनासले तपाईंको टोलको यातायात कस्तो छ सोध्छन्। यातायात गजब छ र पन्ध्र मिनेटमा राइन नदी पुगिन्छ भन्नुहोस्।',
      },
      cue: { de: 'Kommst du von deiner WG eigentlich gut überall hin?', speaker: 'jonas' },
      model: { de: 'Ja, unser Viertel ist super angebunden — ich bin in \'ner Viertelstunde am Rhein.', speaker: 'lakshmi' },
      explain: {
        en: '"Super angebunden" + minutes instead of kilometers sounds completely natural.',
        ne: '"Super angebunden" र मिनेटमा समय बताउँदा स्थानीयजस्तै स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you prefer city or village life. Mention the countryside\'s peace, but note buses stop at night.',
        ne: 'जोनासले सहर कि गाउँ मन पर्छ सोध्छन्। गाउँमा शान्ति हुन्छ तर बेलुका बस चल्दैन भन्नुहोस्।',
      },
      cue: { de: 'Könntest du dir vorstellen, mal ganz auf dem Land zu wohnen?', speaker: 'jonas' },
      model: { de: 'Auf dem Land hat man seine Ruhe, aber abends fährt halt kein Bus mehr.', speaker: 'lakshmi' },
      explain: {
        en: 'Balanced everyday contrast with the warm modal particle "halt".',
        ne: '"halt" शब्दले सन्तुलित र सहज बोलचालको स्वाद दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You want authentic local spots from Lena, not pricey tourist places. Ask for a real Geheimtipp.',
        ne: 'लेनासँग महँगो पर्यटक ठाउँ होइन, असली लोकल राम्रो ठाउँ (Geheimtipp) सोध्नुहोस्।',
      },
      cue: { de: 'Wo wollt ihr am Wochenende Kaffee trinken gehen?', speaker: 'lena' },
      model: { de: 'Wo gehst du selbst gern hin — fernab von den Touristenfallen? Hast du \'nen Geheimtipp?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking where locals go themselves gets you the best real recommendations.',
        ne: '"तिमी आफैँ कता जान्छ्यौ?" भन्दा सबैभन्दा असली सल्लाह पाइन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah wonders what the time difference to Nepal is. Explain the winter 4h45 difference.',
        ne: 'हान्नाले नेपालसँग समय कति फरक छ सोध्छिन्। जाडोमा चार घण्टा पैंतालीस मिनेट फरक पर्छ भन्नुहोस्।',
      },
      cue: { de: 'Wie groß ist eigentlich der Zeitunterschied nach Kathmandu?', speaker: 'hannah' },
      model: { de: 'Im Winter haben wir vier Stunden fünfundvierzig Zeitunterschied — im Sommer drei fünfundvierzig.', speaker: 'lakshmi' },
      explain: {
        en: 'A fun, memorable German small-talk fact you\'ll use over and over!',
        ne: 'जर्मनीमा नयाँ साथी बन्दा बारम्बार काम लाग्ने रमाइलो तथ्य!',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena mentions new cafés popping up everywhere on her street. Agree and comment on how fast the neighborhood changed.',
        ne: 'लेनाले आफ्नो गल्लीमा जताततै नयाँ कफी सप खुलेको भन्छिन्। पाँच वर्षमा टोल कति फेरियो है भनेर थप्नुहोस्।',
      },
      cue: { de: 'Vor ein paar Jahren gab\'s hier kaum Cafés, und jetzt ist jede Ecke voll!', speaker: 'lena' },
      model: { de: 'Krass, wie sehr sich das Viertel in den letzten fünf Jahren verändert hat!', speaker: 'lakshmi' },
      explain: {
        en: '"Krass, wie sehr sich ... verändert hat" is super idiomatic for changing neighborhoods.',
        ne: 'बदलिँदो टोल र सहरबारे गफ गर्दा यो वाक्य एकदम स्वाभाविक सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Describe the neighborhood where you live right now in three spoken German sentences aloud: how well connected it is ("gut angebunden"), how many minutes it takes to reach your favorite spot, and one personal Geheimtipp nearby.',
    ne: 'तपाईं अहिले बसिरहेको टोलबारे तीनवटा जर्मन वाक्य ठूलो स्वरले बोल्नुहोस्: यातायात कत्तिको सजिलो छ ("gut angebunden"), मनपर्ने ठाउँ पुग्न कति मिनेट लाग्छ र नजिकैको एउटा Geheimtipp।',
  },
};
