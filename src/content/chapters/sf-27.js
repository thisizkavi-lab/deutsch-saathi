// Part III · Chapter 27 — Bewerbung, Networking & Vorstellungsgespräch
export default {
  id: 'sf-27',
  level: 'III',
  unit: 'studium-ausbildung',
  status: 'ready',
  scene: 'job-interview',
  title: {
    de: 'Bewerbung, Networking & Vorstellungsgespräch',
    en: 'Networking, Applications & German Job Interviews',
    ne: 'नेटवर्किङ, सीभी र जागिरको इन्टरभ्यू',
  },

  canDo: [
    {
      en: 'Reach out for a low-pressure German coffee chat and ask warmly for application tips.',
      ne: 'जागिर वा टिमबारे बुझ्न दबाब नदिई कफी भेट माग्न र सल्लाह लिन सक्छु।',
    },
    {
      en: 'Deliver a crisp, natural 60-second intro ("Erzählen Sie doch mal etwas über sich") and clear HR phone-screen answers.',
      ne: 'इन्टरभ्यू र पहिलो HR कलमा ६० सेकेन्डमै आफ्नो परिचय र अनुभव सहजै सुनाउन सक्छु।',
    },
    {
      en: 'Tell grounded STAR stories about wins and past mistakes without sounding rehearsed or boastful.',
      ne: 'फुर्ती नलगाई वा रटेजस्तो नसुनिई आफ्नो कामको सफलता र गल्तीबाट सिकेको कुरा सुनाउन सक्छु।',
    },
  ],

  situation: {
    en: 'Lakshmi is applying for a Werkstudentin role in Köln. First she grabs a 15-minute coffee with Tobias to hear how his team works, then handles a quick HR video screen with Herr Schmidt before sitting down for the main Vorstellungsgespräch with Frau Weber.',
    ne: 'लक्ष्मी कोलोनमा Werkstudentin कामका लागि निवेदन दिँदै छिन्। पहिले उनी तोबियाससँग १५ मिनेट कफी भेट गरेर टिमबारे बुझ्छिन्, त्यसपछि हेर श्मिटसँग पहिलो भिडियो कल र फ्राउ वेबरसँग मुख्य इन्टरभ्यू दिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Networking coffee chat & low-pressure referrals',
        ne: 'कफी भेटमा जागिरको टिप्स र चिनजान',
      },
      setting: {
        en: '4:00 p.m., corner café near the office with Tobias — relaxed "du".',
        ne: 'दिउँसो ४ बजे, अफिसनजिकको क्याफेमा तोबियाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'cafe-counter',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Schön, dass es mit dem Kaffee klappt! Wie gefällt dir Köln bisher?',
          en: 'Glad the coffee worked out! How are you liking Cologne so far?',
          ne: 'कफी भेट जुरेकोमा खुसी लाग्यो! अहिलेसम्म कोलोन कस्तो लाग्दै छ?',
          focus: ['mit dem Kaffee klappt'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Mega gut, danke dir! Mich interessiert total, wie euer Team arbeitet.',
          en: 'Super well, thanks! I\'m really curious how your team works.',
          ne: 'एकदम राम्रो, धन्यवाद! तिमीहरूको टिमले कसरी काम गर्छ भन्ने मलाई खुब चासो छ।',
          focus: ['wie euer Team arbeitet'],
        },
        {
          id: 'd1-3',
          speaker: 'tobias',
          de: 'Ziemlich locker, viel Praxis! Suchst du gerade einen Werkstudentenjob oder ein Praktikum?',
          en: 'Pretty relaxed, lots of hands-on work! Looking for a student job or internship?',
          ne: 'एकदम सहज छ, व्यावहारिक काम धेरै हुन्छ! तिमी अहिले Werkstudent काम खोज्दै छ्यौ कि इन्टर्नसिप?',
          focus: ['Werkstudentenjob', 'Praktikum'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Am liebsten eine Werkstudentenstelle — ich bring schon Erfahrung aus zwei Uniprojekten mit.',
          en: 'Ideally a working-student role — I already bring experience from two uni projects.',
          ne: 'Werkstudent काम पाए हुन्थ्यो — मसँग दुइटा युनिभर्सिटी प्रोजेक्टको अनुभव पनि छ।',
          focus: ['Werkstudentenstelle', 'Erfahrung'],
        },
        {
          id: 'd1-5',
          speaker: 'tobias',
          de: 'Klingt stark! Schick mir gern deinen Lebenslauf, dann schau ich mal drüber.',
          en: 'Sounds strong! Feel free to send me your CV and I\'ll take a look.',
          ne: 'राम्रो सुनियो! तिम्रो सीभी (Lebenslauf) पठाइदेऊ न, म एकचोटि हेरिदिन्छु।',
          focus: ['Lebenslauf'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Lieb von dir! Falls ihr Werkstudis sucht, freu ich mich über \'nen Hinweis.',
          en: 'So kind of you! If you\'re hiring student workers, I\'d love a quick heads-up.',
          ne: 'धेरै धन्यवाद! यदि टिममा Werkstudent खोज्दै छौ भने सानो जानकारी दिए खुसी हुनेछु।',
          focus: ['Hinweis'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Job interview: 60-second pitch & human STAR story',
        ne: 'जर्मन जागिरको इन्टरभ्यूमा परिचय र अनुभव सुनाउने',
      },
      setting: {
        en: '10:00 a.m., meeting room for the main Vorstellungsgespräch with Frau Weber — formal "Sie".',
        ne: 'बिहान १० बजे, फ्राउ वेबरसँग मुख्य इन्टरभ्यू कोठामा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'job-interview',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Schön, dass Sie da sind! Erzählen Sie doch mal etwas über sich.',
          en: 'Great to have you here! Why don\'t you tell us a little about yourself?',
          ne: 'आउनुभएकोमा खुसी लाग्यो! आफ्नो बारेमा छोटकरीमा सुनाउनुहोस् न।',
          focus: ['Erzählen Sie doch mal etwas über sich'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Gern! Ich komme aus Kathmandu, studiere hier und liebe strukturierte Teamarbeit.',
          en: 'Gladly! I\'m from Kathmandu, studying here, and I love well-organized teamwork.',
          ne: 'अवश्य! म काठमाडौंबाट हुँ, यहाँ पढ्दै छु र व्यवस्थित टिम काम मलाई धेरै मन पर्छ।',
          focus: ['Teamarbeit'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Spannend! Wann konnten Sie im Team schon mal ein echtes Problem lösen?',
          en: 'Interesting! When were you able to solve a real problem in a team?',
          ne: 'रोचक! टिममा काम गर्दा कुनै वास्तविक समस्या समाधान गरेको उदाहरण छ?',
          focus: ['Problem lösen'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Bei einem Projekt war es zeitlich knapp. Da habe ich konkret die Planung übernommen.',
          spoken: 'Bei \'nem Projekt war\'s echt knapp. Da hab ich konkret die Planung übernommen.',
          en: 'On one project time got tight. Specifically, I took over the planning.',
          ne: 'एउटा प्रोजेक्टमा समय एकदम थोरै बाँकी थियो। त्यतिबेला मैले सीधै प्लानिङको जिम्मा लिएँ।',
          focus: ['Da habe ich konkret'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Und was war mal ein Fehler, aus dem Sie viel gelernt haben?',
          en: 'And what\'s a past mistake you learned a lot from?',
          ne: 'अनि पहिले गरेको कुन गल्तीबाट तपाईंले धेरै कुरा सिक्नुभयो?',
          focus: ['Fehler'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Früher wollte ich alles allein schaffen. Daraus hab ich mitgenommen, früh Feedback einzuholen.',
          en: 'I used to try doing everything alone. From that I learned to ask for feedback early.',
          ne: 'पहिले म सबै काम एक्लै गर्न खोज्थेँ। त्यसबाट समयमै फिडब्याक लिन सिकेँ।',
          focus: ['Daraus hab ich mitgenommen'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'First HR video screen: role fit & availability',
        ne: 'पहिलो HR भिडियो कल: कामको रुचि र समय',
      },
      setting: {
        en: '2:00 p.m., 15-minute video call with HR recruiter Herr Schmidt — formal "Sie".',
        ne: 'दिउँसो २ बजे, HR का हेर श्मिटसँग १५ मिनेटको भिडियो कल — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'video-call',
      lines: [
        {
          id: 'd3-1',
          speaker: 'schmidt',
          de: 'Hallo, Frau Shrestha! Ihr Lebenslauf und Ihr Anschreiben haben uns direkt überzeugt.',
          en: 'Hello Ms. Shrestha! Your CV and cover letter won us over right away.',
          ne: 'नमस्ते फ्राउ श्रेष्ठ! तपाईंको सीभी र निवेदन पत्रले हामीलाई सुरुमै मन जित्यो।',
          focus: ['Anschreiben', 'überzeugt'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank, das höre ich gern! Ich hab mich riesig über die Einladung gefreut.',
          en: 'Thank you, glad to hear that! I was thrilled to get the invite.',
          ne: 'धेरै धन्यवाद, सुनेर एकदम खुसी लाग्यो! कलको निम्तो पाउँदा म दङ्ग परेँ।',
          focus: ['Einladung'],
        },
        {
          id: 'd3-3',
          speaker: 'schmidt',
          de: 'Was hat Sie an genau dieser Stelle besonders gereizt?',
          en: 'What specifically drew you to this particular role?',
          ne: 'यो खास पदमा तपाईंलाई सबैभन्दा बढी के कुराले तान्यो?',
          focus: ['besonders gereizt'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Die Mischung aus Kundenkontakt und Organisation — da kann ich mich schnell reinfuchsen.',
          en: 'The mix of client contact and organizing — I can dive right into that.',
          ne: 'मान्छेसँग बोल्ने र काम मिलाउने दुवै पाटो — यसमा म छिट्टै भिज्न सक्छु।',
          focus: ['schnell reinfuchsen'],
        },
        {
          id: 'd3-5',
          speaker: 'schmidt',
          de: 'Super! Wie viele Stunden pro Woche könnten Sie neben dem Studium arbeiten?',
          en: 'Great! How many hours per week could you work alongside your studies?',
          ne: 'राम्रो! पढाइसँगै हप्तामा कति घण्टा काम गर्न सक्नुहुन्छ?',
          focus: ['Stunden pro Woche'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Bis zu zwanzig Stunden passen prima, und starten könnte ich ab nächstem Monat.',
          en: 'Up to twenty hours works great, and I could start next month.',
          ne: 'हप्ताको २० घण्टासम्म मजाले मिल्छ, अनि अर्को महिनादेखि सुरु गर्न सक्छु।',
          focus: ['zwanzig Stunden'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-27-p-1',
      de: 'Hättest du mal Lust auf \'nen kurzen Kaffee? Mich interessiert total, wie euer Team arbeitet.',
      register: 'informal',
      en: 'Would you be up for a quick coffee sometime? I\'m super curious how your team works.',
      ne: 'कुनै दिन छोटो कफी भेट गर्ने फुर्सद होला? तिमीहरूको टिमले कसरी काम गर्छ बुझ्न मन थियो।',
      note: {
        en: 'Great German networking opens with genuine curiosity, never a pushy ask for a job.',
        ne: 'जर्मनीमा जागिर माग्नुअघि साँचो चासो राखेर छोटो कफी भेट गर्दा राम्रो चिनजान बन्छ।',
      },
    },
    {
      id: 'sf-27-p-2',
      de: 'Kurz zu mir: Ich komme aus Kathmandu, studiere hier in Köln und bringe Praxis aus zwei Projekten mit.',
      register: 'formal',
      en: 'Briefly about me: I\'m from Kathmandu, study here in Cologne, and bring hands-on experience from two projects.',
      ne: 'मेरो छोटो परिचय: म काठमाडौंबाट हुँ, यहाँ कोलोनमा पढ्दै छु अनि मसँग दुइटा प्रोजेक्टको अनुभव छ।',
      note: {
        en: 'Keep your "Über mich" pitch to 45–60 seconds: where you are now, one highlight, and why this team.',
        ne: 'आफ्नो परिचय ४५–६० सेकेन्डमै सक्नुहोस्: अहिले के गर्दै हुनुहुन्छ, मुख्य सीप, अनि यो टिम किन मन पर्‍यो।',
      },
    },
    {
      id: 'sf-27-p-3',
      de: 'Konkret hab ich damals die Planung übernommen, sodass wir pünktlich fertig wurden.',
      register: 'formal',
      en: 'Specifically, I took over the planning back then so we finished on time.',
      ne: 'त्यतिबेला मैले सीधै योजना बनाउने जिम्मा लिएँ, जसले गर्दा हामी समयमै काम सक्न सक्यौँ।',
      note: {
        en: '"Konkret hab ich..." clearly claims your own contribution without sounding arrogant.',
        ne: '"Konkret hab ich..." भन्दा फुर्ती नलगाई आफूले गरेको ठोस काम प्रस्ट देखिन्छ।',
      },
    },
    {
      id: 'sf-27-p-4',
      de: 'Am Anfang hab ich mir zu viel auf einmal vorgenommen — heute priorisiere ich viel klarer.',
      register: 'formal',
      en: 'Early on I took on too much at once — today I prioritize much more clearly.',
      ne: 'सुरुमा म एकैचोटि धेरै काम जिम्मा लिन्थेँ — आजभोलि प्राथमिकता छुट्याएर काम गर्छु।',
      note: {
        en: 'The gold-standard formula for weaknesses: real past habit + clear growth today.',
        ne: 'कमजोरी सोध्दाको उत्कृष्ट शैली: पहिलेको वास्तविक बानी + अहिले कसरी सुधार गरियो।',
      },
    },
    {
      id: 'sf-27-p-5',
      de: 'Daraus hab ich mitgenommen, dass frühes Feedback viel Zeit spart.',
      register: 'formal',
      en: 'What I took away from that is that early feedback saves a lot of time.',
      ne: 'त्यसबाट मैले के सिकेँ भने सुरुमै फिडब्याक लिँदा धेरै समय बच्छ।',
      note: {
        en: '"Daraus hab ich mitgenommen, dass..." sounds reflective and mature in German interviews.',
        ne: 'अनुभवबाट सिकेको कुरा सुनाउन "Daraus hab ich mitgenommen" एकदम परिपक्व सुनिन्छ।',
      },
    },
    {
      id: 'sf-27-p-6',
      de: 'Was hat Sie an genau dieser Stelle besonders gereizt?',
      register: 'formal',
      en: 'What specifically appealed to you about this role?',
      ne: 'यो खास पदमा तपाईंलाई के कुराले सबैभन्दा बढी तान्यो?',
      note: {
        en: 'Expect this exact question in almost every German interview — connect 1 detail of the job ad to your skills.',
        ne: 'लगभग हरेक जर्मन इन्टरभ्यूमा यो प्रश्न आउँछ — विज्ञापनको एउटा खास कुरासँग आफ्नो सीप जोडेर जवाफ दिनुहोस्।',
      },
    },
    {
      id: 'sf-27-p-7',
      de: 'Mir macht\'s Spaß, mich schnell reinzufuchsen und im Team Lösungen zu finden.',
      register: 'neutral',
      en: 'I enjoy digging into new things fast and finding solutions with a team.',
      ne: 'नयाँ कुरामा छिट्टै भिज्न र टिमसँग मिलेर समाधान निकाल्न मलाई रमाइलो लाग्छ।',
      note: {
        en: '"sich reinfuchsen" is a vivid, beloved spoken German verb meaning "to get the hang of something fast".',
        ne: '"sich reinfuchsen" जर्मनको लोकप्रिय बोलचाल शब्द हो — नयाँ कुरामा छिट्टै पोख्त हुनु।',
      },
    },
    {
      id: 'sf-27-p-8',
      de: 'Falls ihr mal wieder Werkstudis sucht, freu ich mich mega über \'nen kurzen Hinweis!',
      register: 'informal',
      en: 'If you\'re ever looking for student workers again, I\'d love a quick heads-up!',
      ne: 'फेरि Werkstudent चाहिएको बेला सानो खबर गरिदिए म एकदम खुसी हुनेछु!',
      note: {
        en: 'Warm, memorable, and zero pressure on your contact.',
        ne: 'अरूलाई अप्ठ्यारो नपारी सम्झिराख्ने मिठो तरिका।',
      },
    },
    {
      id: 'sf-27-p-9',
      de: 'Ich bewerbe mich auf die ausgeschriebene Werkstudentenstelle.',
      register: 'formal',
      en: 'I\'m applying for the advertised working-student position.',
      ne: 'म विज्ञापन गरिएको Werkstudent पदका लागि निवेदन दिँदै छु।',
      note: {
        en: 'Notice the preposition: "sich bewerben AUF eine Stelle" (apply for a position).',
        ne: 'याद गर्नुहोस्: जर्मनमा पदका लागि निवेदन दिन "sich bewerben auf..." लाग्छ।',
      },
    },
    {
      id: 'sf-27-p-10',
      de: 'Neben dem Studium darf ich bis zu zwanzig Stunden pro Woche arbeiten.',
      register: 'formal',
      en: 'Alongside my studies I\'m allowed to work up to twenty hours per week.',
      ne: 'पढाइसँगै म हप्ताको २० घण्टासम्म काम गर्न पाउँछु।',
      note: {
        en: 'The standard Werkstudent rule during the semester is max 20 hours/week (more during Semesterferien).',
        ne: 'सेमेस्टर चलिरहँदा Werkstudent ले हप्तामा बढीमा २० घण्टा काम गर्न पाउँछन्।',
      },
    },
    {
      id: 'sf-27-p-11',
      de: 'Könnten Sie mir kurz erzählen, wie die nächsten Schritte im Prozess aussehen?',
      register: 'formal',
      en: 'Could you briefly tell me what the next steps in the process look like?',
      ne: 'अब अगाडिका चरण के-के हुन्छन् भनेर छोटकरीमा बताइदिन सक्नुहुन्छ?',
      note: {
        en: 'A clean, calm closer for any HR screen or interview.',
        ne: 'कुनै पनि इन्टरभ्यू वा HR कलको अन्त्यमा सोध्न मिल्ने सभ्य प्रश्न।',
      },
    },
    {
      id: 'sf-27-p-12',
      de: 'Ich schick dir gleich noch meinen aktuellen Lebenslauf rüber.',
      register: 'informal',
      en: 'I\'ll send you my updated CV right over.',
      ne: 'म तिमीलाई अहिले नै मेरो अपडेटेड सीभी पठाइदिन्छु है।',
      note: {
        en: '"rüberschicken" sounds way more natural between peers than "übermitteln".',
        ne: 'साथी वा चिनजानको मान्छेसँग इमेल/फाइल पठाउँदा "rüberschicken" एकदम सहज सुनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'Werkstudent, Minijob & Praktikum — Germany\'s student work trio',
        ne: 'Werkstudent, Minijob र Praktikum — विद्यार्थी कामका तीन मुख्य रूप',
      },
      body: {
        en: 'In Germany, students mainly juggle three job types. Knowing the difference helps you target the right listings and sound fluent in HR calls.',
        ne: 'जर्मनीमा विद्यार्थीहरूले प्रायः यी तीन खालका काम गर्छन्। यिनको फरक थाहा हुँदा सही काम खोज्न र HR सँग कुरा गर्न सजिलो हुन्छ।',
      },
      table: {
        caption: {
          en: 'Student job types in Germany',
          ne: 'जर्मनीमा विद्यार्थी कामका प्रकार',
        },
        head: ['Type', 'Hours / Pay feel', 'Best for'],
        rows: [
          ['Werkstudent/in', 'Up to 20 hrs/week in semester', 'Career-relevant experience + good pay'],
          ['Minijob', 'Low monthly cap (flexible shifts)', 'Cafés, retail, quick extra income'],
          ['Praktikum', 'Full-time (often 3–6 months)', 'Deep dive into one company or field'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Saying "Ich hab..." clearly without feeling boastful',
        ne: 'फुर्ती लगाएजस्तो नलागी आफ्नो काम प्रस्ट बताउने तरिका',
      },
      body: {
        en: 'In Nepali culture, modesty often makes us say "हामी सबैले गर्‍यौँ" ("we all did it"). In a German Vorstellungsgespräch, interviewers genuinely want to know YOUR specific part — using "Konkret hab ich..." calmly states facts without bragging.',
        ne: 'नेपाली संस्कारमा हामी नम्रताले गर्दा "सबैले मिलेर गर्‍यौँ" भन्छौँ। तर जर्मन इन्टरभ्यूमा तपाईंले ठ्याक्कै के गर्नुभयो भन्ने जान्न खोजिन्छ — "Konkret hab ich..." भनेर शान्तसँग आफ्नो भूमिका बताउनु घमन्ड होइन, स्पष्टता हो।',
      },
      examples: [
        {
          de: 'Wir waren zu dritt im Team, und ich hab konkret die Kundenbefragung ausgewertet.',
          en: 'There were three of us on the team, and I specifically analyzed the customer survey.',
          ne: 'टिममा हामी तीन जना थियौँ, र मैले चाहिँ ग्राहकको सर्वेक्षण विश्लेषण गरेकी थिएँ।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Skip "Perfektionismus" — German HR loves grounded honesty',
        ne: '"मेरो कमजोरी पर्फेक्सनिज्म हो" कहिल्यै नभन्नुहोस्!',
      },
      body: {
        en: 'Cliché lines like "Meine Schwäche ist Perfektionismus" or reciting CV buzzwords ("hochmotiviert, teamfähig") make German interviewers tune out. Share one real, small past hurdle and immediately show how you handle it better now.',
        ne: '"म अलि बढी पर्फेक्सनिस्ट छु" जस्ता किताबी जवाफ जर्मन HR लाई पटक्कै मन पर्दैन। बरु पहिलेको सानो वास्तविक कमजोरी र अहिले आफूले गरेको सुधार सिधा र इमानदार भएर सुनाउनुहोस्।',
      },
      examples: [
        {
          de: 'Früher hab ich zu lang allein gegrübelt — heute frag ich nach zwanzig Minuten kurz nach.',
          en: 'I used to puzzle over things alone too long — now I ask quickly after twenty minutes.',
          ne: 'पहिले म एक्लै धेरै बेर घोत्लिन्थेँ — आजभोलि २० मिनेटमै अड्किए सोधिहाल्छु।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Meine größte Schwäche ist Perfektionismus.',
      spoken: 'Früher hab ich Aufgaben manchmal zu spät abgegeben, weil ich alles allein lösen wollte — heute hol ich früh Feedback ein.',
      note: {
        en: 'German HR interviewers hate textbook clichés like "Perfektionismus" — real, grounded honesty wins huge respect.',
        ne: 'जर्मन HR लाई "Perfektionismus" जस्ता रटेका जवाफ मन पर्दैन — साँचो र सुधारेको अनुभवले मन जित्छ।',
      },
    },
    {
      textbook: 'Ich bin äußerst teamfähig und hochmotiviert.',
      spoken: 'Mir macht\'s Spaß, mich schnell reinzufuchsen und im Team Lösungen zu finden.',
      note: {
        en: 'Show, don\'t recite CV buzzwords.',
        ne: 'सीभीका ठूला शब्द दोहोर्‍याउनुभन्दा आफ्नै सहज भाषामा काम गर्ने शैली बताउनुहोस्।',
      },
    },
    {
      textbook: 'Könnten Sie mir eine Stelle verschaffen?',
      spoken: 'Falls ihr mal wieder Werkstudis sucht, freu ich mich mega über \'nen kurzen Hinweis!',
      note: {
        en: 'Zero pressure, warm, and memorable.',
        ne: 'दबाब नदिई मिठो तरिकाले सम्पर्क जोगाइराख्ने उत्तम वाक्य।',
      },
    },
    {
      textbook: 'Ich möchte Ihnen meinen beruflichen Werdegang darlegen.',
      spoken: 'Kurz zu mir: Ich studier hier in Köln und hab zuletzt zwei Praxisprojekte gemacht.',
      note: {
        en: 'A relaxed, structured 60-second summary beats reading your CV aloud.',
        ne: 'सीभी जस्ताको तस्तै पढ्नुभन्दा ६० सेकेन्डमा सहज र छरितो परिचय दिनु धेरै प्रभावकारी हुन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-27-v-1',
      de: 'Bewerbung',
      article: 'die',
      plural: 'die Bewerbungen',
      pos: 'noun',
      en: 'job application',
      ne: 'जागिरको निवेदन',
      example: {
        de: 'Gestern Abend habe ich drei Bewerbungen abgeschickt.',
        en: 'Last night I sent off three job applications.',
        ne: 'हिजो बेलुका मैले तीनवटा जागिरको निवेदन पठाएँ।',
      },
    },
    {
      id: 'sf-27-v-2',
      de: 'Lebenslauf',
      article: 'der',
      plural: 'die Lebensläufe',
      pos: 'noun',
      en: 'CV / résumé',
      ne: 'सीभी (बायोडाटा)',
      example: {
        de: 'In Deutschland ist ein tabellarischer Lebenslauf auf ein bis zwei Seiten üblich.',
        en: 'In Germany a clean tabular CV of one to two pages is standard.',
        ne: 'जर्मनीमा १–२ पानाको सफा र व्यवस्थित सीभी बनाउने चलन छ।',
      },
    },
    {
      id: 'sf-27-v-3',
      de: 'Anschreiben',
      article: 'das',
      plural: 'die Anschreiben',
      pos: 'noun',
      en: 'cover letter',
      ne: 'निवेदन पत्र (कभर लेटर)',
      example: {
        de: 'Im Anschreiben erkläre ich kurz, warum mich die Stelle interessiert.',
        en: 'In the cover letter I briefly explain why the role interests me.',
        ne: 'कभर लेटरमा यो काम मलाई किन मन पर्‍यो भनेर छोटकरीमा लेख्छु।',
      },
    },
    {
      id: 'sf-27-v-4',
      de: 'Vorstellungsgespräch',
      article: 'das',
      plural: 'die Vorstellungsgespräche',
      pos: 'noun',
      en: 'job interview',
      ne: 'जागिरको इन्टरभ्यू',
      example: {
        de: 'Am Donnerstag habe ich mein erstes Vorstellungsgespräch auf Deutsch!',
        en: 'On Thursday I have my first job interview in German!',
        ne: 'बिहीबार मेरो जर्मन भाषामा पहिलो जागिरको इन्टरभ्यू छ!',
      },
    },
    {
      id: 'sf-27-v-5',
      de: 'Stelle',
      article: 'die',
      plural: 'die Stellen',
      pos: 'noun',
      en: 'job position / opening',
      ne: 'जागिरको पद',
      example: {
        de: 'Die Stelle passt zeitlich super zu meinem Stundenplan.',
        en: 'The position fits my class timetable super well.',
        ne: 'यो पदको समय मेरो क्लासको रुटिनसँग मजाले मिल्छ।',
      },
    },
    {
      id: 'sf-27-v-6',
      de: 'Werkstudent',
      article: 'der',
      plural: 'die Werkstudenten',
      pos: 'noun',
      en: 'working student (part-time career job)',
      ne: 'पढ्दै काम गर्ने विद्यार्थी (Werkstudent)',
      example: {
        de: 'Als Werkstudentin sammle ich schon im Studium echte Berufspraxis.',
        en: 'As a working student I already gain real career experience during uni.',
        ne: 'Werkstudentin भएर पढ्दै गर्दा नै वास्तविक अफिस अनुभव बटुल्न पाइन्छ।',
      },
    },
    {
      id: 'sf-27-v-7',
      de: 'Praktikum',
      article: 'das',
      plural: 'die Praktika',
      pos: 'noun',
      en: 'internship',
      ne: 'इन्टर्नसिप',
      example: {
        de: 'Im Sommer mache ich ein dreimonatiges Praktikum in einer Agentur.',
        en: 'In summer I\'m doing a three-month internship at an agency.',
        ne: 'गर्मी बिदामा म एउटा एजेन्सीमा तीन महिने इन्टर्नसिप गर्दै छु।',
      },
    },
    {
      id: 'sf-27-v-8',
      de: 'Minijob',
      article: 'der',
      plural: 'die Minijobs',
      pos: 'noun',
      en: 'mini-job (small tax-light side job)',
      ne: 'सानो पार्ट-टाइम काम (Minijob)',
      example: {
        de: 'Am Anfang hatte ich einen Minijob in einer kleinen Bäckerei.',
        en: 'At the beginning I had a mini-job in a small bakery.',
        ne: 'सुरुमा म एउटा सानो बेकरीमा Minijob गर्थेँ।',
      },
    },
    {
      id: 'sf-27-v-9',
      de: 'Stärke',
      article: 'die',
      plural: 'die Stärken',
      pos: 'noun',
      en: 'strength',
      ne: 'बलियो पक्ष / खुबी',
      example: {
        de: 'Eine meiner Stärken ist es, auch unter Zeitdruck ruhig zu bleiben.',
        en: 'One of my strengths is staying calm even under time pressure.',
        ne: 'समयको चाप हुँदा पनि शान्त रहनु मेरो एउटा बलियो पक्ष हो।',
      },
    },
    {
      id: 'sf-27-v-10',
      de: 'Erfahrung',
      article: 'die',
      plural: 'die Erfahrungen',
      pos: 'noun',
      en: 'experience',
      ne: 'अनुभव',
      example: {
        de: 'Durch mein Ehrenamt habe ich viel Erfahrung im Organisieren.',
        en: 'Through my volunteering I have lots of organizing experience.',
        ne: 'स्वयंसेवाको कामबाट मसँग कार्यक्रम मिलाउने धेरै अनुभव छ।',
      },
    },
    {
      id: 'sf-27-v-11',
      de: 'sich bewerben',
      pos: 'verb',
      en: 'to apply (for a job)',
      ne: 'निवेदन दिनु',
      example: {
        de: 'Ich bewerbe mich diese Woche auf zwei Werkstudentenstellen.',
        en: 'This week I\'m applying for two working-student positions.',
        ne: 'यो हप्ता म दुइटा Werkstudent पदमा निवेदन दिँदै छु।',
      },
    },
    {
      id: 'sf-27-v-12',
      de: 'überzeugen',
      pos: 'verb',
      en: 'to convince / win over',
      ne: 'प्रभावित पार्नु / विश्वस्त बनाउनु',
      example: {
        de: 'Mit konkreten Beispielen kannst du im Gespräch richtig überzeugen.',
        en: 'With concrete examples you can really win them over in the interview.',
        ne: 'ठोस उदाहरण दिँदा इन्टरभ्यूमा सजिलै मन जित्न सकिन्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber opens your German job interview by asking you to introduce yourself briefly. Give a crisp, warm intro.',
        ne: 'फ्राउ वेबरले इन्टरभ्यूको सुरुमै आफ्नो परिचय दिन भन्छिन्। छोटो र आत्मविश्वासी परिचय दिनुहोस्।',
      },
      cue: { de: 'Willkommen, Frau Shrestha! Erzählen Sie doch mal etwas über sich.', speaker: 'weber' },
      model: { de: 'Gern! Ich komme aus Kathmandu, studiere hier in Köln und bringe Praxis aus zwei Teamprojekten mit.', speaker: 'lakshmi' },
      explain: {
        en: 'Crisp, warm, and immediately connects your background to practical skills.',
        ne: 'छोटो, मिठो र सीधै आफ्नो व्यावहारिक सीप देखाउने परिचय।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You\'re asked to give an example of solving a team problem. Claim your specific contribution cleanly.',
        ne: 'टिममा समस्या समाधान गरेको उदाहरण सोधियो। आफूले गरेको ठोस काम प्रस्ट सुनाउनुहोस्।',
      },
      cue: { de: 'Können Sie mir ein Beispiel nennen, bei dem Sie im Team Verantwortung übernommen haben?', speaker: 'weber' },
      model: { de: 'Konkret hab ich damals die Planung übernommen, sodass wir pünktlich fertig wurden.', speaker: 'lakshmi' },
      explain: {
        en: '"Konkret hab ich..." shows clear ownership without sounding arrogant.',
        ne: '"Konkret hab ich..." ले तपाईंको योगदान प्रस्ट र सभ्य ढंगले देखाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'The interviewer asks about a mistake or weakness. Give an honest, growth-focused answer (no "Perfektionismus"!).',
        ne: 'कमजोरी वा पुरानो गल्तीबारे सोधियो। इमानदार भएर आफूले सुधारेको कुरा सुनाउनुहोस्।',
      },
      cue: { de: 'Und was war mal eine Situation, aus der Sie besonders viel gelernt haben?', speaker: 'weber' },
      model: { de: 'Früher wollte ich alles allein lösen — heute hol ich mir viel früher kurzes Feedback ein.', speaker: 'lakshmi' },
      explain: {
        en: 'Past habit + concrete improvement today is the strongest German interview pattern.',
        ne: 'पहिलेको बानी + आजको सुधार सुनाउँदा जर्मन HR एकदम प्रभावित हुन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'After a great coffee chat with Tobias, leave the door open warmly without putting pressure on him.',
        ne: 'तोबियाससँग कफी भेट सकेपछि दबाब नदिई फेरि सम्पर्कमा रहने मिठो वाक्य भन्नुहोस्।',
      },
      cue: { de: 'Hat echt Spaß gemacht! Wenn du noch Fragen zum Team hast, melde dich jederzeit.', speaker: 'tobias' },
      model: { de: 'Danke dir! Falls ihr mal Werkstudis sucht, freu ich mich sehr über \'nen Hinweis.', speaker: 'lakshmi' },
      explain: {
        en: 'Friendly, appreciative, and easy for Tobias to remember when a role opens up.',
        ne: 'सहज र हार्दिक — नयाँ पद खुल्दा तोबियासले तुरुन्तै तपाईंलाई सम्झनेछन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'In an HR video screen, Herr Schmidt asks why you\'re excited about this role. Answer naturally without buzzwords.',
        ne: 'HR भिडियो कलमा हेर श्मिटले यो पद किन मन पर्‍यो सोध्छन्। सहज भाषामा जवाफ दिनुहोस्।',
      },
      cue: { de: 'Was hat Sie an genau dieser Stelle besonders gereizt?', speaker: 'schmidt' },
      model: { de: 'Die Mischung aus Teamarbeit und Praxis — mir macht\'s Spaß, mich schnell reinzufuchsen.', speaker: 'lakshmi' },
      explain: {
        en: '"sich schnell reinzufuchsen" sounds authentic, energetic, and 100% contemporary German.',
        ne: '"sich schnell reinzufuchsen" भन्दा किताबी होइन, साँच्चिकै बोलचालको जर्मन सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Record a 45-second voice memo answering "Erzählen Sie doch mal etwas über sich" in German, ending with one concrete "Konkret hab ich..." highlight from your real life.',
    ne: '"Erzählen Sie doch mal etwas über sich" को जवाफमा ४५ सेकेन्डको आफ्नै जर्मन भ्वाइस नोट रेकर्ड गर्नुहोस्, जसमा "Konkret hab ich..." भनेर आफ्नो एउटा वास्तविक उपलब्धि जोड्नुहोस्।',
  },
};
