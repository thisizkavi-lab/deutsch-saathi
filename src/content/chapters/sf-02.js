// Part I · Chapter 02 — Ich bin Lakshmi — schön, dich kennenzulernen!
export default {
  id: 'sf-02',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'self-intro-handshake',
  title: {
    de: 'Ich bin Lakshmi — schön, dich kennenzulernen!',
    en: 'Introducing Yourself, Others & What You Do',
    ne: 'आफ्नो र अरूको चिनजान',
  },

  canDo: [
    {
      en: 'Introduce yourself casually by first name or formally with your full name.',
      ne: 'साथीहरूसँग पहिलो नामले अनि औपचारिक ठाउँमा पूरा नामले आफ्नो परिचय दिन सक्छु।',
    },
    {
      en: 'Connect two friends and recover smoothly when you forget someone\'s name.',
      ne: 'दुई जनाको चिनजान गराउन र कसैको नाम बिर्सँदा नअकमकिई फेरि सोध्न सक्छु।',
    },
    {
      en: 'Share where you\'re from, your neighborhood, and what you do in one relaxed sentence.',
      ne: 'आफू कहाँबाट आएको, कुन टोलमा बस्ने र के गर्ने कुरा एउटै सहज वाक्यमा भन्न सक्छु।',
    },
  ],

  situation: {
    en: 'At a WG get-together in Köln, Lakshmi meets Jonas\'s friend Lena by first name, recovers effortlessly when she blanks on Hannah\'s name, and introduces herself properly on day one with Frau Weber.',
    ne: 'कोलोनको एउटा WG भेटघाटमा लक्ष्मी जोनासकी साथी लेनासँग चिनजान गर्छिन्, हान्नाको नाम बिर्सँदा सहजै सम्हाल्छिन्, अनि क्लासको पहिलो दिन फ्राउ वेबरसँग आफ्नो पूरा परिचय दिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'At a WG party: connecting friends',
        ne: 'WG पार्टीमा नयाँ साथीहरूसँग चिनजान',
      },
      setting: {
        en: 'Friday evening in a Köln WG kitchen — relaxed "du".',
        ne: 'शुक्रबार बेलुका कोलोनको WG भान्सामा — सहज "du"।',
      },
      register: 'informal',
      scene: 'group-intro-three',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Hey Lena, das ist Lakshmi, meine neue Nachbarin!',
          en: 'Hey Lena, this is Lakshmi, my new neighbor!',
          ne: 'हे लेना, यिनी लक्ष्मी हुन्, मेरी नयाँ छिमेकी!',
          focus: ['das ist'],
        },
        {
          id: 'd1-2',
          speaker: 'lena',
          de: 'Moin Lakshmi! Ich bin Lena. Schön, dich kennenzulernen!',
          en: 'Hey Lakshmi! I\'m Lena. Nice to meet you!',
          ne: 'हाई लक्ष्मी! म लेना। तिमीलाई भेटेर खुसी लाग्यो!',
          focus: ['Ich bin', 'Schön, dich kennenzulernen!'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Hi Lena, freut mich! Wo kommst du her?',
          en: 'Hi Lena, nice to meet you too! Where are you from?',
          ne: 'हाई लेना, मलाई पनि खुसी लाग्यो! तिमी कहाँबाट आएकी?',
          focus: ['freut mich', 'Wo kommst du her?'],
        },
        {
          id: 'd1-4',
          speaker: 'lena',
          de: 'Aus Hamburg! Ich wohn\' aber jetzt in Ehrenfeld. Was machst du so?',
          en: 'From Hamburg! I live in Ehrenfeld now, though. What do you do?',
          ne: 'ह्याम्बर्गबाट! तर अहिले एरेनफेल्डमा बस्छु। तिमी अचेल के गर्दै छौ?',
          focus: ['Ich wohn\'', 'Was machst du so?'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Ach, cool! Ich komm\' aus Kathmandu, studiere und jobbe nebenbei.',
          en: 'Oh, cool! I\'m from Kathmandu, I study and work part-time.',
          ne: 'ए, कति राम्रो! म काठमाडौंबाट हुँ, यहाँ पढ्छु र सँगै पार्ट-टाइम काम गर्छु।',
          focus: ['Ach, cool!', 'Ich komm\'', 'nebenbei'],
        },
        {
          id: 'd1-6',
          speaker: 'jonas',
          de: 'Und sie kocht die besten Momos in ganz Köln!',
          en: 'And she makes the best momos in all of Köln!',
          ne: 'अनि यिनले पूरै कोलोनमै सबैभन्दा मिठो म:म बनाउँछिन्!',
          focus: ['Köln'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Forgotten name — recovering smoothly',
        ne: 'नाम बिर्सँदा सहजै फेरि सोध्ने',
      },
      setting: {
        en: 'Outside the campus café — casual "du" with a familiar face.',
        ne: 'क्याम्पसको क्याफेबाहिर — चिनिएको अनुहारसँग सहज "du"।',
      },
      register: 'informal',
      scene: 'self-intro-handshake',
      lines: [
        {
          id: 'd2-1',
          speaker: 'hannah',
          de: 'Hey Lakshmi! Wir waren zusammen bei der Einführung, stimmt\'s?',
          en: 'Hey Lakshmi! We were at orientation together, right?',
          ne: 'हे लक्ष्मी! हामी अस्ति ओरिएन्टेसनमा सँगै थियौँ, होइन त?',
          focus: ['stimmt\'s'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Hey! Ja klar, ich hab\' dich sofort wiedererkannt!',
          spoken: 'Hey! Klar, ich hab\' dich direkt wiedererkannt!',
          en: 'Hey! Of course, I recognized you right away!',
          ne: 'हे! अँ त, मैले तुरुन्तै चिनिहालेँ!',
          focus: ['Ja klar'],
        },
        {
          id: 'd2-3',
          speaker: 'hannah',
          de: 'Und, wie gefällt dir Köln bis jetzt?',
          spoken: 'Und, wie gefällt\'s dir so in Köln?',
          en: 'So, how are you liking Köln so far?',
          ne: 'अनि कोलोन अहिलेसम्म कस्तो लाग्दै छ?',
          focus: ['wie gefällt dir'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Mega gut! Hilf mir kurz — wie war dein Name noch mal?',
          spoken: 'Richtig gut! Sorry, wie heißt du noch mal?',
          en: 'Really great! Help me out for a sec — what was your name again?',
          ne: 'एकदम रमाइलो! एकछिन है — तिम्रो नाम के पो थियो?',
          focus: ['Hilf mir kurz', 'wie war dein Name noch mal?'],
        },
        {
          id: 'd2-5',
          speaker: 'hannah',
          de: 'Kein Problem, ich bin Hannah! Ich vergess\' Namen auch ständig.',
          en: 'No worries, I\'m Hannah! I forget names all the time too.',
          ne: 'केही छैन, म हान्ना हुँ! म पनि मान्छेको नाम सधैं बिर्सन्छु।',
          focus: ['Kein Problem', 'vergess\''],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Danke, Hannah! Diesmal merk\' ich\'s mir bestimmt.',
          en: 'Thanks, Hannah! This time I\'ll definitely remember it.',
          ne: 'धन्यवाद, हान्ना! यसपालि त पक्का सम्झन्छु।',
          focus: ['merk\' ich'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'First day in class with Frau Weber',
        ne: 'पहिलो दिन क्लासमा फ्राउ वेबरसँग',
      },
      setting: {
        en: 'First seminar session — clear, warm formal "Sie".',
        ne: 'सेमिनारको पहिलो दिन — स्पष्ट र औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'classroom-campus',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Herzlich willkommen! Möchten Sie sich kurz vorstellen?',
          en: 'Warm welcome! Would you like to introduce yourself briefly?',
          ne: 'स्वागत छ! के तपाईं आफ्नो छोटो परिचय दिनुहुन्छ?',
          focus: ['vorstellen'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Gern! Ich heiße Lakshmi Shrestha und komme aus Kathmandu.',
          en: 'Gladly! My name is Lakshmi Shrestha and I\'m from Kathmandu.',
          ne: 'हुन्छ! मेरो नाम लक्ष्मी श्रेष्ठ हो र म काठमाडौंबाट आएकी हुँ।',
          focus: ['Ich heiße', 'komme aus'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Schön, Frau Shrestha! Wie lange wohnen Sie schon in Köln?',
          en: 'Lovely, Ms. Shrestha! How long have you been living in Köln?',
          ne: 'राम्रो, फ्राउ श्रेष्ठ! तपाईं कोलोनमा बस्नुभएको कति भयो?',
          focus: ['wohnen Sie'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ich wohne seit drei Monaten in Ehrenfeld — ein schönes Viertel!',
          en: 'I\'ve been living in Ehrenfeld for three months — a lovely neighborhood!',
          ne: 'म तीन महिनादेखि एरेनफेल्डमा बस्दै छु — एकदम राम्रो टोल छ!',
          focus: ['seit drei Monaten', 'Viertel'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Und welche Sprachen sprechen Sie außer Deutsch?',
          en: 'And which languages do you speak besides German?',
          ne: 'अनि जर्मनबाहेक कुन-कुन भाषा बोल्नुहुन्छ?',
          focus: ['Sprachen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Ich spreche Nepali, Englisch und bald noch besser Deutsch!',
          en: 'I speak Nepali, English, and soon even better German!',
          ne: 'म नेपाली, अङ्ग्रेजी, अनि चाँडै अझ राम्रो जर्मन बोल्छु!',
          focus: ['Ich spreche'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-02-p-1',
      de: 'Hi, ich bin Lakshmi — und du?',
      register: 'informal',
      en: 'Hi, I\'m Lakshmi — and you?',
      ne: 'हाई, म लक्ष्मी — अनि तिमी?',
      note: {
        en: 'The standard way young adults introduce themselves at WG parties, uni, or cafés.',
        ne: 'WG पार्टी, युनिभर्सिटी वा क्याफेमा युवाहरूले यही तरिकाले पहिलो नाम भन्छन्।',
      },
    },
    {
      id: 'sf-02-p-2',
      de: 'Ich heiße Lakshmi Shrestha.',
      register: 'formal',
      en: 'My name is Lakshmi Shrestha.',
      ne: 'मेरो नाम लक्ष्मी श्रेष्ठ हो।',
      note: {
        en: 'Use first + family name in classes, offices, and formal introductions.',
        ne: 'क्लास, अफिस र औपचारिक भेटघाटमा नाम र थर दुवै भनिन्छ।',
      },
    },
    {
      id: 'sf-02-p-3',
      de: 'Schön, dich kennenzulernen!',
      spoken: 'Freut mich!',
      register: 'informal',
      en: 'Nice to meet you!',
      ne: 'तिमीलाई भेटेर खुसी लाग्यो!',
      note: {
        en: 'Warm and natural when meeting someone new on du terms.',
        ne: 'नयाँ साथीसँग du मा चिनजान हुँदा भनिने मिठो वाक्य।',
      },
    },
    {
      id: 'sf-02-p-4',
      de: 'Freut mich, Sie kennenzulernen!',
      register: 'formal',
      en: 'Pleased to meet you!',
      ne: 'तपाईंलाई भेटेर खुसी लाग्यो!',
      note: {
        en: 'Polite Sie equivalent for teachers, hosts, or coworkers.',
        ne: 'टिचर, अफिस वा सिनियर मान्छेसँग भेट्दा प्रयोग हुने औपचारिक रूप।',
      },
    },
    {
      id: 'sf-02-p-5',
      de: 'Darf ich vorstellen? Das ist Jonas.',
      spoken: 'Hey, das ist Jonas!',
      register: 'neutral',
      en: 'May I introduce you? This is Jonas.',
      ne: 'चिनजान गराऊँ है? यिनी जोनास हुन्।',
      note: {
        en: 'Connects two people effortlessly; drop "Darf ich vorstellen?" with close peers.',
        ne: 'दुई जनाको चिनजान गराउन सजिलो हुन्छ; मिल्ने साथीसँग सिधै "Das ist..." भने पुग्छ।',
      },
    },
    {
      id: 'sf-02-p-6',
      de: 'Woher kommst du?',
      spoken: 'Wo kommst du her?',
      register: 'informal',
      en: 'Where are you from?',
      ne: 'तिमी कहाँबाट आएकी/आएका हौ?',
      note: {
        en: 'Splitting "woher" into "Wo ... her?" is how people actually say it aloud.',
        ne: 'बोलचालमा "Woher" भन्दा "Wo ... her?" छुट्याएर सोध्ने चलन धेरै छ।',
      },
    },
    {
      id: 'sf-02-p-7',
      de: 'Ich komm\' aus Kathmandu und wohn\' seit drei Monaten in Köln.',
      register: 'informal',
      en: 'I\'m from Kathmandu and I\'ve been living in Köln for three months.',
      ne: 'म काठमाडौंबाट हुँ र तीन महिनादेखि कोलोनमा बस्दै छु।',
      note: {
        en: 'Combines hometown + current city in one crisp breath.',
        ne: 'आफ्नो सहर र अहिले बस्ने ठाउँ एउटै सहज वाक्यमा समेटिन्छ।',
      },
    },
    {
      id: 'sf-02-p-8',
      de: 'Was machst du so?',
      register: 'informal',
      en: 'What do you do? / What keeps you busy?',
      ne: 'अचेल के गर्दै छौ?',
      note: {
        en: 'Warm and human — invites study, job, or Ausbildung without sounding like an official form.',
        ne: 'पढाइ, काम वा तालिम सबै समेटिने गरी सोध्ने सहज र आत्मीय तरिका।',
      },
    },
    {
      id: 'sf-02-p-9',
      de: 'Was machen Sie beruflich?',
      register: 'formal',
      en: 'What do you do for work?',
      ne: 'तपाईं के काम गर्नुहुन्छ?',
      note: {
        en: 'Polite, modern Sie version — much smoother than textbook "Was sind Sie von Beruf?".',
        ne: 'औपचारिक "Sie" मा काम सोध्ने आधुनिक र स्वाभाविक तरिका।',
      },
    },
    {
      id: 'sf-02-p-10',
      de: 'Ich studiere hier und jobbe nebenbei.',
      spoken: 'Ich studier\' hier und mach\' nebenbei \'nen Minijob.',
      register: 'neutral',
      en: 'I study here and work part-time on the side.',
      ne: 'म यहाँ पढ्छु र सँगै पार्ट-टाइम काम गर्छु।',
      note: {
        en: '"jobben" and "nebenbei" are everyday German staples for student life.',
        ne: 'विद्यार्थी जीवनमा पढाइसँगै सानो काम गर्ने कुरा बताउन "jobben" र "nebenbei" धेरै चल्छन्।',
      },
    },
    {
      id: 'sf-02-p-11',
      de: 'Tut mir leid, wie war dein Name noch mal?',
      spoken: 'Hilf mir kurz — wie heißt du noch mal?',
      register: 'informal',
      en: 'Sorry, what was your name again?',
      ne: 'सरी है, तिम्रो नाम के पो थियो?',
      note: {
        en: 'Zero awkwardness! Adding "noch mal" shows you did meet before.',
        ne: 'अप्ठ्यारो मान्नै पर्दैन! "noch mal" थप्दा पहिले भेट भइसकेको थियो भन्ने बुझिन्छ।',
      },
    },
    {
      id: 'sf-02-p-12',
      de: 'Ach, cool!',
      spoken: 'Mega!',
      register: 'informal',
      en: 'Oh, cool! / Awesome!',
      ne: 'ए, कति राम्रो! / दामी!',
      note: {
        en: 'Instant warm reaction after someone shares their city or study path.',
        ne: 'कसैले आफ्नो सहर वा काम सुनाएपछि तुरुन्तै दिने रमाइलो रिएक्सन।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Drop the final "-e" for instant spoken rhythm',
        ne: 'बोलचालमा अन्त्यको "-e" झार्दा लय स्वाभाविक बन्छ',
      },
      body: {
        en: 'In textbooks you see "ich komme", "ich wohne", "ich vergesse". Out loud in everyday Germany, people almost always clip that final "-e" to "ich komm\'", "ich wohn\'", "ich vergess\'". Keep the "-e" in formal emails, and relax it when speaking!',
        ne: 'किताबमा "ich komme", "ich wohne", "ich vergesse" लेखिन्छ। तर जर्मनीमा बोल्दा मान्छेहरू प्रायः अन्त्यको "-e" झारेर "ich komm\'", "ich wohn\'", "ich vergess\'" भन्छन्। औपचारिक इमेलमा पूरा लेख्नुहोस्, तर बोल्दा यसरी हल्का पार्दा एकदम वास्तविक सुनिन्छ।',
      },
      examples: [
        {
          de: 'Ich komm\' aus Kathmandu.',
          en: 'I\'m from Kathmandu.',
          ne: 'म काठमाडौंबाट हुँ।',
        },
        {
          de: 'Ich wohn\' hier in Ehrenfeld.',
          en: 'I live here in Ehrenfeld.',
          ne: 'म यहीँ एरेनफेल्डमा बस्छु।',
        },
        {
          de: 'Ich mach\' nebenbei \'nen kleinen Job.',
          en: 'I\'m doing a small job on the side.',
          ne: 'म सँगसँगै एउटा सानो काम गर्दै छु।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: '"Wo kommst du her?" + naming your Viertel',
        ne: '"Wo kommst du her?" अनि आफ्नो टोल (Viertel) बताउने बानी',
      },
      body: {
        en: 'Most speakers split "woher" into "Wo kommst du her?". And once you already live in the same city, locals don\'t just say "in Köln" — they name their neighborhood (Viertel, or Kiez in Berlin), like "in Ehrenfeld".',
        ne: 'धेरैजसोले "Woher kommst du?" भन्दा "Wo kommst du her?" भनेर छुट्याउँछन्। अनि एउटै सहरमा बस्ने मान्छेसँग भेट्दा "in Köln" मात्र होइन, आफ्नो टोल (Viertel, बर्लिनतिर Kiez) जस्तै "in Ehrenfeld" भन्ने चलन छ।',
      },
      examples: [
        {
          de: 'Wo kommst du ursprünglich her?',
          en: 'Where are you originally from?',
          ne: 'तिमी खासमा कहाँबाट हौ?',
        },
        {
          de: 'In welchem Viertel wohnst du?',
          en: 'Which neighborhood do you live in?',
          ne: 'तिमी कुन टोलमा बस्छौ?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: '"Was machst du so?" feels just like "अचेल के गर्दै छौ?"',
        ne: '"Was machst du so?" ठ्याक्कै "अचेल के गर्दै छौ?" जस्तै हो',
      },
      body: {
        en: 'In Kathmandu, you wouldn\'t ask a new friend "तपाईंको पेसा के हो?" — you\'d ask "अचेल के गर्दै छौ?". German works the exact same way: "Was machst du so?" feels open and friendly, whether someone is studying, doing an Ausbildung, or working part-time.',
        ne: 'काठमाडौंमा नयाँ साथीलाई कसैले "तपाईंको पेसा के हो?" भनेर कडा पाराले सोध्दैनन्, बरु "अचेल के गर्दै छौ?" भन्छन्। जर्मनमा पनि ठ्याक्कै त्यस्तै हो: "Was machst du so?" भन्दा पढाइ, तालिम वा काम जे भए पनि सहजै जवाफ दिन मिल्छ।',
      },
      examples: [
        {
          de: 'Was machst du so? — Ich studiere Informatik.',
          en: 'What do you do? — I study computer science.',
          ne: 'अचेल के गर्दै छौ? — म कम्प्युटर साइन्स पढ्दै छु।',
        },
        {
          de: 'Und was machen Sie beruflich?',
          en: 'And what do you do for work? (formal)',
          ne: 'अनि तपाईं के काम गर्नुहुन्छ? (औपचारिक)',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Mein Name ist Lakshmi Shrestha.',
      spoken: 'Hi, ich bin Lakshmi.',
      note: {
        en: 'Peers and young adults almost always use "Ich bin + first name"; save your full name for offices and formal intros.',
        ne: 'साथी र युवाहरूसँग सधैं "Ich bin + पहिलो नाम" चल्छ; पूरा नाम अफिस र औपचारिक ठाउँमा मात्र भनिन्छ।',
      },
    },
    {
      textbook: 'Woher kommst du?',
      spoken: 'Wo kommst du her?',
      note: {
        en: 'Splitting "woher" into "Wo ... her?" is the most common spoken phrasing in Germany (you\'ll also hear "Bist du von hier?").',
        ne: '"Woher" लाई छुट्याएर "Wo ... her?" भन्नु जर्मनीको सबैभन्दा चलनचल्तीको बोली हो ("Bist du von hier?" पनि धेरै सुनिन्छ)।',
      },
    },
    {
      textbook: 'Was sind Sie von Beruf?',
      spoken: 'Was machen Sie beruflich?',
      note: {
        en: 'Modern, warm formal Sie — and with peers, just ask "Was machst du so?" so it never sounds like a government form.',
        ne: 'औपचारिक Sie मा आधुनिक र सहज तरिका — अनि साथीहरूसँग चाहिँ सरकारी फारमजस्तो नसुनिई "Was machst du so?" सोधिन्छ।',
      },
    },
    {
      textbook: 'Ich wohne in Köln.',
      spoken: 'Ich wohn\' hier in Ehrenfeld.',
      note: {
        en: 'Dropping final "-e" gives instant spoken rhythm, and locals name their neighborhood (Viertel/Kiez).',
        ne: 'अन्त्यको "-e" झार्दा बोलचाल छरितो सुनिन्छ, अनि स्थानीय मान्छे सहरभन्दा आफ्नै टोलको नाम लिन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-02-v-1',
      de: 'Vorname',
      article: 'der',
      plural: 'die Vornamen',
      pos: 'noun',
      en: 'first name',
      ne: 'पहिलो नाम',
      example: {
        de: 'Mein Vorname ist Lakshmi.',
        en: 'My first name is Lakshmi.',
        ne: 'मेरो पहिलो नाम लक्ष्मी हो।',
      },
    },
    {
      id: 'sf-02-v-2',
      de: 'Nachname',
      article: 'der',
      plural: 'die Nachnamen',
      pos: 'noun',
      en: 'last name / family name',
      ne: 'थर',
      example: {
        de: 'Mein Nachname ist Shrestha.',
        en: 'My last name is Shrestha.',
        ne: 'मेरो थर श्रेष्ठ हो।',
      },
    },
    {
      id: 'sf-02-v-3',
      de: 'Viertel',
      article: 'das',
      plural: 'die Viertel',
      pos: 'noun',
      en: 'neighborhood / district',
      ne: 'टोल / क्षेत्र',
      example: {
        de: 'Ehrenfeld ist ein lebendiges Viertel in Köln.',
        en: 'Ehrenfeld is a lively neighborhood in Köln.',
        ne: 'एरेनफेल्ड कोलोनको एउटा रमाइलो टोल हो।',
      },
    },
    {
      id: 'sf-02-v-4',
      de: 'Sprache',
      article: 'die',
      plural: 'die Sprachen',
      pos: 'noun',
      en: 'language',
      ne: 'भाषा',
      example: {
        de: 'Deutsch ist meine dritte Sprache.',
        en: 'German is my third language.',
        ne: 'जर्मन मेरो तेस्रो भाषा हो।',
      },
    },
    {
      id: 'sf-02-v-5',
      de: 'Studium',
      article: 'das',
      plural: 'die Studien',
      pos: 'noun',
      en: 'university studies / degree',
      ne: 'युनिभर्सिटीको पढाइ',
      example: {
        de: 'Mein Studium in Köln macht mir richtig Spaß.',
        en: 'I\'m really enjoying my studies in Köln.',
        ne: 'कोलोनमा मेरो पढाइ एकदम रमाइलो भइरहेको छ।',
      },
    },
    {
      id: 'sf-02-v-6',
      de: 'Heimatstadt',
      article: 'die',
      plural: 'die Heimatstädte',
      pos: 'noun',
      en: 'hometown',
      ne: 'जन्मसहर / घरको सहर',
      example: {
        de: 'Meine Heimatstadt ist Kathmandu.',
        en: 'My hometown is Kathmandu.',
        ne: 'मेरो घरको सहर काठमाडौं हो।',
      },
    },
    {
      id: 'sf-02-v-7',
      de: 'heißen',
      pos: 'verb',
      en: 'to be called',
      ne: 'नाम हुनु',
      example: {
        de: 'Wie heißen deine Mitbewohnerinnen?',
        en: 'What are your roommates\' names?',
        ne: 'तिम्रा रुममेटहरूको नाम के हो?',
      },
    },
    {
      id: 'sf-02-v-8',
      de: 'wohnen',
      pos: 'verb',
      en: 'to live / reside',
      ne: 'बस्नु',
      example: {
        de: 'Wir wohnen zu dritt in einer WG.',
        en: 'Three of us live together in a shared flat.',
        ne: 'हामी तीन जना एउटै WG मा बस्छौँ।',
      },
    },
    {
      id: 'sf-02-v-9',
      de: 'studieren',
      pos: 'verb',
      en: 'to study (at university)',
      ne: 'युनिभर्सिटीमा पढ्नु',
      example: {
        de: 'Lakshmi und Hannah studieren zusammen in Köln.',
        en: 'Lakshmi and Hannah study together in Köln.',
        ne: 'लक्ष्मी र हान्ना कोलोनमा सँगै पढ्छन्।',
      },
    },
    {
      id: 'sf-02-v-10',
      de: 'kennenlernen',
      pos: 'verb',
      en: 'to get to know / meet',
      ne: 'चिनजान गर्नु',
      example: {
        de: 'Ich möchte hier bald viele nette Leute kennenlernen.',
        en: 'I\'d like to meet lots of nice people here soon.',
        ne: 'म चाँडै यहाँ धेरै राम्रा मान्छेहरूसँग चिनजान गर्न चाहन्छु।',
      },
    },
    {
      id: 'sf-02-v-11',
      de: 'vorstellen',
      pos: 'verb',
      en: 'to introduce',
      ne: 'परिचय गराउनु',
      example: {
        de: 'Darf ich dir kurz meine gute Freundin Hannah vorstellen?',
        en: 'Can I quickly introduce you to my good friend Hannah?',
        ne: 'तिमीलाई मेरी मिल्ने साथी हान्नासँग चिनजान गराऊँ है?',
      },
    },
    {
      id: 'sf-02-v-12',
      de: 'nebenbei',
      pos: 'adv',
      en: 'on the side / alongside',
      ne: 'सँगसँगै / पार्ट-टाइममा',
      example: {
        de: 'Ich jobbe nebenbei zweimal pro Woche im Café.',
        en: 'I work part-time at a café twice a week on the side.',
        ne: 'म पढाइसँगै हप्तामा दुई दिन क्याफेमा काम गर्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas introduces you to his friend Lena at a WG hangout. Say hi warmly.',
        ne: 'WG भेटघाटमा जोनासले तपाईंलाई लेनासँग चिनजान गराउँछन्। मिठो जवाफ दिनुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, das ist Lena aus der Uni!', speaker: 'jonas' },
      model: { de: 'Hi Lena, ich bin Lakshmi! Schön, dich kennenzulernen!', speaker: 'lakshmi' },
      explain: {
        en: 'First name only ("Ich bin Lakshmi") + "Schön, dich kennenzulernen!" hits the exact peer tone.',
        ne: 'साथीहरूबीच पहिलो नाम ("Ich bin Lakshmi") र "Schön, dich kennenzulernen!" एकदम मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks where you are from. Mention Kathmandu and your Köln neighborhood.',
        ne: 'लेनाले तपाईं कहाँबाट आउनुभएको भनेर सोध्छिन्। काठमाडौं र कोलोनको टोल दुवै बताउनुहोस्।',
      },
      cue: { de: 'Wo kommst du eigentlich her?', speaker: 'lena' },
      model: { de: 'Ich komm\' aus Kathmandu, aber ich wohn\' jetzt in Ehrenfeld.', speaker: 'lakshmi' },
      explain: {
        en: 'Contracted "Ich komm\'" and "ich wohn\'" plus your Viertel sounds effortlessly local.',
        ne: '"Ich komm\'" र "ich wohn\'" सँगै आफ्नो टोलको नाम लिँदा एकदम स्थानीय पाराले सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks what you do in Köln. Answer casually in one sentence.',
        ne: 'हान्नाले कोलोनमा अचेल के गर्दै हुनुहुन्छ भनेर सोध्छिन्। एउटै सहज वाक्यमा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Und was machst du so hier in Köln?', speaker: 'hannah' },
      model: { de: 'Ich studiere hier und jobbe nebenbei in einem Café.', speaker: 'lakshmi' },
      explain: {
        en: 'Combining "studieren" and "nebenbei jobben" is natural everyday student German.',
        ne: '"studieren" र "nebenbei jobben" जोडेर बोल्दा विद्यार्थी जीवनको स्वाभाविक जवाफ बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You recognize Hannah from orientation, but blank on her name. Recover smoothly.',
        ne: 'ओरिएन्टेसनकी साथीलाई चिन्नुभयो, तर नाम याद आएन। नअकमकिई फेरि सोध्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi! Alles fit bei dir?', speaker: 'hannah' },
      model: { de: 'Hey! Alles gut! Hilf mir kurz — wie war dein Name noch mal?', speaker: 'lakshmi' },
      explain: {
        en: '"Hilf mir kurz — wie war dein Name noch mal?" keeps the moment light and friendly.',
        ne: '"Hilf mir kurz — wie war dein Name noch mal?" भन्दा अलिकति पनि अप्ठ्यारो लाग्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber asks you to introduce yourself formally on day one. Give your full name and hometown.',
        ne: 'पहिलो दिन फ्राउ वेबरले औपचारिक परिचय माग्छिन्। पूरा नाम र सहर बताउनुहोस्।',
      },
      cue: { de: 'Möchten Sie sich bitte kurz vorstellen?', speaker: 'weber' },
      model: { de: 'Gern! Ich heiße Lakshmi Shrestha und komme aus Kathmandu.', speaker: 'lakshmi' },
      explain: {
        en: 'Use your full name and complete verb endings ("heiße", "komme") in formal settings.',
        ne: 'औपचारिक ठाउँमा पूरा नाम र शब्दको पूरा रूप ("heiße", "komme") बोल्नुहोस्।',
      },
    },
  ],

  mission: {
    en: 'Say your own two-sentence intro aloud twice: once in casual du ("Hi, ich bin ..."), and once in formal Sie with your full name and hometown.',
    ne: 'आफ्नो दुई वाक्यको परिचय आजै मुखले दुईचोटि भन्नुहोस्: एकचोटि साथीको "du" मा ("Hi, ich bin ..."), र एकचोटि पूरा नामसहित औपचारिक "Sie" मा।',
  },
};
