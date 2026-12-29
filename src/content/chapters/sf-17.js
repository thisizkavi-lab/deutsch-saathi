// Part II · Chapter 17 — Weg fragen, U-Bahn, Bus & Fahrrad
export default {
  id: 'sf-17',
  level: 'II',
  unit: 'alltag-unterwegs',
  status: 'ready',
  scene: 'directions-map',
  title: {
    de: 'Weg fragen, U-Bahn, Bus & Fahrrad',
    en: 'Directions, Local Transit, Bikes & Cars',
    ne: 'बाटो सोध्ने, U-Bahn/बस र साइकल नियम',
  },

  canDo: [
    {
      en: 'Double-check walking directions using real landmarks like traffic lights and corners.',
      ne: 'ट्राफिक लाइट र मोडजस्ता चिनोबाट हिँड्ने बाटो पक्का गर्न सक्छु।',
    },
    {
      en: 'Ride German trams and U-Bahns smoothly, show your Deutschlandticket, and squeeze off politely.',
      ne: 'जर्मनीको ट्राम र U-Bahn मा सहजै यात्रा गर्न, Deutschlandticket देखाउन र भीडबाट ओर्लिन सक्छु।',
    },
    {
      en: 'Stay safe around fast German bike lanes and direct a taxi driver cleanly.',
      ne: 'जर्मनीको छिटो साइकल लेनमा सजग रहन र ट्याक्सी चालकलाई स्पष्ट ठाउँ भन्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi checks her walking route to the Köln library, rides the KVB tram with her Deutschlandticket, and hops into a taxi after a passerby warns her off a red bike lane. Moving smoothly through a German city means catching short local transit cues fast.',
    ne: 'लक्ष्मी कोलोनको लाइब्रेरी जाने बाटो पक्का गर्छिन्, Deutschlandticket लिएर KVB ट्राम चढ्छिन् र एक बटुवाले रातो साइकल लेनबाट जोगाएपछि ट्याक्सी समात्छिन्। जर्मन सहरमा सजिलै हिँड्न स्थानीय यात्राका छोटा र छरिता वाक्य बुझ्नु जरुरी हुन्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Sanity-checking walking directions',
        ne: 'मान्छेसँग बाटो पक्का गर्ने',
      },
      setting: {
        en: 'On a busy street in Köln — polite "Sie" with a helpful passerby.',
        ne: 'कोलोनको व्यस्त सडकमा — बाटो हिँड्ने मान्छेसँग विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'directions-map',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, bin ich hier richtig Richtung Stadtbibliothek?',
          spoken: 'Tschuldigung, bin ich hier richtig Richtung Stadtbibliothek?',
          en: 'Excuse me, am I heading the right way toward the city library?',
          ne: 'माफ गर्नुहोला, सहरको लाइब्रेरी जाने बाटो यही हो?',
          focus: ['bin ich hier richtig', 'Richtung'],
        },
        {
          id: 'd1-2',
          speaker: 'weber',
          de: 'Ja, genau! Gehen Sie hier immer geradeaus bis zur großen Ampel.',
          en: 'Yes, exactly! Go straight ahead here all the way to the big traffic light.',
          ne: 'हजुर, ठ्याक्कै! यहाँबाट सीधा अगाडि ठूलो ट्राफिक लाइटसम्म जानुहोस्।',
          focus: ['geradeaus', 'Ampel'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Okay, bis zur Ampel geradeaus — und dann links oder rechts?',
          en: 'Okay, straight to the traffic light — and then left or right?',
          ne: 'हस, ट्राफिक लाइटसम्म सीधा — अनि त्यसपछि बायाँ कि दायाँ?',
          focus: ['links oder rechts'],
        },
        {
          id: 'd1-4',
          speaker: 'weber',
          de: 'Da biegen Sie links ab, direkt hinter der kleinen Bäckerei.',
          spoken: 'An der Ampel links, gleich hinter der kleinen Bäckerei.',
          en: 'Turn left there, right behind the small bakery.',
          ne: 'त्यहाँ सानो बेकरीको ठ्याक्कै पछाडिबाट बायाँ मोड्नुहोस्।',
          focus: ['links ab'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Super, wie weit ist das ungefähr zu Fuß?',
          en: 'Great, roughly how far is it on foot?',
          ne: 'बढिया, हिँडेर लगभग कति समय लाग्छ होला?',
          focus: ['zu Fuß'],
        },
        {
          id: 'd1-6',
          speaker: 'weber',
          de: 'Keine fünf Minuten, gleich an der Ecke ist sie schon!',
          en: 'Less than five minutes, it’s right there at the corner!',
          ne: 'पाँच मिनेट नि लाग्दैन, मोडमै पुग्दा ठ्याक्कै त्यहीँ छ!',
          focus: ['an der Ecke'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'On the U-Bahn: direction, ticket check & squeezing off',
        ne: 'U-Bahn मा दिशा, टिकट र ओर्लिने कुरा',
      },
      setting: {
        en: 'Inside a Köln tram during a ticket inspection with KVB officer Herr Schmidt — "Sie".',
        ne: 'कोलोनको ट्रामभित्र टिकट जाँचका बेला KVB कर्मचारी हेर श्मिटसँग — "Sie"।',
      },
      register: 'formal',
      scene: 'transit-train',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lakshmi',
          de: 'Entschuldigung, fährt die Linie fünf Richtung Hauptbahnhof?',
          en: 'Excuse me, does line five go toward the main station?',
          ne: 'माफ गर्नुहोला, लाइन ५ मुख्य स्टेसनतिरै जान्छ?',
          focus: ['fährt die', 'Richtung'],
        },
        {
          id: 'd2-2',
          speaker: 'schmidt',
          de: 'Ja, genau richtig! Die Fahrscheine bitte einmal vorzeigen.',
          spoken: 'Ja, passt! Die Fahrscheine, bitte!',
          en: 'Yes, right way! Tickets, please.',
          ne: 'हजुर, ठिक छ! कृपया टिकट देखाउनुहोला।',
          focus: ['Die Fahrscheine'],
        },
        {
          id: 'd2-3',
          speaker: 'lakshmi',
          de: 'Klar, Moment — mein Deutschlandticket auf dem Handy lädt gerade noch.',
          spoken: 'Hier mein Deutschlandticket — Moment, der QR-Code lädt grad.',
          en: 'Sure, one second — my Deutschlandticket on my phone is still loading.',
          ne: 'हुन्छ, एकैछिन — मेरो फोनमा Deutschlandticket लोड हुँदै छ।',
          focus: ['Deutschlandticket'],
        },
        {
          id: 'd2-4',
          speaker: 'schmidt',
          de: 'Kein Problem, ich warte kurz. Haben Sie auch einen Ausweis dabei?',
          en: 'No problem, I will wait a second. Do you have an ID with you too?',
          ne: 'केही छैन, म एकछिन कुर्छु। तपाईंसँग परिचयपत्र पनि छ?',
          focus: ['Ausweis'],
        },
        {
          id: 'd2-5',
          speaker: 'lakshmi',
          de: 'Ja, hier bitte! Oh, nächste Haltestelle — ich muss hier raus!',
          spoken: 'Hier bitte! Tschuldigung, ich muss hier raus!',
          en: 'Yes, here you go! Oh, next stop — I need to get off here!',
          ne: 'हजुर, लिनुहोस्! ओहो, अर्को स्टप आयो — म यहाँ ओर्लिनुपर्छ!',
          focus: ['Haltestelle', 'ich muss hier raus'],
        },
        {
          id: 'd2-6',
          speaker: 'schmidt',
          de: 'Alles gültig, danke! Dann schnell durch — schönen Tag noch!',
          en: 'All valid, thanks! Go right ahead — have a nice day!',
          ne: 'सबै ठिक छ, धन्यवाद! छिटो निस्किनुहोस् — दिन राम्रो बितोस्!',
          focus: ['gültig'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Bike-lane etiquette, taxis & car basics',
        ne: 'साइकल लेन, ट्याक्सी र पार्किङ कुरा',
      },
      setting: {
        en: 'First a passerby warns Lakshmi off the bike lane, then she directs taxi driver Herr Schmidt — polite "Sie".',
        ne: 'पहिले सडकपेटीमा एक बटुवाले साइकल लेनबारे सम्झाउँछिन्, अनि लक्ष्मी ट्याक्सी चालक हेर श्मिटसँग बोल्छिन् — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'morning-street',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Achtung, roter Radweg! Hier klingeln die Radfahrer sofort los.',
          en: 'Watch out, red bike lane! Cyclists start ringing right away here.',
          ne: 'होसियार, रातो साइकल लेन हो! यहाँ साइकलवालाहरू तुरुन्तै घण्टी बजाउँछन्।',
          focus: ['Radweg'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Oh, vielen Dank! Zum Glück kommt mein Taxi gerade um die Ecke.',
          en: 'Oh, thank you so much! Good thing my taxi is just coming around the corner.',
          ne: 'ओहो, धेरै धन्यवाद! धन्न मेरो ट्याक्सी मोडबाट आइपुग्यो।',
          focus: ['um die Ecke'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Guten Tag! Wohin darf\'s gehen? Am Ring ist gerade wieder Baustelle.',
          en: 'Hello! Where to? There is roadwork on the Ring again right now.',
          ne: 'नमस्ते! कता जाने हो? रिङरोडमा फेरि बाटो मर्मत चलिरहेको छ।',
          focus: ['Baustelle'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Zum Hauptbahnhof, bitte — am besten einfach an der Ecke rauslassen.',
          en: 'To the main station, please — best to just drop me off at the corner.',
          ne: 'मुख्य स्टेसनसम्म, प्लिज — मोडमै झारिदिनुभए सजिलो हुन्छ।',
          focus: ['rauslassen'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Klar! Direkt vorm Eingang ist Halteverbot, da darf ich nicht halten.',
          en: 'Sure! Right in front of the entrance is a no-stopping zone, I am not allowed to stop there.',
          ne: 'हुन्छ! मुख्य गेटअगाडि रोक्न मनाही (Halteverbot) छ, त्यहाँ गाडी रोक्न पाइँदैन।',
          focus: ['Halteverbot'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Einfach hier vorne rechts ran, perfekt! Geht Karte oder lieber bar?',
          en: 'Just pull over right here, perfect! Does card work or cash?',
          ne: 'ठ्याक्कै यहाँ दायाँतिर रोक्नुहोस्, एकदम ठिक! कार्ड चल्छ कि नगद?',
          focus: ['rechts ran'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-17-p-1',
      de: 'Entschuldigung, bin ich hier richtig Richtung Hauptbahnhof?',
      spoken: 'Tschuldigung, geht\'s hier Richtung Hauptbahnhof?',
      register: 'formal',
      en: 'Excuse me, am I going the right way toward the main station?',
      ne: 'माफ गर्नुहोला, मुख्य स्टेसन जाने बाटो यही हो?',
      note: {
        en: 'Best quick check when your phone GPS is spinning between tall buildings.',
        ne: 'अग्ला घरबीच फोनको नक्सा अलमलिएका बेला छिटो सोध्ने सजिलो वाक्य।',
      },
    },
    {
      id: 'sf-17-p-2',
      de: 'Immer geradeaus, dann die zweite links.',
      register: 'neutral',
      en: 'Straight ahead, then take the second left.',
      ne: 'सीधा अगाडि, अनि दोस्रो मोडबाट बायाँ।',
      note: {
        en: 'Classic spoken direction pattern — listen for "erste/zweite links/rechts".',
        ne: 'बाटो बताउँदा जर्मनहरूले बारम्बार प्रयोग गर्ने छोटो ढाँचा।',
      },
    },
    {
      id: 'sf-17-p-3',
      de: 'Fährt die Bahn noch oder fällt die aus?',
      register: 'neutral',
      en: 'Is the train still running or is it canceled?',
      ne: 'यो रेल आउँदै छ कि रद्द भयो?',
      note: {
        en: 'Super handy when the platform display flashes red or stays blank.',
        ne: 'प्लेटफर्मको बोर्डमा रातो सूचना देख्दा सँगैको मान्छेसँग सोध्ने तरिका।',
      },
    },
    {
      id: 'sf-17-p-4',
      de: 'Entschuldigung, müssen Sie auch raus? Darf ich mal kurz vorbei?',
      spoken: 'Tschuldigung, ich muss hier raus!',
      register: 'formal',
      en: 'Excuse me, are you getting off too? May I squeeze past?',
      ne: 'माफ गर्नुहोला, तपाईं पनि ओर्लिनुहुन्छ? म अलि बाहिर जाऊँ है!',
      note: {
        en: 'Direct and totally polite in packed German trams and S-Bahns.',
        ne: 'भीडभाड भएको ट्राम वा U-Bahn मा ओर्लिने बेला सबैले यही भन्छन्।',
      },
    },
    {
      id: 'sf-17-p-5',
      de: 'Muss ich irgendwo umsteigen?',
      register: 'neutral',
      en: 'Do I have to transfer anywhere?',
      ne: 'मैले बीचमा कतै रेल/बस फेर्नुपर्छ?',
      note: {
        en: 'Pair with "Wo muss ich umsteigen?" (Where do I transfer?).',
        ne: 'कहाँ फेर्नुपर्छ भनेर सोध्न "Wo muss ich umsteigen?" भन्न मिल्छ।',
      },
    },
    {
      id: 'sf-17-p-6',
      de: 'Hier ist mein Deutschlandticket — Moment, der QR-Code lädt gerade.',
      spoken: 'Hier mein Deutschlandticket — Moment, der QR-Code lädt grad.',
      register: 'formal',
      en: 'Here is my Deutschlandticket — one sec, the QR code is loading.',
      ne: 'मेरो Deutschlandticket यहाँ छ — एकैछिन, QR कोड खुल्दै छ।',
      note: {
        en: 'Ticket inspectors hear this daily; keeping calm makes inspections smooth.',
        ne: 'टिकट जाँच गर्नेहरूले यो दिनहुँ सुन्छन्, नआत्तिकन भन्नुहोस्।',
      },
    },
    {
      id: 'sf-17-p-7',
      de: 'Achtung, Radweg!',
      register: 'neutral',
      en: 'Watch out, bike lane!',
      ne: 'होसियार, साइकल लेन!',
      note: {
        en: 'You will hear this shouted or rung at you if you step on red pavement.',
        ne: 'रातो रङको साइकल लेनमा टेकियो भने तुरुन्तै यही सुन्नुपर्छ।',
      },
    },
    {
      id: 'sf-17-p-8',
      de: 'Können Sie mich einfach vorne an der Ecke rauslassen?',
      spoken: 'Einfach vorne an der Ecke rauslassen, perfekt!',
      register: 'formal',
      en: 'Could you just drop me off up ahead at the corner?',
      ne: 'मलाई अगाडिको मोडमै झारिदिनुहुन्छ?',
      note: {
        en: 'Natural way to end a taxi or rideshare trip smoothly.',
        ne: 'ट्याक्सी वा राइडमा आफ्नो ठाउँ आइपुग्दा रोक्न भन्ने सहज तरिका।',
      },
    },
    {
      id: 'sf-17-p-9',
      de: 'Wie lange dauert das ungefähr zu Fuß?',
      spoken: 'Wie lang dauert das ungefähr zu Fuß?',
      register: 'neutral',
      en: 'Roughly how long does it take on foot?',
      ne: 'हिँडेर जाँदा लगभग कति समय लाग्छ?',
      note: {
        en: 'Helps you decide whether to walk or grab the tram.',
        ne: 'हिँडेर जाने कि ट्राम चढ्ने भनेर निर्णय गर्न काम लाग्छ।',
      },
    },
    {
      id: 'sf-17-p-10',
      de: 'Ist dieser Platz noch frei?',
      spoken: 'Ist hier noch frei?',
      register: 'formal',
      en: 'Is this seat still free?',
      ne: 'यो सिट खाली छ?',
      note: {
        en: 'Always ask politely before sitting next to someone\'s bag on a bus or tram.',
        ne: 'बस वा ट्राममा कसैको झोला राखेको सिटमा बस्नुअघि यो सोध्नु राम्रो चलन हो।',
      },
    },
    {
      id: 'sf-17-p-11',
      de: 'Darf man hier ohne Parkschein parken?',
      register: 'neutral',
      en: 'Are you allowed to park here without a parking ticket?',
      ne: 'यहाँ पार्किङ टिकटबिना गाडी रोक्न मिल्छ?',
      note: {
        en: 'German Ordnungsamt checks street parking closely — always check the blue P sign.',
        ne: 'जर्मनीमा पार्किङ नियम कडा हुन्छ — निलो P बोर्ड र समय सधैँ हेर्नुहोस्।',
      },
    },
    {
      id: 'sf-17-p-12',
      de: 'Steigen Sie da vorne am Neumarkt um.',
      register: 'formal',
      en: 'Transfer up ahead at Neumarkt.',
      ne: 'अगाडि Neumarkt मा पुगेर अर्को चढ्नुहोस्।',
      note: {
        en: 'Locals often point with "da vorne" (up ahead) when explaining transfers.',
        ne: 'स्थानीय मान्छेहरूले अगाडिको स्टप देखाउन "da vorne" धेरै प्रयोग गर्छन्।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Never walk on the red Radweg!',
        ne: 'रातो रङको साइकल लेन (Radweg) मा कहिल्यै नहिँड्नुहोस्!',
      },
      body: {
        en: 'In German cities, sidewalks are split into a pedestrian side and a red (or marked) bike lane. German cyclists ride fast and expect pedestrians to stay strictly off the Radweg.\n\nBefore crossing any street or stepping off a tram, glance both ways for bikes — they often have their own mini traffic lights too.',
        ne: 'जर्मन सहरका फुटपाथमा पैदल हिँड्ने भाग र साइकल कुद्ने रातो (वा चिन्ह भएको) लेन छुट्टै हुन्छ। यहाँ साइकल एकदमै छिटो कुद्छन् र पैदल मान्छे साइकल लेनमा पस्नु हुँदैन।\n\nबाटो काट्दा वा ट्रामबाट ओर्लिँदा पहिले दायाँ-बायाँ साइकल आइरहेको छ कि हेर्नुहोस् — साइकलको आफ्नै सानो ट्राफिक लाइट पनि हुन्छ।',
      },
      examples: [
        {
          de: 'Achtung, hier ist der Radweg!',
          en: 'Careful, this is the bike lane!',
          ne: 'होसियार, यो साइकल लेन हो!',
        },
        {
          de: 'Auf dem Radweg nicht stehen bleiben.',
          en: 'Do not stop on the bike lane.',
          ne: 'साइकल लेनमा नउभिनुहोस्।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Squeezing off a crowded tram — short is polite',
        ne: 'भीड भएको ट्रामबाट ओर्लिँदा छोटो बोल्नु नै विनम्रता हो',
      },
      body: {
        en: 'In Kathmandu buses, you call out "ओर्लिने छु है!" early so people shift aside. German trams and U-Bahns work the exact same way, except doors close automatically and fast!\n\nDo not wait silently until the doors open. Stand up one stop before and say "Tschuldigung, ich muss hier raus!" or "Müssen Sie auch raus?" — people move right away.',
        ne: 'काठमाडौंको बसमा जस्तै अलि अगाडि नै "ओर्लिने छु है!" भनेझैँ जर्मनीको ट्राम र U-Bahn मा पनि समयमै बोल्नुपर्छ, किनभने ढोका छिटो बन्द हुन्छ!\n\nढोका खुल्ने बेलासम्म चुप लागेर नबस्नुहोस्। स्टप आउनुअघि नै उठेर "Tschuldigung, ich muss hier raus!" वा "Müssen Sie auch raus?" भन्नुहोस् — मान्छेहरू तुरुन्तै बाटो छोडिदिन्छन्।',
      },
      examples: [
        {
          de: 'Tschuldigung, ich muss hier raus!',
          en: 'Excuse me, I need to get off here!',
          ne: 'माफ गर्नुहोला, म यहाँ ओर्लिनुपर्छ!',
        },
        {
          de: 'Müssen Sie auch raus?',
          en: 'Are you getting off too?',
          ne: 'तपाईं पनि यहीँ ओर्लिनुहुन्छ?',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'No ticket gates — but surprise inspectors are real',
        ne: 'टिकट गेट हुँदैन, तर सादा पोसाकका टिकट जाँचकी आउँछन्',
      },
      body: {
        en: 'German U-Bahns and trams have no turnstiles, so newcomers sometimes think riding is casual. In reality, plainclothes inspectors board randomly and call out "Die Fahrscheine, bitte!"\n\nRiding without a valid ticket costs a 60 € fine. With a digital Deutschlandticket or Semesterticket, always keep your phone charged AND carry your photo ID (Ausweis).',
        ne: 'जर्मनीको U-Bahn र ट्राममा छिर्ने गेट हुँदैन, त्यसैले नयाँ मान्छेलाई टिकट जाँच हुन्न जस्तो लाग्न सक्छ। तर सादा पोसाकमा जाँचकीहरू अचानक चढेर "Die Fahrscheine, bitte!" भन्छन्।\n\nवैध टिकटबिना चढे ६० युरो जरिवाना लाग्छ। मोबाइलमा Deutschlandticket वा Semesterticket छ भने फोनको ब्याट्री र फोटो भएको परिचयपत्र (Ausweis) सधैँ साथमा राख्नुहोस्।',
      },
      examples: [
        {
          de: 'Die Fahrscheine, bitte!',
          en: 'Tickets, please!',
          ne: 'कृपया टिकट देखाउनुहोस्!',
        },
        {
          de: 'Hier mein Deutschlandticket und mein Ausweis.',
          en: 'Here is my Deutschlandticket and my ID.',
          ne: 'मेरो Deutschlandticket र परिचयपत्र यहाँ छ।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'Real German directions use landmarks, not meters',
        ne: 'जर्मनीमा बाटो मिटरमा होइन, चिनो (Ampel, Ecke, Bäckerei) बाट भनिन्छ',
      },
      body: {
        en: 'Textbooks love "Gehen Sie 300 Meter", but real people on the street point with traffic lights (Ampel), corners (Ecke), and bakeries (Bäckerei). Listen for those anchor words and repeat them back to confirm.',
        ne: 'किताबमा "३०० मिटर जानुहोस्" लेखिए पनि बाटोमा मान्छेहरू ट्राफिक लाइट (Ampel), मोड (Ecke) र पसल (Bäckerei) देखाएर भन्छन्। ती मुख्य शब्द टिपेर दोहोर्‍याएर सोध्नुभयो भने कहिल्यै हराउनुहुन्न।',
      },
      examples: [
        {
          de: 'Immer geradeaus, an der Ampel links.',
          en: 'Straight ahead, left at the traffic light.',
          ne: 'सीधा अगाडि, ट्राफिक लाइटबाट बायाँ।',
        },
        {
          de: 'Gleich an der Ecke siehst du es schon.',
          en: 'Right at the corner you will see it already.',
          ne: 'मोडमै पुग्दा देखिहाल्छौ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Entschuldigung, ich möchte an der nächsten Haltestelle aussteigen.',
      spoken: 'Tschuldigung, müssen Sie auch raus? Ich muss hier raus!',
      note: {
        en: 'Short, direct, and completely polite in crowded German trams and S-Bahns.',
        ne: 'भीड भएको ट्राम वा S-Bahn मा छोटो र सीधा बोल्दा नै छिटो बाटो मिल्छ।',
      },
    },
    {
      textbook: 'Gehen Sie dreihundert Meter geradeaus und biegen Sie dann links ab.',
      spoken: 'Immer geradeaus, an der Ampel links, dann siehst du\'s schon.',
      note: {
        en: 'Locals navigate by Ampel (traffic light), Bäckerei, and Ecke (corner), rarely exact meters.',
        ne: 'स्थानीय मान्छेहरू मिटर होइन, ट्राफिक लाइट, बेकरी र मोडको नाम लिएर बाटो बताउँछन्।',
      },
    },
    {
      textbook: 'Haben Sie einen gültigen Fahrausweis?',
      spoken: 'Die Fahrscheine, bitte!',
      note: {
        en: 'German transit uses honor-system checks — always keep your ticket and ID ready.',
        ne: 'जाँचकीले यही छोटो वाक्य भन्छन् — टिकट र परिचयपत्र सधैँ हातैमा तयार राख्नुहोस्।',
      },
    },
    {
      textbook: 'Bitte halten Sie hier rechts am Straßenrand an.',
      spoken: 'Einfach hier vorne rechts ran, perfekt!',
      note: {
        en: '"Rechts ran" is how everyone tells a taxi driver to pull over to the curb.',
        ne: 'ट्याक्सीलाई दायाँ किनारमा रोक्न भन्न जर्मनीमा सबैले "rechts ran" भन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-17-v-1',
      de: 'Haltestelle',
      article: 'die',
      plural: 'die Haltestellen',
      pos: 'noun',
      en: 'bus / tram stop',
      ne: 'बस वा ट्राम स्टप',
      example: {
        de: 'An der nächsten Haltestelle muss ich aussteigen.',
        en: 'I have to get off at the next stop.',
        ne: 'अर्को स्टपमा म ओर्लिनुपर्छ।',
      },
    },
    {
      id: 'sf-17-v-2',
      de: 'Richtung',
      article: 'die',
      plural: 'die Richtungen',
      pos: 'noun',
      en: 'direction',
      ne: 'दिशा / तर्फ',
      example: {
        de: 'Fährt die U-Bahn in Richtung Dom?',
        en: 'Does the subway go in the direction of the cathedral?',
        ne: 'यो U-Bahn डोमतिर जान्छ?',
      },
    },
    {
      id: 'sf-17-v-3',
      de: 'Ampel',
      article: 'die',
      plural: 'die Ampeln',
      pos: 'noun',
      en: 'traffic light',
      ne: 'ट्राफिक लाइट',
      example: {
        de: 'Geh an der Ampel links, dann bist du fast da.',
        en: 'Turn left at the traffic light, then you are almost there.',
        ne: 'ट्राफिक लाइटबाट बायाँ जाऊ, अनि लगभग पुगिहाल्छौ।',
      },
    },
    {
      id: 'sf-17-v-4',
      de: 'Ecke',
      article: 'die',
      plural: 'die Ecken',
      pos: 'noun',
      en: 'corner',
      ne: 'मोड / कुना',
      example: {
        de: 'Die kleine Bäckerei liegt direkt um die Ecke.',
        en: 'The small bakery is right around the corner.',
        ne: 'सानो बेकरी ठ्याक्कै मोडमै छ।',
      },
    },
    {
      id: 'sf-17-v-5',
      de: 'Fahrschein',
      article: 'der',
      plural: 'die Fahrscheine',
      pos: 'noun',
      en: 'transit ticket',
      ne: 'यात्रा टिकट',
      example: {
        de: 'Hast du deinen Fahrschein schon auf dem Handy?',
        en: 'Do you already have your transit ticket on your phone?',
        ne: 'तिम्रो यात्रा टिकट फोनमा तयार छ?',
      },
    },
    {
      id: 'sf-17-v-6',
      de: 'Deutschlandticket',
      article: 'das',
      plural: 'die Deutschlandtickets',
      pos: 'noun',
      en: 'nationwide monthly local-transit pass',
      ne: 'जर्मनीभरि स्थानीय यातायात चल्ने मासिक पास',
      example: {
        de: 'Mit dem Deutschlandticket kann ich alle Busse und U-Bahnen nutzen.',
        en: 'With the Deutschlandticket I can ride all local buses and subways.',
        ne: 'Deutschlandticket बाट म सबै स्थानीय बस र U-Bahn चढ्न सक्छु।',
      },
    },
    {
      id: 'sf-17-v-7',
      de: 'Radweg',
      article: 'der',
      plural: 'die Radwege',
      pos: 'noun',
      en: 'bike lane',
      ne: 'साइकल लेन',
      example: {
        de: 'Vorsicht, bleib nicht auf dem roten Radweg stehen!',
        en: 'Careful, do not stand on the red bike lane!',
        ne: 'होसियार, रातो साइकल लेनमा नउभिनू है!',
      },
    },
    {
      id: 'sf-17-v-8',
      de: 'Baustelle',
      article: 'die',
      plural: 'die Baustellen',
      pos: 'noun',
      en: 'construction site / roadwork',
      ne: 'निर्माण वा बाटो मर्मत स्थल',
      example: {
        de: 'Wegen der Baustelle fährt der Bus heute eine Umleitung.',
        en: 'Because of the roadwork, the bus is taking a detour today.',
        ne: 'बाटो मर्मतका कारण आज बस अर्कै बाटो घुमेर जाँदै छ।',
      },
    },
    {
      id: 'sf-17-v-9',
      de: 'Parkschein',
      article: 'der',
      plural: 'die Parkscheine',
      pos: 'noun',
      en: 'parking ticket / receipt',
      ne: 'पार्किङ टिकट',
      example: {
        de: 'Hier brauchst du bis zwanzig Uhr einen Parkschein.',
        en: 'You need a parking ticket here until 8 p.m.',
        ne: 'यहाँ बेलुका ८ बजेसम्म पार्किङ टिकट काट्नुपर्छ।',
      },
    },
    {
      id: 'sf-17-v-10',
      de: 'umsteigen',
      pos: 'verb',
      en: 'to transfer / change lines',
      ne: 'अर्को गाडी वा रेल फेर्नु',
      example: {
        de: 'Am Neumarkt müssen wir in die Linie neun umsteigen.',
        en: 'At Neumarkt we have to transfer to line nine.',
        ne: 'Neumarkt मा हामीले लाइन ९ मा फेर्नुपर्छ।',
      },
    },
    {
      id: 'sf-17-v-11',
      de: 'aussteigen',
      pos: 'verb',
      en: 'to get off / exit a vehicle',
      ne: 'गाडी वा रेलबाट ओर्लिनु',
      example: {
        de: 'Wo müssen wir für die Uni aussteigen?',
        en: 'Where do we need to get off for the university?',
        ne: 'युनिभर्सिटीका लागि हामी कहाँ ओर्लिनुपर्छ?',
      },
    },
    {
      id: 'sf-17-v-12',
      de: 'ausfallen',
      pos: 'verb',
      en: 'to be canceled (train, bus, class)',
      ne: 'रद्द हुनु (रेल, बस वा क्लास)',
      example: {
        de: 'Leider kann die Bahn bei Sturm manchmal ausfallen.',
        en: 'Unfortunately the train can sometimes be canceled during a storm.',
        ne: 'हावाहुरी चल्दा कहिलेकाहीँ रेल रद्द हुन सक्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You are on a packed U-Bahn and your stop is coming up. Ask the person blocking the door to let you pass.',
        ne: 'भीड भएको U-Bahn मा तपाईंको स्टप आयो। ढोका छेक्ने मान्छेसँग ओर्लिने बाटो माग्नुहोस्।',
      },
      cue: { de: 'Nächster Halt: Rudolfplatz. Ausstieg rechts.', speaker: 'schmidt' },
      model: { de: 'Tschuldigung, müssen Sie auch raus? Ich muss hier raus!', speaker: 'lakshmi' },
      explain: {
        en: 'Short and clear — saying "müssen Sie auch raus?" makes people step aside immediately.',
        ne: '"müssen Sie auch raus?" भन्दा ढोकाछेउका मान्छे तुरुन्तै बाटो छोडिदिन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'A ticket inspector asks for tickets. Show your phone while the Deutschlandticket loads.',
        ne: 'टिकट जाँचकीले टिकट माग्छन्। फोनमा Deutschlandticket खुल्दै गरेको बताउनुहोस्।',
      },
      cue: { de: 'Guten Tag! Die Fahrscheine, bitte!', speaker: 'schmidt' },
      model: { de: 'Hier mein Deutschlandticket — Moment, der QR-Code lädt grad.', speaker: 'lakshmi' },
      explain: {
        en: '"Moment, der QR-Code lädt grad" buys you a calm couple of seconds without stress.',
        ne: '"Moment, der QR-Code lädt grad" भन्दा हतार नगरी आरामले देखाउन समय मिल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You are not sure if you are walking toward the main station. Check with a passerby politely.',
        ne: 'मुख्य स्टेसनतिरै हिँड्दै छु कि छैन भन्ने पक्का गर्न बाटोको मान्छेसँग सोध्नुहोस्।',
      },
      cue: { de: 'Ja bitte, suchen Sie etwas Bestimmtes?', speaker: 'weber' },
      model: { de: 'Entschuldigung, bin ich hier richtig Richtung Hauptbahnhof?', speaker: 'lakshmi' },
      explain: {
        en: '"Bin ich hier richtig Richtung …?" is the clearest way to confirm your walking direction.',
        ne: 'आफू सही बाटोमा छु कि छैन भनेर पक्का गर्न "Bin ich hier richtig Richtung …?" सबैभन्दा सजिलो हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The tram board goes blank. Ask a fellow rider if the tram is still coming or canceled.',
        ne: 'ट्रामको बोर्डमा समय हरायो। सँगै उभिएको मान्छेसँग रेल आउँछ कि रद्द भयो सोध्नुहोस्।',
      },
      cue: { de: 'Komisch, die Anzeige ist schon wieder aus.', speaker: 'weber' },
      model: { de: 'Fährt die Bahn noch oder fällt die aus?', speaker: 'lakshmi' },
      explain: {
        en: '"Fällt die aus?" is the exact everyday verb Germans use for canceled trains and buses.',
        ne: 'रेल वा बस रद्द हुँदा जर्मनीमा सबैले "ausfallen" क्रिया प्रयोग गर्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your taxi is approaching your street corner. Tell Herr Schmidt smoothly where to stop.',
        ne: 'ट्याक्सी तपाईंको मोडनजिक आइपुग्यो। हेर श्मिटलाई अगाडि मोडमै रोक्न भन्नुहोस्।',
      },
      cue: { de: 'Wo genau soll ich Sie rauslassen?', speaker: 'schmidt' },
      model: { de: 'Können Sie mich einfach vorne an der Ecke rauslassen?', speaker: 'lakshmi' },
      explain: {
        en: '"Vorne an der Ecke rauslassen" is smooth, natural, and saves the driver searching for the exact door number.',
        ne: 'घर नम्बर खोजिरहन नपर्ने गरी अगाडिको मोडमै झर्न भन्ने यो एकदम सहज तरिका हो।',
      },
    },
  ],

  mission: {
    en: 'Pick a real route in your neighborhood and describe it aloud in German using three anchors: "Immer geradeaus", "an der Ampel links/rechts", and "an der Ecke".',
    ne: 'आफ्नो टोलको कुनै एउटा बाटो सम्झेर जर्मनमा ठुलो स्वरले बताउनुहोस्: "Immer geradeaus", "an der Ampel links/rechts" र "an der Ecke" प्रयोग गरेर।',
  },
};
