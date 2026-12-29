// Part II · Chapter 21 — Beim Hausarzt, Krankenkasse & AU
export default {
  id: 'sf-21',
  level: 'II',
  unit: 'wohnen-gesundheit-aemter',
  status: 'ready',
  scene: 'doctor-clinic',
  title: {
    de: 'Beim Hausarzt, Krankenkasse & AU',
    en: 'Doctors, Symptoms, Krankenkasse, AU & 116 117',
    ne: 'डाक्टर, लक्षण, स्वास्थ्य बिमा र बिदा पुर्जी (AU)',
  },

  canDo: [
    {
      en: 'Call a German Hausarzt practice, state your Krankenkasse, and book an acute slot.',
      ne: 'जर्मन डाक्टरको क्लिनिकमा फोन गरेर आफ्नो बिमा बताउन र आजैको समय लिन सक्छु।',
    },
    {
      en: 'Describe how long symptoms have lasted, what kind of pain you feel, and ask for an eAU or specialist referral.',
      ne: 'लक्षण कहिलेदेखि छ र दुखाइ कस्तो छ भनेर स्पष्ट भन्न अनि eAU वा विशेषज्ञको पुर्जी माग्न सक्छु।',
    },
    {
      en: 'Signal discomfort in the dentist chair and know when to call 116 117 instead of the ER.',
      ne: 'दाँतको डाक्टरकहाँ दुखेमा तुरुन्त रोक्न भन्न र विकएन्डमा ११६ ११७ कहिले फोन गर्ने थाहा पाउन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi wakes up with a fever and a dull ache in her back in Köln, so she calls a local Hausarzt with her statutory Krankenkasse card ready. Later she learns how digital sick notes (eAU), dentist pain signals, and Germany\'s 116 117 hotline work in real life.',
    ne: 'कोलोनमा बिहानै लक्ष्मीलाई ज्वरो आउँछ र ढाड हल्का दुख्छ, त्यसैले उनी आफ्नो स्वास्थ्य बिमा कार्ड तयार पारेर नजिकैको डाक्टरलाई फोन गर्छिन्। यही क्रममा उनी डिजिटल बिदा पुर्जी (eAU), दाँतको डाक्टरकहाँ दुखेको इसारा र ११६ ११७ सेवाबारे सिक्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Booking a doctor\'s visit & insurance check',
        ne: 'डाक्टरको अपोइन्टमेन्ट र बिमा कार्ड',
      },
      setting: {
        en: '8:15 a.m., calling a neighborhood Hausarztpraxis — formal "Sie".',
        ne: 'बिहान ८:१५ बजे, टोलको डाक्टर क्लिनिकमा फोन — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'phone-call',
      lines: [
        {
          id: 'd1-1',
          speaker: 'weber',
          de: 'Praxis Dr. Klein, Weber am Apparat. Guten Morgen!',
          en: 'Dr. Klein\'s practice, Weber speaking. Good morning!',
          ne: 'डा. क्लाइनको क्लिनिक, वेबर बोल्दै छु। गुड मर्निङ!',
          focus: ['Praxis Dr. Klein'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Guten Morgen! Ich bin gesetzlich versichert — nehmen Sie noch neue Patienten auf?',
          spoken: 'Hallo, ich bin bei der TK — nehmen Sie noch neue Patienten?',
          en: 'Good morning! I have statutory insurance — are you taking new patients?',
          ne: 'गुड मर्निङ! मसँग सरकारी स्वास्थ्य बिमा छ — नयाँ बिरामी लिनुहुन्छ?',
          focus: ['gesetzlich versichert', 'neue Patienten'],
        },
        {
          id: 'd1-3',
          speaker: 'weber',
          de: 'Für akute Beschwerden schon. Worum geht es denn heute?',
          en: 'For urgent symptoms, yes. What brings you in today?',
          ne: 'अहिलेकै अचानक समस्या हो भने हुन्छ। आज के भएको हो नि?',
          focus: ['akute Beschwerden'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Ich hab seit vorgestern Fieber und starke Kopfschmerzen.',
          en: 'I\'ve had a fever and a bad headache since the day before yesterday.',
          ne: 'अस्तिदेखि मलाई ज्वरो आएको छ अनि टाउको बेस्सरी दुखेको छ।',
          focus: ['seit vorgestern'],
        },
        {
          id: 'd1-5',
          speaker: 'weber',
          de: 'Kommen Sie um halb elf zur Akutsprechstunde. Versichertenkarte nicht vergessen!',
          en: 'Come at 10:30 for the acute walk-in slot. Don\'t forget your insurance card!',
          ne: 'साढे १० बजे अचानक बिरामी हेर्ने समयमा (Akutsprechstunde) आउनुहोस्। बिमा कार्ड नबिर्सनुहोस् है!',
          focus: ['Akutsprechstunde', 'Versichertenkarte'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Alles klar, vielen Dank! Ich bringe die Karte mit — bis halb elf!',
          en: 'Got it, thank you! I\'ll bring the card along — see you at 10:30!',
          ne: 'हस, धेरै धन्यवाद! म कार्ड लिएर आउँछु — साढे १० बजे भेटौँला!',
          focus: ['bringe die Karte mit'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Describing symptoms & getting an eAU sick note',
        ne: 'डा. क्लाइनलाई लक्षण बताउने र eAU लिने',
      },
      setting: {
        en: '10:40 a.m., in the exam room with Dr. Klein — formal "Sie".',
        ne: 'बिहान १०:४० बजे, डा. क्लाइनसँग चेकअप कोठामा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'doctor-clinic',
      lines: [
        {
          id: 'd2-1',
          speaker: 'klein',
          de: 'Guten Tag, Frau Shrestha! Was führt Sie heute her?',
          en: 'Hello, Ms. Shrestha! What brings you in today?',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! आज के समस्या लिएर आउनुभयो?',
          focus: ['Was führt Sie heute her?'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Seit Montag habe ich Fieber und so ein Ziehen im Rücken.',
          spoken: 'Seit Montag hab ich Fieber — und im Rücken so \'n Ziehen.',
          en: 'Since Monday I\'ve had a fever and a pulling ache in my back.',
          ne: 'सोमबारदेखि ज्वरो आएको छ अनि ढाडमा तानिएजस्तो दुखाइ छ।',
          focus: ['so ein Ziehen'],
        },
        {
          id: 'd2-3',
          speaker: 'klein',
          de: 'Ich untersuche Sie kurz. Ist der Schmerz eher stechend oder dumpf?',
          en: 'Let me examine you briefly. Is the pain more sharp or dull?',
          ne: 'म एकछिन जाँच्छु है। दुखाइ घोचेजस्तो छ कि भित्रभित्रै हल्का गहिरो छ?',
          focus: ['stechend oder dumpf'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Eher dumpf, besonders abends. Brauche ich eine Überweisung zum Facharzt?',
          en: 'More dull, especially in the evening. Do I need a referral to a specialist?',
          ne: 'भित्रभित्रै गहिरो खालको, खासगरी बेलुकातिर। विशेषज्ञ डाक्टरको लागि पुर्जी चाहिन्छ?',
          focus: ['Überweisung'],
        },
        {
          id: 'd2-5',
          speaker: 'klein',
          de: 'Erst mal nicht, das ist ein Virus. Ich schreibe Sie bis Freitag krank.',
          en: 'Not for now, it\'s a virus. I\'ll sign you off sick until Friday.',
          ne: 'अहिले पर्दैन, यो भाइरल हो। म तपाईंलाई शुक्रबारसम्म बिरामी बिदा लेखिदिन्छु।',
          focus: ['schreibe Sie bis Freitag krank'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Danke! Wird die eAU automatisch übermittelt oder brauche ich einen Zettel?',
          spoken: 'Danke! Geht die eAU direkt raus oder brauch ich \'nen Zettel?',
          en: 'Thanks! Does the eAU get sent automatically, or do I need a paper copy?',
          ne: 'धन्यवाद! eAU आफैँ अफिसमा जान्छ कि मलाई कागजको पुर्जी चाहिन्छ?',
          focus: ['eAU'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Dental comfort cues & 116 117 after-hours care',
        ne: 'दाँतको डाक्टर र विकएन्डमा ११६ ११७ सेवा',
      },
      setting: {
        en: 'At a dental check-up & asking about after-hours care — formal "Sie".',
        ne: 'दाँत जाँच्ने क्रममा र छुट्टीको दिनको सेवाबारे सोध्दा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'pharmacy-wellness',
      lines: [
        {
          id: 'd3-1',
          speaker: 'klein',
          de: 'Heben Sie einfach kurz die linke Hand, wenn etwas zieht, okay?',
          en: 'Just raise your left hand briefly if anything twinges, okay?',
          ne: 'केही चसक्क दुख्यो भने देब्रे हात अलि उठाउनुहोला है?',
          focus: ['wenn etwas zieht'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Moment, kurze Pause bitte — das zieht gerade ein bisschen!',
          spoken: 'Moment, das tut grad \'n bisschen weh!',
          en: 'Hold on, quick break please — that\'s twinging a bit right now!',
          ne: 'एकछिन, सानो ब्रेक प्लिज — अहिले अलिकति चसक्क दुख्यो!',
          focus: ['kurze Pause'],
        },
        {
          id: 'd3-3',
          speaker: 'klein',
          de: 'Kein Problem, ich warte kurz. Geht\'s gleich wieder?',
          en: 'No problem, I\'ll wait a second. Ready to continue in a moment?',
          ne: 'केही छैन, म एकछिन रोक्छु। एकछिनमा फेरि ठिक हुन्छ?',
          focus: ["Geht's gleich wieder?"],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Ja, danke! Und wen rufe ich an, wenn am Wochenende was ist?',
          en: 'Yes, thanks! And who do I call if something happens on the weekend?',
          ne: 'हुन्छ, धन्यवाद! अनि विकएन्डमा केही भयो भने कसलाई फोन गर्ने हो?',
          focus: ['am Wochenende'],
        },
        {
          id: 'd3-5',
          speaker: 'klein',
          de: 'Wenn\'s akut, aber nicht lebensbedrohlich ist: erst 116 117, nicht direkt in die Notaufnahme.',
          en: 'If it\'s urgent, not life-threatening: call 116 117 first — not straight to the ER.',
          ne: 'तुरुन्त हेर्नुपर्ने तर ज्यानलाई खतरा नभएको बेला पहिले ११६ ११७ — सिधै इमर्जेन्सी होइन।',
          focus: ['116 117', 'Notaufnahme'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Stimmt! Über 116 117 bekommt man auch ein Therapie-Erstgespräch, oder?',
          en: 'Right! You can also book a first therapy intake through 116 117, can\'t you?',
          ne: 'हो त नि! ११६ ११७ बाट थेरापीको पहिलो भेट (Erstgespräch) पनि मिल्छ, हैन?',
          focus: ['Erstgespräch'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-21-p-1',
      de: 'Guten Tag, ich bin gesetzlich versichert — nehmen Sie noch neue Patienten auf?',
      spoken: 'Hallo, ich bin bei der TK — nehmen Sie noch neue Patienten?',
      register: 'formal',
      en: 'Hello, I have statutory insurance — are you still taking new patients?',
      ne: 'नमस्ते, मसँग सरकारी स्वास्थ्य बिमा छ — नयाँ बिरामी लिनुहुन्छ?',
      note: {
        en: 'Always mention your insurance type right away; it saves back-and-forth on the phone.',
        ne: 'फोनमै सुरुमा आफ्नो बिमाको प्रकार भनिदिँदा कुरा छिटो मिल्छ।',
      },
    },
    {
      id: 'sf-21-p-2',
      de: 'Haben Sie heute noch einen Platz in der Akutsprechstunde?',
      register: 'formal',
      en: 'Do you still have a slot in today\'s acute walk-in hours?',
      ne: 'आज अचानक बिरामी हेर्ने समयमा (Akutsprechstunde) खाली ठाउँ छ कि?',
      note: {
        en: 'Most Hausarzt practices keep a short morning window for sudden illness.',
        ne: 'धेरैजसो डाक्टर क्लिनिकले बिहान अचानक बिरामी हुनेका लागि छुट्टै समय राखेका हुन्छन्।',
      },
    },
    {
      id: 'sf-21-p-3',
      de: 'Ich hab seit drei Tagen Fieber und starke Kopfschmerzen.',
      register: 'neutral',
      en: 'I\'ve had a fever and bad headaches for three days.',
      ne: 'तीन दिनदेखि मलाई ज्वरो र बेस्सरी टाउको दुखाइ छ।',
      note: {
        en: 'Always pair "seit + time" with the present tense in German ("hab seit...").',
        ne: 'जर्मनमा "seit" (कहिलेदेखि) सँग सधैं वर्तमान काल नै बोलिन्छ।',
      },
    },
    {
      id: 'sf-21-p-4',
      de: 'Der Schmerz ist eher stechend — so ein Ziehen.',
      register: 'neutral',
      en: 'The pain is more sharp — kind of a pulling ache.',
      ne: 'दुखाइ घोचेजस्तो छ — अलि तानिएजस्तो।',
      note: {
        en: 'Three pain words doctors love: stechend (sharp), dumpf (dull), and ein Ziehen (pulling/twinge).',
        ne: 'डाक्टरलाई दुखाइ बुझाउन यी तीन शब्द एकदम काम लाग्छन्: stechend (घोचेजस्तो), dumpf (भित्रभित्रै गहिरो) र ein Ziehen (तानिएजस्तो)।',
      },
    },
    {
      id: 'sf-21-p-5',
      de: 'Könnten Sie mir bitte eine Krankschreibung ausstellen?',
      spoken: 'Ich bräuchte \'ne AU für die Uni.',
      register: 'formal',
      en: 'Could you please issue me a sick note?',
      ne: 'कृपया मलाई बिरामी बिदाको पुर्जी बनाइदिनुहुन्छ?',
      note: {
        en: 'Say "Krankschreibung" or "AU" ("für die Uni" or "für die Arbeit") — everyone understands both immediately.',
        ne: 'दैनिक बोलीमा "Krankschreibung" वा "AU" ("für die Uni" वा "für die Arbeit") भन्दा सबैले तुरुन्त बुझ्छन्।',
      },
    },
    {
      id: 'sf-21-p-6',
      de: 'Wird die eAU automatisch übermittelt oder brauche ich einen Zettel?',
      register: 'formal',
      en: 'Is the digital sick note sent automatically, or do I need a paper slip?',
      ne: 'eAU आफैँ पठाइन्छ कि मलाई कागजको चिट चाहिन्छ?',
      note: {
        en: 'Employers fetch your eAU digitally; universities often still ask for a paper printout!',
        ne: 'अफिसले eAU अनलाइनबाटै लिन्छ, तर युनिभर्सिटीले अझै कागजको कपी माग्न सक्छ।',
      },
    },
    {
      id: 'sf-21-p-7',
      de: 'Brauche ich dafür eine Überweisung zum Facharzt?',
      register: 'formal',
      en: 'Do I need a referral to a specialist for that?',
      ne: 'यसको लागि विशेषज्ञ डाक्टरको रिफरल पुर्जी चाहिन्छ?',
      note: {
        en: 'A Hausarzt referral often helps you get a specialist appointment faster.',
        ne: 'हाउसआर्ज्टको रिफरल हुँदा विशेषज्ञ डाक्टरको समय अलि छिटो मिल्छ।',
      },
    },
    {
      id: 'sf-21-p-8',
      de: 'Moment, kurze Pause bitte — das zieht gerade ein bisschen!',
      spoken: 'Moment, das tut grad \'n bisschen weh!',
      register: 'neutral',
      en: 'Hold on, quick break please — that\'s twinging a bit!',
      ne: 'एकछिन रोक्नुहोस् न — अलिकति चसक्क दुख्यो!',
      note: {
        en: 'Short and direct in the dentist chair; you can also just raise your left hand.',
        ne: 'दाँतको कुर्सीमा छोटो र सीधा भन्नुहोस्, वा देब्रे हात उठाउनुहोस्।',
      },
    },
    {
      id: 'sf-21-p-9',
      de: 'Muss ich das Medikament vor oder nach dem Essen nehmen?',
      register: 'formal',
      en: 'Should I take the medication before or after eating?',
      ne: 'यो औषधि खाना खानुअघि खाने कि पछि?',
      note: {
        en: 'Simple, clear question to double-check dosage before leaving the room.',
        ne: 'कोठाबाट निस्कनुअघि औषधि खाने तरिका पक्का गर्न यो प्रश्न उपयोगी हुन्छ।',
      },
    },
    {
      id: 'sf-21-p-10',
      de: 'Am Wochenende lieber erst 116 117 anrufen statt direkt in die Notaufnahme.',
      register: 'neutral',
      en: 'On weekends, better call 116 117 first instead of heading straight to the ER.',
      ne: 'विकएन्डमा सिधै इमर्जेन्सी जानुभन्दा पहिले ११६ ११७ मा फोन गर्नु राम्रो।',
      note: {
        en: '116 117 is the free nationwide on-call doctor hotline (ärztlicher Bereitschaftsdienst).',
        ne: '११६ ११७ जर्मनीभरि निःशुल्क चल्ने डाक्टर परामर्श नम्बर हो।',
      },
    },
    {
      id: 'sf-21-p-11',
      de: 'Ich möchte gern ein Erstgespräch vereinbaren.',
      register: 'formal',
      en: 'I\'d like to book an initial intake session.',
      ne: 'म पहिलो परामर्श भेट (Erstgespräch) को समय लिन चाहन्छु।',
      note: {
        en: 'Used for psychotherapy intake via 116 117 or your university\'s psychosoziale Beratung.',
        ne: '११६ ११७ वा युनिभर्सिटीको परामर्श सेवाबाट मानसिक स्वास्थ्य भेट लिन यही भनिन्छ।',
      },
    },
    {
      id: 'sf-21-p-12',
      de: 'Ich bin gegen Penicillin allergisch.',
      register: 'neutral',
      en: 'I\'m allergic to penicillin.',
      ne: 'मलाई पेनिसिलिनको एलर्जी छ।',
      note: {
        en: 'Pattern: "Ich bin gegen [X] allergisch" — keep this ready at every clinic.',
        ne: '"Ich bin gegen [X] allergisch" — जुनसुकै क्लिनिकमा चाहिने वाक्य।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'Hausarzt first — Germany\'s healthcare front door',
        ne: 'जर्मनीमा पहिले Hausarzt कहाँ जाने चलन',
      },
      body: {
        en: 'In Germany, you usually see a general practitioner (Hausarzt / Hausärztin) first instead of walking straight into a hospital. Bring your statutory Krankenkasse chip card (like TK, AOK, or Barmer) every quarter. If you need a specialist, your Hausarzt gives you an Überweisung.',
        ne: 'जर्मनीमा सिधै अस्पताल जानुको सट्टा पहिले टोलको सामान्य डाक्टर (Hausarzt) कहाँ जाने चलन छ। हरेक तीन महिनामा एकपटक आफ्नो स्वास्थ्य बिमा कार्ड (TK, AOK आदि) अनिवार्य लैजानुपर्छ। विशेषज्ञ चाहिएमा यही डाक्टरले Überweisung दिन्छन्।',
      },
      examples: [
        {
          de: 'Ich bin bei der TK gesetzlich versichert.',
          en: 'I have statutory insurance with TK.',
          ne: 'मेरो TK मा सरकारी स्वास्थ्य बिमा छ।',
        },
        {
          de: 'Kann ich eine Überweisung zum Orthopäden bekommen?',
          en: 'Can I get a referral to an orthopedist?',
          ne: 'के म हड्डीको डाक्टरको लागि रिफरल पुर्जी पाउन सक्छु?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: '"Seit drei Tagen" uses the present tense — just like Nepali!',
        ne: '"Seit drei Tagen" मा वर्तमान काल — नेपालीजस्तै!',
      },
      body: {
        en: 'English forces "I have had a fever for three days", which trips people up in German. Nepali speakers have an instant shortcut: in Nepali you say "तीन दिनदेखि ज्वरो छ", and German works the exact same way — "Seit drei Tagen hab ich Fieber" (present tense!).',
        ne: 'अङ्ग्रेजीमा "have had" भन्नुपर्छ, तर नेपालीमा हामी "तीन दिनदेखि ज्वरो छ" भन्छौँ। जर्मन पनि ठ्याक्कै नेपालीजस्तै चल्छ — "Seit drei Tagen hab ich Fieber" मा सामान्य वर्तमान काल नै लाग्छ।',
      },
      examples: [
        {
          de: 'Seit vorgestern tut mir der Hals weh.',
          en: 'My throat has been hurting since two days ago.',
          ne: 'अस्तिदेखि मेरो घाँटी दुखेको छ।',
        },
        {
          de: 'Seit einer Woche schlafe ich schlecht.',
          en: 'I\'ve been sleeping badly for a week.',
          ne: 'एक हप्तादेखि मलाई राम्ररी निद्रा लागेको छैन।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'eAU for work vs. paper slip for university exams',
        ne: 'अफिसको लागि eAU, तर युनिभर्सिटीमा अझै कागज चाहिन सक्छ',
      },
      body: {
        en: 'For employers, German sick notes are digital (eAU): you simply call in sick and tell your manager the dates, and HR downloads it from your Krankenkasse. For a university exam, however, always ask the doctor for a printed Prüfungsunfähigkeitsbescheinigung or paper copy.',
        ne: 'जागिरमा अब डिजिटल बिदा पुर्जी (eAU) चल्छ — तपाईंले अफिसमा मिति मात्र खबर गरे पुग्छ। तर युनिभर्सिटीको परीक्षा छुट्दा अझै कागजको पुर्जी चाहिन सक्छ, त्यसैले डाक्टरलाई पहिल्यै सोधिराख्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Who to call when you need medical help in Germany',
          ne: 'जर्मनीमा बिरामी हुँदा कसलाई फोन गर्ने?',
        },
        head: ['Situation', 'Number / Place', 'When'],
        rows: [
          ['Fever, cold, AU', 'Hausarzt (Akutsprechstunde)', 'Weekday mornings'],
          ['Sick at night / weekend', '116 117 (Bereitschaftsdienst)', 'Urgent, not life-threatening'],
          ['Life-threatening emergency', '112 oder Notaufnahme', 'Chest pain, heavy bleeding, unconscious'],
        ],
      },
    },
  ],

  realTalk: [
    {
      textbook: 'Ich benötige eine Arbeitsunfähigkeitsbescheinigung.',
      spoken: 'Ich bräuchte \'ne AU, bitte.',
      note: {
        en: 'Everyone calls it "AU" or "Krankschreibung" — nobody pronounces the 35-letter official word aloud!',
        ne: 'दैनिक बोलीमा सबैले "AU" वा "Krankschreibung" भन्छन् — त्यति लामो सरकारी शब्द कसैले बोल्दैन।',
      },
    },
    {
      textbook: 'Ich leide seit Montag an Schmerzen im Rücken.',
      spoken: 'Seit Montag tut mir der Rücken echt weh — eher so ein Ziehen.',
      note: {
        en: 'Simple "tut mir weh" plus pain quality ("stechend", "dumpf", "ein Ziehen") is clearest for German doctors.',
        ne: '"tut mir weh" र दुखाइको किसिम ("stechend", "dumpf", "ein Ziehen") भन्दा डाक्टरले ठ्याक्कै बुझ्छन्।',
      },
    },
    {
      textbook: 'Könnten Sie die Behandlung kurz unterbrechen?',
      spoken: 'Moment, das tut grad \'n bisschen weh!',
      note: {
        en: 'In a dentist chair, short and immediate beats overly polite.',
        ne: 'दाँतको डाक्टरकहाँ लामो औपचारिक वाक्य होइन, छोटो र तुरुन्त बुझिने कुरा नै राम्रो।',
      },
    },
    {
      textbook: 'Mein Arbeitgeber wird über meine Erkrankung elektronisch informiert.',
      spoken: 'Die eAU geht automatisch raus — ich geb im Büro nur kurz Bescheid.',
      note: {
        en: 'Even with an eAU, you still need to tell your workplace you\'re sick before your shift starts.',
        ne: 'eAU आफैँ गए पनि काम सुरु हुनुअघि अफिसमा बिरामी छु भनेर खबर गर्नैपर्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-21-v-1',
      de: 'Hausarzt',
      article: 'der',
      plural: 'die Hausärzte',
      pos: 'noun',
      en: 'family doctor / GP',
      ne: 'सामान्य डाक्टर (हाउसआर्ज्ट)',
      example: {
        de: 'Ich rufe heute Morgen meinen Hausarzt an.',
        en: 'I\'m calling my family doctor this morning.',
        ne: 'म आज बिहान मेरो सामान्य डाक्टरलाई फोन गर्दै छु।',
      },
    },
    {
      id: 'sf-21-v-2',
      de: 'Krankenkasse',
      article: 'die',
      plural: 'die Krankenkassen',
      pos: 'noun',
      en: 'health insurance provider',
      ne: 'स्वास्थ्य बिमा संस्था',
      example: {
        de: 'Meine Krankenkasse übernimmt den Besuch beim Arzt.',
        en: 'My health insurance covers the doctor\'s visit.',
        ne: 'मेरो स्वास्थ्य बिमाले डाक्टरको खर्च बेहोर्छ।',
      },
    },
    {
      id: 'sf-21-v-3',
      de: 'Krankschreibung',
      article: 'die',
      plural: 'die Krankschreibungen',
      pos: 'noun',
      en: 'sick note (AU)',
      ne: 'बिरामी बिदा पुर्जी',
      example: {
        de: 'Ab dem dritten Tag brauche ich eine Krankschreibung.',
        en: 'From the third day on, I need a sick note.',
        ne: 'तेस्रो दिनदेखि मलाई बिरामी बिदा पुर्जी चाहिन्छ।',
      },
    },
    {
      id: 'sf-21-v-4',
      de: 'Überweisung',
      article: 'die',
      plural: 'die Überweisungen',
      pos: 'noun',
      en: 'specialist referral',
      ne: 'विशेषज्ञ रिफरल पुर्जी',
      example: {
        de: 'Für den Facharzt bekomme ich eine Überweisung.',
        en: 'I\'ll get a referral for the specialist.',
        ne: 'विशेषज्ञ डाक्टरको लागि म रिफरल पुर्जी पाउँछु।',
      },
    },
    {
      id: 'sf-21-v-5',
      de: 'Sprechstunde',
      article: 'die',
      plural: 'die Sprechstunden',
      pos: 'noun',
      en: 'consultation / clinic hours',
      ne: 'डाक्टर भेट्ने समय',
      example: {
        de: 'Die offene Sprechstunde startet um neun Uhr.',
        en: 'Open consultation hours start at nine o\'clock.',
        ne: 'खुला जाँच समय बिहान नौ बजे सुरु हुन्छ।',
      },
    },
    {
      id: 'sf-21-v-6',
      de: 'Notaufnahme',
      article: 'die',
      plural: 'die Notaufnahmen',
      pos: 'noun',
      en: 'emergency room (ER)',
      ne: 'अस्पतालको इमर्जेन्सी कक्ष',
      example: {
        de: 'Die Notaufnahme ist nur für echte Notfälle gedacht.',
        en: 'The emergency room is only meant for real emergencies.',
        ne: 'इमर्जेन्सी कक्ष साँच्चिकै गम्भीर अवस्थाको लागि मात्र हो।',
      },
    },
    {
      id: 'sf-21-v-7',
      de: 'Zahnarzt',
      article: 'der',
      plural: 'die Zahnärzte',
      pos: 'noun',
      en: 'dentist',
      ne: 'दाँतको डाक्टर',
      example: {
        de: 'Einmal im Jahr gehe ich zur Kontrolle zum Zahnarzt.',
        en: 'Once a year I go to the dentist for a check-up.',
        ne: 'वर्षमा एकपटक म जाँचको लागि दाँतको डाक्टरकहाँ जान्छु।',
      },
    },
    {
      id: 'sf-21-v-8',
      de: 'Fieber',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'fever',
      ne: 'ज्वरो',
      example: {
        de: 'Ich hab leichtes Fieber und bleibe heute im Bett.',
        en: 'I have a slight fever and am staying in bed today.',
        ne: 'मलाई हल्का ज्वरो छ, आज ओछ्यानमै आराम गर्छु।',
      },
    },
    {
      id: 'sf-21-v-9',
      de: 'Schmerz',
      article: 'der',
      plural: 'die Schmerzen',
      pos: 'noun',
      en: 'pain / ache',
      ne: 'दुखाइ',
      example: {
        de: 'Der Schmerz im Rücken ist heute schon viel besser.',
        en: 'The pain in my back is already much better today.',
        ne: 'मेरो ढाडको दुखाइ आज निकै कम भएको छ।',
      },
    },
    {
      id: 'sf-21-v-10',
      de: 'Beschwerden',
      article: 'die',
      plural: 'die Beschwerden',
      pos: 'noun',
      en: 'symptoms / complaints (plural)',
      ne: 'स्वास्थ्य समस्या / लक्षणहरू',
      example: {
        de: 'Welche Beschwerden haben Sie genau?',
        en: 'What exact symptoms do you have?',
        ne: 'तपाईंलाई ठ्याक्कै के-के लक्षण देखिएको छ?',
      },
    },
    {
      id: 'sf-21-v-11',
      de: 'versichert',
      pos: 'adj',
      en: 'insured',
      ne: 'बिमा गरिएको',
      example: {
        de: 'Ich bin gesetzlich versichert und habe meine Karte dabei.',
        en: 'I have statutory insurance and have my card with me.',
        ne: 'मेरो सरकारी बिमा छ र मसँग कार्ड पनि छ।',
      },
    },
    {
      id: 'sf-21-v-12',
      de: 'untersuchen',
      pos: 'verb',
      en: 'to examine (medically)',
      ne: 'स्वास्थ्य जाँच गर्नु',
      example: {
        de: 'Dr. Klein wird meinen Hals kurz untersuchen.',
        en: 'Dr. Klein will briefly examine my throat.',
        ne: 'डा. क्लाइनले मेरो घाँटी एकछिन जाँच्नुहुनेछ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'The receptionist answers. Say you have statutory insurance and ask if they take new patients.',
        ne: 'क्लिनिकबाट फोन उठ्यो। सरकारी बिमा छ भनेर नयाँ बिरामी लिनुहुन्छ कि सोध्नुहोस्।',
      },
      cue: { de: 'Praxis Dr. Klein, guten Morgen!', speaker: 'weber' },
      model: { de: 'Guten Morgen! Ich bin gesetzlich versichert — nehmen Sie noch neue Patienten auf?', speaker: 'lakshmi' },
      explain: {
        en: 'Leading with "gesetzlich versichert" answers their very first question right away.',
        ne: 'सुरुमै "gesetzlich versichert" भन्दा रिसेप्सनमा कुरा छिटो अघि बढ्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Dr. Klein asks what is wrong. Say you have had a fever and headache since Monday.',
        ne: 'डा. क्लाइनले के भयो भनेर सोध्छन्। सोमबारदेखि ज्वरो र टाउको दुखेको छ भन्नुहोस्।',
      },
      cue: { de: 'Was führt Sie heute zu mir, Frau Shrestha?', speaker: 'klein' },
      model: { de: 'Ich hab seit Montag Fieber und starke Kopfschmerzen.', speaker: 'lakshmi' },
      explain: {
        en: 'Keep it crisp: "seit Montag" + present tense "hab" + your two main symptoms.',
        ne: '"seit Montag" सँग वर्तमान काल राखेर मुख्य लक्षण छोटकरीमा भन्नुहोस्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Dr. Klein offers to sign you off sick. Ask if the eAU goes automatically or if you need a paper slip.',
        ne: 'डा. क्लाइन बिरामी बिदा लेखिदिन्छु भन्छन्। eAU आफैँ जान्छ कि कागज चाहिन्छ सोध्नुहोस्।',
      },
      cue: { de: 'Ich schreibe Sie bis Freitag krank.', speaker: 'klein' },
      model: { de: 'Danke! Wird die eAU automatisch übermittelt oder brauche ich einen Zettel?', speaker: 'lakshmi' },
      explain: {
        en: 'Great way to confirm whether you need a printout for university or just the digital eAU for work.',
        ne: 'अफिस र युनिभर्सिटीको नियम फरक हुने भएकाले यो सोध्नु एकदम बुद्धिमानी हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You feel a sudden twinge in the dentist chair. Ask for a quick pause.',
        ne: 'दाँत जाँच्दा एक्कासि चसक्क दुख्यो। एकछिन रोक्न भन्नुहोस्।',
      },
      cue: { de: 'Sagen Sie einfach Bescheid, wenn Sie etwas spüren.', speaker: 'klein' },
      model: { de: 'Moment, kurze Pause bitte — das zieht gerade ein bisschen!', speaker: 'lakshmi' },
      explain: {
        en: 'Short, immediate, and polite — German dentists appreciate clear feedback.',
        ne: 'छोटो र स्पष्ट भन्दा दाँतको डाक्टरले तुरुन्त हात रोक्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your friend Jonas feels awful on Sunday and wonders if he should go to the ER. Suggest 116 117 first.',
        ne: 'आइतबार जोनास बिरामी भएर इमर्जेन्सी जाऊँ कि भन्छन्। पहिले ११६ ११७ मा फोन गर्न सल्लाह दिनुहोस्।',
      },
      cue: { de: 'Mir geht\'s echt mies heute — soll ich direkt in die Notaufnahme?', speaker: 'jonas' },
      model: { de: 'Ruf lieber erst 116 117 an, außer es ist ein echter Notfall.', speaker: 'lakshmi' },
      explain: {
        en: '116 117 connects you to the weekend on-call clinic and saves hours in the ER.',
        ne: '११६ ११७ ले विकएन्डमा खुला क्लिनिक बताउँछ र इमर्जेन्सीमा घण्टौँ कुर्नुपर्दैन।',
      },
    },
  ],

  mission: {
    en: 'Save 116 117 in your phone contacts as "Ärztlicher Bereitschaftsdienst" and practice saying aloud what your Krankenkasse is and one symptom timeline using "Seit ... hab ich ...".',
    ne: 'आफ्नो फोनमा ११६ ११७ लाई "Ärztlicher Bereitschaftsdienst" भनेर सेभ गर्नुहोस् अनि "Seit ... hab ich ..." प्रयोग गरेर एउटा लक्षण ठूलो स्वरले बोलेर अभ्यास गर्नुहोस्।',
  },
};
