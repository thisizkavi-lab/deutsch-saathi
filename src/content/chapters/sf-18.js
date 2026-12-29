// Part II · Chapter 18 — Deutsche Bahn, Hotel & Flughafen
export default {
  id: 'sf-18',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'transit-train',
  title: {
    de: 'Deutsche Bahn, Hotel & Flughafen',
    en: 'Deutsche Bahn Delays, Hotels, Flights & Border Control',
    ne: 'रेल ढिला हुँदा (DB), होटल र एयरपोर्ट यात्रा',
  },

  canDo: [
    {
      en: 'Handle Deutsche Bahn delays, track changes, lifted Zugbindung, and polite seat swaps.',
      ne: 'Deutsche Bahn ढिला हुँदा, प्लेटफर्म फेरिँदा, Zugbindung खुल्दा र सिटको कुरा सहजै मिलाउन सक्छु।',
    },
    {
      en: 'Answer Schengen border and customs questions calmly and handle flight or luggage hiccups.',
      ne: 'एयरपोर्ट पासपोर्ट जाँच र भन्सारमा शान्तसँग जवाफ दिन तथा फ्लाइट वा झोलाको समस्या मिलाउन सक्छु।',
    },
    {
      en: 'Check into a hotel smoothly, drop bags early, and request a quieter room politely.',
      ne: 'होटलमा चेक-इन गर्न, समयअघि झोला राख्न र शान्त कोठा माग्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi catches a classic Deutsche Bahn delay on an ICE trip, sails calmly through Schengen Passkontrolle at the airport, and drops her backpack early at a hotel front desk. Knowing a few calm German travel phrases turns travel chaos into a smooth detour.',
    ne: 'लक्ष्मी ICE रेलमा Deutsche Bahn को सामान्य ढिलाइ झेल्छिन्, एयरपोर्टको पासपोर्ट जाँचमा शान्तसँग जवाफ दिन्छिन् र होटलमा समयअघि नै आफ्नो झोला राख्छिन्। यात्राका यी केही स्पष्ट जर्मन वाक्य थाहा भए बाटोको अलमल सजिलै टर्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Classic DB delay, track change & missed connection',
        ne: 'Deutsche Bahn ढिला हुँदा र अर्को रेल छुटेमा',
      },
      setting: {
        en: 'Aboard the replacement ICE train talking to conductor Herr Schmidt — formal "Sie".',
        ne: 'अर्को ICE रेलभित्र टिकट कन्डक्टर हेर श्मिटसँग कुराकानी — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'transit-train',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, mein Anschluss ist ausgefallen — ist die Zugbindung jetzt aufgehoben?',
          en: 'Excuse me, my connection was canceled — is the train restriction lifted now?',
          ne: 'माफ गर्नुहोला, मेरो अर्को रेल रद्द भयो — के अब Zugbindung खुलेको हो?',
          focus: ['Anschluss', 'Zugbindung'],
        },
        {
          id: 'd1-2',
          speaker: 'schmidt',
          de: 'Ja, klar! Ab zwanzig Minuten Verspätung gilt Ihr Sparpreis in jedem ICE.',
          en: 'Yes, of course! From twenty minutes delay on, your Sparpreis ticket works on any ICE.',
          ne: 'हजुर, पक्कै! २० मिनेटभन्दा बढी ढिला भए तपाईंको Sparpreis टिकट जुनसुकै ICE मा चल्छ।',
          focus: ['Verspätung'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Puh, zum Glück! Kann ich später über die App eine Erstattung beantragen?',
          en: 'Phew, luckily! Can I claim a refund later through the app?',
          ne: 'उफ्, धन्न! पछि एपबाटै पैसा फिर्ता (Erstattung) को निवेदन दिन मिल्छ?',
          focus: ['Erstattung'],
        },
        {
          id: 'd1-4',
          speaker: 'schmidt',
          de: 'Genau, unter Fahrgastrechte geht das ganz fix. Haben Sie einen Sitzplatz?',
          en: 'Exactly, under passenger rights it is super quick. Do you have a seat?',
          ne: 'ठ्याक्कै, Fahrgastrechte बाट छिट्टै मिल्छ। तपाईंको बस्ने सिट छ?',
          focus: ['Fahrgastrechte'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Meine Sitzplatzreservierung war leider für den alten Zug auf Gleis vier.',
          en: 'Unfortunately my seat reservation was for the old train on platform four.',
          ne: 'मेरो सिट बुकिङ चाहिँ प्लेटफर्म ४ को पुरानो रेलको लागि थियो।',
          focus: ['Sitzplatzreservierung', 'Gleis'],
        },
        {
          id: 'd1-6',
          speaker: 'schmidt',
          de: 'Kein Problem, hier vorne sind freie Plätze ohne Reservierung. Gute Fahrt!',
          spoken: 'Kein Problem, vorne gibt\'s noch freie Plätze. Gute Fahrt!',
          en: 'No problem, there are free unreserved seats up front. Have a good trip!',
          ne: 'केही छैन, अगाडि बुकिङ नभएका खाली सिट छन्। शुभ यात्रा!',
          focus: ['Gute Fahrt'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Airport check-in, security & Schengen border',
        ne: 'एयरपोर्ट चेकिङ, सेक्युरिटी र पासपोर्ट जाँच',
      },
      setting: {
        en: 'At Frankfurt Airport — first at Passkontrolle with officer Frau Weber, then at the airline service desk with Herr Schmidt ("Sie").',
        ne: 'फ्र्याङ्कफर्ट एयरपोर्टमा — पहिले पासपोर्ट जाँचमा फ्राउ वेबरसँग, अनि एयरलाइन काउन्टरमा हेर श्मिटसँग ("Sie")।',
      },
      register: 'formal',
      scene: 'airport-hotel',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Guten Tag! Ihren Reisepass und Ihren Aufenthaltstitel, bitte.',
          en: 'Hello! Your passport and residence permit, please.',
          ne: 'नमस्ते! तपाईंको पासपोर्ट र बसाइ अनुमति कार्ड (Aufenthaltstitel) दिनुहोस् न।',
          focus: ['Aufenthaltstitel'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Guten Tag, hier bitte! Ich studiere und wohne in Köln.',
          en: 'Hello, here you go! I study and live in Köln.',
          ne: 'नमस्ते, लिनुहोस्! म कोलोनमा पढ्छु र त्यहीँ बस्छु।',
          focus: ['Ich studiere'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Willkommen am Service-Schalter! Wie kann ich Ihnen helfen?',
          en: 'Welcome to the service desk! How can I help you?',
          ne: 'सर्भिस काउन्टरमा स्वागत छ! म के सहयोग गरौँ?',
          focus: ['Service-Schalter'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Mein Anschlussflug wurde leider gestrichen — können Sie mich umbuchen?',
          spoken: 'Mein Anschlussflug fällt leider aus — können Sie mich umbuchen?',
          en: 'Unfortunately my connecting flight was canceled — can you rebook me?',
          ne: 'मेरो अर्को फ्लाइट रद्द भएछ — मलाई अर्कोमा सारिदिनुहुन्छ?',
          focus: ['gestrichen', 'umbuchen'],
        },
        {
          id: 'd2-5',
          speaker: 'schmidt',
          de: 'Klar, ich buche Sie auf achtzehn Uhr um — plus Essensgutschein!',
          spoken: 'Kein Problem, ich buch Sie auf achtzehn Uhr um — plus Essensgutschein.',
          en: 'Sure, I will rebook you onto the 6 p.m. flight — plus a meal voucher!',
          ne: 'हुन्छ, म तपाईंलाई बेलुका ६ बजेको फ्लाइटमा सारिदिन्छु — अनि खानाको भौचर पनि!',
          focus: ['Essensgutschein'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Super, danke! Und falls mein Gepäck fehlt, wo kann ich das melden?',
          en: 'Great, thanks! And in case my luggage is missing, where can I report that?',
          ne: 'बढिया, धन्यवाद! अनि मेरो झोला आएन भने कहाँ खबर गर्नुपर्छ?',
          focus: ['Gepäck'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Hotel front desk & early bag drop',
        ne: 'होटल वा होस्टलमा चेक-इन र झोला राख्ने',
      },
      setting: {
        en: 'Arriving before check-in time at a small hotel reception with Herr Schmidt — "Sie".',
        ne: 'चेक-इन समयभन्दा अलि चाँडो सानो होटलको रिसेप्सनमा हेर श्मिटसँग — "Sie"।',
      },
      register: 'formal',
      scene: 'pardon-lean-in',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Guten Tag! Ich bin etwas früh — kann ich mein Gepäck schon unterstellen?',
          spoken: 'Hallo! Kann ich meinen Rucksack schon mal kurz hier parken?',
          en: 'Hello! I am a bit early — could I store my luggage here already?',
          ne: 'नमस्ते! म अलि चाँडो आइपुगेँ — मेरो झोला अहिल्यै यहाँ राख्न मिल्छ?',
          focus: ['unterstellen'],
        },
        {
          id: 'd3-2',
          speaker: 'schmidt',
          de: 'Klar, sehr gern! Darf ich Sie trotzdem schon mal kurz einchecken?',
          en: 'Sure, gladly! May I still check you in quickly already?',
          ne: 'हजुर, पक्कै! तैपनि म तपाईंको चेक-इन चाहिँ अहिल्यै गरिदिऊँ?',
          focus: ['einchecken'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Ja, gern! Bis wann gibt es Frühstück, und wie komme ich ins WLAN?',
          en: 'Yes, please! Until when is breakfast, and how do I get onto the Wi-Fi?',
          ne: 'हुन्छ, एकदम राम्रो! ब्रेकफास्ट कति बजेसम्म छ, अनि वाइफाइ कसरी जोड्ने हो?',
          focus: ['Frühstück', 'WLAN'],
        },
        {
          id: 'd3-4',
          speaker: 'schmidt',
          de: 'Frühstück bis zehn, das WLAN-Passwort steht direkt auf Ihrer Zimmerkarte.',
          en: 'Breakfast until ten, and the Wi-Fi password is right on your room keycard.',
          ne: 'ब्रेकफास्ट १० बजेसम्म, अनि वाइफाइ पासवर्ड तपाईंको कोठाको कार्डमै लेखिएको छ।',
          focus: ['Zimmerkarte'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Danke! Hätten Sie vielleicht ein ruhiges Zimmer zum Hof statt zur Straße?',
          en: 'Thanks! Might you have a quiet room facing the courtyard instead of the street?',
          ne: 'धन्यवाद! सडकतिर होइन, भित्री आँगनतिर फर्केको शान्त कोठा मिल्छ होला?',
          focus: ['ruhiges Zimmer'],
        },
        {
          id: 'd3-6',
          speaker: 'schmidt',
          de: 'Ich schau kurz — ja, im dritten Stock haben wir noch eins frei!',
          en: 'Let me check — yes, we still have one free on the third floor!',
          ne: 'म एकछिन हेर्छु — हजुर, तेस्रो तलामा एउटा खाली रहेछ!',
          focus: ['eins frei'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-18-p-1',
      de: 'Entschuldigung, mein Anschluss ist weg — ist die Zugbindung jetzt aufgehoben?',
      register: 'formal',
      en: 'Excuse me, I missed my connection — is the train restriction lifted now?',
      ne: 'माफ गर्नुहोला, मेरो अर्को रेल छुट्यो — अब Zugbindung खुलेको हो?',
      note: {
        en: 'The magic DB question that lets you hop onto the next ICE legally.',
        ne: 'अर्को जुनसुकै ICE चढ्न मिल्छ कि मिल्दैन भनेर पक्का गर्ने सबैभन्दा काम लाग्ने प्रश्न।',
      },
    },
    {
      id: 'sf-18-p-2',
      de: 'Achtung, Gleiswechsel! Der Zug fährt jetzt von Gleis sieben.',
      register: 'neutral',
      en: 'Attention, track change! The train now departs from platform seven.',
      ne: 'ध्यान दिनुहोस्, प्लेटफर्म फेरियो! अब रेल प्लेटफर्म ७ बाट छुट्छ।',
      note: {
        en: 'Listen closely for "Gleiswechsel" on DB station announcements.',
        ne: 'जर्मन रेल स्टेसनको लाउडस्पिकरमा "Gleiswechsel" शब्द सुन्नेबित्तिकै कान ठाडो पार्नुहोस्।',
      },
    },
    {
      id: 'sf-18-p-3',
      de: 'Darf ich kurz schauen? Ich glaube, Platz 42 ist meiner.',
      spoken: 'Tschuldigung, ich glaub, den Platz hab ich reserviert — ist das Platz 42?',
      register: 'formal',
      en: 'May I take a quick look? I think seat 42 is mine.',
      ne: 'एकछिन हेरूँ है? मलाई लाग्छ सिट ४२ मेरो बुकिङ हो।',
      note: {
        en: 'Softening with "ich glaub" keeps seat swaps friendly instead of awkward.',
        ne: '"ich glaub" (मलाई लाग्छ) जोड्दा अर्को मान्छे नरिसाई सजिलै सिट छोडिदिन्छन्।',
      },
    },
    {
      id: 'sf-18-p-4',
      de: 'Ich studiere in Köln, hier sind mein Pass und mein Aufenthaltstitel.',
      register: 'formal',
      en: 'I study in Köln, here are my passport and residence permit.',
      ne: 'म कोलोनमा पढ्छु, मेरो पासपोर्ट र बसाइ अनुमति कार्ड यहाँ छ।',
      note: {
        en: 'Short, calm, and complete — ideal at Schengen Passkontrolle.',
        ne: 'एयरपोर्ट पासपोर्ट जाँचमा छोटो, शान्त र स्पष्ट जवाफ।',
      },
    },
    {
      id: 'sf-18-p-5',
      de: 'Nur persönliche Sachen — nichts zu verzollen.',
      spoken: 'Nur persönliche Sachen, nix zu verzollen.',
      register: 'formal',
      en: 'Just personal items — nothing to declare.',
      ne: 'व्यक्तिगत सामान मात्र हो — भन्सार तिर्नुपर्ने केही छैन।',
      note: {
        en: 'Clean, factual reply if stopped at the green customs channel.',
        ne: 'भन्सार (Zoll) मा सोधिहाले दिने सीधा र स्पष्ट जवाफ।',
      },
    },
    {
      id: 'sf-18-p-6',
      de: 'Mein Flug wurde gestrichen — können Sie mich umbuchen?',
      register: 'formal',
      en: 'My flight was canceled — can you rebook me?',
      ne: 'मेरो फ्लाइट रद्द भयो — अर्को फ्लाइटमा सारिदिनुहुन्छ?',
      note: {
        en: 'Ask right after: "Gibt es einen Essensgutschein oder ein Hotel?" for long delays.',
        ne: 'धेरै ढिला हुने भए खाना भौचर वा होटलका लागि पनि यहीँ सोध्न मिल्छ।',
      },
    },
    {
      id: 'sf-18-p-7',
      de: 'Mein Koffer ist leider nicht angekommen — wo kann ich das melden?',
      register: 'formal',
      en: 'Unfortunately my suitcase did not arrive — where can I report that?',
      ne: 'मेरो सुटकेस आइपुगेन — कहाँ रिपोर्ट गर्ने होला?',
      note: {
        en: 'Keep your baggage claim tag ready for the Lost & Found desk.',
        ne: 'बोर्डिङ पासमा टाँसेको झोलाको स्टिकर सधैँ सुरक्षित राख्नुहोस्।',
      },
    },
    {
      id: 'sf-18-p-8',
      de: 'Ich möchte mein Gepäck aufgeben und nehme das als Handgepäck.',
      register: 'formal',
      en: 'I would like to check my luggage and take this as carry-on.',
      ne: 'म यो झोला चेक-इनमा दिन्छु र यो सानो झोला हातैमा लान्छु।',
      note: {
        en: 'Clear distinction between "Gepäck aufgeben" (checked) and "Handgepäck" (carry-on).',
        ne: 'चेक-इन गर्ने झोला र हातमा लाने झोला छुट्याएर भन्ने सजिलो तरिका।',
      },
    },
    {
      id: 'sf-18-p-9',
      de: 'Könnte ich mein Gepäck schon mal kurz hier unterstellen?',
      spoken: 'Kann ich meinen Rucksack schon mal hier parken?',
      register: 'formal',
      en: 'Could I leave my luggage here briefly before check-in?',
      ne: 'चेक-इनअघि मेरो झोला एकछिन यहाँ राख्न मिल्छ?',
      note: {
        en: 'Almost all German hotels and hostels store bags for free before check-in.',
        ne: 'जर्मनीका लगभग सबै होटल र होस्टलले चेक-इनअघि निःशुल्क झोला राखिदिन्छन्।',
      },
    },
    {
      id: 'sf-18-p-10',
      de: 'Hätten Sie vielleicht ein ruhiges Zimmer zum Hof?',
      register: 'formal',
      en: 'Might you have a quiet room facing the courtyard?',
      ne: 'भित्री आँगनतिर फर्केको शान्त कोठा मिल्छ होला?',
      note: {
        en: '"Zum Hof" (courtyard-facing) avoids noisy trams and street traffic.',
        ne: '"Zum Hof" माग्दा सडक र ट्रामको हल्ला नआउने शान्त कोठा पाइन्छ।',
      },
    },
    {
      id: 'sf-18-p-11',
      de: 'Wann ist morgen Check-out?',
      register: 'formal',
      en: 'When is check-out tomorrow?',
      ne: 'भोलि चेक-आउट कति बजेसम्म हो?',
      note: {
        en: 'Quick question at check-in so you are not rushed the next morning.',
        ne: 'भोलिपल्ट बिहान हतार नहोस् भनेर चेक-इनकै बेला सोध्नु राम्रो हुन्छ।',
      },
    },
    {
      id: 'sf-18-p-12',
      de: 'Typisch DB — schon wieder Verspätung!',
      register: 'informal',
      en: 'Classic DB — delayed again!',
      ne: 'उही Deutsche Bahn को ताल — फेरि ढिला!',
      note: {
        en: 'Lighthearted complaining about Deutsche Bahn breaks the ice on any platform.',
        ne: 'जर्मनीमा रेल ढिला हुँदा हल्का गुनासो गर्नु जोसुकैसँग कुरा सुरु गर्ने सजिलो बाटो हो।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'Deutsche Bahn survival kit: Zugbindung & Fahrgastrechte',
        ne: 'Deutsche Bahn ढिला हुँदा जान्नैपर्ने दुई नियम: Zugbindung र Fahrgastrechte',
      },
      body: {
        en: 'Cheap DB Sparpreis tickets lock you to one exact train ("Zugbindung"). Good news: if your train will be 20+ minutes late at your destination — or your connection is missed — Zugbindung is automatically lifted ("aufgehoben") and you can board the next ICE.\n\nIf you arrive 60+ minutes late, tap "Fahrgastrechte" in the DB Navigator app for a 25% refund (50% for 120+ minutes).',
        ne: 'सस्तो DB Sparpreis टिकटमा तपाईं एउटा तोकिएको रेलमा मात्र चढ्न पाउनुहुन्छ ("Zugbindung")। तर खुसीको कुरा: रेल २० मिनेटभन्दा बढी ढिला भए वा अर्को रेल छुटे Zugbindung आफैँ खुल्छ र तपाईं अर्को ICE चढ्न पाउनुहुन्छ।\n\nगन्तव्यमा ६० मिनेटभन्दा बढी ढिला पुग्नुभयो भने DB Navigator एपको "Fahrgastrechte" बाट २५% (र १२० मिनेटमा ५०%) पैसा फिर्ता पाउनुहुन्छ।',
      },
      examples: [
        {
          de: 'Ist die Zugbindung jetzt aufgehoben?',
          en: 'Is the train restriction lifted now?',
          ne: 'के अब Zugbindung खुलेको हो?',
        },
        {
          de: 'Ab sechzig Minuten gibt es fünfundzwanzig Prozent Erstattung.',
          en: 'From 60 minutes on, you get a 25% refund.',
          ne: '६० मिनेट ढिला हुँदा २५ प्रतिशत रकम फिर्ता मिल्छ।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Polite seat-swap trick: start with "Ich glaub …"',
        ne: 'आफ्नो रिजर्भ सिट माग्दा "Ich glaub …" बाट सुरु गर्नुहोस्',
      },
      body: {
        en: 'On busy ICE trains, someone is often sitting in your reserved seat by mistake. Saying "Sie sitzen auf meinem Platz!" feels stiff and confrontational.\n\nInstead, smile and say "Tschuldigung, ich glaub, Platz 42 ist meiner." Adding "ich glaub" (I think) gives the other person an easy, friendly way to move.',
        ne: 'भीड भएको ICE रेलमा झुक्किएर अरू कोही तपाईंको रिजर्भ सिटमा बसेको हुन सक्छ। सीधा "मेरो सिटमा बस्नुभयो!" भन्दा अलि रूखो सुनिन्छ।\n\nबरु मुस्कुराएर "Tschuldigung, ich glaub, Platz 42 ist meiner." भन्नुहोस्। "मलाई लाग्छ" जोड्दा अर्को मान्छे सजिलै र खुसीसाथ उठेर ठाउँ दिन्छन्।',
      },
      examples: [
        {
          de: 'Tschuldigung, ich glaub, den Platz hab ich reserviert.',
          en: 'Excuse me, I think I reserved this seat.',
          ne: 'माफ गर्नुहोला, मलाई लाग्छ यो सिट मैले बुक गरेको छु।',
        },
        {
          de: 'Oh, sorry! Ich rutsch einfach eins weiter.',
          en: 'Oh, sorry! I will just scoot one seat over.',
          ne: 'ओहो, सरी! म एउटा सिट उता सर्छु नि।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Schengen Passkontrolle: short, calm answers beat long stories',
        ne: 'एयरपोर्ट पासपोर्ट जाँचमा लामो कथा होइन, छोटो र स्पष्ट जवाफ दिनुहोस्',
      },
      body: {
        en: 'When returning to Germany from Kathmandu, border officers sound brisk and direct — that does not mean anything is wrong! Have your passport and Aufenthaltstitel (eAT card) open in your hand, and answer in one clear sentence.\n\nIf you carry Nepali snacks or spices, remember meat and dairy from outside the EU are not allowed at customs (Zoll).',
        ne: 'काठमाडौंबाट जर्मनी फर्किँदा एयरपोर्टका अधिकारीहरू छिटो र सीधा बोल्छन् — नआत्तिनुहोस्, त्यहाँको शैली नै त्यस्तै हो! पासपोर्ट र Aufenthaltstitel कार्ड हातैमा तयार राख्नुहोस् र एक-दुई वाक्यमा स्पष्ट जवाफ दिनुहोस्।\n\nनेपालबाट खानेकुरा ल्याउँदा ध्यान दिनुहोस्: युरोपबाहिरबाट मासु र दूधजन्य परिकार भन्सार (Zoll) मा लैजान पाइँदैन।',
      },
      examples: [
        {
          de: 'Ich studiere in Köln, hier ist mein Aufenthaltstitel.',
          en: 'I study in Köln, here is my residence permit.',
          ne: 'म कोलोनमा पढ्छु, मेरो बसाइ अनुमति कार्ड यहाँ छ।',
        },
        {
          de: 'Ich habe nichts zu verzollen.',
          en: 'I have nothing to declare.',
          ne: 'भन्सार तिर्नुपर्ने मेरो केही सामान छैन।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Flight canceled? Ask for Umbuchung + Essensgutschein',
        ne: 'फ्लाइट रद्द भए Umbuchung र खानाको भौचर माग्न नहिचकिचाउनुहोस्',
      },
      body: {
        en: 'Under EU passenger rules, if a flight from or into Germany is heavily delayed or canceled, airlines must rebook you (umbuchen) and provide meal vouchers (Essensgutschein) or an overnight hotel. Ask calmly and clearly at the desk.',
        ne: 'युरोपेली यात्रु नियमअनुसार जर्मनी जाने वा त्यहाँबाट उड्ने फ्लाइट धेरै ढिला वा रद्द भए एयरलाइनले अर्को फ्लाइट मिलाइदिनुपर्छ (umbuchen) र खानाको भौचर (Essensgutschein) वा होटल दिनुपर्छ। काउन्टरमा शान्त र स्पष्ट भएर माग्नुहोस्।',
      },
      examples: [
        {
          de: 'Können Sie mich auf den nächsten Flug umbuchen?',
          en: 'Can you rebook me onto the next flight?',
          ne: 'मलाई अर्को फ्लाइटमा सारिदिनुहुन्छ?',
        },
        {
          de: 'Bekommen wir einen Essensgutschein?',
          en: 'Do we get a meal voucher?',
          ne: 'हामीले खानाको भौचर पाउँछौँ?',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Der Zug nach München hat voraussichtlich dreißig Minuten Verspätung.',
      spoken: 'Typisch DB — mal wieder dreißig Minuten später, und dann noch Gleiswechsel!',
      note: {
        en: 'Lightly joking about Deutsche Bahn is Germany\'s universal platform bonding topic.',
        ne: 'Deutsche Bahn को ढिलाइबारे हल्का ठट्टा गर्नु प्लेटफर्ममा जोसुकैसँग घुलमिल हुने तरिका हो।',
      },
    },
    {
      textbook: 'Verzeihung, Sie sitzen auf meinem reservierten Sitzplatz.',
      spoken: 'Tschuldigung, ich glaub, den Platz hab ich reserviert — ist das Platz 42?',
      note: {
        en: 'Leading with "ich glaub" keeps seat swaps friendly instead of tense.',
        ne: '"ich glaub" बाट सुरु गर्दा सिटको कुरा तनावबिना सजिलै मिल्छ।',
      },
    },
    {
      textbook: 'Haben Sie anmeldepflichtige Waren dabei?',
      spoken: 'Nur persönliche Sachen, nix zu verzollen.',
      note: {
        en: 'Answer customs and border questions briefly, calmly, and factually.',
        ne: 'भन्सार र बोर्डरमा सधैँ छोटो, शान्त र सीधा जवाफ दिनु राम्रो हुन्छ।',
      },
    },
    {
      textbook: 'Wäre es möglich, mein Reisegepäck vorzeitig bei Ihnen zu deponieren?',
      spoken: 'Kann ich meinen Rucksack schon mal kurz hier parken?',
      note: {
        en: 'Friendly, modern way to ask for early bag drop at a hotel or hostel.',
        ne: 'होटल वा होस्टलमा समयअघि झोला राख्न माग्ने सहज र आधुनिक तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-18-v-1',
      de: 'Gleis',
      article: 'das',
      plural: 'die Gleise',
      pos: 'noun',
      en: 'train platform / track',
      ne: 'रेलको प्लेटफर्म / ट्र्याक',
      example: {
        de: 'Der ICE nach Berlin fährt heute von Gleis sechs ab.',
        en: 'The ICE to Berlin departs from platform six today.',
        ne: 'बर्लिन जाने ICE आज प्लेटफर्म ६ बाट छुट्छ।',
      },
    },
    {
      id: 'sf-18-v-2',
      de: 'Anschluss',
      article: 'der',
      plural: 'die Anschlüsse',
      pos: 'noun',
      en: 'connecting train / flight',
      ne: 'जोडिने अर्को रेल वा फ्लाइट',
      example: {
        de: 'Hoffentlich kriegen wir unseren Anschluss in Frankfurt noch!',
        en: 'Hopefully we still make our connection in Frankfurt!',
        ne: 'फ्र्याङ्कफर्टमा हाम्रो अर्को रेल भ्याइयोस् है!',
      },
    },
    {
      id: 'sf-18-v-3',
      de: 'Zugbindung',
      article: 'die',
      plural: 'die Zugbindungen',
      pos: 'noun',
      en: 'restriction to one specific train',
      ne: 'एउटै तोकिएको रेलमा मात्र चढ्ने नियम',
      example: {
        de: 'Bei Verspätung wird die Zugbindung automatisch aufgehoben.',
        en: 'In case of a delay, the train restriction is lifted automatically.',
        ne: 'रेल ढिला हुँदा Zugbindung आफैँ हट्छ।',
      },
    },
    {
      id: 'sf-18-v-4',
      de: 'Sitzplatzreservierung',
      article: 'die',
      plural: 'die Sitzplatzreservierungen',
      pos: 'noun',
      en: 'seat reservation',
      ne: 'सिट बुकिङ',
      example: {
        de: 'Am Freitag lohnt sich im ICE immer eine Sitzplatzreservierung.',
        en: 'On Fridays a seat reservation on the ICE is always worth it.',
        ne: 'शुक्रबार ICE मा यात्रा गर्दा सिट बुकिङ गर्नु सधैँ फाइदाजनक हुन्छ।',
      },
    },
    {
      id: 'sf-18-v-5',
      de: 'Gepäck',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'luggage / baggage',
      ne: 'सामान / झोला',
      example: {
        de: 'Darf ich mein Gepäck bis heute Abend hier lassen?',
        en: 'May I leave my luggage here until this evening?',
        ne: 'म मेरो सामान आज बेलुकासम्म यहाँ राख्न सक्छु?',
      },
    },
    {
      id: 'sf-18-v-6',
      de: 'Passkontrolle',
      article: 'die',
      plural: 'die Passkontrollen',
      pos: 'noun',
      en: 'passport / border control',
      ne: 'पासपोर्ट जाँच',
      example: {
        de: 'An der Passkontrolle ging es heute richtig schnell.',
        en: 'Passport control went really fast today.',
        ne: 'आज पासपोर्ट जाँच एकदमै छिटो सकियो।',
      },
    },
    {
      id: 'sf-18-v-7',
      de: 'Zoll',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'customs',
      ne: 'भन्सार',
      example: {
        de: 'Wenn du nichts anzumelden hast, gehst du beim Zoll durch Grün.',
        en: 'If you have nothing to declare, walk through the green lane at customs.',
        ne: 'देखाउनुपर्ने सामान नभए भन्सारमा हरियो बाटोबाट निस्किने हो।',
      },
    },
    {
      id: 'sf-18-v-8',
      de: 'Unterkunft',
      article: 'die',
      plural: 'die Unterkünfte',
      pos: 'noun',
      en: 'accommodation / place to stay',
      ne: 'बस्ने ठाउँ / होटल वा होस्टल',
      example: {
        de: 'Unsere Unterkunft liegt nur fünf Minuten vom Bahnhof entfernt.',
        en: 'Our accommodation is only five minutes from the train station.',
        ne: 'हाम्रो बस्ने ठाउँ रेल स्टेसनबाट पाँच मिनेट मात्र टाढा छ।',
      },
    },
    {
      id: 'sf-18-v-9',
      de: 'Rezeption',
      article: 'die',
      plural: 'die Rezeptionen',
      pos: 'noun',
      en: 'front desk / reception',
      ne: 'रिसेप्सन काउन्टर',
      example: {
        de: 'Die Rezeption ist rund um die Uhr besetzt.',
        en: 'The front desk is staffed around the clock.',
        ne: 'रिसेप्सन २४ सै घण्टा खुला हुन्छ।',
      },
    },
    {
      id: 'sf-18-v-10',
      de: 'Ausfall',
      article: 'der',
      plural: 'die Ausfälle',
      pos: 'noun',
      en: 'cancellation / outage',
      ne: 'रद्द / अवरोध',
      example: {
        de: 'Wegen des Ausfalls nehme ich einfach den nächsten Zug.',
        en: 'Because of the cancellation I will just take the next train.',
        ne: 'रेल रद्द भएकाले म अर्को रेल समात्छु।',
      },
    },
    {
      id: 'sf-18-v-11',
      de: 'umbuchen',
      pos: 'verb',
      en: 'to rebook',
      ne: 'अर्को टिकट वा फ्लाइटमा सार्नु',
      example: {
        de: 'Am Schalter können Sie Ihren Flug kostenlos umbuchen.',
        en: 'At the counter you can rebook your flight for free.',
        ne: 'काउन्टरमा तपाईं आफ्नो फ्लाइट निःशुल्क सार्न सक्नुहुन्छ।',
      },
    },
    {
      id: 'sf-18-v-12',
      de: 'einchecken',
      pos: 'verb',
      en: 'to check in',
      ne: 'चेक-इन गर्नु',
      example: {
        de: 'Ab vierzehn Uhr können wir im Hotel einchecken.',
        en: 'From 2 p.m. on we can check in at the hotel.',
        ne: 'दिउँसो २ बजेदेखि हामी होटलमा चेक-इन गर्न सक्छौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Your first train was 30 minutes late and you missed your ICE connection. Ask the DB staff if your ticket works on the next train.',
        ne: 'पहिलो रेल ३० मिनेट ढिला भएर तपाईंको अर्को ICE छुट्यो। Zugbindung खुल्यो कि भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Guten Tag! Wie kann ich Ihnen helfen?', speaker: 'schmidt' },
      model: { de: 'Mein Anschluss ist weg — ist die Zugbindung jetzt aufgehoben?', speaker: 'lakshmi' },
      explain: {
        en: 'Using the exact word "Zugbindung aufgehoben" tells DB staff you know your passenger rights.',
        ne: '"Zugbindung aufgehoben" भन्दा रेल कर्मचारीले तपाईंको कुरा एकैपटकमा बुझ्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Someone is sitting in seat 42, which you reserved. Ask them politely without sounding harsh.',
        ne: 'तपाईंले बुक गरेको सिट ४२ मा अरू कोही बसेका छन्। नरम तरिकाले सिट माग्नुहोस्।',
      },
      cue: { de: 'Oh, guten Tag! Suchen Sie einen Platz?', speaker: 'weber' },
      model: { de: 'Tschuldigung, ich glaub, Platz 42 ist meiner.', speaker: 'lakshmi' },
      explain: {
        en: 'Starting with "Tschuldigung, ich glaub …" makes seat swaps relaxed and polite.',
        ne: '"Tschuldigung, ich glaub …" बाट सुरु गर्दा कुराकानी सहज र मिलनसार रहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'At Frankfurt Airport passport control, the officer asks why you are entering Germany. Answer clearly and briefly.',
        ne: 'फ्र्याङ्कफर्ट एयरपोर्टमा अधिकारीले जर्मनी आउनुको कारण सोध्छन्। छोटो र स्पष्ट जवाफ दिनुहोस्।',
      },
      cue: { de: 'Guten Tag! Was ist der Zweck Ihrer Reise nach Deutschland?', speaker: 'weber' },
      model: { de: 'Ich studiere in Köln, hier sind mein Pass und mein Aufenthaltstitel.', speaker: 'lakshmi' },
      explain: {
        en: 'One crisp factual sentence plus handing over your Aufenthaltstitel is all border control wants.',
        ne: 'एउटा स्पष्ट वाक्य र बसाइ अनुमति कार्ड दिँदा पासपोर्ट जाँच सजिलै सकिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your bag did not come out on the luggage belt. Ask airport staff where to report it.',
        ne: 'तपाईंको सुटकेस बेल्टमा आएन। एयरपोर्ट कर्मचारीलाई कहाँ रिपोर्ट गर्ने भनेर सोध्नुहोस्।',
      },
      cue: { de: 'Hallo! Kann ich Ihnen weiterhelfen?', speaker: 'schmidt' },
      model: { de: 'Mein Koffer ist leider nicht angekommen — wo kann ich das melden?', speaker: 'lakshmi' },
      explain: {
        en: 'Direct and calm — they will point you straight to the Lost & Found (Gepäckermittlung) counter.',
        ne: 'सीधा र शान्त सोधाइले तपाईंलाई तुरुन्तै सही काउन्टरमा पुर्‍याउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You arrive at your hotel at 11 a.m. and rooms are ready at 2 p.m. Ask to leave your bag there.',
        ne: 'तपाईं बिहान ११ बजे नै होटल पुग्नुभयो तर कोठा २ बजे मात्र पाइन्छ। झोला राख्न मिल्छ कि सोध्नुहोस्।',
      },
      cue: { de: 'Willkommen! Ihr Zimmer ist leider erst ab vierzehn Uhr fertig.', speaker: 'schmidt' },
      model: { de: 'Kein Problem! Könnte ich mein Gepäck schon mal kurz hier unterstellen?', speaker: 'lakshmi' },
      explain: {
        en: '"Gepäck unterstellen" is the exact everyday hotel phrase for storing bags early.',
        ne: 'चेक-इनअघि होटलमा झोला राख्न "Gepäck unterstellen" ठ्याक्कै मिल्ने शब्द हो।',
      },
    },
  ],

  mission: {
    en: 'Practice the two biggest German travel lifesavers aloud: "Entschuldigung, ist die Zugbindung jetzt aufgehoben?" and "Tschuldigung, ich glaub, Platz 42 ist meiner."',
    ne: 'यात्रामा सबैभन्दा धेरै काम लाग्ने यी दुई वाक्य आज ठुलो स्वरमा अभ्यास गर्नुहोस्: "Entschuldigung, ist die Zugbindung jetzt aufgehoben?" र "Tschuldigung, ich glaub, Platz 42 ist meiner."',
  },
};
