// Part I · Chapter 12 — Hobbys, Verein, Feiern & Mitgefühl
export default {
  id: 'sf-12',
  level: 'I',
  unit: 'leben-zuhause',
  status: 'ready',
  scene: 'gym-outdoors',
  title: {
    de: 'Hobbys, Verein, Feiern & Mitgefühl',
    en: 'Hobbies, Gym/Verein, Parties, Milestones & Sympathy',
    ne: 'फुर्सदको रमाइलो, जिम, बर्थडे र दुःखमा साथ',
  },

  canDo: [
    {
      en: 'Share gym machines politely and talk naturally about free time, a Sportverein, and weekend plans.',
      ne: 'जिममा मेसिन पालो मिलाउन अनि फुर्सद, क्लब (Verein) र विकएन्डको प्लानबारे बोल्न सक्छु।',
    },
    {
      en: 'Celebrate German birthdays and holidays smoothly — without wishing happy birthday early.',
      ne: 'जर्मन बर्थडे र चाडपर्वमा समयभन्दा अगाडि बधाई नदिई रमाइलोसँग शुभकामना दिन सक्छु।',
    },
    {
      en: 'Offer warm, zero-pressure comfort when a friend goes through a loss.',
      ne: 'साथीलाई दुःख पर्दा कुनै दबाब नदिई न्यानो साथ र समवेदना व्यक्त गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi chats with Jonas at the gym about joining a Köln Sportverein and weekend flea markets, then joins Lena’s midnight birthday toast without breaking Germany’s no-early-wishes rule. Later that week, she shows up quietly and warmly when Hannah loses her grandmother.',
    ne: 'लक्ष्मी जिममा जोनाससँग क्लब (Sportverein) र विकएन्डको फ्लोमार्केटबारे गफ गर्छिन्, अनि राति १२ बजे ठ्याक्कै लेनालाई बर्थडेको शुभकामना दिन्छिन्। त्यही हप्ता हान्नाको हजुरआमाको निधन हुँदा उनी न्यानो साथ लिएर उभिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'At the gym, Verein & weekend events',
        ne: 'जिम, क्लब र विकएन्डको रमाइलो',
      },
      setting: {
        en: 'Tuesday evening at the local gym — casual "du" between Lakshmi and Jonas.',
        ne: 'मङ्गलबार बेलुका जिममा — लक्ष्मी र जोनासबीच सहज "du"।',
      },
      register: 'informal',
      scene: 'gym-outdoors',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Hey Jonas! Wie viele Sätze machst du hier noch?',
          en: 'Hey Jonas! How many sets do you have left here?',
          ne: 'हे जोनास! तिमी यहाँ अझै कति सेट गर्छौ?',
          focus: ['Wie viele Sätze'],
        },
        {
          id: 'd1-2',
          speaker: 'jonas',
          de: 'Nur noch zwei! Wir können uns aber gern abwechseln.',
          en: 'Only two more! We can totally work in together though.',
          ne: 'अब दुईटा मात्र! हामी पालैपालो गर्दा पनि हुन्छ नि।',
          focus: ['abwechseln'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Mega, danke! Bist du eigentlich auch in einem Sportverein?',
          spoken: "Mega, danke! Bist du eigentlich auch in 'nem Sportverein?",
          en: 'Awesome, thanks! Are you actually in a sports club too?',
          ne: 'गजब, धन्यवाद! तिमी कुनै खेलकुद क्लब (Sportverein) मा पनि छौ कि?',
          focus: ['Sportverein'],
        },
        {
          id: 'd1-4',
          speaker: 'jonas',
          de: 'Ja, mittwochs Badminton im Verein — super entspannt, um Leute kennenzulernen.',
          en: 'Yeah, badminton at the club on Wednesdays — super chill for meeting people.',
          ne: 'अँ, बुधबार क्लबमा ब्याडमिन्टन खेल्छु — नयाँ मान्छे चिन्न एकदम सजिलो छ।',
          focus: ['im Verein'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Cool! Und was machst du so am Wochenende?',
          en: 'Cool! And what are you up to on the weekend?',
          ne: 'रमाइलो! अनि विकएन्डमा के गर्दै छौ त?',
          focus: ['was machst du so'],
        },
        {
          id: 'd1-6',
          speaker: 'jonas',
          de: 'Samstag Spieleabend bei Lena, und Sonntag über den Flohmarkt bummeln.',
          en: 'Board-game night at Lena’s Saturday, and strolling the flea market Sunday.',
          ne: 'शनिबार लेनाकहाँ बोर्ड गेम खेल्ने, अनि आइतबार फ्लोमार्केट घुम्ने।',
          focus: ['Spieleabend', 'Flohmarkt'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Birthdays, house parties & holiday toasts',
        ne: 'बर्थडे, हाउस पार्टी र चाडपर्वको रमाइलो',
      },
      setting: {
        en: 'Midnight at Lena’s house party in December — celebrating into her birthday ("Reinfeiern").',
        ne: 'डिसेम्बरमा लेनाको हाउस पार्टीमा राति १२ बजे — बर्थडे सुरु हुँदै ("Reinfeiern")।',
      },
      register: 'informal',
      scene: 'celebration-gift',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Lena, es ist Punkt Mitternacht — alles Gute zum Geburtstag!',
          en: 'Lena, it’s midnight on the dot — happy birthday!',
          ne: 'लेना, ठ्याक्कै रातको १२ बज्यो — जन्मदिनको धेरै शुभकामना!',
          focus: ['alles Gute zum Geburtstag'],
        },
        {
          id: 'd2-2',
          speaker: 'lena',
          de: 'Danke, Lakshmi! Voll gut, dass du beim Reinfeiern bis zwölf gewartet hast!',
          en: 'Thanks, Lakshmi! So good you waited until twelve while celebrating into my birthday!',
          ne: 'धन्यवाद लक्ष्मी! १२ नबजी नबोलिकन कुरेकोमा एकदम खुसी लाग्यो!',
          focus: ['Reinfeiern'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: "Klar, vorher gratulieren bringt Unglück! Hier, 'ne Kleinigkeit für dich.",
          en: 'Of course, wishing early is bad luck! Here, a little something for you.',
          ne: 'अनि नि, पहिले बधाई दिँदा अशुभ हुन्छ रे! ल, तिम्रो लागि सानो उपहार।',
          focus: ['vorher gratulieren', 'Kleinigkeit'],
        },
        {
          id: 'd2-4',
          speaker: 'lena',
          de: 'Oh, wie lieb! Morgen gehen wir übrigens alle auf den Weihnachtsmarkt.',
          en: 'Aw, how sweet! By the way, tomorrow we’re all heading to the Christmas market.',
          ne: 'ओहो, कस्तो मायालु! भोलि हामी सबैजना क्रिसमस बजार पनि जाँदै छौँ है।',
          focus: ['Weihnachtsmarkt'],
        },
        {
          id: 'd2-5',
          speaker: 'hannah',
          de: 'Herzlichen Glückwunsch, Lena! Komm, Lakshmi, ich stell dir die anderen vor.',
          en: 'Happy birthday, Lena! Come on, Lakshmi, I’ll introduce you to the others.',
          ne: 'जन्मदिनको धेरै बधाई लेना! आऊ लक्ष्मी, म तिमीलाई अरू साथीहरूसँग चिनाउँछु।',
          focus: ['Glückwunsch'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Gern! Total schön, heute mitzufeiern — und morgen bin ich dabei!',
          en: 'I’d love that! So nice celebrating tonight — and I’m in for tomorrow!',
          ne: 'हुन्छ नि! आज सँगै रमाइलो मनाउन पाउँदा एकदम खुसी लाग्यो — भोलि पनि म पक्का जान्छु!',
          focus: ['mitzufeiern'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Sympathy & showing up for a grieving friend',
        ne: 'दुःखको बेला साथीलाई साथ दिने',
      },
      setting: {
        en: 'A quiet WhatsApp exchange — Hannah shares that her grandmother has passed away.',
        ne: 'शान्त व्हाट्सएप कुराकानीमा — हान्नाले आफ्नो हजुरआमाको निधन भएको खबर सुनाउँछिन्।',
      },
      register: 'informal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Hey Lakshmi, sorry wegen gestern — meine Oma ist leider gestorben.',
          en: 'Hey Lakshmi, sorry about yesterday — my grandma sadly passed away.',
          ne: 'हे लक्ष्मी, हिजोको लागि सरी — मेरो हजुरआमा बित्नुभयो।',
          focus: ['leider gestorben'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Oh Hannah, das tut mir unendlich leid. Fühl dich fest gedrückt.',
          en: 'Oh Hannah, I am so terribly sorry. Sending you a big hug.',
          ne: 'ओहो हान्ना, सुनेर एकदमै दुःख लाग्यो। मन बलियो पार है।',
          focus: ['das tut mir unendlich leid'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Danke dir. Ich bin gerade einfach ziemlich durch den Wind.',
          en: 'Thank you. I’m just really all over the place right now.',
          ne: 'धन्यवाद। अहिले त मेरो मन पूरै भारी र अलमल भएको छ।',
          focus: ['durch den Wind'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Das ist total verständlich. Du musst jetzt echt nicht antworten.',
          en: 'That’s completely understandable. You really don’t have to reply right now.',
          ne: 'त्यो त स्वाभाविक नै हो। अहिले तिमीले मेसेजको जवाफ दिनै पर्दैन।',
          focus: ['nicht antworten'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Ich meld mich die Tage wieder, okay? Gerade brauch ich Ruhe.',
          en: 'I’ll reach out in a few days, okay? Right now I just need quiet.',
          ne: 'म केही दिनमा फेरि सम्पर्क गर्छु है? अहिले अलि शान्त बस्न मन छ।',
          focus: ['brauch ich Ruhe'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Klar, kein Druck. Ich stell dir morgen einfach Suppe vor die Tür.',
          en: 'Of course, no pressure. I’ll just leave some soup outside your door tomorrow.',
          ne: 'हुन्छ, कुनै दबाब छैन। म भोलि तिम्रो ढोकाबाहिर तातो सुप राखिदिन्छु है।',
          focus: ['kein Druck'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-12-p-1',
      de: 'Hey, wie viele Sätze machst du noch? Können wir uns abwechseln?',
      register: 'informal',
      en: 'Hey, how many sets do you have left? Can we work in together?',
      ne: 'हे, अझै कति सेट बाँकी छ? पालैपालो गर्दा हुन्छ?',
      note: {
        en: 'The standard friendly line at any German gym — almost everyone uses "du" at the gym.',
        ne: 'जिममा मेसिन सेयर गर्ने चल्तीको वाक्य — जिममा प्रायः सबैले "du" नै बोल्छन्।',
      },
    },
    {
      id: 'sf-12-p-2',
      de: 'Was machst du so, wenn du frei hast?',
      register: 'informal',
      en: 'What do you like doing in your free time?',
      ne: 'फुर्सद हुँदा तिमी के–के गर्छौ?',
      note: {
        en: 'Much more natural than textbook "Was sind deine Hobbys?".',
        ne: 'किताबको "Was sind deine Hobbys?" भन्दा यो धेरै स्वाभाविक सुनिन्छ।',
      },
    },
    {
      id: 'sf-12-p-3',
      de: 'Hast du Lust auf einen Spieleabend am Samstag?',
      spoken: "Hast du Bock auf 'nen Spieleabend am Samstag?",
      register: 'informal',
      en: 'Are you up for a board-game night on Saturday?',
      ne: 'शनिबार बोर्ड गेम खेल्ने प्लानमा आउने हो?',
      note: {
        en: 'Germans genuinely love board games — a "Spieleabend" is a classic cozy hangout.',
        ne: 'जर्मनीमा साथीहरूसँग बसेर बोर्ड गेम खेल्ने साँझ एकदमै लोकप्रिय छ।',
      },
    },
    {
      id: 'sf-12-p-4',
      de: 'Gehen wir Sonntag über den Flohmarkt bummeln?',
      register: 'informal',
      en: 'Want to stroll around the flea market on Sunday?',
      ne: 'आइतबार फ्लोमार्केट घुम्न जाने हो?',
      note: {
        en: 'Since regular shops close on Sundays, Flohmärkte are huge weekend spots.',
        ne: 'आइतबार सामान्य पसल बन्द हुने भएकाले फ्लोमार्केट घुम्ने राम्रो विकल्प हुन्छ।',
      },
    },
    {
      id: 'sf-12-p-5',
      de: 'Alles Gute zum Geburtstag!',
      spoken: 'Alles Liebe zum Geburtstag!',
      register: 'neutral',
      en: 'Happy birthday!',
      ne: 'जन्मदिनको धेरै शुभकामना!',
      note: {
        en: 'Also common: "Herzlichen Glückwunsch!" — ONLY say any birthday wish on or after the birthday, never even five minutes early!',
        ne: '"Herzlichen Glückwunsch!" पनि धेरै सुनिन्छ — तर बर्थडेको दिन वा त्यसपछि मात्र भन्नुपर्छ, ५ मिनेट अगाडि पनि कहिल्यै नभन्नुहोस्!',
      },
    },
    {
      id: 'sf-12-p-6',
      de: "Ich hab dir 'ne Kleinigkeit mitgebracht.",
      register: 'informal',
      en: 'I brought you a little something.',
      ne: 'मैले तिम्रो लागि सानो उपहार ल्याइदिएकी छु।',
      note: {
        en: 'Polite, modest way to hand over a birthday gift, chocolates, or flowers.',
        ne: 'बर्थडे गिफ्ट, चकलेट वा फूल दिँदा नम्र देखिने राम्रो वाक्य।',
      },
    },
    {
      id: 'sf-12-p-7',
      de: 'Woher kennst du Lena eigentlich?',
      register: 'informal',
      en: 'So how do you know Lena?',
      ne: 'तिमीले लेनालाई कसरी चिनेको नि?',
      note: {
        en: 'The easiest icebreaker when mingling at a German house party.',
        ne: 'हाउस पार्टीमा नयाँ मान्छेसँग गफ सुरु गर्ने सबैभन्दा सजिलो प्रश्न।',
      },
    },
    {
      id: 'sf-12-p-8',
      de: 'Guten Rutsch ins neue Jahr!',
      spoken: 'Guten Rutsch!',
      register: 'neutral',
      en: 'Have a smooth slide into the new year!',
      ne: 'नयाँ वर्ष रमाइलोसँग सुरु होस्!',
      note: {
        en: 'Say "Guten Rutsch!" BEFORE New Year’s Eve midnight; switch to "Frohes neues Jahr!" only AFTER 0:00.',
        ne: 'नयाँ वर्ष सुरु हुनुअघि "Guten Rutsch!" भनिन्छ — रातको १२ बजेपछि मात्र "Frohes neues Jahr!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-12-p-9',
      de: 'Das tut mir unendlich leid.',
      register: 'informal',
      en: 'I am so deeply sorry.',
      ne: 'यो सुनेर मलाई एकदमै दुःख लाग्यो।',
      note: {
        en: 'Sincere, heartfelt comfort for close friends facing a serious loss.',
        ne: 'मिल्ने साथीलाई गहिरो दुःख पर्दा मनैदेखि साथ जनाउने वाक्य।',
      },
    },
    {
      id: 'sf-12-p-10',
      de: 'Mein herzliches Beileid.',
      register: 'formal',
      en: 'My sincere condolences.',
      ne: 'हार्दिक समवेदना।',
      note: {
        en: 'Standard phrasing for coworkers, neighbors, and condolence cards.',
        ne: 'सहकर्मी, छिमेकी वा शोक कार्डमा लेख्न र भन्न मिल्ने शिष्ट वाक्य।',
      },
    },
    {
      id: 'sf-12-p-11',
      de: 'Sag Bescheid, wenn ich dir irgendwas abnehmen kann.',
      register: 'informal',
      en: 'Let me know if I can take anything off your plate.',
      ne: 'मैले सघाउन मिल्ने केही काम छ भने मलाई भन है।',
      note: {
        en: 'Practical, concrete help often feels gentler than vague "Let me know if you need anything".',
        ne: 'ठोस सहयोग प्रस्ताव गर्दा दुःखमा परेको साथीलाई साँच्चै सजिलो महसुस हुन्छ।',
      },
    },
    {
      id: 'sf-12-p-12',
      de: 'Du musst nicht antworten — ich bin für dich da, okay?',
      register: 'informal',
      en: 'You don’t need to reply — I’m here for you, okay?',
      ne: 'जवाफ फर्काउनै पर्दैन — म सधैं तिम्रो साथमा छु है।',
      note: {
        en: 'Takes the pressure off a grieving friend who is overwhelmed by messages.',
        ne: 'मेसेजको भारी परेका बेला साथीलाई कुनै दबाब नदिई साथ दिने मिठो तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Never wish Happy Birthday early — wait for 0:00!',
        ne: 'समयभन्दा अगाडि बर्थडेको बधाई कहिल्यै नदिनुहोस्!',
      },
      body: {
        en: 'In Germany, wishing someone happy birthday even a few hours before midnight is genuinely considered bad luck ("bringt Unglück"). If friends throw a party the night before ("Reinfeiern"), everyone watches the clock and only cheers "Alles Gute!" at 0:00 on the dot. Same timing logic for New Year: say "Guten Rutsch!" before midnight, and "Frohes neues Jahr!" only after.',
        ne: 'जर्मनीमा जन्मदिनको रातको १२ बज्नुअघि कसैलाई बर्थडेको शुभकामना दिनु अशुभ मानिन्छ। अघिल्लो रातै पार्टी ("Reinfeiern") गर्दा पनि सबैले घडी हेरेर ठ्याक्कै १२ बजे मात्र "Alles Gute!" भन्छन्। नयाँ वर्षमा पनि त्यस्तै: १२ बजेअघि "Guten Rutsch!" र १२ बजेपछि मात्र "Frohes neues Jahr!"।',
      },
      examples: [
        {
          de: 'Ich gratulier dir erst morgen — will ja kein Unglück bringen!',
          en: 'I’ll wait until tomorrow to wish you — don’t want to bring bad luck!',
          ne: 'म भोलि नै बधाई दिन्छु है — अशुभ गर्नु भएन नि!',
        },
        {
          de: 'Guten Rutsch ins neue Jahr!',
          en: 'Have a great transition into the new year! (before midnight Dec 31)',
          ne: 'नयाँ वर्ष रमाइलोसँग सुरु होस्! (डिसेम्बर ३१ राति १२ बजेअघि)',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'The secret to making German friends: Verein & Spieleabend',
        ne: 'जर्मनीमा साथी बनाउने सजिलो बाटो: Verein र Spieleabend',
      },
      body: {
        en: 'Germany runs on local clubs ("Vereine") — for badminton, running, hiking, choir, volunteering, almost anything. Membership is usually very affordable, and showing up weekly builds real friendships fast. Inviting people over for a "Spieleabend" (board-game night) or meeting at a Sunday "Flohmarkt" is just as popular.',
        ne: 'जर्मनीमा ब्याडमिन्टन, दौड, हाइकिङ वा सङ्गीतजस्ता हरेक कुराका स्थानीय क्लब ("Verein") हुन्छन्। शुल्क पनि सस्तो हुन्छ र हप्ताको एकदिन नियमित जाँदा राम्रा साथी बन्छन्। त्यस्तै "Spieleabend" र आइतबारको "Flohmarkt" भेटघाटका चर्चित माध्यम हुन्।',
      },
      examples: [
        {
          de: 'Ich überlege, einem Badminton-Verein beizutreten.',
          en: 'I’m thinking about joining a badminton club.',
          ne: 'म एउटा ब्याडमिन्टन क्लबमा जोइन गर्ने सोच्दै छु।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Showing up in grief: warm presence without pressure',
        ne: 'दुःखको बेला कसरी साथ दिने? (Beileid र न्यानो साथ)',
      },
      body: {
        en: 'In Nepal, families and neighbors naturally gather around a grieving home. In Germany, people often need more private space first — so checking in softly ("Du musst nicht antworten") and offering one concrete gesture (dropping off soup or groceries) means the world to a close friend. Save "Mein herzliches Beileid" for formal ties and cards.',
        ne: 'नेपालमा दुःख पर्दा आफन्त र छिमेकी तुरुन्तै घरमै जम्मा हुन्छन्। जर्मनीमा भने सुरुमा अलि निजी समय चाहिने चलन हुन्छ — त्यसैले मिल्ने साथीलाई "जवाफ दिनु पर्दैन" भनेर सानो व्यावहारिक सहयोग (सुप वा किनमेल) गर्दिँदा ठूलो साथ हुन्छ। औपचारिक सम्बन्ध वा कार्डमा चाहिँ "Mein herzliches Beileid" प्रयोग गर्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Choosing the right tone for sympathy',
          ne: 'सम्बन्धअनुसार दुःखमा बोल्ने तरिका',
        },
        head: ['Situation', 'German', 'Tone'],
        rows: [
          ['Close friend', 'Das tut mir unendlich leid. Ich bin für dich da.', 'Warm & personal'],
          ['Practical care', 'Ich stell dir morgen einfach Suppe vor die Tür.', 'Zero pressure'],
          ['Coworker / Card', 'Mein herzliches Beileid.', 'Respectful & formal'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Welche Hobbys haben Sie in Ihrer Freizeit?',
      spoken: 'Was machst du so, wenn du frei hast?',
      note: {
        en: 'Real people almost never ask "Was sind deine Hobbys?" outside a textbook — try this or "Machst du Sport?".',
        ne: 'वास्तविक कुराकानीमा "Was sind deine Hobbys?" खासै सुनिँदैन — बरु यो वा "Machst du Sport?" सोध्नुहोस्।',
      },
    },
    {
      textbook: 'Alles Gute zum Geburtstag im Voraus!',
      spoken: 'Ich gratulier dir erst morgen — will ja kein Unglück bringen!',
      note: {
        en: 'Wishing early is a real German taboo — wait until midnight, then say "Alles Gute!" or "Alles Liebe!".',
        ne: 'जर्मनीमा जन्मदिनअघि बधाई दिनु साँच्चै अशुभ मानिन्छ — राति १२ बजेपछि मात्र "Alles Gute!" वा "Alles Liebe!" भन्नुहोस्।',
      },
    },
    {
      textbook: 'Ich spreche Ihnen mein tiefstes Beileid aus.',
      spoken: 'Das tut mir unendlich leid. Ich bin für dich da, okay?',
      note: {
        en: 'Use "Mein herzliches Beileid" formally or in cards; with close friends, warm simplicity means more.',
        ne: 'औपचारिक ठाउँ र कार्डमा "Beileid" ठिक छ, तर मिल्ने साथीसँग सरल न्यानो वाक्य नै मन छुन्छ।',
      },
    },
    {
      textbook: 'Darf ich dieses Trainingsgerät ebenfalls benutzen?',
      spoken: 'Wie viele Sätze machst du noch? Können wir uns abwechseln?',
      note: {
        en: 'Quick, friendly, and understood in every gym across Germany.',
        ne: 'छोटो र मिलनसार — जर्मनीका हरेक जिममा यही वाक्य चल्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-12-v-1',
      de: 'Verein',
      article: 'der',
      plural: 'die Vereine',
      pos: 'noun',
      en: 'club, local association',
      ne: 'क्लब, स्थानीय संस्था',
      example: {
        de: 'Jonas spielt jede Woche Badminton im Verein.',
        en: 'Jonas plays badminton at the club every week.',
        ne: 'जोनास हरेक हप्ता क्लबमा ब्याडमिन्टन खेल्छन्।',
      },
    },
    {
      id: 'sf-12-v-2',
      de: 'Fitnessstudio',
      article: 'das',
      plural: 'die Fitnessstudios',
      pos: 'noun',
      en: 'gym',
      ne: 'जिम',
      example: {
        de: 'Nach der Uni gehe ich oft ins Fitnessstudio.',
        en: 'After uni I often go to the gym.',
        ne: 'युनिभर्सिटीपछि म प्रायः जिम जान्छु।',
      },
    },
    {
      id: 'sf-12-v-3',
      de: 'Spieleabend',
      article: 'der',
      plural: 'die Spieleabende',
      pos: 'noun',
      en: 'board-game night',
      ne: 'बोर्ड गेम खेल्ने साँझ',
      example: {
        de: 'Am Samstag machen wir einen gemütlichen Spieleabend in der WG.',
        en: 'On Saturday we’re having a cozy board-game night in the WG.',
        ne: 'शनिबार हामी WG मा रमाइलो बोर्ड गेम खेल्ने साँझ गर्दै छौँ।',
      },
    },
    {
      id: 'sf-12-v-4',
      de: 'Kino',
      article: 'das',
      plural: 'die Kinos',
      pos: 'noun',
      en: 'cinema, movie theater',
      ne: 'फिल्म हल (सिनेमा)',
      example: {
        de: 'Wollen wir heute Abend spontan ins Kino gehen?',
        en: 'Shall we go to the cinema spontaneously tonight?',
        ne: 'आज साँझ यत्तिकै फिल्म हल जाने हो?',
      },
    },
    {
      id: 'sf-12-v-5',
      de: 'Flohmarkt',
      article: 'der',
      plural: 'die Flohmärkte',
      pos: 'noun',
      en: 'flea market',
      ne: 'सेकेन्ड-ह्यान्ड बजार (फ्लोमार्केट)',
      example: {
        de: 'Auf dem Flohmarkt habe ich eine tolle alte Lampe gefunden.',
        en: 'At the flea market I found a great vintage lamp.',
        ne: 'फ्लोमार्केटमा मैले एउटा दामी पुरानो बत्ती भेट्टाएँ।',
      },
    },
    {
      id: 'sf-12-v-6',
      de: 'Geburtstag',
      article: 'der',
      plural: 'die Geburtstage',
      pos: 'noun',
      en: 'birthday',
      ne: 'जन्मदिन (बर्थडे)',
      example: {
        de: 'Alles Gute zum Geburtstag, liebe Lena!',
        en: 'Happy birthday, dear Lena!',
        ne: 'जन्मदिनको धेरै शुभकामना, प्यारी लेना!',
      },
    },
    {
      id: 'sf-12-v-7',
      de: 'Geschenk',
      article: 'das',
      plural: 'die Geschenke',
      pos: 'noun',
      en: 'gift, present',
      ne: 'उपहार (गिफ्ट)',
      example: {
        de: 'Wir legen alle zusammen für ein großes Geschenk.',
        en: 'We’re all pitching in for one big gift.',
        ne: 'हामी सबैजना मिलेर एउटा राम्रो उपहार किन्दै छौँ।',
      },
    },
    {
      id: 'sf-12-v-8',
      de: 'Weihnachtsmarkt',
      article: 'der',
      plural: 'die Weihnachtsmärkte',
      pos: 'noun',
      en: 'Christmas market',
      ne: 'क्रिसमस बजार',
      example: {
        de: 'Im Dezember treffen wir uns auf dem Weihnachtsmarkt am Dom.',
        en: 'In December we’re meeting at the Christmas market by the cathedral.',
        ne: 'डिसेम्बरमा हामी डोमअगाडिको क्रिसमस बजारमा भेट्छौँ।',
      },
    },
    {
      id: 'sf-12-v-9',
      de: 'Beileid',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'condolences',
      ne: 'समवेदना',
      example: {
        de: 'Wir haben ihr eine Karte mit unserem herzlichen Beileid geschrieben.',
        en: 'We wrote her a card with our sincere condolences.',
        ne: 'हामीले उनलाई हार्दिक समवेदनासहित एउटा कार्ड लेख्यौँ।',
      },
    },
    {
      id: 'sf-12-v-10',
      de: 'gratulieren',
      pos: 'verb',
      en: 'to congratulate, to wish happy birthday',
      ne: 'बधाई वा शुभकामना दिनु',
      example: {
        de: 'In Deutschland darf man nie vor dem Geburtstag gratulieren.',
        en: 'In Germany you must never wish happy birthday early.',
        ne: 'जर्मनीमा जन्मदिनअघि कहिल्यै बधाई दिनु हुँदैन।',
      },
    },
    {
      id: 'sf-12-v-11',
      de: 'feiern',
      pos: 'verb',
      en: 'to celebrate, to party',
      ne: 'मनाउनु, पार्टी गर्नु',
      example: {
        de: 'Am Freitag wollen wir Lenas Geburtstag in der WG feiern.',
        en: 'On Friday we want to celebrate Lena’s birthday in the WG.',
        ne: 'शुक्रबार हामी WG मै लेनाको बर्थडे मनाउँदै छौँ।',
      },
    },
    {
      id: 'sf-12-v-12',
      de: 'mitfeiern',
      pos: 'verb',
      en: 'to join in celebrating',
      ne: 'सँगै रमाइलो मनाउनु',
      example: {
        de: 'Komm gern vorbei — je mehr Leute mitfeiern, desto schöner!',
        en: 'Feel free to drop by — the more people celebrate along, the better!',
        ne: 'आऊ है — जति धेरै साथी सँगै रमाइलो गर्छौँ, त्यति मज्जा हुन्छ!',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You want to use the same gym machine as Jonas. Ask politely to alternate sets.',
        ne: 'जिममा जोनासले चलाइरहेको मेसिन तपाईंलाई पनि चलाउनु छ। पालो मिलाएर गर्ने सोध्नुहोस्।',
      },
      cue: {
        de: 'Brauchst du das Gerät hier auch? Ich hab noch zwei Sätze.',
        speaker: 'jonas',
      },
      model: {
        de: 'Ja gern! Können wir uns einfach abwechseln?',
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Können wir uns abwechseln?" is the exact German gym phrase for working in.',
        ne: 'पालैपालो चलाउन सोध्ने सटीक जर्मन वाक्य "Können wir uns abwechseln?" हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The clock strikes midnight on Lena’s birthday. Wish her warmly and hand over a small gift.',
        ne: 'लेनाको बर्थडेमा ठ्याक्कै रातको १२ बज्यो। शुभकामना दिँदै सानो उपहार दिनुहोस्।',
      },
      cue: {
        de: 'Yay, Punkt zwölf — jetzt darfst du endlich!',
        speaker: 'lena',
      },
      model: {
        de: "Alles Gute zum Geburtstag, Lena! Ich hab dir 'ne Kleinigkeit mitgebracht.",
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Waiting until 0:00 and calling your gift "’ne Kleinigkeit" hits two German sweet spots at once.',
        ne: '१२ बजेसम्म कुर्नु र उपहारलाई "’ne Kleinigkeit" भन्नु जर्मन चलनअनुसार एकदम मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You’re mingling at Lena’s house party. Ask a friendly icebreaker question.',
        ne: 'लेनाको हाउस पार्टीमा नयाँ मान्छेसँग गफ सुरु गर्न सहज प्रश्न सोध्नुहोस्।',
      },
      cue: {
        de: 'Hey, coole Party hier, oder? Ich bin übrigens Jonas.',
        speaker: 'jonas',
      },
      model: {
        de: 'Voll! Hi, ich bin Lakshmi — woher kennst du Lena eigentlich?',
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Woher kennst du [Name] eigentlich?" opens up easy party small talk anywhere.',
        ne: '"Woher kennst du ... eigentlich?" पार्टीमा नयाँ मान्छेसँग कुरा अगाडि बढाउने गजब तरिका हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'It’s December 29 and you won’t see Lena until January. Give her the right New Year wish.',
        ne: 'डिसेम्बर २९ हो र अब जनवरीमा मात्र लेनासँग भेट हुन्छ। मिल्दो शुभकामना दिनुहोस्।',
      },
      cue: {
        de: 'Dann sehen wir uns erst im neuen Jahr wieder!',
        speaker: 'lena',
      },
      model: {
        de: 'Ja! Ich wünsch dir schon mal einen guten Rutsch!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Before December 31 midnight, Germans always say "Guten Rutsch!" instead of "Frohes neues Jahr!".',
        ne: 'डिसेम्बर ३१ को मध्यरातअघि सधैं "Guten Rutsch!" भनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah tells you her grandmother passed away. Respond with warmth and zero pressure.',
        ne: 'हान्नाले आफ्नो हजुरआमाको निधन भएको सुनाउँछिन्। दबाब नदिई न्यानो साथ जनाउनुहोस्।',
      },
      cue: {
        de: 'Tut mir leid, meine Oma ist gestern gestorben — ich schaff es heute nicht.',
        speaker: 'hannah',
      },
      model: {
        de: 'Das tut mir unendlich leid. Du musst nicht antworten — ich bin für dich da.',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Simple sincerity + removing the pressure to reply shows real care.',
        ne: 'मनैदेखिको समवेदना र जवाफ दिनु नपर्ने ढुक्कपनले साँचो साथ देखाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Say your top two free-time activities aloud in casual German ("Wenn ich frei habe, …"), and rehearse both "Alles Gute zum Geburtstag!" and "Guten Rutsch!" so the timing rule sticks.',
    ne: 'फुर्सदमा आफूलाई मन पर्ने दुई काम जर्मनमा मुखले भन्नुहोस् ("Wenn ich frei habe, …"), अनि "Alles Gute zum Geburtstag!" र "Guten Rutsch!" को सही समय सम्झँदै अभ्यास गर्नुहोस्।',
  },
};
