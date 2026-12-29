// Part V · Chapter 50 — DACH (DE · AT · CH) & deine eigene deutsche Stimme
export default {
  id: 'sf-50',
  level: 'V',
  unit: 'echtes-deutsch',
  status: 'ready',
  scene: 'celebration-gift',
  title: {
    de: 'DACH (DE · AT · CH) & deine eigene deutsche Stimme',
    en: 'DACH Flavor, Mid-Sentence Recovery & Owning Your Voice',
    ne: 'जर्मनी, अस्ट्रिया, स्विट्जरल्यान्ड (DACH) र आफ्नै जर्मन आवाज',
  },

  canDo: [
    {
      en: 'Recognize everyday regional words across Germany, Austria, and Switzerland (Moin, Servus, Grüezi, Semmel, Sackerl, Velo).',
      ne: 'जर्मनी, अस्ट्रिया र स्विट्जरल्यान्डका दैनिक क्षेत्रीय शब्द (Moin, Servus, Grüezi, Semmel, Sackerl, Velo) सजिलै चिन्न सक्छु।',
    },
    {
      en: 'Recover calmly mid-sentence whenever a German word slips your mind and describe around it smoothly.',
      ne: 'बोल्दाबोल्दै शब्द बिर्सिए पनि नआत्ती सहजै वरपरको वर्णन गरेर कुरा अगाडि बढाउन सक्छु।',
    },
    {
      en: 'Retire "Sorry für mein schlechtes Deutsch" forever and speak proudly in your own authentic German voice.',
      ne: '"Sorry für mein schlechtes Deutsch" भन्न सधैंका लागि छोडेर आफ्नै जर्मन आवाजमा गर्वसाथ बोल्न सक्छु।',
    },
  ],

  situation: {
    en: 'At a celebratory reunion in Köln with Lena from Hamburg, Tobias from Munich, Frau Weber, and Hannah, Lakshmi trades favorite DACH words from Vienna and Zurich, recovers smoothly when a noun slips her mind mid-toast, and celebrates owning her authentic German voice.',
    ne: 'कोलोनको खुसीयाली भेटघाटमा ह्याम्बर्गकी लेना, म्युनिखका तोबियास, फ्राउ वेबर र हान्नासँग लक्ष्मीले भियना र ज्युरिखका रमाइला DACH शब्द साट्छिन्। बीचैमा एउटा शब्द बिर्सँदा पनि सहजै सम्हाल्छिन् र आफ्नै जर्मन आवाजमा गर्व गर्दै उत्सव मनाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'North, South, Austria & Switzerland at one table',
        ne: 'जर्मनी, अस्ट्रिया र स्विट्जरल्यान्डका फरक शब्दहरू',
      },
      setting: {
        en: 'Sunday brunch reunion in Köln with Lena (Hamburg) and Tobias (Munich) — lively "du".',
        ne: 'आइतबारको रमाइलो ब्रन्चमा लेना (ह्याम्बर्ग) र तोबियास (म्युनिख) सँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Moin zusammen! Ich hab frische Brötchen geholt — oder sagt ihr Semmeln?',
          en: 'Hey everyone! I grabbed fresh bread rolls — or do you guys call them Semmeln?',
          ne: 'हाई सबैलाई! मैले ताजा पाउरोटी ल्याएकी छु — कि तिमीहरू Semmeln भन्छौ?',
          focus: ['Moin', 'Brötchen', 'Semmeln'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Haha, letzte Woche in Wien hieß es „zwei Semmeln ins Sackerl, bitte“!',
          en: 'Haha, last week in Vienna it was "two Semmeln in the bag, please"!',
          ne: 'हाहा, गएको हप्ता भियनामा त "दुईवटा Semmeln Sackerl (झोला) मा हालिदिनुहोस्" भनियो!',
          focus: ['Semmeln', 'Sackerl'],
        },
        {
          id: 'd1-3',
          speaker: 'tobias',
          de: 'Servus! Genau mein Ding — in München sagt man ja auch einfach „passt scho“!',
          en: 'Hey there! Right up my alley — in Munich people just say "passt scho" too!',
          ne: 'नमस्ते! ठ्याक्कै मेरो मनको कुरा — म्युनिखमा पनि मान्छेले सजिलै "passt scho" भन्छन्!',
          focus: ['Servus', 'passt scho'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Und in Zürich sagen alle „Grüezi!“, essen Gipfeli und fahren mit dem Velo.',
          en: 'And in Zurich everyone says "Grüezi!", eats croissants, and rides a Velo.',
          ne: 'अनि ज्युरिखमा सबैले "Grüezi!" भन्छन्, Gipfeli खान्छन् अनि साइकललाई Velo भन्छन्।',
          focus: ['Grüezi', 'Gipfeli', 'Velo'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Und beim Abschied: Tschüss in Hamburg, Baba in Wien, Ade in der Schweiz!',
          en: 'And for goodbyes: Tschüss in Hamburg, Baba in Vienna, and Ade in Switzerland!',
          ne: 'अनि छुट्टिँदा: ह्याम्बर्गमा Tschüss, भियनामा Baba, र स्विट्जरल्यान्डमा Ade!',
          focus: ['Baba', 'Ade'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'So bunt ist die ganze Region! Man muss keinen Dialekt sprechen — verstehen reicht!',
          en: 'The whole region is so colorful! You don\'t need to speak dialect — understanding is plenty!',
          ne: 'यो पूरै क्षेत्र कति रमाइलो छ! स्थानीय बोली आफैँ बोल्नैपर्दैन — बुझे पुग्छ!',
          focus: ['Region', 'Dialekt'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Blanking on a word & recovering smoothly with Frau Weber',
        ne: 'शब्द बिर्सँदा सहजै सम्हाल्ने (फ्राउ वेबरसँग)',
      },
      setting: {
        en: 'Course farewell toast with mentor Frau Weber — warm, poised formal "Sie".',
        ne: 'कोर्स समापनमा मेन्टर फ्राउ वेबरसँग — न्यानो र आत्मविश्वासी औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'celebration-gift',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Frau Shrestha, wir stoßen heute auf Ihren Abschluss an! Wie fühlen Sie sich?',
          en: 'Ms. Shrestha, we\'re toasting your graduation today! How are you feeling?',
          ne: 'फ्राउ श्रेष्ठ, आज हामी तपाईंको सफलतामा खुसी मनाउँदै छौँ! तपाईंलाई कस्तो लागिरहेको छ?',
          focus: ['stoßen', 'an'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Total dankbar! Vor allem für dieses — ah, mir liegt\'s auf der Zunge!',
          en: 'So grateful! Especially for that — ah, it\'s right on the tip of my tongue!',
          ne: 'एकदमै आभारी छु! विशेषगरी त्यो — ए, शब्द त ठ्याक्कै जिब्रोमै छ!',
          focus: ['mir liegt\'s auf der Zunge'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Lassen Sie sich Zeit! Umschreiben Sie es einfach ganz entspannt.',
          en: 'Take your time! Just describe around it completely relaxed.',
          ne: 'आरामले समय लिनुहोस्! अर्कै शब्दमा सहजै बुझाइदिनुहोस् न।',
          focus: ['Umschreiben'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Wie sagt man noch mal? Dieses Gefühl, wenn man in einer neuen Sprache ankommt.',
          en: 'How do you say it again? That feeling when you finally arrive inside a new language.',
          ne: 'के भन्छन् नि फेरि? नयाँ भाषामा आफ्नै घरजस्तो लाग्ने त्यो अनुभूति।',
          focus: ['Wie sagt man noch mal?'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Sprachgefühl oder einfach Heimatgefühl! Sie bleiben sogar bei kleinen Pausen völlig souverän.',
          en: 'A feel for the language, or simply a sense of home! You stay totally poised even during tiny pauses.',
          ne: 'भाषाको सहज अनुभूति वा आफ्नैपन! सानो रोकावटमा पनि तपाईं कत्ति नआत्ती बोल्नुहुन्छ।',
          focus: ['souverän'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Genau das! Ups, kurz den Faden verloren — ach ja: Danke für Ihre Geduld!',
          spoken: 'Genau das! Faden verloren — ach ja, danke für Ihre Geduld!',
          en: 'That\'s the one! Oops, lost my thread for a second — oh right: thank you for your patience!',
          ne: 'ठ्याक्कै त्यही! ओहो, एकछिन कुराको सिलसिला छुट्यो — ए हो: तपाईंको धैर्यको लागि धेरै धन्यवाद!',
          focus: ['Faden verloren', 'Geduld'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Retiring self-apologies & owning your German voice',
        ne: 'सरी भन्न छोड्ने र आफ्नै जर्मन आवाजमा गर्व गर्ने',
      },
      setting: {
        en: 'Celebration hug and toast with close friend Hannah after the ceremony — heartfelt "du".',
        ne: 'कार्यक्रमपछि मिल्ने साथी हान्नासँग अँगालो र उत्सव — मनैदेखिको "du"।',
      },
      register: 'informal',
      scene: 'reunion-hug',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Lakshmi, weißt du noch, wie du früher „Sorry für mein Deutsch“ gesagt hast?',
          en: 'Lakshmi, remember how you used to say "Sorry for my German" all the time?',
          ne: 'लक्ष्मी, पहिले तिमी जहिल्यै "Sorry für mein Deutsch" भन्थ्यौ नि, याद छ?',
          focus: ['Sorry für mein Deutsch'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Oh ja! Damit ist endgültig Schluss — ich entschuldige mich nicht mehr dafür.',
          en: 'Oh yeah! I\'m done with that for good — I don\'t apologize for it anymore.',
          ne: 'अँ त नि! अब त्यो बानी सधैंका लागि सकियो — म अब आफ्नो जर्मनको लागि माफी माग्दिनँ।',
          focus: ['entschuldige mich nicht mehr'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Richtig so! Dein Akzent gehört zu dir, und du klingst total authentisch.',
          en: 'As you should! Your accent is part of you, and you sound completely authentic.',
          ne: 'एकदम सही! तिम्रो उच्चारण तिम्रै पहिचान हो, र तिमी बोल्दा पूरै स्वाभाविक सुनिन्छ।',
          focus: ['authentisch'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ich drücke mich klar aus, höre echt zu und lerne jeden Tag dazu.',
          spoken: 'Ich drück mich klar aus, hör echt zu und lern jeden Tag dazu.',
          en: 'I express myself clearly, really listen, and keep learning every single day.',
          ne: 'म आफ्नो कुरा स्पष्ट राख्छु, ध्यानले सुन्छु र हरेक दिन अझै सिक्दै जान्छु।',
          focus: ['drücke mich klar aus'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Komm, lass uns anstoßen — auf Köln, auf Kathmandu und deine deutsche Stimme!',
          en: 'Come on, let\'s toast — to Köln, to Kathmandu, and to your German voice!',
          ne: 'ल, चियर्स गरौँ — कोलोनको नाममा, काठमाडौंको नाममा अनि तिम्रो जर्मन आवाजको नाममा!',
          focus: ['anstoßen', 'Stimme'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Prost, Hannah! Auf uns alle — und auf tausend neue Gespräche!',
          en: 'Cheers, Hannah! To all of us — and to a thousand new conversations!',
          ne: 'चियर्स, हान्ना! हामी सबैको नाममा — अनि हजारौँ नयाँ कुराकानीको नाममा!',
          focus: ['Prost'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-50-p-1',
      de: 'Moin aus Hamburg, Servus aus München, Grüezi aus Zürich — alles echtes Deutsch!',
      register: 'informal',
      en: 'Moin from Hamburg, Servus from Munich, Grüezi from Zurich — all real German!',
      ne: 'ह्याम्बर्गको Moin, म्युनिखको Servus र ज्युरिखको Grüezi — यी सबै वास्तविक जर्मन हुन्!',
      note: {
        en: 'German belongs to three countries and dozens of vibrant regions.',
        ne: 'जर्मन भाषा तीनवटा देश र थुप्रै रमाइला क्षेत्रहरूको साझा भाषा हो।',
      },
    },
    {
      id: 'sf-50-p-2',
      de: 'In Wien heißt die Tüte Sackerl, und in der Schweiz fährt man Velo!',
      register: 'neutral',
      en: 'In Vienna a shopping bag is a Sackerl, and in Switzerland you ride a Velo!',
      ne: 'भियनामा झोलालाई Sackerl भनिन्छ, अनि स्विट्जरल्यान्डमा साइकललाई Velo!',
      note: {
        en: 'Recognizing these DACH classics makes traveling in Austria and Switzerland effortless.',
        ne: 'यी DACH शब्द चिन्दा अस्ट्रिया र स्विट्जरल्यान्ड घुम्दा आफ्नै ठाउँजस्तो लाग्छ।',
      },
    },
    {
      id: 'sf-50-p-3',
      de: 'Zwei Semmeln ins Sackerl, bitte!',
      spoken: 'Ein Gipfeli, merci!',
      register: 'neutral',
      en: 'Two bread rolls in a bag, please! (Austria)',
      ne: 'दुईवटा पाउरोटी झोलामा हालिदिनुहोस्! (अस्ट्रिया)',
      note: {
        en: 'Bakery words change fast: in Bavaria and Austria ask for "Semmeln ins Sackerl", and in Switzerland say "Ein Gipfeli, merci!" for a croissant.',
        ne: 'बभेरिया, अस्ट्रिया वा स्विट्जरल्यान्ड पुग्नेबित्तिकै बेकरीका शब्द बदलिन्छन्: अस्ट्रियामा "Semmeln ins Sackerl", स्विट्जरल्यान्डमा क्रोसाँको लागि "Ein Gipfeli, merci!"।',
      },
    },
    {
      id: 'sf-50-p-4',
      de: 'Baba, bis bald!',
      spoken: 'Ade, mach\'s gut!',
      register: 'informal',
      en: 'Bye, see you soon! (Austria: Baba · Switzerland & Southwest: Ade)',
      ne: 'बाई, छिट्टै भेटौँला! (अस्ट्रिया: Baba · स्विट्जरल्यान्ड र दक्षिण–पश्चिम: Ade)',
      note: {
        en: 'In Germany people say "Tschüss!", in Austria a warm "Baba!", and in Switzerland and the Southwest "Ade!" (often alongside "Merci!").',
        ne: 'जर्मनीमा "Tschüss!", अस्ट्रियामा मिठो "Baba!", अनि स्विट्जरल्यान्ड र दक्षिण–पश्चिममा "Ade!" (र "Merci!") भनिन्छ।',
      },
    },
    {
      id: 'sf-50-p-5',
      de: 'Ah, mir liegt das Wort grad auf der Zunge — ich mein dieses Ding zum Öffnen!',
      spoken: 'Mir liegt\'s grad auf der Zunge!',
      register: 'informal',
      en: 'Ah, the word is right on the tip of my tongue — I mean that thing for opening stuff!',
      ne: 'ए, शब्द ठ्याक्कै जिब्रोमै छ — त्यो खोल्ने चिज भन्न खोजेको!',
      note: {
        en: 'Native speakers say this every day! Keep talking around the missing word ("dieses Ding zum ...") without freezing.',
        ne: 'स्थानीय मान्छे पनि दिनहुँ यही भन्छन्! नअड्किई अर्को तरिकाले वर्णन ("dieses Ding zum ...") गरेर अघि बढ्नुहोस्।',
      },
    },
    {
      id: 'sf-50-p-6',
      de: 'Wie sagt man noch mal dazu?',
      spoken: 'Wie heißt das noch mal?',
      register: 'neutral',
      en: 'What do you call that again?',
      ne: 'त्यसलाई फेरि के भन्छन् नि?',
      note: {
        en: 'Invites the other person to hand you the word smoothly without breaking flow.',
        ne: 'कुराकानीको लय नतोडी अर्को मान्छेबाट सहजै शब्द माग्ने तरिका।',
      },
    },
    {
      id: 'sf-50-p-7',
      de: 'Warte kurz, hab grad den Faden verloren — ach ja, genau!',
      spoken: 'Ups, Faden verloren — ach ja!',
      register: 'informal',
      en: 'Hold on, just lost my train of thought — oh right, got it!',
      ne: 'पख है, एकछिन कुराको सिलसिला छुट्यो — ए हो, याद आयो!',
      note: {
        en: 'Laughing lightly when you lose your thread sounds more fluent than tense perfection.',
        ne: 'कुराको सिलसिला छुट्दा हल्का हाँसेर सम्हाल्नु झन् स्वाभाविक र धाराप्रवाह सुनिन्छ।',
      },
    },
    {
      id: 'sf-50-p-8',
      de: 'Wie nennt man das hier in der Region eigentlich?',
      register: 'neutral',
      en: 'What do you actually call that here in this region?',
      ne: 'यताको ठाउँतिर यसलाई के भन्छन् नि?',
      note: {
        en: 'Instant icebreaker anywhere in Germany, Austria, or Switzerland — people love sharing local words!',
        ne: 'जर्मनी, अस्ट्रिया वा स्विट्जरल्यान्ड जहाँ गए पनि स्थानीय मान्छेसँग घुलमिल हुने गजब तरिका।',
      },
    },
    {
      id: 'sf-50-p-9',
      de: 'Danke für deine Geduld!',
      register: 'informal',
      en: 'Thanks for your patience!',
      ne: 'तिम्रो धैर्यको लागि धन्यवाद!',
      note: {
        en: 'Replaces self-apologizing with warmth and quiet confidence. Formal Sie: "Danke für Ihre Geduld!"',
        ne: 'माफी माग्ने बानीको सट्टा धन्यवाद दिँदा आत्मविश्वास र न्यानोपना दुवै देखिन्छ। औपचारिक Sie मा: "Danke für Ihre Geduld!"',
      },
    },
    {
      id: 'sf-50-p-10',
      de: 'Ich entschuldige mich nicht mehr für mein Deutsch.',
      register: 'neutral',
      en: 'I don\'t apologize for my German anymore.',
      ne: 'म अब मेरो जर्मनको लागि माफी माग्दिनँ।',
      note: {
        en: 'Your milestone mindset: you speak multiple languages — be proud of every sentence.',
        ne: 'तपाईं धेरै भाषा बोल्न सक्नुहुन्छ — हरेक वाक्यमा गर्व गर्नुहोस्।',
      },
    },
    {
      id: 'sf-50-p-11',
      de: 'Ich drücke mich klar aus und lerne jeden Tag dazu.',
      register: 'neutral',
      en: 'I express myself clearly and learn a little more every day.',
      ne: 'म आफ्नो कुरा स्पष्ट राख्छु र हरेक दिन नयाँ कुरा सिक्दै जान्छु।',
      note: {
        en: 'Clarity and connection beat perfection every single time.',
        ne: 'कहिल्यै गल्ती नगर्नुभन्दा स्पष्ट भाव र आत्मीय संवाद सधैं ठूलो हुन्छ।',
      },
    },
    {
      id: 'sf-50-p-12',
      de: 'Lass uns anstoßen — auf deine eigene deutsche Stimme!',
      register: 'informal',
      en: 'Let\'s toast — to your very own German voice!',
      ne: 'चियर्स गरौँ — तिम्रो आफ्नै जर्मन आवाजको नाममा!',
      note: {
        en: 'Look people in the eye when clinking glasses in Germany — that\'s good luck!',
        ne: 'जर्मनीमा गिलास ठोक्काउँदा आँखामा आँखा जुधाएर "Prost!" भन्ने रमाइलो चलन छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'One language, three countries: your DACH cheat sheet',
        ne: 'एउटै भाषा, तीन देश: जर्मनी, अस्ट्रिया र स्विट्जरल्यान्डका शब्द',
      },
      body: {
        en: 'DACH stands for Deutschland (D), Austria (A), and Confoederatio Helvetica / Switzerland (CH). Standard German works everywhere, and recognizing a handful of beloved regional words immediately makes you feel at home across all three countries.',
        ne: 'DACH भन्नाले जर्मनी (D), अस्ट्रिया (A) र स्विट्जरल्यान्ड (CH) बुझिन्छ। मानक जर्मन तीनै देशमा मजाले चल्छ, तर यिनका केही लोकप्रिय स्थानीय शब्द चिन्दा यात्रा र भेटघाट झन् रमाइलो हुन्छ।',
      },
      table: {
        caption: {
          en: 'Everyday DACH classics side by side',
          ne: 'दैनिक शब्दहरू तीन देशमा',
        },
        head: ['Thing', 'Germany (DE)', 'Austria (AT)', 'Switzerland (CH)'],
        rows: [
          ['Hello', 'Hallo / Moin / Servus', 'Servus / Grüß Gott', 'Grüezi / Hoi'],
          ['Roll / pastry', 'Brötchen / Croissant', 'Semmel / Kipferl', 'Brötli / Gipfeli'],
          ['Shopping bag', 'Tüte', 'Sackerl', 'Sack / Tasche'],
          ['Bicycle', 'Fahrrad / Rad', 'Radl / Fahrrad', 'Velo'],
          ['Bye / Thanks', 'Tschüss / Danke', 'Baba / Danke', 'Ade / Merci'],
        ],
      },
    },
    {
      kind: 'say',
      title: {
        en: 'Smooth mid-sentence recovery beats robotic perfection',
        ne: 'बिर्सिएको शब्द सहजै सम्हाल्नु नै साँचो धाराप्रवाह बोल्नु हो',
      },
      body: {
        en: 'Even native speakers blank on words all the time — they just don\'t panic! When a word vanishes mid-sentence, run the calm 3-step loop: smile and name it ("Mir liegt\'s auf der Zunge!"), describe around it ("das Ding, womit man..."), and keep rolling ("Ach ja, genau!").',
        ne: 'जर्मन मातृभाषीहरू पनि बोल्दाबोल्दै शब्द बिर्सन्छन् — तर उनीहरू आत्तिँदैनन्! शब्द हरायो भने ३ सजिला पाइला चाल्नुहोस्: मुस्कुराएर भन्नुहोस् ("Mir liegt\'s auf der Zunge!"), वरपरको अर्थबाट बुझाउनुहोस् ("das Ding, womit man..."), अनि मिल्नेबित्तिकै अघि बढ्नुहोस्।',
      },
      examples: [
        {
          de: 'Mir liegt\'s auf der Zunge — das Teil, womit man Dosen öffnet!',
          en: 'It\'s on the tip of my tongue — the thing you open cans with!',
          ne: 'ठ्याक्कै जिब्रोमै छ — त्यो बट्टा खोल्ने चिज नि!',
        },
        {
          de: 'Ups, Faden verloren — worauf wollte ich hinaus? Ach ja!',
          en: 'Oops, lost my thread — where was I going with this? Oh right!',
          ne: 'ओहो, सिलसिला छुट्यो — म के भन्दै थिएँ? ए हो!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Your accent and your roots are part of your German voice',
        ne: 'तपाईंको उच्चारण र नेपाली जरा तपाईंको जर्मन आवाजकै सुन्दरता हो',
      },
      body: {
        en: 'Just as Nepali carries rich regional music from Kathmandu to Pokhara, Jhapa, and Jumla, German sounds wonderfully varied from Hamburg to Köln to Vienna and Zurich. Nobody expects you to erase where you\'re from. Swap "Sorry für mein schlechtes Deutsch" for "Danke für deine Geduld!" — you have built a real life and voice in German.',
        ne: 'नेपाली भाषा पनि काठमाडौं, पोखरा, झापा र जुम्लातिर आफ्नै मिठो लवजमा बोलिन्छ — त्यस्तै जर्मन पनि ह्याम्बर्गदेखि कोलोन, भियना र ज्युरिखसम्म अनेक रङमा बोलिन्छ। तपाईंले आफ्नो पहिचान मेटाउनुपर्दैन। "Sorry für mein schlechtes Deutsch" को सट्टा "Danke für deine Geduld!" भन्नुहोस् — तपाईंले जर्मनमा आफ्नै बलियो आवाज बनाइसक्नुभयो।',
      },
      examples: [
        {
          de: 'Danke für deine Geduld — wie sagt man das hier genau?',
          en: 'Thanks for your patience — how do you say that here exactly?',
          ne: 'तिम्रो धैर्यको लागि धन्यवाद — यतातिर त्यसलाई ठ्याक्कै के भन्छन् नि?',
        },
        {
          de: 'Mein Deutsch hat Charakter — genau wie ich!',
          en: 'My German has character — just like me!',
          ne: 'मेरो जर्मनको आफ्नै स्वाद छ — ठ्याक्कै मजस्तै!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Entschuldigung für mein schlechtes Deutsch!',
      spoken: 'Danke für deine Geduld! Wie nennt ihr das hier noch mal?',
      note: {
        en: 'Retire self-apologizing forever — native speakers blank on words too and just say "Mir liegt\'s auf der Zunge!".',
        ne: 'आफ्नै जर्मनको लागि माफी माग्ने बानी सधैंलाई छोडिदिनुहोस् — स्थानीय मान्छे पनि शब्द बिर्सँदा सहजै सोध्छन्।',
      },
    },
    {
      textbook: 'Ich habe meinen Gedankengang unterbrochen.',
      spoken: 'Ups, Faden verloren — worauf wollte ich hinaus? Ach ja!',
      note: {
        en: 'Relaxed mid-sentence recovery sounds way more fluent than tense perfection.',
        ne: 'बोल्दाबोल्दै अड्किएपछि हाँस्दै सम्हाल्नु तनावमा बोल्नुभन्दा धेरै स्वाभाविक सुनिन्छ।',
      },
    },
    {
      textbook: 'Guten Tag! Zwei Brötchen und eine Tüte, bitte.',
      spoken: 'Servus! Zwei Semmeln ins Sackerl, bitte!',
      note: {
        en: 'In Germany you ask for Brötchen and a Tüte, in Austria "Servus! Zwei Semmeln ins Sackerl, bitte!", and in Switzerland "Grüezi! Es Gipfeli, merci!" — recognizing DACH classics makes you feel at home across all three countries.',
        ne: 'जर्मनीमा Brötchen र Tüte, अस्ट्रियामा "Servus! Zwei Semmeln ins Sackerl, bitte!", अनि स्विट्जरल्यान्डमा "Grüezi! Es Gipfeli, merci!" भनिन्छ — यी DACH शब्द चिन्दा तीनै देशमा सजिलै घुलमिल भइन्छ।',
      },
    },
    {
      textbook: 'Mir fällt das exakte Substantiv im Moment nicht ein.',
      spoken: 'Ah, mir liegt\'s grad auf der Zunge — wie heißt das noch mal?',
      note: {
        en: 'Warm, natural, and invites the listener right into the conversation.',
        ne: 'सहज र न्यानो सुनिन्छ, अनि सुन्ने मान्छेले पनि रमाइलो मान्दै शब्द भनिदिन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-50-v-1',
      de: 'Dialekt',
      article: 'der',
      plural: 'die Dialekte',
      pos: 'noun',
      en: 'dialect',
      ne: 'स्थानीय बोली / लवज',
      example: {
        de: 'Im Zug nach München hört man sofort mehr bayerischen Dialekt.',
        en: 'On the train to Munich you hear more Bavarian dialect right away.',
        ne: 'म्युनिख जाने रेलमै बभेरियन स्थानीय बोली तुरुन्त सुनिन थाल्छ।',
      },
    },
    {
      id: 'sf-50-v-2',
      de: 'Region',
      article: 'die',
      plural: 'die Regionen',
      pos: 'noun',
      en: 'region',
      ne: 'क्षेत्र / भेग',
      example: {
        de: 'Jede Region im DACH-Raum hat ihre eigenen Lieblingswörter.',
        en: 'Every region across DACH has its own favorite words.',
        ne: 'DACH क्षेत्रको हरेक भेगका आफ्नै रमाइला शब्दहरू छन्।',
      },
    },
    {
      id: 'sf-50-v-3',
      de: 'Semmel',
      article: 'die',
      plural: 'die Semmeln',
      pos: 'noun',
      en: 'bread roll (Bavaria & Austria)',
      ne: 'सानो पाउरोटी (बभेरिया र अस्ट्रिया)',
      example: {
        de: 'In Wien holt man morgens frische Semmeln beim Bäcker.',
        en: 'In Vienna you pick up fresh Semmeln at the bakery in the morning.',
        ne: 'भियनामा बिहान बेकरीबाट ताजा Semmeln किनिन्छ।',
      },
    },
    {
      id: 'sf-50-v-4',
      de: 'Sackerl',
      article: 'das',
      plural: 'die Sackerl',
      pos: 'noun',
      en: 'shopping bag (Austria)',
      ne: 'झोला (अस्ट्रिया)',
      example: {
        de: 'Brauchen Sie noch ein Sackerl für Ihren Einkauf?',
        en: 'Do you still need a bag for your shopping?',
        ne: 'तपाईंको सामान राख्न झोला (Sackerl) चाहिन्छ?',
      },
    },
    {
      id: 'sf-50-v-5',
      de: 'Velo',
      article: 'das',
      plural: 'die Velos',
      pos: 'noun',
      en: 'bicycle (Switzerland)',
      ne: 'साइकल (स्विट्जरल्यान्ड)',
      example: {
        de: 'In Zürich fahren viele das ganze Jahr mit dem Velo zur Arbeit.',
        en: 'In Zurich many people bike to work on their Velo all year round.',
        ne: 'ज्युरिखमा धेरै मान्छे वर्षभरि नै साइकल (Velo) मा काम जान्छन्।',
      },
    },
    {
      id: 'sf-50-v-6',
      de: 'Stimme',
      article: 'die',
      plural: 'die Stimmen',
      pos: 'noun',
      en: 'voice',
      ne: 'आवाज',
      example: {
        de: 'Nach einem Jahr in Köln hast du deine ganz eigene deutsche Stimme gefunden.',
        en: 'After a year in Köln, you\'ve found your very own German voice.',
        ne: 'कोलोनमा एक वर्ष बसेपछि तिमीले आफ्नै जर्मन आवाज भेट्टाइसक्यौ।',
      },
    },
    {
      id: 'sf-50-v-7',
      de: 'Faden',
      article: 'der',
      plural: 'die Fäden',
      pos: 'noun',
      en: 'thread (in "den Faden verlieren" = lose train of thought)',
      ne: 'धागो / कुराको सिलसिला',
      example: {
        de: 'Kein Problem, wenn man mal kurz den Faden verliert.',
        en: 'No problem if you lose your train of thought for a second.',
        ne: 'कहिलेकाहीँ एकछिन कुराको सिलसिला छुट्दैमा केही फरक पर्दैन।',
      },
    },
    {
      id: 'sf-50-v-8',
      de: 'Zunge',
      article: 'die',
      plural: 'die Zungen',
      pos: 'noun',
      en: 'tongue (in "auf der Zunge liegen")',
      ne: 'जिब्रो',
      example: {
        de: 'Ihr Name liegt mir auf der Zunge — gleich fällt er mir ein!',
        en: 'Her name is right on the tip of my tongue — it\'ll come to me in a second!',
        ne: 'उनको नाम ठ्याक्कै जिब्रोमै छ — एकछिनमै याद आइहाल्छ!',
      },
    },
    {
      id: 'sf-50-v-9',
      de: 'authentisch',
      pos: 'adj',
      en: 'authentic / genuinely yourself',
      ne: 'वास्तविक / आफ्नै मौलिक',
      example: {
        de: 'Du wirkst am stärksten, wenn du einfach authentisch bleibst.',
        en: 'You come across strongest when you just stay authentic.',
        ne: 'तिमी जस्तो छौ त्यस्तै मौलिक रहँदा सबैभन्दा प्रभावशाली देखिन्छौ।',
      },
    },
    {
      id: 'sf-50-v-10',
      de: 'souverän',
      pos: 'adj',
      en: 'poised / calmly confident',
      ne: 'आत्मविश्वासी / सहजै सम्हाल्ने',
      example: {
        de: 'Lakshmi hat die knifflige Nachfrage im Seminar völlig souverän gemeistert.',
        en: 'Lakshmi handled that tricky follow-up question in the seminar with total poise.',
        ne: 'लक्ष्मीले सेमिनारको गाह्रो प्रश्नलाई एकदमै आत्मविश्वाससाथ सम्हालिन्।',
      },
    },
    {
      id: 'sf-50-v-11',
      de: 'umschreiben',
      pos: 'verb',
      en: 'to paraphrase / describe around a word',
      ne: 'अर्कै शब्दमा वर्णन गर्नु',
      example: {
        de: 'Wenn dir ein Wort fehlt, kannst du es einfach kurz umschreiben.',
        en: 'When you\'re missing a word, you can just quickly describe around it.',
        ne: 'कुनै शब्द याद आएन भने त्यसलाई सजिलै अर्कै शब्दमा बुझाउन सकिन्छ।',
      },
    },
    {
      id: 'sf-50-v-12',
      de: 'anstoßen',
      pos: 'verb',
      en: 'to clink glasses / make a toast',
      ne: 'चियर्स गर्नु / गिलास ठोक्काउनु',
      example: {
        de: 'Kommt alle her, wir stoßen auf diesen tollen Abend an!',
        en: 'Everyone come over, let\'s toast to this wonderful evening!',
        ne: 'सबै यता आऊ, यो रमाइलो साँझको नाममा चियर्स गरौँ!',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You blank on the German word "Flaschenöffner" while talking with Jonas. Recover smoothly without apologizing.',
        ne: 'जोनाससँग बोल्दाबोल्दै "Flaschenöffner" शब्द बिर्सनुभयो। सरी नभनी सहजै वरपरको वर्णन गरेर कुरा अघि बढाउनुहोस्।',
      },
      cue: { de: 'Suchst du was in der Schublade, Lakshmi? Kann ich dir helfen?', speaker: 'jonas' },
      model: { de: 'Ah, mir liegt\'s auf der Zunge — das Ding, womit man Flaschen aufmacht!', speaker: 'lakshmi' },
      explain: {
        en: '"Mir liegt\'s auf der Zunge" + quick description keeps the conversation flowing effortlessly.',
        ne: '"Mir liegt\'s auf der Zunge" र छोटो वर्णनले कुराकानी नरोकी सहजै अगाडि बढाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Mid-story with Frau Weber, you lose your train of thought for a second. Recover calmly and keep going.',
        ne: 'फ्राउ वेबरसँग कुरा गर्दागर्दै एकछिन सिलसिला छुट्यो। नआत्ती सहजै सम्हालेर अघि बढ्नुहोस्।',
      },
      cue: { de: 'Das klingt nach einem sehr spannenden Projekt! Und was kam danach?', speaker: 'weber' },
      model: { de: 'Ups, kurz den Faden verloren — ach ja, danach haben wir das Team vergrößert!', speaker: 'lakshmi' },
      explain: {
        en: 'Owning a tiny pause with a light smile sounds poised and completely natural.',
        ne: 'सानो रोकावटलाई मुस्कुराएर स्विकार्दा झन् आत्मविश्वासी र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias drops a warm Bavarian "Servus!" and asks about your trip to Vienna. Play along with DACH words.',
        ne: 'तोबियासले बभेरियन शैलीमा "Servus!" भन्दै भियना यात्राबारे सोध्छन्। DACH शब्द मिलाएर रमाइलो जवाफ दिनुहोस्।',
      },
      cue: { de: 'Servus Lakshmi! Wie war\'s in Wien — hast du schon erste Wörter aufgeschnappt?', speaker: 'tobias' },
      model: { de: 'Servus Tobias! Total super — Semmeln ins Sackerl und zum Abschied Baba!', speaker: 'lakshmi' },
      explain: {
        en: 'Echoing "Servus" and dropping "Semmeln", "Sackerl", and "Baba" shows real DACH fluency.',
        ne: '"Servus" फर्काएर "Semmeln", "Sackerl" र "Baba" जोड्दा DACH बोलीको रमाइलो अनुभव झल्किन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt praises your German at the shop counter. Accept it warmly without shrinking back or apologizing.',
        ne: 'पसलमा हेर श्मिटले तपाईंको जर्मनको प्रशंसा गर्छन्। सरी नभनी आत्मविश्वास र न्यानोपनासाथ स्विकार्नुहोस्।',
      },
      cue: { de: 'Donnerwetter, Frau Shrestha, Sie sprechen inzwischen wirklich ausgezeichnetes Deutsch!', speaker: 'schmidt' },
      model: { de: 'Vielen Dank, Herr Schmidt — das freut mich sehr! Ich lerne jeden Tag dazu.', speaker: 'lakshmi' },
      explain: {
        en: 'Take the compliment warmly! Never reply with "Oh nein, mein Deutsch ist schlecht".',
        ne: 'प्रशंसालाई खुसीसाथ स्विकार्नुहोस्! कहिल्यै "होइन, मेरो जर्मन नराम्रो छ" नभन्नुहोस्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah raises her glass to celebrate finishing all 50 chapters of your German journey. Toast back proudly!',
        ne: 'हान्ना तपाईंको ५० पाठको जर्मन यात्रा पूरा भएको खुसीमा गिलास उठाउँछिन्। गर्वसाथ चियर्स फर्काउनुहोस्!',
      },
      cue: { de: 'Komm, auf dich, Lakshmi — du hast dir deine eigene deutsche Stimme erobert!', speaker: 'hannah' },
      model: { de: 'Prost, Hannah! Auf uns — und auf tausend neue Gespräche!', speaker: 'lakshmi' },
      explain: {
        en: 'Eye contact, a bright "Prost!", and total pride in how far you\'ve come.',
        ne: 'आँखामा आँखा जुधाएर "Prost!" भन्नुहोस् र यहाँसम्मको यात्रामा गर्व गर्नुहोस्।',
      },
    },
  ],

  mission: {
    en: 'Say this milestone promise aloud right now with a big smile: "Ich entschuldige mich nicht mehr für mein Deutsch. Ich drücke mich klar aus, höre echt zu und lerne jeden Tag dazu!" — then treat yourself to a real toast: "Prost auf meine eigene deutsche Stimme!"',
    ne: 'अहिले नै ठूलो मुस्कानसहित यो वाचा मुखले बोल्नुहोस्: "Ich entschuldige mich nicht mehr für mein Deutsch. Ich drücke mich klar aus, höre echt zu und lerne jeden Tag dazu!" — अनि आफ्नै नाममा चियर्स गर्नुहोस्: "Prost auf meine eigene deutsche Stimme!"',
  },
};
