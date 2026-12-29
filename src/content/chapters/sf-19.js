// Part II · Chapter 19 — WG-Casting, Miete, Vermieter & Reparaturen
export default {
  id: 'sf-19',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'home-living',
  title: {
    de: 'WG-Casting, Miete, Vermieter & Reparaturen',
    en: 'WG Hunting, Leases, Warmmiete & Home Repairs',
    ne: 'WG खोज्ने, भाडा सम्झौता र घर मर्मत',
  },

  canDo: [
    {
      en: 'Shine at a German WG-Casting and explain Sperrkonto or Bürgschaft when new to Schufa.',
      ne: 'जर्मन WG इन्टरभ्यूमा राम्रो प्रभाव पार्न र Schufa नहुँदा Sperrkonto वा Bürgschaft बारे बुझाउन सक्छु।',
    },
    {
      en: 'Decode Kaltmiete vs. Warmmiete, protect your deposit with an Übergabeprotokoll, and confirm Anmeldung.',
      ne: 'Kaltmiete र Warmmiete छुट्याउन, Übergabeprotokoll बाट धरौटी जोगाउन र Anmeldung पक्का गर्न सक्छु।',
    },
    {
      en: 'Report a cold radiator, mold, or repair issue clearly and schedule the technician.',
      ne: 'हिटर नतात्दा, ढुसी (Schimmel) देखिँदा वा मर्मत चाहिँदा घरबेटीलाई स्पष्ट खबर गर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi visits Lena and Jonas for a lively WG-Casting, checks every scratch with landlord Herr Schmidt during move-in, and calls when her winter radiator stays ice-cold. Navigating German housing means knowing both warm roommate vibes and clear tenant rights.',
    ne: 'लक्ष्मी लेना र जोनासको WG मा Casting का लागि जान्छिन्, कोठा सर्दा घरबेटी हेर श्मिटसँग हरेक दाग चेकलिस्टमा लेखाउँछिन् र जाडोमा हिटर नतात्दा मर्मतका लागि फोन गर्छिन्। जर्मनीमा कोठा खोज्न र बस्न मिलनसार बानीसँगै भाडाका स्पष्ट नियम बुझ्नुपर्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Nailing a German WG-Casting',
        ne: 'WG इन्टरभ्यू (Casting) मा मन जित्ने',
      },
      setting: {
        en: 'Touring a bright shared flat in Köln with Lena and Jonas — relaxed "du".',
        ne: 'कोलोनको उज्यालो WG हेर्दै लेना र जोनाससँग कुराकानी — सहज "du"।',
      },
      register: 'informal',
      scene: 'group-intro-three',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Hi Lakshmi, komm rein! Uns ist wichtig, dass es keine Zweck-WG ist.',
          en: 'Hi Lakshmi, come on in! It matters to us that this is not a pure convenience WG.',
          ne: 'हाई लक्ष्मी, भित्र आऊ! हामीलाई यो कोठा मात्र बाँड्ने Zweck-WG नहोस् भन्ने लाग्छ।',
          focus: ['keine Zweck-WG'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Voll schön hier! Ich koch total gern zusammen, mag\'s aber abends auch ruhig.',
          en: 'So lovely here! I love cooking together, though I also like quiet evenings.',
          ne: 'यहाँ कस्तो राम्रो रहेछ! म सँगै खाना पकाउन मन पराउँछु, तर बेलुका अलि शान्त नि मन पर्छ।',
          focus: ['total gern'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Klingt super! Hast du schon eine Schufa oder eine Bürgschaft fürs Zimmer?',
          en: 'Sounds great! Do you already have a Schufa report or a guarantor for the room?',
          ne: 'एकदम राम्रो सुनियो! तिमीसँग Schufa वा कोठाको लागि ग्यारेन्टी कागज (Bürgschaft) छ?',
          focus: ['Schufa', 'Bürgschaft'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ich bin neu hier, hab aber mein Sperrkonto und eine Bürgschaft dabei.',
          en: 'I am new here, but I have my blocked account proof and a guarantor with me.',
          ne: 'म यहाँ नयाँ हुँ, तर मेरो Sperrkonto र Bürgschaft को कागज साथमै छ।',
          focus: ['Sperrkonto'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Top, das reicht dem Vermieter. Die Warmmiete inklusive Nebenkosten liegt bei vierhundertachtzig Euro.',
          en: 'Awesome, that is plenty for the landlord. The warm rent including utilities is 480 euros.',
          ne: 'बढिया, घरबेटीलाई त्यति नै पुग्छ। अतिरिक्त खर्चसमेत जोडेको Warmmiete ४८० युरो हो।',
          focus: ['Warmmiete', 'Nebenkosten'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Mega! Sind Strom und WLAN schon drin, und ist die Anmeldung möglich?',
          en: 'Awesome! Are electricity and Wi-Fi already included, and is city registration possible?',
          ne: 'बबाल! बिजुली र वाइफाइ त्यसैमा जोडेको छ, अनि यहाँ Anmeldung गर्न मिल्छ?',
          focus: ['Strom und WLAN', 'Anmeldung'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Move-in checklist, Wi-Fi & landlord papers',
        ne: 'कोठा सर्दाको चेकलिस्ट र कागजपत्र',
      },
      setting: {
        en: 'Key handover day with landlord Herr Schmidt — polite, attentive "Sie".',
        ne: 'चाबी बुझ्ने दिन घरबेटी हेर श्मिटसँग — विनम्र र चनाखो "Sie"।',
      },
      register: 'formal',
      scene: 'home-living',
      lines: [
        {
          id: 'd2-1',
          speaker: 'schmidt',
          de: 'Willkommen in der Wohnung! Hier sind der Mietvertrag und die drei Schlüssel.',
          en: 'Welcome to the flat! Here are the lease contract and the three keys.',
          ne: 'घरमा स्वागत छ! तपाईंको भाडा सम्झौता र तीनवटा चाबी यहाँ छन्।',
          focus: ['Mietvertrag'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank, Herr Schmidt! Könnten wir diesen Kratzer kurz ins Übergabeprotokoll aufnehmen?',
          en: 'Thank you, Herr Schmidt! Could we note this scratch in the handover report?',
          ne: 'धेरै धन्यवाद, हेर श्मिट! यो कोतरिएको दाग चेकलिस्ट (Übergabeprotokoll) मा लेखिदिनुहुन्छ?',
          focus: ['Übergabeprotokoll'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Gute Idee, das notiere ich sofort — dann gibt\'s später keinen Ärger.',
          en: 'Good idea, I will jot it down right away — then there is no hassle later.',
          ne: 'राम्रो विचार, म अहिल्यै टिपिहाल्छु — पछि कुनै झमेला हुँदैन।',
          focus: ['notiere ich'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Super! Bekomme ich noch die Wohnungsgeberbestätigung für meine Anmeldung beim Bürgeramt?',
          en: 'Great! Will I also get the landlord confirmation for my city registration?',
          ne: 'बढिया! अनि Bürgeramt मा दर्ता गर्न घरबेटीको कागज (Wohnungsgeberbestätigung) पाउँछु?',
          focus: ['Wohnungsgeberbestätigung'],
        },
        {
          id: 'd2-5',
          speaker: 'schmidt',
          de: 'Klar, schon unterschrieben! Die Kaution können Sie gern in drei Raten überweisen.',
          en: 'Sure, already signed! You are welcome to transfer the deposit in three parts.',
          ne: 'हजुर, सही गरेर तयारै छ! धरौटी (Kaution) तीन किस्तामा पठाउन सक्नुहुन्छ।',
          focus: ['Kaution'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Perfekt, vielen Dank! Ich mache die erste Überweisung gleich heute fertig.',
          en: 'Perfect, thank you very much! I will get the first transfer done today.',
          ne: 'एकदम ठिक, धेरै धन्यवाद! म पहिलो किस्ता आजै पठाइहाल्छु।',
          focus: ['erste Überweisung'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Cold radiator, leaks & repair techs',
        ne: 'हिटर नचल्दा वा पानी चुहिँदा मर्मत बोलाउने',
      },
      setting: {
        en: 'Calling landlord Herr Schmidt in November when the radiator will not warm up — "Sie".',
        ne: 'नोभेम्बरको जाडोमा हिटर नतात्दा घरबेटी हेर श्मिटलाई फोन गर्दै — "Sie"।',
      },
      register: 'formal',
      scene: 'home-repair',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Hallo Herr Schmidt, meine Heizung gluckert nur und wird leider gar nicht warm.',
          spoken: 'Hallo Herr Schmidt, die Heizung wird nicht warm — die gluckert nur.',
          en: 'Hello Herr Schmidt, my radiator just gurgles and is not getting warm at all.',
          ne: 'नमस्ते हेर श्मिट, मेरो हिटरबाट पानीको आवाज मात्र आउँछ, तात्दै तात्दैन।',
          focus: ['Heizung', 'nicht warm'],
        },
        {
          id: 'd3-2',
          speaker: 'schmidt',
          de: 'Oh, die muss wohl entlüftet werden. Ich schicke morgen früh den Hausmeister vorbei.',
          en: 'Oh, it probably needs bleeding. I will send the building caretaker by tomorrow morning.',
          ne: 'ओहो, त्यसको हावा निकाल्नुपर्ने भयो। म भोलि बिहानै Hausmeister पठाइदिन्छु।',
          focus: ['Hausmeister'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Super! Und im Bad hab ich in der Ecke etwas dunklen Schimmel entdeckt.',
          en: 'Great! And in the bathroom I spotted a bit of dark mold in the corner.',
          ne: 'बढिया! अनि बाथरुमको कुनामा अलिअलि कालो ढुसी (Schimmel) देखिएको छ।',
          focus: ['Schimmel'],
        },
        {
          id: 'd3-4',
          speaker: 'schmidt',
          de: 'Gut, dass Sie das melden! Der Handwerker schaut sich das gleich mit an.',
          en: 'Good that you reported it! The repair tech will take a look at that too.',
          ne: 'खबर गर्नुभएको राम्रो भयो! मर्मत गर्ने मिस्त्रीले त्यो पनि सँगै हेर्नुहुन्छ।',
          focus: ['Handwerker'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Wann passt\'s dem Handwerker ungefähr? Ab vierzehn Uhr bin ich sicher zu Hause.',
          en: 'Roughly when works for the repair tech? From 2 p.m. on I am definitely home.',
          ne: 'मिस्त्रीलाई लगभग कति बजे मिल्छ होला? दिउँसो २ बजेपछि म पक्का घरमै हुन्छु।',
          focus: ['Wann passt\'s'],
        },
        {
          id: 'd3-6',
          speaker: 'schmidt',
          de: 'Fünfzehn Uhr passt! Immer den Schlüssel mitnehmen, nicht, dass Sie sich aussperren!',
          en: '3 p.m. works! Always take your key with you — don’t lock yourself out!',
          ne: '३ बजे पक्का भयो! बाहिर निस्किँदा सधैँ चाबी साथमै लानुहोला — ढोका लक नहोस् है!',
          focus: ['aussperren'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-19-p-1',
      de: 'Sind in der Warmmiete Strom und WLAN schon drin?',
      spoken: 'Was kommt zur Kaltmiete noch alles drauf — Strom, WLAN, GEZ?',
      register: 'neutral',
      en: 'Are electricity and Wi-Fi already included in the warm rent?',
      ne: 'Warmmiete भित्रै बिजुली र वाइफाइ पनि पर्छ?',
      note: {
        en: 'Always ask! "Warmmiete" covers heating and water, often NOT electricity or internet.',
        ne: 'सधैँ सोध्नुहोस्! Warmmiete मा हिटर र पानी मात्र पर्छ, बिजुली र इन्टरनेट छुट्टै हुन सक्छ।',
      },
    },
    {
      id: 'sf-19-p-2',
      de: 'Ist die Anmeldung hier möglich — bekomme ich eine Wohnungsgeberbestätigung?',
      register: 'formal',
      en: 'Is city registration possible here — will I get a landlord confirmation?',
      ne: 'यहाँ Anmeldung गर्न मिल्छ — घरबेटीको कागज (Wohnungsgeberbestätigung) पाइन्छ?',
      note: {
        en: 'Never move into a room that refuses Anmeldung — you legally need it for tax ID, bank, and visa.',
        ne: 'Anmeldung नमिल्ने कोठा कहिल्यै नलिनुहोस् — बैंक, कर र भिसाका लागि यो अनिवार्य हुन्छ।',
      },
    },
    {
      id: 'sf-19-p-3',
      de: 'Uns ist wichtig, dass es keine Zweck-WG ist.',
      register: 'informal',
      en: 'It matters to us that it is not just a utilitarian WG.',
      ne: 'हामीलाई कोठा मात्र बाँड्ने चिसो WG होइन, मिलनसार घर चाहिएको छ।',
      note: {
        en: '"Zweck-WG" = roommates who barely talk; knowing this word makes WG ads click immediately.',
        ne: 'जर्मन WG विज्ञापनमा "keine Zweck-WG" एकदमै धेरै देखिन्छ।',
      },
    },
    {
      id: 'sf-19-p-4',
      de: 'Ich bin neu in Deutschland — reicht mein Sperrkonto statt einer Schufa?',
      register: 'formal',
      en: 'I am new to Germany — is my blocked account enough instead of a Schufa?',
      ne: 'म जर्मनीमा नयाँ हुँ — Schufa को सट्टा मेरो Sperrkonto ले पुग्छ?',
      note: {
        en: 'International newcomers rarely have a Schufa score yet — Sperrkonto + student ID + Bürgschaft work.',
        ne: 'नयाँ विद्यार्थीसँग Schufa हुँदैन — Sperrkonto, युनिभर्सिटी कागज र Bürgschaft देखाउनुहोस्।',
      },
    },
    {
      id: 'sf-19-p-5',
      de: 'Könnten wir den Kratzer hier kurz ins Übergabeprotokoll aufnehmen?',
      register: 'formal',
      en: 'Could we briefly note this scratch in the handover report?',
      ne: 'यो कोतरिएको दाग चेकलिस्ट (Übergabeprotokoll) मा लेखिदिनुहुन्छ?',
      note: {
        en: 'Protects your Kaution (security deposit) when you move out years later.',
        ne: 'पछि कोठा छोड्दा धरौटी (Kaution) नकाटियोस् भनेर सुरुमै टिपाउनु एकदम जरुरी छ।',
      },
    },
    {
      id: 'sf-19-p-6',
      de: 'Hallo Herr Schmidt, die Heizung im Zimmer wird leider gar nicht warm.',
      register: 'formal',
      en: 'Hello Herr Schmidt, the radiator in my room is not getting warm at all.',
      ne: 'नमस्ते हेर श्मिट, मेरो कोठाको हिटर पटक्कै तातेन।',
      note: {
        en: 'Clear, polite defect report ("Mängelanzeige") — send by email too for a paper trail.',
        ne: 'समस्या स्पष्ट बताउनुहोस् र सम्भव भए इमेलमा पनि पठाएर रेकर्ड राख्नुहोस्।',
      },
    },
    {
      id: 'sf-19-p-7',
      de: 'Unter dem Waschbecken tropft es — können Sie jemanden vorbeischicken?',
      register: 'formal',
      en: 'It is dripping under the sink — can you send someone over?',
      ne: 'बेसिनमुनि पानी चुहिरहेको छ — कसैलाई हेर्न पठाइदिनुहुन्छ?',
      note: {
        en: 'Report water leaks immediately so no water damage builds up.',
        ne: 'पानी चुहिएको देखे तुरुन्तै खबर गर्नुहोस् नत्र पछि ठूलो क्षति हुन सक्छ।',
      },
    },
    {
      id: 'sf-19-p-8',
      de: 'Wann passt\'s dem Handwerker ungefähr?',
      register: 'formal',
      en: 'Roughly when does it suit the repair technician?',
      ne: 'मर्मत गर्ने मिस्त्रीलाई लगभग कति बजे मिल्छ होला?',
      note: {
        en: 'Ask for a time window ("Zeitfenster") so you do not wait home all day.',
        ne: 'दिनभरि कुरेर बस्न नपरोस् भनेर समयको दायरा सोध्नुहोस्।',
      },
    },
    {
      id: 'sf-19-p-9',
      de: 'Mist, ich hab mich ausgesperrt — die Tür ist zugefallen!',
      register: 'informal',
      en: 'Shoot, I locked myself out — the door swung shut!',
      ne: 'बर्बाद भयो, चाबी भित्रै छुट्यो — ढोका आफैँ बन्द भयो!',
      note: {
        en: 'German front doors lock automatically when shut! Leave a spare key with a friend.',
        ne: 'जर्मनीका ढोका बन्द हुनेबित्तिकै आफैँ लक हुन्छन् — मिल्ने साथीकहाँ एउटा अतिरिक्त चाबी राख्नुहोस्।',
      },
    },
    {
      id: 'sf-19-p-10',
      de: 'Ich möchte mein Zimmer fristgerecht zum einunddreißigsten März kündigen.',
      register: 'formal',
      en: 'I would like to give notice on my room on time for March 31.',
      ne: 'म मेरो कोठा म्यादभित्रै मार्च ३१ का लागि छोड्ने सूचना दिन चाहन्छु।',
      note: {
        en: 'Standard German rental notice is 3 full months — always on paper with a real signature!',
        ne: 'जर्मनीमा कोठा छोड्न प्रायः ३ महिनाअघि नै सही गरेको कागजी चिठी दिनुपर्छ।',
      },
    },
    {
      id: 'sf-19-p-11',
      de: 'Wie hoch ist die Kaution und wann bekomme ich sie zurück?',
      register: 'formal',
      en: 'How much is the security deposit and when do I get it back?',
      ne: 'धरौटी (Kaution) कति हो र कोठा छोड्दा कहिले फिर्ता पाइन्छ?',
      note: {
        en: 'By law, Kaution is capped at 3 months of Kaltmiete (never Warmmiete).',
        ne: 'कानुनअनुसार धरौटी ३ महिनाको Kaltmiete भन्दा बढी लिन पाइँदैन।',
      },
    },
    {
      id: 'sf-19-p-12',
      de: 'Ich habe im Bad etwas Schimmel entdeckt und wollte es direkt melden.',
      register: 'formal',
      en: 'I spotted some mold in the bathroom and wanted to report it right away.',
      ne: 'बाथरुममा अलिअलि ढुसी देखियो, त्यसैले तुरुन्तै जानकारी गराउन चाहेँ।',
      note: {
        en: 'Report Schimmel early and open windows wide twice a day (Stoßlüften).',
        ne: 'ढुसी देखिनासाथ खबर गर्नुहोस् र दिनमा दुई पटक झ्याल पूरै खोलेर हावा खेलाउनुहोस्।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Kathmandu flat rent vs. German Kaltmiete, Warmmiete & Nebenkosten',
        ne: 'काठमाडौंको कोठा भाडा र जर्मनीको Kaltmiete / Warmmiete को फरक',
      },
      body: {
        en: 'In Kathmandu, you hear one monthly rent plus electricity/water. In Germany, every listing splits rent into Kaltmiete (cold rent: just the walls) + Nebenkosten (heating, water, trash, building cleaning) = Warmmiete.\n\nWatch out: Strom (electricity), WLAN (internet), and GEZ (the ~18 € broadcasting fee shared by the WG) are often STILL extra on top of Warmmiete!',
        ne: 'काठमाडौंमा एउटै मासिक भाडा भनिन्छ र बिजुली-पानी छुट्टै जोडिन्छ, तर जर्मनीमा भाडा दुई भागमा लेखिन्छ: Kaltmiete (कोठाको मात्र भाडा) + Nebenkosten (हिटर, पानी, फोहोर र सरसफाइ) = Warmmiete।\n\nध्यान दिनुहोस्: धेरैजसो बेला Warmmiete बाहेक पनि बिजुली (Strom), वाइफाइ र GEZ शुल्क (WG ले बाँड्ने) छुट्टै पर्न सक्छ!',
      },
      table: {
        caption: {
          en: 'What makes up your real monthly WG cost',
          ne: 'महिनाको वास्तविक WG खर्चको हिसाब',
        },
        head: ['Term', 'What it covers', 'Check before signing'],
        rows: [
          ['Kaltmiete', 'Base rent for the room/flat', 'Kaution = max 3x Kaltmiete'],
          ['Nebenkosten', 'Heating, water, trash, Hausmeister', 'Yearly bill adjustment possible'],
          ['Warmmiete', 'Kaltmiete + Nebenkosten', 'Ask if Strom & WLAN are inside'],
          ['Kaution', 'Refundable security deposit', 'You may pay in 3 monthly parts'],
        ],
      },
    },
    {
      kind: 'know',
      title: {
        en: 'How to shine at a WG-Casting (even without Schufa)',
        ne: 'WG-Casting मा मन जित्ने र Schufa नहुँदा के देखाउने?',
      },
      body: {
        en: 'A German WG-Casting is not a stiff landlord exam — future roommates just want to see if living together will feel easy and friendly! Be warm, mention what you like cooking or doing, and be honest about cleanliness and quiet hours.\n\nNew to Germany without a Schufa credit score? Calmly offer your Sperrkonto proof, university enrollment (Immatrikulation), or a guarantor letter (Bürgschaft).',
        ne: 'जर्मन WG-Casting कुनै कडा परीक्षा होइन — सँगै बस्दा रमाइलो र सजिलो हुन्छ कि हुँदैन भनेर हेर्ने भेटघाट हो! खुलेर कुरा गर्नुहोस्, सँगै खाना पकाउने वा सफाइ र शान्तिको बानीबारे इमानदार भएर भन्नुहोस्।\n\nनयाँ भएकाले Schufa छैन भने नआत्तिई आफ्नो Sperrkonto, युनिभर्सिटीको कागज (Immatrikulation) वा Bürgschaft देखाउनुहोस्।',
      },
      examples: [
        {
          de: 'Ich koch total gern zusammen, mag\'s abends aber auch mal ruhig.',
          en: 'I love cooking together, though I also like quiet evenings sometimes.',
          ne: 'म सँगै खाना पकाउन मन पराउँछु, अनि बेलुका अलि शान्त वातावरण नि मन पर्छ।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Protect your Kaution — and beware overpriced Schlüsseldienst ads!',
        ne: 'धरौटी (Kaution) जोगाउनुहोस् — र महँगो Schlüsseldienst बाट बच्नुहोस्!',
      },
      body: {
        en: 'Two rookie traps in Germany:\n\n1) On move-in day, write EVERY existing scratch or stain into the Übergabeprotokoll and take timestamped photos — that protects your deposit when you leave.\n2) German doors lock automatically from outside! If you lock yourself out ("ausgesperrt"), NEVER call the first sponsored Google locksmith ad (scammers charge 400 €+). Call your Hausmeister first or keep a spare key with a trusted friend.',
        ne: 'जर्मनीमा नयाँ हुँदा जोगिनुपर्ने दुई कुरा:\n\n१) कोठा सरेकै दिन पहिलेका सबै दाग र कोतरिएको ठाउँ Übergabeprotokoll मा लेखाउनुहोस् र फोटो खिच्नुहोस् — यसले पछि तपाईंको धरौटी जोगाउँछ।\n२) जर्मनीको ढोका बाहिरबाट तान्नासाथ आफैँ लक हुन्छ! चाबी भित्रै छुट्यो भने गुगलको पहिलो विज्ञापनमा देखिने महँगो Schlüsseldienst कहिल्यै नबोलाउनुहोस् (४०० युरोभन्दा बढी ठग्न सक्छन्)। पहिले Hausmeister लाई फोन गर्नुहोस् वा मिल्ने साथीकहाँ अतिरिक्त चाबी राख्नुहोस्।',
      },
      examples: [
        {
          de: 'Könnten wir das kurz ins Übergabeprotokoll aufnehmen?',
          en: 'Could we briefly note that in the handover report?',
          ne: 'कृपया यो चेकलिस्टमा टिपिदिनुहुन्छ?',
        },
        {
          de: 'Hilfe, ich hab mich ausgesperrt!',
          en: 'Help, I locked myself out!',
          ne: 'लौ न, चाबी भित्रै छुटेर ढोका लक भयो!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Wie hoch sind die monatlichen Nebenkosten?',
      spoken: 'Was kommt zur Kaltmiete noch alles drauf — Strom, WLAN, GEZ?',
      note: {
        en: 'Always check what "warm" actually covers so there are zero surprise bills.',
        ne: 'पछि अनपेक्षित बिल नआओस् भनेर सुरुमै के-के अतिरिक्त लाग्छ भनेर प्रस्ट सोध्नुहोस्।',
      },
    },
    {
      textbook: 'Es liegt ein technischer Defekt an der Heizungsanlage vor.',
      spoken: 'Die Heizung gluckert nur und wird nicht warm — muss wahrscheinlich entlüftet werden.',
      note: {
        en: 'Describing the exact symptom helps the Hausmeister fix it on the first visit.',
        ne: 'ठ्याक्कै के भएको हो भनेर भन्दा Hausmeister ले पहिलो पटकमै मर्मत गरिदिन सक्छन्।',
      },
    },
    {
      textbook: 'Wir suchen eine harmonische Wohngemeinschaft.',
      spoken: 'Uns ist wichtig, dass es keine Zweck-WG ist — also gern mal zusammen kochen.',
      note: {
        en: '"Zweck-WG" is one of the most useful everyday housing words in Germany.',
        ne: '"Zweck-WG" शब्द बुझ्नुभयो भने WG खोज्दा घरको माहौल तुरुन्तै चिनिन्छ।',
      },
    },
    {
      textbook: 'Ich habe mich versehentlich aus meiner Wohnung ausgesperrt.',
      spoken: 'Mist, ich hab mich ausgesperrt — die Tür ist einfach zugefallen!',
      note: {
        en: 'Everyone in Germany has this story at least once — leave a spare key with a buddy!',
        ne: 'जर्मनीमा बस्ने लगभग सबैलाई एकचोटि यस्तो पर्छ — साथीकहाँ अतिरिक्त चाबी राख्न नबिर्सनुहोस्!',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-19-v-1',
      de: 'Kaltmiete',
      article: 'die',
      plural: 'die Kaltmieten',
      pos: 'noun',
      en: 'base rent (without utilities)',
      ne: 'आधारभूत कोठा भाडा (हिटर-पानीबाहेक)',
      example: {
        de: 'Die Kaltmiete für das Zimmer beträgt dreihundertachtzig Euro.',
        en: 'The base rent for the room is 380 euros.',
        ne: 'यो कोठाको आधारभूत भाडा ३८० युरो हो।',
      },
    },
    {
      id: 'sf-19-v-2',
      de: 'Warmmiete',
      article: 'die',
      plural: 'die Warmmieten',
      pos: 'noun',
      en: 'rent including heating & utilities',
      ne: 'हिटर र अतिरिक्त खर्चसहितको भाडा',
      example: {
        de: 'Wie hoch ist die Warmmiete pro Monat?',
        en: 'How much is the warm rent per month?',
        ne: 'महिनाको Warmmiete कति पर्छ?',
      },
    },
    {
      id: 'sf-19-v-3',
      de: 'Nebenkosten',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'utilities / additional building costs (plural)',
      ne: 'अतिरिक्त घर खर्च (हिटर, पानी आदि, बहुवचन)',
      example: {
        de: 'Die Nebenkosten für Wasser und Heizung sind schon dabei.',
        en: 'The utilities for water and heating are already included.',
        ne: 'पानी र हिटरको अतिरिक्त खर्च त्यसैमा समावेश छ।',
      },
    },
    {
      id: 'sf-19-v-4',
      de: 'Kaution',
      article: 'die',
      plural: 'die Kautionen',
      pos: 'noun',
      en: 'security deposit',
      ne: 'धरौटी रकम',
      example: {
        de: 'Nach dem Auszug bekomme ich meine Kaution zurück.',
        en: 'After moving out I get my security deposit back.',
        ne: 'कोठा छोडेपछि मैले मेरो धरौटी रकम फिर्ता पाउँछु।',
      },
    },
    {
      id: 'sf-19-v-5',
      de: 'Mietvertrag',
      article: 'der',
      plural: 'die Mietverträge',
      pos: 'noun',
      en: 'rental lease / contract',
      ne: 'घर भाडा सम्झौता',
      example: {
        de: 'Wir unterschreiben heute Nachmittag den Mietvertrag.',
        en: 'We are signing the rental lease this afternoon.',
        ne: 'हामी आज दिउँसो भाडा सम्झौतामा सही गर्दै छौँ।',
      },
    },
    {
      id: 'sf-19-v-6',
      de: 'Vermieter',
      article: 'der',
      plural: 'die Vermieter',
      pos: 'noun',
      en: 'landlord',
      ne: 'घरबेटी',
      example: {
        de: 'Unser Vermieter reagiert bei Problemen immer sehr schnell.',
        en: 'Our landlord always responds very fast when there are issues.',
        ne: 'कुनै समस्या पर्दा हाम्रो घरबेटी सधैँ छिट्टै जवाफ दिनुहुन्छ।',
      },
    },
    {
      id: 'sf-19-v-7',
      de: 'Hausmeister',
      article: 'der',
      plural: 'die Hausmeister',
      pos: 'noun',
      en: 'building caretaker / janitor',
      ne: 'घरको रेखदेख गर्ने कर्मचारी',
      example: {
        de: 'Der Hausmeister kommt morgen früh wegen der Heizung.',
        en: 'The building caretaker is coming tomorrow morning about the heating.',
        ne: 'हिटर हेर्न भोलि बिहानै Hausmeister आउनुहुन्छ।',
      },
    },
    {
      id: 'sf-19-v-8',
      de: 'Übergabeprotokoll',
      article: 'das',
      plural: 'die Übergabeprotokolle',
      pos: 'noun',
      en: 'move-in / move-out inspection report',
      ne: 'कोठा बुझ्ने-बुझाउने चेकलिस्ट',
      example: {
        de: 'Wir schreiben alle alten Kratzer ins Übergabeprotokoll.',
        en: 'We write all existing scratches into the handover report.',
        ne: 'हामी सबै पुराना दागहरू चेकलिस्टमा टिप्छौँ।',
      },
    },
    {
      id: 'sf-19-v-9',
      de: 'Heizung',
      article: 'die',
      plural: 'die Heizungen',
      pos: 'noun',
      en: 'heating / radiator',
      ne: 'हिटर / तातो पार्ने प्रणाली',
      example: {
        de: 'Im Winter wird die Heizung auf Stufe drei schön warm.',
        en: 'In winter the radiator gets nicely warm on setting three.',
        ne: 'जाडोमा हिटर ३ नम्बरमा राख्दा कोठा मज्जाले तात्छ।',
      },
    },
    {
      id: 'sf-19-v-10',
      de: 'Handwerker',
      article: 'der',
      plural: 'die Handwerker',
      pos: 'noun',
      en: 'repair technician / tradesperson',
      ne: 'मर्मत गर्ने मिस्त्री',
      example: {
        de: 'Der Handwerker repariert morgen das Rohr im Bad.',
        en: 'The repair technician is fixing the bathroom pipe tomorrow.',
        ne: 'भोलि मिस्त्रीले बाथरुमको पाइप मर्मत गर्नुहुन्छ।',
      },
    },
    {
      id: 'sf-19-v-11',
      de: 'Schimmel',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'mold / mildew',
      ne: 'ढुसी',
      example: {
        de: 'Regelmäßiges Lüften hilft sehr gut gegen Schimmel.',
        en: 'Airing out regularly helps a lot against mold.',
        ne: 'नियमित झ्याल खोल्दा कोठामा ढुसी लाग्न पाउँदैन।',
      },
    },
    {
      id: 'sf-19-v-12',
      de: 'Schufa',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'German credit score / report',
      ne: 'जर्मन क्रेडिट रिपोर्ट (Schufa)',
      example: {
        de: 'Viele Vermieter fragen bei der Bewerbung nach einer Schufa.',
        en: 'Many landlords ask for a Schufa report when you apply.',
        ne: 'कोठाका लागि आवेदन दिँदा धेरै घरबेटीले Schufa माग्छन्।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'At a WG-Casting, Lena tells you the Warmmiete. Ask if electricity and Wi-Fi are already included.',
        ne: 'WG-Casting मा लेनाले Warmmiete कति हो भन्छिन्। बिजुली र वाइफाइ त्यसैमा छ कि भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Die Warmmiete für das Zimmer liegt bei vierhundertachtzig Euro.', speaker: 'lena' },
      model: { de: 'Sind in der Warmmiete Strom und WLAN schon drin?', speaker: 'lakshmi' },
      explain: {
        en: '"Schon drin?" is super natural spoken German for "already included?"',
        ne: '"Schon drin?" बोलचालमा "त्यसैमा जोडेको छ?" भनेर सोध्ने एकदम सहज तरिका हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you have a Schufa report. Explain calmly that you are new and have your Sperrkonto and Bürgschaft.',
        ne: 'जोनासले Schufa छ कि भनेर सोध्छन्। नयाँ भएकाले Sperrkonto र Bürgschaft छ भन्नुहोस्।',
      },
      cue: { de: 'Hast du schon eine Schufa fürs Zimmer?', speaker: 'jonas' },
      model: { de: 'Ich bin neu hier, hab aber mein Sperrkonto und eine Bürgschaft dabei.', speaker: 'lakshmi' },
      explain: {
        en: 'Offering solid alternatives right away shows landlords and WGs you are organized.',
        ne: 'तुरुन्तै विकल्प कागज देखाउँदा घरबेटी र WG साथीहरू ढुक्क हुन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'On move-in day you spot a scuff on the floor. Ask Herr Schmidt politely to add it to the handover report.',
        ne: 'कोठा सर्ने दिन भुइँमा कोतरिएको देख्नुभयो। हेर श्मिटलाई चेकलिस्टमा टिपिदिन अनुरोध गर्नुहोस्।',
      },
      cue: { de: 'Schauen Sie sich gern kurz im Zimmer um — passt alles?', speaker: 'schmidt' },
      model: { de: 'Könnten wir den Kratzer hier kurz ins Übergabeprotokoll aufnehmen?', speaker: 'lakshmi' },
      explain: {
        en: 'Polite Konjunktiv "Könnten wir …" keeps move-in warm while protecting your Kaution.',
        ne: '"Könnten wir …" भनेर विनम्रतापूर्वक बोल्दा सम्बन्ध पनि राम्रो रहन्छ र धरौटी पनि जोगिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your radiator stays cold in winter. Report the problem clearly to Herr Schmidt.',
        ne: 'जाडोमा तपाईंको हिटर तातेन। हेर श्मिटलाई स्पष्टसँग खबर गर्नुहोस्।',
      },
      cue: { de: 'Schmidt hier, hallo Frau Shrestha! Gibt es ein Problem in der Wohnung?', speaker: 'schmidt' },
      model: { de: 'Hallo Herr Schmidt, die Heizung im Zimmer wird leider gar nicht warm.', speaker: 'lakshmi' },
      explain: {
        en: 'Clear, direct, and polite — landlords appreciate knowing the exact issue quickly.',
        ne: 'सीधा र विनम्र भएर समस्या राख्दा मर्मतको काम छिटो अगाडि बढ्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Before signing your WG lease, confirm that city registration is allowed.',
        ne: 'भाडा सम्झौतामा सही गर्नुअघि Anmeldung गर्न मिल्छ कि मिल्दैन पक्का गर्नुहोस्।',
      },
      cue: { de: 'Haben Sie vor der Unterschrift noch eine Frage zum Zimmer?', speaker: 'schmidt' },
      model: { de: 'Ist die Anmeldung hier möglich — bekomme ich eine Wohnungsgeberbestätigung?', speaker: 'lakshmi' },
      explain: {
        en: 'Naming "Wohnungsgeberbestätigung" confirms you get the exact paper the Bürgeramt requires.',
        ne: '"Wohnungsgeberbestätigung" को नामै लिएर सोध्दा चाहिने मुख्य कागज पक्का हुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Look around your own room right now and practice one short German sentence aloud as if you were doing a move-in check or reporting a repair (e.g. "Die Heizung wird leider nicht warm.").',
    ne: 'अहिले आफ्नै कोठा वरिपरि हेरेर कोठा सर्दा वा मर्मत माग्दा बोल्ने एउटा जर्मन वाक्य ठुलो स्वरमा अभ्यास गर्नुहोस् (जस्तै: "Die Heizung wird leider nicht warm.")।',
  },
};
