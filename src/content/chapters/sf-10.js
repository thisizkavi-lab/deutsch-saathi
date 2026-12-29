// Part I · Chapter 10 — WG-Leben, Putzplan, Mülltrennung & Stoßlüften
export default {
  id: 'sf-10',
  level: 'I',
  unit: 'leben-zuhause',
  status: 'ready',
  scene: 'home-living',
  title: {
    de: 'WG-Leben, Putzplan, Mülltrennung & Stoßlüften',
    en: 'WG Life, Daily Routines, Chores, Neighbors & Pets',
    ne: 'WG जीवन, रुटिन, फोहोर छुट्याउने र झ्याल खोल्ने',
  },

  canDo: [
    {
      en: 'Coordinate everyday WG routines, borrowing kitchen items, the Putzplan, and Mülltrennung.',
      ne: 'WG को दैनिकी, सामान सापटी, सफाइ पालो (Putzplan) र फोहोर छुट्याउने कुरा सहजै मिलाउन सक्छु।',
    },
    {
      en: 'Handle classic German house habits like 5-minute Stoßlüften and 22:00 Ruhezeit politely.',
      ne: '५ मिनेट झ्याल खोल्ने (Stoßlüften) र राति १० बजेपछिको शान्त समय (Ruhezeit) को नियम राम्ररी निभाउन सक्छु।',
    },
    {
      en: 'Start friendly park small talk by asking politely before petting someone’s dog.',
      ne: 'पार्कमा अरूको कुकुर छुनुपहिले अनुमति मागेर रमाइलो गफ सुरु गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'In her Köln WG, Lakshmi chats with Lena about grocery runs, the bathroom Putzplan, the Gelber Sack, and Stoßlüften. Later she gives downstairs neighbor Herr Schmidt a polite heads-up about a small birthday dinner and meets a friendly dog in the park.',
    ne: 'कोलोनको WG मा लक्ष्मी लेनासँग किनमेल, बाथरुम सफा गर्ने पालो, फोहोर छुट्याउने र झ्याल खोल्ने कुरा मिलाउँछिन्। पछि तल बस्ने छिमेकी हेर श्मिटलाई बर्थडे डिनरको पहिल्यै जानकारी दिन्छिन् र पार्कमा कुकुर देखेर रमाइलो गफ गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'WG kitchen: routines, Putzplan & Stoßlüften',
        ne: 'WG किचनमा रुटिन, सफाइ पालो र झ्याल खोल्ने',
      },
      setting: {
        en: 'Saturday morning in the shared WG kitchen with Lena — casual "du".',
        ne: 'शनिबार बिहान साझा WG किचनमा लेनासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'home-living',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Moin Lakshmi! Ausgeschlafen? Ich geh mal kurz einkaufen — brauchst du was?',
          spoken: 'Moin! Ich geh kurz einkaufen — brauchst du was?',
          en: 'Morning Lakshmi! Slept in? I am popping out to shop — need anything?',
          ne: 'गुड मर्निङ लक्ष्मी! मज्जाले सुत्यौ? म एकछिन किनमेल जान लागेँ — केही चाहिन्छ?',
          focus: ['Ausgeschlafen?', 'Ich geh mal kurz einkaufen'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Oh ja, Hafermilch wär super! Darf ich mir kurz deine Pfanne ausleihen?',
          en: 'Oh yes, oat milk would be great! Can I borrow your pan real quick?',
          ne: 'अँ, ओट मिल्क ल्याइदिए गजब हुन्थ्यो! एकछिन तिम्रो प्यान सापटी लिन मिल्छ?',
          focus: ['ausleihen'],
        },
        {
          id: 'd1-3',
          speaker: 'lena',
          de: 'Klar, nimm sie ruhig! Wer ist diese Woche eigentlich mit dem Bad dran?',
          en: 'Sure, go right ahead! Whose turn is it for the bathroom this week?',
          ne: 'हुन्छ, ढुक्कले लेऊ! अनि यो हप्ता बाथरुम सफा गर्ने पालो कसको हो?',
          focus: ['mit dem Bad dran'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ich glaub Jonas! Kommt der Joghurtbecher in den Gelben Sack?',
          en: 'I think Jonas! Does the yogurt cup go into the Yellow Bag?',
          ne: 'जोनासको होला! अनि दहीको बट्टा पहेँलो झोला (Gelber Sack) मा हाल्ने हो?',
          focus: ['in den Gelben Sack'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Genau, Plastik in den Gelben Sack — und Altglas bitte nie sonntags!',
          en: 'Yep, plastic in the Yellow Bag — and never toss glass bottles on Sundays!',
          ne: 'ठ्याक्कै, प्लास्टिक पहेँलो झोलामा — अनि सिसाका बोतल आइतबार कहिल्यै नफाल्नु है!',
          focus: ['Altglas', 'nie sonntags'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: "Gemerkt! Lass uns mal kurz fünf Minuten stoßlüften — sonst gibt's Schimmel.",
          en: 'Noted! Let us air the room out wide for five minutes — otherwise mold builds up.',
          ne: 'बुझेँ! एकछिन पाँच मिनेट झ्याल पूरै खोलौँ न — नत्र ढुसी लाग्छ।',
          focus: ['stoßlüften'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Building neighbors & quiet-hour boundaries',
        ne: 'घरका छिमेकी र राति शान्त राख्ने नियम',
      },
      setting: {
        en: 'Friday evening in the stairwell with downstairs neighbor Herr Schmidt — formal "Sie".',
        ne: 'शुक्रबार बेलुका भर्याङमा तल्लो तलाका छिमेकी हेर श्मिटसँग — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'evening-night',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Guten Abend, Herr Schmidt! Ich wollte Ihnen nur kurz Bescheid sagen.',
          en: 'Good evening, Herr Schmidt! I just wanted to give you a quick heads-up.',
          ne: 'नमस्ते, हेर श्मिट! तपाईंलाई एउटा सानो जानकारी दिऊँ भनेर हो।',
          focus: ['kurz Bescheid sagen'],
        },
        {
          id: 'd2-2',
          speaker: 'schmidt',
          de: 'Guten Abend, Frau Shrestha! Ja, worum geht es denn?',
          en: 'Good evening, Ms. Shrestha! Sure, what is it about?',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! हजुर, के कुरा थियो?',
          focus: ['worum geht es denn?'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Wir feiern Samstag meinen Geburtstag — nur eine kleine Runde.',
          en: "We're celebrating my birthday on Saturday — just a small group.",
          ne: 'शनिबार हामी सानो रूपमा मेरो बर्थडे मनाउँदै छौँ — थोरै जना मात्र।',
          focus: ['kleine Runde'],
        },
        {
          id: 'd2-4',
          speaker: 'schmidt',
          de: 'Ach, wie schön! Danke, dass Sie mir vorher Bescheid geben.',
          en: 'Oh, how lovely! Thank you for letting me know ahead of time.',
          ne: 'ओहो, कति राम्रो! पहिल्यै जानकारी दिनुभएकोमा धन्यवाद।',
          focus: ['vorher Bescheid geben'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Selbstverständlich! Ab zehn Uhr machen wir natürlich leiser wegen der Ruhezeit.',
          en: "Of course! From ten o'clock we'll naturally turn it down for quiet hours.",
          ne: 'पक्कै नि! राति दस बजेपछि शान्त समयको नियम मान्दै आवाज कम गर्छौँ।',
          focus: ['Ab zehn Uhr', 'Ruhezeit'],
        },
        {
          id: 'd2-6',
          speaker: 'schmidt',
          de: 'Super, vielen Dank! Und viel Spaß schon mal am Samstag.',
          en: 'Great, thank you very much! And have a lovely time on Saturday.',
          ne: 'एकदम राम्रो, धेरै धन्यवाद! अनि शनिबारको लागि पहिल्यै शुभकामना।',
          focus: ['viel Spaß'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'In the park: friendly dog small talk',
        ne: 'पार्कमा कुकुर देख्दा गर्ने रमाइलो गफ',
      },
      setting: {
        en: 'Sunny afternoon walk in a Köln park with Jonas and his dog — casual "du".',
        ne: 'घाम लागेको दिउँसो कोलोनको पार्कमा जोनास र उसको कुकुरसँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'afternoon-park',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Oh, wie süß ist der denn! Darf man den kurz streicheln?',
          spoken: 'Oh, wie süß! Darf man den streicheln?',
          en: 'Oh, how cute is he! Is it okay to pet him real quick?',
          ne: 'ओहो, कति प्यारो! यसलाई एकछिन सुमसुम्याउन मिल्छ?',
          focus: ['Darf man den kurz streicheln?'],
        },
        {
          id: 'd3-2',
          speaker: 'jonas',
          de: 'Na klar, Milo liebt Menschen! Er ist total freundlich.',
          en: 'Of course, Milo loves people! He is super friendly.',
          ne: 'मिल्छ नि, माइलो मान्छेहरू भनेपछि हुरुक्कै हुन्छ! एकदम मिलनसार छ।',
          focus: ['total freundlich'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Hey Milo! Wie alt ist er? Was ist das für eine Rasse?',
          en: 'Hey Milo! How old is he? What breed is he?',
          ne: 'हे माइलो! यो कति वर्षको भयो? यो कुन जातको कुकुर हो?',
          focus: ['Wie alt ist er?'],
        },
        {
          id: 'd3-4',
          speaker: 'jonas',
          de: 'Er ist drei und ein Mischling aus dem Tierheim.',
          en: 'He is three and a mixed breed from the animal shelter.',
          ne: 'यो तीन वर्षको भयो, एनिमल सेल्टरबाट ल्याएको मिक्स्ड जातको हो।',
          focus: ['Mischling'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Voll schön! Gehst du jeden Tag hier im Park spazieren?',
          en: 'So lovely! Do you walk here in the park every day?',
          ne: 'कति राम्रो! तिमी दिनदिनै यही पार्कमा घुमाउन ल्याउँछौ?',
          focus: ['spazieren'],
        },
        {
          id: 'd3-6',
          speaker: 'jonas',
          de: 'Meistens abends nach der Arbeit — Milo braucht viel Auslauf.',
          en: 'Mostly evenings after work — Milo needs lots of exercise.',
          ne: 'प्रायः बेलुका कामपछि — माइलोलाई धेरै दौडिन चाहिन्छ।',
          focus: ['nach der Arbeit'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-10-p-1',
      de: 'Ich geh mal kurz einkaufen — brauchst du noch was?',
      register: 'informal',
      en: 'I am popping out to the store — do you need anything?',
      ne: 'म एकछिन किनमेल गर्न जान लागेँ — तिमीलाई केही चाहिन्छ?',
      note: {
        en: 'The single friendliest habit you can have in a German WG.',
        ne: 'WG मा बस्दा सँगै बस्ने साथीहरूलाई सबैभन्दा मन पर्ने बानी।',
      },
    },
    {
      id: 'sf-10-p-2',
      de: 'Kann ich mir kurz deine Pfanne ausleihen?',
      spoken: 'Darf ich mir kurz deine Pfanne leihen?',
      register: 'informal',
      en: 'Can I borrow your pan real quick?',
      ne: 'एकछिन तिम्रो प्यान सापटी लिन मिल्छ?',
      note: {
        en: 'Always ask first in a WG unless you share a food shelf — use "ausleihen / leihen" for items you return and "nehmen" for consumables like milk.',
        ne: 'WG मा साझा सामान छैन भने सधैँ सोधेर मात्र लिने चलन हुन्छ — फिर्ता गर्ने सामानमा "ausleihen / leihen" र दूधजस्ता खानेकुरामा "nehmen" भनिन्छ।',
      },
    },
    {
      id: 'sf-10-p-3',
      de: 'Wer ist diese Woche mit dem Bad dran?',
      register: 'informal',
      en: 'Whose turn is it to clean the bathroom this week?',
      ne: 'यो हप्ता बाथरुम सफा गर्ने पालो कसको हो?',
      note: {
        en: '"dran sein" means "to be up / whose turn it is".',
        ne: 'पालो कसको हो भनेर सोध्न "dran sein" एकदम काम लाग्छ।',
      },
    },
    {
      id: 'sf-10-p-4',
      de: 'Kommt der Joghurtbecher in den Gelben Sack?',
      register: 'informal',
      en: 'Does the yogurt cup go in the Yellow Bag?',
      ne: 'के दहीको बट्टा पहेँलो झोला (Gelber Sack) मा हाल्ने हो?',
      note: {
        en: 'Quickest way to double-check German trash sorting without guessing.',
        ne: 'कुन फोहोर कता हाल्ने भनेर झुक्किएमा सीधै सोध्ने सजिलो तरिका।',
      },
    },
    {
      id: 'sf-10-p-5',
      de: 'Lass uns mal kurz fünf Minuten stoßlüften.',
      register: 'informal',
      en: 'Let us air the room out wide for five minutes.',
      ne: 'एकछिन पाँच मिनेट झ्याल पूरै खोलौँ न।',
      note: {
        en: 'Wide open for 5 minutes beats leaving a window tilted all day.',
        ne: 'दिनभरि हल्का ढल्काएर राख्नुभन्दा ५ मिनेट पूरै खोल्दा हावा राम्रो फेरिन्छ।',
      },
    },
    {
      id: 'sf-10-p-6',
      de: 'Ist die Waschmaschine gerade frei?',
      register: 'informal',
      en: 'Is the washing machine free right now?',
      ne: 'अहिले वासिङ मेसिन खाली छ?',
      note: {
        en: 'Everyday WG question before starting a laundry load.',
        ne: 'कपडा धुनुअघि WG मा दिनहुँ सोधिने प्रश्न।',
      },
    },
    {
      id: 'sf-10-p-7',
      de: 'Ich gehe jetzt schlafen — gute Nacht!',
      spoken: 'Ich hau mich hin — gute Nacht!',
      register: 'informal',
      en: 'I am heading to bed — good night!',
      ne: 'म अब सुत्न गएँ — गुड नाइट!',
      note: {
        en: 'Relaxed everyday phrase at the end of a long day ("Ich hau mich hin" = I am hitting the hay).',
        ne: 'दिनभरिको काम सकेर सुत्न जाँदा साथीहरूसँग बोलिने सहज वाक्य।',
      },
    },
    {
      id: 'sf-10-p-8',
      de: 'Ich wollte Ihnen nur kurz Bescheid sagen.',
      register: 'formal',
      en: 'I just wanted to give you a quick heads-up.',
      ne: 'तपाईंलाई एउटा सानो जानकारी दिऊँ भनेर हो।',
      note: {
        en: 'Polite opener with building neighbors or your landlord.',
        ne: 'छिमेकी वा घरबेटीसँग केही जानकारी दिन कुरा सुरु गर्ने विनम्र तरिका।',
      },
    },
    {
      id: 'sf-10-p-9',
      de: 'Wir feiern Samstag Geburtstag — ab zehn machen wir natürlich leiser.',
      register: 'formal',
      en: "We're celebrating a birthday Saturday — we'll turn it down from ten, of course.",
      ne: 'शनिबार हामी सानो बर्थडे मनाउँदै छौँ — दस बजेपछि पक्कै आवाज कम गर्छौँ।',
      note: {
        en: 'Mentioning 22:00 proactively wins instant neighbor goodwill.',
        ne: 'दस बजेको नियम आफैँ सम्झेर भन्दा छिमेकीहरू एकदम खुसी हुन्छन्।',
      },
    },
    {
      id: 'sf-10-p-10',
      de: 'Entschuldigung, ab 22 Uhr ist hier Ruhezeit.',
      register: 'formal',
      en: 'Excuse me, quiet hours start at 10 p.m. here.',
      ne: 'माफ गर्नुहोला, यहाँ राति १० बजेपछि शान्त समय (Ruhezeit) सुरु हुन्छ।',
      note: {
        en: 'Useful to recognize (or say politely if upstairs music gets loud).',
        ne: 'यो वाक्य सुन्दा तुरुन्त बुझ्न र चाहिएमा विनम्र भएर भन्न काम लाग्छ।',
      },
    },
    {
      id: 'sf-10-p-11',
      de: 'Oh, wie süß! Darf man den streicheln?',
      register: 'neutral',
      en: 'Oh, how cute! May I pet him?',
      ne: 'ओहो, कति प्यारो! यसलाई सुमसुम्याउन मिल्छ?',
      note: {
        en: 'Always ask the owner before reaching down to pet a dog in Germany.',
        ne: 'जर्मनीमा अरूको कुकुर छुनुपहिले सधैँ मालिकसँग सोध्ने चलन हुन्छ।',
      },
    },
    {
      id: 'sf-10-p-12',
      de: 'Was ist das für eine Rasse?',
      register: 'neutral',
      en: 'What breed is that?',
      ne: 'यो कुन जातको कुकुर हो?',
      note: {
        en: 'Effortless follow-up question — German dog owners love talking about their pups!',
        ne: 'यो सोधेपछि कुकुरका मालिकहरू खुसीसाथ गफ गर्न थाल्छन्!',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'German Mülltrennung in 30 seconds',
        ne: 'जर्मनीमा फोहोर छुट्याउने (Mülltrennung) सजिलो नियम',
      },
      body: {
        en: 'Every German home sorts trash into separate bins. Learning the four main bins — plus never throwing glass bottles into public Altglas containers on Sundays or late at night — saves instant WG friction.',
        ne: 'जर्मनीका हरेक घरमा फोहोर छुट्याएर हालिन्छ। चारवटा मुख्य डस्टबिन चिनेर आइतबार सिसाका बोतल नफाल्ने नियम जान्दा WG मा कहिल्यै समस्या आउँदैन।',
      },
      table: {
        caption: {
          en: 'What goes where',
          ne: 'कुन फोहोर कता हाल्ने?',
        },
        head: ['Bin', 'What goes in', 'Example'],
        rows: [
          ['Gelber Sack / Gelbe Tonne', 'Packaging & plastic', 'Joghurtbecher, Dosen'],
          ['Biomüll', 'Food & organic scraps', 'Obstschalen, Kaffeesatz'],
          ['Altpapier', 'Paper & cardboard', 'Kartons, Zeitungen'],
          ['Restmüll', 'Everything left over', 'Taschentücher, Staubsaugerbeutel'],
        ],
      },
    },
    {
      kind: 'why',
      title: {
        en: 'Stoßlüften & Ruhezeit — two sacred German house rules',
        ne: 'Stoßlüften र Ruhezeit — जर्मन घरका दुई महत्त्वपूर्ण नियम',
      },
      body: {
        en: 'German apartments are tightly insulated. Leaving a window tilted ("auf Kipp") wastes heat and causes mold ("Schimmel"), so Germans throw windows wide open for 5 minutes twice a day ("Stoßlüften"). And from 22:00 to 06:00 (plus all Sunday), "Ruhezeit" means keeping music, vacuuming, and laundry quiet.',
        ne: 'जर्मनीका कोठामा ढुसी (Schimmel) नलागोस् भनेर झ्याल अलिअलि खुला राख्नुभन्दा दिनमा दुईचोटि ५ मिनेट पूरै खोल्छन् (Stoßlüften)। अनि राति १० देखि बिहान ६ बजेसम्म र आइतबारभरि हल्ला नगरी शान्त राख्ने नियम (Ruhezeit) राम्ररी मानिन्छ।',
      },
      examples: [
        {
          de: 'Mach mal kurz fünf Minuten das Fenster ganz auf!',
          en: 'Open the window wide for five minutes real quick!',
          ne: 'एकछिन पाँच मिनेट झ्याल पूरै खोल न!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'A quick heads-up wins instant goodwill with neighbors',
        ne: 'छिमेकीलाई पहिल्यै जानकारी दिँदा सम्बन्ध राम्रो हुन्छ',
      },
      body: {
        en: 'Just like giving neighbors a friendly word in Kathmandu before a family gathering, telling Herr Schmidt in the hallway — or taping a short note by the mailboxes — turns a potential noise complaint into a warm "Viel Spaß!".',
        ne: 'काठमाडौंमा घरमा सानो जमघट हुँदा छिमेकीलाई पहिल्यै जानकारी दिएजस्तै, जर्मनीमा पनि भर्याङमा भेट्दा वा मेलबक्सनजिक सानो चिट टाँस्दा छिमेकीहरू रिसाउँदैनन्, बरु खुसीसाथ शुभकामना दिन्छन्।',
      },
      examples: [
        {
          de: 'Wir feiern Samstag Geburtstag — ab zehn machen wir natürlich leiser.',
          en: "We're celebrating a birthday Saturday — from ten we'll keep it quiet, of course.",
          ne: 'शनिबार सानो पार्टी छ — दस बजेपछि पक्कै आवाज कम गर्छौँ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich gehe nun schlafen.',
      spoken: 'Ich hau mich hin — gute Nacht!',
      note: {
        en: 'Natural winding-down phrase at the end of a long day — you will also hear "Ich mach Schluss für heute."',
        ne: 'थाकेको दिनको अन्त्यमा सुत्न जाँदा साथीहरूसँग बोलिने स्वाभाविक भनाइ — "Ich mach Schluss für heute" पनि चल्छ।',
      },
    },
    {
      textbook: 'Wessen Aufgabe ist die Reinigung des Badezimmers?',
      spoken: 'Wer ist diese Woche mit dem Bad dran?',
      note: {
        en: '"Dran sein" (whose turn it is) is essential in every German WG.',
        ne: 'हरेक WG मा "कसको पालो हो?" सोध्न "dran sein" नभई हुँदैन।',
      },
    },
    {
      textbook: 'Bitte kippen Sie das Fenster nicht dauerhaft.',
      spoken: "Lieber kurz stoßlüften statt auf Kipp — sonst gibt's Schimmel!",
      note: {
        en: 'Stoßlüften (wide open for 5 min) vs. "auf Kipp" (tilted) is a classic German daily rule.',
        ne: 'ढल्काएर राख्नु (auf Kipp) भन्दा ५ मिनेट पूरै खोल्नु (stoßlüften) जर्मनीको प्रसिद्ध नियम हो।',
      },
    },
    {
      textbook: 'Ich möchte kurz Lebensmittel kaufen.',
      spoken: 'Ich geh mal kurz einkaufen — brauchst du noch was?',
      note: {
        en: 'Warm, everyday WG phrasing whenever you head to REWE or Aldi.',
        ne: 'सुपरमार्केट जान लाग्दा WG साथीलाई सोध्ने मिठो चलन।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-10-v-1',
      de: 'WG',
      article: 'die',
      plural: 'die WGs',
      pos: 'noun',
      en: 'shared apartment (Wohngemeinschaft)',
      ne: 'साझा फ्ल्याट / WG',
      example: {
        de: 'Ich wohne seit einem Jahr in einer netten Dreier-WG in Köln.',
        en: 'I have lived in a nice three-person WG in Köln for a year.',
        ne: 'म एक वर्षदेखि कोलोनको एउटा रमाइलो तीन जनाको WG मा बस्दै छु।',
      },
    },
    {
      id: 'sf-10-v-2',
      de: 'Putzplan',
      article: 'der',
      plural: 'die Putzpläne',
      pos: 'noun',
      en: 'cleaning schedule',
      ne: 'सफाइको पालो तालिका',
      example: {
        de: 'Unser Putzplan hängt direkt am Kühlschrank.',
        en: 'Our cleaning schedule hangs right on the fridge.',
        ne: 'हाम्रो सफाइ तालिका सीधै फ्रिजमै टाँसिएको छ।',
      },
    },
    {
      id: 'sf-10-v-3',
      de: 'Mülltrennung',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'trash sorting / recycling',
      ne: 'फोहोर छुट्याउने काम',
      example: {
        de: 'In Deutschland nimmt man Mülltrennung echt ernst.',
        en: 'In Germany people take trash sorting really seriously.',
        ne: 'जर्मनीमा फोहोर छुट्याउने नियमलाई निकै गम्भीर रूपमा मानिन्छ।',
      },
    },
    {
      id: 'sf-10-v-4',
      de: 'Biomüll',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'organic / compost waste',
      ne: 'कुहिने फोहोर (तरकारी/फलफूलको बोक्रा)',
      example: {
        de: 'Die Bananenschale kommt bitte in den Biomüll.',
        en: 'The banana peel goes in the organic bin, please.',
        ne: 'केराको बोक्रा चाहिँ कुहिने फोहोर (Biomüll) मा हाल्नु है।',
      },
    },
    {
      id: 'sf-10-v-5',
      de: 'Gelbe Sack',
      article: 'der',
      plural: 'die Gelben Säcke',
      pos: 'noun',
      en: 'Yellow Bag (plastic & packaging recycling)',
      ne: 'पहेँलो झोला (प्लास्टिक/प्याकेजिङ फोहोर)',
      example: {
        de: 'Der Gelbe Sack ist voll — ich bring ihn kurz runter.',
        en: 'The Yellow Bag is full — I will take it downstairs real quick.',
        ne: 'पहेँलो झोला भरियो — म एकछिन तल फालेर आउँछु।',
      },
    },
    {
      id: 'sf-10-v-6',
      de: 'Ruhezeit',
      article: 'die',
      plural: 'die Ruhezeiten',
      pos: 'noun',
      en: 'quiet hours',
      ne: 'शान्त राख्नुपर्ने समय (राति १० बजेपछि)',
      example: {
        de: 'Ab 22 Uhr gilt im Haus die Ruhezeit.',
        en: 'Quiet hours apply in the building from 10 p.m.',
        ne: 'राति १० बजेपछि घरमा शान्त समयको नियम लागु हुन्छ।',
      },
    },
    {
      id: 'sf-10-v-7',
      de: 'Wäsche',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'laundry',
      ne: 'धुने कपडा / लुगाफाटा',
      example: {
        de: 'Ich muss heute Nachmittag dringend Wäsche waschen.',
        en: 'I urgently need to do laundry this afternoon.',
        ne: 'आज दिउँसो मलाई जसरी नि कपडा धुनैपर्छ।',
      },
    },
    {
      id: 'sf-10-v-8',
      de: 'Hund',
      article: 'der',
      plural: 'die Hunde',
      pos: 'noun',
      en: 'dog',
      ne: 'कुकुर',
      example: {
        de: 'Der kleine Hund im Park war total freundlich.',
        en: 'The little dog in the park was super friendly.',
        ne: 'पार्कको सानो कुकुर एकदम मिलनसार थियो।',
      },
    },
    {
      id: 'sf-10-v-9',
      de: 'ausschlafen',
      pos: 'verb',
      en: 'to sleep in',
      ne: 'मज्जाले अबेरसम्म सुत्नु',
      example: {
        de: 'Sonntags liebe ich es, richtig lange auszuschlafen.',
        en: 'On Sundays I love sleeping in nice and late.',
        ne: 'आइतबार मलाई मज्जाले अबेरसम्म सुत्न एकदम मन पर्छ।',
      },
    },
    {
      id: 'sf-10-v-10',
      de: 'stoßlüften',
      pos: 'verb',
      en: 'to air out a room wide open for 5 minutes',
      ne: 'झ्याल पूरै खोलेर ५ मिनेट हावा फेर्नु',
      example: {
        de: 'Auch im Winter sollten wir morgens kurz stoßlüften.',
        en: 'Even in winter we should air out the room briefly in the morning.',
        ne: 'जाडोमा पनि हामीले बिहान एकछिन झ्याल पूरै खोलेर हावा फेर्नुपर्छ।',
      },
    },
    {
      id: 'sf-10-v-11',
      de: 'ausleihen',
      pos: 'verb',
      en: 'to borrow / to lend',
      ne: 'सापटी लिनु / दिनु',
      example: {
        de: 'Kann ich mir kurz dein Fahrrad ausleihen?',
        en: 'Can I borrow your bike real quick?',
        ne: 'एकछिन तिम्रो साइकल सापटी लिन मिल्छ?',
      },
    },
    {
      id: 'sf-10-v-12',
      de: 'streicheln',
      pos: 'verb',
      en: 'to pet / to stroke',
      ne: 'सुमसुम्याउनु',
      example: {
        de: 'Darf ich deinen Hund mal kurz streicheln?',
        en: 'May I pet your dog real quick?',
        ne: 'के म तिम्रो कुकुरलाई एकछिन सुमसुम्याउन सक्छु?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena mentions the bathroom needs cleaning. Ask whose turn it is this week.',
        ne: 'लेनाले बाथरुम सफा गर्नुपर्छ भन्छिन्। यो हप्ता कसको पालो हो सोध्नुहोस्।',
      },
      cue: { de: 'Das Bad müsste diese Woche mal wieder geputzt werden.', speaker: 'lena' },
      model: { de: 'Stimmt! Wer ist diese Woche mit dem Bad dran?', speaker: 'lakshmi' },
      explain: {
        en: '"Wer ist mit ... dran?" is the friendliest, most neutral way to check the Putzplan.',
        ne: '"Wer ist mit ... dran?" भन्दा आरोप लगाएजस्तो नलागी सहजै पालो सोधिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You are holding an empty yogurt cup in the WG kitchen. Ask if it goes in the Yellow Bag.',
        ne: 'किचनमा खाली दहीको बट्टा हातमा छ। पहेँलो झोलामा हाल्ने हो कि भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Hast du noch was für den Müll? Ich bring ihn gleich runter.', speaker: 'lena' },
      model: { de: 'Ja, warte — kommt der Joghurtbecher in den Gelben Sack?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking "Kommt ... in den ...?" lets you master any city’s trash rules fast.',
        ne: '"Kommt ... in den ...?" सोध्दा जुनसुकै सहरको फोहोर नियम छिट्टै सिकिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The kitchen feels stuffy after cooking. Suggest 5 minutes of Stoßlüften.',
        ne: 'खाना पकाएपछि किचन गुम्सिएको छ। ५ मिनेट झ्याल पूरै खोलौँ भन्नुहोस्।',
      },
      cue: { de: 'Boah, hier drin ist es ganz schön warm geworden.', speaker: 'jonas' },
      model: { de: 'Ja voll! Lass uns mal kurz fünf Minuten stoßlüften.', speaker: 'lakshmi' },
      explain: {
        en: 'Saying "stoßlüften" makes you sound instantly like a true German WG pro!',
        ne: '"stoßlüften" शब्द प्रयोग गर्दा तपाईं साँच्चिकै जर्मनीको WG जीवनमा घुलमिल भएजस्तो सुनिन्छ!',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You bump into downstairs neighbor Herr Schmidt. Give a polite heads-up about your small Saturday birthday dinner and 22:00 quiet hours.',
        ne: 'तल्लो तलाका छिमेकी हेर श्मिट भेटिन्छन्। शनिबारको सानो बर्थडे र दस बजेपछिको शान्त समयबारे जानकारी दिनुहोस्।',
      },
      cue: { de: 'Guten Abend, Frau Shrestha! Alles gut bei Ihnen?', speaker: 'schmidt' },
      model: { de: 'Ja, danke! Samstag feiern wir Geburtstag — ab zehn machen wir natürlich leiser.', speaker: 'lakshmi' },
      explain: {
        en: 'Mentioning "ab zehn natürlich leiser" shows respect for German Ruhezeit right away.',
        ne: 'आफैँले "ab zehn natürlich leiser" भन्दा छिमेकीको विश्वास तुरुन्तै जितिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You see Jonas walking his adorable dog in the park. Ask politely before petting him.',
        ne: 'पार्कमा जोनासको प्यारो कुकुर देख्नुभयो। छुनुपहिले अनुमति माग्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi! Das hier ist Milo.', speaker: 'jonas' },
      model: { de: 'Oh, wie süß! Darf man den kurz streicheln?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking "Darf man den streicheln?" is polite dog etiquette everywhere in Germany.',
        ne: 'जर्मनीमा कुकुर सुमसुम्याउनुअघि "Darf man den streicheln?" सोध्ने राम्रो चलन छ।',
      },
    },
  ],

  mission: {
    en: 'The next time you open a window today, say aloud "Lass uns mal kurz fünf Minuten stoßlüften!" — and check one item near you to name which German bin it belongs in.',
    ne: 'आज फेरि झ्याल खोल्दा ठूलो स्वरमा "Lass uns mal kurz fünf Minuten stoßlüften!" भन्नुहोस् — अनि नजिकैको एउटा सामान हेरेर त्यो जर्मनीको कुन डस्टबिनमा जान्छ भनेर नाम लिनुहोस्।',
  },
};
