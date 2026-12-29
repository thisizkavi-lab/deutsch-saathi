// Part I · Chapter 11 — Kochen, Einladen & wenn man kränkelt
export default {
  id: 'sf-11',
  level: 'I',
  unit: 'leben-zuhause',
  status: 'ready',
  scene: 'kitchen-cooking',
  title: {
    de: 'Kochen, Einladen & wenn man kränkelt',
    en: 'Cooking Together, Hosting, Diets & Everyday Colds',
    ne: 'खाना पकाउने, पाहुना बोलाउने र हल्का रुघाखोकी',
  },

  canDo: [
    {
      en: 'Describe Nepali dishes simply, check allergies and vegan needs, and cook together in German.',
      ne: 'नेपाली खानाको स्वाद सजिलै बुझाउन, एलर्जी वा भेगन कुरा सोध्न र सँगै पकाउन सक्छु।',
    },
    {
      en: 'Welcome friends at the door, share home basics, praise food, and turn down seconds warmly.',
      ne: 'साथीलाई घरमा स्वागत गर्न, खानाको तारिफ गर्न र पेट भरिएपछि मिठोसँग नाइँ भन्न सक्छु।',
    },
    {
      en: 'Talk about feeling wiped out, hay fever, sore muscles, or coming down with a cold.',
      ne: 'थकाइ, परागको एलर्जी (Heuschnupfen), जीउ दुखाइ वा हल्का रुघाखोकी लाग्दा सहजै बताउन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi hosts Jonas, Hannah, and Lena for homemade Nepali Momo in her Köln WG, checks nut allergies and vegan preferences, and welcomes guests warmly at the door with Wi-Fi and leftovers. A couple of days later, she checks in with Hannah when sore muscles and a mild cold slow her down.',
    ne: 'लक्ष्मीले कोलोनको आफ्नो WG मा जोनास, हान्ना र लेनालाई घरमै बनाएको नेपाली मःम खुवाउन बोलाएकी छिन् — एलर्जी र भेगन खानेकुरा मिलाउँदै, ढोकामा स्वागत गर्दै। दुई दिनपछि हल्का रुघाखोकी र जीउ दुखाइ हुँदा उनी हान्नासँग आराम गर्ने कुरा गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Momo night in the WG: cooking & explaining dishes',
        ne: 'WG मा मःम पकाउने र स्वाद बताउने',
      },
      setting: {
        en: 'Friday evening in Lakshmi’s WG kitchen — casual "du" with Jonas and Hannah.',
        ne: 'शुक्रबार साँझ लक्ष्मीको WG भान्सामा — जोनास र हान्नासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'kitchen-cooking',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Boah, es riecht hier mega gut! Was kochst du da genau?',
          en: 'Whoa, it smells amazing in here! What exactly are you cooking?',
          ne: 'वाउ, कस्तो मिठो बास्ना आयो! के पकाउँदै छौ तिमी?',
          focus: ['mega gut'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Nepalesische Momo — gedämpfte Teigtaschen mit würziger Tomatensoße.',
          en: 'Nepali Momo — steamed dumplings with a flavorful tomato sauce.',
          ne: 'नेपाली मःम — बाफमा पकाएको डम्पलिङ र मसलेदार गोलभेँडाको अचार।',
          focus: ['gedämpfte Teigtaschen', 'würziger'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Klingt richtig gut! Sind da Nüsse drin? Ich habe eine Nussallergie.',
          spoken: "Klingt super! Sind da Nüsse drin? Ich hab 'ne Nussallergie.",
          en: 'Sounds really good! Are there nuts in it? I have a nut allergy.',
          ne: 'एकदम गजब सुनियो! त्यसमा बदाम–काजु छ कि? मलाई नट्सको एलर्जी छ।',
          focus: ['Nussallergie'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Keine Sorge, null Nüsse — und komplett vegan heute!',
          en: 'No worries, zero nuts — and completely vegan today!',
          ne: 'ढुक्क होऊ, नट्स फिटिक्कै छैन — अनि आज पूरै भेगन छ!',
          focus: ['komplett vegan'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Hammer! Soll ich schon mal den Salat schnippeln?',
          en: 'Awesome! Should I start chopping the salad?',
          ne: 'बबाल! म अहिले नै सलाद काट्न थालूँ त?',
          focus: ['schon mal'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Ja gern! Die Tomaten liegen ganz unten im Kühlschrank.',
          en: 'Yes please! The tomatoes are right at the bottom of the fridge.',
          ne: 'हुन्छ नि! गोलभेँडा फ्रिजको सबैभन्दा तल छ।',
          focus: ['im Kühlschrank'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Hosting at home, potlucks & leftovers',
        ne: 'साथीलाई घरमा स्वागत र खानपान',
      },
      setting: {
        en: 'Lena arrives at the WG door with drinks — relaxed "du" at home.',
        ne: 'लेना ड्रिङ्क्स बोकेर WG को ढोकामा आइपुग्छिन् — घरको सहज "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: "Komm rein, Lena! Schuhe einfach aus, mach's dir bequem.",
          en: 'Come on in, Lena! Just kick your shoes off and make yourself at home.',
          ne: 'भित्र आऊ लेना! जुत्ता यतै खोल अनि आरामले बस।',
          focus: ['Schuhe einfach aus', "mach's dir bequem"],
        },
        {
          id: 'd2-2',
          speaker: 'lena',
          de: 'Danke! Ich hab uns Apfelschorle mitgebracht. Kann ich kurz ins Bad?',
          en: 'Thanks! I brought us apple spritzer. Can I quickly use the bathroom?',
          ne: 'धन्यवाद! मैले एप्पल सोर्ले ल्याइदिएकी छु। म एकछिन बाथरुम जाऊँ है?',
          focus: ['mitgebracht', 'kurz ins Bad'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Klar, zweite Tür links! Das WLAN-Passwort hängt am Kühlschrank.',
          en: 'Sure, second door on the left! The Wi-Fi password is on the fridge.',
          ne: 'हुन्छ, बायाँपट्टि दोस्रो ढोका! वाइफाइको पासवर्ड फ्रिजमा टाँसेको छ।',
          focus: ['WLAN-Passwort'],
        },
        {
          id: 'd2-4',
          speaker: 'lena',
          de: 'Mega, danke! Boah, die Momo schmecken echt krass gut!',
          en: 'Awesome, thanks! Whoa, these Momo taste seriously good!',
          ne: 'गजब, धन्यवाद! वाउ, यो मःम त साँच्चै कस्तो दामी मिठो छ!',
          focus: ['krass gut'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Freut mich! Willst du noch Nachschlag — oder soll ich dir was einpacken?',
          en: 'Glad you like them! Want seconds — or should I pack some for you?',
          ne: 'खुसी लाग्यो! अझै थप्ने कि म तिमीलाई अलि प्याक गरिदिऊँ?',
          focus: ['Nachschlag', 'einpacken'],
        },
        {
          id: 'd2-6',
          speaker: 'lena',
          de: "Ich bin pappsatt — aber 'ne kleine Dose für morgen, sehr gern!",
          en: 'I’m completely stuffed — though a small container for tomorrow, yes please!',
          ne: 'मेरो पेट त टन्न भरियो — तर भोलिको लागि सानो बट्टामा चाहिँ मज्जाले लान्छु!',
          focus: ['pappsatt'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Low energy, soreness, allergies & rest days',
        ne: 'थकाइ, जीउ दुखाइ र हल्का रुघाखोकी',
      },
      setting: {
        en: 'Sunday morning in the living room — Lakshmi sneezes and decides to take a rest day.',
        ne: 'आइतबार बिहान कोठामा — लक्ष्मी हाछ्युँ गर्छिन् र आज घरमै आराम गर्ने निर्णय गर्छिन्।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Gesundheit! Alles okay bei dir, oder wirst du krank?',
          en: 'Bless you! Everything okay with you, or are you getting sick?',
          ne: 'गेजुन्डहाइट! ठिक छौ नि, कि बिरामी हुन लाग्यौ?',
          focus: ['Gesundheit'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: "Danke! Gestern war's nur Heuschnupfen — heute bin ich komplett platt.",
          en: 'Thanks! Yesterday it was just hay fever — today I’m totally wiped out.',
          ne: 'धन्यवाद! हिजो त परागको एलर्जी (Heuschnupfen) मात्र थियो — आज चाहिँ पूरै थाकेकी छु।',
          focus: ['nur Heuschnupfen', 'komplett platt'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Oh nein! Vom Sport gestern oder brütest du was aus?',
          en: 'Oh no! From the workout yesterday, or are you coming down with something?',
          ne: 'ओहो! हिजोको एक्सरसाइजले हो कि रुघाखोकी लाग्न लागेको हो?',
          focus: ['brütest du was aus'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Beides, glaub ich: krasser Muskelkater und ein bisschen Halskratzen.',
          spoken: 'Beides, glaub ich: krasser Muskelkater und bisschen Halskratzen.',
          en: 'Both, I think: brutal sore muscles and a slightly scratchy throat.',
          ne: 'दुवै होला जस्तो छ: जीउ बेसरी दुखेको छ अनि घाँटी पनि अलि खसखस छ।',
          focus: ['Muskelkater'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Bleib heute lieber im Bett! Gute Besserung! Sag Bescheid, falls du was brauchst.',
          spoken: 'Bleib heut lieber im Bett! Gute Besserung! Sag Bescheid, falls du was brauchst.',
          en: 'Better stay in bed today! Get well soon! Let me know if you need anything.',
          ne: 'आज बरु ओछ्यानमै आराम गर! छिट्टै निको होऊ! केही चाहिए मलाई भन है।',
          focus: ['Gute Besserung'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Mach ich, danke dir! Wir holen den Kaffee einfach nächste Woche nach.',
          en: 'Will do, thank you! We’ll just catch up on coffee next week.',
          ne: 'हुन्छ, धन्यवाद! हामी अर्को हप्ता फेरि कफी खाँदै भेटौँला नि।',
          focus: ['holen', 'nach'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-11-p-1',
      de: "Komm rein, du kannst die Schuhe hier ausziehen — mach's dir bequem!",
      spoken: "Komm rein, Schuhe einfach aus — mach's dir bequem!",
      register: 'informal',
      en: 'Come on in, you can take your shoes off here — make yourself comfortable!',
      ne: 'भित्र आऊ, जुत्ता यतै खोल अनि आफ्नै घरजस्तै आरामले बस!',
      note: {
        en: 'The warmest standard welcome at a German apartment door.',
        ne: 'जर्मन घर वा WG को ढोकामा साथीलाई स्वागत गर्ने सबैभन्दा सहज तरिका।',
      },
    },
    {
      id: 'sf-11-p-2',
      de: 'Das WLAN-Passwort hängt am Kühlschrank.',
      register: 'neutral',
      en: 'The Wi-Fi password is on the fridge.',
      ne: 'वाइफाइको पासवर्ड फ्रिजमा टाँसेको छ।',
      note: {
        en: 'In Germany Wi-Fi is pronounced "Weh-lahn" (WLAN), rarely "Wi-Fi".',
        ne: 'जर्मनीमा वाइफाइलाई प्रायः "WLAN" (वे-लान) भनिन्छ।',
      },
    },
    {
      id: 'sf-11-p-3',
      de: 'Momo sind gedämpfte Teigtaschen aus Nepal — probier sie mal mit scharfer Soße!',
      register: 'informal',
      en: 'Momo are steamed dumplings from Nepal — try them with spicy sauce!',
      ne: 'मःम नेपालको बाफमा पकाएको डम्पलिङ हो — पिरो अचारसँग चाखेर हेर!',
      note: {
        en: 'A crisp one-sentence explanation that makes German friends instantly curious.',
        ne: 'जर्मन साथीलाई एकै वाक्यमा नेपाली खाना बुझाउने मिठो तरिका।',
      },
    },
    {
      id: 'sf-11-p-4',
      de: 'Verträgst du Nüsse oder bist du gegen irgendwas allergisch?',
      register: 'informal',
      en: 'Are you okay with nuts, or are you allergic to anything?',
      ne: 'तिमीलाई नट्स पच्छ कि कुनै खानेकुराको एलर्जी छ?',
      note: {
        en: '"Vertragen" is the natural everyday verb for tolerating foods.',
        ne: 'खाना पच्ने वा मिल्ने कुरा सोध्न "vertragen" एकदम चल्तीको शब्द हो।',
      },
    },
    {
      id: 'sf-11-p-5',
      de: 'Ist das laktosefrei oder vegan?',
      register: 'neutral',
      en: 'Is that lactose-free or vegan?',
      ne: 'यो दूध नभएको (ल्याक्टोज-फ्री) हो कि भेगन हो?',
      note: {
        en: 'Useful both when hosting friends and checking labels or menus.',
        ne: 'पाहुनालाई पकाउँदा र बाहिर खाँदा दुवै बेला काम लाग्छ।',
      },
    },
    {
      id: 'sf-11-p-6',
      de: 'Ich geh mal kurz ins Bad.',
      spoken: 'Bin mal kurz im Bad.',
      register: 'informal',
      en: 'I’m just popping to the bathroom.',
      ne: 'म एकछिन बाथरुम गएर आउँछु।',
      note: {
        en: 'At home say "ins Bad"; in cafés or restaurants ask "Wo sind die Toiletten?".',
        ne: 'घरमा "ins Bad" भनिन्छ, तर क्याफे वा रेस्टुरेन्टमा "Wo sind die Toiletten?" सोध्नुपर्छ।',
      },
    },
    {
      id: 'sf-11-p-7',
      de: 'Guten Appetit!',
      spoken: 'Guten!',
      register: 'neutral',
      en: 'Enjoy your meal!',
      ne: 'मिठोसँग खानुहोस् / खाऊ!',
      note: {
        en: 'Wait until everyone is seated and says "Guten Appetit!" before digging in — reply with "Danke, dir auch!" or "Gleichfalls!".',
        ne: 'सबैजना टेबलमा बसेर "Guten Appetit!" भनेपछि मात्र खान सुरु गर्ने चलन छ — जवाफमा "Danke, dir auch!" वा "Gleichfalls!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-11-p-8',
      de: 'Mega lecker! Schmeckt echt krass gut!',
      register: 'informal',
      en: 'So delicious! Tastes seriously good!',
      ne: 'एकदमै मिठो! साँच्चै गजब स्वाद छ!',
      note: {
        en: 'Everyday young-adult praise — way livelier than textbook "Es schmeckt mir sehr gut".',
        ne: 'युवाहरूबीच खानाको तारिफ गर्दा किताबको वाक्यभन्दा यही धेरै सुनिन्छ।',
      },
    },
    {
      id: 'sf-11-p-9',
      de: 'Danke, war mega lecker, aber ich bin echt pappsatt!',
      register: 'informal',
      en: 'Thanks, that was amazing, but I’m completely stuffed!',
      ne: 'धन्यवाद, एकदम मिठो थियो, तर मेरो पेट टन्न भरियो!',
      note: {
        en: 'Reassures the host you loved the food while clearly declining seconds.',
        ne: 'खाना मन पर्यो भनेर देखाउँदै थप खाना नलिने मिठो तरिका।',
      },
    },
    {
      id: 'sf-11-p-10',
      de: 'Keine Sorge, nur Heuschnupfen!',
      register: 'neutral',
      en: 'Don’t worry, just hay fever!',
      ne: 'नआत्तिनू, धूलो–परागको एलर्जी मात्र हो!',
      note: {
        en: 'Handy line whenever you sneeze in spring so nobody worries you’re contagious.',
        ne: 'वसन्तमा हाछ्युँ आउँदा अरूलाई सर्ने रुघा होइन भनेर ढुक्क बनाउने वाक्य।',
      },
    },
    {
      id: 'sf-11-p-11',
      de: 'Ich glaube, ich brüte eine Erkältung aus — ich bleibe heute lieber im Bett.',
      spoken: "Mich hat's glaub ich erwischt — ich bleib heut im Bett.",
      register: 'informal',
      en: 'I think I’m coming down with a cold — I’d rather stay in bed today.',
      ne: 'मलाई रुघाखोकी लाग्न लागेजस्तो छ — आज बरु ओछ्यानमै आराम गर्छु।',
      note: {
        en: '"Etwas ausbrüten" literally means "to hatch something" = coming down with a bug.',
        ne: '"Etwas ausbrüten" भन्नाले हल्का बिरामी पर्न लागेको जस्तो लाग्नु बुझिन्छ।',
      },
    },
    {
      id: 'sf-11-p-12',
      de: 'Gute Besserung! Ruh dich richtig aus.',
      register: 'informal',
      en: 'Get well soon! Get plenty of rest.',
      ne: 'छिट्टै निको होऊ! मज्जाले आराम गर।',
      note: {
        en: 'Say this whenever someone mentions feeling under the weather.',
        ne: 'कोही हल्का सन्चो नभएको सुन्दा सधैं भनिने न्यानो वाक्य।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Shoes off like Nepal — but saying "I’m full" only takes once',
        ne: 'नेपालजस्तै जुत्ता बाहिर, तर "पुग्यो" एकैचोटिमा मान्छन्',
      },
      body: {
        en: 'Good news from Kathmandu: taking your shoes off in someone’s apartment feels just like home — many Germans even keep guest slippers (Hausschuhe) by the door. One big difference at the table: in Nepal hosts keep insisting you take more, whereas in Germany one warm "Danke, ich bin echt pappsatt!" is taken at face value right away.',
        ne: 'नेपालमा जस्तै जर्मनीमा पनि घरभित्र पस्दा जुत्ता ढोकामै खोल्ने चलन छ, धेरैले पाहुनाका लागि चप्पल (Hausschuhe) पनि राख्छन्। तर टेबलमा एउटा फरक छ: नेपालमा जस्तो बारम्बार कर गरिँदैन — एकचोटि मिठोसँग "Danke, ich bin echt pappsatt!" भनेपछि तुरुन्तै मान्छन्।',
      },
      examples: [
        {
          de: 'Soll ich die Schuhe hier ausziehen?',
          en: 'Should I take my shoes off here?',
          ne: 'जुत्ता यतै खोलूँ?',
        },
        {
          de: 'Danke, war mega lecker, aber ich bin echt pappsatt!',
          en: 'Thanks, it was delicious, but I’m totally full!',
          ne: 'धन्यवाद, एकदम मिठो थियो, तर पेट टन्न भरियो!',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: '"Ins Bad" at home vs. "die Toiletten" in public',
        ne: 'घरमा "ins Bad", बाहिर "die Toiletten"',
      },
      body: {
        en: 'When visiting a friend’s WG or apartment, Germans casually say "Ich geh mal kurz ins Bad" (to the bathroom). Out in a café, restaurant, or museum, switch to "Entschuldigung, wo sind die Toiletten?" — nobody says "Bad" in public places.',
        ne: 'साथीको घर वा WG मा हुँदा "Ich geh mal kurz ins Bad" भन्नु स्वाभाविक सुनिन्छ। क्याफे, रेस्टुरेन्ट वा बाहिर कतै हुँदा चाहिँ "Entschuldigung, wo sind die Toiletten?" भन्नुपर्छ।',
      },
      examples: [
        {
          de: 'Kann ich mal kurz ins Bad?',
          en: 'Can I quickly use your bathroom? (at someone’s home)',
          ne: 'म एकछिन बाथरुम जाऊँ? (घरमा)',
        },
        {
          de: 'Entschuldigung, wo sind denn die Toiletten?',
          en: 'Excuse me, where are the restrooms? (in public)',
          ne: 'माफ गर्नुहोस्, ट्वाइलेट कता छ? (बाहिर पसल/क्याफेमा)',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Talking about food & allergies without getting stuck',
        ne: 'खानाको स्वाद र एलर्जी सजिलै बताउने तरिका',
      },
      body: {
        en: 'Germans love hearing about Nepali food, and they also take allergies and vegan diets seriously. Keep a simple 3-part toolkit ready: what it is ("gedämpfte Teigtaschen"), how it tastes ("würzig", "mild", "scharf"), and what is or isn’t inside ("ohne Nüsse", "vegan", "laktosefrei").',
        ne: 'जर्मन साथीहरूलाई नेपाली खानाबारे सुन्न खुब रमाइलो लाग्छ, र खानपान अनि एलर्जीमा उनीहरू एकदमै सचेत हुन्छन्। तीन कुरा जानिराखे पुग्छ: के हो ("gedämpfte Teigtaschen"), कस्तो स्वाद छ ("würzig", "mild", "scharf"), र के छ/छैन ("ohne Nüsse", "vegan", "laktosefrei")।',
      },
      examples: [
        {
          de: 'Das ist schön würzig, aber nicht zu scharf.',
          en: 'It’s nicely spiced, but not too hot.',
          ne: 'यो राम्ररी मसला हालेको छ, तर धेरै पिरो छैन।',
        },
        {
          de: 'Ich vertrage keine Milch — hast du Hafermilch da?',
          en: 'I don’t tolerate dairy — do you have oat milk?',
          ne: 'मलाई दूध पच्दैन — ओट्सको दूध छ कि?',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich bin sehr müde und habe großen Hunger.',
      spoken: "Ich bin komplett platt und hab 'nen Riesenhunger.",
      note: {
        en: '"Platt sein" (wiped out) and "Riesenhunger" are everyday spoken staples.',
        ne: 'एकदम थाक्दा "platt" र बेसरी भोक लाग्दा "Riesenhunger" दिनदिनै बोलिन्छ।',
      },
    },
    {
      textbook: 'Ich habe genug gegessen, danke.',
      spoken: 'Ich bin pappsatt, danke — aber es war mega!',
      note: {
        en: 'Warmly lets the host know you loved it while firmly declining seconds.',
        ne: 'खाना दामी थियो भनेर तारिफ गर्दै अझै नथप्ने सहज वाक्य।',
      },
    },
    {
      textbook: 'Ich glaube, ich werde krank.',
      spoken: 'Ich glaub, ich brüte was aus.',
      note: {
        en: '"Etwas ausbrüten" = coming down with something; once a cold hits, Germans also say "Mich hat’s erwischt!".',
        ne: 'हल्का सन्चो नहुन लाग्दा "ich brüte was aus" र रुघा लागिसकेपछि "Mich hat’s erwischt!" भनिन्छ।',
      },
    },
    {
      textbook: 'Darf ich bitte Ihr Badezimmer benutzen?',
      spoken: 'Ich geh mal kurz ins Bad, okay?',
      note: {
        en: 'At a friend’s place, short and relaxed sounds much more natural.',
        ne: 'साथीको घरमा औपचारिक वाक्यभन्दा छोटो र सहज तरिका नै राम्रो सुनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-11-v-1',
      de: 'Zutat',
      article: 'die',
      plural: 'die Zutaten',
      pos: 'noun',
      en: 'ingredient',
      ne: 'सामग्री (पकाउने चिज)',
      example: {
        de: 'Alle Zutaten für die Momo liegen schon auf dem Tisch.',
        en: 'All the ingredients for the Momo are already on the table.',
        ne: 'मःम बनाउने सबै सामग्री टेबलमा राखिसकिएको छ।',
      },
    },
    {
      id: 'sf-11-v-2',
      de: 'Kühlschrank',
      article: 'der',
      plural: 'die Kühlschränke',
      pos: 'noun',
      en: 'fridge, refrigerator',
      ne: 'फ्रिज',
      example: {
        de: 'Das WLAN-Passwort klebt bei uns direkt am Kühlschrank.',
        en: 'Our Wi-Fi password is stuck right on the fridge.',
        ne: 'हाम्रो वाइफाइको पासवर्ड सिधै फ्रिजमा टाँसेको छ।',
      },
    },
    {
      id: 'sf-11-v-3',
      de: 'Rezept',
      article: 'das',
      plural: 'die Rezepte',
      pos: 'noun',
      en: 'recipe',
      ne: 'रेसिपी (पकाउने तरिका)',
      example: {
        de: 'Kannst du mir dein Rezept für die Tomatensoße schicken?',
        en: 'Can you send me your recipe for the tomato sauce?',
        ne: 'तिमी मलाई त्यो गोलभेँडाको अचारको रेसिपी पठाइदिन्छौ?',
      },
    },
    {
      id: 'sf-11-v-4',
      de: 'Allergie',
      article: 'die',
      plural: 'die Allergien',
      pos: 'noun',
      en: 'allergy',
      ne: 'एलर्जी',
      example: {
        de: 'Hannah hat eine starke Allergie gegen Erdnüsse.',
        en: 'Hannah has a strong allergy to peanuts.',
        ne: 'हान्नालाई बदामको कडा एलर्जी छ।',
      },
    },
    {
      id: 'sf-11-v-5',
      de: 'Erkältung',
      article: 'die',
      plural: 'die Erkältungen',
      pos: 'noun',
      en: 'common cold',
      ne: 'रुघाखोकी',
      example: {
        de: 'Bei einer Erkältung hilft mir heißer Ingwertee am besten.',
        en: 'When I have a cold, hot ginger tea helps me most.',
        ne: 'रुघाखोकी लाग्दा मलाई तातो अदुवा चियाले सबैभन्दा धेरै आराम दिन्छ।',
      },
    },
    {
      id: 'sf-11-v-6',
      de: 'Muskelkater',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'sore muscles (after exercise)',
      ne: 'जीउ दुखाइ (एक्सरसाइजपछिको)',
      example: {
        de: 'Nach dem Beintraining habe ich heute richtig Muskelkater.',
        en: 'After leg day I have seriously sore muscles today.',
        ne: 'हिजोको एक्सरसाइजपछि आज मेरो खुट्टा बेसरी दुखेको छ।',
      },
    },
    {
      id: 'sf-11-v-7',
      de: 'Heuschnupfen',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'hay fever, pollen allergy',
      ne: 'धूलो–परागको एलर्जी (हे फिभर)',
      example: {
        de: 'Im April bekomme ich draußen oft Heuschnupfen.',
        en: 'In April I often get hay fever outdoors.',
        ne: 'अप्रिलतिर बाहिर निस्कँदा मलाई प्रायः धूलो–परागको एलर्जी हुन्छ।',
      },
    },
    {
      id: 'sf-11-v-8',
      de: 'lecker',
      pos: 'adj',
      en: 'delicious, tasty',
      ne: 'मिठो',
      example: {
        de: 'Die gedämpften Momo waren echt mega lecker.',
        en: 'The steamed Momo were seriously delicious.',
        ne: 'बाफमा पकाएको मःम साँच्चै एकदमै मिठो थियो।',
      },
    },
    {
      id: 'sf-11-v-9',
      de: 'würzig',
      pos: 'adj',
      en: 'flavorful, nicely spiced',
      ne: 'मसलेदार, स्वादिलो',
      example: {
        de: 'Ich mag die Soße gern schön würzig, aber nicht zu scharf.',
        en: 'I like the sauce nicely spiced, but not too hot.',
        ne: 'मलाई अचार राम्ररी मसला हालेको मन पर्छ, तर धेरै पिरो होइन।',
      },
    },
    {
      id: 'sf-11-v-10',
      de: 'pappsatt',
      pos: 'adj',
      en: 'completely stuffed, full',
      ne: 'पेट टन्न भरिएको',
      example: {
        de: 'Nach dem zweiten Teller bin ich wirklich pappsatt.',
        en: 'After the second plate I’m truly stuffed.',
        ne: 'दोस्रो प्लेट खाएपछि मेरो पेट साँच्चै टन्न भरियो।',
      },
    },
    {
      id: 'sf-11-v-11',
      de: 'platt',
      pos: 'adj',
      en: 'wiped out, exhausted (colloquial)',
      ne: 'एकदमै थाकेको',
      example: {
        de: 'Nach dem langen Tag bin ich heute einfach nur platt.',
        en: 'After the long day I’m just completely wiped out today.',
        ne: 'लामो दिनपछि आज म पूरै थाकेकी छु।',
      },
    },
    {
      id: 'sf-11-v-12',
      de: 'mitbringen',
      pos: 'verb',
      en: 'to bring along',
      ne: 'साथमा ल्याउनु',
      example: {
        de: 'Soll ich zum Abendessen noch Getränke mitbringen?',
        en: 'Should I bring along drinks for dinner?',
        ne: 'बेलुकाको खानामा म ड्रिङ्क्स पनि लिएर आऊँ?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena rings the bell and asks about her shoes. Welcome her in warmly.',
        ne: 'लेना ढोकामा आएर जुत्ता खोल्ने हो भनेर सोध्छिन्। उनलाई मिठोसँग स्वागत गर्नुहोस्।',
      },
      cue: {
        de: 'Hey Lakshmi! Soll ich die Schuhe direkt hier ausziehen?',
        speaker: 'lena',
      },
      model: {
        de: "Ja gern, Schuhe einfach aus — komm rein und mach's dir bequem!",
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Schuhe einfach aus, mach’s dir bequem!" sounds relaxed and welcoming.',
        ne: '"Schuhe einfach aus, mach’s dir bequem!" ले साथीलाई तुरुन्तै आफ्नैजस्तो महसुस गराउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks what Momo are. Give him a vivid one-line description.',
        ne: 'जोनास मःम भनेको के हो भनेर सोध्छन्। एक वाक्यमा रमाइलोसँग बताउनुहोस्।',
      },
      cue: {
        de: 'Und was genau sind Momo eigentlich?',
        speaker: 'jonas',
      },
      model: {
        de: 'Das sind gedämpfte Teigtaschen aus Nepal — probier sie mal mit würziger Soße!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Pairing the form ("gedämpfte Teigtaschen") with a flavor cue ("würzige Soße") paints an instant picture.',
        ne: 'के हो र स्वाद कस्तो छ दुवै सँगै भनिदिँदा जोकोहीले तुरुन्तै बुझ्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas offers you another helping, but you’re completely full. Decline warmly.',
        ne: 'जोनास अझै खाना थप्न भन्छन्, तर तपाईंको पेट भरिसक्यो। मिठोसँग नाइँ भन्नुहोस्।',
      },
      cue: {
        de: 'Willst du noch Nachschlag? Es ist noch genug da.',
        speaker: 'jonas',
      },
      model: {
        de: 'Danke, war mega lecker, aber ich bin echt pappsatt!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Praising the food first + "ich bin echt pappsatt" is friendly and clear.',
        ne: 'पहिले खानाको तारिफ गरेर "pappsatt" भन्दा बनाउने मान्छे पनि खुसी हुन्छन् र कुरा पनि प्रस्ट हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You sneeze twice on a sunny spring walk. Reassure Hannah it’s only allergies.',
        ne: 'वसन्तको घाममा हिँड्दा दुईचोटि हाछ्युँ आयो। हान्नालाई एलर्जी मात्र हो भनेर ढुक्क बनाउनुहोस्।',
      },
      cue: {
        de: 'Gesundheit! Alles okay bei dir?',
        speaker: 'hannah',
      },
      model: {
        de: 'Danke! Keine Sorge, nur Heuschnupfen!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Short and breezy — everyone in Germany recognizes "Heuschnupfen" right away.',
        ne: 'छोटो र सहज जवाफ — जर्मनीमा "Heuschnupfen" सबैले तुरुन्तै बुझ्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You feel a cold starting and want to rest instead of going out tonight.',
        ne: 'हल्का रुघाखोकी लाग्न लागेजस्तो छ र आज बाहिर नजाने विचार छ। लेनालाई जानकारी दिनुहोस्।',
      },
      cue: {
        de: 'Kommst du heute Abend mit zum Kochen?',
        speaker: 'lena',
      },
      model: {
        de: "Ich glaub, ich brüte 'ne Erkältung aus — ich bleib heut lieber im Bett.",
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Ich brüte was aus" is the most natural way to say you feel a bug coming on.',
        ne: 'रुघाखोकी लाग्न लागेजस्तो हुँदा "ich brüte ’ne Erkältung aus" एकदम स्वाभाविक सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Say one crisp German sentence aloud describing your favorite Nepali dish (like Momo or Dal Bhat), then practice turning down seconds with "Danke, war mega lecker, aber ich bin echt pappsatt!"',
    ne: 'आफूलाई सबैभन्दा मन पर्ने नेपाली खाना (मःम वा दालभात) को बारेमा जर्मनमा एक वाक्य मुखले भन्नुहोस्, अनि मुस्कुराउँदै "Danke, war mega lecker, aber ich bin echt pappsatt!" अभ्यास गर्नुहोस्।',
  },
};
