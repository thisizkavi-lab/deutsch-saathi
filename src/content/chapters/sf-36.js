// Part IV · Chapter 36 — Zwischen Nepal und Deutschland
export default {
  id: 'sf-36',
  level: 'IV',
  unit: 'kultur-natur',
  status: 'ready',
  scene: 'opinion-table-chat',
  title: {
    de: 'Zwischen Nepal und Deutschland',
    en: 'Everyday Cultural Contrasts & Missing Home',
    ne: 'नेपाल र जर्मनीको चलन र घरको सम्झना',
  },

  canDo: [
    {
      en: 'Share everyday cultural surprises between Germany and Nepal warmly without sounding critical.',
      ne: 'नेपाल र जर्मनीका दैनिक चलनको फरक गुनासो नगरी रमाइलो र न्यानो तरिकाले सुनाउन सक्छु।',
    },
    {
      en: 'Talk honestly about homesickness, Kathmandu warmth, and reverse culture shock when visiting home.',
      ne: 'घरको याद आउँदाको भावना, काठमाडौंको न्यानोपन र नेपाल फर्किँदाको अनौठो अनुभव खुलेर बाँड्न सक्छु।',
    },
    {
      en: 'Frame bicultural life with confidence, appreciating the best of both worlds.',
      ne: 'दुवै देशका राम्रा पक्ष अँगाल्दै आफ्नो दोहोरो सांस्कृतिक अनुभव आत्मविश्वासका साथ बताउन सक्छु।',
    },
  ],

  situation: {
    en: 'Over masala chai in Köln with Hannah and Tobias, Lakshmi laughs warmly about closed German Sundays and planning coffee weeks ahead. Later she opens up about missing Kathmandu and shares her bicultural perspective with Frau Weber.',
    ne: 'कोलोनमा हान्ना र तोबियाससँग मसला चिया पिउँदै लक्ष्मी आइतबार सबै पसल बन्द हुने र हप्तौँअघि कफीको प्लान बनाउने जर्मन चलनबारे रमाइलो गफ गर्छिन्। पछि उनी काठमाडौंको याद र दुई संस्कृतिबीचको अनुभव फ्राउ वेबरसँग पनि बाँड्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Sharing cultural surprises warmly without sounding critical',
        ne: 'जर्मनीका अनौठा चलन रमाइलोसँग सुनाउने',
      },
      setting: {
        en: 'Sunday afternoon over masala chai with Tobias and Hannah — casual "du".',
        ne: 'आइतबार दिउँसो तोबियास र हान्नासँग मसला चिया खाँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Lakshmi, was war eigentlich dein größter Kulturschock hier am Anfang?',
          en: 'Lakshmi, what was actually your biggest culture shock here at the start?',
          ne: 'लक्ष्मी, सुरुमा यहाँ आउँदा तिम्रो सबैभन्दा ठूलो कल्चर सक के थियो नि?',
          focus: ['größter Kulturschock'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Ganz klar: dass am Sonntag wirklich jeder Supermarkt zuhat!',
          spoken: 'Eindeutig, dass sonntags echt alles zuhat!',
          en: 'Hands down: that literally every supermarket is shut on Sundays!',
          ne: 'ठ्याक्कै भन्नुपर्दा — आइतबार त साँच्चिकै हरेक सुपरमार्केट बन्द हुँदो रहेछ!',
          focus: ['am Sonntag', 'zuhat'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Haha, Klassiker! Alle, die neu hier sind, stehen mal sonntags vor verschlossenen Türen.',
          en: 'Haha, classic! Everyone new here stands in front of locked doors on Sunday once.',
          ne: 'हाहा, सबैलाई यस्तै हुन्छ! यहाँ नयाँ आउने सबै एकचोटि आइतबार बन्द ढोकाअगाडि पर्छन्।',
          focus: ['Klassiker'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Und in Kathmandu schaut man spontan vorbei — hier plant man Wochen im Voraus!',
          spoken: 'In Nepal schaut man spontan vorbei — hier braucht man Wochen vorher ’nen Termin!',
          en: 'And in Kathmandu you just drop by — here you plan weeks ahead!',
          ne: 'अनि काठमाडौंमा त मान्छे मन लाग्दा यत्तिकै पस्छन् — यहाँ त हप्तौँअघि प्लान चाहिन्छ!',
          focus: ['spontan vorbei'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Stimmt total, sorry! Wir lieben unseren Kalender halt echt ein bisschen zu sehr.',
          en: 'Totally true, sorry! We just love our calendars a bit too much.',
          ne: 'हो त नि, सरी है! हामीलाई आफ्नो क्यालेन्डर अलि बढी नै प्यारो लाग्छ।',
          focus: ['halt echt'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Ich find’s gar nicht schlecht — dafür sind hier alle mega verlässlich!',
          en: 'I don’t mind it at all — in return, everyone here is super reliable!',
          ne: 'मलाई नराम्रो लागेको होइन — बरु यहाँका मान्छे वचनमा एकदम पक्का हुँदा रहेछन्!',
          focus: ['gar nicht schlecht', 'mega verlässlich'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Missing home & reverse culture shock',
        ne: 'घरको याद आउँदा र नेपाल फर्किँदाको अनुभव',
      },
      setting: {
        en: 'A grey November evening in the WG kitchen with Hannah — casual "du".',
        ne: 'नोभेम्बरको धुम्म साँझ WG को भान्सामा हान्नासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'reunion-smile',
      lines: [
        {
          id: 'd2-1',
          speaker: 'hannah',
          de: 'Du wirkst heute ein bisschen ruhig. Packt dich bei dem Wetter das Heimweh?',
          en: 'You seem a little quiet today. Is this weather bringing on homesickness?',
          ne: 'आज अलि शान्त देखिन्छौ नि। यो मौसमले घरको याद आयो कि के हो?',
          focus: ['Packt dich', 'Heimweh'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Ein bisschen schon. Gerade im Herbst vermiss ich Dashain und warmen Straßen-Chai.',
          en: 'A little bit, yeah. Especially in autumn I miss Dashain and hot street chai.',
          ne: 'अलिअलि त हो। खासगरी यो बेला दशैँ अनि चोकको तातो चिया एकदम याद आउँछ।',
          focus: ['vermiss ich'],
        },
        {
          id: 'd2-3',
          speaker: 'hannah',
          de: 'Das kann ich voll verstehen. Und wie war dein letzter Besuch in Nepal?',
          en: 'I can totally understand that. And how was your last visit to Nepal?',
          ne: 'त्यो त म मज्जाले बुझ्छु। अनि पछिल्लो पटक नेपाल जाँदा कस्तो लाग्यो?',
          focus: ['voll verstehen'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Total schön — aber plötzlich hab ich gemerkt, wie deutsch ich geworden bin!',
          spoken: 'Mega schön — aber ich hab gemerkt, wie deutsch ich inzwischen bin!',
          en: 'So lovely — yet suddenly I noticed how German I’ve become!',
          ne: 'एकदम रमाइलो — तर एक्कासि म आफैँ कति जर्मन भइसकेँ भनेर महसुस भयो!',
          focus: ['wie deutsch ich geworden bin'],
        },
        {
          id: 'd2-5',
          speaker: 'hannah',
          de: 'Echt? Woran hast du das denn gemerkt? Etwa an der Pünktlichkeit?',
          en: 'Really? How did you notice that? Was it the punctuality?',
          ne: 'साँच्चै? कसरी थाहा पायौ नि? समयको पाबन्दी देखेर त होइन?',
          focus: ['Woran hast du das'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Genau! Und im Bus war’s mir fast zu laut. Man gewöhnt sich echt dran.',
          en: 'Exactly! And the bus felt almost too loud. You really do get used to it.',
          ne: 'ठ्याक्कै! अनि बस पनि अलि हल्ला लाग्यो। यहाँको बानी साँच्चै पर्दो रहेछ।',
          focus: ['Man gewöhnt sich'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Settling in & picking the best of both worlds',
        ne: 'नयाँ ठाउँमा घुलमिल हुने र दुवैको राम्रो पाटो रोज्ने',
      },
      setting: {
        en: 'At the campus café counter chatting with mentor Frau Weber — polite "Sie".',
        ne: 'कलेज क्याफेको काउन्टरमा मेन्टर फ्राउ वेबरसँग गफ — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Frau Shrestha, haben Sie sich mittlerweile gut hier in Köln eingewöhnt?',
          en: 'Ms. Shrestha, have you settled in nicely here in Köln by now?',
          ne: 'फ्राउ श्रेष्ठ, अहिलेसम्म कोलोनमा राम्ररी घुलमिल हुनुभयो त?',
          focus: ['eingewöhnt'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, sehr! Am Anfang musste ich mich aber erst mal ordentlich umstellen.',
          en: 'Yes, very much! At first, though, I really had to adjust quite a bit.',
          ne: 'हजुर, धेरै नै! तर सुरुमा चाहिँ बानी बदल्न अलि समय लाग्यो।',
          focus: ['umstellen'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Was fiel Ihnen besonders auf — vielleicht die ruhige Art im Alltag?',
          en: 'What stood out to you most — maybe the quiet manner in everyday life?',
          ne: 'तपाईंलाई सबैभन्दा फरक के लाग्यो — सायद दैनिक जीवनको शान्त स्वभाव?',
          focus: ['fiel Ihnen besonders auf'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ja, manche wirken anfangs kühl, sind aber später unglaublich herzlich und hilfsbereit.',
          en: 'Yes, some seem cool at first, yet later they’re unbelievably warm and helpful.',
          ne: 'हो, सुरुमा कोही अलि चिसो देखिन्छन्, तर चिनजानपछि साह्रै न्यानो र सहयोगी हुँदा रहेछन्।',
          focus: ['wirken anfangs kühl'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Schön gesagt! Vermissen Sie trotzdem oft die spontane Gastfreundschaft aus Nepal?',
          en: 'Nicely put! Do you still often miss the spontaneous hospitality from Nepal?',
          ne: 'राम्रो भन्नुभयो! तैपनि नेपालको सहज पाहुना सत्कार धेरै याद आउँछ होला है?',
          focus: ['Gastfreundschaft'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Klar, beides hat etwas für sich. Ich nehme mir das Beste aus beiden mit.',
          en: 'Of course, both have their charm. I take the best from both with me.',
          ne: 'पक्कै पनि, दुवैका आ-आफ्नै राम्रा पक्ष छन्। म दुवैको राम्रो कुरा अँगाल्दै छु।',
          focus: ['beides hat etwas für sich'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-36-p-1',
      de: 'Mein größter Kulturschock am Anfang? Dass am Sonntag wirklich alles zuhat!',
      spoken: 'Größter Kulturschock? Sonntags hat einfach alles zu!',
      register: 'informal',
      en: 'My biggest culture shock at first? That literally everything is closed on Sundays!',
      ne: 'सुरुमा सबैभन्दा ठूलो अचम्म? आइतबार साँच्चिकै सबै पसल बन्द हुँदो रहेछ!',
      note: {
        en: 'Instant icebreaker in Germany — locals smile because they know how wild Ladenschluss feels to newcomers.',
        ne: 'जर्मनीमा गफ सुरु गर्न यो गजबको कुरा हो — आइतबार पसल बन्द हुने चलनमा जर्मनहरू आफैँ हाँस्छन्।',
      },
    },
    {
      id: 'sf-36-p-2',
      de: 'In Nepal schaut man einfach spontan vorbei — hier braucht man drei Wochen vorher ’nen Termin.',
      register: 'informal',
      en: 'In Nepal you just drop by spontaneously — here you need an appointment three weeks ahead.',
      ne: 'नेपालमा यत्तिकै अचानक भेट्न गइन्छ — यहाँ त तीन हप्ताअघि नै समय मिलाउनुपर्छ।',
      note: {
        en: 'Playful exaggeration about German calendars keeps the tone warm and funny rather than annoyed.',
        ne: 'हल्का रमाइलो पाराले भन्दा कुरा गुनासोजस्तो नलागी मिठो ठट्टाजस्तो सुनिन्छ।',
      },
    },
    {
      id: 'sf-36-p-3',
      de: 'Am Anfang war ich total überrascht, wie leise es hier in den Zügen ist.',
      register: 'neutral',
      en: 'At first I was totally surprised how quiet it is on trains here.',
      ne: 'सुरुमा यहाँको रेलभित्र कति शान्त हुन्छ देखेर म छक्क परेकी थिएँ।',
      note: {
        en: '"Am Anfang war ich total überrascht, dass/wie …" is a warm, curiosity-first opener.',
        ne: '"Am Anfang war ich total überrascht …" बाट कुरा थाल्दा आलोचना होइन, चाखलाग्दो अनुभव सुनिन्छ।',
      },
    },
    {
      id: 'sf-36-p-4',
      de: 'Ich find’s gar nicht schlecht, man muss sich nur kurz umstellen.',
      register: 'informal',
      en: 'I don’t mind it at all, you just need to adjust briefly.',
      ne: 'मलाई यो नराम्रो लाग्दैन, अलि बानी मात्र बदल्नुपर्ने रहेछ।',
      note: {
        en: 'Shows open-mindedness and keeps cultural comparisons friendly.',
        ne: 'यसले तपाईंको खुला सोच देखाउँछ र कुराकानी रमाइलो बनाइराख्छ।',
      },
    },
    {
      id: 'sf-36-p-5',
      de: 'Was ich an Kathmandu am meisten vermisse, ist diese spontane Wärme im Alltag.',
      register: 'neutral',
      en: 'What I miss most about Kathmandu is that spontaneous warmth in daily life.',
      ne: 'काठमाडौंको मलाई सबैभन्दा बढी याद आउने कुरा भनेको त्यहाँको दैनिक न्यानोपन हो।',
      note: {
        en: 'Paint a specific sensory picture (tea, festivals, warmth) instead of just saying "alles".',
        ne: '"सबै कुरा" भन्नुभन्दा चिया, चाडपर्व वा न्यानोपनजस्ता खास कुरा भन्दा कुरा जीवन्त बन्छ।',
      },
    },
    {
      id: 'sf-36-p-6',
      de: 'Manchmal packt mich das Heimweh — besonders an grauen Novembertagen.',
      register: 'informal',
      en: 'Sometimes homesickness hits me — especially on grey November days.',
      ne: 'कहिलेकाहीँ घरको यादले बेस्सरी सताउँछ — खासगरी नोभेम्बरको धुम्म दिनमा।',
      note: {
        en: '"Mich packt das Heimweh" sounds far more natural than stiff "Ich leide unter Heimweh".',
        ne: '"Mich packt das Heimweh" किताबी वाक्यभन्दा धेरै स्वाभाविक र मन छुने सुनिन्छ।',
      },
    },
    {
      id: 'sf-36-p-7',
      de: 'Und wenn ich dann in Nepal bin, merk ich plötzlich, wie deutsch ich geworden bin!',
      register: 'informal',
      en: 'And when I’m back in Nepal, I suddenly notice how German I’ve become!',
      ne: 'अनि जब म नेपाल पुग्छु, एक्कासि म कति जर्मन भइसकेछु भनेर थाहा पाउँछु!',
      note: {
        en: 'Self-aware humor about reverse culture shock always sparks great conversation.',
        ne: 'नेपाल फर्किँदा हुने उल्टो अनुभव हाँसेर सुनाउँदा जोसँग पनि गफ मज्जाले जम्छ।',
      },
    },
    {
      id: 'sf-36-p-8',
      de: 'Man gewöhnt sich irgendwie schneller dran, als man denkt.',
      register: 'neutral',
      en: 'You somehow get used to it faster than you expect.',
      ne: 'मान्छे सोचेभन्दा छिट्टै बानी पर्दो रहेछ।',
      note: {
        en: '"dran" = shortened spoken form of "daran" — essential everyday Alltagsdeutsch.',
        ne: 'बोलचालमा "daran" को सट्टा प्रायः छोटकरीमा "dran" बोलिन्छ।',
      },
    },
    {
      id: 'sf-36-p-9',
      de: 'Manchmal fühlt man sich weder richtig hier noch richtig dort.',
      register: 'neutral',
      en: 'Sometimes you feel neither fully here nor fully there.',
      ne: 'कहिलेकाहीँ न पूरै यताको न पूरै उताको जस्तो लाग्छ।',
      note: {
        en: 'Honest, poetic everyday phrase for the classic "in-between" feeling of living abroad.',
        ne: 'विदेशमा बस्ने धेरैले महसुस गर्ने बीचको भावना बताउन यो वाक्य एकदम सटिक छ।',
      },
    },
    {
      id: 'sf-36-p-10',
      de: 'Beides hat echt was für sich — ich pick mir einfach das Beste aus beiden raus.',
      register: 'informal',
      en: 'Both really have something going for them — I just pick the best from both.',
      ne: 'दुवैको आ-आफ्नै रमाइलो छ — म त दुवैको राम्रो कुरा टिपेर अँगाल्छु।',
      note: {
        en: '"etwas für sich haben" = to have its own upside / appeal.',
        ne: '"was für sich haben" भनेको "आफ्नै खास राम्रो पक्ष हुनु" हो।',
      },
    },
    {
      id: 'sf-36-p-11',
      de: 'Anfangs wirken viele ein bisschen kühl — aber wenn man sich kennt, sind sie mega verlässlich!',
      register: 'informal',
      en: 'At first many seem a bit cool — yet once you know each other, they’re super reliable!',
      ne: 'सुरुमा धेरैजसो अलि चिसो देखिन्छन् — तर चिनजान भएपछि एकदम भरपर्दा हुँदा रहेछन्!',
      note: {
        en: 'Pairing a gentle observation with genuine praise avoids making German listeners defensive.',
        ne: 'हल्का अनुभवसँगै साँचो राम्रो कुरा जोड्दा जर्मन साथीहरूले सहजै स्वीकार्छन्।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Kathmandu spontaneity vs. German coconut culture',
        ne: 'काठमाडौंको सहज भेटघाट र जर्मनीको "नरिवल संस्कृति"',
      },
      body: {
        en: 'In Kathmandu, dropping by a friend’s house unannounced for chiya is love; smiling warmly at strangers comes naturally. Germany is often called a "coconut culture": a slightly firmer outer shell at first (quiet trains, planned coffee dates, fewer random smiles), but once you’re inside, friendships are deep, honest, and fiercely reliable.\n\nKnowing this keeps you from taking quiet German faces personally — and lets you laugh warmly about both styles!',
        ne: 'काठमाडौंमा साथीको घरमा खबर नगरी चिया खान पस्नु माया हो र नचिनेको मान्छेसँग हाँस्नु सामान्य हो। जर्मनीलाई प्रायः "नरिवल संस्कृति" भनिन्छ: बाहिरबाट सुरुमा अलि कडा वा शान्त देखिन्छ (शान्त रेल, पहिले नै तय गरेको भेट), तर एकचोटि नजिक भएपछि मित्रता एकदम गहिरो, साँचो र भरपर्दो हुन्छ।\n\nयो कुरा बुझेपछि यहाँको शान्त व्यवहारलाई व्यक्तिगत रूपमा लिनुपर्दैन — बरु दुवै चलन रमाइलो लाग्न थाल्छ!',
      },
      examples: [
        {
          de: 'In Nepal schaut man einfach spontan vorbei — hier braucht man ’nen Termin.',
          en: 'In Nepal you just drop by spontaneously — here you need a date on the calendar.',
          ne: 'नेपालमा यत्तिकै अचानक भेट्न गइन्छ — यहाँ चाहिँ समय तय गर्नुपर्छ।',
        },
        {
          de: 'Wenn man sich erst mal kennt, sind alle hier mega verlässlich.',
          en: 'Once you actually get to know each other, everyone here is super reliable.',
          ne: 'एकचोटि चिनजान भएपछि यहाँका मान्छे एकदम भरपर्दा हुँदा रहेछन्।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'How to share cultural contrasts without sounding like you’re complaining',
        ne: 'गुनासो नगरी सांस्कृतिक फरक सुनाउने मिठो तरिका',
      },
      body: {
        en: 'Germans genuinely enjoy hearing what surprised you about Germany — as long as it sounds curious rather than harsh. Use soft framing ("Am Anfang war ich überrascht …", "Ich find’s gar nicht schlecht …") and balance one quirk with something you genuinely appreciate ("… dafür sind hier alle super verlässlich!").\n\nThat tiny word "dafür" ("in return / on the flip side") works social magic.',
        ne: 'तपाईंलाई जर्मनीमा के अनौठो लाग्यो भनेर सुन्न जर्मनहरूलाई साँच्चै रमाइलो लाग्छ — तर स्वर जिज्ञासु हुनुपर्छ, कडा होइन। "Am Anfang war ich überrascht …" जस्तो नरम सुरुवात गर्नुहोस् र एउटा अनौठो बानीसँगै तपाईंलाई मन परेको कुरा पनि जोड्नुहोस् ("… dafür sind alle verlässlich!")।\n\nयो सानो शब्द "dafür" ("त्यसको सट्टामा / अर्को राम्रो पाटो") ले कुराकानी एकदम न्यानो बनाउँछ।',
      },
      examples: [
        {
          de: 'Sonntags hat alles zu — dafür ist es herrlich ruhig in der Stadt!',
          en: 'Everything is closed on Sundays — in return, the city is wonderfully peaceful!',
          ne: 'आइतबार सबै पसल बन्द हुन्छन् — तर त्यसको बदलामा सहर कस्तो शान्त हुन्छ!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Reverse culture shock: feeling "German" back in Kathmandu',
        ne: 'उल्टो कल्चर सक: नेपाल फर्किँदा आफैँ "जर्मन" लाग्नु!',
      },
      body: {
        en: 'Almost everyone who lives in Germany for a year or two gets hit by reverse culture shock on a trip home: suddenly you look for recycling bins, arrive ten minutes early, or notice how loud traffic feels. Sharing this with German friends ("Ich hab in Nepal gemerkt, wie deutsch ich geworden bin!") is charming, funny, and builds instant closeness.',
        ne: 'जर्मनीमा एक-दुई वर्ष बसेपछि घर फर्किँदा लगभग सबैलाई उल्टो कल्चर सक लाग्छ: अचानक फोहोर छुट्याउने डस्टबिन खोज्ने, १० मिनेटअघि नै पुग्ने वा ट्राफिक अलि हल्ला लाग्ने हुन्छ। जर्मन साथीहरूलाई यो कुरा हाँसेर सुनाउँदा तुरुन्तै आत्मीयता बढ्छ।',
      },
      examples: [
        {
          de: 'Ich hab bei meinem Besuch in Nepal gemerkt, wie deutsch ich geworden bin!',
          en: 'On my visit to Nepal I noticed how German I have become!',
          ne: 'नेपाल जाँदा त म आफैँ कति जर्मन भइसकेछु भन्ने थाहा पाएँ!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Die deutsche Kultur ist sehr distanziert.',
      spoken: 'Am Anfang wirken viele hier ’n bisschen kühl — aber wenn man sich kennt, sind sie mega verlässlich!',
      note: {
        en: 'Warm, nuanced framing builds instant connection instead of making Germans defensive.',
        ne: 'न्यानो र सन्तुलित तरिकाले कुरा राख्दा जर्मनहरू रिसाउँदैनन्, बरु कुराकानी अझै खुल्छ।',
      },
    },
    {
      textbook: 'Ich leide gelegentlich unter Heimweh.',
      spoken: 'Manchmal packt mich das Heimweh — besonders an grauen Novembertagen.',
      note: {
        en: 'Human, relatable, and opens genuine conversation.',
        ne: 'स्वाभाविक र मन छुने तरिका — यसले साँचो गफगाफको बाटो खोल्छ।',
      },
    },
    {
      textbook: 'Beide Länder weisen Vor- und Nachteile auf.',
      spoken: 'Beides hat echt was für sich — ich pick mir einfach das Beste aus beiden raus.',
      note: {
        en: 'Confident bicultural warmth instead of sounding like an essay.',
        ne: 'निबन्धजस्तो नसुनी आत्मविश्वास र न्यानोपन झल्किने बोलचालको शैली।',
      },
    },
    {
      textbook: 'Es war ungewöhnlich, dass Geschäfte sonntags geschlossen sind.',
      spoken: 'Mein größter Kulturschock? Dass sonntags einfach wirklich alles zuhat!',
      note: {
        en: 'Every newcomer has a Sunday-grocery story — telling it with a grin wins instant laughs.',
        ne: 'आइतबार पसल बन्द भेटिएको किस्सा सबैसँग हुन्छ — हाँसेर सुनाउँदा जो पनि रमाउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-36-v-1',
      de: 'Kulturschock',
      article: 'der',
      plural: 'die Kulturschocks',
      pos: 'noun',
      en: 'culture shock',
      ne: 'नयाँ संस्कृति देख्दाको अचम्म (कल्चर सक)',
      example: {
        de: 'Mein erster kleiner Kulturschock waren die geschlossenen Läden am Sonntag.',
        en: 'My first small culture shock was the closed shops on Sunday.',
        ne: 'आइतबार पसल बन्द हुने कुरा मेरो पहिलो सानो कल्चर सक थियो।',
      },
    },
    {
      id: 'sf-36-v-2',
      de: 'Heimweh',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'homesickness',
      ne: 'घरको याद / न्यास्रो',
      example: {
        de: 'An grauen Herbstabenden bekomme ich manchmal kurz Heimweh.',
        en: 'On grey autumn evenings I sometimes get a brief wave of homesickness.',
        ne: 'धुम्म साँझतिर कहिलेकाहीँ मलाई घरको न्यास्रो लाग्छ।',
      },
    },
    {
      id: 'sf-36-v-3',
      de: 'Gewohnheit',
      article: 'die',
      plural: 'die Gewohnheiten',
      pos: 'noun',
      en: 'habit / custom',
      ne: 'बानी / चलन',
      example: {
        de: 'Samstags früh einzukaufen ist inzwischen eine feste Gewohnheit für mich.',
        en: 'Shopping early on Saturdays has become a firm habit for me by now.',
        ne: 'शनिबार बिहानै किनमेल गर्नु अहिले मेरो पक्का बानी भइसक्यो।',
      },
    },
    {
      id: 'sf-36-v-4',
      de: 'Spontaneität',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'spontaneity',
      ne: 'तत्काल निर्णय गर्ने सहजता / अचानकपन',
      example: {
        de: 'In Kathmandu liebe ich die Spontaneität bei Treffen mit Freunden.',
        en: 'In Kathmandu I love the spontaneity when meeting up with friends.',
        ne: 'काठमाडौंमा साथीहरूसँग यत्तिकै अचानक भेट्ने बानी मलाई साह्रै मन पर्छ।',
      },
    },
    {
      id: 'sf-36-v-5',
      de: 'Pünktlichkeit',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'punctuality',
      ne: 'समयको पाबन्दी',
      example: {
        de: 'Pünktlichkeit wird in Deutschland im Alltag sehr geschätzt.',
        en: 'Punctuality is very much valued in everyday life in Germany.',
        ne: 'जर्मनीमा दैनिक जीवनमा समयको पाबन्दीलाई निकै महत्त्व दिइन्छ।',
      },
    },
    {
      id: 'sf-36-v-6',
      de: 'Gastfreundschaft',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'hospitality',
      ne: 'पाहुना सत्कार / अतिथि स्वागत',
      example: {
        de: 'Die herzliche Gastfreundschaft in Nepal begeistert meine deutschen Freunde.',
        en: 'The warm hospitality in Nepal delights my German friends.',
        ne: 'नेपालको न्यानो पाहुना सत्कारले मेरा जर्मन साथीहरूलाई दङ्ग पार्छ।',
      },
    },
    {
      id: 'sf-36-v-7',
      de: 'Rückkehr',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'return / homecoming',
      ne: 'फिर्ती / घर फर्कने बेला',
      example: {
        de: 'Bei meiner Rückkehr nach Kathmandu wirkte plötzlich alles viel lauter.',
        en: 'On my return to Kathmandu everything suddenly seemed much louder.',
        ne: 'काठमाडौं फर्किँदा एक्कासि सबै कुरा अलि बढी हल्लाजस्तो लाग्यो।',
      },
    },
    {
      id: 'sf-36-v-8',
      de: 'gewohnt',
      pos: 'adj',
      en: 'used to / accustomed to',
      ne: 'बानी परेको',
      example: {
        de: 'Ich bin das frühe Abendessen in Deutschland inzwischen richtig gewohnt.',
        en: 'I am really used to the early dinner in Germany by now.',
        ne: 'मलाई जर्मनीमा बेलुका छिट्टै खाना खाने बानी अहिले राम्ररी परिसक्यो।',
      },
    },
    {
      id: 'sf-36-v-9',
      de: 'verlässlich',
      pos: 'adj',
      en: 'reliable / dependable',
      ne: 'भरपर्दो / वचनको पक्का',
      example: {
        de: 'Meine Freunde hier sind super verlässlich, wenn sie etwas zusagen.',
        en: 'My friends here are super reliable when they promise something.',
        ne: 'यहाँका साथीहरू कुनै कुरा गर्छु भनेपछि एकदम भरपर्दा हुन्छन्।',
      },
    },
    {
      id: 'sf-36-v-10',
      de: 'sich umstellen',
      pos: 'verb',
      en: 'to adjust / adapt to something new',
      ne: 'नयाँ बानीमा ढाल्नु / आफूलाई बदल्नु',
      example: {
        de: 'Auf die dunklen Wintertage musste ich mich erst mal umstellen.',
        en: 'I first had to adjust to the dark winter days.',
        ne: 'जाडोका अँध्यारा दिनमा बानी पार्न सुरुमा मैले आफूलाई ढाल्नुपर्‍यो।',
      },
    },
    {
      id: 'sf-36-v-11',
      de: 'sich eingewöhnen',
      pos: 'verb',
      en: 'to settle in / get comfortable in a new place',
      ne: 'नयाँ ठाउँमा घुलमिल हुनु / बानी पर्नु',
      example: {
        de: 'Nach ein paar Monaten habe ich mich in Köln richtig gut eingewöhnt.',
        en: 'After a few months I settled into Köln really well.',
        ne: 'केही महिनापछि म कोलोनमा राम्ररी घुलमिल भइसकेँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks about your biggest culture shock in Germany. Mention closed Sundays with a grin.',
        ne: 'तोबियासले जर्मनीको सबैभन्दा ठूलो कल्चर सक सोध्छन्। आइतबार सबै पसल बन्द हुने कुरा रमाइलोसँग भन्नुहोस्।',
      },
      cue: { de: 'Sag mal, was war eigentlich dein größter Kulturschock hier?', speaker: 'tobias' },
      model: { de: 'Ganz klar: dass am Sonntag wirklich jeder Supermarkt zuhat!', speaker: 'lakshmi' },
      explain: {
        en: '"Ganz klar: dass …" sounds punchy, warm, and super natural in German.',
        ne: '"Ganz klar: dass …" बोलचालमा सीधा र रमाइलो जवाफ दिन गजब काम लाग्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks what you miss most about Kathmandu. Answer warmly with a specific everyday detail.',
        ne: 'हान्नाले काठमाडौंको सबैभन्दा बढी के याद आउँछ भनेर सोध्छिन्। खास दैनिक कुरासहित न्यानो जवाफ दिनुहोस्।',
      },
      cue: { de: 'Was vermisst du an Kathmandu eigentlich am meisten?', speaker: 'hannah' },
      model: { de: 'Was ich am meisten vermisse, ist diese spontane Wärme im Alltag.', speaker: 'lakshmi' },
      explain: {
        en: 'Starting with "Was ich am meisten vermisse, ist …" gives your answer smooth flow and emphasis.',
        ne: '"Was ich am meisten vermisse, ist …" ले वाक्यलाई सहज लय र जोड दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas jokes that Germans seem a bit stiff at first. Balance your answer warmly.',
        ne: 'जोनासले सुरुमा जर्मनहरू अलि कडा देखिन्छन् कि भनेर ठट्टा गर्छन्। न्यानो र सन्तुलित जवाफ दिनुहोस्।',
      },
      cue: { de: 'Wirken wir Deutschen am Anfang echt ein bisschen kühl auf dich?', speaker: 'jonas' },
      model: { de: 'Am Anfang ’n bisschen — aber wenn man sich kennt, seid ihr mega verlässlich!', speaker: 'lakshmi' },
      explain: {
        en: 'Honesty paired with genuine appreciation creates instant warmth.',
        ne: 'इमानदार कुरा सँगै साँचो राम्रो पक्ष जोड्दा सुन्नेलाई एकदम राम्रो लाग्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks how it felt visiting Nepal after living in Germany. Laugh about reverse culture shock.',
        ne: 'लेनाले जर्मनी बसेर नेपाल फर्किँदा कस्तो लाग्यो सोध्छिन्। उल्टो कल्चर सकबारे हाँस्दै भन्नुहोस्।',
      },
      cue: { de: 'Und wie war’s, nach einem Jahr wieder in Nepal zu Besuch zu sein?', speaker: 'lena' },
      model: { de: 'Total schön — aber ich hab gemerkt, wie deutsch ich geworden bin!', speaker: 'lakshmi' },
      explain: {
        en: 'Playful self-irony ("wie deutsch ich geworden bin") makes friends smile immediately.',
        ne: 'आफैँमाथि हल्का रमाइलो गर्दा कुराकानी अझै जीवन्त र मिठो बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber asks whether you prefer life in Germany or Nepal. Respond with confident bicultural warmth.',
        ne: 'फ्राउ वेबरले नेपाल कि जर्मनी कुन बढी मन पर्छ भनेर सोध्छिन्। दुवैको राम्रो पक्ष जोडेर जवाफ दिनुहोस्।',
      },
      cue: { de: 'Fühlen Sie sich inzwischen eher in Deutschland oder in Nepal zu Hause?', speaker: 'weber' },
      model: { de: 'Beides hat etwas für sich — ich nehme mir das Beste aus beiden mit.', speaker: 'lakshmi' },
      explain: {
        en: '"Beides hat was für sich" politely avoids an either/or trap while sounding poised and warm.',
        ne: '"Beides hat was für sich" ले एउटा मात्र रोज्नुपर्ने अप्ठ्यारो टारेर सन्तुलित जवाफ दिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Say two sentences aloud today comparing one everyday thing in Germany with Nepal — first the surprise, then "dafür …" with one thing you genuinely like about it.',
    ne: 'आजै मुखले २ वाक्य जर्मन अभ्यास गर्नुहोस्: जर्मनी र नेपालको एउटा दैनिक फरक सुनाउनुहोस्, अनि "dafür …" जोडेर त्यसको एउटा राम्रो पाटो भन्नुहोस्।',
  },
};
