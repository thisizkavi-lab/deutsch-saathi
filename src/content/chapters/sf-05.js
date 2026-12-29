// Part I · Chapter 05 — Darf ich kurz? Bitten, Erlaubnis & Hilfe
export default {
  id: 'sf-05',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'favor-empty-chair',
  title: {
    de: 'Darf ich kurz? Bitten, Erlaubnis & Hilfe',
    en: 'Casual Requests, Permission & Offering Help',
    ne: 'सानो सहयोग माग्ने, अनुमति लिने र सघाउने',
  },

  canDo: [
    {
      en: 'Ask for small favors, spare chairs, and permission softly using "mal" and "kurz".',
      ne: '"mal" र "kurz" लगाएर मिठो तरिकाले सानो सहयोग, खाली कुर्सी र अनुमति माग्न सक्छु।',
    },
    {
      en: 'Offer a hand naturally ("Soll ich kurz helfen?") instead of stiff textbook phrasing.',
      ne: 'किताबी शैली होइन, सहज तरिकाले ("Soll ich kurz helfen?") सघाउन अघि सर्न सक्छु।',
    },
    {
      en: 'Give warm German green-light replies like "Klar, mach ruhig!" and "Gar kein Problem!".',
      ne: '"Klar, mach ruhig!" र "Gar kein Problem!" जस्ता आत्मीय स्वीकृति दिन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi asks a stranger for a free café chair, jumps in to help Jonas carry a heavy grocery crate up the stairs, and swaps everyday favors with Lena in their WG using softening "mal" and "kurz".',
    ne: 'लक्ष्मी क्याफेमा खाली कुर्सी माग्छिन्, भर्याङमा भारी बोकेका जोनासलाई सघाउन अघि सर्छिन्, अनि WG मा लेनासँग "mal" र "kurz" लगाएर मिठो तरिकाले सानो अनुरोध र अनुमति साटासाट गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Is this chair taken?',
        ne: 'यो कुर्सी खाली छ?',
      },
      setting: {
        en: 'Crowded Köln café — polite "Sie" with a stranger.',
        ne: 'भिडभाड भएको कोलोनको क्याफेमा — अपरिचितसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'favor-empty-chair',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, ist der Stuhl hier noch frei?',
          spoken: 'Entschuldigung, ist hier noch frei?',
          en: 'Excuse me, is this chair still free?',
          ne: 'माफ गर्नुहोला, यो कुर्सी खाली छ?',
          focus: ['ist der Stuhl', 'noch frei'],
        },
        {
          id: 'd1-2',
          speaker: 'schmidt',
          de: 'Ja, klar! Setzen Sie sich ruhig.',
          en: 'Yes, of course! Feel free to sit down.',
          ne: 'हजुर, खाली छ! ल आरामले बस्नुहोस् न।',
          focus: ['ruhig'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Super, vielen Dank! Darf ich mal kurz vorbei?',
          en: 'Great, thank you so much! May I squeeze past real quick?',
          ne: 'राम्रो, धेरै धन्यवाद! एकछिन यताबाट जान मिल्छ?',
          focus: ['Darf ich', 'mal kurz'],
        },
        {
          id: 'd1-4',
          speaker: 'schmidt',
          de: 'Natürlich, gar kein Problem!',
          en: 'Of course, no problem at all!',
          ne: 'भइहाल्छ नि, केही समस्या छैन!',
          focus: ['gar kein Problem!'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Könnten Sie mir kurz die Karte reichen?',
          en: 'Could you quickly hand me the menu?',
          ne: 'मेनु एकछिन यता दिनुहुन्छ कि?',
          focus: ['Könnten Sie', 'kurz'],
        },
        {
          id: 'd1-6',
          speaker: 'schmidt',
          de: 'Aber gern — bitte schön!',
          en: 'With pleasure — here you go!',
          ne: 'खुसीसाथ — लिनुहोस्!',
          focus: ['Aber gern'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Want a hand with that?',
        ne: 'म सघाइदिऊँ?',
      },
      setting: {
        en: 'Building stairwell — casual "du" helping Jonas with groceries.',
        ne: 'घरको भर्याङमा — सामान बोकेका जोनाससँग सहज "du"।',
      },
      register: 'informal',
      scene: 'offer-carry-box',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Oh, die Kiste sieht schwer aus! Soll ich kurz helfen?',
          spoken: 'Die Kiste sieht schwer aus! Soll ich kurz anpacken?',
          en: 'Oh, that crate looks heavy! Want me to help for a sec?',
          ne: 'ओहो, त्यो क्रेट निकै भारी देखिन्छ! म एकछिन सघाइदिऊँ?',
          focus: ['schwer', 'Soll ich kurz helfen?'],
        },
        {
          id: 'd2-2',
          speaker: 'jonas',
          de: 'Mega lieb, danke! Kannst du kurz die Tür aufhalten?',
          en: 'Super sweet of you, thanks! Can you hold the door real quick?',
          ne: 'कति जाति, धन्यवाद! ढोका एकछिन समातिदिन्छौ?',
          focus: ['Mega lieb', 'kurz'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Klar, mach\' ich! Soll ich die andere Tüte tragen?',
          en: 'Sure, on it! Should I carry the other bag?',
          ne: 'हुन्छ, समातिहालेँ! अर्को झोला म बोकिदिऊँ?',
          focus: ['mach\' ich', 'tragen'],
        },
        {
          id: 'd2-4',
          speaker: 'jonas',
          de: 'Wenn es dir nichts ausmacht — sehr gern!',
          en: 'If you don\'t mind — yes please!',
          ne: 'तिमीलाई गाह्रो हुँदैन भने — धेरै राम्रो!',
          focus: ['sehr gern!'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Kein Ding! Wohin soll die Tüte?',
          en: 'No biggie! Where should the bag go?',
          ne: 'केही छैन! झोला कहाँ राख्ने?',
          focus: ['Kein Ding!'],
        },
        {
          id: 'd2-6',
          speaker: 'jonas',
          de: 'Einfach hier in die Küche. Du hast was gut bei mir!',
          en: 'Just right here in the kitchen. I owe you one!',
          ne: 'यहीँ भान्सामा राख्देऊ। म तिमीलाई पछि यसको पैँचो तिर्छु है!',
          focus: ['gut bei mir'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Small favors at home',
        ne: 'घरमा सानो अनुरोध र अनुमति',
      },
      setting: {
        en: 'Living room in the WG — warm everyday "du" with Lena.',
        ne: 'WG को बैठक कोठामा — लेनासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'home-living',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Hey Lena, stört\'s dich, wenn ich kurz lüfte?',
          en: 'Hey Lena, do you mind if I air out the room for a sec?',
          ne: 'हे लेना, मैले एकछिन झ्याल खोलेँ भने तिमीलाई अप्ठ्यारो त पर्दैन?',
          focus: ['stört\'s dich', 'kurz'],
        },
        {
          id: 'd3-2',
          speaker: 'lena',
          de: 'Gar nicht, mach ruhig! Hier drin ist es eh stickig.',
          en: 'Not at all, go right ahead! It\'s stuffy in here anyway.',
          ne: 'अहँ पर्दैन, खोल न! भित्र त्यत्तिकै गुम्सिएको छ।',
          focus: ['mach ruhig!'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Und noch ein kleiner Gefallen: Kannst du mir dein Ladekabel leihen?',
          en: 'And one more small favor: can you lend me your charger?',
          ne: 'अनि अर्को सानो सहयोग: तिम्रो चार्जर एकछिन दिन मिल्छ?',
          focus: ['Gefallen'],
        },
        {
          id: 'd3-4',
          speaker: 'lena',
          de: 'Na klar, liegt auf dem Tisch. Nimm\'s dir einfach!',
          en: 'Of course, it\'s on the table. Just grab it!',
          ne: 'अँ छ, टेबुलमै छ। लिइहाल न!',
          focus: ['Na klar', 'Nimm\'s'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Danke dir! Darf ich das bis heute Abend behalten?',
          en: 'Thanks! May I keep it until tonight?',
          ne: 'धन्यवाद! यो बेलुकासम्म राख्न मिल्छ?',
          focus: ['Darf ich'],
        },
        {
          id: 'd3-6',
          speaker: 'lena',
          de: 'Ja sicher, kein Stress!',
          en: 'Yeah for sure, no rush!',
          ne: 'अँ नि, आरामले राख!',
          focus: ['kein Stress!'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-05-p-1',
      de: 'Entschuldigung, ist hier noch frei?',
      register: 'neutral',
      en: 'Excuse me, is this seat still free?',
      ne: 'माफ गर्नुहोला, यो सिट खाली छ?',
      note: {
        en: 'Essential on trains, in cafés, and in lecture halls.',
        ne: 'रेल, क्याफे र क्लासमा सिट सोध्न सधैं काम लाग्छ।',
      },
    },
    {
      id: 'sf-05-p-2',
      de: 'Darf ich mal kurz vorbei?',
      spoken: 'Sorry, kurz vorbei!',
      register: 'neutral',
      en: 'May I squeeze past for a second?',
      ne: 'एकछिन यताबाट जान मिल्छ?',
      note: {
        en: 'Super polite way to get through a crowded bus, supermarket aisle, or café.',
        ne: 'भिडभाडको बस, सुपरमार्केट वा क्याफेमा बाटो माग्ने मिठो तरिका।',
      },
    },
    {
      id: 'sf-05-p-3',
      de: 'Könntest du mir kurz helfen?',
      spoken: 'Kannst du mir mal kurz helfen?',
      register: 'informal',
      en: 'Could you help me for a sec?',
      ne: 'मलाई एकछिन सघाइदिन्छौ?',
      note: {
        en: 'Adding "kurz" or "mal" makes any request feel tiny and friendly.',
        ne: '"kurz" वा "mal" थप्दा सहयोग मागेको कुरा हल्का र मिठो सुनिन्छ।',
      },
    },
    {
      id: 'sf-05-p-4',
      de: 'Könnten Sie mal kurz das Fenster aufmachen?',
      register: 'formal',
      en: 'Could you quickly open the window?',
      ne: 'एकछिन झ्याल खोलिदिनुहुन्छ कि?',
      note: {
        en: '"Könnten" + "mal kurz" is peak warm formal German.',
        ne: '"Könnten" अनि "mal kurz" जोड्दा औपचारिक अनुरोध एकदमै शिष्ट र नरम बन्छ।',
      },
    },
    {
      id: 'sf-05-p-5',
      de: 'Stört\'s dich, wenn ich kurz lüfte?',
      spoken: 'Stört\'s dich, wenn ich das Fenster aufmache?',
      register: 'informal',
      en: 'Do you mind if I open the window for a sec?',
      ne: 'मैले एकछिन झ्याल खोलेँ भने अप्ठ्यारो त पर्दैन?',
      note: {
        en: 'A golden WG and office phrase — Germans love fresh air ("lüften")!',
        ne: 'WG र अफिसमा धेरै चल्ने वाक्य — जर्मनहरूलाई बेलाबेला झ्याल खोलेर ताजा हावा चलाउन ("lüften") मन पर्छ।',
      },
    },
    {
      id: 'sf-05-p-6',
      de: 'Kannst du mir kurz einen Gefallen tun?',
      register: 'informal',
      en: 'Can you do me a quick favor?',
      ne: 'मेरो एउटा सानो काम गरिदिन्छौ?',
      note: {
        en: 'Sets up a small everyday favor smoothly with friends or roommates.',
        ne: 'साथी वा रुममेटसँग सानो सहयोग माग्नुअघि कुरा खोल्ने सहज तरिका।',
      },
    },
    {
      id: 'sf-05-p-7',
      de: 'Soll ich kurz helfen?',
      spoken: 'Soll ich mal mit anpacken?',
      register: 'informal',
      en: 'Want me to help out / pitch in?',
      ne: 'म एकछिन सघाइदिऊँ?',
      note: {
        en: '"mit anpacken" literally means grabbing hold together — super warm and natural!',
        ne: '"mit anpacken" भनेको सँगै हात लगाउनु — भारी बोक्दा वा सार्दा एकदम आत्मीय सुनिन्छ।',
      },
    },
    {
      id: 'sf-05-p-8',
      de: 'Soll ich dir das kurz halten?',
      register: 'informal',
      en: 'Want me to hold that for a sec?',
      ne: 'यो एकछिन म समातिदिऊँ?',
      note: {
        en: 'Handy when a friend is unlocking a door or digging for keys.',
        ne: 'साथीले साँचो खोज्दा वा ढोका खोल्दा झोला समातिदिन एकदम काम लाग्छ।',
      },
    },
    {
      id: 'sf-05-p-9',
      de: 'Klar, mach ruhig!',
      spoken: 'Na klar, mach ruhig!',
      register: 'informal',
      en: 'Sure, go right ahead!',
      ne: 'अँ, मजाले गर न!',
      note: {
        en: 'Warm green-light reply — "ruhig" here means "feel completely free!".',
        ne: 'खुसीसाथ अनुमति दिने तरिका — यहाँ "ruhig" को अर्थ "धक नमानी गर!" हुन्छ।',
      },
    },
    {
      id: 'sf-05-p-10',
      de: 'Gar kein Problem!',
      spoken: 'Kein Ding!',
      register: 'informal',
      en: 'No problem at all! / No biggie!',
      ne: 'केही समस्या छैन! / सामान्य कुरा हो!',
      note: {
        en: 'Breezy everyday reassurance after doing someone a favor.',
        ne: 'कसैलाई सघाएपछि वा सानो अनुरोध मान्दा भनिने सहज वाक्य।',
      },
    },
    {
      id: 'sf-05-p-11',
      de: 'Nehmen Sie ruhig Platz!',
      register: 'formal',
      en: 'Please, feel free to have a seat!',
      ne: 'आरामले बस्नुहोस् न!',
      note: {
        en: 'Polite Sie version of using "ruhig" to welcome someone warmly.',
        ne: 'औपचारिक "Sie" मा "ruhig" लगाएर आत्मीय स्वागत गर्ने तरिका।',
      },
    },
    {
      id: 'sf-05-p-12',
      de: 'Mega lieb, danke!',
      spoken: 'Voll lieb von dir, danke!',
      register: 'informal',
      en: 'So sweet of you, thanks!',
      ne: 'कति जाति, धन्यवाद!',
      note: {
        en: 'Warm everyday German way to appreciate a friend\'s help.',
        ne: 'साथीले सघाउँदा मनदेखि धन्यवाद दिने युवाहरूको मिठो तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: '"mal" and "kurz" work like Nepali "एकछिन" and "...दिनु न"',
        ne: '"mal" र "kurz" ठ्याक्कै नेपालीको "एकछिन" र "...दिनु न" जस्तै हुन्',
      },
      body: {
        en: 'In Nepali, "ढोका समात्नुहोस्" sounds blunt, so you soften it to "एकछिन ढोका समातिदिनुहोस् न". German works the exact same way! Dropping "mal" or "kurz" into a request shrinks it instantly so it sounds warm and effortless instead of bossy.',
        ne: 'नेपालीमा "ढोका समात्नुहोस्" भन्दा कडा सुनिन्छ, त्यसैले हामी "एकछिन ढोका समातिदिनुहोस् न" भन्छौँ। जर्मनमा पनि ठ्याक्कै त्यस्तै हो! अनुरोधमा "mal" वा "kurz" थप्दा आदेशजस्तो नसुनिई एकदम नरम र मिठो बन्छ।',
      },
      examples: [
        {
          de: 'Kannst du mir mal kurz helfen?',
          en: 'Can you help me out for just a sec?',
          ne: 'मलाई एकछिन सघाइदिन्छौ न?',
        },
        {
          de: 'Darf ich mal kurz vorbei?',
          en: 'May I just squeeze past?',
          ne: 'एकछिन यताबाट जान मिल्छ?',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: '"Mach ruhig!" does NOT mean "Be quiet!"',
        ne: '"Mach ruhig!" को अर्थ "चुप लाग" होइन!',
      },
      body: {
        en: 'As an adjective, "ruhig" means calm or quiet. Inside permission replies like "Mach ruhig!" or "Nehmen Sie ruhig mit!", it flips into a warm reassurance meaning "Go right ahead, don\'t hesitate!".',
        ne: '"ruhig" को सामान्य अर्थ शान्त हुन्छ। तर कसैलाई अनुमति दिँदा "Mach ruhig!" वा "Nehmen Sie ruhig mit!" भन्यो भने यसको अर्थ "धक नमानी मजाले गर / लैजानुहोस्!" हुन्छ।',
      },
      examples: [
        {
          de: 'Klar, mach ruhig das Fenster auf!',
          en: 'Sure, go right ahead and open the window!',
          ne: 'अँ, धक नमानी झ्याल खोल न!',
        },
        {
          de: 'Bedien dich ruhig!',
          en: 'Go ahead, help yourself!',
          ne: 'धक नमानी आफैँ लिनू है!',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Offer help with "Soll ich...?", not stiff textbook phrases',
        ne: 'सघाउनुपर्दा किताबी वाक्य होइन, "Soll ich...?" भन्नुहोस्',
      },
      body: {
        en: 'Skip robotic "Kann ich Ihnen behilflich sein?" with friends or neighbors. Real people jump in with "Soll ich kurz helfen?", "Soll ich dir das tragen?", or "Soll ich mal mit anpacken?" — active, practical, and warm.',
        ne: 'साथी वा छिमेकीसँग "Kann ich Ihnen behilflich sein?" जस्तो कडा किताबी वाक्य कसैले बोल्दैन। वास्तविक बोलचालमा "Soll ich kurz helfen?", "Soll ich dir das tragen?" वा "Soll ich mal mit anpacken?" भन्दा धेरै आत्मीय सुनिन्छ।',
      },
      examples: [
        {
          de: 'Soll ich dir die Kiste mit hochtragen?',
          en: 'Want me to help carry the crate up?',
          ne: 'त्यो क्रेट माथि लैजान म सघाइदिऊँ?',
        },
        {
          de: 'Soll ich kurz die Tür aufhalten?',
          en: 'Want me to hold the door for a sec?',
          ne: 'म एकछिन ढोका समातिदिऊँ?',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Können Sie bitte das Fenster öffnen?',
      spoken: 'Könnten Sie mal kurz das Fenster aufmachen?',
      note: {
        en: 'Adding "mal kurz" and "Könnten" softens a request immediately from robotic to warm.',
        ne: '"Könnten" र "mal kurz" थप्नासाथ अनुरोध कडा नसुनिई एकदम नरम र मिठो बन्छ।',
      },
    },
    {
      textbook: 'Ja, selbstverständlich darfst du das.',
      spoken: 'Na klar, mach ruhig!',
      note: {
        en: '"Mach ruhig!" literally says "do it calmly" and means "go right ahead, feel free!" (formal: "Klar, machen Sie ruhig!").',
        ne: '"Mach ruhig!" को खास भाव "धक नमानी मजाले गर!" भन्ने हुन्छ (औपचारिक: "Klar, machen Sie ruhig!")।',
      },
    },
    {
      textbook: 'Kann ich Ihnen behilflich sein?',
      spoken: 'Soll ich kurz helfen?',
      note: {
        en: 'Real people use "Soll ich kurz helfen?" or "Soll ich mal mit anpacken?" rather than stiff "behilflich sein".',
        ne: 'दैनिक जीवनमा किताबी "behilflich sein" होइन, सहज "Soll ich kurz helfen?" वा "Soll ich mal mit anpacken?" बोलिन्छ।',
      },
    },
    {
      textbook: 'Entschuldigen Sie, dürfte ich hier durchgehen?',
      spoken: 'Darf ich mal kurz vorbei?',
      note: {
        en: 'Fast, polite, and what you\'ll hear every single day on trains and in aisles (or brisk "Sorry, kurz vorbei!").',
        ne: 'रेल, बस र पसलको बाटोमा दिनहुँ सुनिने छिटो र शिष्ट तरिका यही हो (हतारमा "Sorry, kurz vorbei!" पनि चल्छ)।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-05-v-1',
      de: 'Stuhl',
      article: 'der',
      plural: 'die Stühle',
      pos: 'noun',
      en: 'chair',
      ne: 'कुर्सी',
      example: {
        de: 'Ist der Stuhl da drüben noch frei?',
        en: 'Is that chair over there still free?',
        ne: 'ऊ त्यताको कुर्सी खाली छ?',
      },
    },
    {
      id: 'sf-05-v-2',
      de: 'Fenster',
      article: 'das',
      plural: 'die Fenster',
      pos: 'noun',
      en: 'window',
      ne: 'झ्याल',
      example: {
        de: 'Darf ich kurz das Fenster aufmachen?',
        en: 'May I quickly open the window?',
        ne: 'म एकछिन झ्याल खोल्न मिल्छ?',
      },
    },
    {
      id: 'sf-05-v-3',
      de: 'Kiste',
      article: 'die',
      plural: 'die Kisten',
      pos: 'noun',
      en: 'crate / box',
      ne: 'क्रेट / बाकस',
      example: {
        de: 'Die Kiste mit den Flaschen ist echt schwer.',
        en: 'The crate of bottles is really heavy.',
        ne: 'बोतलहरू भएको यो क्रेट साँच्चै भारी छ।',
      },
    },
    {
      id: 'sf-05-v-4',
      de: 'Hilfe',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'help',
      ne: 'सहयोग / मद्दत',
      example: {
        de: 'Vielen Dank für deine schnelle Hilfe!',
        en: 'Thanks so much for your quick help!',
        ne: 'तिमीले तुरुन्तै सघाएकोमा धेरै धन्यवाद!',
      },
    },
    {
      id: 'sf-05-v-5',
      de: 'Gefallen',
      article: 'der',
      plural: 'die Gefallen',
      pos: 'noun',
      en: 'favor',
      ne: 'सानो सहयोग / गुन',
      example: {
        de: 'Kannst du mir einen kleinen Gefallen tun?',
        en: 'Can you do me a small favor?',
        ne: 'मेरो एउटा सानो काम गरिदिन्छौ?',
      },
    },
    {
      id: 'sf-05-v-6',
      de: 'frei',
      pos: 'adj',
      en: 'free / available',
      ne: 'खाली / उपलब्ध',
      example: {
        de: 'Entschuldigung, ist der Platz noch frei?',
        en: 'Excuse me, is this seat still free?',
        ne: 'माफ गर्नुहोला, यो सिट खाली छ?',
      },
    },
    {
      id: 'sf-05-v-7',
      de: 'schwer',
      pos: 'adj',
      en: 'heavy (or difficult)',
      ne: 'भारी (वा गाह्रो)',
      example: {
        de: 'Deine Tasche sieht total schwer aus!',
        en: 'Your bag looks super heavy!',
        ne: 'तिम्रो झोला एकदम भारी देखिन्छ!',
      },
    },
    {
      id: 'sf-05-v-8',
      de: 'ruhig',
      pos: 'adv',
      en: 'feel free / go ahead (also: calm)',
      ne: 'धक नमानी / आरामले (र शान्त)',
      example: {
        de: 'Nimm dir ruhig noch einen Kaffee!',
        en: 'Feel free to grab another coffee!',
        ne: 'धक नमानी अर्को कफी पनि लिऊ है!',
      },
    },
    {
      id: 'sf-05-v-9',
      de: 'dürfen',
      pos: 'verb',
      en: 'may / to be allowed to',
      ne: 'अनुमति पाउनु / मिल्नु',
      example: {
        de: 'Hier dürfen wir das Fenster einfach aufmachen.',
        en: 'Here we\'re allowed to just open the window.',
        ne: 'हामी यहाँ मजाले झ्याल खोल्न पाउँछौँ।',
      },
    },
    {
      id: 'sf-05-v-10',
      de: 'helfen',
      pos: 'verb',
      en: 'to help',
      ne: 'सघाउनु / मद्दत गर्नु',
      example: {
        de: 'Soll ich dir kurz beim Tragen helfen?',
        en: 'Want me to help you carry that for a sec?',
        ne: 'बोक्नको लागि म एकछिन सघाइदिऊँ?',
      },
    },
    {
      id: 'sf-05-v-11',
      de: 'tragen',
      pos: 'verb',
      en: 'to carry',
      ne: 'बोक्नु',
      example: {
        de: 'Ich kann die andere Tüte gern tragen.',
        en: 'I\'m happy to carry the other bag.',
        ne: 'अर्को झोला म खुसीसाथ बोक्न सक्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You spot an empty chair next to Herr Schmidt in a crowded café. Ask politely if it\'s free.',
        ne: 'भिड भएको क्याफेमा हेर श्मिटको छेउमा खाली कुर्सी देख्नुभयो। शिष्टतापूर्वक खाली छ कि भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Guten Tag! Ja, bitte?', speaker: 'schmidt' },
      model: { de: 'Entschuldigung, ist der Stuhl hier noch frei?', speaker: 'lakshmi' },
      explain: {
        en: '"Entschuldigung, ist ... noch frei?" is the everyday gold standard in cafés and trains.',
        ne: 'क्याफे र रेलमा सिट वा कुर्सी सोध्ने सबैभन्दा मिठो र चलनचल्तीको वाक्य यही हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks to borrow your pen for a moment. Give him a warm German green light.',
        ne: 'जोनास एकछिन तपाईंको कलम माग्छन्। आत्मीय तरिकाले "मजाले लेऊ" भनिदिनुहोस्।',
      },
      cue: { de: 'Kann ich mir mal kurz deinen Stift leihen?', speaker: 'jonas' },
      model: { de: 'Klar, nimm ruhig! Gar kein Problem.', speaker: 'lakshmi' },
      explain: {
        en: '"Klar, nimm ruhig!" tells your friend "go right ahead, take it — don\'t hesitate!".',
        ne: '"Klar, nimm ruhig!" भन्दा धक नमानी मजाले लेऊ भन्ने आत्मीय भाव जान्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah is carrying two heavy grocery bags. Jump in and offer a hand naturally.',
        ne: 'हान्नाले दुइटा भारी झोला बोकेकी छन्। सहज तरिकाले सघाउन अघि सर्नुहोस्।',
      },
      cue: { de: 'Puh, die Einkäufe sind echt schwer heute!', speaker: 'hannah' },
      model: { de: 'Soll ich dir kurz helfen? Ich kann eine Tüte tragen!', speaker: 'lakshmi' },
      explain: {
        en: '"Soll ich dir kurz helfen?" sounds warm, active, and natural.',
        ne: '"Soll ich dir kurz helfen?" एकदम सहयोगी र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt realizes he\'s blocking the bus aisle. Reassure him and ask to slip past politely.',
        ne: 'बसको बाटोमा उभिएका हेर श्मिटले बाटो छेकियो कि भन्छन्। सहजै एकछिन जान मिल्छ भन्नुहोस्।',
      },
      cue: { de: 'Oh, entschuldigen Sie, stehe ich im Weg?', speaker: 'schmidt' },
      model: { de: 'Kein Problem! Darf ich mal kurz vorbei?', speaker: 'lakshmi' },
      explain: {
        en: '"Darf ich mal kurz vorbei?" with "mal kurz" softens squeezing past in tight spaces.',
        ne: '"mal kurz" राख्दा भिडभाडमा बाटो मागेको कुरा एकदम मिठो र हल्का सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks if she can crack the window open. Give a warm green light.',
        ne: 'लेनाले एकछिन झ्याल खोलूँ भनेर सोध्छिन्। खुसीसाथ अनुमति दिनुहोस्।',
      },
      cue: { de: 'Stört\'s dich, wenn ich kurz das Fenster aufmache?', speaker: 'lena' },
      model: { de: 'Gar nicht, mach ruhig! Frische Luft ist super.', speaker: 'lakshmi' },
      explain: {
        en: '"Gar nicht" directly answers "stört\'s dich?" ("not at all!"), followed by warm "mach ruhig!".',
        ne: '"Stört\'s dich?" को सिधा जवाफ "Gar nicht" (अहँ पर्दैन) दिएर "mach ruhig!" थप्दा गजब सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Add "mal" or "kurz" to your next three German requests aloud — even while rehearsing at home ("Darf ich mal kurz...?", "Könntest du kurz...?") — and answer one imaginary favor with "Klar, mach ruhig!".',
    ne: 'आफ्ना अर्का तीनवटा जर्मन अनुरोधमा "mal" वा "kurz" जोडेर ठूलो स्वरले अभ्यास गर्नुहोस्, अनि एउटा काल्पनिक अनुरोधको जवाफमा "Klar, mach ruhig!" भन्नुहोस्।',
  },
};
