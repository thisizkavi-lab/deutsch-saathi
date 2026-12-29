// Part II · Chapter 15 — Supermarkt, Pfand, Einkaufen & Pakete
export default {
  id: 'sf-15',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'grocery-checkout',
  title: {
    de: 'Supermarkt, Pfand, Einkaufen & Pakete',
    en: 'Supermarkets, Pfand, Clothes, Returns & DHL',
    ne: 'सुपरमार्केट, बोतल Pfand, कपडा र पार्सल',
  },

  canDo: [
    {
      en: 'Keep up with a supersonic German supermarket Kasse, hand in a Pfandbon, and answer "Payback? Tüte? Bon?" fast.',
      ne: 'छिटो चल्ने जर्मन सुपरमार्केट काउन्टरमा Pfand रसिद दिन र "Payback? Tüte? Bon?" को फटाफट जवाफ दिन सक्छु।',
    },
    {
      en: 'Browse clothes stress-free, ask for another size, handle returns with a receipt, and ask for a trim at the Friseur.',
      ne: 'पसलमा आरामले कपडा हेर्न, अर्को साइज माग्न, बिलसहित साट्न र सैलुनमा टुप्पो मात्र काट्न भन्न सक्छु।',
    },
    {
      en: 'Drop off a QR-code online return at a DHL Paketshop and pick up a parcel delivered to a neighbor.',
      ne: 'DHL पसलमा QR कोड देखाएर पार्सल फिर्ता गर्न र छिमेकीकहाँ आएको पार्सल शिष्टसँग लिन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi hands over her bottle-deposit Pfandbon at a lightning-fast Köln supermarket checkout, tries on a winter jacket at a clothing store, and drops off an online QR return while picking up a parcel at the DHL Paketshop.',
    ne: 'लक्ष्मी कोलोनको छिटो चल्ने सुपरमार्केट काउन्टरमा बोतल Pfand रसिद दिँदै कार्डबाट तिर्छिन्, कपडा पसलमा जाडोको ज्याकेट ट्राइ गर्छिन्, अनि DHL पसलमा QR कोडबाट अनलाइन रिटर्न पठाउँदै आफ्नो पार्सल लिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'High-speed supermarket checkout & Pfand',
        ne: 'सुपरमार्केट क्यासियर र Pfand बोतल फिर्ता',
      },
      setting: {
        en: 'Afternoon at the supermarket Kasse after using the Pfandautomat — crisp "Sie" with Herr Schmidt.',
        ne: 'दिउँसो सुपरमार्केटको काउन्टरमा Pfand मेसिन चलाएपछि — हेर श्मिटसँग छिटो "Sie"।',
      },
      register: 'formal',
      scene: 'grocery-checkout',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Hallo! Sammeln Sie Payback-Punkte?',
          spoken: 'Hallo! Haben Sie Payback?',
          en: 'Hello! Do you collect Payback points?',
          ne: 'नमस्ते! तपाईंसँग Payback कार्ड छ?',
          focus: ['Payback'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Nee, danke! Aber hier ist noch mein Pfandbon vom Automaten.',
          en: 'No thanks! Here’s my bottle-deposit slip from the machine though.',
          ne: 'अहँ, धन्यवाद! तर यहाँ मेसिनबाट निस्केको मेरो Pfand रसिद छ।',
          focus: ['Pfandbon'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Super, zieh ich ab. Brauchen Sie eine Tüte?',
          spoken: 'Zieh ich ab. Tüte?',
          en: 'Great, I’ll take that off. Do you need a bag?',
          ne: 'ठिक छ, घटाइदिन्छु। झोला चाहिन्छ?',
          focus: ['Tüte'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Nein, hab meinen Beutel dabei. Ich zahle mit Karte, bitte!',
          spoken: "Nee, hab 'nen Beutel. Mit Karte, bitte!",
          en: 'No, I have my tote bag with me. By card, please!',
          ne: 'पर्दैन, आफ्नै झोला ल्याएकी छु। कार्डबाट तिर्छु है!',
          focus: ['mit Karte, bitte'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Macht 14 Euro 80. Einfach oben auflegen — brauchen Sie den Bon?',
          spoken: '14 Euro 80 — einfach auflegen. Bon?',
          en: 'That’s 14.80 €. Just tap on top — do you need the receipt?',
          ne: '१४ युरो ८० भयो। माथि ट्याप गर्नुहोस् — बिल चाहिन्छ?',
          focus: ['brauchen Sie den Bon'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Nee, passt so, danke! Schönen Tag Ihnen noch!',
          en: 'Nope, all good, thanks! Have a nice day!',
          ne: 'अहँ, पर्दैन, धन्यवाद! तपाईंको दिन रमाइलो होस्!',
          focus: ['passt so'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Trying on clothes & easy exchanges',
        ne: 'कपडा ट्राइ गर्ने र साट्ने',
      },
      setting: {
        en: 'In a clothing store in Köln — polite "Sie" with sales associate Frau Weber.',
        ne: 'कोलोनको कपडा पसलमा — पसलकी कर्मचारी फ्राउ वेबरसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'offer-carry-box',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Hallo! Kann ich Ihnen weiterhelfen, oder schauen Sie erst mal?',
          en: 'Hello! Can I help you with anything, or are you just browsing?',
          ne: 'नमस्ते! म केही मद्दत गरूँ कि अहिले हेर्दै हुनुहुन्छ?',
          focus: ['weiterhelfen'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Danke, ich schau mich erst mal nur um!',
          en: 'Thanks, I’m just looking around for now!',
          ne: 'धन्यवाद, म अहिले यत्तिकै हेर्दै मात्र छु!',
          focus: ['schau mich erst mal nur um'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Gern! Und, wie sitzt die Winterjacke? Passt Ihnen die Größe?',
          en: 'Of course! And how does the winter jacket fit? Is the size right for you?',
          ne: 'हुन्छ! अनि त्यो जाडोको ज्याकेट कस्तो बस्यो? साइज मिल्यो?',
          focus: ['Winterjacke', 'Größe'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: "Etwas eng leider! Haben Sie die vielleicht 'ne Nummer größer?",
          en: 'A bit snug sadly! Do you maybe have this a size larger?',
          ne: 'अलिकति कस्सिएजस्तो छ! यसको एक साइज ठूलो पाइन्छ कि?',
          focus: ["'ne Nummer größer"],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Klar, ich hol Ihnen Größe M! Mit Kassenbon ist ein Umtausch kein Problem.',
          en: 'Sure, I’ll grab you size M! With the receipt, an exchange is no problem.',
          ne: 'हुन्छ, म M साइज ल्याइदिन्छु! बिल राख्नुभयो भने साट्न पनि केही समस्या हुँदैन।',
          focus: ['Größe M', 'Kassenbon', 'Umtausch'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Perfekt, vielen Dank! Die probiere ich in der Umkleide sofort an.',
          en: 'Perfect, thank you so much! I’ll try it on in the fitting room right away.',
          ne: 'बबाल, धेरै धन्यवाद! म अहिले नै ट्रायल रुममा लगाएर हेर्छु।',
          focus: ['Umkleide', 'probiere', 'an'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'At the DHL Paketshop: QR return & pickup',
        ne: 'DHL पसलमा पार्सल फिर्ता र लिने काम',
      },
      setting: {
        en: 'At the corner DHL Paketshop — polite "Sie" with Herr Schmidt.',
        ne: 'टोलको DHL पार्सल पसलमा — हेर श्मिटसँग शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'bank-post-desk',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Hallo! Ich möchte eine Retoure abgeben — reicht der QR-Code?',
          en: 'Hello! I’d like to drop off a return — is the QR code enough?',
          ne: 'नमस्ते! म एउटा रिटर्न पार्सल पठाउन चाहन्छु — QR कोडले नै पुग्छ?',
          focus: ['Retoure', 'QR-Code'],
        },
        {
          id: 'd3-2',
          speaker: 'schmidt',
          de: 'Ja klar, einfach kurz scannen! Ich drucke das Etikett direkt aus.',
          en: 'Sure thing, just scan it quick! I’ll print the label right out.',
          ne: 'हुन्छ, एकछिन स्क्यान गर्दिनुहोस्! म लेबल यतै प्रिन्ट गरिदिन्छु।',
          focus: ['scannen'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: "Super, danke! Und ich hab noch 'nen Zettel im Briefkasten gefunden.",
          en: 'Great, thanks! And I also found a slip in my mailbox.',
          ne: 'गजब, धन्यवाद! अनि मेरो मेलबक्समा एउटा पार्सलको चिट पनि रहेछ।',
          focus: ['Zettel im Briefkasten'],
        },
        {
          id: 'd3-4',
          speaker: 'schmidt',
          de: 'Haben Sie Ihren Ausweis dabei? Auf welchen Namen ist das Paket?',
          en: 'Do you have your ID with you? What name is the parcel under?',
          ne: 'तपाईंसँग परिचयपत्र (ID) छ? पार्सल कुन नाममा आएको हो?',
          focus: ['Ausweis', 'Paket'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Hier, mein Ausweis — auf Lakshmi Shrestha.',
          en: 'Here’s my ID — under Lakshmi Shrestha.',
          ne: 'ल मेरो ID लिनुहोस् — लक्ष्मी श्रेष्ठको नाममा हो।',
          focus: ['Shrestha'],
        },
        {
          id: 'd3-6',
          speaker: 'schmidt',
          de: 'Hab ich direkt hier! Einmal kurz unterschreiben, bitte — danke!',
          en: 'Got it right here! Just sign quickly please — thanks!',
          ne: 'यहीँ छ! यहाँ एकचोटि हस्ताक्षर गर्दिनुहोस् न — धन्यवाद!',
          focus: ['unterschreiben'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-15-p-1',
      de: 'Ich hätte gern 200 Gramm Gouda, bitte.',
      spoken: '200 Gramm Gouda, bitte!',
      register: 'formal',
      en: 'I’d like 200 grams of Gouda, please.',
      ne: 'मलाई २०० ग्राम गौडा चिज दिनुहोस् न।',
      note: {
        en: 'At the cheese or deli counter (Frischetheke), staff almost always ask "Darf’s ein bisschen mehr sein?" — just smile and say "Ja, passt!".',
        ne: 'चिज वा ताजा काउन्टर (Frischetheke) मा तौल अलि बढी हुँदा पसलेले सधैं "Darf’s ein bisschen mehr sein?" सोध्छन् — मुस्कुराएर "Ja, passt!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-15-p-2',
      de: 'Hier ist noch mein Pfandbon — und dann mit Karte, bitte!',
      register: 'formal',
      en: 'Here’s my bottle-deposit slip — and then by card, please!',
      ne: 'यहाँ मेरो Pfand रसिद छ — अनि बाँकी कार्डबाट तिर्छु है!',
      note: {
        en: 'Hand over the Pfandbon before paying so the cashier scans it off your total.',
        ne: 'पैसा तिर्नुअघि नै Pfand रसिद दिएपछि जम्मा बिलबाट रकम घट्छ।',
      },
    },
    {
      id: 'sf-15-p-3',
      de: 'Sammeln Sie Payback-Punkte?',
      spoken: 'Haben Sie Payback?',
      register: 'formal',
      en: 'Do you collect Payback points?',
      ne: 'तपाईं Payback पोइन्ट जम्मा गर्नुहुन्छ?',
      note: {
        en: 'Cashiers ask about loyalty cards (Payback, supermarket apps) at lightning speed — just reply "Nee, danke!" if you don’t have one.',
        ne: 'सुपरमार्केटमा लोयल्टी कार्ड वा एप छ कि भनेर एकदम छिटो सोध्छन् — नभए सिधै "Nee, danke!" भन्नुहोस्।',
      },
    },
    {
      id: 'sf-15-p-4',
      de: 'Nein, den Kassenbon brauche ich nicht, danke!',
      spoken: 'Nee, Bon brauch ich nicht, passt so!',
      register: 'formal',
      en: 'No, I don’t need the receipt, thanks!',
      ne: 'पर्दैन, मलाई बिल चाहिँदैन, धन्यवाद!',
      note: {
        en: 'Cashiers often compress "Brauchen Sie den Kassenbon?" down to a single word: "Bon?" or "Zettel?" — fire this right back.',
        ne: 'धेरैजसो क्यासियरले छोटोमा "Bon?" वा "Zettel?" मात्र सोध्छन् — तुरुन्तै यही जवाफ दिनुहोस्।',
      },
    },
    {
      id: 'sf-15-p-5',
      de: 'Entschuldigung, wo finde ich denn Haferflocken?',
      spoken: 'Tschuldigung, wo find ich denn Haferflocken?',
      register: 'formal',
      en: 'Excuse me, where can I find rolled oats?',
      ne: 'माफ गर्नुहोस्, ओट्स कतातिर पाइन्छ होला?',
      note: {
        en: 'Adding "denn" softens quick store questions and sounds effortlessly natural.',
        ne: 'पसलमा सामान खोज्दा "denn" थप्नाले प्रश्न अझ मिठो र स्वाभाविक सुनिन्छ।',
      },
    },
    {
      id: 'sf-15-p-6',
      de: 'Entschuldigung, die SB-Kasse piept gerade — könnten Sie kurz helfen?',
      register: 'formal',
      en: 'Excuse me, the self-checkout is beeping — could you help for a sec?',
      ne: 'माफ गर्नुहोस्, सेल्फ-चेकआउट मेसिन बजिरहेको छ — एकछिन सघाइदिनुहुन्छ?',
      note: {
        en: 'SB-Kasse (Selbstbedienungskasse) = self-checkout, now common at REWE, Edeka, and dm.',
        ne: 'REWE, Edeka र dm जस्ता पसलमा आजकल सेल्फ-चेकआउट (SB-Kasse) धेरै छन्।',
      },
    },
    {
      id: 'sf-15-p-7',
      de: 'Danke, ich schau mich erst mal nur um.',
      register: 'formal',
      en: 'Thanks, I’m just looking around for now.',
      ne: 'धन्यवाद, म अहिले यत्तिकै हेर्दै मात्र छु।',
      note: {
        en: 'Your polite shield whenever retail staff ask "Kann ich Ihnen helfen?".',
        ne: 'पसलमा कर्मचारीले सहयोग चाहिन्छ कि भनेर सोध्दा आरामले हेर्न पाउने मिठो जवाफ।',
      },
    },
    {
      id: 'sf-15-p-8',
      de: "Haben Sie die Jacke vielleicht 'ne Nummer größer?",
      register: 'formal',
      en: 'Do you maybe have this jacket a size bigger?',
      ne: 'यो ज्याकेटको एक साइज ठूलो पाइन्छ कि?',
      note: {
        en: 'Swap in "’ne Nummer kleiner" for a size down!',
        ne: 'एक साइज सानो चाहिने भए "’ne Nummer kleiner" भन्नुहोस्!',
      },
    },
    {
      id: 'sf-15-p-9',
      de: 'Kann ich das mit Kassenbon umtauschen oder zurückgeben?',
      register: 'formal',
      en: 'Can I exchange or return this with the receipt?',
      ne: 'बिल राखेँ भने पछि यो साट्न वा फिर्ता गर्न मिल्छ?',
      note: {
        en: 'Keep the Kassenbon — German retail stores rarely process returns without it.',
        ne: 'कपडा वा सामान किन्दा बिल सधैं सुरक्षित राख्नुहोस् — बिलबिना साट्न गाह्रो हुन्छ।',
      },
    },
    {
      id: 'sf-15-p-10',
      de: 'Bitte nur die Spitzen schneiden, nicht zu kurz!',
      register: 'formal',
      en: 'Just a trim on the ends please, not too short!',
      ne: 'टुप्पो मात्र काटिदिनुहोस् है, धेरै छोटो नबनाउनू!',
      note: {
        en: 'The single most protective sentence you can say at a German Friseur.',
        ne: 'जर्मन सैलुनमा कपाल धेरै छोटो हुनबाट जोगाउने सबैभन्दा काम लाग्ने वाक्य!',
      },
    },
    {
      id: 'sf-15-p-11',
      de: 'Ich möchte eine Retoure mit QR-Code abgeben.',
      register: 'formal',
      en: 'I’d like to drop off an online return with a QR code.',
      ne: 'म QR कोड देखाएर एउटा अनलाइन रिटर्न पार्सल पठाउन चाहन्छु।',
      note: {
        en: 'No home printer needed — DHL Paketshops print the shipping label from your phone.',
        ne: 'घरमा प्रिन्टर नभए पनि मोबाइलको QR कोडबाटै DHL पसलमा लेबल प्रिन्ट हुन्छ।',
      },
    },
    {
      id: 'sf-15-p-12',
      de: "Hallo, ich hab 'nen Zettel im Briefkasten — wurde hier ein Paket für Shrestha abgegeben?",
      register: 'formal',
      en: 'Hello, I got a slip in my mailbox — was a parcel for Shrestha left here?',
      ne: 'नमस्ते, मेरो मेलबक्समा चिट आएको छ — श्रेष्ठको नामको पार्सल यता छोडिएको छ कि?',
      note: {
        en: 'Everyday phrase for ringing a neighbor’s doorbell after DHL leaves your parcel with them.',
        ne: 'DHL ले छिमेकीकहाँ पार्सल छोडिदिएको बेला ढोकाको घन्टी बजाएर सोध्ने सामान्य वाक्य।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Surviving the turbo German Kasse & Warentrenner',
        ne: 'छिटो चल्ने जर्मन काउन्टर र Warentrenner को नियम',
      },
      body: {
        en: 'German supermarket cashiers scan at Olympic speed — don’t try to pack every item neatly right at the belt! First place the divider bar (Warentrenner) behind your groceries so the next person’s items don’t mix in. As things get scanned, sweep them straight into your cart or open bag, pay fast ("Mit Karte, bitte!"), and organize your bag calmly at the packing shelf behind the register.',
        ne: 'जर्मन सुपरमार्केटमा क्यासियरले बिजुलीको गतिमा सामान स्क्यान गर्छन् — त्यसैले बेल्टमै बिस्तारै मिलाउन नथाल्नुहोस्! पहिले आफ्नो सामानपछाडि छुट्याउने डन्डी (Warentrenner) राख्नुहोस्, स्क्यान हुँदै सामान झट्ट ट्रली वा झोलामा हालेर "Mit Karte, bitte!" भनी तिर्नुहोस्, अनि पछाडिको टेबलमा आरामले मिलाउनुहोस्।',
      },
      examples: [
        {
          de: 'Payback? — Nee, danke. Mit Karte, bitte!',
          en: 'Payback? — No thanks. By card, please!',
          ne: 'Payback छ? — अहँ, धन्यवाद। कार्डबाट है!',
        },
        {
          de: 'Brauchen Sie den Bon? — Nee, passt so!',
          en: 'Need the receipt? — Nope, all good!',
          ne: 'बिल चाहिन्छ? — अहँ, पर्दैन!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'How German Pfand (bottle deposit) works',
        ne: 'बोतलको धरौटी (Pfand) प्रणाली कसरी चल्छ?',
      },
      body: {
        en: 'Most plastic bottles, cans (usually 0,25 € Einwegpfand), and glass beer/water bottles (0,08–0,15 € Mehrweg) include a refundable deposit. Don’t crush the bottles — the Pfandautomat needs to read the barcode! Feed them in, press the green button for your printed Pfandbon, and hand it to the cashier so the amount comes right off your grocery bill.',
        ne: 'धेरैजसो प्लास्टिक बोतल, क्यान (प्रायः ०.२५ युरो) र सिसाका बोतलमा फिर्ता आउने धरौटी (Pfand) जोडिएको हुन्छ। बोतल नकुच्याई Pfandautomat मेसिनमा हाल्नुहोस् — बारकोड स्क्यान भएपछि हरियो बटन थिचेर Pfandbon लिनुहोस् र काउन्टरमा दिँदा बिलबाट त्यो पैसा घट्छ।',
      },
      examples: [
        {
          de: 'Hier ist noch mein Pfandbon!',
          en: 'Here’s my bottle-deposit slip too!',
          ne: 'यहाँ मेरो Pfand रसिद पनि छ!',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'DHL neighbor parcels & Packstation — no phone calls!',
        ne: 'DHL ले फोन गर्दैन — छिमेकी वा Packstation मा पार्सल छोड्छ',
      },
      body: {
        en: 'In Kathmandu, delivery riders call your phone when they arrive outside. In Germany, DHL drivers almost never call — if you aren’t home, they leave your parcel with a neighbor, at a corner Paketshop, or in an automated Packstation and drop a slip (Zettel) in your mailbox. Ringing your neighbor’s bell to pick it up is completely normal and even a friendly way to say hi!',
        ne: 'काठमाडौंमा डेलिभरी दाइले घरअगाडि पुगेर फोन गर्छन्। जर्मनीमा DHL ले फोन गर्दैन — घरमा कोही नभए छिमेकीकहाँ, नजिकको Paketshop मा वा अटोमेटिक Packstation मा पार्सल छोडेर मेलबक्समा चिट हालिदिन्छ। छिमेकीको घन्टी बजाएर पार्सल लिन जानु यहाँ एकदमै सामान्य चलन हो।',
      },
      examples: [
        {
          de: 'Wurde hier vielleicht ein Paket für Shrestha abgegeben?',
          en: 'Was a parcel for Shrestha maybe left here?',
          ne: 'श्रेष्ठको नाममा कुनै पार्सल यता छोडिएको छ कि?',
        },
        {
          de: 'Ich hol mein Paket kurz an der Packstation ab.',
          en: 'I’m quickly picking up my parcel at the Packstation.',
          ne: 'म एकछिन Packstation बाट आफ्नो पार्सल लिएर आउँछु।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Clothes shopping, returns & the Friseur in three lines',
        ne: 'कपडा किन्दा, साट्दा र सैलुनमा काम लाग्ने तीन वाक्य',
      },
      body: {
        en: 'Keep these three handy whenever you shop or get a haircut: "Ich schau mich erst mal nur um" buys peace to browse; "Mit Kassenbon umtauschen?" confirms return rules before paying; and "Bitte nur die Spitzen schneiden!" makes sure your Friseur trims only the tips.',
        ne: 'कपडा पसल वा सैलुनमा यी तीन वाक्य सधैं काम लाग्छन्: आरामले हेर्न "Ich schau mich erst mal nur um", पछि साट्न मिल्छ कि सोध्न "Mit Kassenbon umtauschen?", र कपालको टुप्पो मात्र काट्न "Bitte nur die Spitzen schneiden!"।',
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Ich möchte mit meiner Bankkarte bezahlen.',
      spoken: 'Mit Karte, bitte!',
      note: {
        en: 'Three crisp words are all you need at every German Kasse.',
        ne: 'जर्मनीको हरेक काउन्टरमा यति तीन शब्द नै पुग्छन्।',
      },
    },
    {
      textbook: 'Nein, ich benötige keine Quittung.',
      spoken: 'Nee, brauch ich nicht, danke!',
      note: {
        en: 'Cashiers ask "Bon?" or "Zettel?" at lightning speed — reply with this or simply "Nee, passt!".',
        ne: 'क्यासियरले छिटो "Bon?" वा "Zettel?" सोध्दा यही छोटो जवाफ वा सिधै "Nee, passt!" चल्छ।',
      },
    },
    {
      textbook: 'Ich suche nach einem Artikel in einem anderen Gang.',
      spoken: 'Tschuldigung, wo find ich denn Haferflocken?',
      note: {
        en: 'Adding "denn" softens quick store questions effortlessly.',
        ne: '"denn" थप्दा छिटो सोधेको प्रश्न पनि एकदम नम्र सुनिन्छ।',
      },
    },
    {
      textbook: 'Ich möchte im Moment noch nichts kaufen, ich sehe mich nur um.',
      spoken: 'Danke, ich schau mich erst mal nur um.',
      note: {
        en: 'Polite, natural, and instantly lets shop staff give you space.',
        ne: 'शिष्ट र स्वाभाविक — यति भनेपछि पसलका कर्मचारीले आरामले हेर्न दिन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-15-v-1',
      de: 'Kasse',
      article: 'die',
      plural: 'die Kassen',
      pos: 'noun',
      en: 'checkout, cash register',
      ne: 'काउन्टर (पैसा तिर्ने ठाउँ)',
      example: {
        de: 'An Kasse drei ist die Schlange viel kürzer.',
        en: 'At checkout three the line is much shorter.',
        ne: 'तीन नम्बर काउन्टरमा लाइन धेरै छोटो छ।',
      },
    },
    {
      id: 'sf-15-v-2',
      de: 'Kassenbon',
      article: 'der',
      plural: 'die Kassenbons',
      pos: 'noun',
      en: 'receipt',
      ne: 'बिल, रसिद',
      example: {
        de: 'Für einen Umtausch solltest du den Kassenbon aufheben.',
        en: 'For an exchange you should keep the receipt.',
        ne: 'सामान साट्नुपरे बिल सुरक्षित राख्नुपर्छ।',
      },
    },
    {
      id: 'sf-15-v-3',
      de: 'Pfand',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'bottle deposit',
      ne: 'बोतलको धरौटी (Pfand)',
      example: {
        de: 'Auf dieser Plastikflasche sind 25 Cent Pfand.',
        en: 'There’s a 25-cent deposit on this plastic bottle.',
        ne: 'यो प्लास्टिकको बोतलमा २५ सेन्ट धरौटी (Pfand) छ।',
      },
    },
    {
      id: 'sf-15-v-4',
      de: 'Pfandautomat',
      article: 'der',
      plural: 'die Pfandautomaten',
      pos: 'noun',
      en: 'bottle-return machine',
      ne: 'बोतल फिर्ता गर्ने मेसिन',
      example: {
        de: 'Der Pfandautomat steht direkt links am Eingang.',
        en: 'The bottle-return machine is right on the left by the entrance.',
        ne: 'बोतल फिर्ता गर्ने मेसिन पसल पस्नेबित्तिकै बायाँपट्टि नै छ।',
      },
    },
    {
      id: 'sf-15-v-5',
      de: 'Warentrenner',
      article: 'der',
      plural: 'die Warentrenner',
      pos: 'noun',
      en: 'checkout belt divider',
      ne: 'काउन्टरमा सामान छुट्याउने डन्डी',
      example: {
        de: 'Leg am Band am besten direkt einen Warentrenner hinter deinen Einkauf.',
        en: 'Best to place a divider bar right behind your groceries on the belt.',
        ne: 'बेल्टमा आफ्नो सामानपछाडि तुरुन्तै Warentrenner राख्नु राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-15-v-6',
      de: 'Umkleide',
      article: 'die',
      plural: 'die Umkleiden',
      pos: 'noun',
      en: 'fitting room, changing room',
      ne: 'कपडा फेर्ने कोठा (ट्रायल रुम)',
      example: {
        de: 'Entschuldigung, wo sind hier denn die Umkleiden?',
        en: 'Excuse me, where are the fitting rooms here?',
        ne: 'माफ गर्नुहोस्, यहाँ ट्रायल रुम कता छ?',
      },
    },
    {
      id: 'sf-15-v-7',
      de: 'Größe',
      article: 'die',
      plural: 'die Größen',
      pos: 'noun',
      en: 'size',
      ne: 'साइज (नाप)',
      example: {
        de: 'Haben Sie diesen Pullover noch in Größe M?',
        en: 'Do you still have this sweater in size M?',
        ne: 'यो स्वेटरको M साइज अझै बाँकी छ?',
      },
    },
    {
      id: 'sf-15-v-8',
      de: 'Umtausch',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'exchange, return',
      ne: 'साट्ने काम (एक्सचेन्ज)',
      example: {
        de: 'Der Umtausch ist innerhalb von 14 Tagen möglich.',
        en: 'Exchanges are possible within 14 days.',
        ne: '१४ दिनभित्र सामान साट्न मिल्छ।',
      },
    },
    {
      id: 'sf-15-v-9',
      de: 'Paket',
      article: 'das',
      plural: 'die Pakete',
      pos: 'noun',
      en: 'parcel, package',
      ne: 'पार्सल',
      example: {
        de: 'Unser Nachbar hat heute ein Paket für mich angenommen.',
        en: 'Our neighbor accepted a parcel for me today.',
        ne: 'हाम्रो छिमेकीले आज मेरो पार्सल बुझिदिनुभयो।',
      },
    },
    {
      id: 'sf-15-v-10',
      de: 'Packstation',
      article: 'die',
      plural: 'die Packstationen',
      pos: 'noun',
      en: 'automated parcel locker',
      ne: 'अटोमेटिक पार्सल बक्स (Packstation)',
      example: {
        de: 'An der Packstation kannst du Pakete rund um die Uhr abholen.',
        en: 'At the Packstation you can pick up parcels around the clock.',
        ne: 'Packstation बाट चौबीसै घण्टा जतिबेला पनि पार्सल निकाल्न मिल्छ।',
      },
    },
    {
      id: 'sf-15-v-11',
      de: 'Friseur',
      article: 'der',
      plural: 'die Friseure',
      pos: 'noun',
      en: 'hairdresser, barber, salon',
      ne: 'सैलुन / कपाल काट्ने ठाउँ',
      example: {
        de: 'Ich habe morgen Nachmittag einen Termin beim Friseur.',
        en: 'I have a hairdresser appointment tomorrow afternoon.',
        ne: 'मेरो भोलि दिउँसो कपाल काट्ने अपोइन्टमेन्ट छ।',
      },
    },
    {
      id: 'sf-15-v-12',
      de: 'anprobieren',
      pos: 'verb',
      en: 'to try on',
      ne: 'लगाएर हेर्नु (ट्राइ गर्नु)',
      example: {
        de: 'Darf ich die Schuhe kurz anprobieren?',
        en: 'May I quickly try on these shoes?',
        ne: 'म यी जुत्ता एकछिन लगाएर हेर्न सक्छु?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You’re at the supermarket checkout. Pay by card and turn down the receipt quickly.',
        ne: 'सुपरमार्केट काउन्टरमा कार्डबाट तिर्ने र बिल पर्दैन भनेर छिटो जवाफ दिनुहोस्।',
      },
      cue: {
        de: 'Macht 19 Euro 20. Bar oder mit Karte? Brauchen Sie den Bon?',
        speaker: 'schmidt',
      },
      model: {
        de: 'Mit Karte, bitte — und den Bon brauch ich nicht, passt so!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Handling both questions in one crisp reply matches the fast German Kasse tempo.',
        ne: 'दुवै प्रश्नको जवाफ एकैचोटि छिटो दिँदा काउन्टरको गतिसँग ठ्याक्कै मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'At the cheese counter (Frischetheke), the clerk cuts slightly over 200 g and asks if it’s okay.',
        ne: 'चिज काउन्टरमा पसलेले २०० ग्रामभन्दा अलिकति बढी काटे र हुन्छ कि भनेर सोधे। सहज जवाफ दिनुहोस्।',
      },
      cue: {
        de: "Es sind 220 Gramm geworden — darf's ein bisschen mehr sein?",
        speaker: 'schmidt',
      },
      model: {
        de: 'Ja klar, passt so, danke!',
        speaker: 'lakshmi',
      },
      explain: {
        en: '"Ja klar, passt so!" is the classic cheerful reply at every German Frischetheke.',
        ne: 'हरेक जर्मन ताजा काउन्टरमा यही छोटो र मिठो जवाफ चल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The winter jacket you tried on feels a bit tight. Ask Frau Weber for one size up.',
        ne: 'ट्राइ गरेको जाडोको ज्याकेट अलिकति कस्सियो। फ्राउ वेबरसँग एक साइज ठूलो माग्नुहोस्।',
      },
      cue: {
        de: 'Und, wie passt Ihnen die Jacke?',
        speaker: 'weber',
      },
      model: {
        de: "Etwas eng — haben Sie die vielleicht 'ne Nummer größer?",
        speaker: 'lakshmi',
      },
      explain: {
        en: '"’ne Nummer größer" is far more idiomatic than translating "one size larger" word for word.',
        ne: 'एक साइज ठूलो माग्न "’ne Nummer größer" सबैभन्दा प्राकृतिक जर्मन हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You’re sitting in the Friseur chair and only want a light trim on the ends.',
        ne: 'सैलुनमा बस्नुभएको छ र कपालको टुप्पो मात्र अलि काट्न चाहनुहुन्छ। स्पष्ट भन्नुहोस्।',
      },
      cue: {
        de: 'Hallo! Was machen wir heute Schönes mit Ihren Haaren?',
        speaker: 'weber',
      },
      model: {
        de: 'Bitte nur die Spitzen schneiden, nicht zu kurz!',
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Clear, polite, and saves you from any haircut surprises.',
        ne: 'स्पष्ट र नम्र — यति भनेपछि कपाल धेरै छोटो हुने डर हुँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You found a DHL slip saying your parcel was left with Herr Schmidt downstairs. Ring his bell.',
        ne: 'मेलबक्सको चिटअनुसार तपाईंको पार्सल तल बस्ने हेर श्मिटकहाँ छोडिएको छ। ढोकामा सोध्नुहोस्।',
      },
      cue: {
        de: 'Ja, hallo? Kann ich Ihnen helfen?',
        speaker: 'schmidt',
      },
      model: {
        de: "Hallo, ich hab 'nen Zettel im Briefkasten — wurde hier ein Paket für Shrestha abgegeben?",
        speaker: 'lakshmi',
      },
      explain: {
        en: 'Exact real-life phrasing for picking up a DHL neighbor parcel anywhere in Germany.',
        ne: 'जर्मनीमा छिमेकीकहाँ आएको DHL पार्सल लिन जाँदा ठ्याक्कै यही वाक्य बोलिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Practice the three-beat supermarket checkout sprint out loud before your next grocery run: "Hier ist noch mein Pfandbon" → "Mit Karte, bitte!" → "Nee, Bon brauch ich nicht, passt!"',
    ne: 'अर्को पटक सुपरमार्केट जानुअघि काउन्टरको तीन छोटो वाक्य मुखले अभ्यास गर्नुहोस्: "Hier ist noch mein Pfandbon" → "Mit Karte, bitte!" → "Nee, Bon brauch ich nicht, passt!"',
  },
};
