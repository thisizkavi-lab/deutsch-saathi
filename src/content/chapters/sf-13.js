// Part II · Chapter 13 — In der Bäckerei, im Café & beim Imbiss
export default {
  id: 'sf-13',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'cafe-counter',
  title: {
    de: 'In der Bäckerei, im Café & beim Imbiss',
    en: 'Bakeries, Coffee Shops, Döner & Takeout',
    ne: 'बेकरी, क्याफे र खाजा पसलमा अर्डर',
  },

  canDo: [
    {
      en: 'Keep up with the fast German bakery counter rhythm, handle sold-out items, and close your order smoothly.',
      ne: 'बिहानको छिटो जर्मन बेकरी लाइनमा अर्डर गर्न, सामान सकिँदा अर्को छान्न र सहजै टुङ्ग्याउन सक्छु।',
    },
    {
      en: 'Customize coffee drinks with oat milk and reusable Pfandbecher cups.',
      ne: 'क्याफेमा ओट्स दूध (Hafermilch) र धरौटी कप (Pfandbecher) मिलाएर कफी अर्डर गर्न सक्छु।',
    },
    {
      en: 'Order street food at a Döner/Falafel Imbiss and calmly sort out a missing takeout item.',
      ne: 'खाजा पसलमा आफूअनुसार फलाफल/डोनर अर्डर गर्न र प्याकमा छुटेको सामान शान्तसँग सच्याउन सक्छु।',
    },
  ],

  situation: {
    en: 'On a busy weekday in Köln, Lakshmi breezes through the morning bakery line, grabs an oat-milk cappuccino in a reusable cup from Lena at the campus café, and picks up a spicy Falafel-Dürüm on her way home while politely fixing a missing sauce.',
    ne: 'कोलोनको व्यस्त दिनमा लक्ष्मी बिहान बेकरीबाट पाउरोटी किन्छिन्, युनिभर्सिटी क्याफेमा लेनासँग ओट्स दूधको कफी लिन्छिन्, अनि बेलुका बाटोको इम्बिसमा पिरो फलाफल-डुरुम अर्डर गर्दै छुटेको सस शान्तसँग मागी मिलाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Morning rush at the German bakery',
        ne: 'बिहान बेकरीमा पाउरोटी र कफी अर्डर',
      },
      setting: {
        en: '8:15 a.m. at the neighborhood Bäckerei — brisk, polite "Sie" with Herr Schmidt.',
        ne: 'बिहान ८:१५ बजे टोलको बेकरीमा — हेर श्मिटसँग छिटो र शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Guten Morgen! Was darf es für Sie sein?',
          spoken: "Morgen! Was darf's sein?",
          en: 'Good morning! What can I get for you?',
          ne: 'बिहानको नमस्ते! तपाईंलाई के दिऊँ?',
          focus: ['Was darf es'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Guten Morgen! Ich hätte gern zwei Mohnbrötchen und eine Brezel.',
          spoken: "Morgen! Ich hätte gern zwei Mohnbrötchen und 'ne Brezel.",
          en: 'Good morning! I’d like two poppy-seed rolls and a pretzel.',
          ne: 'नमस्ते! मलाई दुईवटा मनब्रोट्खेन (Mohnbrötchen) र एउटा ब्रेट्जेल दिनुहोस् न।',
          focus: ['Ich hätte gern', 'Brezel'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Mohnbrötchen sind leider gerade ausverkauft. Vielleicht Körnerbrötchen?',
          en: 'Poppy-seed rolls are sadly just sold out. Multigrain rolls maybe?',
          ne: 'मनब्रोट्खेन त भर्खरै सकियो। बरु गेडागुडीवाला (Körnerbrötchen) दिऊँ कि?',
          focus: ['ausverkauft', 'Körnerbrötchen'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ah, dann nehme ich gern zwei Körnerbrötchen stattdessen.',
          spoken: 'Ah, dann nehm ich einfach zwei Körnerbrötchen.',
          en: 'Ah, then I’ll happily take two multigrain rolls instead.',
          ne: 'ए, त्यसो भए त्यसको सट्टा दुईवटा Körnerbrötchen नै दिनुहोस्।',
          focus: ['nehme ich gern'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: "Gern! Darf's sonst noch was sein?",
          spoken: 'Sonst noch was?',
          en: 'Sure! Can I get you anything else?',
          ne: 'हुन्छ! अरू केही चाहिन्छ कि?',
          focus: ["Darf's sonst noch was sein"],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: "Nein, das wär's, danke! Zum Mitnehmen, bitte.",
          spoken: "Nee, das wär's, danke! Zum Mitnehmen, bitte.",
          en: 'No, that’s all, thanks! To go, please.',
          ne: 'अहँ, यति नै हो, धन्यवाद! लिएर जानको लागि प्याक गर्दिनुहोस्।',
          focus: ["das wär's", 'Zum Mitnehmen'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'At the café: oat milk & reusable cup',
        ne: 'क्याफेमा कफी कस्टमाइज गर्ने',
      },
      setting: {
        en: 'Campus café where WG-mate Lena works a student shift — casual "du".',
        ne: 'युनिभर्सिटी क्याफेमा जहाँ WG साथी लेनाको सिफ्ट छ — सहज "du"।',
      },
      register: 'informal',
      scene: 'choice-coffee-tea',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Hey Lakshmi! Stressiger Morgen? Was kann ich dir machen?',
          en: 'Hey Lakshmi! Busy morning? What can I make you?',
          ne: 'हे लक्ष्मी! बिहानै व्यस्त? तिम्रो लागि के बनाइदिऊँ?',
          focus: ['Was kann ich dir machen'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Hey Lena! Einmal Cappuccino mit Hafermilch zum Mitnehmen, bitte.',
          en: 'Hey Lena! One oat-milk cappuccino to go, please.',
          ne: 'हे लेना! एउटा ओट्स दूध हालेको क्यापुचिनो लिएर जाने गरी देऊ न।',
          focus: ['Hafermilch', 'zum Mitnehmen'],
        },
        {
          id: 'd2-3',
          speaker: 'lena',
          de: 'Klar! Im normalen Becher oder lieber im Pfandbecher?',
          en: 'Sure! Regular cup or rather in a reusable deposit cup?',
          ne: 'हुन्छ! सामान्य कपमा कि धरौटी कप (Pfandbecher) मा?',
          focus: ['Pfandbecher'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Gern im Pfandbecher — ich hab sogar noch einen leeren dabei.',
          spoken: "Gern im Pfandbecher — hab sogar noch 'nen leeren dabei.",
          en: 'Deposit cup please — I even brought an empty one along.',
          ne: 'धरौटी कपमै देऊ — मसँग एउटा खाली कप पनि साथमै छ।',
          focus: ['Pfandbecher'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Perfekt, dann tauschen wir einfach. Noch ein Stück Kuchen dazu?',
          en: 'Perfect, we’ll just swap. Want a slice of cake with that?',
          ne: 'बबाल, साटिहालौँला। साथमा केकको टुक्रा पनि लिन्छौ कि?',
          focus: ['tauschen wir'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Nee, danke, das reicht für heute! Bis später in der WG!',
          en: 'No thanks, that’s plenty for today! See you later at the WG!',
          ne: 'अहँ, धन्यवाद, आजलाई यति नै पुग्छ! पछि WG मा भेटौँला!',
          focus: ['das reicht'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'At the Döner stand & fixing takeout',
        ne: 'स्ट्रिट फुड अर्डर र डेलिभरी समस्या',
      },
      setting: {
        en: 'Early evening at Herr Schmidt’s neighborhood Imbiss — polite "Sie" (many street stands also use casual "du").',
        ne: 'बेलुकापख टोलको इम्बिसमा — हेर श्मिटसँग "Sie" (धेरैजसो स्ट्रिट इम्बिसमा सहज "du" पनि चल्छ)।',
      },
      register: 'formal',
      scene: 'morning-street',
      lines: [
        {
          id: 'd3-1',
          speaker: 'schmidt',
          de: 'So, einmal Falafel-Dürüm — mit allem? Hier essen oder zum Mitnehmen?',
          en: 'Right, one Falafel-Dürüm — with everything? Eating here or to go?',
          ne: 'ल, एउटा फलाफल-डुरुम — सबै हाल्ने हो? यतै खाने कि प्याक गर्ने?',
          focus: ['mit allem', 'zum Mitnehmen'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Zum Mitnehmen, bitte! Ohne Zwiebeln, aber gern ein bisschen scharf.',
          spoken: 'Zum Mitnehmen! Ohne Zwiebeln, aber gern bisschen scharf.',
          en: 'To go, please! No onions, and a little spicy.',
          ne: 'प्याक गर्दिनुहोस्! प्याज नहाली, तर अलिकति पिरो बनाइदिनुहोस् है।',
          focus: ['Ohne Zwiebeln', 'bisschen scharf'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Kommt sofort! So, hier ist Ihre Tüte — guten Appetit!',
          en: 'Coming right up! Here’s your bag — enjoy your meal!',
          ne: 'तुरुन्तै बन्छ! ल, तपाईंको झोला यहीँ छ — मिठोसँग खानुहोस्!',
          focus: ['Tüte', 'guten Appetit'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Danke! Entschuldigung, die extra Soße fehlt leider in der Tüte.',
          en: 'Thanks! Excuse me, the extra sauce is sadly missing from the bag.',
          ne: 'धन्यवाद! माफ गर्नुहोस्, झोलामा एक्स्ट्रा सस चाहिँ छुटेजस्तो छ।',
          focus: ['Soße fehlt leider'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Oh, tut mir leid! Ich pack Ihnen die Soße sofort mit rein.',
          en: 'Oh, sorry about that! I’ll pop the sauce right in for you.',
          ne: 'ओहो, माफ गर्नुहोस्! म अहिले नै सस प्याकमा राखिदिन्छु।',
          focus: ['pack Ihnen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Kein Problem, passiert! Vielen Dank und schönen Abend noch!',
          en: 'No problem, happens! Thanks a lot and have a nice evening!',
          ne: 'केही छैन, भइहाल्छ नि! धेरै धन्यवाद अनि साँझ रमाइलो होस्!',
          focus: ['Kein Problem'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-13-p-1',
      de: 'Guten Morgen! Ich hätte gern zwei Körnerbrötchen und eine Brezel.',
      spoken: "Morgen! Ich krieg zwei Körnerbrötchen und 'ne Brezel.",
      register: 'formal',
      en: 'Good morning! I’d like two multigrain rolls and a pretzel.',
      ne: 'नमस्ते! मलाई दुईवटा Körnerbrötchen र एउटा ब्रेट्जेल दिनुहोस्।',
      note: {
        en: '"Ich hätte gern…" is polite everywhere; "Ich krieg…" is super common colloquial German.',
        ne: '"Ich hätte gern…" जताततै शिष्ट सुनिन्छ; "Ich krieg…" चाहिँ बोलचालमा धेरै चल्छ।',
      },
    },
    {
      id: 'sf-13-p-2',
      de: 'Ich nehm einmal das da vorn, bitte.',
      register: 'neutral',
      en: 'I’ll take one of those right there in front, please.',
      ne: 'मलाई अगाडिको त्यो एउटा दिनुहोस् न।',
      note: {
        en: 'Lifesaver when you don’t know the name of a pastry behind the glass!',
        ne: 'सिसाभित्रको पाउरोटी वा केकको नाम थाहा नहुँदा औँला देखाउँदै भन्न मिल्ने वाक्य!',
      },
    },
    {
      id: 'sf-13-p-3',
      de: 'Einmal Cappuccino mit Hafermilch zum Mitnehmen, bitte.',
      register: 'neutral',
      en: 'One oat-milk cappuccino to go, please.',
      ne: 'एउटा ओट्स दूध हालेको क्यापुचिनो लिएर जाने गरी दिनुहोस्।',
      note: {
        en: 'Starting with "Einmal…" is crisp, fast, and totally native at cafés.',
        ne: '"Einmal…" बाट सुरु गर्दा क्याफेमा अर्डर एकदम छिटो र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      id: 'sf-13-p-4',
      de: 'Gern im Pfandbecher — ich hab einen dabei.',
      register: 'neutral',
      en: 'In a reusable deposit cup please — I have one with me.',
      ne: 'धरौटी कपमै दिनुहोस् — मसँग एउटा साथमै छ।',
      note: {
        en: 'Many German cafés use Recup or similar reusable cups for a 1 € deposit.',
        ne: 'जर्मनीका धेरै क्याफेमा १ युरो धरौटीमा पुनः प्रयोग हुने कप (Recup) चल्छ।',
      },
    },
    {
      id: 'sf-13-p-5',
      de: 'Hier essen oder zum Mitnehmen?',
      register: 'neutral',
      en: 'For here or to go?',
      ne: 'यतै खाने कि प्याक गर्ने?',
      note: {
        en: 'Because of German tax rules, almost every bakery and café asks this.',
        ne: 'जर्मन कर नियमका कारण लगभग हरेक बेकरी र क्याफेमा यो प्रश्न सोधिन्छ।',
      },
    },
    {
      id: 'sf-13-p-6',
      de: "Darf's sonst noch was sein?",
      spoken: 'Sonst noch was?',
      register: 'formal',
      en: 'Can I get you anything else?',
      ne: 'अरू केही चाहिन्छ कि?',
      note: {
        en: 'You will hear this at the end of every single bakery order.',
        ne: 'हरेक बेकरी अर्डरको अन्त्यमा यो प्रश्न पक्का सुनिन्छ।',
      },
    },
    {
      id: 'sf-13-p-7',
      de: "Nee, das wär's, danke!",
      register: 'neutral',
      en: 'Nope, that’ll be all, thanks!',
      ne: 'अहँ, यति नै हो, धन्यवाद!',
      note: {
        en: 'The exact native closing line right after "Sonst noch was?".',
        ne: '"Sonst noch was?" को ठ्याक्कै स्थानीय जवाफ यही हो।',
      },
    },
    {
      id: 'sf-13-p-8',
      de: 'Oh, ausverkauft? Dann nehm ich einfach ein Vollkornbrötchen.',
      register: 'neutral',
      en: 'Oh, sold out? Then I’ll just take a whole-grain roll.',
      ne: 'ए, सकियो? त्यसो भए एउटा गहुँको पाउरोटी (Vollkornbrötchen) नै दिनुहोस्।',
      note: {
        en: 'Keeps you calm and fluent when your first choice is gone.',
        ne: 'चाहेको चिज सकिँदा नअल्मलिई अर्को छान्ने सहज तरिका।',
      },
    },
    {
      id: 'sf-13-p-9',
      de: 'Einmal Falafel-Dürüm — mit allem, ohne Zwiebeln, bisschen scharf.',
      register: 'neutral',
      en: 'One Falafel-Dürüm — with everything, no onions, a bit spicy.',
      ne: 'एउटा फलाफल-डुरुम — प्याज नहाली अरू सबै, अलिकति पिरो।',
      note: {
        en: 'Classic Döner-shop shorthand that works at every Imbiss in Germany.',
        ne: 'जर्मनीको हरेक डोनर/फलाफल पसलमा चल्ने छरितो अर्डर शैली।',
      },
    },
    {
      id: 'sf-13-p-10',
      de: 'Entschuldigung, die Soße fehlt leider in der Tüte.',
      register: 'formal',
      en: 'Excuse me, the sauce is sadly missing from the bag.',
      ne: 'माफ गर्नुहोस्, झोलामा सस चाहिँ छुटेजस्तो छ।',
      note: {
        en: 'Saying "fehlt leider" fixes the mistake smoothly without sounding accusing.',
        ne: 'दोष नलगाई "fehlt leider" भन्दा पसलेले पनि खुसीसाथ तुरुन्तै सच्याइदिन्छन्।',
      },
    },
    {
      id: 'sf-13-p-11',
      de: 'Bei meiner Bestellung fehlt leider ein Artikel.',
      register: 'formal',
      en: 'One item is sadly missing from my order.',
      ne: 'मेरो अर्डरमा एउटा सामान छुटेको छ।',
      note: {
        en: 'Great for takeout pickup or messaging Lieferando customer support.',
        ne: 'प्याक अर्डर वा Lieferando डेलिभरीमा सामान छुट्दा काम लाग्छ।',
      },
    },
    {
      id: 'sf-13-p-12',
      de: 'Kann ich mit Karte zahlen?',
      spoken: 'Geht das mit Karte?',
      register: 'neutral',
      en: 'Can I pay by card?',
      ne: 'कार्डबाट तिर्न मिल्छ?',
      note: {
        en: 'Good to check at small bakeries and Döner stands, where cash is still common.',
        ne: 'साना बेकरी र डोनर पसलमा अझै नगद मात्र चल्ने हुन सक्छ, त्यसैले पहिले सोध्नु राम्रो हुन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: '"Ich hätte gern …", "Ich krieg …" & short spoken articles',
        ne: '"Ich hätte gern …", "Ich krieg …" र छोटो बोलचाल',
      },
      body: {
        en: 'At German counters, nobody says "Ich möchte zwei Brötchen kaufen." Instead use "Ich hätte gern …" (polite everywhere), "Ich nehm …" (relaxed), or "Einmal …" (fast café/Imbiss shorthand). You’ll also hear "eine" shrink to "\'ne" ("\'ne Brezel"), "ein" to "\'n" ("\'n Brötchen"), and accusative "einen" to "\'nen" ("\'nen Kaffee").',
        ne: 'जर्मन काउन्टरमा कसैले "Ich möchte … kaufen" भन्दैनन्। बरु "Ich hätte gern …" (शिष्ट), "Ich nehm …" (सहज), वा "Einmal …" (छिटो) भन्नुहोस्। बोलचालमा "eine" छोट्टिएर "\'ne" ("\'ne Brezel"), "ein" छोट्टिएर "\'n" ("\'n Brötchen"), अनि "einen" छोट्टिएर "\'nen" ("\'nen Kaffee") सुनिन्छ।',
      },
      examples: [
        {
          de: "Ich hätte gern 'ne Brezel und 'nen Kaffee.",
          en: 'I’d like a pretzel and a coffee.',
          ne: 'मलाई एउटा ब्रेट्जेल र एउटा कफी दिनुहोस्।',
        },
        {
          de: 'Einmal Falafel-Dürüm zum Mitnehmen, bitte.',
          en: 'One Falafel-Dürüm to go, please.',
          ne: 'एउटा फलाफल-डुरुम प्याक गर्दिनुहोस्।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Why clerks always ask "Hier essen oder zum Mitnehmen?"',
        ne: 'पसलेले सधैं "यतै खाने कि प्याक गर्ने?" किन सोध्छन्?',
      },
      body: {
        en: 'Germany charges different VAT rates for eating inside versus taking food away, so cashiers have to tap the right button before ringing you up. That’s also why reusable deposit cups ("Pfandbecher" like Recup) are now offered at almost every café and bakery.',
        ne: 'जर्मनीमा भित्र बसेर खाँदा र प्याक गरेर लाँदा करको दर फरक पर्छ, त्यसैले बिल काट्नुअघि पसलेले यो प्रश्न अनिवार्य सोध्छन्। यही बेला धरौटी कप (Pfandbecher) चाहिन्छ कि भनेर पनि सोध्ने चलन छ।',
      },
      examples: [
        {
          de: 'Zum Mitnehmen, bitte — gern im Pfandbecher.',
          en: 'To go, please — in a deposit cup.',
          ne: 'प्याक गर्दिनुहोस् — धरौटी कपमै।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Fast German counter rhythm isn’t rude',
        ne: 'बेकरीको छिटो बोली रिसाएको होइन, चलन मात्र हो',
      },
      body: {
        en: 'In Kathmandu, unhurried banter at a local bakery or chiya shop shows warmth. In a German morning Bäckerei line, crisp speed ("Morgen! Einmal …" → "Sonst noch was?" → "Nee, das wär’s, danke!") is simply friendly efficiency. Also note: while bakeries stick to "Sie", many neighborhood Döner stands casually switch to "du" — just follow their lead!',
        ne: 'काठमाडौंको चिया वा बेकरी पसलमा बिस्तारै गफ गर्दै अर्डर गर्ने बानी हुन्छ। जर्मनीको बिहानको बेकरी लाइनमा भने छिटो–छरितो बोल्नु ("Morgen!" → "Sonst noch was?" → "Nee, das wär’s, danke!") रूखोपन होइन, समयको कदर हो। अनि बेकरीमा प्रायः "Sie" चल्छ तर धेरै इम्बिसमा पसले आफैँ सहज "du" बोल्छन् — उनीहरूजस्तै मिलेर बोल्दा हुन्छ।',
      },
      examples: [
        {
          de: "Darf's sonst noch was sein? — Nee, das wär's, danke!",
          en: 'Anything else? — Nope, that’s all, thanks!',
          ne: 'अरू केही चाहिन्छ कि? — अहँ, यति नै हो, धन्यवाद!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich möchte bitte zwei Brötchen kaufen.',
      spoken: 'Ich hätte gern zwei Brötchen.',
      note: {
        en: '"Ich hätte gern…" (or pointing with "Ich nehm zweimal die da") sounds infinitely more natural than "Ich möchte kaufen".',
        ne: '"Ich möchte kaufen" भन्दा "Ich hätte gern…" वा औँला देखाउँदै "Ich nehm zweimal die da" धेरै स्वाभाविक सुनिन्छ।',
      },
    },
    {
      textbook: 'Nein, ich möchte nichts weiter.',
      spoken: "Nee, das wär's, danke!",
      note: {
        en: 'When the clerk asks "Sonst noch was?", "Das wär’s, danke!" is the exact native closing line.',
        ne: '"Sonst noch was?" को जवाफमा "Das wär’s, danke!" नै सबैभन्दा चलनचल्तीको वाक्य हो।',
      },
    },
    {
      textbook: 'Möchten Sie das hier verzehren?',
      spoken: 'Hier essen oder zum Mitnehmen?',
      note: {
        en: 'German tax rules mean bakery and café staff ask this on almost every order.',
        ne: 'कर नियमकै कारण बेकरी र क्याफेमा लगभग हरेक अर्डरमा यो सुनिन्छ।',
      },
    },
    {
      textbook: 'Sie haben vergessen, die Soße einzupacken.',
      spoken: 'Entschuldigung, die Soße fehlt leider in der Tüte.',
      note: {
        en: 'Neutral framing ("fehlt leider") gets a missing takeout item fixed fast without tension.',
        ne: 'दोष नदिई "fehlt leider" भन्दा छुटेको सामान तनावबिना छिट्टै मिल्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-13-v-1',
      de: 'Bäckerei',
      article: 'die',
      plural: 'die Bäckereien',
      pos: 'noun',
      en: 'bakery',
      ne: 'बेकरी',
      example: {
        de: 'Morgens riecht es vor der Bäckerei nach frischen Brötchen.',
        en: 'In the morning it smells like fresh rolls outside the bakery.',
        ne: 'बिहान बेकरीअगाडि ताजा पाउरोटीको मिठो बास्ना आउँछ।',
      },
    },
    {
      id: 'sf-13-v-2',
      de: 'Brötchen',
      article: 'das',
      plural: 'die Brötchen',
      pos: 'noun',
      en: 'bread roll',
      ne: 'सानो पाउरोटी (रोल)',
      example: {
        de: 'Am Sonntag holen wir immer warme Brötchen zum Frühstück.',
        en: 'On Sundays we always fetch warm rolls for breakfast.',
        ne: 'आइतबार हामी सधैं नास्ताको लागि तातो पाउरोटी ल्याउँछौँ।',
      },
    },
    {
      id: 'sf-13-v-3',
      de: 'Brezel',
      article: 'die',
      plural: 'die Brezeln',
      pos: 'noun',
      en: 'pretzel',
      ne: 'ब्रेट्जेल (नमकिन पाउरोटी)',
      example: {
        de: 'Für unterwegs nehme ich mir oft eine Brezel mit Butter mit.',
        en: 'For the road I often grab a buttered pretzel.',
        ne: 'बाटोमा खान म प्रायः बटर हालेको ब्रेट्जेल लिन्छु।',
      },
    },
    {
      id: 'sf-13-v-4',
      de: 'Hafermilch',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'oat milk',
      ne: 'ओट्सको दूध (हाफरमिल्ख)',
      example: {
        de: 'Gibt es den Cappuccino bei Ihnen auch mit Hafermilch?',
        en: 'Do you also serve the cappuccino with oat milk?',
        ne: 'तपाईंहरूकहाँ क्यापुचिनो ओट्सको दूधमा पनि पाइन्छ?',
      },
    },
    {
      id: 'sf-13-v-5',
      de: 'Pfandbecher',
      article: 'der',
      plural: 'die Pfandbecher',
      pos: 'noun',
      en: 'reusable deposit cup',
      ne: 'धरौटी कप (पुनः प्रयोग हुने कप)',
      example: {
        de: 'Mit dem Pfandbecher spart man jeden Tag viel Müll.',
        en: 'With a reusable deposit cup you save a lot of waste every day.',
        ne: 'धरौटी कप प्रयोग गर्दा दिनहुँ धेरै फोहोर कम हुन्छ।',
      },
    },
    {
      id: 'sf-13-v-6',
      de: 'Imbiss',
      article: 'der',
      plural: 'die Imbisse',
      pos: 'noun',
      en: 'snack stand, street-food shop',
      ne: 'खाजा पसल (इम्बिस)',
      example: {
        de: 'Am Imbiss um die Ecke gibt es super Falafel.',
        en: 'The snack stand around the corner has great falafel.',
        ne: 'कुनाको इम्बिसमा एकदम मिठो फलाफल पाइन्छ।',
      },
    },
    {
      id: 'sf-13-v-7',
      de: 'Soße',
      article: 'die',
      plural: 'die Soßen',
      pos: 'noun',
      en: 'sauce',
      ne: 'सस, चटनी',
      example: {
        de: 'Welche Soße nehmen Sie — Kräuter, Knoblauch oder scharf?',
        en: 'Which sauce would you like — herb, garlic, or spicy?',
        ne: 'कुन सस राख्ने — हर्ब, लसुन कि पिरो?',
      },
    },
    {
      id: 'sf-13-v-8',
      de: 'Tüte',
      article: 'die',
      plural: 'die Tüten',
      pos: 'noun',
      en: 'bag (paper or plastic)',
      ne: 'झोला, कागजको थैली',
      example: {
        de: 'Brauchen Sie noch eine Tüte für die warmen Brötchen?',
        en: 'Do you still need a bag for the warm rolls?',
        ne: 'तातो पाउरोटी राख्न तपाईंलाई झोला चाहिन्छ?',
      },
    },
    {
      id: 'sf-13-v-9',
      de: 'ausverkauft',
      pos: 'adj',
      en: 'sold out',
      ne: 'सकिएको',
      example: {
        de: 'Um elf Uhr sind die Croissants meistens schon ausverkauft.',
        en: 'By eleven o’clock the croissants are usually already sold out.',
        ne: 'एघार बजेतिर त क्रोसाँ प्रायः सकिसकेको हुन्छ।',
      },
    },
    {
      id: 'sf-13-v-10',
      de: 'scharf',
      pos: 'adj',
      en: 'spicy, hot',
      ne: 'पिरो',
      example: {
        de: 'Für mich gern ein bisschen scharf, danke!',
        en: 'A little spicy for me please, thanks!',
        ne: 'मेरो लागि अलिकति पिरो बनाइदिनुहोस्, धन्यवाद!',
      },
    },
    {
      id: 'sf-13-v-11',
      de: 'zum Mitnehmen',
      pos: 'phrase',
      en: 'to go, takeaway',
      ne: 'लिएर जानको लागि (प्याक गर्ने)',
      example: {
        de: 'Zwei Kaffee zum Mitnehmen, bitte!',
        en: 'Two coffees to go, please!',
        ne: 'दुईवटा कफी प्याक गर्दिनुहोस् न!',
      },
    },
    {
      id: 'sf-13-v-12',
      de: 'bestellen',
      pos: 'verb',
      en: 'to order',
      ne: 'अर्डर गर्नु',
      example: {
        de: 'Heute Abend bestellen wir mal was zusammen nach Hause.',
        en: 'Tonight let’s order something delivered home together.',
        ne: 'आज साँझ हामी सँगै घरमै खानेकुरा अर्डर गरौँ न।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'It’s your turn at the morning bakery. Order two multigrain rolls and a pretzel naturally.',
        ne: 'बिहान बेकरीमा तपाईंको पालो आयो। दुईवटा Körnerbrötchen र एउटा ब्रेट्जेल अर्डर गर्नुहोस्।',
      },
      cue: {
        de: "Guten Morgen! Was darf's sein?",
        speaker: 'schmidt',
      },
      model: {
        de: "Guten Morgen! Ich hätte gern zwei Körnerbrötchen und 'ne Brezel.",
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Ich hätte gern…" + "\'ne Brezel" sounds crisp, polite, and completely natural.',
        ne: '"Ich hätte gern…" र "\'ne Brezel" एकदम शिष्ट र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The baker asks if you want anything else. Close your order the native German way.',
        ne: 'पसलेले अरू केही चाहिन्छ कि भनेर सोध्छन्। स्थानीय शैलीमा अर्डर टुङ्ग्याउनुहोस्।',
      },
      cue: {
        de: "Darf's sonst noch was sein?",
        speaker: 'schmidt',
      },
      model: {
        de: "Nee, das wär's, danke!",
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Nee, das wär’s, danke!" is the exact phrase locals say every morning.',
        ne: 'जर्मनीमा हरेक बिहान स्थानीयहरूले बोल्ने ठ्याक्कै वाक्य यही हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Order an oat-milk cappuccino to go in a reusable deposit cup from Lena.',
        ne: 'लेनासँग ओट्स दूधको क्यापुचिनो धरौटी कपमा लिएर जाने गरी माग्नुहोस्।',
      },
      cue: {
        de: 'Hey Lakshmi! Welchen Kaffee darf ich dir heute machen?',
        speaker: 'lena',
      },
      model: {
        de: 'Einmal Cappuccino mit Hafermilch zum Mitnehmen, gern im Pfandbecher!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Packing milk choice, takeaway, and cup preference into one smooth line keeps the café queue moving.',
        ne: 'दूध, प्याक र कप एकै वाक्यमा भनिदिँदा क्याफेको अर्डर सजिलै सकिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You’re at a Falafel stand. Ask for no onions and a little spice.',
        ne: 'फलाफल पसलमा प्याज नहाल्ने तर अलिकति पिरो बनाउने भन्नुहोस्।',
      },
      cue: {
        de: 'Einmal Falafel-Dürüm — mit allem und scharf?',
        speaker: 'schmidt',
      },
      model: {
        de: 'Ja, ohne Zwiebeln, aber gern bisschen scharf!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Short preferences like "ohne Zwiebeln" and "bisschen scharf" match the quick Imbiss rhythm.',
        ne: '"ohne Zwiebeln" र "bisschen scharf" जस्ता छोटा कुराले इम्बिसमा छिटो काम बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You check your takeout bag and notice the extra sauce isn’t there. Flag it calmly.',
        ne: 'प्याक गरेको झोलामा एक्स्ट्रा सस छुटेको देख्नुभयो। शान्तसँग पसलेलाई भन्नुहोस्।',
      },
      cue: {
        de: 'Hier ist Ihre Tüte — guten Appetit!',
        speaker: 'schmidt',
      },
      model: {
        de: 'Danke! Entschuldigung, die Soße fehlt leider in der Tüte.',
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Fehlt leider" points out the missing item politely without sounding annoyed.',
        ne: '"Fehlt leider" भन्दा नरिसाई मिठो तरिकाले छुटेको सामान मगाउन सकिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Rehearse your whole morning bakery order aloud in 10 seconds flat: "Morgen! Ich hätte gern …" → "Nee, das wär’s, danke!" → "Zum Mitnehmen, bitte!"',
    ne: 'दस सेकेन्डभित्र बिहानको बेकरी अर्डर मुखले अभ्यास गर्नुहोस्: "Morgen! Ich hätte gern …" → "Nee, das wär’s, danke!" → "Zum Mitnehmen, bitte!"',
  },
};
