// Part II · Chapter 20 — In der Apotheke: Beratung & E-Rezept
export default {
  id: 'sf-20',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'otc-aisle-consult',
  title: {
    de: 'In der Apotheke: Beratung & E-Rezept',
    en: 'At the Pharmacy: OTC Advice & E-Prescriptions',
    ne: 'औषधि पसल (Apotheke) र E-Rezept',
  },

  canDo: [
    {
      en: 'Describe everyday cold symptoms at a German Apotheke and ask for non-drowsy relief.',
      ne: 'जर्मनीको औषधि पसलमा रुघाखोकीको लक्षण बताएर लठ्ठ नपार्ने औषधि माग्न सक्छु।',
    },
    {
      en: 'Pick up an E-Rezept with your Gesundheitskarte and ask for a lower-cost generic.',
      ne: 'स्वास्थ्य कार्डबाट E-Rezept औषधि लिन र उही तत्त्व भएको सस्तो विकल्प सोध्न सक्छु।',
    },
    {
      en: 'Check dosage timing, side effects, and same-day pharmacy delivery cleanly.',
      ne: 'औषधि खाने समय, साइड इफेक्ट र मगाएर आजै लिन मिल्ने समयबारे स्पष्ट बुझ्न सक्छु।',
    },
  ],

  situation: {
    en: 'Because German supermarkets do not sell real medicine, Lakshmi heads to the corner Apotheke for non-drowsy sore-throat relief and picks up an E-Rezept using her health card. A few crisp pharmacy questions save money, avoid drowsiness in class, and keep dosing safe.',
    ne: 'जर्मनीका सुपरमार्केटमा वास्तविक औषधि नपाइने भएकाले लक्ष्मी चोकको Apotheke मा लठ्ठ नपार्ने घाँटी दुख्ने औषधि सोध्न र स्वास्थ्य कार्डबाट E-Rezept लिन जान्छिन्। औषधि पसलका यी केही स्पष्ट प्रश्नले पैसा जोगाउँछन् र औषधि सुरक्षित तरिकाले खान मद्दत गर्छन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Asking for non-drowsy OTC advice',
        ne: 'लठ्ठ नपार्ने रुघाखोकीको औषधि सोध्ने',
      },
      setting: {
        en: 'At the neighborhood Apotheke with pharmacist Dr. Klein — clear, warm "Sie".',
        ne: 'टोलको Apotheke मा फार्मासिस्ट डा. क्लाइनसँग — स्पष्ट र शान्त "Sie"।',
      },
      register: 'formal',
      scene: 'otc-aisle-consult',
      lines: [
        {
          id: 'd1-1',
          speaker: 'klein',
          de: 'Guten Tag! Wie kann ich Ihnen heute helfen?',
          en: 'Hello! How can I help you today?',
          ne: 'नमस्ते! आज म तपाईंलाई के सहयोग गरौँ?',
          focus: ['Wie kann ich Ihnen'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Hallo! Haben Sie etwas gegen Halsschmerzen und Schnupfen, was nicht müde macht?',
          spoken: 'Hallo! Haben Sie was gegen Halsschmerzen und Schnupfen, was nicht müde macht?',
          en: 'Hello! Do you have something for a sore throat and runny nose that won\'t make me sleepy?',
          ne: 'नमस्ते! घाँटी दुखाइ र रुघाको लागि लठ्ठ नपार्ने कुनै औषधि छ?',
          focus: ['Halsschmerzen', 'nicht müde macht'],
        },
        {
          id: 'd1-3',
          speaker: 'klein',
          de: 'Gern! Diese Lutschtabletten sind rezeptfrei und machen tagsüber überhaupt nicht müde.',
          en: 'Sure! These lozenges are over-the-counter and do not make you drowsy during the day.',
          ne: 'हजुर! यी चुस्ने चक्की प्रेस्क्रिप्सनबिनै पाइन्छन् र दिउँसो पटक्कै निद्रा लगाउँदैनन्।',
          focus: ['rezeptfrei'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Super! Wie oft am Tag soll ich die Tabletten einnehmen?',
          en: 'Great! How many times a day should I take the tablets?',
          ne: 'बढिया! यी चक्की दिनमा कति पटक खानुपर्छ?',
          focus: ['Tabletten', 'einnehmen'],
        },
        {
          id: 'd1-5',
          speaker: 'klein',
          de: 'Alle drei Stunden eine, am besten langsam lutschen und viel trinken.',
          en: 'One every three hours, best to dissolve slowly and drink plenty of fluids.',
          ne: 'हरेक तीन घण्टामा एउटा, बिस्तारै चुस्नुहोला र पानी धेरै पिउनुहोला।',
          focus: ['Alle drei Stunden'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Alles klar, die nehme ich! Danke für die gute Beratung.',
          en: 'Got it, I will take those! Thanks for the helpful advice.',
          ne: 'बुझेँ, म यही लिन्छु! राम्रो सल्लाहको लागि धन्यवाद।',
          focus: ['Beratung'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Picking up an E-Rezept & asking for generics',
        ne: 'स्वास्थ्य कार्डबाट E-Rezept औषधि लिने',
      },
      setting: {
        en: 'At the prescription counter tapping her health card with Dr. Klein — "Sie".',
        ne: 'औषधि काउन्टरमा स्वास्थ्य कार्ड दिँदै डा. क्लाइनसँग — "Sie"।',
      },
      register: 'formal',
      scene: 'rx-pickup-window',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Guten Tag! Ich hab ein E-Rezept — hier ist meine Gesundheitskarte.',
          en: 'Hello! I have an e-prescription — here is my health insurance card.',
          ne: 'नमस्ते! मेरो E-Rezept छ — मेरो स्वास्थ्य कार्ड यहाँ छ।',
          focus: ['E-Rezept', 'Gesundheitskarte'],
        },
        {
          id: 'd2-2',
          speaker: 'klein',
          de: 'Einen Moment, ich stecke die Karte ein. Ja, das Rezept ist drauf!',
          en: 'One moment, I am inserting the card. Yes, the prescription is on there!',
          ne: 'एकैछिन, म कार्ड मेसिनमा हाल्छु। हजुर, प्रेस्क्रिप्सन यसैमा रहेछ!',
          focus: ['Rezept ist drauf'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Super! Gibt es das mit dem gleichen Wirkstoff auch etwas günstiger?',
          spoken: 'Gibt\'s da auch was Günstigeres mit dem gleichen Wirkstoff?',
          en: 'Great! Is this available a bit cheaper with the same active ingredient?',
          ne: 'बढिया! उही मुख्य तत्त्व (Wirkstoff) भएको अलि सस्तो विकल्प पनि छ?',
          focus: ['Wirkstoff', 'günstiger'],
        },
        {
          id: 'd2-4',
          speaker: 'klein',
          de: 'Ja, Ihre Kasse übernimmt das Generikum. Da bleiben nur fünf Euro Zuzahlung.',
          en: 'Yes, your insurance contracts the generic — that leaves just a five-euro co-pay.',
          ne: 'हजुर, तपाईंको बिमाले सस्तो जेनेरिक बेहोर्छ — तपाईंले पाँच युरो मात्र तिर्नुपर्छ।',
          focus: ['Zuzahlung'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Perfekt! Muss ich das vor oder nach dem Essen einnehmen?',
          en: 'Perfect! Do I need to take this before or after meals?',
          ne: 'एकदम ठिक! यो खाना खानुअघि कि पछि खानुपर्छ?',
          focus: ['vor oder nach dem Essen'],
        },
        {
          id: 'd2-6',
          speaker: 'klein',
          de: 'Unbedingt nach dem Essen mit Wasser, dann gibt\'s kaum Nebenwirkungen.',
          en: 'Definitely after eating with water, then there are hardly any side effects.',
          ne: 'पक्का खाना खाएपछि पानीसँग खानुहोला, त्यसो गर्दा साइड इफेक्ट लगभग हुँदैन।',
          focus: ['Nebenwirkungen'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Same-day ordering & OTC vs. prescription rules',
        ne: 'औषधि मगाउने र प्रेस्क्रिप्सन नियम सोध्ने',
      },
      setting: {
        en: 'Asking Dr. Klein if eye drops are in stock and what needs a prescription — "Sie".',
        ne: 'आँखाको थोपा पसलमै छ कि मगाउनुपर्छ भनेर डा. क्लाइनसँग सोध्दै — "Sie"।',
      },
      register: 'formal',
      scene: 'pharmacy-wellness',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, haben Sie diese Augentropfen da oder müssen Sie sie bestellen?',
          spoken: 'Haben Sie die direkt da oder kommen die erst heute Nachmittag?',
          en: 'Excuse me, do you have these eye drops in stock or do you have to order them?',
          ne: 'माफ गर्नुहोला, यो आँखाको थोपा अहिल्यै छ कि मगाउनुपर्छ?',
          focus: ['bestellen'],
        },
        {
          id: 'd3-2',
          speaker: 'klein',
          de: 'Ich schau kurz nach — leider gerade nicht da, kommen aber heute Nachmittag.',
          en: 'Let me check — out of stock right now, but they arrive this afternoon.',
          ne: 'म एकछिन हेर्छु — अहिले पसलमा रहेनछ, तर आज दिउँसै आइपुग्छ।',
          focus: ['heute Nachmittag'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Schon heute Nachmittag? Ab wann kann ich die denn abholen?',
          en: 'Already this afternoon? From what time can I pick them up then?',
          ne: 'आज दिउँसै आइपुग्छ? त्यसो भए कति बजेदेखि लिन आउँदा हुन्छ?',
          focus: ['abholen'],
        },
        {
          id: 'd3-4',
          speaker: 'klein',
          de: 'Ab sechzehn Uhr liegen sie bereit. Brauchen Sie sonst noch etwas?',
          en: 'They will be ready from 4 p.m. Do you need anything else?',
          ne: 'दिउँसो ४ बजेदेखि तयार हुन्छ। अरू केही चाहिन्छ?',
          focus: ['liegen sie bereit'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Ja, bekomme ich starkes Ibuprofen rezeptfrei oder nur mit Rezept?',
          spoken: 'Ja, krieg ich starkes Ibuprofen rezeptfrei oder nur mit Rezept?',
          en: 'Yes, can I get strong ibuprofen without a prescription or only with one?',
          ne: 'हजुर, कडा पावरको इबुप्रोफेन प्रेस्क्रिप्सनबिनै पाइन्छ कि पुर्जी चाहिन्छ?',
          focus: ['rezeptfrei', 'mit Rezept'],
        },
        {
          id: 'd3-6',
          speaker: 'klein',
          de: 'Die hohe Dosis ist verschreibungspflichtig, aber die leichtere Variante gibt\'s rezeptfrei.',
          en: 'The high dose requires a prescription, but the lighter version is over-the-counter.',
          ne: 'बढी पावरको लागि डाक्टरको पुर्जी अनिवार्य चाहिन्छ, तर हल्का खालको पुर्जीबिनै मिल्छ।',
          focus: ['verschreibungspflichtig'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-20-p-1',
      de: 'Guten Tag, haben Sie etwas gegen Halsschmerzen, was nicht müde macht?',
      spoken: 'Haben Sie was gegen Halsschmerzen, was nicht müde macht?',
      register: 'formal',
      en: 'Hello, do you have something for a sore throat that does not make you sleepy?',
      ne: 'नमस्ते, घाँटी दुखेको लागि निद्रा नलाग्ने कुनै औषधि छ?',
      note: {
        en: 'Swap "Halsschmerzen" for "Kopfschmerzen", "Schnupfen", or "Husten" anytime.',
        ne: '"Halsschmerzen" को ठाउँमा टाउको दुखाइ, रुघा वा खोकी राखेर जुनसुकै बेला प्रयोग गर्न मिल्छ।',
      },
    },
    {
      id: 'sf-20-p-2',
      de: 'Macht das müde?',
      register: 'neutral',
      en: 'Does that make you drowsy?',
      ne: 'यसले निद्रा वा लठ्ठ पार्छ?',
      note: {
        en: 'Crucial before lectures, shifts, or driving — especially for allergy or cold meds.',
        ne: 'क्लास, काम वा गाडी चलाउनुअघि एलर्जी र रुघाको औषधि किन्दा यो पक्का सोध्नुहोस्।',
      },
    },
    {
      id: 'sf-20-p-3',
      de: 'Ich habe ein E-Rezept — hier ist meine Gesundheitskarte.',
      spoken: 'Ich hab ein E-Rezept auf der Karte.',
      register: 'formal',
      en: 'I have an e-prescription — here is my health card.',
      ne: 'मेरो कार्डमै E-Rezept छ — मेरो स्वास्थ्य कार्ड लिनुहोस्।',
      note: {
        en: 'Most German prescriptions are now loaded straight onto your chip card.',
        ne: 'जर्मनीमा अहिले धेरैजसो डाक्टरको प्रेस्क्रिप्सन सीधा स्वास्थ्य कार्डमै चढाइन्छ।',
      },
    },
    {
      id: 'sf-20-p-4',
      de: 'Wie oft am Tag soll ich die nehmen — vor oder nach dem Essen?',
      register: 'formal',
      en: 'How often a day should I take them — before or after meals?',
      ne: 'यो दिनमा कति पटक खाने — खाना खानुअघि कि पछि?',
      note: {
        en: 'Pharmacists are happy to write "1-0-1" (morning-noon-night) right onto the box for you.',
        ne: 'फार्मासिस्टले सम्झन सजिलो होस् भनेर बट्टामै "१-०-१" (बिहान-दिउँसो-बेलुका) लेखिदिन्छन्।',
      },
    },
    {
      id: 'sf-20-p-5',
      de: 'Gibt es das mit dem gleichen Wirkstoff auch etwas günstiger?',
      spoken: 'Gibt\'s da auch was Günstigeres?',
      register: 'formal',
      en: 'Is this available a bit cheaper with the same active ingredient?',
      ne: 'उही तत्त्व भएको अलि सस्तो विकल्प पनि छ?',
      note: {
        en: 'Totally normal in Germany — generics have the exact same Wirkstoff for less money.',
        ne: 'जर्मनीमा सस्तो जेनेरिक माग्नु एकदमै सामान्य र बुद्धिमानी कुरा हो।',
      },
    },
    {
      id: 'sf-20-p-6',
      de: 'Haben Sie das da oder müssen Sie es bestellen?',
      spoken: 'Haben Sie das direkt da oder kommt das erst heute Nachmittag?',
      register: 'formal',
      en: 'Do you have that in stock or do you have to order it?',
      ne: 'यो अहिले पसलमै छ कि मगाउनुपर्छ?',
      note: {
        en: 'German pharmacy couriers deliver multiple times a day — often ready within hours.',
        ne: 'जर्मन औषधि पसलमा दिनमै धेरै पटक सामान आउँछ — प्रायः केही घण्टामै पाइन्छ।',
      },
    },
    {
      id: 'sf-20-p-7',
      de: 'Muss ich bei der Einnahme auf irgendwas achten?',
      register: 'formal',
      en: 'Is there anything I need to watch out for when taking it?',
      ne: 'यो औषधि खाँदा अरू केही कुरामा ध्यान दिनुपर्छ?',
      note: {
        en: 'Natural way to check side effects, food rules, or interactions with other meds.',
        ne: 'साइड इफेक्ट, खानपान वा अरू औषधिसँगको असरबारे बुझ्ने सहज प्रश्न।',
      },
    },
    {
      id: 'sf-20-p-8',
      de: 'Ist das rezeptfrei oder verschreibungspflichtig?',
      register: 'formal',
      en: 'Is that over-the-counter or prescription-only?',
      ne: 'यो प्रेस्क्रिप्सनबिनै पाइन्छ कि डाक्टरको पुर्जी चाहिन्छ?',
      note: {
        en: 'Good to know before standing in line — antibiotics always need a doctor\'s prescription.',
        ne: 'एन्टिबायोटिक र कडा औषधिमा जर्मनीमा सधैँ डाक्टरको पुर्जी चाहिन्छ।',
      },
    },
    {
      id: 'sf-20-p-9',
      de: 'Wie hoch ist die Zuzahlung?',
      register: 'formal',
      en: 'How much is the co-pay?',
      ne: 'मैले तिर्नुपर्ने हिस्सा (Zuzahlung) कति हो?',
      note: {
        en: 'On public insurance, prescription co-pays are usually 5 € to 10 € per pack.',
        ne: 'सरकारी स्वास्थ्य बिमामा प्रेस्क्रिप्सन औषधिको Zuzahlung प्रायः ५ देखि १० युरो मात्र हुन्छ।',
      },
    },
    {
      id: 'sf-20-p-10',
      de: 'Welche Apotheke hat heute Notdienst?',
      register: 'neutral',
      en: 'Which pharmacy has emergency duty today?',
      ne: 'आज राति वा आइतबार कुन औषधि पसल (Notdienst) खुला छ?',
      note: {
        en: 'Every closed Apotheke posts a sign on the door showing the nearest open 24h Notdienst.',
        ne: 'बन्द भएको हरेक Apotheke को ढोकामा नजिकको खुला २४ घण्टे Notdienst को ठेगाना टाँसिएको हुन्छ।',
      },
    },
    {
      id: 'sf-20-p-11',
      de: 'Ich bin allergisch gegen Penicillin.',
      register: 'formal',
      en: 'I am allergic to penicillin.',
      ne: 'मलाई पेनिसिलिनको एलर्जी छ।',
      note: {
        en: 'Always share allergies before accepting a new medication.',
        ne: 'नयाँ औषधि लिनुअघि कुनै औषधिको एलर्जी भए सधैँ अगाडि नै भन्नुहोस्।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Why REWE and dm do not sell ibuprofen (the red-A Apotheke rule)',
        ne: 'REWE वा dm मा दुखाइको औषधि किन पाइँदैन? (रातो A भएको Apotheke)',
      },
      body: {
        en: 'In Nepal, medical halls are on every corner and sell most medicines quickly over the counter. In Germany, real medicines — even basic ibuprofen, paracetamol, or strong cold sprays — are strictly "apothekenpflichtig": sold ONLY inside a licensed Apotheke marked with a big red "A".\n\nDrugstores like dm and Rossmann only sell mild teas, vitamins, and bandages.',
        ne: 'नेपालमा चोक-चोकका मेडिकलमा धेरैजसो औषधि सजिलै पाइन्छ। तर जर्मनीमा सामान्य इबुप्रोफेन, सिटामोल वा कडा नाकको स्प्रे समेत सुपरमार्केटमा बेच्न पाइँदैन — यी सबै रातो "A" चिन्ह भएको आधिकारिक Apotheke मा मात्र पाइन्छन्।\n\ndm र Rossmann जस्ता पसलमा चाहिँ हर्बल चिया, भिटामिन र ब्यान्डेज मात्र पाइन्छ।',
      },
      examples: [
        {
          de: 'Haben Sie was gegen Kopfschmerzen?',
          en: 'Do you have something for headaches?',
          ne: 'टाउको दुखेको लागि कुनै औषधि छ?',
        },
        {
          de: 'Das gibt es nur in der Apotheke.',
          en: 'You can only get that at the pharmacy.',
          ne: 'यो औषधि पसल (Apotheke) मा मात्र पाइन्छ।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Tap & go: how the German E-Rezept works',
        ne: 'कागज चाहिँदैन: स्वास्थ्य कार्डमै आउने German E-Rezept',
      },
      body: {
        en: 'Gone are the old pink paper prescriptions! After your doctor prescribes medicine, it is saved digitally to your public health card (Gesundheitskarte). Walk into any Apotheke, hand over your card, and pay just the small Zuzahlung (usually 5 €–10 €).',
        ne: 'पहिलेको गुलाबी कागजी पुर्जी अहिले डिजिटल भइसकेको छ! डाक्टरले औषधि लेखेपछि त्यो सीधा तपाईंको स्वास्थ्य कार्ड (Gesundheitskarte) मा सेभ हुन्छ। जुनसुकै Apotheke मा गएर कार्ड दिनुहोस् र सानो Zuzahlung (प्रायः ५–१० युरो) तिरेर औषधि लिनुहोस्।',
      },
      examples: [
        {
          de: 'Ich hab ein E-Rezept auf der Karte.',
          en: 'I have an e-prescription on my card.',
          ne: 'मेरो कार्डमै E-Rezept छ।',
        },
        {
          de: 'Die Zuzahlung beträgt fünf Euro.',
          en: 'The co-pay is five euros.',
          ne: 'तपाईंले तिर्नुपर्ने रकम पाँच युरो हो।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Three quick questions that save money & stress',
        ne: 'पैसा र झन्झट जोगाउने तीन छोटा प्रश्न',
      },
      body: {
        en: 'German pharmacists are trained experts and actually expect you to ask questions. Three tiny habits make every visit smoother:\n\n• Ask for the same active ingredient ("gleicher Wirkstoff") for a cheaper brand.\n• Ask "Macht das müde?" before daytime meds.\n• If a medicine is out of stock, ask if it arrives the same afternoon — German pharmacies restock within hours!',
        ne: 'जर्मन फार्मासिस्टहरू अनुभवी हुन्छन् र तपाईंले प्रश्न सोधेको मन पराउँछन्। यी तीन बानीले सधैँ फाइदा गर्छ:\n\n• सस्तो विकल्पका लागि "gleicher Wirkstoff" सोध्नुहोस्।\n• दिउँसो खाने औषधिमा "Macht das müde?" सोध्नुहोस्।\n• औषधि सकिएको भए आजै दिउँसो आउँछ कि सोध्नुहोस् — यहाँ केही घण्टामै सामान आइपुग्छ!',
      },
      examples: [
        {
          de: 'Gibt\'s das mit dem gleichen Wirkstoff auch günstiger?',
          en: 'Is it available cheaper with the same active ingredient?',
          ne: 'उही तत्त्व भएको अलि सस्तोमा पनि पाइन्छ?',
        },
        {
          de: 'Kommt das heute Nachmittag noch?',
          en: 'Does it arrive later this afternoon?',
          ne: 'आज दिउँसै आइपुग्छ?',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Sunday or midnight emergency? Look for Notdienst!',
        ne: 'आइतबार वा राति औषधि चाहिए Notdienst हेर्नुहोस्!',
      },
      body: {
        en: 'Regular German pharmacies close on Sundays and evenings, just like shops. If you need medicine urgently at night or on Sunday, search "Apotheke Notdienst" or check the door of any closed pharmacy — one nearby rotates onto 24-hour emergency duty (a small ~2.50 € night fee applies).',
        ne: 'आइतबार र बेलुका जर्मनीका सामान्य औषधि पसल पनि बन्द हुन्छन्। राति वा आइतबार अचानक औषधि चाहिए "Apotheke Notdienst" खोज्नुहोस् वा नजिकको बन्द पसलको ढोकामा हेर्नुहोस् — पालो परेको नजिकको पसल २४ सै घण्टा खुला हुन्छ (रातिको सानो २.५० युरो शुल्क लाग्न सक्छ)।',
      },
      examples: [
        {
          de: 'Welche Apotheke hat heute Notdienst?',
          en: 'Which pharmacy is on emergency duty today?',
          ne: 'आज कुन औषधि पसलको Notdienst पालो छ?',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Welches rezeptfreie Medikament empfehlen Sie bei Schnupfen?',
      spoken: 'Haben Sie was Gutes gegen Schnupfen? Am besten etwas, was nicht müde macht.',
      note: {
        en: '"Haben Sie was gegen …?" is the #1 everyday opening in German Apotheken.',
        ne: 'जर्मनीको औषधि पसलमा कुरा सुरु गर्ने सबैभन्दा स्वाभाविक वाक्य "Haben Sie was gegen …?" हो।',
      },
    },
    {
      textbook: 'Ist das Präparat vorrätig?',
      spoken: 'Haben Sie das direkt da oder kommt das erst heute Nachmittag?',
      note: {
        en: 'German pharmacies deliver missing meds within hours — often the same afternoon.',
        ne: 'नभएको औषधि पनि यहाँ प्रायः केही घण्टाभित्रै मगाइदिन्छन्।',
      },
    },
    {
      textbook: 'Welche Nebenwirkungen können auftreten?',
      spoken: 'Muss ich bei der Einnahme auf irgendwas achten?',
      note: {
        en: 'Natural way to ask about food timing, drowsiness, or interactions all at once.',
        ne: 'खानाको समय, निद्रा वा साइड इफेक्ट सबै एकैपटक बुझ्ने सहज तरिका।',
      },
    },
    {
      textbook: 'Führen Sie ein preiswerteres Generikum mit identischem Wirkstoff?',
      spoken: 'Gibt\'s das mit dem gleichen Wirkstoff auch was günstiger?',
      note: {
        en: 'Friendly, everyday wording that gets you the exact same medicine for less.',
        ne: 'सरल बोलचालको यो वाक्यले उही गुणस्तरको सस्तो औषधि दिलाउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-20-v-1',
      de: 'Apotheke',
      article: 'die',
      plural: 'die Apotheken',
      pos: 'noun',
      en: 'pharmacy',
      ne: 'औषधि पसल',
      example: {
        de: 'Ich geh noch schnell in die Apotheke an der Ecke.',
        en: 'I am popping into the pharmacy on the corner real quick.',
        ne: 'म छिटो मोडको औषधि पसलमा गएर आउँछु।',
      },
    },
    {
      id: 'sf-20-v-2',
      de: 'E-Rezept',
      article: 'das',
      plural: 'die E-Rezepte',
      pos: 'noun',
      en: 'electronic prescription',
      ne: 'डिजिटल प्रेस्क्रिप्सन (E-Rezept)',
      example: {
        de: 'Mein E-Rezept ist direkt auf der Gesundheitskarte gespeichert.',
        en: 'My e-prescription is saved straight on my health card.',
        ne: 'मेरो E-Rezept सीधा स्वास्थ्य कार्डमै सेभ भएको छ।',
      },
    },
    {
      id: 'sf-20-v-3',
      de: 'Gesundheitskarte',
      article: 'die',
      plural: 'die Gesundheitskarten',
      pos: 'noun',
      en: 'health insurance card',
      ne: 'स्वास्थ्य बिमा कार्ड',
      example: {
        de: 'Vergiss deine Gesundheitskarte beim Arzt und in der Apotheke nicht.',
        en: 'Do not forget your health card at the doctor and pharmacy.',
        ne: 'डाक्टर र औषधि पसल जाँदा आफ्नो स्वास्थ्य कार्ड नबिर्सनू है।',
      },
    },
    {
      id: 'sf-20-v-4',
      de: 'Zuzahlung',
      article: 'die',
      plural: 'die Zuzahlungen',
      pos: 'noun',
      en: 'co-pay (patient share)',
      ne: 'बिरामीले तिर्ने सानो हिस्सा (Zuzahlung)',
      example: {
        de: 'Für das Medikament zahle ich nur fünf Euro Zuzahlung.',
        en: 'For the medicine I only pay a five-euro co-pay.',
        ne: 'यो औषधिको लागि मैले पाँच युरो मात्र Zuzahlung तिर्नुपर्छ।',
      },
    },
    {
      id: 'sf-20-v-5',
      de: 'Tablette',
      article: 'die',
      plural: 'die Tabletten',
      pos: 'noun',
      en: 'tablet / pill',
      ne: 'औषधिको चक्की',
      example: {
        de: 'Nimm morgens und abends jeweils eine Tablette mit Wasser.',
        en: 'Take one tablet each morning and evening with water.',
        ne: 'बिहान र बेलुका पानीसँग एक-एकवटा चक्की खानू।',
      },
    },
    {
      id: 'sf-20-v-6',
      de: 'Halsschmerzen',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'sore throat (plural)',
      ne: 'घाँटी दुखाइ (बहुवचन)',
      example: {
        de: 'Gegen Halsschmerzen helfen warme Tees und Lutschtabletten.',
        en: 'Warm teas and lozenges help with a sore throat.',
        ne: 'घाँटी दुख्दा तातो चिया र चुस्ने चक्कीले आराम दिन्छ।',
      },
    },
    {
      id: 'sf-20-v-7',
      de: 'Schnupfen',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'runny / stuffy nose, head cold',
      ne: 'रुघा / नाक बग्ने',
      example: {
        de: 'Ich hab seit gestern starken Schnupfen und brauche Nasenspray.',
        en: 'I have had a bad head cold since yesterday and need nasal spray.',
        ne: 'हिजोदेखि मलाई कडा रुघा लागेको छ, नाकको स्प्रे चाहियो।',
      },
    },
    {
      id: 'sf-20-v-8',
      de: 'Wirkstoff',
      article: 'der',
      plural: 'die Wirkstoffe',
      pos: 'noun',
      en: 'active ingredient',
      ne: 'औषधिको मुख्य तत्त्व',
      example: {
        de: 'Das günstigere Medikament hat genau den gleichen Wirkstoff.',
        en: 'The cheaper medicine has the exact same active ingredient.',
        ne: 'सस्तो औषधिमा पनि ठ्याक्कै उही मुख्य तत्त्व हुन्छ।',
      },
    },
    {
      id: 'sf-20-v-9',
      de: 'Nebenwirkung',
      article: 'die',
      plural: 'die Nebenwirkungen',
      pos: 'noun',
      en: 'side effect',
      ne: 'साइड इफेक्ट',
      example: {
        de: 'Müdigkeit ist manchmal eine typische Nebenwirkung.',
        en: 'Drowsiness is sometimes a typical side effect.',
        ne: 'निद्रा लाग्नु कहिलेकाहीँ सामान्य साइड इफेक्ट हुन्छ।',
      },
    },
    {
      id: 'sf-20-v-10',
      de: 'rezeptfrei',
      pos: 'adj',
      en: 'over-the-counter (no prescription needed)',
      ne: 'प्रेस्क्रिप्सनबिना पाइने',
      example: {
        de: 'Dieses Nasenspray ist komplett rezeptfrei.',
        en: 'This nasal spray is completely over-the-counter.',
        ne: 'यो नाकको स्प्रे डाक्टरको पुर्जीबिनै पाइन्छ।',
      },
    },
    {
      id: 'sf-20-v-11',
      de: 'einnehmen',
      pos: 'verb',
      en: 'to take (medicine)',
      ne: 'औषधि खानु',
      example: {
        de: 'Soll ich die Tabletten vor oder nach dem Essen einnehmen?',
        en: 'Should I take the tablets before or after meals?',
        ne: 'मैले यी चक्की खाना खानुअघि कि पछि खानुपर्छ?',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You have a sore throat and classes all afternoon. Ask Dr. Klein for something that will not make you drowsy.',
        ne: 'तपाईंको घाँटी दुखेको छ अनि दिउँसोभरि क्लास छ। डा. क्लाइनसँग निद्रा नलाग्ने औषधि माग्नुहोस्।',
      },
      cue: { de: 'Guten Tag! Wie kann ich Ihnen helfen?', speaker: 'klein' },
      model: { de: 'Guten Tag, haben Sie etwas gegen Halsschmerzen, was nicht müde macht?', speaker: 'lakshmi' },
      explain: {
        en: 'Mentioning "was nicht müde macht" right away helps the pharmacist pick the right daytime product.',
        ne: 'सुरुमै "was nicht müde macht" भन्दा फार्मासिस्टले दिउँसो मिल्ने औषधि छानिदिन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your doctor loaded an electronic prescription onto your card. Hand it to Dr. Klein.',
        ne: 'डाक्टरले तपाईंको कार्डमा E-Rezept राखिदिएका छन्। डा. क्लाइनलाई कार्ड दिँदै भन्नुहोस्।',
      },
      cue: { de: 'Hallo! Haben Sie ein Rezept dabei?', speaker: 'klein' },
      model: { de: 'Ja, ich hab ein E-Rezept — hier ist meine Gesundheitskarte.', speaker: 'lakshmi' },
      explain: {
        en: 'One crisp sentence and tapping your card is all you need for modern German prescriptions.',
        ne: 'यो छोटो वाक्य भनेर कार्ड दिएपछि तुरुन्तै प्रेस्क्रिप्सन देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The branded cold medicine is quite pricey. Ask if there is a cheaper generic with the same active ingredient.',
        ne: 'ब्रान्डेड औषधि अलि महँगो लाग्यो। उही तत्त्व भएको सस्तो विकल्प सोध्नुहोस्।',
      },
      cue: { de: 'Dieses Markenprodukt kostet achtzehn Euro neunzig.', speaker: 'klein' },
      model: { de: 'Gibt\'s das mit dem gleichen Wirkstoff auch etwas günstiger?', speaker: 'lakshmi' },
      explain: {
        en: 'Asking for "gleicher Wirkstoff" is completely normal in German pharmacies and saves real money.',
        ne: '"gleicher Wirkstoff" सोध्नु जर्मनीमा एकदम सामान्य हो र यसले धेरै पैसा जोगाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Dr. Klein hands you a box of tablets. Check how often to take them and whether with food.',
        ne: 'डा. क्लाइनले चक्कीको बट्टा दिन्छन्। दिनमा कति पटक र खानाअघि कि पछि खाने भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Hier sind Ihre Tabletten! Haben Sie noch eine Frage?', speaker: 'klein' },
      model: { de: 'Wie oft am Tag soll ich die nehmen — vor oder nach dem Essen?', speaker: 'lakshmi' },
      explain: {
        en: 'Checking frequency and meal timing keeps you safe and avoids upset stomachs.',
        ne: 'कति पटक र खानाअघि कि पछि भन्ने सोध्दा पेट बिग्रिने डर हुँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You need specific eye drops urgently. Ask if they are in stock right now or need ordering.',
        ne: 'तपाईंलाई आँखाको थोपा चाहिएको छ। पसलमै छ कि मगाउनुपर्छ भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Diese Augentropfen haben wir nicht jeden Tag hier.', speaker: 'klein' },
      model: { de: 'Haben Sie die direkt da oder müssen Sie sie bestellen?', speaker: 'lakshmi' },
      explain: {
        en: 'Even if they must order it ("bestellen"), German pharmacies usually get it the very same afternoon.',
        ne: 'मगाउनुपरे पनि जर्मनीका औषधि पसलमा प्रायः आजै दिउँसो सामान आइपुग्छ।',
      },
    },
  ],

  mission: {
    en: 'Next time you walk past a red-A Apotheke (or right now at home), say aloud: "Guten Tag, haben Sie etwas gegen Schnupfen, was nicht müde macht?" and "Gibt\'s das mit dem gleichen Wirkstoff auch etwas günstiger?"',
    ne: 'रातो "A" भएको Apotheke अगाडिबाट हिँड्दा (वा अहिल्यै घरमा) ठुलो स्वरमा अभ्यास गर्नुहोस्: "Guten Tag, haben Sie etwas gegen Schnupfen, was nicht müde macht?" र "Gibt\'s das mit dem gleichen Wirkstoff auch etwas günstiger?"',
  },
};
