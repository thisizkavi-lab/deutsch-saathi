// Part III · Chapter 28 — Vertrag, Gehalt & erster Tag im Job
export default {
  id: 'sf-28',
  level: 'III',
  unit: 'studium-ausbildung',
  status: 'ready',
  scene: 'office-desk',
  title: {
    de: 'Vertrag, Gehalt & erster Tag im Job',
    en: 'Offers, Brutto/Netto, Onboarding & Sie/du at Work',
    ne: 'सम्झौता, तलब र कामको पहिलो दिन',
  },

  canDo: [
    {
      en: 'Ask smart end-of-interview questions and calmly buy time to read a German Arbeitsvertrag.',
      ne: 'इन्टरभ्यूको अन्त्यमा राम्रा प्रश्न सोध्न र कामको सम्झौता शान्तसँग पढ्न समय माग्न सक्छु।',
    },
    {
      en: 'Discuss Brutto vs. Netto pay, Probezeit, Urlaubstage, and polite flexibility on hours or hourly wage.',
      ne: 'Brutto र Netto तलब, Probezeit, बिदाका दिन र घण्टाको दरबारे सभ्य रूपमा कुरा गर्न सक्छु।',
    },
    {
      en: 'Handle the German workplace "Sie -> du" switch smoothly and ask crisp Day-1 onboarding questions.',
      ne: 'अफिसमा Sie बाट du मा सहजै जान र पहिलो दिनको काम सिक्दा स्पष्ट प्रश्न सोध्न सक्छु।',
    },
  ],

  situation: {
    en: 'Great news — Lakshmi got an offer! She asks smart closing questions and reviews her Arbeitsvertrag (Brutto/Netto, Probezeit, Urlaubstage) with Herr Schmidt, then arrives for Day One where team lead Tobias offers "das Du" and introduces her to Lena.',
    ne: 'खुसीको खबर — लक्ष्मीले कामको अफर पाइन्! उनी हेर श्मिटसँग सम्झौता, Brutto/Netto तलब र बिदाका दिनबारे बुझ्छिन्, अनि कामको पहिलो दिन टिम लिड तोबियाससँग Sie बाट du मा कुरा गर्दै लेना र टिमसँग चिनजान गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Smart questions, reviewing the offer & Brutto/Netto',
        ne: 'राम्रा प्रश्न, सम्झौता पढ्ने र Brutto/Netto तलब',
      },
      setting: {
        en: '11:30 a.m., offer chat with HR manager Herr Schmidt — formal "Sie".',
        ne: 'बिहान ११:३० बजे, HR का हेर श्मिटसँग अफर र सम्झौताको कुरा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'job-interview',
      lines: [
        {
          id: 'd1-1',
          speaker: 'schmidt',
          de: 'Wir möchten Ihnen die Stelle anbieten! Haben Sie noch Fragen zum Arbeitsvertrag?',
          en: 'We\'d like to offer you the position! Do you still have questions about the contract?',
          ne: 'हामी तपाईंलाई यो पदको अफर दिन चाहन्छौँ! सम्झौताबारे अझै केही प्रश्न छ?',
          focus: ['Arbeitsvertrag'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank! Wie sieht eine typische Woche in der Einarbeitung bei Ihnen aus?',
          en: 'Thank you so much! What does a typical onboarding week look like here?',
          ne: 'धेरै धन्यवाद! यहाँ सुरुको काम सिकाइ (Einarbeitung) को सामान्य हप्ता कस्तो हुन्छ?',
          focus: ['Einarbeitung'],
        },
        {
          id: 'd1-3',
          speaker: 'schmidt',
          de: 'Zwei Wochen lang zeigen wir Ihnen alles. Der Stundenlohn liegt bei sechzehn Euro brutto.',
          en: 'For two weeks we\'ll show you everything. The hourly pay is sixteen euros gross.',
          ne: 'दुई हप्तासम्म हामी तपाईंलाई सबै कुरा सिकाउँछौँ। घण्टाको तलब १६ युरो Brutto (करअघि) हुन्छ।',
          focus: ['Stundenlohn', 'brutto'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Verstanden! Wie lang ist die Probezeit, und wie viele Urlaubstage gibt es?',
          en: 'Got it! How long is the probation period, and how many vacation days are there?',
          ne: 'बुझेँ! Probezeit कति महिनाको हुन्छ, अनि वर्षमा कति दिन बिदा (Urlaubstage) पाइन्छ?',
          focus: ['Probezeit', 'Urlaubstage'],
        },
        {
          id: 'd1-5',
          speaker: 'schmidt',
          de: 'Drei Monate Probezeit und dreißig Urlaubstage, anteilig für Ihre Stunden. Passt das?',
          en: 'Three months probation and thirty vacation days, pro-rated for your hours. Does that work?',
          ne: 'तीन महिना Probezeit र तपाईंको कामको घण्टाअनुसार अनुपातमा ३० दिन बिदा। ठिक छ?',
          focus: ['Drei Monate Probezeit'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Darf ich mir das bis Donnerstag in Ruhe anschauen? Wäre beim Stundenlohn noch Spielraum?',
          en: 'May I read through the contract calmly until Thursday? Is there any wiggle room on hourly pay?',
          ne: 'के म बिहीबारसम्म सम्झौता आरामले पढ्न पाउँछु? अनि घण्टाको दरमा अलिकति मिल्ने ठाउँ होला?',
          focus: ['in Ruhe anschauen', 'Spielraum'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Day One onboarding & switching from Sie to du',
        ne: 'कामको पहिलो दिन र Sie बाट du मा जाने',
      },
      setting: {
        en: '9:00 a.m. Monday, Lakshmi\'s new desk with team lead Tobias — explicit "Sie -> du" moment.',
        ne: 'सोमबार बिहान ९ बजे, लक्ष्मीको नयाँ डेस्कमा टिम लिड तोबियाससँग — Sie बाट du मा जाने क्षण।',
      },
      register: 'informal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Herzlich willkommen, Frau Shrestha! Bei uns duzen sich alle — ich bin Tobias!',
          en: 'Warm welcome, Ms. Shrestha! Everyone uses "du" here — I\'m Tobias!',
          ne: 'हार्दिक स्वागत छ, फ्राउ श्रेष्ठ! हाम्रो टिममा सबैले "du" भन्छन् — म तोबियास!',
          focus: ['duzen sich alle'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Sehr gern, ich bin Lakshmi! Danke für die super nette Begrüßung.',
          en: 'Gladly, I\'m Lakshmi! Thanks for the super warm welcome.',
          ne: 'खुसीसाथ, म लक्ष्मी! यति मिठो स्वागतको लागि धन्यवाद।',
          focus: ['Sehr gern, ich bin Lakshmi'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Hier ist dein Laptop. Komm erst mal entspannt an, kein Stress am ersten Tag!',
          en: 'Here\'s your laptop. Take your time settling in — no pressure on Day One!',
          ne: 'ल यो तिम्रो ल्यापटप। पहिले आरामले सब हेर — पहिलो दिन कुनै हतार छैन!',
          focus: ['kein Stress'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Kurze Frage zum Einstieg: Wen frag ich am besten, wenn mein Zugang hakt?',
          spoken: 'Kurze Frage: Wen frag ich am besten, wenn mein Login hakt?',
          en: 'Quick starter question: Who\'s best to ask if my login acts up?',
          ne: 'सुरुमै एउटा सानो प्रश्न: मेरो लगइन अड्कियो भने कसलाई सोध्दा ठिक हुन्छ?',
          focus: ['Zugang hakt'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Einfach mich oder Lena drüben — wir helfen dir sofort weiter.',
          en: 'Just ask me or Lena over there — we\'ll get you sorted right away.',
          ne: 'सीधै मलाई वा उताकी लेनालाई भन — हामी तुरुन्तै मिलाइदिन्छौँ।',
          focus: ['sofort weiter'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Perfekt, ich meld mich, sobald alles läuft — ich freu mich aufs Team!',
          en: 'Awesome, I\'ll ping you once everything\'s up — excited to join the team!',
          ne: 'एकदम ठिक, सब चलेपछि म्यासेज गर्छु — यो टिममा जोडिन पाउँदा एकदम खुसी छु!',
          focus: ['freu mich aufs Team'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Quick Day-1 team intro & Steuerklasse 1 chat',
        ne: 'पहिलो दिनको टिम परिचय र कर (Steuerklasse 1) को गफ',
      },
      setting: {
        en: '10:30 a.m., meeting colleague Lena by the desks — warm "du".',
        ne: 'बिहान १०:३० बजे, डेस्कनजिकै सहकर्मी लेनासँग चिनजान — सहज "du"।',
      },
      register: 'informal',
      scene: 'self-intro-handshake',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lena',
          de: 'Moin! Du bist bestimmt Lakshmi, unsere neue Werkstudentin — ich bin Lena!',
          en: 'Hey! You must be Lakshmi, our new working student — I\'m Lena!',
          ne: 'हाई! तिमी पक्कै हाम्रो नयाँ Werkstudentin लक्ष्मी हौ — म लेना!',
          focus: ['Moin', 'Werkstudentin'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Hi Lena, freut mich! Genau, ich starte heute und arbeite dienstags und donnerstags.',
          en: 'Hi Lena, nice to meet you! Yep, starting today and working Tuesdays and Thursdays.',
          ne: 'हाई लेना, भेटेर खुसी लाग्यो! हो, आजै सुरु गरेँ — मंगलबार र बिहीबार आउँछु।',
          focus: ['starte heute'],
        },
        {
          id: 'd3-3',
          speaker: 'lena',
          de: 'Mega! Hast du alle Unterlagen für die Lohnabrechnung schon abgegeben?',
          en: 'Awesome! Did you hand in all your paperwork for payroll already?',
          ne: 'गजब! तलब खाताको लागि सबै कागज बुझाइसक्यौ?',
          focus: ['Lohnabrechnung'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ja, Steuer-ID und Krankenkasse! Bei Steuerklasse eins bleibt netto zum Glück gut was übrig.',
          en: 'Yes, tax ID and health insurance! On tax class 1, thankfully a nice amount stays net.',
          ne: 'हो, Steuer-ID र स्वास्थ्य बिमाको विवरण बुझाएँ! कर वर्ग १ मा धन्न हातमा राम्रै Netto पर्छ।',
          focus: ['Steuerklasse eins', 'netto'],
        },
        {
          id: 'd3-5',
          speaker: 'lena',
          de: 'Total! Komm mittags gern mit in die Kantine — dann lernst du alle kennen.',
          en: 'Totally! Feel free to join us at lunch — you\'ll meet everyone there.',
          ne: 'पक्का! दिउँसो खाजा खान सँगै हिँड है — त्यहाँ सबैसँग चिनजान भइहाल्छ।',
          focus: ['lernst du alle kennen'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Voll gern! Ich frag dich gleich noch kurz, wo unsere Team-Ordner liegen.',
          en: 'Would love to! I\'ll also ask you in a bit where our team folders are.',
          ne: 'अवश्य! एकछिनमा तिमीलाई हाम्रो टिम फोल्डर कहाँ छ भनेर पनि सोध्छु है।',
          focus: ['Team-Ordner'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-28-p-1',
      de: 'Wie sieht eine typische Woche in der Einarbeitung bei Ihnen aus?',
      register: 'formal',
      en: 'What does a typical onboarding week look like at your company?',
      ne: 'तपाईंकोमा सुरुको काम सिकाइ (Einarbeitung) को हप्ता कस्तो हुन्छ?',
      note: {
        en: 'One of the smartest end-of-interview questions — shows you\'re already picturing yourself succeeding.',
        ne: 'इन्टरभ्यूको अन्त्यमा सोध्न मिल्ने उत्कृष्ट प्रश्न — यसले तपाईं कामप्रति गम्भीर देखिनुहुन्छ।',
      },
    },
    {
      id: 'sf-28-p-2',
      de: 'Woran merken Sie nach drei Monaten, dass ich einen richtig guten Job mache?',
      register: 'formal',
      en: 'After three months, how will you know I\'m doing a really good job?',
      ne: 'तीन महिनापछि मैले राम्रो काम गरेँ भनेर तपाईं कसरी मूल्याङ्कन गर्नुहुन्छ?',
      note: {
        en: 'German managers love clear expectations — this question stands out immediately.',
        ne: 'जर्मन म्यानेजरलाई स्पष्ट लक्ष्य मन पर्छ — यो प्रश्नले तुरुन्तै राम्रो छाप छोड्छ।',
      },
    },
    {
      id: 'sf-28-p-3',
      de: 'Vielen Dank für das Angebot! Darf ich mir den Vertrag bis morgen in Ruhe durchlesen?',
      register: 'formal',
      en: 'Thank you for the offer! May I read through the contract calmly until tomorrow?',
      ne: 'अफरको लागि धेरै धन्यवाद! के म भोलिसम्म सम्झौता आरामले पढ्न पाउँछु?',
      note: {
        en: 'NEVER feel pressured to sign on the spot — asking for 24–48 hours is 100% standard in Germany.',
        ne: 'तुरुन्तै सही गर्ने दबाब नलिनुहोस् — १–२ दिन समय मागेर पढ्नु जर्मनीमा एकदम सामान्य हो।',
      },
    },
    {
      id: 'sf-28-p-4',
      de: 'Wäre beim Stundenlohn oder bei den Arbeitszeiten noch etwas Spielraum?',
      register: 'formal',
      en: 'Would there still be a little flexibility on the hourly wage or working hours?',
      ne: 'के घण्टाको तलब वा कामको समयमा अलिकति लचकता (Spielraum) होला?',
      note: {
        en: '"Spielraum" (wiggle room) lets you negotiate politely without sounding pushy.',
        ne: '"Spielraum" शब्द प्रयोग गर्दा नरिसाई र सभ्य तरिकाले तलब/समयबारे कुरा गर्न मिल्छ।',
      },
    },
    {
      id: 'sf-28-p-5',
      de: 'Reden wir von Brutto oder Netto? Und wie viele Urlaubstage gibt\'s?',
      register: 'neutral',
      en: 'Are we talking gross or net? And how many vacation days are included?',
      ne: 'हामी Brutto (करअघि) को कुरा गर्दै छौँ कि Netto (हातमा आउने)? अनि बिदा कति दिन हुन्छ?',
      note: {
        en: 'German contracts ALWAYS list Brutto — use a free "Brutto-Netto-Rechner" online before signing.',
        ne: 'जर्मन सम्झौतामा सधैँ Brutto लेखिन्छ — सही गर्नुअघि अनलाइन Brutto-Netto क्यालकुलेटरमा हेर्नुहोस्।',
      },
    },
    {
      id: 'sf-28-p-6',
      de: 'Wir sind hier alle per Du, wenn das für dich okay ist!',
      register: 'informal',
      en: 'We all use "du" here, if that\'s okay with you!',
      ne: 'तिमीलाई ठिक लाग्छ भने यहाँ हामी सबै "du" भन्छौँ!',
      note: {
        en: 'Once a senior colleague says this, reply warmly: "Sehr gern, ich bin Lakshmi!" and stick to "du".',
        ne: 'सिनियरले यसो भनेपछि मुसुक्क "Sehr gern, ich bin Lakshmi!" भनेर स्वीकार्नुहोस् र त्यसपछि "du" नै बोल्नुहोस्।',
      },
    },
    {
      id: 'sf-28-p-7',
      de: 'Sollen wir uns duzen?',
      spoken: 'Wollen wir uns duzen?',
      register: 'neutral',
      en: 'Should we switch to "du"?',
      ne: 'के हामी "du" भनेर बोलौँ?',
      note: {
        en: 'Wait for the senior/older person at work to ask this first; among fellow students, "du" is instant.',
        ne: 'अफिसमा सिनियर वा उमेरले ठूलाले यो प्रस्ताव गर्नुहुन्छ; विद्यार्थीबीच भने सुरुमै "du" चल्छ।',
      },
    },
    {
      id: 'sf-28-p-8',
      de: 'Bei uns im Team siezen wir nur externe Kundinnen und Kunden.',
      register: 'neutral',
      en: 'On our team we only use "Sie" with external clients.',
      ne: 'हाम्रो टिममा बाहिरका ग्राहकसँग मात्र "Sie" बोल्छौँ।',
      note: {
        en: 'Very common modern setup: "du" internally, "Sie" with outside clients and partners.',
        ne: 'आधुनिक जर्मन अफिसको सामान्य चलन: भित्र साथीभाइसँग "du", बाहिरका ग्राहकसँग "Sie"।',
      },
    },
    {
      id: 'sf-28-p-9',
      de: 'Kurze Frage zum Einstieg: Wen frag ich am besten, wenn mein Login hakt?',
      register: 'informal',
      en: 'Quick starter question: Who\'s best to ask if my login isn\'t working?',
      ne: 'सुरुमै सानो प्रश्न: मेरो लगइन नचले कसलाई सोध्दा राम्रो हुन्छ?',
      note: {
        en: 'Asking early on Day 1 shows initiative and prevents sitting stuck for hours.',
        ne: 'पहिलो दिन नै नडराई सोध्दा समय बच्छ र काम सिक्ने उत्साह देखिन्छ।',
      },
    },
    {
      id: 'sf-28-p-10',
      de: 'Wie lang ist die Probezeit, und gilt die gesetzliche Kündigungsfrist?',
      register: 'formal',
      en: 'How long is the probation period, and does the statutory notice period apply?',
      ne: 'Probezeit कति समयको हो, अनि सामान्य छोड्ने सूचना म्याद लागु हुन्छ?',
      note: {
        en: 'In Germany Probezeit is usually 3–6 months, with a 2-week notice period on both sides.',
        ne: 'जर्मनीमा Probezeit प्रायः ३–६ महिनाको हुन्छ, जसमा दुवै पक्षले २ हप्ताको सूचनामा छोड्न मिल्छ।',
      },
    },
    {
      id: 'sf-28-p-11',
      de: 'Hi zusammen, ich bin Lakshmi und starte heute als neue Werkstudentin!',
      register: 'informal',
      en: 'Hi everyone, I\'m Lakshmi and I\'m starting today as the new working student!',
      ne: 'नमस्ते सबैलाई, म लक्ष्मी हुँ र आजदेखि नयाँ Werkstudentin भएर सुरु गर्दै छु!',
      note: {
        en: 'Short, warm, and upbeat — perfect for your first team standup or kitchen intro.',
        ne: 'पहिलो दिन टिम मिटिङ वा किचनमा परिचय दिनका लागि छोटो र मिठो वाक्य।',
      },
    },
    {
      id: 'sf-28-p-12',
      de: 'Mein Zugang klemmt noch — weißt du, wer mir da kurz helfen kann?',
      register: 'informal',
      en: 'My login is still stuck — do you know who can help me with that real quick?',
      ne: 'मेरो खाता अझै खुलेको छैन — यसमा कसले सघाउन सक्छ थाहा छ?',
      note: {
        en: '"klemmt" / "hakt" are the everyday German words for tech glitches ("stuck/acting up").',
        ne: 'टेक्निकल कुरा अड्किँदा जर्मनमा "klemmt" वा "hakt" धेरै बोलिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'Brutto vs. Netto: why your German paycheck looks smaller than the contract',
        ne: 'Brutto र Netto: सम्झौताको भन्दा हातमा आउने तलब किन फरक हुन्छ?',
      },
      body: {
        en: 'German job offers ALWAYS state Brutto (before taxes, pension, and health insurance). What lands in your bank account is Netto. Most single students fall into Steuerklasse 1 — and Werkstudent jobs have lower social-security deductions than regular full-time roles!',
        ne: 'जर्मन सम्झौतामा सधैँ Brutto (कर र बिमा काटिनुअघिको रकम) लेखिन्छ। बैंक खातामा आउने रकमलाई Netto भनिन्छ। अविवाहित विद्यार्थी प्रायः Steuerklasse 1 मा पर्छन् र Werkstudent मा कटौती कम हुन्छ।',
      },
      examples: [
        { de: 'Der Stundenlohn beträgt sechzehn Euro brutto.', en: 'The hourly wage is sixteen euros gross (in the contract).', ne: 'सम्झौतामा घण्टाको तलब १६ युरो Brutto हुन्छ।' },
        { de: 'Netto ist das, was am Monatsende wirklich aufs Konto kommt.', en: 'Net is what actually lands in your bank account at the end of the month.', ne: 'महिनाको अन्त्यमा बैंक खातामा साँच्चै आउने रकम Netto हो।' },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'The workplace "Sie -> du" rule — wait for the green light, then switch fully!',
        ne: 'अफिसमा Sie बाट du मा जाने नियम — सिनियरको सङ्केत कुर्नुहोस्!',
      },
      body: {
        en: 'Just like switching from तपाईं to तिमी in Nepali, you don\'t jump into "du" with a boss or older coworker on your own. Wait for the senior person to say "Sollen wir uns duzen?" or "Bei uns sind alle per Du!" — then smile, say "Sehr gern, ich bin Lakshmi!", and switch completely without slipping back to Sie.',
        ne: 'नेपालीमा तपाईंबाट तिमीमा आफैँ नझरेजस्तै जर्मन अफिसमा पनि सिनियरले "Sollen wir uns duzen?" वा "Bei uns duzen sich alle!" नभनेसम्म "Sie" नै बोल्नुहोस्। उहाँले भन्नासाथ मुसुक्क हाँसेर स्वीकार्नुहोस् र त्यसपछि ढुक्कले "du" बोल्नुहोस्।',
      },
      examples: [
        { de: 'Ja, sehr gern — ich bin Lakshmi!', en: 'Yes, gladly — I\'m Lakshmi!', ne: 'हजुर, खुसीसाथ — म लक्ष्मी!' },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Always check these 4 things before signing a German Arbeitsvertrag',
        ne: 'सम्झौतामा सही गर्नुअघि यी ४ कुरा सधैँ हेर्नुहोस्',
      },
      body: {
        en: 'Germans respect careful readers. Taking a contract home for a day to check hours, Brutto pay, Probezeit (usually 3–6 months), and paid Urlaubstage (minimum 20 days for a 5-day week, often 25–30) looks super professional.',
        ne: 'जर्मनीमा कागज नपढी सही गर्नुभन्दा घर लगेर ध्यानले पढ्नु राम्रो मानिन्छ। कामको घण्टा, Brutto तलब, Probezeit (प्रायः ३–६ महिना) र तलबसहितको बिदा (Urlaubstage) सधैँ पक्का गर्नुहोस्।',
      },
      table: {
        caption: {
          en: '4 contract essentials at a glance',
          ne: 'सम्झौताका ४ मुख्य बुँदा',
        },
        head: ['Term', 'What to check'],
        rows: [
          ['Arbeitszeit', 'Weekly hours (max 20 hrs/wk during semester for Werkstudis)'],
          ['Gehalt / Stundenlohn', 'Brutto amount + payment date'],
          ['Probezeit', 'Length (often 3–6 months) & notice period'],
          ['Urlaubstage', 'Paid vacation days per year (pro-rated for part-time)'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Wie hoch ist mein monatliches Gehalt?',
      spoken: 'Reden wir von Brutto oder Netto? Und wie viele Urlaubstage gibt\'s?',
      note: {
        en: 'German job offers ALWAYS quote Brutto (pre-tax) — Netto is what lands in your bank account.',
        ne: 'जर्मन अफरमा सधैँ Brutto (करअघि) भनिन्छ — खातामा आउने चाहिँ Netto हो।',
      },
    },
    {
      textbook: 'Könnten wir künftig die informelle Anrede verwenden?',
      spoken: 'Bei uns sind alle per Du — sollen wir uns duzen?',
      note: {
        en: 'In German workplaces, the more senior person offers "das Du" — wait for their green light, then accept warmly!',
        ne: 'अफिसमा सिनियरले "das Du" प्रस्ताव गर्नुहुन्छ — सङ्केत पाएपछि खुसीसाथ स्वीकार्नुहोस्!',
      },
    },
    {
      textbook: 'Ich benötige Unterstützung bei der technischen Einrichtung.',
      spoken: 'Mein Zugang klemmt noch — weißt du, wer mir da kurz helfen kann?',
      note: {
        en: 'Asking early on Day 1 shows initiative, not weakness.',
        ne: 'पहिलो दिनमै अड्किएको कुरा सोध्दा काम सिक्ने तत्परता देखिन्छ, कमजोरी होइन।',
      },
    },
    {
      textbook: 'Ich werde den Vertrag umgehend prüfen.',
      spoken: 'Darf ich mir das bis Donnerstag in Ruhe anschauen?',
      note: {
        en: 'Warm, calm, and completely expected in Germany before signing anything.',
        ne: 'हतार नगरी "in Ruhe anschauen" भन्नु जर्मनीमा एकदमै सामान्य र सभ्य तरिका हो।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-28-v-1',
      de: 'Arbeitsvertrag',
      article: 'der',
      plural: 'die Arbeitsverträge',
      pos: 'noun',
      en: 'employment contract',
      ne: 'कामको सम्झौता पत्र',
      example: {
        de: 'Ich lese mir den Arbeitsvertrag vor der Unterschrift genau durch.',
        en: 'I read the employment contract carefully before signing.',
        ne: 'सही गर्नुअघि म कामको सम्झौता पत्र ध्यानले पढ्छु।',
      },
    },
    {
      id: 'sf-28-v-2',
      de: 'Gehalt',
      article: 'das',
      plural: 'die Gehälter',
      pos: 'noun',
      en: 'monthly salary',
      ne: 'मासिक तलब',
      example: {
        de: 'Das Gehalt wird immer am letzten Werktag überwiesen.',
        en: 'The salary is always transferred on the last working day.',
        ne: 'तलब सधैँ महिनाको अन्तिम कामको दिन खातामा आउँछ।',
      },
    },
    {
      id: 'sf-28-v-3',
      de: 'Stundenlohn',
      article: 'der',
      plural: 'die Stundenlöhne',
      pos: 'noun',
      en: 'hourly wage',
      ne: 'घण्टाको तलब',
      example: {
        de: 'Als Werkstudentin bekomme ich einen fairen Stundenlohn.',
        en: 'As a working student I receive a fair hourly wage.',
        ne: 'Werkstudentin को रूपमा मैले राम्रो घण्टाको तलब पाउँछु।',
      },
    },
    {
      id: 'sf-28-v-4',
      de: 'brutto',
      pos: 'adv',
      en: 'gross (before taxes & deductions)',
      ne: 'कर र बिमा काटिनुअघि (Brutto)',
      example: {
        de: 'Im Vertrag steht das Gehalt immer brutto.',
        en: 'In the contract the salary is always listed gross.',
        ne: 'सम्झौतामा तलब सधैँ करअघिको (Brutto) लेखिन्छ।',
      },
    },
    {
      id: 'sf-28-v-5',
      de: 'netto',
      pos: 'adv',
      en: 'net (take-home pay after taxes)',
      ne: 'कर काटिएपछि हातमा आउने (Netto)',
      example: {
        de: 'Wie viel bleibt davon am Ende netto übrig?',
        en: 'How much of that is left net at the end?',
        ne: 'त्यसबाट अन्त्यमा हातमा कति Netto बाँकी रहन्छ?',
      },
    },
    {
      id: 'sf-28-v-6',
      de: 'Probezeit',
      article: 'die',
      plural: 'die Probezeiten',
      pos: 'noun',
      en: 'probation period',
      ne: 'परीक्षण अवधि (Probezeit)',
      example: {
        de: 'Die Probezeit dauert bei den meisten Jobs drei bis sechs Monate.',
        en: 'The probation period lasts three to six months at most jobs.',
        ne: 'धेरैजसो काममा परीक्षण अवधि ३ देखि ६ महिनाको हुन्छ।',
      },
    },
    {
      id: 'sf-28-v-7',
      de: 'Urlaubstag',
      article: 'der',
      plural: 'die Urlaubstage',
      pos: 'noun',
      en: 'paid vacation day',
      ne: 'तलबसहितको बिदाको दिन',
      example: {
        de: 'Auch Werkstudentinnen haben Anspruch auf bezahlte Urlaubstage.',
        en: 'Working students are also entitled to paid vacation days.',
        ne: 'Werkstudent हरूले पनि तलबसहितको बिदा पाउँछन्।',
      },
    },
    {
      id: 'sf-28-v-8',
      de: 'Einarbeitung',
      article: 'die',
      plural: 'die Einarbeitungen',
      pos: 'noun',
      en: 'onboarding / job training',
      ne: 'सुरुको काम सिकाइ',
      example: {
        de: 'Eine gute Einarbeitung macht den Start im neuen Team viel leichter.',
        en: 'Good onboarding makes starting on a new team much easier.',
        ne: 'सुरुमा राम्रोसँग काम सिकाउँदा नयाँ टिममा भिज्न धेरै सजिलो हुन्छ।',
      },
    },
    {
      id: 'sf-28-v-9',
      de: 'Spielraum',
      article: 'der',
      plural: 'die Spielräume',
      pos: 'noun',
      en: 'room to negotiate / flexibility',
      ne: 'मिल्ने ठाउँ / लचकता',
      example: {
        de: 'Bei den Arbeitszeiten gibt es zum Glück viel Spielraum.',
        en: 'Thankfully there\'s lots of flexibility with working hours.',
        ne: 'काम गर्ने समयमा धन्न धेरै लचकता छ।',
      },
    },
    {
      id: 'sf-28-v-10',
      de: 'Zugang',
      article: 'der',
      plural: 'die Zugänge',
      pos: 'noun',
      en: 'account login / access',
      ne: 'लगइन / पहुँच',
      example: {
        de: 'Mein Zugang zum Firmen-Mailkonto funktioniert jetzt einwandfrei.',
        en: 'My access to the company email account works smoothly now.',
        ne: 'कम्पनीको इमेल लगइन अहिले मजाले चल्दै छ।',
      },
    },
    {
      id: 'sf-28-v-11',
      de: 'duzen',
      pos: 'verb',
      en: 'to address someone with informal "du"',
      ne: '"du" (तिमी) भनेर बोल्नु',
      example: {
        de: 'In unserem Büro duzen sogar alle die Chefin.',
        en: 'In our office everyone even uses "du" with the boss.',
        ne: 'हाम्रो अफिसमा त बोससँग पनि सबैले "du" नै बोल्छन्।',
      },
    },
    {
      id: 'sf-28-v-12',
      de: 'siezen',
      pos: 'verb',
      en: 'to address someone with formal "Sie"',
      ne: '"Sie" (तपाईं) भनेर बोल्नु',
      example: {
        de: 'Im Vorstellungsgespräch sieze ich erst mal, bis mir das Du angeboten wird.',
        en: 'In an interview I use "Sie" first until "du" is offered to me.',
        ne: 'इन्टरभ्यूमा उताबाट प्रस्ताव नआएसम्म म पहिले "Sie" नै बोल्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt sends you the job offer and asks if you want to sign right away. Ask calmly for a day to read it.',
        ne: 'हेर श्मिटले अफर पठाएर अहिले नै सही गर्ने हो सोध्छन्। भोलिसम्म आरामले पढ्न समय माग्नुहोस्।',
      },
      cue: { de: 'Hier ist der Arbeitsvertrag — möchten Sie ihn gleich unterschreiben?', speaker: 'schmidt' },
      model: { de: 'Vielen Dank für das Angebot! Darf ich mir den Vertrag bis morgen in Ruhe durchlesen?', speaker: 'lakshmi' },
      explain: {
        en: 'Grateful, calm, and completely standard in Germany.',
        ne: 'धन्यवाद दिँदै १ दिन पढ्ने समय माग्नु जर्मनीमा एकदमै सामान्य र राम्रो बानी हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You want to check politely if there\'s any flexibility on the hourly pay or schedule. Ask Herr Schmidt.',
        ne: 'घण्टाको तलब वा समयमा अलि लचकता छ कि भनेर हेर श्मिटलाई सभ्य तरिकाले सोध्नुहोस्।',
      },
      cue: { de: 'Haben Sie noch Fragen zu den Konditionen im Vertrag?', speaker: 'schmidt' },
      model: { de: 'Ja, wäre beim Stundenlohn oder bei den Arbeitszeiten noch etwas Spielraum?', speaker: 'lakshmi' },
      explain: {
        en: 'Konjunktiv II ("Wäre...") + "Spielraum" makes negotiating feel relaxed and respectful.',
        ne: '"Wäre..." र "Spielraum" ले मोलमोलाइ होइन, सभ्य कुराकानीजस्तो बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'On Day One, team lead Tobias welcomes you and offers "das Du". Accept warmly with your first name.',
        ne: 'पहिलो दिन तोबियासले "du" बोल्ने प्रस्ताव गर्छन्। मुसुक्क स्वीकारेर आफ्नो नाम भन्नुहोस्।',
      },
      cue: { de: 'Willkommen im Team, Frau Shrestha! Bei uns sind alle per Du — ich bin Tobias!', speaker: 'tobias' },
      model: { de: 'Sehr gern, ich bin Lakshmi! Freut mich riesig, hier zu starten.', speaker: 'lakshmi' },
      explain: {
        en: 'Accepting immediately with your first name locks in the friendly tone cleanly.',
        ne: 'पहिलो नाम लिएर तुरुन्त स्वीकार्दा कामको वातावरण सुरुमै न्यानो बन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your work email login isn\'t working on your first morning. Ask Tobias casually who can help.',
        ne: 'पहिलो दिन बिहान अफिसको लगइन चलेन। कसले सघाउन सक्छ भनेर तोबियासलाई सोध्नुहोस्।',
      },
      cue: { de: 'Na, kommst du mit dem neuen Laptop schon klar?', speaker: 'tobias' },
      model: { de: 'Fast! Mein Zugang klemmt noch — weißt du, wer mir da kurz helfen kann?', speaker: 'lakshmi' },
      explain: {
        en: 'Short, proactive, and zero awkwardness.',
        ne: 'छोटो र सिधा — अड्किएर बस्नुभन्दा तुरुन्त सोध्दा राम्रो देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'At the end of an interview, Frau Weber asks if you have any questions. Ask what onboarding looks like.',
        ne: 'इन्टरभ्यूको अन्त्यमा फ्राउ वेबरले केही प्रश्न छ सोध्छिन्। सुरुको काम सिकाइ कस्तो हुन्छ सोध्नुहोस्।',
      },
      cue: { de: 'Von unserer Seite war\'s das — haben Sie noch Fragen an uns?', speaker: 'weber' },
      model: { de: 'Ja, gern! Wie sieht eine typische Woche in der Einarbeitung bei Ihnen aus?', speaker: 'lakshmi' },
      explain: {
        en: 'Thoughtful, practical, and makes the interviewer picture you already on the team.',
        ne: 'व्यावहारिक प्रश्न — यसले तपाईं पहिले नै टिममा काम गर्ने सोच बनाइसक्नुभएको देखाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Say the warm Sie-to-du reply aloud twice ("Sehr gern, ich bin Lakshmi!") and practice asking politely for time to read a contract ("Darf ich mir den Vertrag bis morgen in Ruhe durchlesen?").',
    ne: 'Sie बाट du स्वीकार्ने वाक्य ("Sehr gern, ich bin Lakshmi!") र सम्झौता पढ्न समय माग्ने वाक्य ("Darf ich mir den Vertrag bis morgen in Ruhe durchlesen?") दुईपटक ठूलो स्वरले अभ्यास गर्नुहोस्।',
  },
};
