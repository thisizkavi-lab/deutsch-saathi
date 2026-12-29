// Part V · Chapter 47 — Modalpartikeln: doch, mal, halt, eben, ja, schon
export default {
  id: 'sf-47',
  level: 'V',
  unit: 'echtes-deutsch',
  status: 'ready',
  scene: 'favor-empty-chair',
  title: {
    de: 'Modalpartikeln: doch, mal, halt, eben, ja, schon',
    en: 'Modal Particles (doch, mal, halt, eben) & Sounding Warm',
    ne: 'जर्मनलाई मिठो बनाउने शब्द: doch, mal, halt, eben, ja, schon',
  },

  canDo: [
    {
      en: 'Soften requests and invitations with doch, mal, and ruhig so they sound warm instead of bossy.',
      ne: 'doch, mal र ruhig जोडेर अनुरोध र निम्तोलाई कडा होइन, न्यानो र मिठो बनाउन सक्छु।',
    },
    {
      en: 'Express calm acceptance (halt/eben), genuine surprise (ja), and warm reassurance (schon).',
      ne: 'halt/eben ले सहज स्वीकार, ja ले मिठो अचम्म अनि schon ले ढाडस दिन सक्छु।',
    },
    {
      en: 'Keep workplace and seminar feedback direct yet friendly using mal, eigentlich, and wohl.',
      ne: 'अफिस र सेमिनारमा mal, eigentlich र wohl प्रयोग गरेर स्पष्ट तर मिलनसार तरिकाले बोल्न सक्छु।',
    },
  ],

  situation: {
    en: 'Cooking dal in her Köln WG with Jonas, reviewing slides with Tobias, and getting feedback from Frau Weber, Lakshmi discovers how tiny unstressed particles turn blunt textbook sentences into warm, natural spoken German.',
    ne: 'कोलोनको WG भान्सामा जोनाससँग दाल पकाउँदा, तोबियाससँग स्लाइड हेर्दा र फ्राउ वेबरसँग फिडब्याक लिँदा लक्ष्मीले स–साना Modalpartikeln ले कसरी रूखो किताबी वाक्यलाई मिठो र न्यानो जर्मन बनाउँछन् भनेर अनुभव गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Same sentence, night-and-day warmth with particles',
        ne: 'एउटै वाक्य: Modalpartikeln हुँदा र नहुँदाको फरक',
      },
      setting: {
        en: 'Evening in the Köln WG kitchen with Jonas — casual "du" full of everyday modal particles.',
        ne: 'बेलुका कोलोनको WG भान्सामा जोनाससँग — दैनिक Modalpartikeln सहितको सहज "du" गफ।',
      },
      register: 'informal',
      scene: 'favor-empty-chair',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Komm doch rein, Jonas! Setz dich ruhig schon mal an den Tisch.',
          en: 'Do come on in, Jonas! Go ahead and grab a seat at the table.',
          ne: 'भित्र आऊ न जोनास! आरामले टेबुलमा बसिहाल है।',
          focus: ['doch', 'ruhig', 'mal'],
        },
        {
          id: 'd1-2',
          speaker: 'jonas',
          de: 'Oh, das riecht ja mega lecker! Was kochst du denn da Schönes?',
          en: 'Oh, that smells seriously amazing! What nice thing are you cooking there?',
          ne: 'ओहो, कस्तो मिठो बास्ना पो आयो त! के मिठो पकाउँदै छौ नि?',
          focus: ['ja', 'denn'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Nepalesisches Dal! Reichst du mir mal kurz das Salz da drüben?',
          spoken: 'Dal! Gibst du mir mal kurz das Salz rüber?',
          en: 'Nepali dal! Could you just pass me the salt from over there?',
          ne: 'नेपाली दाल! उताको नुन एकछिन यता सारिदेऊ न।',
          focus: ['mal'],
        },
        {
          id: 'd1-4',
          speaker: 'jonas',
          de: 'Klar, hier! Ohne „mal“ klingt „Gib mir das Salz!“ gleich wie ein Befehl.',
          en: 'Sure, here! Without "mal", "Give me the salt!" sounds like an order right away.',
          ne: 'ल, लेऊ! "mal" बिना "Gib mir das Salz!" त सिधै हुकुम गरेजस्तो सुनिन्छ।',
          focus: ['Befehl'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Haha, stimmt! Ich darf morgen bei der Präsentation bloß nichts vergessen.',
          en: 'Haha, true! I just mustn\'t forget anything during my presentation tomorrow.',
          ne: 'हाहा, हो त नि! भोलिको प्रेजेन्टेसनमा मैले केही पनि बिर्सनु हुँदैन है।',
          focus: ['bloß'],
        },
        {
          id: 'd1-6',
          speaker: 'jonas',
          de: 'Mach dir keinen Kopf, das schaffst du schon! Du bist top vorbereitet.',
          en: 'Don\'t stress yourself out, you\'ve totally got this! You\'re super prepared.',
          ne: 'चिन्ता नगर, तिमीले गरिहाल्छौ नि! तिम्रो तयारी एकदम गजब छ।',
          focus: ['schon'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Softening work talk with Tobias without sounding weak',
        ne: 'काममा कडा नसुनिई स्पष्ट कुरा राख्ने (तोबियाससँग)',
      },
      setting: {
        en: 'At the office desk with team lead Tobias — direct yet collaborative "du".',
        ne: 'अफिस डेस्कमा टिम लिड तोबियाससँग — स्पष्ट तर मिलनसार "du" कुराकानी।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Sag mal, wie lief gestern eigentlich euer Call mit dem neuen Kunden?',
          en: 'Hey, how did your call with the new client actually go yesterday?',
          ne: 'अनि सुन् न, हिजो नयाँ ग्राहकसँगको कल चाहिँ कस्तो रह्यो नि?',
          focus: ['Sag mal', 'eigentlich'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Echt gut! Nur beim Zeitplan müssen wir halt noch eine Woche drauflegen.',
          en: 'Really well! Only on the timeline, we just have to add one more week.',
          ne: 'एकदम राम्रो! समय तालिकामा चाहिँ एक हप्ता अझै थप्नैपर्ने भयो।',
          focus: ['halt'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Tja, Lieferungen dauern eben manchmal länger. Das können wir nicht wegzaubern.',
          en: 'Well, deliveries just take longer sometimes. We can\'t magically fix that.',
          ne: 'खै, डेलिभरी हुन कहिलेकाहीँ ढिलै त हुन्छ नि। त्यसमा हामी के नै गर्न सक्छौँ र।',
          focus: ['eben'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Können wir heute Nachmittag vielleicht mal kurz über die Folien schauen?',
          spoken: 'Schauen wir heut Nachmittag mal kurz über die Folien?',
          en: 'Could we maybe take a quick look at the slides this afternoon?',
          ne: 'आज दिउँसो एकछिन स्लाइडहरू सँगै हेरौँ कि?',
          focus: ['mal'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Na klar! Schick mir doch einfach gleich den Link in den Chat.',
          en: 'Of course! Just drop me the link in the chat right now.',
          ne: 'भइहाल्छ नि! अहिले नै च्याटमा लिङ्क पठाइदेऊ न।',
          focus: ['doch'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Super, mach ich! Dann sind die Folien bis vier Uhr wohl fertig.',
          en: 'Awesome, will do! Then the slides will probably be ready by four.',
          ne: 'बबाल, पठाइहाल्छु! त्यसो भए ४ बजेसम्म स्लाइड पक्कै तयार हुन्छ होला।',
          focus: ['wohl'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Warm praise & polite nuance with Frau Weber',
        ne: 'औपचारिक Sie मा पनि मिठो प्रशंसा र नम्र प्रश्न',
      },
      setting: {
        en: 'During office hours with Frau Weber — warm formal "Sie" using everyday particles.',
        ne: 'फ्राउ वेबरसँग भेटघाटमा — न्यानो औपचारिक "Sie" र Modalpartikeln को प्रयोग।',
      },
      register: 'formal',
      scene: 'compliment-smile',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Frau Shrestha, Ihr Text ist ja richtig flüssig und klar geworden!',
          en: 'Ms. Shrestha, your paper turned out really smooth and clear!',
          ne: 'फ्राउ श्रेष्ठ, तपाईंको लेख त साँच्चै एकदमै सरल र स्पष्ट पो भएछ!',
          focus: ['ja'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank! Könnten Sie sich Seite drei vielleicht mal kurz anschauen?',
          en: 'Thank you so much! Could you maybe take a quick look at page three?',
          ne: 'धेरै धन्यवाद! पेज नम्बर तीनमा एकछिन यसो हेरिदिनुहुन्छ कि?',
          focus: ['mal'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Zeigen Sie doch mal! Was macht Ihnen bei dem Absatz denn Sorgen?',
          en: 'Go ahead and show me! What\'s worrying you about this paragraph?',
          ne: 'देखाउनुहोस् न! यो प्याराग्राफमा तपाईंलाई के कुराले चिन्ता लागेको नि?',
          focus: ['doch', 'denn'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ich war mir nicht sicher, ob der Übergang eigentlich klar genug ist.',
          en: 'I wasn\'t sure whether the transition is actually clear enough.',
          ne: 'अर्को बुँदामा जाने जोडाइ साँच्चै प्रस्ट छ कि छैन भनेर अलमलमा परेँ।',
          focus: ['eigentlich'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Der passt schon gut — streichen Sie bloß noch den doppelten Satz.',
          en: 'That works fine already — just cut that duplicate sentence.',
          ne: 'त्यो त ठिकै छ नि — दोहोरिएको वाक्य मात्र हटाइदिनुहोस्।',
          focus: ['schon', 'bloß'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Ah, perfekt, das sehe ich sofort! Vielen Dank für den Hinweis.',
          en: 'Ah, perfect, I see that right away! Thank you so much for the tip.',
          ne: 'आहा, बुझिहालेँ! सुझावको लागि धेरै धन्यवाद।',
          focus: ['Hinweis'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-47-p-1',
      de: 'Komm doch rein, setz dich ruhig schon mal!',
      register: 'informal',
      en: 'Do come on in, feel free to take a seat already!',
      ne: 'भित्र आऊ न, आरामले बसिहाल है!',
      note: {
        en: 'Stacking "doch + ruhig + schon mal" turns a bare command into classic German hospitality.',
        ne: '"doch + ruhig + schon mal" सँगै राख्दा रूखो आदेश होइन, एकदमै न्यानो स्वागत सुनिन्छ।',
      },
    },
    {
      id: 'sf-47-p-2',
      de: 'Reichst du mir mal kurz das Salz?',
      spoken: 'Gibst du mir mal kurz das Salz?',
      register: 'informal',
      en: 'Could you quickly pass me the salt?',
      ne: 'नुन एकछिन यता सारिदेऊ न?',
      note: {
        en: '"Mal kurz" shrinks a request so it feels light, tiny, and effortless.',
        ne: '"Mal kurz" ले सानो अनुरोधलाई हलुका र मिठो बनाउँछ।',
      },
    },
    {
      id: 'sf-47-p-3',
      de: 'Schau mal, das ist ja richtig gut geworden!',
      register: 'informal',
      en: 'Look, that actually turned out really great!',
      ne: 'हेर न, यो त साँच्चै कस्तो राम्रो पो भएछ!',
      note: {
        en: 'Soft "ja" radiates genuine pleasant surprise.',
        ne: 'बिस्तारै बोलिने "ja" ले साँचो खुसी र मिठो अचम्म जनाउँछ।',
      },
    },
    {
      id: 'sf-47-p-4',
      de: 'Das Wetter können wir halt nicht ändern — ist eben so.',
      register: 'informal',
      en: 'We just can\'t change the weather — that\'s simply how it is.',
      ne: 'मौसम त हामीले बदल्न सक्दैनौँ नि — त्यस्तै त हो।',
      note: {
        en: '"Halt" (warmer, everyday) and "eben" (a touch crisper) both say "welp, can\'t change it".',
        ne: '"Halt" अलि सहज बोलचालमा र "eben" अलि प्रस्ट रूपमा "त्यस्तै त हो" भन्न प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-47-p-5',
      de: 'Keine Panik vor morgen, das schaffst du schon!',
      register: 'informal',
      en: 'No panicking about tomorrow, you\'ve got this!',
      ne: 'भोलिको चिन्ता नगर, तिमीले गरिहाल्छौ नि!',
      note: {
        en: 'Unstressed "schon" acts like a warm hand on the shoulder.',
        ne: 'हलुका स्वरको "schon" ले "भइहाल्छ नि, चिन्ता नगर" भन्ने ढाडस दिन्छ।',
      },
    },
    {
      id: 'sf-47-p-6',
      de: 'Sag mal, wo warst du gestern eigentlich?',
      register: 'informal',
      en: 'Hey, where were you yesterday anyway?',
      ne: 'अनि सुन् न, हिजो तिमी कता थियौ नि?',
      note: {
        en: '"Eigentlich" makes curiosity sound casual instead of like an interrogation.',
        ne: '"Eigentlich" थप्दा प्रश्न केरकार गरेजस्तो नभई सहज चासो जस्तो सुनिन्छ।',
      },
    },
    {
      id: 'sf-47-p-7',
      de: 'Könnten wir da vielleicht mal kurz draufschauen?',
      register: 'neutral',
      en: 'Could we maybe take a quick look at that together?',
      ne: 'त्यसमा हामी एकछिन यसो नजर लगाऔँ कि?',
      note: {
        en: 'Works with both Tobias (du) and Frau Weber (Sie) to keep work requests collaborative.',
        ne: 'सहकर्मी र सिनियर दुवैसँग मिलनसार पाराले कामको कुरा गर्न मिल्छ।',
      },
    },
    {
      id: 'sf-47-p-8',
      de: 'Was ist denn hier los?',
      register: 'informal',
      en: 'Wait, what\'s going on here?',
      ne: 'यहाँ के भइरहेको हो नि?',
      note: {
        en: '"Denn" warms up W-questions so they sound curious instead of abrupt.',
        ne: 'प्रश्न सोध्दा "denn" थप्दा जिज्ञासा अझ न्यानो सुनिन्छ।',
      },
    },
    {
      id: 'sf-47-p-9',
      de: 'Mach dir bloß keinen Stress!',
      register: 'informal',
      en: 'Please don\'t stress yourself out at all!',
      ne: 'कत्ति पनि तनाव नलेऊ है!',
      note: {
        en: '"Bloß" adds heartfelt emphasis to friendly warnings or reassurance.',
        ne: 'मायाले सचेत गराउँदा वा ढाडस दिँदा "bloß" ले कुरामा जोड दिन्छ।',
      },
    },
    {
      id: 'sf-47-p-10',
      de: 'Das wird schon!',
      spoken: 'Passt schon!',
      register: 'informal',
      en: 'It\'ll work out fine!',
      ne: 'भइहाल्छ नि!',
      note: {
        en: 'Two of the most reassuring everyday German phrases: "Das wird schon!" (it\'ll work out) and "Passt schon!" (all good).',
        ne: 'जर्मनीमा सबैभन्दा धेरै सुनिने दुई न्यानो ढाडस: "Das wird schon!" (भइहाल्छ नि!) र "Passt schon!" (ठिकै छ नि!)।',
      },
    },
    {
      id: 'sf-47-p-11',
      de: 'Du weißt ja, wie das bei der Bahn läuft.',
      register: 'informal',
      en: 'You know how it goes with the trains.',
      ne: 'रेलको हालत कस्तो हुन्छ, तिमीलाई थाहै छ नि।',
      note: {
        en: 'Signals a shared wink — "we both already know this!".',
        ne: '"हामी दुवैलाई थाहै छ नि" भन्ने आत्मीय सङ्केत दिन्छ।',
      },
    },
    {
      id: 'sf-47-p-12',
      de: 'Sie wohnen wohl schon länger in Köln, oder?',
      register: 'formal',
      en: 'You\'ve probably been living in Köln for a while, right?',
      ne: 'तपाईं कोलोनमा बसेको धेरै समय भयो होला, हैन?',
      note: {
        en: '"Wohl" adds a polite, gentle guess ("probably / I suppose").',
        ne: 'शिष्ट तरिकाले "होला है" भनेर अनुमान लगाउँदा "wohl" प्रयोग गरिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'German modal particles work just like Nepali न, नि, पो, त!',
        ne: 'जर्मन Modalpartikeln ठ्याक्कै नेपालीको न, नि, पो, त जस्तै हुन्!',
      },
      body: {
        en: 'English struggles to translate modal particles, so learners often get confused — yet Nepali already uses them in every single sentence! Think of how "भित्र आऊ" sounds stiff while "भित्र आऊ न!" feels warm. German particles add that exact same emotional seasoning.',
        ne: 'अङ्ग्रेजीमा यी शब्दको ठ्याक्कै अर्थ मिल्दैन, त्यसैले धेरैलाई गाह्रो लाग्छ — तर नेपालीमा त हामी हरेक वाक्यमै यस्तै शब्द बोल्छौँ! "भित्र आऊ" रूखो सुनिन्छ, तर "भित्र आऊ न!" भन्दा कति मिठो सुनिन्छ। जर्मनका Modalpartikeln ले ठ्याक्कै त्यही काम गर्छन्।',
      },
      table: {
        caption: {
          en: 'Your instant Nepali-to-German particle map',
          ne: 'नेपाली र जर्मन मिठास थप्ने शब्दहरूको जोडी',
        },
        head: ['German', 'Feel', 'Nepali twin', 'Example'],
        rows: [
          ['mal', 'friendly softener', 'न (यसो ... न)', 'Schau mal! (हेर न!)'],
          ['doch', 'warm invite / nudge', 'न / नि', 'Komm doch rein! (भित्र आऊ न!)'],
          ['ja', 'pleasant surprise / shared fact', 'पो / नि', 'Das ist ja toll! (यो त गजब पो छ!)'],
          ['halt / eben', 'calm shrug', 'त / नै', 'Ist halt so. (त्यस्तै त हो।)'],
          ['schon', 'warm reassurance', 'हाल्छ नि', 'Das wird schon! (भइहाल्छ नि!)'],
          ['denn', 'friendly curiosity', 'नि (प्रश्नमा)', 'Was ist denn los? (के भयो नि?)'],
        ],
      },
    },
    {
      kind: 'watch',
      title: {
        en: 'Keep them unstressed — and right in the middle',
        ne: 'यी शब्दमा जोड नदिई वाक्यको बीचमा सहजै राख्नुहोस्',
      },
      body: {
        en: 'Modal particles sit quietly in the middle of the sentence (right after the verb and pronouns) and carry zero heavy stress. Be careful with "doch": unstressed "Komm doch mit!" is a warm invite, while heavily stressed "Komm DOCH mit!" pushes back against a "no".',
        ne: 'Modalpartikeln वाक्यको बीचतिर हलुका स्वरमा आउँछन्, तिनमा ठुलो जोड दिनुपर्दैन। "doch" मा विशेष ध्यान दिनुहोस्: हलुका "Komm doch mit!" मिठो निम्तो हो, तर जोरले "Komm DOCH mit!" भन्दा चाहिँ अर्काले नाइँ भनेको कुरा काटेर जोड गरेको सुनिन्छ।',
      },
      examples: [
        {
          de: 'Komm doch mit!',
          en: 'Come along, it\'ll be fun! (soft, warm invite)',
          ne: 'जाऊँ न सँगै! (न्यानो निम्तो)',
        },
        {
          de: 'Schick mir das mal kurz rüber.',
          en: 'Send that over to me real quick.',
          ne: 'त्यो मलाई एकछिन पठाइदेऊ न।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Subtle cousins: halt vs. eben, eigentlich, bloß & wohl',
        ne: 'अलि सूक्ष्म फरक: halt र eben, अनि eigentlich, bloß र wohl',
      },
      body: {
        en: '"Halt" and "eben" mean nearly the same thing ("that\'s just how it is"), with "halt" sounding slightly softer and super common in everyday speech across Germany and Austria. "Eigentlich" softens questions ("by the way / actually"), "bloß" intensifies warnings, and "wohl" makes guesses sound polite.',
        ne: '"Halt" र "eben" दुवैको अर्थ करिब उस्तै ("त्यस्तै त हो") हुन्छ; "halt" बोलचालमा अलि नरम र धेरै प्रचलित छ। "Eigentlich" ले प्रश्न हलुका बनाउँछ, "bloß" ले सचेत गराउँदा जोड दिन्छ, अनि "wohl" ले अनुमानलाई शिष्ट बनाउँछ।',
      },
      examples: [
        {
          de: 'Wie heißt der Film eigentlich?',
          en: 'What\'s that movie called again, by the way?',
          ne: 'त्यो फिल्मको नाम चाहिँ के थियो नि?',
        },
        {
          de: 'Vergiss bloß deinen Schirm nicht!',
          en: 'Whatever you do, don\'t forget your umbrella!',
          ne: 'छाताचाहिँ बिर्सँदै नबिर्स है!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Komm rein! Setz dich!',
      spoken: 'Komm doch rein, setz dich ruhig mal!',
      note: {
        en: 'Without "doch / ruhig / mal", bare commands can sound like barking orders — with them, you sound like a warm host.',
        ne: '"doch / ruhig / mal" बिना खाली आदेश रूखो सुनिन्छ — यिनलाई थप्दा एकदम न्यानो स्वागत सुनिन्छ।',
      },
    },
    {
      textbook: 'Das ist eine schöne Überraschung.',
      spoken: 'Oh, das ist ja mega!',
      note: {
        en: 'Soft "ja" adds genuine delight or signals something you both already know.',
        ne: 'हलुका "ja" ले साँचो खुसी वा दुवैलाई थाहा भएको कुरा देखाउँछ।',
      },
    },
    {
      textbook: 'Es wird sicherlich gut ausgehen.',
      spoken: 'Keine Sorge, das wird schon!',
      note: {
        en: '"Schon" = warm reassurance ("it\'ll turn out fine, don\'t worry"). You\'ll also hear "Passt schon!" constantly.',
        ne: '"Schon" ले "चिन्ता नगर, सब राम्रै हुन्छ" भन्ने न्यानो ढाडस दिन्छ। सँगै "Passt schon!" पनि जताततै सुनिन्छ।',
      },
    },
    {
      textbook: 'Wo warst du gestern?',
      spoken: 'Sag mal, wo warst du gestern eigentlich?',
      note: {
        en: 'Adding "Sag mal" and "eigentlich" turns a blunt question into relaxed friend curiosity.',
        ne: '"Sag mal" र "eigentlich" जोड्दा प्रश्न केरकार होइन, साथीको सहज चासो सुनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-47-v-1',
      de: 'doch',
      pos: 'other',
      en: 'modal particle: warm invite / shared reminder',
      ne: 'मिठास थप्ने शब्द (न / नि — निम्तो वा सम्झाउँदा)',
      example: {
        de: 'Komm doch kurz auf einen Tee vorbei!',
        en: 'Do drop by for a quick cup of tea!',
        ne: 'एकछिन चिया खान आऊ न!',
      },
    },
    {
      id: 'sf-47-v-2',
      de: 'mal',
      pos: 'other',
      en: 'modal particle: casual softener ("just / real quick")',
      ne: 'मिठास थप्ने शब्द (यसो / एकछिन ... न)',
      example: {
        de: 'Schau dir das mal in Ruhe an.',
        en: 'Just take a calm look at that.',
        ne: 'यो एकछिन आरामले हेर न।',
      },
    },
    {
      id: 'sf-47-v-3',
      de: 'halt',
      pos: 'other',
      en: 'modal particle: calm shrug ("just / simply")',
      ne: 'मिठास थप्ने शब्द (त / यस्तै त हो)',
      example: {
        de: 'Im November wird es halt früh dunkel.',
        en: 'In November it just gets dark early.',
        ne: 'नोभेम्बरमा त छिट्टै अँध्यारो भइहाल्छ नि।',
      },
    },
    {
      id: 'sf-47-v-4',
      de: 'eben',
      pos: 'other',
      en: 'modal particle: matter-of-fact acceptance ("simply")',
      ne: 'मिठास थप्ने शब्द (त्यही त / नै)',
      example: {
        de: 'Manche Dinge brauchen eben ihre Zeit.',
        en: 'Some things simply take their time.',
        ne: 'कतिपय कुरालाई समय त लागिहाल्छ नि।',
      },
    },
    {
      id: 'sf-47-v-5',
      de: 'ja',
      pos: 'other',
      en: 'modal particle: pleasant surprise / shared knowledge',
      ne: 'मिठास थप्ने शब्द (पो / नि — अचम्म वा साझा कुरा)',
      example: {
        de: 'Du sprichst ja inzwischen super flüssig!',
        en: 'Wow, you speak super fluently now!',
        ne: 'ओहो, तिमी त आजकल कस्तो सरर बोल्ने भइसकेछौ नि!',
      },
    },
    {
      id: 'sf-47-v-6',
      de: 'schon',
      pos: 'other',
      en: 'modal particle: warm reassurance ("it\'ll be fine")',
      ne: 'मिठास थप्ने शब्द (हाल्छ नि — ढाडस दिँदा)',
      example: {
        de: 'Keine Sorge, das klappt schon!',
        en: 'Don\'t worry, it\'ll work out just fine!',
        ne: 'चिन्ता नगर, त्यो मिलिहाल्छ नि!',
      },
    },
    {
      id: 'sf-47-v-7',
      de: 'eigentlich',
      pos: 'adv',
      en: 'actually / by the way (softens curiosity)',
      ne: 'वास्तवमा / अनि चाहिँ',
      example: {
        de: 'Wann fährst du eigentlich nach Nepal?',
        en: 'When are you heading to Nepal, by the way?',
        ne: 'अनि तिमी नेपाल चाहिँ कहिले जाने नि?',
      },
    },
    {
      id: 'sf-47-v-8',
      de: 'bloß',
      pos: 'other',
      en: 'modal particle: urgent/warm emphasis ("just / whatever you do")',
      ne: 'जोड दिने शब्द (मात्र / कत्ति पनि ... है)',
      example: {
        de: 'Mach dir bloß keine unnötigen Gedanken!',
        en: 'Please don\'t overthink it at all!',
        ne: 'बेकारको चिन्ताचाहिँ कत्ति पनि नगर है!',
      },
    },
    {
      id: 'sf-47-v-9',
      de: 'wohl',
      pos: 'other',
      en: 'modal particle: gentle guess ("probably / I suppose")',
      ne: 'अनुमान जनाउने शब्द (होला / सायद)',
      example: {
        de: 'Der Bus steht wohl wieder im Stau.',
        en: 'The bus is probably stuck in traffic again.',
        ne: 'बस फेरि जाममा फस्यो होला।',
      },
    },
    {
      id: 'sf-47-v-10',
      de: 'denn',
      pos: 'other',
      en: 'modal particle: warm curiosity inside questions',
      ne: 'प्रश्नलाई न्यानो बनाउने शब्द (नि)',
      example: {
        de: 'Wie fandest du das Konzert denn?',
        en: 'So how did you like the concert?',
        ne: 'कन्सर्ट चाहिँ कस्तो लाग्यो नि?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Hannah knocks at your WG door looking hesitant. Invite her in warmly using doch and ruhig.',
        ne: 'हान्ना ढोकामा अलि हिच्किचाउँदै उभिएकी छिन्। doch र ruhig जोडेर न्यानो स्वागत गर्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, störe ich grad? Ich wollte nur kurz dein Buch zurückbringen.', speaker: 'hannah' },
      model: { de: 'Quatsch, komm doch rein und setz dich ruhig schon mal!', speaker: 'lakshmi' },
      explain: {
        en: 'Combining "doch" and "ruhig schon mal" instantly melts any hesitation.',
        ne: '"doch" र "ruhig schon mal" ले पाहुनाको सङ्कोच तुरुन्त हटाइदिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas is nervous before his driving test tomorrow. Reassure him warmly with schon.',
        ne: 'जोनास भोलिको ड्राइभिङ टेस्टले नर्भस छन्। schon प्रयोग गरेर न्यानो ढाडस दिनुहोस्।',
      },
      cue: { de: 'Ich bin so nervös wegen morgen — was, wenn ich beim Einparken patze?', speaker: 'jonas' },
      model: { de: 'Mach dir bloß keinen Kopf, das schaffst du schon!', speaker: 'lakshmi' },
      explain: {
        en: '"Bloß keinen Kopf" + "schaffst du schon" is peak warm, everyday German encouragement.',
        ne: '"Bloß keinen Kopf" र "schaffst du schon" ले साँच्चिकै आत्मीय ढाडस दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena shows you the living room she just painted. React with warm surprise using ja.',
        ne: 'लेनाले भर्खर रङ लगाएको बैठक कोठा देखाउँछिन्। ja प्रयोग गरेर मिठो प्रशंसा गर्नुहोस्।',
      },
      cue: { de: 'So, fertig gestrichen! Wie findest du das neue Wohnzimmer?', speaker: 'lena' },
      model: { de: 'Wow, das ist ja richtig schön hell geworden!', speaker: 'lakshmi' },
      explain: {
        en: 'Unstressed "ja" turns a nice compliment into genuine, spontaneous delight.',
        ne: 'हलुका "ja" ले प्रशंसालाई बनावटी होइन, मनैदेखि निस्केको बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'It starts pouring right before your park picnic with Tobias. Respond with a calm halt/eben shrug.',
        ne: 'तोबियाससँग पार्कमा पिकनिक जानुअघि नै झरी पर्न थाल्यो। halt वा eben जोडेर सहज जवाफ दिनुहोस्।',
      },
      cue: { de: 'Na toll, jetzt regnet es doch wieder genau am Samstag!', speaker: 'tobias' },
      model: { de: 'Das Wetter können wir halt nicht ändern — gehen wir eben ins Café!', speaker: 'lakshmi' },
      explain: {
        en: '"Halt" accepts the rain calmly, and "eben" pivots cleanly to Plan B.',
        ne: '"Halt" ले मौसमलाई सहजै स्विकार्छ र "eben" ले अर्को विकल्पमा मोड्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Ask Frau Weber politely to take a quick look at your draft using mal.',
        ne: 'फ्राउ वेबरलाई आफ्नो ड्राफ्ट एकछिन हेरिदिन mal जोडेर नम्रसँग अनुरोध गर्नुहोस्।',
      },
      cue: { de: 'Haben Sie vor der Abgabe noch eine Frage zu Ihrem Entwurf, Frau Shrestha?', speaker: 'weber' },
      model: { de: 'Ja, könnten Sie beim Fazit vielleicht mal kurz draufschauen?', speaker: 'lakshmi' },
      explain: {
        en: '"Vielleicht mal kurz" keeps a formal Sie request polite, light, and respectful of her time.',
        ne: '"Vielleicht mal kurz" ले औपचारिक Sie अनुरोधलाई हल्का, शिष्ट र आदरपूर्ण बनाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Take 3 bare commands right now ("Komm rein!", "Gib mir das Wasser!", "Keine Panik!") and say their warm German upgrades aloud: "Komm doch rein!", "Reichst du mir mal kurz das Wasser?", and "Keine Panik, das wird schon!"',
    ne: 'अहिले नै ३ रूखो वाक्य ("Komm rein!", "Gib mir das Wasser!", "Keine Panik!") लाई मिठो जर्मन बनाएर मुखले बोल्नुहोस्: "Komm doch rein!", "Reichst du mir mal kurz das Wasser?" र "Keine Panik, das wird schon!"',
  },
};
