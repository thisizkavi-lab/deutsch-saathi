// Part I · Chapter 03 — Zahlen, Uhrzeit & Preise
export default {
  id: 'sf-03',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'phone-call',
  title: {
    de: 'Zahlen, Uhrzeit & Preise',
    en: 'Spoken Numbers, Clock Time & Prices',
    ne: 'अंक, घडीको समय र भाउ',
  },

  canDo: [
    {
      en: 'Spell your name clearly and give phone numbers over the phone using "zwo".',
      ne: 'फोनमा आफ्नो नामको स्पेलिङ स्पष्ट बताउन र "zwo" प्रयोग गरेर फोन नम्बर टिपाउन सक्छु।',
    },
    {
      en: 'Decode spoken German clock times like "halb acht" (7:30) and "so gegen sieben".',
      ne: '"halb acht" (७:३०) र "so gegen sieben" जस्ता बोलचालका घडीका समय तुरुन्तै बुझ्न सक्छु।',
    },
    {
      en: 'Catch rapid kiosk and café totals like "zwei neunzig" and pay smoothly.',
      ne: 'पसल र क्याफेमा छिटो भनिने "zwei neunzig" जस्ता भाउ बुझेर सजिलै पैसा तिर्न सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi spells "Shrestha" over the phone without letting anyone slip a "c" in, decodes everyday "halb acht" clock times with Jonas, and handles rapid-fire prices at her local Köln kiosk.',
    ne: 'लक्ष्मी फोनमा "Shrestha" को स्पेलिङमा "c" नघुस्ने गरी बताउँछिन्, जोनाससँग "halb acht" जस्ता बोलचालका समय बुझ्छिन्, अनि कोलोनको पसलमा छिटो भनिने भाउ सहजै सम्हाल्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'On the phone: phone number & spelling your name',
        ne: 'फोनमा नम्बर र नामको स्पेलिङ बताउने',
      },
      setting: {
        en: 'Confirming a city office appointment by phone — clear formal "Sie".',
        ne: 'कार्यालयको समय कन्फर्म गर्न फोनमा — स्पष्ट औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Bürgerbüro Köln, Schmidt. Wie war Ihr Nachname noch mal?',
          en: 'Köln citizens\' office, Schmidt speaking. What was your last name again?',
          ne: 'कोलोन कार्यालय, श्मिट बोल्दै छु। तपाईंको थर के पो थियो?',
          focus: ['Nachname'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Shrestha. Ich buchstabiere kurz: S-H-R-E-S-T-H-A, ohne C.',
          en: 'Shrestha. Let me spell it quickly: S-H-R-E-S-T-H-A, no C.',
          ne: 'श्रेष्ठ। म छिटो स्पेलिङ भन्दिन्छु: S-H-R-E-S-T-H-A, बिना C।',
          focus: ['buchstabiere', 'ohne C'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Ah, super, S-H ohne C! Und Ihre Handynummer, bitte?',
          en: 'Ah, great, S-H without C! And your mobile number, please?',
          ne: 'ए, राम्रो, S-H बिना C! अनि तपाईंको मोबाइल नम्बर भन्नुहोस् न?',
          focus: ['Handynummer'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Null eins fünf zwo, zwanzig, vierundsechzig, zwölf, achtunddreißig.',
          en: 'Zero one five two, twenty, sixty-four, twelve, thirty-eight.',
          ne: '०१५२, २०, ६४, १२, ३८।',
          focus: ['zwo'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Und noch kurz Ihre Postleitzahl in Köln?',
          en: 'And quickly your postal code in Köln too?',
          ne: 'अनि कोलोनको तपाईंको पोस्टल कोड पनि भन्नुहोस् न?',
          focus: ['Postleitzahl'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Fünf null acht zwo fünf — also Ehrenfeld.',
          en: 'Five zero eight two five — so Ehrenfeld.',
          ne: '५०८२५ — एरेनफेल्ड।',
          focus: ['zwo'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'When do we meet? "halb acht" vs. 19:30',
        ne: 'कति बजे भेट्ने? halb acht र घडीको समय',
      },
      setting: {
        en: 'Planning a coffee meetup with Jonas — casual "du".',
        ne: 'जोनाससँग क्याफेमा भेट्ने प्लान बनाउँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd2-1',
          speaker: 'jonas',
          de: 'Hey, gehen wir heute um halb acht ins Café?',
          en: 'Hey, shall we head to the café at 7:30 today?',
          ne: 'हे, आज बेलुका साढे सात बजे क्याफे जाने?',
          focus: ['halb acht'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Moment — halb acht ist neunzehn Uhr dreißig, oder?',
          en: 'Hang on — "halb acht" is 19:30, right?',
          ne: 'पख है — "halb acht" भनेको बेलुका ७:३० हो नि, होइन?',
          focus: ['halb acht', 'neunzehn Uhr dreißig'],
        },
        {
          id: 'd2-3',
          speaker: 'jonas',
          de: 'Genau! Nicht zwanzig Uhr dreißig. Passt dir das?',
          en: 'Exactly! Not 20:30. Does that work for you?',
          ne: 'ठ्याक्कै! बेलुका ८:३० (साढे आठ) होइन। तिमीलाई मिल्छ?',
          focus: ['Genau!'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Mein Kurs ist um Viertel vor sieben vorbei.',
          en: 'My class finishes at quarter to seven.',
          ne: 'मेरो क्लास पौने सात बजे सकिन्छ।',
          focus: ['Viertel vor sieben'],
        },
        {
          id: 'd2-5',
          speaker: 'jonas',
          de: 'Perfekt, dann komm doch schon so gegen sieben vorbei!',
          en: 'Perfect, then just drop by around seven already!',
          ne: 'बबाल, त्यसो भए सात बजेतिरै आइहाल न!',
          focus: ['so gegen sieben'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Alles klar, ich bin spätestens um Viertel nach sieben da!',
          en: 'Got it, I\'ll be there by quarter past seven at the latest!',
          ne: 'ल हुन्छ, म ढिलोमा सवा सात बजेसम्म आइपुग्छु!',
          focus: ['Viertel nach sieben'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Fast prices at the corner shop',
        ne: 'पसलमा छिटो भाउ बुझ्ने',
      },
      setting: {
        en: 'Paying at a busy Köln Kiosk — brisk everyday "Sie".',
        ne: 'व्यस्त कोलोन पसलको काउन्टरमा — छिटो र शिष्ट "Sie"।',
      },
      register: 'formal',
      scene: 'grocery-checkout',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Guten Tag! Was kostet der Kaffee zum Mitnehmen?',
          spoken: 'Hallo! Was kostet der Kaffee zum Mitnehmen?',
          en: 'Hello! How much is the coffee to go?',
          ne: 'नमस्ते! लैजाने कफीको कति पर्छ?',
          focus: ['Was kostet'],
        },
        {
          id: 'd3-2',
          speaker: 'schmidt',
          de: 'Zwei neunzig. Kommt noch was dazu?',
          en: 'Two ninety. Anything else with that?',
          ne: 'दुई नब्बे। अरू केही पनि चाहिन्छ?',
          focus: ['Zwei neunzig'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Ja, noch die Brezel da, bitte.',
          en: 'Yes, that pretzel there too, please.',
          ne: 'अँ, त्यो एउटा ब्रेट्जेल पनि दिनुहोस् न।',
          focus: ['bitte'],
        },
        {
          id: 'd3-4',
          speaker: 'schmidt',
          de: 'Gern. Das macht zusammen vier fünfzig.',
          spoken: 'Vier fünfzig zusammen, bitte.',
          en: 'Sure. That\'s four fifty altogether.',
          ne: 'हस्। जम्मा चार पचास भयो।',
          focus: ['zusammen', 'vier fünfzig'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Hier sind fünf Euro — passt so!',
          spoken: 'Hier sind fünf — stimmt so!',
          en: 'Here\'s five euros — keep the change!',
          ne: 'यो पाँच युरो लिनुहोस् — खुद्रा पर्दैन!',
          focus: ['passt so!'],
        },
        {
          id: 'd3-6',
          speaker: 'schmidt',
          de: 'Oh, vielen Dank! Schönen Tag noch!',
          en: 'Oh, thank you very much! Have a nice day!',
          ne: 'ओहो, धेरै धन्यवाद! दिन रमाइलो होस्!',
          focus: ['vielen Dank!'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-03-p-1',
      de: 'S-H-R-E-S-T-H-A — also S-H ohne C.',
      register: 'neutral',
      en: 'S-H-R-E-S-T-H-A — that\'s S-H without a C.',
      ne: 'S-H-R-E-S-T-H-A — भनेको बिना C को S-H।',
      note: {
        en: 'Stops Germans from automatically typing "Sch..." into forms.',
        ne: 'जर्मनहरूले बानीले "Sch..." लेखिदिने गल्ती तुरुन्तै रोक्छ।',
      },
    },
    {
      id: 'sf-03-p-2',
      de: 'Könnten Sie das kurz buchstabieren?',
      spoken: 'Wie schreibt man das genau?',
      register: 'formal',
      en: 'Could you quickly spell that?',
      ne: 'त्यसको स्पेलिङ एकछिन भन्दिनुहुन्छ कि?',
      note: {
        en: 'Handy for unfamiliar street names, email addresses, or last names.',
        ne: 'नयाँ बाटोको नाम, इमेल वा थर बुझ्न एकदम काम लाग्छ।',
      },
    },
    {
      id: 'sf-03-p-3',
      de: 'Null eins fünf zwo, vierundsechzig, zwölf, achtunddreißig.',
      register: 'neutral',
      en: 'Zero one five two, sixty-four, twelve, thirty-eight.',
      ne: '०१५२, ६४, १२, ३८।',
      note: {
        en: 'Use "zwo" on the phone so 2 never gets confused with 3 ("drei").',
        ne: 'फोनमा २ ("zwei") र ३ ("drei") नझुक्कियोस् भनेर २ लाई "zwo" भनिन्छ।',
      },
    },
    {
      id: 'sf-03-p-4',
      de: 'Wie spät ist es?',
      spoken: 'Wie viel Uhr haben wir?',
      register: 'neutral',
      en: 'What time is it?',
      ne: 'कति बज्यो?',
      note: {
        en: 'Most common everyday way to ask the time.',
        ne: 'समय सोध्ने सबैभन्दा चलनचल्तीको तरिका।',
      },
    },
    {
      id: 'sf-03-p-5',
      de: 'Es ist halb acht.',
      register: 'neutral',
      en: 'It\'s 7:30.',
      ne: 'साढे सात बज्यो।',
      note: {
        en: 'Halfway TO eight = 7:30, NOT 8:30!',
        ne: 'आठ बज्न आधा बाँकी = ७:३० हो, ८:३० होइन!',
      },
    },
    {
      id: 'sf-03-p-6',
      de: 'Um Viertel nach sieben.',
      register: 'neutral',
      en: 'At quarter past seven (7:15).',
      ne: 'सवा सात बजे।',
      note: {
        en: 'Same idea as Nepali "सवा सात" — 15 minutes past the hour.',
        ne: 'ठ्याक्कै नेपालीको "सवा सात" जस्तै — ७ बजेर १५ मिनेट।',
      },
    },
    {
      id: 'sf-03-p-7',
      de: 'Um Viertel vor sieben.',
      register: 'neutral',
      en: 'At quarter to seven (6:45).',
      ne: 'पौने सात बजे।',
      note: {
        en: 'Matches Nepali "पौने सात" — 15 minutes before the next hour.',
        ne: 'ठ्याक्कै नेपालीको "पौने सात" जस्तै — ७ बज्न १५ मिनेट बाँकी।',
      },
    },
    {
      id: 'sf-03-p-8',
      de: 'Treffen wir uns um halb acht — also um neunzehn Uhr dreißig?',
      register: 'informal',
      en: 'Are we meeting at "halb acht" — so at 19:30?',
      ne: 'हामी "halb acht" मा भेट्ने — भनेको ७:३० बजे है?',
      note: {
        en: 'Double-checking with the 24-hour time prevents any mix-up.',
        ne: 'कन्फ्युजन हटाउन २४ घण्टे समयले एकचोटि कन्फर्म गर्नु गजबको बानी हो।',
      },
    },
    {
      id: 'sf-03-p-9',
      de: 'Komm einfach so gegen sieben vorbei.',
      register: 'informal',
      en: 'Just swing by around seven.',
      ne: 'सात बजेतिर सजिलै आऊ न।',
      note: {
        en: '"so gegen..." gives a relaxed arrival window instead of a strict minute.',
        ne: '"so gegen..." ले ठ्याक्कै मिनेट होइन, त्यो समयतिर आउनू भन्ने सहज संकेत गर्छ।',
      },
    },
    {
      id: 'sf-03-p-10',
      de: 'Was kostet das?',
      spoken: 'Was macht das?',
      register: 'neutral',
      en: 'How much is that?',
      ne: 'यसको कति पर्छ?',
      note: {
        en: 'Works at kiosks, bakeries, cafés, and markets.',
        ne: 'पसल, बेकरी, क्याफे र बजार सबैतिर चल्छ।',
      },
    },
    {
      id: 'sf-03-p-11',
      de: 'Das macht zusammen vier fünfzig.',
      spoken: 'Vier fünfzig, bitte.',
      register: 'neutral',
      en: 'That\'s four fifty altogether.',
      ne: 'जम्मा चार युरो पचास सेन्ट भयो।',
      note: {
        en: 'Cashiers almost always drop both "Euro" and "Cent".',
        ne: 'काउन्टरमा प्रायः "Euro" र "Cent" दुवै नबोली सिधै अंक मात्र भनिन्छ।',
      },
    },
    {
      id: 'sf-03-p-12',
      de: 'Stimmt so!',
      spoken: 'Passt so!',
      register: 'neutral',
      en: 'Keep the change!',
      ne: 'खुद्रा फिर्ता पर्दैन, ठिक छ!',
      note: {
        en: 'Say this right as you hand over cash when rounding up a small tip.',
        ne: 'अलिअलि टिप छोड्नुपर्दा पैसा दिँदै यही वाक्य भनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'The "halb acht" trick: Nepali साढे vs. German halb',
        ne: '"halb acht" बुझ्ने तरिका: नेपाली साढे र जर्मन halb को फरक',
      },
      body: {
        en: 'In Nepali, "साढे सात" looks back at 7 (+ 30 minutes = 7:30). In German, "halb acht" looks AHEAD to 8 (halfway to 8 = 7:30)! Meanwhile, "Viertel vor" works just like Nepali "पौने", and "Viertel nach" works just like "सवा". For trains, doctors, and schedules, Germans switch to crisp 24-hour times ("neunzehn Uhr dreißig").',
        ne: 'नेपालीमा "साढे सात" भन्दा ७ बाट ३० मिनेट अगाडि (७:३०) बुझिन्छ। तर जर्मनमा "halb acht" ले आउने घण्टा ८ लाई हेर्छ (८ बज्न आधा बाँकी = ७:३०)! यता "Viertel vor" ठ्याक्कै नेपाली "पौने" जस्तै अनि "Viertel nach" ठ्याक्कै "सवा" जस्तै हो। रेल, डाक्टर र अफिसमा चाहिँ २४ घण्टे समय ("neunzehn Uhr dreißig") बोलिन्छ।',
      },
      table: {
        caption: {
          en: 'Everyday clock time vs. official 24-hour time',
          ne: 'बोलचालको समय र औपचारिक २४ घण्टे समय',
        },
        head: ['Clock', 'Everyday spoken', 'Official / DB'],
        rows: [
          ['7:15 / 19:15 (सवा सात)', 'Viertel nach sieben', 'neunzehn Uhr fünfzehn'],
          ['7:30 / 19:30 (साढे सात!)', 'halb acht', 'neunzehn Uhr dreißig'],
          ['7:45 / 19:45 (पौने आठ)', 'Viertel vor acht', 'neunzehn Uhr fünfundvierzig'],
          ['~19:00', 'so gegen sieben', 'ungefähr neunzehn Uhr'],
        ],
      },
    },
    {
      kind: 'watch',
      title: {
        en: 'Why Germans say "zwo" and read 2-digit numbers backwards',
        ne: 'फोनमा किन "zwo" भनिन्छ र दुई अंक किन उल्टो पढिन्छ?',
      },
      body: {
        en: 'Over a crackly phone line, "zwei" (2) and "drei" (3) sound almost identical, so Germans say "zwo" for 2. Also remember two-digit numbers flip the order: 64 is "vier-und-sechzig" (four-and-sixty). If someone reads a phone number fast in pairs, don\'t hesitate to read it back digit by digit!',
        ne: 'फोनमा आवाज अलि अस्पष्ट हुँदा "zwei" (२) र "drei" (३) उस्तै सुनिन्छन्, त्यसैले २ लाई "zwo" भनिन्छ। अनि जर्मनमा दुई अंकको संख्या पछाडिबाट पढिन्छ: ६४ = "vier-und-sechzig" (चार अनि साठी)। कसैले जोडी-जोडीमा छिटो नम्बर भन्यो भने एक-एक अंक गरेर कन्फर्म गर्न नहिच्किचाउनुहोस्।',
      },
      examples: [
        {
          de: 'Null eins fünf zwo, vierundsechzig, achtunddreißig.',
          en: '0152 64 38 — clear "zwo" for 2, ones before tens in 64 and 38.',
          ne: '०१५२ ६४ ३८ — २ को लागि स्पष्ट "zwo", अनि ६४ र ३८ मा पछाडिको अंक पहिले।',
        },
        {
          de: 'Das macht achtunddreißig Euro zwanzig.',
          en: 'That comes to €38.20 (acht-und-dreißig = eight-and-thirty).',
          ne: 'जम्मा ३८ युरो २० सेन्ट भयो (acht-und-dreißig = आठ अनि तीस)।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Spelling Nepali names cleanly in Germany',
        ne: 'जर्मनीमा नेपाली नामको स्पेलिङ नबिग्रियोस् भनेर',
      },
      body: {
        en: 'In German, the "sh" sound is almost always spelled "sch", so clerks instinctively write "Schrestha" or "Schakya". Adding "S-H ohne C" right away saves you from fixing official letters and residence cards later.',
        ne: 'जर्मनमा "श" ध्वनि प्रायः "sch" लेखिन्छ, त्यसैले कर्मचारीले नसोधी "Schrestha" लेखिदिन सक्छन्। सुरुमै "S-H ohne C" भन्दिँदा पछि कागजपत्र सच्याउने झन्झट हुँदैन।',
      },
      examples: [
        {
          de: 'Shrestha — also S-H ohne C.',
          en: 'Shrestha — that\'s S-H without a C.',
          ne: 'श्रेष्ठ — बिना C को S-H।',
        },
        {
          de: 'Lakshmi — mit K-S-H.',
          en: 'Lakshmi — with K-S-H.',
          ne: 'लक्ष्मी — K-S-H सहित।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Es ist sieben Uhr dreißig.',
      spoken: 'Es ist halb acht.',
      note: {
        en: 'In everyday German, "halb acht" means halfway TO eight = 7:30 — one number ahead of Nepali "साढे सात".',
        ne: 'बोलचालमा "halb acht" भनेको ८ बज्न आधा बाँकी = ७:३० हो — नेपाली "साढे सात" भन्दा एक अंक अगाडिको नाम।',
      },
    },
    {
      textbook: 'Null eins fünf zwei.',
      spoken: 'Null eins fünf zwo.',
      note: {
        en: 'Germans say "zwo" on the phone and in announcements so 2 never blurs with 3 ("drei").',
        ne: '२ र ३ नझुक्कियोस् भनेर फोन र सूचनामा "zwei" को सट्टा "zwo" बोलिन्छ।',
      },
    },
    {
      textbook: 'Das kostet zwei Euro neunzig Cent.',
      spoken: 'Zwei neunzig, bitte.',
      note: {
        en: 'At cash registers, both "Euro" and "Cent" usually vanish.',
        ne: 'पसलको काउन्टरमा "Euro" र "Cent" दुवै प्रायः भनिँदैनन्।',
      },
    },
    {
      textbook: 'Um ungefähr achtzehn Uhr.',
      spoken: 'So gegen sechs.',
      note: {
        en: '"So gegen..." signals a relaxed arrival window rather than a sharp deadline.',
        ne: '"So gegen..." ले ठ्याक्कै ६ बजे होइन, ६ बजेतिरको सहज समय जनाउँछ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-03-v-1',
      de: 'Zahl',
      article: 'die',
      plural: 'die Zahlen',
      pos: 'noun',
      en: 'number',
      ne: 'अंक / संख्या',
      example: {
        de: 'Welche Zahl war das noch mal?',
        en: 'Which number was that again?',
        ne: 'त्यो कुन अंक थियो रे?',
      },
    },
    {
      id: 'sf-03-v-2',
      de: 'Uhrzeit',
      article: 'die',
      plural: 'die Uhrzeiten',
      pos: 'noun',
      en: 'time of day / clock time',
      ne: 'घडीको समय',
      example: {
        de: 'Welche Uhrzeit passt dir morgen am besten?',
        en: 'What time works best for you tomorrow?',
        ne: 'भोलि तिमीलाई कुन समय सबैभन्दा मिल्छ?',
      },
    },
    {
      id: 'sf-03-v-3',
      de: 'Nummer',
      article: 'die',
      plural: 'die Nummern',
      pos: 'noun',
      en: 'number (phone, house, ticket)',
      ne: 'नम्बर',
      example: {
        de: 'Gibst du mir kurz deine Nummer?',
        en: 'Can you give me your number real quick?',
        ne: 'तिम्रो नम्बर एकछिन दिन्छौ?',
      },
    },
    {
      id: 'sf-03-v-4',
      de: 'Handy',
      article: 'das',
      plural: 'die Handys',
      pos: 'noun',
      en: 'mobile phone',
      ne: 'मोबाइल फोन',
      example: {
        de: 'Mein Handy liegt noch auf dem Tisch.',
        en: 'My phone is still lying on the table.',
        ne: 'मेरो मोबाइल अझै टेबुलमै छ।',
      },
    },
    {
      id: 'sf-03-v-5',
      de: 'Preis',
      article: 'der',
      plural: 'die Preise',
      pos: 'noun',
      en: 'price',
      ne: 'भाउ / मूल्य',
      example: {
        de: 'Der Preis für den Kaffee ist hier echt fair.',
        en: 'The price for coffee here is really fair.',
        ne: 'यहाँ कफीको भाउ साँच्चै ठिक छ।',
      },
    },
    {
      id: 'sf-03-v-6',
      de: 'Postleitzahl',
      article: 'die',
      plural: 'die Postleitzahlen',
      pos: 'noun',
      en: 'postal code / ZIP code',
      ne: 'पोस्टल कोड',
      example: {
        de: 'Unsere Postleitzahl in Ehrenfeld ist fünf null acht zwo fünf.',
        en: 'Our postal code in Ehrenfeld is 50825.',
        ne: 'एरेनफेल्डको हाम्रो पोस्टल कोड ५०८२५ हो।',
      },
    },
    {
      id: 'sf-03-v-7',
      de: 'halb',
      pos: 'adj',
      en: 'half (halfway to the next hour)',
      ne: 'आधा / साढे (अर्को घण्टातिर आधा)',
      example: {
        de: 'Der Zug fährt um halb neun ab.',
        en: 'The train leaves at 8:30.',
        ne: 'रेल साढे आठ बजे छुट्छ।',
      },
    },
    {
      id: 'sf-03-v-8',
      de: 'Viertel',
      article: 'das',
      plural: 'die Viertel',
      pos: 'noun',
      en: 'quarter (15 minutes)',
      ne: 'पन्ध्र मिनेट (सवा / पौने)',
      example: {
        de: 'Wir treffen uns um Viertel nach vier.',
        en: 'We\'re meeting at quarter past four.',
        ne: 'हामी सवा चार बजे भेट्छौँ।',
      },
    },
    {
      id: 'sf-03-v-9',
      de: 'ungefähr',
      pos: 'adv',
      en: 'about / approximately',
      ne: 'लगभग / करिब',
      example: {
        de: 'Zu Fuß dauert es ungefähr zehn Minuten.',
        en: 'The walk takes about ten minutes.',
        ne: 'हिँडेर जान लगभग दस मिनेट लाग्छ।',
      },
    },
    {
      id: 'sf-03-v-10',
      de: 'kosten',
      pos: 'verb',
      en: 'to cost',
      ne: 'पर्नु (भाउ लाग्नु)',
      example: {
        de: 'Was kosten die beiden Brötchen zusammen?',
        en: 'How much are the two bread rolls together?',
        ne: 'यी दुइटा पाउरोटीको जम्मा कति पर्छ?',
      },
    },
    {
      id: 'sf-03-v-11',
      de: 'buchstabieren',
      pos: 'verb',
      en: 'to spell',
      ne: 'स्पेलिङ बताउनु',
      example: {
        de: 'Soll ich meinen Namen kurz buchstabieren?',
        en: 'Should I quickly spell my name?',
        ne: 'मेरो नामको स्पेलिङ भन्दिऊँ?',
      },
    },
    {
      id: 'sf-03-v-12',
      de: 'zusammen',
      pos: 'adv',
      en: 'altogether / together',
      ne: 'जम्मा / सँगै',
      example: {
        de: 'Das macht zusammen sechs zwanzig.',
        en: 'That comes to six twenty altogether.',
        ne: 'जम्मा छ युरो बीस सेन्ट भयो।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt asks how to spell your last name over the phone. Spell "Shrestha" clearly without a C.',
        ne: 'फोनमा हेर श्मिटले थरको स्पेलिङ सोध्छन्। बिना C को "Shrestha" स्पष्ट बताउनुहोस्।',
      },
      cue: { de: 'Wie schreibt man Ihren Nachnamen, bitte?', speaker: 'schmidt' },
      model: { de: 'S-H-R-E-S-T-H-A — also S-H ohne C.', speaker: 'lakshmi' },
      explain: {
        en: 'Adding "S-H ohne C" immediately prevents the common German "Sch-" typo.',
        ne: '"S-H ohne C" थप्दा जर्मन "Sch-" लेखिने गल्ती तुरुन्तै रोकिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt asks for your German mobile number. Read it clearly using "zwo".',
        ne: 'हेर श्मिटले तपाईंको जर्मन मोबाइल नम्बर माग्छन्। "zwo" प्रयोग गरेर स्पष्ट भन्नुहोस्।',
      },
      cue: { de: 'Darf ich noch Ihre Handynummer haben?', speaker: 'schmidt' },
      model: { de: 'Gern: Null eins fünf zwo, elf, dreißig, vierundzwanzig, zehn.', speaker: 'lakshmi' },
      explain: {
        en: 'Using "zwo" for 2 makes phone digits crystal clear on any line.',
        ne: '२ को लागि "zwo" भन्दा फोनमा नम्बर कहिल्यै झुक्किँदैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas suggests meeting at "halb neun". Double-check that it means 8:30 and agree.',
        ne: 'जोनास "halb neun" मा भेट्ने कुरा गर्छन्। ८:३० हो भनेर कन्फर्म गर्दै हुन्छ भन्नुहोस्।',
      },
      cue: { de: 'Treffen wir uns morgen um halb neun?', speaker: 'jonas' },
      model: { de: 'Halb neun heißt acht Uhr dreißig, oder? Passt super!', speaker: 'lakshmi' },
      explain: {
        en: '"halb neun" = halfway to nine = 8:30! Confirming out loud builds instant confidence.',
        ne: '"halb neun" भनेको साढे आठ (८:३०) हो — यसरी कन्फर्म गर्दा कन्फ्युजन शून्य हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena asks roughly when you\'ll come over. Give a relaxed arrival window around quarter to six.',
        ne: 'लेनाले कति बजेतिर आउनुहुन्छ भनेर सोध्छिन्। पौने छ बजेतिरको सहज समय बताउनुहोस्।',
      },
      cue: { de: 'Wann kommst du ungefähr vorbei?', speaker: 'lena' },
      model: { de: 'Ich komm\' so gegen Viertel vor sechs vorbei.', speaker: 'lakshmi' },
      explain: {
        en: '"so gegen..." softens the time into a relaxed German window.',
        ne: '"so gegen..." ले समयलाई कडा नबनाई सहज अन्दाजमा बताउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt tells you the total is €3.80. Hand over €4 and tell him to keep the change.',
        ne: 'पसलमा जम्मा ३ युरो ८० सेन्ट भयो। ४ युरो दिएर खुद्रा फिर्ता पर्दैन भन्नुहोस्।',
      },
      cue: { de: 'Das macht zusammen drei achtzig.', speaker: 'schmidt' },
      model: { de: 'Hier sind vier Euro — stimmt so!', speaker: 'lakshmi' },
      explain: {
        en: '"Stimmt so!" (or "Passt so!") smoothly tells the cashier to keep the small change.',
        ne: '"Stimmt so!" वा "Passt so!" भन्दा खुद्रा फिर्ता नगरी राख्नुहोस् भन्ने बुझिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Read your own phone number aloud in German using "zwo" for every 2, then look at the clock right now and say the time out loud in spoken German ("halb...", "Viertel nach...", or "Viertel vor...").',
    ne: 'आफ्नो फोन नम्बर जर्मनमा ठूलो स्वरले भन्नुहोस् (हरेक २ लाई "zwo" भन्नुहोस्), अनि अहिले घडीमा कति बज्यो हेरेर बोलचालको जर्मनमा भन्नुहोस्।',
  },
};
