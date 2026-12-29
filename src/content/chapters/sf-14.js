// Part II · Chapter 14 — Im Restaurant, Trinkgeld & in der Kneipe
export default {
  id: 'sf-14',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'restaurant-table',
  title: {
    de: 'Im Restaurant, Trinkgeld & in der Kneipe',
    en: 'Sit-Down Dining, Splitting, Tipping & Pubs',
    ne: 'रेस्टुरेन्ट, बिल बाँड्ने, टिप र बियर गार्डेन',
  },

  canDo: [
    {
      en: 'Check in for a table reservation, ask for an extra minute with the menu, and order still water and vegetarian dishes.',
      ne: 'रेस्टुरेन्टमा टेबल बुकिङ बताउन, मेनु हेर्न समय माग्न र सादा पानी वा शाकाहारी खाना अर्डर गर्न सक्छु।',
    },
    {
      en: 'Correct a wrong side dish politely, ask for leftovers wrapped, split the bill, and tip German-style.',
      ne: 'अर्डर फरक पर्दा शिष्टसँग सच्याउन, बाँकी खाना प्याक गराउन, बिल बाँड्न र जर्मन शैलीमा टिप दिन सक्छु।',
    },
    {
      en: 'Share a long Biergarten bench, order non-alcoholic drinks effortlessly, and clink glasses with eye contact.',
      ne: 'बियर गार्डेनमा टेबल सेयर गर्न, अल्कोहलरहित ड्रिङ्क्स अर्डर गर्न र आँखा जुधाएर "Prost!" भन्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi checks in for dinner under her family name Shrestha, buys an extra minute with the menu, fixes a wrong side dish, splits the bill, and rounds up German Trinkgeld cleanly. On a sunny afternoon, she meets Jonas and Lena at a lively Biergarten to share a bench and raise zero-proof glasses.',
    ne: 'लक्ष्मी आफ्नो थर श्रेष्ठको नाममा बुक गरेको रेस्टुरेन्टमा पुग्छिन्, मेनु हेर्न समय माग्छिन्, अर्डर सच्याएर बिल बाँड्छिन् र जर्मन शैलीमा टिप दिन्छिन्। घमाइलो दिउँसो जोनास र लेनासँग बियर गार्डेनमा लामो बेन्च सेयर गर्दै अल्कोहलरहित ड्रिङ्क्समा रमाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Getting seated & ordering at a restaurant',
        ne: 'रेस्टुरेन्टमा सिट लिने र खाना अर्डर गर्ने',
      },
      setting: {
        en: '7 p.m. at a cozy restaurant in Köln — polite "Sie" with waiter Herr Schmidt.',
        ne: 'बेलुका ७ बजे कोलोनको रेस्टुरेन्टमा — वेटर हेर श्मिटसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'restaurant-table',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Guten Abend! Wir haben für 19 Uhr auf Shrestha reserviert.',
          en: 'Good evening! We have a 7 p.m. reservation under Shrestha.',
          ne: 'नमस्ते! हामीले बेलुका ७ बजेको लागि श्रेष्ठको नाममा टेबल बुक गरेका छौँ।',
          focus: ['auf Shrestha reserviert'],
        },
        {
          id: 'd1-2',
          speaker: 'schmidt',
          de: 'Willkommen! Kommen Sie gern mit — hier ist schon die Speisekarte.',
          en: 'Welcome! Follow me please — here’s the menu already.',
          ne: 'स्वागत छ! यता आउनुहोस् — ल, मेनु यहीँ छ।',
          focus: ['Speisekarte'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Danke! Wir brauchen noch ein Minütchen, wenn das okay ist.',
          spoken: "Danke! Wir brauchen noch 'n Minütchen.",
          en: 'Thanks! We still need a quick minute, if that’s okay.',
          ne: 'धन्यवाद! हामीलाई अझै एक मिनेटजति समय चाहिन्छ है।',
          focus: ['Minütchen'],
        },
        {
          id: 'd1-4',
          speaker: 'schmidt',
          de: 'Lassen Sie sich Zeit! Möchten Sie schon mal etwas trinken?',
          en: 'Take your time! Would you like something to drink in the meantime?',
          ne: 'आरामले हेर्नुहोस्! पहिले पिउनको लागि केही ल्याऊँ कि?',
          focus: ['schon mal'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Gern ein stilles Wasser. Und welche Gerichte sind vegetarisch?',
          en: 'A still water please. And which dishes are vegetarian?',
          ne: 'एउटा सादा पानी दिनुहोस्। अनि कुन–कुन परिकार शाकाहारी हुन्?',
          focus: ['stilles Wasser', 'vegetarisch'],
        },
        {
          id: 'd1-6',
          speaker: 'schmidt',
          de: 'Die Käsespätzle und der Veggie-Burger — beides hausgemacht!',
          en: 'The cheese Spätzle and the veggie burger — both homemade!',
          ne: 'चिज स्पेट्ज्ले र भेजी बर्गर — दुवै यहीँ ताजा बनाएको हो!',
          focus: ['hausgemacht'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Fixing a dish, splitting & German tipping',
        ne: 'अर्डर सच्याउने, बिल बाँड्ने र जर्मन टिप',
      },
      setting: {
        en: 'Same restaurant table — Lakshmi fixes a wrong side, boxes leftovers, splits the bill, and rounds up the tip.',
        ne: 'त्यही रेस्टुरेन्टको टेबलमा — लक्ष्मी साइड डिस सच्याउँछिन्, बाँकी खाना प्याक गराउँछिन् र टिप मिलाएर तिर्छिन्।',
      },
      register: 'formal',
      scene: 'apology-spill',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, ich hatte eigentlich den Salat statt Pommes zum Burger bestellt.',
          en: 'Excuse me, I had actually ordered the salad instead of fries with the burger.',
          ne: 'माफ गर्नुहोस्, मैले त बर्गरसँग फ्रेन्च फ्राइजको सट्टा सलाद पो अर्डर गरेकी थिएँ।',
          focus: ['Salat statt Pommes'],
        },
        {
          id: 'd2-2',
          speaker: 'schmidt',
          de: 'Oh, mein Fehler! Das tausche ich sofort gegen Salat aus.',
          en: 'Oh, my mistake! I’ll swap that for the salad right away.',
          ne: 'ओहो, मेरो गल्ती भयो! म तुरुन्तै सलाद ल्याएर साटिदिन्छु।',
          focus: ['tausche ich sofort'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Entschuldigung, könnten wir getrennt zahlen? Und könnten Sie den Rest einpacken?',
          en: 'Excuse me, could we pay separately? And could you wrap the leftovers?',
          ne: 'माफ गर्नुहोस्, हामी छुट्टाछुट्टै बिल तिर्न सक्छौँ? अनि बाँकी खाना प्याक गर्दिनुहुन्छ?',
          focus: ['getrennt zahlen', 'einpacken'],
        },
        {
          id: 'd2-4',
          speaker: 'schmidt',
          de: 'Sehr gern! Ich pack das ein — Ihr Teil macht 18 Euro 40.',
          en: 'Gladly! I’ll box that up — your share comes to 18.40 €.',
          ne: 'हुन्छ! म प्याक गरिदिन्छु — तपाईंको भाग १८ युरो ४० भयो।',
          focus: ['18 Euro 40'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Super, machen Sie bitte 20 Euro draus — mit Karte!',
          spoken: 'Machen Sie 20, bitte — mit Karte!',
          en: 'Great, make it 20 euros please — by card!',
          ne: 'ठिक छ, २० युरो काटिदिनुहोस् है — कार्डबाट!',
          focus: ['machen Sie bitte 20 Euro'],
        },
        {
          id: 'd2-6',
          speaker: 'schmidt',
          de: 'Vielen Dank! Einfach hier auflegen — noch einen schönen Abend!',
          en: 'Thank you! Just tap right here — have a lovely evening!',
          ne: 'धेरै धन्यवाद! यहाँ ट्याप गर्नुहोस् — साँझ रमाइलो होस्!',
          focus: ['schönen Abend'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'At a Biergarten: sharing tables & toasts',
        ne: 'बियर गार्डेनमा टेबल सेयर र रमाइलो',
      },
      setting: {
        en: 'Sunny Saturday afternoon in a crowded Biergarten — relaxed "du" with Jonas and Lena.',
        ne: 'घमाइलो शनिबार दिउँसो भरिएको बियर गार्डेनमा — जोनास र लेनासँग सहज "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd3-1',
          speaker: 'jonas',
          de: 'Voll hier im Biergarten! Da an der Bank ist noch Platz.',
          en: 'Packed here in the Biergarten! There’s still room at that bench.',
          ne: 'बियर गार्डेनमा कस्तो भीड छ! उताको बेन्चमा अलि ठाउँ खाली रहेछ।',
          focus: ['Biergarten', 'noch Platz'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Stimmt! Ich frag kurz: Entschuldigung, ist hier noch frei?',
          en: 'True! I’ll ask real quick: Excuse me, is this spot still free?',
          ne: 'हो रहेछ! म एकचोटि सोधिहाल्छु: माफ गर्नुहोस्, यहाँ खाली छ?',
          focus: ['ist hier noch frei'],
        },
        {
          id: 'd3-3',
          speaker: 'lena',
          de: 'Super, sie haben genickt! Was holst du dir zu trinken?',
          en: 'Awesome, they nodded! What are you getting to drink?',
          ne: 'गजब, उनीहरूले हुन्छ भने! तिमी पिउन के लिन्छौ?',
          focus: ['zu trinken'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: "Ich hol mir ein alkoholfreies Weizen — oder 'ne große Apfelschorle.",
          en: 'I’ll grab a non-alcoholic wheat beer — or a large apple spritzer.',
          ne: 'म एउटा अल्कोहलरहित वाइट बियर लिन्छु — कि त ठूलो एप्पल सोर्ले।',
          focus: ['alkoholfreies Weizen', 'Apfelschorle'],
        },
        {
          id: 'd3-5',
          speaker: 'jonas',
          de: 'Auf den Sommer! Beim Anstoßen immer schön in die Augen schauen!',
          en: 'To summer! Always keep eye contact when clinking glasses!',
          ne: 'गर्मीयामको नाममा! गिलास ठोक्काउँदा सधैं आँखामा हेर्नुपर्छ है!',
          focus: ['in die Augen schauen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Keine Sorge, weiß ich doch! Prost zusammen — auf den Sommer!',
          en: 'No worries, I know that rule! Cheers everyone — to summer!',
          ne: 'ढुक्क होऊ, त्यो त मलाई थाहा छ नि! चियर्स सबैलाई — गर्मीयामको नाममा!',
          focus: ['Prost'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-14-p-1',
      de: 'Hallo, wir haben für 19 Uhr auf den Namen Shrestha reserviert.',
      register: 'formal',
      en: 'Hello, we have a 7 p.m. reservation under the name Shrestha.',
      ne: 'नमस्ते, हामीले बेलुका ७ बजेको लागि श्रेष्ठको नाममा टेबल बुक गरेका छौँ।',
      note: {
        en: 'Use "auf den Namen …" (or simply "auf Shrestha") for reservations.',
        ne: 'रिजर्भेसन बताउँदा "auf den Namen …" वा छोटोमा "auf Shrestha" भनिन्छ।',
      },
    },
    {
      id: 'sf-14-p-2',
      de: "Wir brauchen noch 'n Minütchen, danke!",
      register: 'formal',
      en: 'We just need another quick minute, thanks!',
      ne: 'हामीलाई अझै एक मिनेटजति चाहिन्छ, धन्यवाद!',
      note: {
        en: 'Warm, relaxed way to hold off ordering while scanning the menu.',
        ne: 'मेनु हेर्दै गर्दा वेटरलाई हतार नगर्न भन्ने मिठो तरिका।',
      },
    },
    {
      id: 'sf-14-p-3',
      de: 'Ein großes stilles Wasser, bitte.',
      register: 'formal',
      en: 'A large still water, please.',
      ne: 'एउटा ठूलो सादा पानी दिनुहोस्।',
      note: {
        en: 'Always say "stilles Wasser" if you don’t want fizzy sparkling water (Sprudel)!',
        ne: 'ग्यास नभएको सादा पानी चाहिए सधैं "stilles Wasser" भन्नुपर्छ, नत्र स्पार्कलिंग पानी आउँछ!',
      },
    },
    {
      id: 'sf-14-p-4',
      de: 'Entschuldigung, ich hatte eigentlich den Salat statt Pommes bestellt.',
      register: 'formal',
      en: 'Excuse me, I had actually ordered the salad instead of fries.',
      ne: 'माफ गर्नुहोस्, मैले त फ्रेन्च फ्राइजको सट्टा सलाद अर्डर गरेकी थिएँ।',
      note: {
        en: '"Eigentlich" softens the correction so it sounds polite and calm.',
        ne: '"Eigentlich" थप्दा कुरा नम्र र शान्त सुनिन्छ।',
      },
    },
    {
      id: 'sf-14-p-5',
      de: 'Könnten Sie mir den Rest kurz einpacken?',
      register: 'formal',
      en: 'Could you quickly wrap the leftovers for me?',
      ne: 'बाँकी रहेको खाना अलिकति प्याक गर्दिनुहुन्छ?',
      note: {
        en: 'Completely normal in Germany today — no need to feel shy about leftovers.',
        ne: 'आजकल जर्मनीमा बाँकी खाना प्याक गराउनु एकदमै सामान्य छ, लजाउनुपर्दैन।',
      },
    },
    {
      id: 'sf-14-p-6',
      de: 'Entschuldigung, könnten wir bitte zahlen?',
      spoken: 'Zahlen, bitte!',
      register: 'formal',
      en: 'Excuse me, could we pay please?',
      ne: 'माफ गर्नुहोस्, हामी बिल तिर्न सक्छौँ?',
      note: {
        en: 'Catch the server’s eye with a subtle hand raise — never shout "Herr Ober!".',
        ne: 'वेटरसँग आँखा जुधाएर हल्का हात उठाउँदै भन्नुहोस् — "Herr Ober!" अहिले कसैले भन्दैनन्।',
      },
    },
    {
      id: 'sf-14-p-7',
      de: 'Wir würden gern zahlen — getrennt, bitte!',
      register: 'formal',
      en: 'We’d like to pay — separately, please!',
      ne: 'हामी बिल तिर्न चाहन्छौँ — छुट्टाछुट्टै है!',
      note: {
        en: 'Servers will almost always ask "Zusammen oder getrennt?" before printing the bill.',
        ne: 'वेटरले प्रायः आफैँ "Zusammen oder getrennt?" (सँगै कि छुट्टाछुट्टै?) सोध्छन्।',
      },
    },
    {
      id: 'sf-14-p-8',
      de: '18 Euro 40? Machen Sie 20, bitte!',
      register: 'formal',
      en: '18.40 €? Make it 20, please!',
      ne: '१८.४० युरो भयो? २० काटिदिनुहोस् है!',
      note: {
        en: 'State the rounded total (5–10% tip) BEFORE tapping your card or handing cash.',
        ne: 'कार्ड ट्याप गर्नु वा पैसा दिनुअघि नै टिप जोडेको जम्मा रकम भनिदिनुपर्छ।',
      },
    },
    {
      id: 'sf-14-p-9',
      de: 'Stimmt so!',
      spoken: 'Passt so, danke!',
      register: 'formal',
      en: 'Keep the change!',
      ne: 'फिर्ता पर्दैन, यति नै ठिक छ!',
      note: {
        en: 'Say this right as you hand over cash when you don’t want change back.',
        ne: 'नगद पैसा दिँदा बाँकी खुद्रा टिपमा छोड्ने हो भने पैसा दिँदै यही भन्नुहोस्।',
      },
    },
    {
      id: 'sf-14-p-10',
      de: 'Entschuldigung, ist hier noch frei?',
      register: 'neutral',
      en: 'Excuse me, is this seat still free?',
      ne: 'माफ गर्नुहोस्, यहाँ सिट खाली छ?',
      note: {
        en: 'Essential in Biergärten, cafés, and crowded trains.',
        ne: 'बियर गार्डेन, क्याफे र रेलमा जताततै काम लाग्ने वाक्य।',
      },
    },
    {
      id: 'sf-14-p-11',
      de: "Einmal alkoholfreies Weizen und 'ne Apfelschorle, bitte.",
      register: 'neutral',
      en: 'One non-alcoholic wheat beer and an apple spritzer, please.',
      ne: 'एउटा अल्कोहलरहित वाइट बियर र एउटा एप्पल सोर्ले दिनुहोस्।',
      note: {
        en: 'Zero-proof drinks are hugely popular in Germany — zero awkwardness ordering them.',
        ne: 'जर्मनीमा अल्कोहलरहित ड्रिङ्क्स एकदमै चलेका छन्, माग्न कत्ति पनि अप्ठ्यारो मान्नुपर्दैन।',
      },
    },
    {
      id: 'sf-14-p-12',
      de: 'Prost!',
      spoken: 'Prost zusammen!',
      register: 'informal',
      en: 'Cheers!',
      ne: 'चियर्स!',
      note: {
        en: 'Always look each person in the eye while clinking glasses! With wine or in formal settings, Germans also say "Zum Wohl!".',
        ne: 'गिलास ठोक्काउँदा हरेक जनाको आँखामा हेर्ने जर्मन चलन नबिर्सनुहोस्! वाइन वा औपचारिक ठाउँमा "Zum Wohl!" पनि भनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'German tipping: say the rounded total BEFORE you pay',
        ne: 'जर्मनीमा टिप दिने तरिका: तिर्नुअघि नै जम्मा रकम भन्नुहोस्',
      },
      body: {
        en: 'Never leave coins silently on the table in Germany — that feels strange to local staff. Instead, add roughly 5–10% to a clean round number and tell the server directly right before paying (whether cash or card): if the bill is 18,40 €, say "Machen Sie 20, bitte!". If you hand over a 20 € bill and want no change back, simply say "Stimmt so!".',
        ne: 'जर्मनीमा टेबलमा चुपचाप खुद्रा पैसा छोडेर हिँड्ने चलन छैन। बरु बिलमा करिब ५–१०% थपेर सजिलो अंक बनाउनुहोस् र नगद वा कार्ड तिर्नुअघि नै वेटरलाई भनिदिनुहोस्: १८.४० युरो भए "Machen Sie 20, bitte!"। अनि २० युरोको नोट दिएर फिर्ता नचाहिने हो भने "Stimmt so!" भन्नुहोस्।',
      },
      examples: [
        {
          de: '14 Euro 20? Machen Sie 16, bitte!',
          en: '14.20 € bill? Make it 16 €, please!',
          ne: '१४.२० युरो बिल? १६ युरो बनाइदिनुहोस् है!',
        },
        {
          de: 'Hier sind 20 Euro — stimmt so!',
          en: 'Here’s 20 euros — keep the change!',
          ne: 'ल २० युरो लिनुहोस् — फिर्ता पर्दैन!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Splitting bills ("Getrennt, bitte!") & ordering still water',
        ne: 'बिल बाँड्नु सामान्य हो, र पानी माग्दा "stilles Wasser" भन्नुहोस्',
      },
      body: {
        en: 'In Nepal, friends often insist on paying the whole table’s bill. In Germany, saying "Getrennt, bitte!" so everyone pays their own items is completely normal and expected — even on casual dates or group dinners. One more surprise: ordering just "Wasser" usually brings fizzy sparkling water, so always say "stilles Wasser" if you want flat water (and tap water is usually not free).',
        ne: 'नेपालमा साथीहरूबीच पूरै बिल एउटैले तिर्ने हानथाप हुन्छ, तर जर्मनीमा आ–आफ्नो बिल तिर्न "Getrennt, bitte!" भन्नु एकदमै सामान्य हो। अर्को कुरा: "Wasser" मात्र भन्दा धेरैजसो ग्यास भएको स्पार्कलिंग पानी ल्याइदिन्छन् — सादा पानी चाहिने भए सधैं "stilles Wasser" भन्नुहोस्।',
      },
      examples: [
        {
          de: 'Wir zahlen getrennt, bitte.',
          en: 'We’ll pay separately, please.',
          ne: 'हामी छुट्टाछुट्टै तिर्छौँ है।',
        },
        {
          de: 'Für mich bitte ein großes stilles Wasser.',
          en: 'A large still water for me, please.',
          ne: 'मेरो लागि एउटा ठूलो सादा पानी दिनुहोस्।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Biergarten bench sharing & zero-proof favorites',
        ne: 'बियर गार्डेनको टेबल सेयर र अल्कोहलरहित ड्रिङ्क्स',
      },
      body: {
        en: 'In a German Biergarten, long wooden benches are meant to be shared with strangers — just smile and ask "Ist hier noch frei?". And if you don’t drink alcohol, Germany has fantastic zero-proof defaults everywhere: "Apfelschorle" (apple juice + sparkling water), "Spezi" (cola + orange soda), and "alkoholfreies Weizen".',
        ne: 'बियर गार्डेनका लामा काठे बेन्च अपरिचित मान्छेसँग सेयर गरेर बस्नकै लागि हुन्छन् — मुस्कुराएर "Ist hier noch frei?" सोधे पुग्छ। रक्सी नपिउनेहरूका लागि जताततै "Apfelschorle", "Spezi" र "alkoholfreies Weizen" सजिलै पाइन्छ।',
      },
      examples: [
        {
          de: 'Entschuldigung, ist hier noch frei?',
          en: 'Excuse me, are these spots free?',
          ne: 'माफ गर्नुहोस्, यहाँ खाली छ?',
        },
        {
          de: 'Einmal Apfelschorle, bitte!',
          en: 'One apple spritzer, please!',
          ne: 'एउटा एप्पल सोर्ले दिनुहोस्!',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Eye contact on "Prost!" & never say "Herr Ober!"',
        ne: '"Prost!" भन्दा आँखा जुधाउनुहोस्, र "Herr Ober!" नभन्नुहोस्',
      },
      body: {
        en: 'When clinking glasses ("Anstoßen"), Germans always look each other in the eye — joking folklore says looking away brings seven years of bad luck! And at restaurants, forget old textbook "Herr Ober!": simply make brief eye contact with your server, lift a hand slightly, and say "Entschuldigung, könnten wir zahlen?".',
        ne: 'गिलास ठोक्काउँदा ("Anstoßen") आँखामा नहेरे सात वर्ष अशुभ हुन्छ भन्ने रमाइलो जर्मन भनाइ छ — त्यसैले सधैं आँखा जुधाउनुहोस्! अनि रेस्टुरेन्टमा पुरानो किताबी "Herr Ober!" नभनी वेटरसँग आँखा जुधाएर हल्का हात उठाई "Entschuldigung, könnten wir zahlen?" भन्नुहोस्।',
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Herr Ober, die Rechnung bitte!',
      spoken: 'Entschuldigung, könnten wir zahlen?',
      note: {
        en: 'Nobody says "Herr Ober" anymore — catch the server’s eye with a subtle hand raise.',
        ne: '"Herr Ober" आजकल कसैले भन्दैनन् — वेटरसँग आँखा जुधाएर "Zahlen, bitte!" भन्नुहोस्।',
      },
    },
    {
      textbook: 'Ich möchte Ihnen zwei Euro Trinkgeld geben.',
      spoken: 'Machen Sie 20, bitte!',
      note: {
        en: 'Never leave coins silently on the table — state your rounded total as you pay (or say "Stimmt so!" when handing cash and keeping no change).',
        ne: 'टेबलमा चुपचाप सिक्का नछोडी तिर्ने बेला नै टिपसहितको जम्मा रकम भन्नुहोस् (नगदमा फिर्ता नचाहिए "Stimmt so!" भन्नुहोस्)।',
      },
    },
    {
      textbook: 'Kann ich die Reste mitnehmen?',
      spoken: 'Könnten Sie mir den Rest kurz einpacken?',
      note: {
        en: 'Polite, natural, and totally everyday in Germany today.',
        ne: 'शिष्ट र स्वाभाविक — बाँकी खाना प्याक गराउन यही वाक्य चल्छ।',
      },
    },
    {
      textbook: 'Ich möchte noch nicht bestellen.',
      spoken: "Wir brauchen noch 'n Minütchen, danke!",
      note: {
        en: 'Friendly and light — keeps the vibe warm while you finish reading the menu.',
        ne: 'मेनु हेर्न अलि समय चाहिँदा मिठो र सहज सुनिने तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-14-v-1',
      de: 'Speisekarte',
      article: 'die',
      plural: 'die Speisekarten',
      pos: 'noun',
      en: 'menu',
      ne: 'मेनु (खानाको सूची)',
      example: {
        de: 'Könnten wir bitte kurz die Speisekarte sehen?',
        en: 'Could we please have a quick look at the menu?',
        ne: 'हामी एकछिन मेनु हेर्न सक्छौँ?',
      },
    },
    {
      id: 'sf-14-v-2',
      de: 'Rechnung',
      article: 'die',
      plural: 'die Rechnungen',
      pos: 'noun',
      en: 'bill, check',
      ne: 'बिल',
      example: {
        de: 'Entschuldigung, könnten wir bitte die Rechnung haben?',
        en: 'Excuse me, could we please have the bill?',
        ne: 'माफ गर्नुहोस्, हामी बिल पाउन सक्छौँ?',
      },
    },
    {
      id: 'sf-14-v-3',
      de: 'Trinkgeld',
      article: 'das',
      plural: 'die Trinkgelder',
      pos: 'noun',
      en: 'tip',
      ne: 'टिप',
      example: {
        de: 'In Deutschland gibt man meistens fünf bis zehn Prozent Trinkgeld.',
        en: 'In Germany people usually tip five to ten percent.',
        ne: 'जर्मनीमा प्रायः पाँचदेखि दस प्रतिशत टिप दिने चलन छ।',
      },
    },
    {
      id: 'sf-14-v-4',
      de: 'Reservierung',
      article: 'die',
      plural: 'die Reservierungen',
      pos: 'noun',
      en: 'reservation',
      ne: 'टेबल बुकिङ (रिजर्भेसन)',
      example: {
        de: 'Am Wochenende lohnt sich eine Reservierung im Restaurant.',
        en: 'On weekends a restaurant reservation is worth making.',
        ne: 'विकएन्डमा रेस्टुरेन्ट जानुअघि टेबल बुक गर्नु राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-14-v-5',
      de: 'Kellner',
      article: 'der',
      plural: 'die Kellner',
      pos: 'noun',
      en: 'waiter, server',
      ne: 'वेटर',
      example: {
        de: 'Der Kellner hat den falschen Salat sofort ausgetauscht.',
        en: 'The waiter swapped the wrong salad right away.',
        ne: 'वेटरले गल्ती आएको सलाद तुरुन्तै साटिदिए।',
      },
    },
    {
      id: 'sf-14-v-6',
      de: 'Beilage',
      article: 'die',
      plural: 'die Beilagen',
      pos: 'noun',
      en: 'side dish',
      ne: 'साइड डिस (साथको परिकार)',
      example: {
        de: 'Als Beilage hätte ich lieber Salat statt Pommes.',
        en: 'As a side dish I’d rather have salad instead of fries.',
        ne: 'साइड डिसमा मलाई फ्रेन्च फ्राइजभन्दा सलाद मन पर्छ।',
      },
    },
    {
      id: 'sf-14-v-7',
      de: 'Biergarten',
      article: 'der',
      plural: 'die Biergärten',
      pos: 'noun',
      en: 'beer garden',
      ne: 'बियर गार्डेन',
      example: {
        de: 'Im Sommer sitzen wir abends total gern im Biergarten.',
        en: 'In summer we love sitting in the Biergarten in the evenings.',
        ne: 'गर्मीयाममा साँझतिर हामी बियर गार्डेनमा बस्न खुब रुचाउँछौँ।',
      },
    },
    {
      id: 'sf-14-v-8',
      de: 'alkoholfrei',
      pos: 'adj',
      en: 'non-alcoholic',
      ne: 'अल्कोहलरहित (रक्सी नभएको)',
      example: {
        de: 'Habt ihr das Weizenbier auch alkoholfrei?',
        en: 'Do you also have the wheat beer non-alcoholic?',
        ne: 'तपाईंहरूकहाँ वाइट बियर अल्कोहलरहित पनि पाइन्छ?',
      },
    },
    {
      id: 'sf-14-v-9',
      de: 'getrennt',
      pos: 'adv',
      en: 'separately (split bill)',
      ne: 'छुट्टाछुट्टै (बिल बाँडेर)',
      example: {
        de: 'Können wir bitte getrennt zahlen?',
        en: 'Can we please pay separately?',
        ne: 'हामी छुट्टाछुट्टै तिर्न सक्छौँ?',
      },
    },
    {
      id: 'sf-14-v-10',
      de: 'zusammen',
      pos: 'adv',
      en: 'together (on one bill)',
      ne: 'सँगै (एउटै बिलमा)',
      example: {
        de: 'Heute geht es auf mich — wir zahlen zusammen!',
        en: 'Today it’s on me — we’re paying together!',
        ne: 'आज मेरो तर्फबाट — हामी सँगै एउटै बिल तिर्छौँ!',
      },
    },
    {
      id: 'sf-14-v-11',
      de: 'zahlen',
      pos: 'verb',
      en: 'to pay',
      ne: 'पैसा तिर्नु',
      example: {
        de: 'Entschuldigung, wir würden gern zahlen!',
        en: 'Excuse me, we’d like to pay!',
        ne: 'माफ गर्नुहोस्, हामी बिल तिर्न चाहन्छौँ!',
      },
    },
    {
      id: 'sf-14-v-12',
      de: 'einpacken',
      pos: 'verb',
      en: 'to wrap up, to box up',
      ne: 'प्याक गर्नु',
      example: {
        de: 'Könnten Sie mir den Rest bitte kurz einpacken?',
        en: 'Could you please quickly wrap the rest for me?',
        ne: 'बाँकी रहेको खाना अलिकति प्याक गर्दिनुहुन्छ?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You arrive at a restaurant with a 7 p.m. table booked under Shrestha. Check in smoothly.',
        ne: 'तपाईं श्रेष्ठको नाममा बेलुका ७ बजेको टेबल बुक गरेर रेस्टुरेन्ट पुग्नुभयो। जानकारी दिनुहोस्।',
      },
      cue: {
        de: 'Guten Abend! Haben Sie bei uns reserviert?',
        speaker: 'schmidt',
      },
      model: {
        de: 'Guten Abend! Ja, für 19 Uhr auf den Namen Shrestha.',
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Auf den Namen …" is the crisp standard phrase for restaurant bookings.',
        ne: 'रेस्टुरेन्ट बुकिङ बताउने चल्तीको र छिटो वाक्य "auf den Namen …" हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The waiter comes over, but you haven’t decided yet. Ask warmly for another minute.',
        ne: 'वेटर अर्डर लिन आए तर तपाईंले अझै छानिसक्नुभएको छैन। अलिकति समय माग्नुहोस्।',
      },
      cue: {
        de: 'Haben Sie schon etwas gefunden?',
        speaker: 'schmidt',
      },
      model: {
        de: "Wir brauchen noch 'n Minütchen, danke!",
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Adding the cute diminutive "Minütchen" keeps it friendly and relaxed.',
        ne: '"Minütchen" भन्दा कुरा एकदम नम्र र सहज सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Time to pay with friends! Tell the server you want separate checks and will pay by card.',
        ne: 'साथीहरूसँग बिल तिर्ने बेला भयो! छुट्टाछुट्टै र कार्डबाट तिर्ने कुरा बताउनुहोस्।',
      },
      cue: {
        de: 'Möchten Sie zusammen oder getrennt zahlen?',
        speaker: 'schmidt',
      },
      model: {
        de: 'Getrennt, bitte! Ich zahle mit Karte.',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Clear, fast, and saves the server an extra trip for the card reader.',
        ne: 'कार्डबाट तिर्ने कुरा पहिले नै भन्दा वेटरले कार्ड मेसिन सँगै ल्याउन पाउँछन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your share is 18.40 € and you want to round up to 20 € with tip. Say it before tapping.',
        ne: 'तपाईंको बिल १८.४० युरो भयो र टिपसहित २० युरो तिर्न चाहनुहुन्छ। कार्ड ट्याप गर्नुअघि भन्नुहोस्।',
      },
      cue: {
        de: 'Das macht dann 18 Euro 40 für Sie.',
        speaker: 'schmidt',
      },
      model: {
        de: 'Machen Sie 20, bitte!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Saying "Machen Sie 20, bitte!" lets the server type 20 € right into the card terminal.',
        ne: '"Machen Sie 20, bitte!" भनेपछि वेटरले सिधै कार्ड मेसिनमा २० युरो हालिदिन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You spot two open spaces on a shared Biergarten bench. Ask politely to sit down.',
        ne: 'बियर गार्डेनको लामो बेन्चमा दुई ठाउँ खाली देख्नुभयो। बस्न मिल्छ कि भनेर सोध्नुहोस्।',
      },
      cue: {
        de: 'Schau mal, da drüben an der Bank sind noch zwei Plätze!',
        speaker: 'jonas',
      },
      model: {
        de: 'Entschuldigung, ist hier noch frei?',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Short, polite, and normal everywhere in German Biergärten.',
        ne: 'छोटो र शिष्ट — बियर गार्डेनमा सिट सेयर गर्ने यही सामान्य तरिका हो।',
      },
    },
  ],

  mission: {
    en: 'Pick two pretend restaurant bills — say 14.30 € and 23.50 € — and practice saying the German rounded tip aloud without pausing: "Machen Sie 16, bitte!" and "Machen Sie 26, bitte!"',
    ne: '१४.३० युरो र २३.५० युरोको बिल सम्झनुहोस्, अनि नअड्की जर्मन शैलीमा टिप जोडेर मुखले भन्नुहोस्: "Machen Sie 16, bitte!" र "Machen Sie 26, bitte!"',
  },
};
