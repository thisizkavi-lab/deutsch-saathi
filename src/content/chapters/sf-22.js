// Part II · Chapter 22 — Bürgeramt, Anmeldung & Ausländerbehörde
export default {
  id: 'sf-22',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'bank-post-desk',
  title: {
    de: 'Bürgeramt, Anmeldung & Ausländerbehörde',
    en: 'City Registration, Forms & Immigration Office',
    ne: 'Anmeldung, सरकारी फारम र भिसा कार्यालय',
  },

  canDo: [
    {
      en: 'Complete your city registration (Anmeldung) calmly and catch name or date typos on screen.',
      ne: 'Bürgeramt मा शान्तसँग ठेगाना दर्ता गर्न र स्क्रिनमा नाम वा जन्ममिति मिलेको छ कि जाँच्न सक्छु।',
    },
    {
      en: 'Present your documents at the Ausländerbehörde and ask about a Fiktionsbescheinigung.',
      ne: 'भिसा कार्यालयमा आफ्ना कागजात बुझाउन र बीचको समयको लागि Fiktionsbescheinigung सोध्न सक्छु।',
    },
    {
      en: 'Decode your Steuer-ID and share one Rundfunkbeitrag (GEZ) number in a WG.',
      ne: 'Steuer-ID चिठी बुझ्न र WG मा Rundfunkbeitrag (GEZ) एकपटक मात्र तिर्ने तरिका मिलाउन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi heads to the Bürgeramt in Köln with her neatly organized folder to register her WG address, double-checks her birthday and spelling on the clerk\'s screen, and later handles her residence permit renewal and GEZ letter without stress.',
    ne: 'लक्ष्मी कोलोनको Bürgeramt मा फाइलमा कागजात मिलाएर आफ्नो WG ठेगाना दर्ता गर्न जान्छिन् र स्क्रिनमा आफ्नो नाम-जन्ममिति जाँच्छिन्। त्यसपछि उनी भिसा नवीकरण र घरमा आएको GEZ चिठी पनि तनाव नलिई मिलाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'At the Bürgeramt: city registration smoothly',
        ne: 'नगरपालिका (Bürgeramt) मा ठेगाना दर्ता',
      },
      setting: {
        en: '9:30 a.m., at Desk 4 in the Köln Bürgeramt — formal "Sie".',
        ne: 'बिहान ९:३० बजे, कोलोन Bürgeramt को काउन्टरमा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'bank-post-desk',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Guten Morgen! Sie haben einen Termin zur Anmeldung, richtig?',
          en: 'Good morning! You have an appointment for city registration, right?',
          ne: 'गुड मर्निङ! तपाईंको ठेगाना दर्ता (Anmeldung) को समय हो, हैन?',
          focus: ['Termin zur Anmeldung'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Genau! Hier sind mein Reisepass und die Wohnungsgeberbestätigung.',
          spoken: 'Ja, genau — hier sind Pass und Wohnungsgeberbestätigung.',
          en: 'Exactly! Here are my passport and the landlord confirmation.',
          ne: 'हजुर, ठ्याक्कै! यहाँ मेरो पासपोर्ट र घरबेटीको पुष्टिपत्र छ।',
          focus: ['Wohnungsgeberbestätigung'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Super, schön sortiert! Geburtsdatum ist der fünfzehnte Dritte zweitausendsechs?',
          en: 'Great, nicely organized! Date of birth is March 15th, 2006?',
          ne: 'वाह, राम्ररी मिलाउनुभएको छ! जन्ममिति १५ मार्च २००६ हो?',
          focus: ['fünfzehnte Dritte'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ja, genau. Darf ich kurz schauen, ob mein Name richtig draufsteht?',
          en: 'Yes, exactly. May I take a quick look to see if my name is spelled right?',
          ne: 'हजुर, ठिक छ। मेरो नाम सही लेखिएको छ कि म एकछिन हेर्न सक्छु?',
          focus: ['richtig draufsteht'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Gern, schauen Sie mal — stimmt „Schrestha“ so für die Meldebestätigung?',
          en: 'Sure, take a look — is "Schrestha" right for the registration certificate?',
          ne: 'हुन्छ, हेर्नुहोस् न — दर्ता प्रमाणपत्रमा "Schrestha" ठिक छ?',
          focus: ['schauen Sie mal', 'Meldebestätigung'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Fast — ohne C nach dem S, bitte: S-H-R! Vielen Dank!',
          en: 'Almost — no C after the S, please: S-H-R! Thanks so much!',
          ne: 'अलि मिलेन — S पछि C नराखी है: S-H-R! धेरै धन्यवाद!',
          focus: ['ohne C nach dem S'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'At the Ausländerbehörde: extending a residence permit',
        ne: 'भिसा कार्यालयमा Aufenthaltstitel थप्ने कुरा',
      },
      setting: {
        en: '11:00 a.m., residence permit desk with Frau Weber — formal "Sie".',
        ne: 'बिहान ११ बजे, भिसा कार्यालयमा फ्राउ वेबरसँग — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Guten Tag, Frau Shrestha! Sie möchten Ihren Aufenthaltstitel verlängern?',
          en: 'Hello, Ms. Shrestha! You\'d like to extend your residence permit?',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! तपाईं आफ्नो बसाइ अनुमति थप्न चाहनुहुन्छ?',
          focus: ['Aufenthaltstitel verlängern'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Ja, genau. Hier sind Immatrikulation, Krankenkasse und mein Sperrkonto-Nachweis.',
          en: 'Yes, exactly. Here are my enrollment, health insurance, and blocked-account proof.',
          ne: 'हजुर। यहाँ मेरो भर्ना प्रमाणपत्र, स्वास्थ्य बिमा र ब्लक्ड अकाउन्टको कागज छ।',
          focus: ['Sperrkonto-Nachweis'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Das sieht vollständig aus. Fehlen nur noch die biometrischen Passfotos.',
          en: 'That looks complete. All that\'s left are the biometric passport photos.',
          ne: 'सबै कागजात पूरा देखिन्छन्। अब बायोमेट्रिक पासपोर्ट फोटो मात्र चाहियो।',
          focus: ['vollständig'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Die hab ich gleich hier im Ordner! Fehlen sonst noch Unterlagen?',
          en: 'I have them right here in my folder! Are any other documents missing?',
          ne: 'ती यही फाइलमै छन्! अरू कुनै कागजात पुगेको छैन कि?',
          focus: ['Unterlagen'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Gar nichts mehr. Die neue eAT-Karte dauert etwa sechs Wochen.',
          en: 'Nothing else at all. The new eAT card takes about six weeks.',
          ne: 'अरू केही पर्दैन। नयाँ eAT कार्ड आउन करिब छ हप्ता लाग्छ।',
          focus: ['etwa sechs Wochen'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Bekomme ich für die Übergangszeit eine Fiktionsbescheinigung?',
          en: 'Will I get an interim certificate (Fiktionsbescheinigung) for the meantime?',
          ne: 'कार्ड नआउन्जेल बीचको समयको लागि मलाई Fiktionsbescheinigung मिल्छ?',
          focus: ['Fiktionsbescheinigung'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Sorting official mail: Steuer-ID & GEZ in a WG',
        ne: 'WG मा सरकारी चिठी: Steuer-ID र GEZ',
      },
      setting: {
        en: 'Evening in the WG kitchen with Lena — casual "du".',
        ne: 'बेलुका WG भान्सामा लेनासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'home-living',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Hey Lena, heute lagen zwei Amtsbriefe im Briefkasten — einmal Steuer-ID!',
          en: 'Hey Lena, there were two official letters in the mailbox today — one is my tax ID!',
          ne: 'हे लेना, आज चिठी बाकसमा दुइटा सरकारी चिठी आएछ — एउटा Steuer-ID हो!',
          focus: ['Steuer-ID'],
        },
        {
          id: 'd3-2',
          speaker: 'lena',
          de: 'Nice, die Steuer-ID brauchst du für deinen Nebenjob. Was ist der andere?',
          en: 'Nice, you need the tax ID for your part-time job. What\'s the other one?',
          ne: 'राम्रो भयो, पार्ट-टाइम कामको लागि Steuer-ID चाहिन्छ। अर्को चाहिँ के हो?',
          focus: ['Nebenjob'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Vom Rundfunkbeitrag — muss ich jetzt wirklich extra GEZ zahlen?',
          spoken: 'Der GEZ-Brief! Muss ich das jetzt auch noch zahlen?',
          en: 'From the broadcasting fee — do I really have to pay GEZ separately now?',
          ne: 'Rundfunkbeitrag को चिठी — के अब मैले छुट्टै GEZ तिर्नुपर्छ?',
          focus: ['Rundfunkbeitrag', 'GEZ'],
        },
        {
          id: 'd3-4',
          speaker: 'lena',
          de: 'Nee, keine Panik! In einer WG zahlt man nur einmal pro Wohnung.',
          en: 'Nah, don\'t panic! In a shared flat you only pay once per apartment.',
          ne: 'अहँ, नआत्तिऊ! WG मा एउटा फ्ल्याटको लागि एकपटक मात्र तिरिन्छ।',
          focus: ['einmal pro Wohnung'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Echt? Dann brauch ich einfach deine Beitragsnummer fürs Online-Formular?',
          en: 'Really? So I just need your account number for the online form?',
          ne: 'साँच्चै? त्यसो भए अनलाइन फारममा तिम्रो Beitragsnummer राखे पुग्छ?',
          focus: ['Beitragsnummer'],
        },
        {
          id: 'd3-6',
          speaker: 'lena',
          de: 'Genau! Ich schick sie dir gleich, und wir teilen den Betrag durch zwei.',
          en: 'Exactly! I\'ll text it to you now, and we split the amount in half.',
          ne: 'ठ्याक्कै! म अहिले नै पठाइदिन्छु, अनि पैसा हामी आधा-आधा बाँडौँला।',
          focus: ['teilen den Betrag'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-22-p-1',
      de: 'Guten Tag, ich habe um 9:30 Uhr einen Termin zur Anmeldung.',
      spoken: 'Hallo, ich hab um halb zehn \'nen Termin zur Anmeldung.',
      register: 'formal',
      en: 'Hello, I have a 9:30 appointment for city registration.',
      ne: 'नमस्ते, मेरो ९:३० बजे ठेगाना दर्ताको समय छ।',
      note: {
        en: 'Keep your booking code (Vorgangsnummer) ready — screens call you by that number.',
        ne: 'बुक गर्दा पाएको नम्बर तयार राख्नुहोस्, हलको स्क्रिनमा त्यही नम्बर बोलाइन्छ।',
      },
    },
    {
      id: 'sf-22-p-2',
      de: 'Hier sind mein Reisepass und die Wohnungsgeberbestätigung.',
      register: 'formal',
      en: 'Here are my passport and the landlord confirmation.',
      ne: 'यहाँ मेरो पासपोर्ट र घरबेटीको पुष्टिपत्र छ।',
      note: {
        en: 'Without the signed Wohnungsgeberbestätigung from your landlord/main tenant, you can\'t register.',
        ne: 'घरबेटी वा मुख्य भाडावालले सही गरेको यो कागजबिना Anmeldung हुँदैन।',
      },
    },
    {
      id: 'sf-22-p-3',
      de: 'Könnte ich kurz schauen, ob mein Name richtig geschrieben ist?',
      spoken: 'Darf ich kurz gucken, ob mein Name richtig draufsteht?',
      register: 'formal',
      en: 'Could I quickly check whether my name is spelled right?',
      ne: 'मेरो नाम सही लेखिएको छ कि म एकछिन हेर्न सक्छु?',
      note: {
        en: 'Always check before they print! Fixing a typo later takes weeks.',
        ne: 'प्रिन्ट हुनुअघि नै हेरिहाल्नुहोस्, नत्र पछि गल्ती सच्याउन हप्तौँ लाग्छ।',
      },
    },
    {
      id: 'sf-22-p-4',
      de: 'Mein Geburtsdatum ist der fünfzehnte Dritte zweitausendsechs.',
      register: 'formal',
      en: 'My date of birth is March 15th, 2006 (15.03.2006).',
      ne: 'मेरो जन्ममिति १५ मार्च २००६ हो।',
      note: {
        en: 'German dates are always DD.MM.YYYY — day first, month second, spoken as ordinals.',
        ne: 'जर्मनीमा मिति सधैं दिन.महिना.वर्ष (DD.MM.YYYY) क्रममा लेखिन्छ र बोलिन्छ।',
      },
    },
    {
      id: 'sf-22-p-5',
      de: 'Welche Unterlagen fehlen noch für die Verlängerung?',
      register: 'formal',
      en: 'Which documents are still missing for the extension?',
      ne: 'म्याद थप्न अझै कुन-कुन कागजात बाँकी छन्?',
      note: {
        en: 'Ask this before leaving the desk so you don\'t get surprised by a letter weeks later.',
        ne: 'काउन्टर छोड्नुअघि यो सोध्दा पछि कागज नपुगेर अड्किने झन्झट हुँदैन।',
      },
    },
    {
      id: 'sf-22-p-6',
      de: 'Bekomme ich für die Übergangszeit eine Fiktionsbescheinigung?',
      register: 'formal',
      en: 'Do I get an interim certificate for the waiting period?',
      ne: 'कार्ड आउनुअघिको समयको लागि मलाई Fiktionsbescheinigung मिल्छ?',
      note: {
        en: 'Crucial if your old visa expires soon or if you plan to travel abroad.',
        ne: 'पुरानो भिसा सकिन लाग्दा वा बाहिर यात्रा गर्नुपर्दा यो कागज एकदम जरुरी हुन्छ।',
      },
    },
    {
      id: 'sf-22-p-7',
      de: 'Wie lange dauert\'s ungefähr, bis die Karte abholbereit ist?',
      register: 'formal',
      en: 'Roughly how long does it take until the card is ready for pickup?',
      ne: 'कार्ड लिन तयार हुन करिब कति समय लाग्छ?',
      note: {
        en: 'Ask whether they send a PIN letter by post before pickup.',
        ne: 'कार्ड लिनुअघि हुलाकमा PIN चिठी आउँछ कि भनेर पनि बुझ्नु राम्रो।',
      },
    },
    {
      id: 'sf-22-p-8',
      de: 'Könnten Sie das bitte etwas langsamer wiederholen?',
      register: 'formal',
      en: 'Could you please repeat that a bit slower?',
      ne: 'कृपया त्यो अलि बिस्तारै दोहोर्याइदिनुहुन्छ?',
      note: {
        en: 'Never nod if you missed an office instruction — asking calmly always earns respect.',
        ne: 'कार्यालयको कुरा नबुझी टाउको नहल्लाउनुहोस्, शान्तसँग फेरि सोध्दा सहजै बताउँछन्।',
      },
    },
    {
      id: 'sf-22-p-9',
      de: 'Kann ich das Dokument auch online oder per Mail nachreichen?',
      register: 'formal',
      en: 'Can I submit that document later online or by email?',
      ne: 'यो कागजात पछि अनलाइन वा इमेलबाट बुझाउन मिल्छ?',
      note: {
        en: '"nachreichen" = hand in a missing document later — super handy Amt verb!',
        ne: 'नपुगेको कागज पछि बुझाउन "nachreichen" भन्ने शब्द धेरै चल्छ।',
      },
    },
    {
      id: 'sf-22-p-10',
      de: 'Meine Mitbewohnerin zahlt schon GEZ — ich brauche nur ihre Beitragsnummer.',
      register: 'informal',
      en: 'My flatmate already pays GEZ — I just need her account number.',
      ne: 'मेरी WG साथीले पहिले नै GEZ तिर्छिन् — मलाई उनको नम्बर मात्र भए पुग्छ।',
      note: {
        en: 'Never ignore the Rundfunkbeitrag letter! Link to your flatmate\'s number online right away.',
        ne: 'Rundfunkbeitrag को चिठी बेवास्ता नगर्नुहोस्, अनलाइनमा साथीको नम्बर तुरुन्त जोड्नुहोस्।',
      },
    },
    {
      id: 'sf-22-p-11',
      de: 'Die Steuer-ID kommt automatisch per Post nach der Anmeldung.',
      register: 'neutral',
      en: 'Your tax ID arrives automatically by post after city registration.',
      ne: 'Anmeldung गरेपछि Steuer-ID आफैँ हुलाकमा आउँछ।',
      note: {
        en: 'Make sure your surname is clearly written on your WG mailbox so letters don\'t bounce back!',
        ne: 'चिठी नफर्कियोस् भन्नको लागि WG को चिठी बाकसमा आफ्नो थर स्पष्ट टाँस्नुहोस्।',
      },
    },
    {
      id: 'sf-22-p-12',
      de: 'Könnten Sie mir kurz eine Bestätigung darüber geben?',
      register: 'formal',
      en: 'Could you quickly give me a written confirmation of that?',
      ne: 'यसको सानो लिखित पुष्टि मलाई दिनुहुन्छ?',
      note: {
        en: 'In Germany, paper proof ("Bestätigung") is gold at every office.',
        ne: 'जर्मनीका कार्यालयमा लिखित पुष्टिपत्र साथमा हुँदा धेरै ढुक्क हुन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'The magic German Ordner (folder) opens every office door',
        ne: 'जर्मन कार्यालयमा मिलेको फाइल (Ordner) नै सबैभन्दा ठूलो शक्ति',
      },
      body: {
        en: 'German offices still run heavily on clean paper copies. Walking in with a slim folder holding your passport, Wohnungsgeberbestätigung, printed appointment email, and photocopies immediately puts clerks in a great mood — you will often hear "Super, schön sortiert!"',
        ne: 'जर्मनीका धेरैजसो सरकारी कार्यालयमा अझै कागजी कपी नै चल्छ। पासपोर्ट, घरबेटीको पुष्टिपत्र, अपोइन्टमेन्ट प्रिन्ट र फोटोकपी सफा फाइलमा मिलाएर जाँदा कर्मचारी खुसी हुन्छन् र काम छिटो बन्छ।',
      },
      examples: [
        {
          de: 'Ich hab alles einmal im Original und als Kopie dabei.',
          en: 'I brought everything both as originals and copies.',
          ne: 'मैले सबैको सक्कल र फोटोकपी दुवै ल्याएको छु।',
        },
        {
          de: 'Soll ich Ihnen die Kopie direkt dalassen?',
          en: 'Should I leave the copy with you right here?',
          ne: 'फोटोकपी यहीँ छोडिदिऊँ?',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'DD.MM.YYYY & your surname on the mailbox',
        ne: 'मिति DD.MM.YYYY र चिठी बाकसमा आफ्नो नाम',
      },
      body: {
        en: 'Two tiny details prevent 90% of German bureaucracy headaches: first, dates are always day-month-year (15.03.2006 = fünfzehnter Dritter); second, put your last name on the WG mailbox the very day you move in — otherwise your Steuer-ID and bank PIN vanish back to sender!',
        ne: 'दुइटा साना कुराले जर्मनीको ९०% कागजी झन्झट बचाउँछ: मिति सधैं दिन-महिना-वर्ष (15.03.2006) हुन्छ, अनि WG सरेकै दिन बाहिरको चिठी बाकसमा आफ्नो थर टाँस्नुहोस् — नत्र Steuer-ID र बैंक कार्ड फर्केर जान्छ।',
      },
      examples: [
        {
          de: 'Mein Name steht schon unten am Briefkasten.',
          en: 'My name is already on the mailbox downstairs.',
          ne: 'तलको चिठी बाकसमा मेरो नाम टाँसिसकेको छ।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Why Nepali speakers should check spelling on screen',
        ne: 'नेपाली नाम स्क्रिनमा हेरेर पक्का किन गर्ने?',
      },
      body: {
        en: 'German clerks often hear "Sh" as German "Sch" (writing "Schrestha" instead of "Shrestha") or mix up middle names. Politely asking "Darf ich kurz schauen, ob mein Name richtig draufsteht?" before they hit print saves huge trouble with banks and visas.',
        ne: 'जर्मन कर्मचारीले "Sh" सुन्दा प्रायः "Sch" लेखिदिने ("Schrestha") वा बीचको नाम उल्टो पार्ने गर्छन्। प्रिन्ट गर्नुअघि नै नम्र भएर स्क्रिनमा नाम हेर्दा पछि बैंक र भिसामा समस्या आउँदैन।',
      },
      examples: [
        {
          de: 'Shrestha — ohne C nach dem S, bitte!',
          en: 'Shrestha — without a C after the S, please!',
          ne: 'श्रेष्ठ — S पछि C नराखी है!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich möchte meinen Wohnsitz anmelden.',
      spoken: 'Ich hab \'nen Termin zur Anmeldung — hier sind alle Unterlagen.',
      note: {
        en: 'Bring printed paper copies in a neat folder ("Ordner") — German offices love prepared folders.',
        ne: 'कागजात सफा फाइलमा मिलाएर लैजानुहोस् — जर्मन कार्यालयमा यो बानी धेरै मन पराउँछन्।',
      },
    },
    {
      textbook: 'Ich möchte meine Wohnung über die Beitragsnummer meiner Mitbewohnerin anmelden.',
      spoken: 'Meine Mitbewohnerin zahlt schon GEZ — ich brauch nur ihre Beitragsnummer.',
      note: {
        en: 'In a WG, you only pay Rundfunkbeitrag ONCE per apartment, never per person!',
        ne: 'WG मा Rundfunkbeitrag (GEZ) एउटा फ्ल्याटको एकपटक मात्र तिरिन्छ, हरेक मान्छेले छुट्टै होइन।',
      },
    },
    {
      textbook: 'Wann wird mein elektronischer Aufenthaltstitel fertiggestellt?',
      spoken: 'Wie lange dauert\'s ungefähr, bis die Karte abholbereit ist?',
      note: {
        en: 'Clear, calm, practical phrasing that works smoothly at busy counters.',
        ne: 'व्यस्त काउन्टरमा सजिलो, स्पष्ट र व्यावहारिक बोलीले काम छिटो बन्छ।',
      },
    },
    {
      textbook: 'Darf ich die fehlenden Dokumente postalisch übersenden?',
      spoken: 'Kann ich das noch kurz per Mail nachreichen?',
      note: {
        en: '"nachreichen" is the everyday word everyone uses for sending a missing document later.',
        ne: 'नपुगेको कागज पछि पठाउन बोलचालमा "nachreichen" नै प्रयोग हुन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-22-v-1',
      de: 'Bürgeramt',
      article: 'das',
      plural: 'die Bürgerämter',
      pos: 'noun',
      en: 'citizens\' registration office',
      ne: 'नगरपालिका दर्ता कार्यालय',
      example: {
        de: 'Morgen früh habe ich einen Termin beim Bürgeramt.',
        en: 'Tomorrow morning I have an appointment at the citizens\' office.',
        ne: 'भोलि बिहान मेरो Bürgeramt मा समय छ।',
      },
    },
    {
      id: 'sf-22-v-2',
      de: 'Anmeldung',
      article: 'die',
      plural: 'die Anmeldungen',
      pos: 'noun',
      en: 'address registration',
      ne: 'ठेगाना दर्ता',
      example: {
        de: 'Nach dem Umzug muss man die Anmeldung innerhalb von zwei Wochen machen.',
        en: 'After moving, you have to register your address within two weeks.',
        ne: 'कोठा सरेको दुई हप्ताभित्र ठेगाना दर्ता गर्नुपर्छ।',
      },
    },
    {
      id: 'sf-22-v-3',
      de: 'Meldebestätigung',
      article: 'die',
      plural: 'die Meldebestätigungen',
      pos: 'noun',
      en: 'registration certificate',
      ne: 'ठेगाना दर्ता प्रमाणपत्र',
      example: {
        de: 'Für das Bankkonto brauche ich meine Meldebestätigung.',
        en: 'I need my registration certificate for the bank account.',
        ne: 'बैंक खाता खोल्न मलाई ठेगाना दर्ता प्रमाणपत्र चाहिन्छ।',
      },
    },
    {
      id: 'sf-22-v-4',
      de: 'Ausländerbehörde',
      article: 'die',
      plural: 'die Ausländerbehörden',
      pos: 'noun',
      en: 'immigration office',
      ne: 'विदेशी नागरिक / भिसा कार्यालय',
      example: {
        de: 'Die Ausländerbehörde schickt mir den Abholtermin per Mail.',
        en: 'The immigration office will email me the pickup appointment.',
        ne: 'भिसा कार्यालयले कार्ड लिने समय इमेलमा पठाउँछ।',
      },
    },
    {
      id: 'sf-22-v-5',
      de: 'Aufenthaltstitel',
      article: 'der',
      plural: 'die Aufenthaltstitel',
      pos: 'noun',
      en: 'residence permit',
      ne: 'बसाइ अनुमति (रेसिडेन्स परमिट)',
      example: {
        de: 'Ich muss meinen Aufenthaltstitel rechtzeitig verlängern.',
        en: 'I have to extend my residence permit in time.',
        ne: 'मैले मेरो बसाइ अनुमति समयमै थप्नुपर्छ।',
      },
    },
    {
      id: 'sf-22-v-6',
      de: 'Fiktionsbescheinigung',
      article: 'die',
      plural: 'die Fiktionsbescheinigungen',
      pos: 'noun',
      en: 'interim residence certificate',
      ne: 'अस्थायी बसाइ पुष्टिपत्र',
      example: {
        de: 'Mit der Fiktionsbescheinigung bleibe ich während der Wartezeit abgesichert.',
        en: 'With the interim certificate I stay covered during the wait.',
        ne: 'कार्ड कुर्ने समयमा Fiktionsbescheinigung ले कानुनी सुरक्षा दिन्छ।',
      },
    },
    {
      id: 'sf-22-v-7',
      de: 'Steuer-ID',
      article: 'die',
      plural: 'die Steuer-IDs',
      pos: 'noun',
      en: 'German tax ID number',
      ne: 'कर पहिचान नम्बर (Steuer-ID)',
      example: {
        de: 'Mein Arbeitgeber fragt nach meiner Steuer-ID.',
        en: 'My employer is asking for my tax ID.',
        ne: 'मेरो अफिसले मेरो Steuer-ID मागेको छ।',
      },
    },
    {
      id: 'sf-22-v-8',
      de: 'Rundfunkbeitrag',
      article: 'der',
      plural: 'die Rundfunkbeiträge',
      pos: 'noun',
      en: 'public broadcasting fee (GEZ)',
      ne: 'रेडियो-टिभी शुल्क (GEZ)',
      example: {
        de: 'In unserer WG teilen wir den Rundfunkbeitrag fair auf.',
        en: 'In our WG we split the broadcasting fee fairly.',
        ne: 'हाम्रो WG मा हामी Rundfunkbeitrag बराबर बाँड्छौँ।',
      },
    },
    {
      id: 'sf-22-v-9',
      de: 'Formular',
      article: 'das',
      plural: 'die Formulare',
      pos: 'noun',
      en: 'form',
      ne: 'फारम',
      example: {
        de: 'Ich habe das Formular schon zu Hause ausgefüllt.',
        en: 'I already filled out the form at home.',
        ne: 'मैले फारम घरमै भरिसकेको छु।',
      },
    },
    {
      id: 'sf-22-v-10',
      de: 'Unterlagen',
      article: 'die',
      plural: 'die Unterlagen',
      pos: 'noun',
      en: 'documents / paperwork (plural)',
      ne: 'कागजातहरू',
      example: {
        de: 'Alle Unterlagen liegen ordentlich in meinem Ordner.',
        en: 'All documents are neatly inside my folder.',
        ne: 'सबै कागजात मेरो फाइलमा राम्ररी राखिएका छन्।',
      },
    },
    {
      id: 'sf-22-v-11',
      de: 'verlängern',
      pos: 'verb',
      en: 'to extend / renew',
      ne: 'म्याद थप्नु / नवीकरण गर्नु',
      example: {
        de: 'Ich möchte meinen Aufenthaltstitel um zwei Jahre verlängern.',
        en: 'I\'d like to extend my residence permit by two years.',
        ne: 'म मेरो बसाइ अनुमति दुई वर्ष थप्न चाहन्छु।',
      },
    },
    {
      id: 'sf-22-v-12',
      de: 'beantragen',
      pos: 'verb',
      en: 'to apply for (officially)',
      ne: 'औपचारिक निवेदन दिनु',
      example: {
        de: 'Man kann das Führungszeugnis direkt beim Bürgeramt beantragen.',
        en: 'You can apply for the police clearance right at the citizens\' office.',
        ne: 'प्रहरी रिपोर्टको लागि सिधै Bürgeramt मै निवेदन दिन मिल्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'The Bürgeramt clerk asks why you are here. State your registration appointment and hand over your papers.',
        ne: 'Bürgeramt का कर्मचारीले किन आउनुभएको सोध्छन्। ठेगाना दर्ताको समय छ भनेर पासपोर्ट र पुष्टिपत्र दिनुहोस्।',
      },
      cue: { de: 'Guten Morgen! Worum geht es bei Ihnen heute?', speaker: 'schmidt' },
      model: { de: 'Guten Morgen! Ich hab einen Termin zur Anmeldung — hier sind Reisepass und Wohnungsgeberbestätigung.', speaker: 'lakshmi' },
      explain: {
        en: 'Clear, calm, and prepared — putting both key documents straight on the desk saves time.',
        ne: 'सुरुमै दुवै मुख्य कागज दिएर स्पष्ट बोल्दा काम फटाफट बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Before the clerk prints your registration certificate, politely ask to check your name spelling.',
        ne: 'प्रमाणपत्र प्रिन्ट गर्नुअघि आफ्नो नाम सही लेखिएको छ कि एकछिन हेर्न अनुमति माग्नुहोस्।',
      },
      cue: { de: 'Dann drucke ich Ihnen jetzt die Meldebestätigung aus.', speaker: 'schmidt' },
      model: { de: 'Könnte ich kurz schauen, ob mein Name richtig geschrieben ist?', speaker: 'lakshmi' },
      explain: {
        en: 'A quick 5-second screen check prevents months of mismatched paperwork.',
        ne: 'पाँच सेकेन्ड स्क्रिन हेरिहाल्दा पछि नाम नमिलेर हुने ठूलो झन्झट टर्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'At the Ausländerbehörde, you hear the new card takes six weeks. Ask for a Fiktionsbescheinigung.',
        ne: 'भिसा कार्यालयमा नयाँ कार्ड आउन छ हप्ता लाग्छ भन्छन्। बीचको समयको लागि Fiktionsbescheinigung माग्नुहोस्।',
      },
      cue: { de: 'Ihr neuer Aufenthaltstitel braucht etwa sechs Wochen.', speaker: 'weber' },
      model: { de: 'Bekomme ich für die Übergangszeit eine Fiktionsbescheinigung?', speaker: 'lakshmi' },
      explain: {
        en: 'Direct and natural — officers hear this question every single day.',
        ne: 'स्पष्ट र सामान्य प्रश्न — कर्मचारीले यो प्रश्न दिनहुँ सुन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You are missing one photocopy at the desk. Ask if you can send it later by email.',
        ne: 'काउन्टरमा एउटा कागज छुट्यो। पछि इमेलबाट पठाउन मिल्छ कि सोध्नुहोस्।',
      },
      cue: { de: 'Die aktuelle Immatrikulationsbescheinigung fehlt hier noch.', speaker: 'weber' },
      model: { de: 'Tut mir leid! Kann ich die heute noch per Mail nachreichen?', speaker: 'lakshmi' },
      explain: {
        en: '"per Mail nachreichen" is the exact real-world phrase for sending a missing paper afterward.',
        ne: 'छुटेको कागज पछि पठाउन "per Mail nachreichen" एकदम मिल्ने वाक्यांश हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your friend Hannah panics over a GEZ letter in her WG. Reassure her that a WG pays only once.',
        ne: 'साथी हान्ना WG मा GEZ चिठी आएर आत्तिन्छिन्। एउटा फ्ल्याटको एकपटक मात्र तिर्नुपर्छ भनेर सम्झाउनुहोस्।',
      },
      cue: { de: 'Oh nein, ich hab Post vom Rundfunkbeitrag bekommen!', speaker: 'hannah' },
      model: { de: 'Keine Panik! In einer WG zahlt man nur einmal — frag einfach nach der Beitragsnummer.', speaker: 'lakshmi' },
      explain: {
        en: 'Sharing one Beitragsnummer per apartment is standard WG life across Germany.',
        ne: 'जर्मनीभरि WG मा एउटै Beitragsnummer बाँडेर तिर्ने चलन छ।',
      },
    },
  ],

  mission: {
    en: 'Say your own date of birth aloud in German DD.MM.YYYY ordinal format (e.g. "der fünfzehnte Dritte ...") and spell your last name slowly once.',
    ne: 'आफ्नो जन्ममिति जर्मन शैलीमा (दिन पहिले, महिना पछि) ठूलो स्वरले भन्नुहोस् अनि आफ्नो थर एकपटक बिस्तारै अक्षर छुट्याएर उच्चारण गर्नुहोस्।',
  },
};
