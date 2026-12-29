// Part III · Chapter 33 — Krankmeldung, Urlaub, Schichten & Jobwechsel
export default {
  id: 'sf-33',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'phone-call',
  title: {
    de: 'Krankmeldung, Urlaub, Schichten & Jobwechsel',
    en: 'Sick Leave, Shifts, Vacation, Freelancing & Quitting',
    ne: 'बिरामी बिदा, छुट्टी, सिफ्ट साट्ने र जागिर छोड्ने',
  },

  canDo: [
    {
      en: 'Call in sick briefly without oversharing your diagnosis, swap shifts fairly, and request Urlaub.',
      ne: 'रोगको लामो विवरण नदिई छोटकरीमा बिरामी बिदा लिन, सिफ्ट साट्न र छुट्टी माग्न सक्छु।',
    },
    {
      en: 'Quote freelance rates clearly, price extra asks upfront, and nudge overdue invoices warmly.',
      ne: 'फ्रिल्यान्स रेट स्पष्ट भन्न, थप कामको छुट्टै शुल्क तोक्न र रोकिएको बिल सम्झाउन सक्छु।',
    },
    {
      en: 'Resign respectfully in Germany, request an Arbeitszeugnis, and talk honestly about needing a breather.',
      ne: 'सम्मानपूर्वक जागिर छोड्न, कामको अनुभव पत्र (Arbeitszeugnis) माग्न र आराम वा नयाँ बाटोबारे बोल्न सक्छु।',
    },
  ],

  situation: {
    en: 'In Köln, Lakshmi calls in sick early without oversharing medical details and arranges a smooth shift swap for her student job. She also handles a freelance client\'s extra design ask cleanly and learns how Germans resign respectfully with a signed paper letter and an Arbeitszeugnis.',
    ne: 'कोलोनमा लक्ष्मीले बिहानै रोगको लामो विवरण नदिई बिरामी बिदा खबर गर्छिन् र सिफ्ट साट्ने कुरा मिलाउँछिन्। सँगै उनी फ्रिल्यान्स क्लाइन्टको थप कामको भाउ तोक्न अनि जर्मन नियमअनुसार कागजमा हस्ताक्षर गरेर सम्मानपूर्वक जागिर छोड्न र अनुभव पत्र माग्न सिक्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Calling out sick (privacy!), shifts & Urlaub',
        ne: 'बिरामी बिदा लिने र सिफ्ट साट्ने',
      },
      setting: {
        en: '7:45 a.m. calling team lead Tobias before shift starts — casual workplace "du".',
        ne: 'बिहान ७:४५ बजे सिफ्ट सुरु हुनुअघि तोबियासलाई फोन — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Guten Morgen, Lakshmi! Alles okay bei dir?',
          en: 'Good morning, Lakshmi! Everything okay with you?',
          ne: 'गुड मर्निङ, लक्ष्मी! तिमीलाई सब ठिक छ नि?',
          focus: ['Alles okay'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Morgen Tobias, ich muss mich heute leider krankmelden.',
          spoken: 'Morgen Tobias, mich hat\'s leider erwischt — ich fall heute aus.',
          en: 'Morning Tobias, I unfortunately have to call in sick today.',
          ne: 'गुड मर्निङ तोबियास, आज मैले बिरामी बिदा लिनुपर्ने भयो।',
          focus: ['krankmelden'],
        },
        {
          id: 'd1-3',
          speaker: 'tobias',
          de: 'Oh je, gute Besserung! Weißt du schon, wie lange ungefähr?',
          en: 'Oh no, get well soon! Do you already know roughly how long?',
          ne: 'ओहो, छिट्टै निको होऊ है! करिब कति दिन लाग्ला, थाहा छ?',
          focus: ['gute Besserung'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Wahrscheinlich zwei Tage. Ab Mittwoch hol ich mir sonst die eAU.',
          en: 'Probably two days. Otherwise I\'ll get the digital sick note from Wednesday.',
          ne: 'सायद दुई दिन होला। नत्र बुधबारदेखि डाक्टरबाट eAU लिन्छु।',
          focus: ['eAU'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Alles klar, ruh dich aus! Klappt der Schichttausch am Samstag mit Lena?',
          en: 'All right, get some rest! Is the shift swap with Lena on Saturday working out?',
          ne: 'ल ठिक छ, मज्जाले आराम गर! अनि शनिबार लेनासँग सिफ्ट साट्ने कुरा मिल्यो नि?',
          focus: ['Schichttausch'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Ja, geklärt — nächste Woche übernehme ich ihre Schicht. Den Urlaubsantrag schicke ich morgen!',
          spoken: 'Ja, läuft — nächste Woche mach ich ihre Schicht. Urlaubsantrag schick ich morgen!',
          en: 'Yes, all set — I\'ll cover her shift next week. I\'ll send my leave request tomorrow!',
          ne: 'अँ, मिल्यो — अर्को हप्ता म उनको सिफ्ट गर्छु। छुट्टीको निवेदन भोलि पठाउँछु!',
          focus: ['Urlaubsantrag'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Quoting freelance rates & handling extra asks',
        ne: 'फ्रिल्यान्स रेट बताउने र थप कामको हिसाब',
      },
      setting: {
        en: '3:00 p.m. freelance project call with client Herr Schmidt — formal "Sie".',
        ne: 'दिउँसो ३ बजे क्लाइन्ट हेर श्मिटसँग फ्रिल्यान्स कामको कुराकानी — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd2-1',
          speaker: 'schmidt',
          de: 'Frau Shrestha, die Grafiken sehen toll aus! Könnten Sie noch drei Banner dazumachen?',
          en: 'Ms. Shrestha, the graphics look great! Could you also add three more banners?',
          ne: 'फ्राउ श्रेष्ठ, ग्राफिक्स एकदम राम्रो देखियो! सँगै अरू तीनवटा ब्यानर पनि थपिदिनुहुन्छ?',
          focus: ['noch drei Banner'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Sehr gern! Das Zusatzpaket wären dann pauschal 250 Euro extra.',
          en: 'Gladly! That extra package would then be a flat 250 euros extra.',
          ne: 'अवश्य! तर त्यो थप कामको चाहिँ एकमुस्ट २५० युरो अतिरिक्त लाग्छ है।',
          focus: ['pauschal 250 Euro extra'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Verstehe — das liegt ja außerhalb des ersten Angebots. Passt für uns!',
          en: 'Got it — that is outside the initial quote after all. Works for us!',
          ne: 'बुझेँ — सुरुको सम्झौताभन्दा बाहिरको काम हो नि त। हामीलाई ठिक छ!',
          focus: ['ersten Angebots'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Super, schicke ich kurz schriftlich! Noch eine freundliche Erinnerung an Rechnung 14.',
          spoken: 'Super, kommt schriftlich! Und wegen Rechnung 14 — ist die vielleicht untergegangen?',
          en: 'Great, I\'ll confirm briefly in writing! Also a friendly reminder about invoice 14.',
          ne: 'एकदम राम्रो, म लिखित पठाइदिन्छु! अनि बिल नम्बर १४ को सानो सम्झना गराउन चाहेँ।',
          focus: ['Rechnung 14'],
        },
        {
          id: 'd2-5',
          speaker: 'schmidt',
          de: 'Oh, entschuldigen Sie! Die ist wohl in der Buchhaltung hängen geblieben.',
          en: 'Oh, excuse me! That probably got stuck in accounting.',
          ne: 'ए, माफ गर्नुहोला! त्यो सायद लेखा शाखामा अड्किएको होला।',
          focus: ['hängen geblieben'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Kein Problem, passiert! Danke fürs Nachschauen und schönes Wochenende schon mal.',
          en: 'No problem, it happens! Thanks for checking and have a lovely weekend already.',
          ne: 'केही छैन, भइहाल्छ! हेरिदिनुभएकोमा धन्यवाद अनि विकएन्डको शुभकामना।',
          focus: ['fürs Nachschauen'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Quitting gracefully, references & career pivots',
        ne: 'राम्रोसँग जागिर छोड्ने, अनुभव पत्र र नयाँ बाटो',
      },
      setting: {
        en: '4:30 p.m. private 1-on-1 with Frau Weber before handing in written notice — formal "Sie".',
        ne: 'बेलुका ४:३० बजे लिखित राजीनामा बुझाउनुअघि फ्राउ वेबरसँग व्यक्तिगत भेट — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'goodbye-doorway-wave',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Sie wollten mich kurz unter vier Augen sprechen, Frau Shrestha?',
          en: 'You wanted a quick word with me in private, Ms. Shrestha?',
          ne: 'तपाईं मसँग छुट्टै एकछिन कुरा गर्न चाहनुहुन्थ्यो, फ्राउ श्रेष्ठ?',
          focus: ['unter vier Augen'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Ja, ich möchte Ihnen persönlich sagen, dass ich zum 30. September kündige.',
          en: 'Yes, I want to tell you personally that I\'m resigning as of September 30.',
          ne: 'हजुर, म तपाईंलाई व्यक्तिगत रूपमा भन्न चाहन्छु कि म सेप्टेम्बर ३० बाट जागिर छोड्दै छु।',
          focus: ['persönlich sagen', 'kündige'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Das ist sehr schade! Darf ich fragen, wohin die Reise geht?',
          en: 'That\'s a real shame! May I ask where you\'re headed next?',
          ne: 'अलि नरमाइलो लाग्यो! अब कतातिर जाने सोच बनाउनुभयो, सोध्न मिल्छ?',
          focus: ['wohin die Reise geht'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ich brauche nach dem intensiven Jahr eine Pause und wage einen Neuanfang.',
          en: 'After an intense year I need a breather and I\'m taking a leap into a fresh start.',
          ne: 'व्यस्त वर्षपछि मलाई अलिकति आराम चाहियो, अब नयाँ सुरुवात गर्दै छु।',
          focus: ['Neuanfang'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Das respektiere ich absolut. Bringen Sie die Kündigung unterschrieben auf Papier mit?',
          en: 'I totally respect that. Will you bring the signed paper resignation letter?',
          ne: 'म त्यसको पूरा सम्मान गर्छु। हस्ताक्षर गरेको कागजको राजीनामा पत्र ल्याउनुहुन्छ नि?',
          focus: ['unterschrieben auf Papier'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Habe ich dabei! Und könnten Sie mir ein qualifiziertes Arbeitszeugnis ausstellen?',
          en: 'I have it right here! And could you issue me a detailed job reference?',
          ne: 'मसँग यहीँ छ! अनि मलाई विस्तृत कामको अनुभव पत्र (Arbeitszeugnis) बनाइदिनुहुन्छ?',
          focus: ['Arbeitszeugnis'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-33-p-1',
      de: 'Guten Morgen Tobias, ich muss mich heute leider krankmelden.',
      spoken: 'Morgen Tobias, mich hat\'s leider erwischt — ich fall heute aus.',
      register: 'informal',
      en: 'Good morning Tobias, I unfortunately have to call in sick today.',
      ne: 'गुड मर्निङ तोबियास, आज मैले बिरामी बिदा लिनुपर्ने भयो।',
      note: {
        en: 'Short and clear — no diagnosis needed! Employers in Germany have no right to ask what illness you have.',
        ne: 'छोटो र स्पष्ट भन्नुहोस् — जर्मनीमा रोगको नाम बताउनुपर्दैन, रोजगारदाताले सोध्ने कानुनी हक राख्दैनन्।',
      },
    },
    {
      id: 'sf-33-p-2',
      de: 'Ab dem dritten Tag hole ich mir die eAU und gebe kurz Bescheid.',
      register: 'neutral',
      en: 'From day three I\'ll get the digital sick note and let you know briefly.',
      ne: 'तेस्रो दिनदेखि म eAU लिन्छु अनि छोटो खबर गर्छु।',
      note: {
        en: 'Check your contract: most require an eAU from day 3, some from day 1.',
        ne: 'आफ्नो सम्झौता हेर्नुहोस्: धेरैजसो ठाउँमा तेस्रो दिनदेखि, कतै पहिलो दिनबाटै eAU चाहिन्छ।',
      },
    },
    {
      id: 'sf-33-p-3',
      de: 'Hey Lena, könntest du Samstag meine Schicht übernehmen? Ich mach dafür nächste Woche deine!',
      register: 'informal',
      en: 'Hey Lena, could you cover my Saturday shift? I\'ll take yours next week in return!',
      ne: 'हे लेना, शनिबार मेरो सिफ्ट गरिदिन सक्छ्यौ? सट्टामा अर्को हप्ता म तिम्रो गर्छु!',
      note: {
        en: 'Offering a concrete trade right away makes shift swaps way easier to say yes to.',
        ne: 'तुरुन्त सट्टाको दिन प्रस्ताव गर्दा साथीले सजिलै "हुन्छ" भन्छन्।',
      },
    },
    {
      id: 'sf-33-p-4',
      de: 'Ich würde gern meinen Urlaubsantrag für Mitte August einreichen.',
      register: 'formal',
      en: 'I\'d like to submit my vacation request for mid-August.',
      ne: 'म अगस्टको बीचतिरको लागि छुट्टीको निवेदन दिन चाहन्छु।',
      note: {
        en: 'In Germany, taking your full paid Urlaub (usually 25–30 days/year) is expected and encouraged!',
        ne: 'जर्मनीमा वार्षिक बिदा (प्रायः २५–३० दिन) पूरा लिनु सामान्य र राम्रो मानिन्छ!',
      },
    },
    {
      id: 'sf-33-p-5',
      de: 'Kann ich meine Überstunden nächste Woche mal abfeiern?',
      register: 'informal',
      en: 'Can I take time off next week to use up my overtime hours?',
      ne: 'मैले गरेको अतिरिक्त घण्टा (Überstunden) अर्को हप्ता बिदा लिएर मिलाउन मिल्छ?',
      note: {
        en: '"Überstunden abfeiern" is everyday German for taking comp time.',
        ne: '"Überstunden abfeiern" भनेको बढी काम गरेको समय छुट्टीको रूपमा लिनु हो।',
      },
    },
    {
      id: 'sf-33-p-6',
      de: 'Mein Honorar liegt bei 75 Euro pro Stunde zuzüglich Mehrwertsteuer.',
      register: 'formal',
      en: 'My rate is 75 euros per hour plus VAT.',
      ne: 'मेरो शुल्क प्रतिघण्टा ७५ युरो र त्यसमा कर थपिन्छ।',
      note: {
        en: 'Always clarify whether VAT ("MwSt.") applies — Kleinunternehmer note it on invoices.',
        ne: 'कर ("MwSt.") जोडिन्छ कि जोडिँदैन पहिल्यै प्रस्ट पार्नुहोस्।',
      },
    },
    {
      id: 'sf-33-p-7',
      de: 'Das Zusatzpaket übernehme ich gern noch — das wären dann pauschal 250 Euro extra.',
      register: 'neutral',
      en: 'I\'m happy to include that extra package — that would be a flat 250 euros extra.',
      ne: 'यो थप काम म खुसीसाथ गरिदिन्छु — यसको चाहिँ एकमुस्ट २५० युरो अतिरिक्त पर्छ।',
      note: {
        en: 'Warm "yes, and here\'s the price" stops scope creep without sounding frosty.',
        ne: 'मिठोसँग "हुन्छ, यसको अतिरिक्त शुल्क यति हुन्छ" भन्दा क्लाइन्टसँगको सम्बन्ध पनि बिग्रँदैन।',
      },
    },
    {
      id: 'sf-33-p-8',
      de: 'Kurze freundliche Erinnerung an Rechnung Nummer 14 — vielleicht ist sie untergegangen?',
      register: 'formal',
      en: 'Quick friendly reminder about invoice no. 14 — maybe it slipped through the cracks?',
      ne: 'बिल नम्बर १४ को सानो सम्झना — कतै आँखा छलेर छुटेको पो छ कि?',
      note: {
        en: 'Assumes an honest oversight first; almost always gets the payment moving fast.',
        ne: 'गल्तीले छुटेको हुन सक्छ भन्ने नम्र शैलीले भुक्तानी छिटो आउँछ।',
      },
    },
    {
      id: 'sf-33-p-9',
      de: 'Ich möchte Ihnen persönlich sagen, dass ich ab Oktober eine neue Chance annehme.',
      register: 'formal',
      en: 'I want to tell you personally that I\'m taking a new opportunity starting October.',
      ne: 'म तपाईंलाई व्यक्तिगत रूपमा भन्न चाहन्छु कि म अक्टोबरदेखि नयाँ अवसरमा जाँदै छु।',
      note: {
        en: 'Tell your direct manager first before telling coworkers — golden German workplace rule.',
        ne: 'अरू सहकर्मीलाई भन्नुअघि पहिले सिधै आफ्नो म्यानेजरलाई भन्नु जर्मन अफिसको सुनौलो नियम हो।',
      },
    },
    {
      id: 'sf-33-p-10',
      de: 'Ich halte die Kündigungsfrist ein und mache eine saubere Übergabe.',
      register: 'formal',
      en: 'I\'ll respect the notice period and do a clean hand-off.',
      ne: 'म सूचना अवधि (Kündigungsfrist) पालना गर्छु र सबै काम सफासँग जिम्मा लगाउँछु।',
      note: {
        en: 'Leaving cleanly protects your network and earns you a glowing Arbeitszeugnis.',
        ne: 'राम्रोसँग बिदा हुँदा चिनजान पनि बच्छ र अनुभव पत्र पनि एकदम राम्रो आउँछ।',
      },
    },
    {
      id: 'sf-33-p-11',
      de: 'Könnten Sie mir bitte ein qualifiziertes Arbeitszeugnis ausstellen?',
      register: 'formal',
      en: 'Could you please issue me a detailed job reference?',
      ne: 'कृपया मलाई विस्तृत कामको अनुभव पत्र (Arbeitszeugnis) बनाइदिनुहुन्छ?',
      note: {
        en: 'In Germany, you have a legal right to a written Arbeitszeugnis — future employers expect it!',
        ne: 'जर्मनीमा हरेक कर्मचारीको अनुभव पत्र पाउने कानुनी अधिकार हुन्छ र अर्को जागिरमा यो अनिवार्यजस्तै चाहिन्छ!',
      },
    },
    {
      id: 'sf-33-p-12',
      de: 'Ich brauchte nach dem letzten Jahr ehrlich gesagt eine Pause und richte mich jetzt neu aus.',
      register: 'neutral',
      en: 'After last year I honestly needed a break and I\'m charting a new direction now.',
      ne: 'गएको वर्षपछि मलाई साँच्चै अलिकति आराम चाहिएको थियो, अब म नयाँ बाटोतिर लाग्दै छु।',
      note: {
        en: 'Dignified, calm way to talk about burnout recovery or a career pivot.',
        ne: 'धेरै थकान (burnout) पछि आराम वा करियर परिवर्तनबारे आत्मसम्मानका साथ बोल्ने तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Calling in sick in Germany: Privacy is protected by law!',
        ne: 'बिरामी बिदामा गोपनीयता: रोगको नाम भन्नु पर्दैन!',
      },
      body: {
        en: 'In Germany, your manager has NO legal right to know your medical diagnosis — you do not need to mention stomach flu, cramps, or mental health details. Just notify them before your shift starts, state roughly how long you\'ll be out, and let them know when your digital eAU begins.',
        ne: 'जर्मनीमा तपाईंलाई के रोग लाग्यो भनेर म्यानेजरलाई बताउनै पर्दैन — कानुनले तपाईंको गोपनीयता जोगाउँछ। काम सुरु हुनुअघि नै खबर गर्नुहोस्, करिब कति दिन लाग्ला भन्नुहोस् र eAU कहिलेदेखि हो जानकारी दिनुहोस्, त्यत्ति भए पुग्छ।',
      },
      examples: [
        {
          de: 'Ich bin voraussichtlich bis Donnerstag krankgeschrieben.',
          en: 'I\'m expected to be signed off sick until Thursday.',
          ne: 'म बिहीबारसम्म बिरामी बिदामा छु।',
        },
        {
          de: 'Die eAU liegt ab heute bei der Krankenkasse vor.',
          en: 'The digital sick note is available at the health insurer starting today.',
          ne: 'आजैदेखि मेरो eAU स्वास्थ्य बिमामा उपलब्ध छ।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Resigning in Germany (§ 623 BGB): Paper + Ink Signature!',
        ne: 'जर्मनीमा जागिर छोड्दा इमेल चल्दैन — कागजमा हातैले सही चाहिन्छ!',
      },
      body: {
        en: 'Even in hyper-digital tech companies, a resignation via email, Slack, or WhatsApp is legally INVALID in Germany! Always tell your manager face-to-face first, hand in a printed letter signed in ink respecting your Kündigungsfrist, ask about remaining vacation days (Resturlaub), and request a qualifiziertes Arbeitszeugnis.',
        ne: 'जर्मनीमा जतिसुकै आधुनिक टेक कम्पनी भए पनि इमेल वा व्हाट्सएपबाट पठाएको राजीनामा कानुनी रूपमा मान्य हुँदैन! पहिले म्यानेजरलाई प्रत्यक्ष भन्नुहोस्, त्यसपछि कागजमा कलमले सही गरेर बुझाउनुहोस्, बाँकी बिदा (Resturlaub) सोध्नुहोस् र Arbeitszeugnis अवश्य माग्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Your clean exit checklist in Germany',
          ne: 'जर्मनीमा जागिर छोड्दा सम्झनुपर्ने ४ कुरा',
        },
        head: ['Step', 'What to do', 'German keyword'],
        rows: [
          ['1. Notice period', 'Check your contract (often 4 weeks to 15th/end of month)', 'die Kündigungsfrist'],
          ['2. Tell first', 'Tell your manager personally in a 1-on-1', 'unter vier Augen'],
          ['3. Written paper', 'Printed letter with original ink signature', 'schriftliche Kündigung'],
          ['4. Reference', 'Ask for a detailed reference + check leftover days', 'Arbeitszeugnis & Resturlaub'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Talking money & burnout calmly — no guilt needed',
        ne: 'थप कामको भाउ र थकानबारे अप्ठ्यारो नमानी बोल्ने बानी',
      },
      body: {
        en: 'In Nepal, it can feel awkward to charge a nice client for "one tiny extra banner" or admit you\'re burnt out. In Germany, clear boundaries actually earn respect! Clients expect extra scope to cost extra, and taking a deliberate pause ("eine Pause brauchen") is increasingly respected.',
        ne: 'नेपालमा चिनजानको क्लाइन्टलाई सानो थप कामको पैसा माग्न वा आफू साह्रै थाकेँ भन्न अलि लाज वा अप्ठ्यारो लाग्न सक्छ। तर जर्मनीमा स्पष्ट सीमा राख्दा मान्छेले अझ बढी सम्मान गर्छन् — थप कामको अतिरिक्त शुल्क र थाक्दा आराम लिनु दुवै स्वस्थ व्यावसायिक बानी मानिन्छन्।',
      },
      examples: [
        {
          de: 'Gern! Für die zusätzliche Runde berechne ich pauschal 180 Euro.',
          en: 'Gladly! For the extra round I charge a flat 180 euros.',
          ne: 'खुसीसाथ! त्यो थप चरणको लागि म एकमुस्ट १८० युरो लिन्छु।',
        },
        {
          de: 'Ich merke, dass ich eine Pause brauche, um wieder Kraft zu tanken.',
          en: 'I notice I need a break to recharge my batteries.',
          ne: 'मलाई महसुस भइरहेको छ कि फेरि ऊर्जा बटुल्न अलिकति आराम चाहियो।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich habe eine Magen-Darm-Grippe und Durchfall.',
      spoken: 'Mich hat\'s leider erwischt, ich bin bis Donnerstag krankgeschrieben.',
      note: {
        en: 'Your employer has NO legal right to know your diagnosis — keep it brief and professional.',
        ne: 'जर्मनीमा रोजगारदातालाई तपाईंको रोगको विवरण जान्ने कानुनी हक छैन — छोटो र सभ्य राख्नुहोस्।',
      },
    },
    {
      textbook: 'Bitte überweisen Sie endlich die überfällige Rechnung.',
      spoken: 'Kurze freundliche Erinnerung an Rechnung Nummer 14 — vielleicht ist sie untergegangen?',
      note: {
        en: 'Warm, matter-of-fact nudge preserves the client relationship while getting paid.',
        ne: 'नम्र र सहज सम्झाइले क्लाइन्टसँगको सम्बन्ध नबिगारी पैसा छिटो उठाउन मद्दत गर्छ।',
      },
    },
    {
      textbook: 'Ich kündige mein Arbeitsverhältnis fristgerecht.',
      spoken: 'Ich wollte Ihnen persönlich sagen, dass ich kündige — die schriftliche Kündigung habe ich dabei.',
      note: {
        en: 'Tell your manager personally first, then hand in an ink-signed paper letter (§ 623 BGB) — email or chat is legally invalid in Germany!',
        ne: 'पहिले म्यानेजरलाई प्रत्यक्ष भन्नुहोस्, अनि जर्मन श्रम कानुन (§ 623 BGB) अनुसार कागजमा हातैले सही गरेको राजीनामा पत्र बुझाउनुहोस् — इमेल मान्य हुँदैन!',
      },
    },
    {
      textbook: 'Ich möchte meine angesammelten Überstunden abbauen.',
      spoken: 'Kann ich die Überstunden nächste Woche mal abfeiern?',
      note: {
        en: '"Abfeiern" is the super common everyday word for taking overtime off as free days.',
        ne: 'अतिरिक्त काम गरेको घण्टा बिदा लिएर घटाउन दैनिक बोलीमा "abfeiern" भनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-33-v-1',
      de: 'Krankmeldung',
      article: 'die',
      plural: 'die Krankmeldungen',
      pos: 'noun',
      en: 'calling in sick / sick notice',
      ne: 'बिरामी बिदाको खबर',
      example: {
        de: 'Die Krankmeldung schicke ich immer vor Arbeitsbeginn.',
        en: 'I always send my sick notice before work starts.',
        ne: 'म काम सुरु हुनुअघि नै सधैं बिरामी बिदाको खबर पठाउँछु।',
      },
    },
    {
      id: 'sf-33-v-2',
      de: 'Schicht',
      article: 'die',
      plural: 'die Schichten',
      pos: 'noun',
      en: 'work shift',
      ne: 'कामको सिफ्ट',
      example: {
        de: 'Können wir am Freitag unsere Schichten tauschen?',
        en: 'Can we swap our shifts on Friday?',
        ne: 'के हामी शुक्रबार आफ्नो सिफ्ट साट्न सक्छौँ?',
      },
    },
    {
      id: 'sf-33-v-3',
      de: 'Urlaubsantrag',
      article: 'der',
      plural: 'die Urlaubsanträge',
      pos: 'noun',
      en: 'vacation request',
      ne: 'छुट्टीको निवेदन',
      example: {
        de: 'Mein Urlaubsantrag für den Sommer wurde schon genehmigt.',
        en: 'My vacation request for the summer was already approved.',
        ne: 'गर्मीको लागि मेरो छुट्टीको निवेदन स्वीकृत भइसक्यो।',
      },
    },
    {
      id: 'sf-33-v-4',
      de: 'Kündigungsfrist',
      article: 'die',
      plural: 'die Kündigungsfristen',
      pos: 'noun',
      en: 'notice period',
      ne: 'जागिर छोड्ने पूर्वसूचना अवधि',
      example: {
        de: 'In meinem Vertrag steht eine Kündigungsfrist von vier Wochen.',
        en: 'My contract states a notice period of four weeks.',
        ne: 'मेरो सम्झौतामा चार हप्ताको सूचना अवधि लेखिएको छ।',
      },
    },
    {
      id: 'sf-33-v-5',
      de: 'Arbeitszeugnis',
      article: 'das',
      plural: 'die Arbeitszeugnisse',
      pos: 'noun',
      en: 'written job reference',
      ne: 'कामको अनुभव पत्र',
      example: {
        de: 'Für Bewerbungen in Deutschland ist ein gutes Arbeitszeugnis Gold wert.',
        en: 'For job applications in Germany, a good reference letter is worth gold.',
        ne: 'जर्मनीमा नयाँ जागिरको लागि राम्रो अनुभव पत्र एकदमै मूल्यवान् हुन्छ।',
      },
    },
    {
      id: 'sf-33-v-6',
      de: 'Honorar',
      article: 'das',
      plural: 'die Honorare',
      pos: 'noun',
      en: 'freelance fee / rate',
      ne: 'फ्रिल्यान्स शुल्क / पारिश्रमिक',
      example: {
        de: 'Wir klären das Honorar immer vor dem Projektstart.',
        en: 'We always clarify the fee before starting the project.',
        ne: 'हामी प्रोजेक्ट सुरु हुनुअघि नै शुल्क स्पष्ट पार्छौँ।',
      },
    },
    {
      id: 'sf-33-v-7',
      de: 'Rechnung',
      article: 'die',
      plural: 'die Rechnungen',
      pos: 'noun',
      en: 'invoice / bill',
      ne: 'बिल / इनभ्वाइस',
      example: {
        de: 'Nach dem Abschluss stelle ich direkt meine Rechnung.',
        en: 'Right after finishing, I send my invoice.',
        ne: 'काम सकिनासाथ म तुरुन्तै आफ्नो बिल पठाउँछु।',
      },
    },
    {
      id: 'sf-33-v-8',
      de: 'Überstunden',
      article: 'die',
      plural: 'die Überstunden',
      pos: 'noun',
      en: 'overtime hours (plural)',
      ne: 'अतिरिक्त कामका घण्टा',
      example: {
        de: 'Diese Woche habe ich drei Überstunden gesammelt.',
        en: 'This week I built up three hours of overtime.',
        ne: 'यो हप्ता मेरो तीन घण्टा अतिरिक्त काम जम्मा भयो।',
      },
    },
    {
      id: 'sf-33-v-9',
      de: 'Burnout',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'burnout / deep exhaustion',
      ne: 'कामको अत्यधिक थकान (बर्नआउट)',
      example: {
        de: 'Nach dem Burnout hat sie ihre Arbeitszeit reduziert.',
        en: 'After burnout, she reduced her working hours.',
        ne: 'अत्यधिक थकानपछि उनले आफ्नो कामको घण्टा घटाइन्।',
      },
    },
    {
      id: 'sf-33-v-10',
      de: 'Neuanfang',
      article: 'der',
      plural: 'die Neuanfänge',
      pos: 'noun',
      en: 'fresh start / new chapter',
      ne: 'नयाँ सुरुवात',
      example: {
        de: 'Manchmal tut ein mutiger Neuanfang einfach richtig gut.',
        en: 'Sometimes a brave fresh start just feels really good.',
        ne: 'कहिलेकाहीँ साहसी नयाँ सुरुवातले मन एकदम हल्का र राम्रो बनाउँछ।',
      },
    },
    {
      id: 'sf-33-v-11',
      de: 'ausfallen',
      pos: 'verb',
      en: 'to be out sick / unavailable',
      ne: 'अनुपस्थित हुनु / काममा आउन नसक्नु',
      example: {
        de: 'Ich falle heute und morgen leider krankheitsbedingt aus.',
        en: 'I\'m unfortunately out sick today and tomorrow.',
        ne: 'बिरामी भएकोले आज र भोलि म काममा आउन सक्दिनँ।',
      },
    },
    {
      id: 'sf-33-v-12',
      de: 'kündigen',
      pos: 'verb',
      en: 'to resign / cancel a contract',
      ne: 'जागिर छोड्नु / सम्झौता रद्द गर्नु',
      example: {
        de: 'Er hat ordentlich zum Ende des Monats gekündigt.',
        en: 'He resigned properly as of the end of the month.',
        ne: 'उनले नियमअनुसार महिनाको अन्त्यदेखि जागिर छोडे।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You woke up sick before your shift. Call Tobias, keep your diagnosis private, and mention the eAU from day three.',
        ne: 'बिहान उठ्दा तपाईं बिरामी हुनुहुन्छ। रोगको विवरण नदिई तोबियासलाई फोन गरेर eAU बारे बताउनुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, guten Morgen! Alles klar bei dir?', speaker: 'tobias' },
      model: { de: 'Morgen Tobias, mich hat\'s leider erwischt — ab Mittwoch hol ich mir die eAU.', speaker: 'lakshmi' },
      explain: {
        en: 'Brief, warm, and protects your privacy — exactly how Germans call in sick.',
        ne: 'छोटो, सभ्य र गोपनीयता जोगाउने — जर्मनीमा बिरामी बिदा लिने सही तरिका यही हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You need Saturday off. Ask Lena to swap shifts and offer to take hers next week.',
        ne: 'तपाईंलाई शनिबार छुट्टी चाहियो। लेनालाई सिफ्ट साट्न सोधेर अर्को हप्ता उनको गर्छु भन्नुहोस्।',
      },
      cue: { de: 'Hey, wolltest du mich kurz wegen des Dienstplans fragen?', speaker: 'lena' },
      model: { de: 'Ja! Könntest du Samstag meine Schicht übernehmen? Ich mach dafür nächste Woche deine!', speaker: 'lakshmi' },
      explain: {
        en: 'Offering a clear swap right away shows fairness and gets a faster yes.',
        ne: 'तुरुन्त सट्टाको दिन दिँदा इमानदार देखिन्छ र साथीले सजिलै मान्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Freelance client Herr Schmidt asks for extra graphics not in the quote. Agree warmly and state a 250-euro extra fee.',
        ne: 'क्लाइन्ट हेर श्मिटले सम्झौताबाहिरको थप काम थप्छन्। खुसीसाथ मानेर २५० युरो अतिरिक्त लाग्छ भन्नुहोस्।',
      },
      cue: { de: 'Könnten Sie uns dazu noch kurz drei extra Banner gestalten?', speaker: 'schmidt' },
      model: { de: 'Das Zusatzpaket übernehme ich gern — das wären dann pauschal 250 Euro extra.', speaker: 'lakshmi' },
      explain: {
        en: 'Warm tone + upfront flat fee stops scope creep smoothly.',
        ne: 'मिठो बोली र स्पष्ट अतिरिक्त शुल्कले कामको दायरा नबढाई कुरा मिलाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Invoice #14 is ten days overdue. Give Herr Schmidt a warm, non-pushy nudge.',
        ne: 'बिल नम्बर १४ को भुक्तानी दस दिन ढिला भयो। हेर श्मिटलाई नम्र भएर सम्झाउनुहोस्।',
      },
      cue: { de: 'Danke für die neuen Dateien, Frau Shrestha! Noch etwas offen?', speaker: 'schmidt' },
      model: { de: 'Kurze freundliche Erinnerung an Rechnung Nummer 14 — vielleicht ist sie untergegangen?', speaker: 'lakshmi' },
      explain: {
        en: 'Polite, blame-free reminder keeps the client happy and moves the transfer along.',
        ne: 'दोष नलगाई नम्र सम्झना गराउँदा क्लाइन्ट पनि खुसी रहन्छन् र पैसा पनि छिटो आउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You\'re meeting Frau Weber privately to resign respectfully. Tell her personally and ask for a detailed Arbeitszeugnis.',
        ne: 'फ्राउ वेबरसँग छुट्टै भेटेर सम्मानपूर्वक जागिर छोड्ने कुरा राख्नुहोस् अनि अनुभव पत्र माग्नुहोस्।',
      },
      cue: { de: 'Kommen Sie gern rein, Frau Shrestha — worum geht es?', speaker: 'weber' },
      model: { de: 'Ich möchte Ihnen persönlich sagen, dass ich kündige, und um ein Arbeitszeugnis bitten.', speaker: 'lakshmi' },
      explain: {
        en: 'Direct, respectful, and immediately asks for the vital Arbeitszeugnis.',
        ne: 'सीधा, सम्मानजनक र भविष्यको लागि अत्यन्त जरुरी अनुभव पत्र माग्ने राम्रो तरिका।',
      },
    },
  ],

  mission: {
    en: 'Practice calling in sick in under 10 seconds aloud — no diagnosis, just the essentials: "Guten Morgen, ich muss mich heute leider krankmelden. Voraussichtlich bis [Tag], ab Tag drei hol ich mir die eAU."',
    ne: 'रोगको नाम नलिई १० सेकेन्डभित्र बिरामी बिदा लिने वाक्य ठूलो स्वरले अभ्यास गर्नुहोस्: "Guten Morgen, ich muss mich heute leider krankmelden. Voraussichtlich bis [बार], ab Tag drei hol ich mir die eAU."',
  },
};
