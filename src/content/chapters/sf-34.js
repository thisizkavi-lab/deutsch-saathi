// Part III · Chapter 34 — Kunden & Patientinnen helfen & Fehler zugeben
export default {
  id: 'sf-34',
  level: 'III',
  unit: 'arbeitsalltag',
  status: 'ready',
  scene: 'support-comfort',
  title: {
    de: 'Kunden & Patientinnen helfen & Fehler zugeben',
    en: 'Helping People, Calming Frustration & Owning Mistakes',
    ne: 'ग्राहक/बिरामीलाई सघाउने र गल्ती स्वीकार्ने',
  },

  canDo: [
    {
      en: 'Calm frustrated customers or patients using warm gratitude instead of anxious over-apologizing.',
      ne: 'रिसाएका ग्राहक वा बिरामीलाई धेरै आत्तिएर माफी माग्नुको सट्टा धन्यवाद र शान्त बोलीले सम्हाल्न सक्छु।',
    },
    {
      en: 'Own a workplace mistake cleanly with a quick fix and a concrete prevention step.',
      ne: 'अफिसमा भएको गल्ती खुला रूपमा स्वीकारेर तुरुन्त समाधान र दोहोरिन नदिने उपाय बताउन सक्छु।',
    },
    {
      en: 'Deliver a crisp, three-point shift hand-off so the next colleague never misses a beat.',
      ne: 'सिफ्ट सकिँदा अर्को सहकर्मीलाई छोटो र स्पष्ट रूपमा कामको जिम्मा (Übergabe) लगाउन सक्छु।',
    },
  ],

  situation: {
    en: 'At her part-time clinic and service desk job in Köln, Lakshmi calms an upset visitor who waited 25 minutes by thanking her for her patience and pivoting straight to action. Later, she owns a date mix-up cleanly with Tobias and hands off her shift to Lena in three crisp bullets.',
    ne: 'कोलोनमा आफ्नो पार्ट-टाइम अफिस र रिसेप्सनको काममा लक्ष्मीले २५ मिनेट कुरेर रिसाएकी आगन्तुकलाई धैर्यको लागि धन्यवाद दिँदै तुरुन्त समाधान दिन्छिन्। पछि उनी तोबियासअगाडि आफ्नो मिति गल्ती खुला रूपमा स्वीकार्छिन् अनि लेनालाई सफासँग सिफ्टको जिम्मा लगाउँछिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Calming an upset customer & pivoting to action',
        ne: 'रिसाएका ग्राहकलाई शान्त पार्ने र समाधान दिने',
      },
      setting: {
        en: '11:20 a.m. at the service desk with frustrated visitor Frau Weber — formal "Sie".',
        ne: 'बिहान ११:२० बजे रिसेप्सनमा पर्खेर रिसाएकी फ्राउ वेबरसँग — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'support-comfort',
      lines: [
        {
          id: 'd1-1',
          speaker: 'weber',
          de: 'Entschuldigung, ich warte hier schon fünfundzwanzig Minuten trotz Termin!',
          en: 'Excuse me, I\'ve been waiting here twenty-five minutes already despite an appointment!',
          ne: 'सुन्नुहोस्, अपोइन्टमेन्ट हुँदाहुँदै पनि म यहाँ पच्चीस मिनेटदेखि कुरिरहेकी छु!',
          focus: ['trotz Termin'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank für Ihre Geduld! Ich verstehe absolut, dass das ärgerlich ist.',
          en: 'Thank you so much for your patience! I totally understand that\'s frustrating.',
          ne: 'तपाईंको धैर्यको लागि धेरै धन्यवाद! यसो हुँदा रिस उठ्नु एकदम स्वाभाविक हो।',
          focus: ['Geduld', 'ärgerlich'],
        },
        {
          id: 'd1-3',
          speaker: 'weber',
          de: 'Ich habe gleich noch einen wichtigen Anschlusstermin um zwölf.',
          en: 'I have another important appointment right after at twelve.',
          ne: 'मेरो १२ बजे नै अर्को जरुरी भेट छ।',
          focus: ['Anschlusstermin'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Was ich sofort tun kann: Ich ziehe Ihre Unterlagen jetzt direkt vor.',
          en: 'What I can do right away: I\'ll pull your paperwork straight to the front now.',
          ne: 'म तुरुन्तै गर्न सक्ने काम: अहिले नै तपाईंको कागजात अगाडि सारिदिन्छु।',
          focus: ['Was ich sofort tun kann'],
        },
        {
          id: 'd1-5',
          speaker: 'weber',
          de: 'Oh, das wäre wirklich hilfreich — danke für die schnelle Lösung!',
          en: 'Oh, that would really be helpful — thanks for the quick solution!',
          ne: 'ओहो, त्यति भए त साँच्चै सजिलो हुन्थ्यो — छिटो समाधानको लागि धन्यवाद!',
          focus: ['schnelle Lösung'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Sehr gern! Und das Parkticket übernehmen wir aus Kulanz natürlich auch.',
          en: 'Gladly! And of course we\'ll cover your parking ticket as a goodwill gesture too.',
          ne: 'अवश्य! अनि हाम्रो तर्फबाट सहुलियत (Kulanz) का रूपमा तपाईंको पार्किङ टिकट पनि हामी नै तिरिदिन्छौँ।',
          focus: ['aus Kulanz'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Owning a workplace mistake cleanly (Fix + Prevention)',
        ne: 'गल्ती खुला रूपमा स्वीकार्ने र समाधान दिने',
      },
      setting: {
        en: '1:40 p.m. owning a wrong date email to team lead Tobias — casual workplace "du".',
        ne: 'दिउँसो १:४० बजे गलत मिति गएको इमेलबारे तोबियाससँग — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'excuse-vs-sorry',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Lakshmi, in der Einladung an die Gruppe stand leider Dienstag statt Mittwoch.',
          en: 'Lakshmi, the group invite unfortunately said Tuesday instead of Wednesday.',
          ne: 'लक्ष्मी, ग्रुपमा गएको निम्तोमा बुधबारको सट्टा मङ्गलबार लेखिएछ है।',
          focus: ['Dienstag statt Mittwoch'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Mist, das geht auf meine Kappe! Ich bieg\'s sofort wieder gerade.',
          en: 'Darn, that one\'s on me! I\'ll straighten it out right away.',
          ne: 'ओहो, त्यो मेरो गल्ती हो! म अहिले नै तुरुन्तै सच्याइहाल्छु।',
          focus: ['geht auf meine Kappe', 'gerade'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Super, schickst du allen direkt eine kurze Korrektur raus?',
          en: 'Great, will you send everyone a quick correction right away?',
          ne: 'ल ठिक छ, सबैलाई तुरुन्तै सच्याएको छोटो खबर पठाइदिन्छ्यौ?',
          focus: ['kurze Korrektur'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Bin schon dran — in fünf Minuten geht das Update an alle raus.',
          en: 'Already on it — the update goes out to everyone in five minutes.',
          ne: 'म लागिसकेँ — पाँच मिनेटमा सबैलाई सच्याएको अपडेट जान्छ।',
          focus: ['Bin schon dran'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Klasse Reaktion! Passiert jedem mal, wenn viel los ist.',
          en: 'Great response! Happens to everyone when things get busy.',
          ne: 'गजब सम्हाल्यौ! धेरै व्यस्त हुँदा जोसुकैबाट कहिलेकाहीँ भइहाल्छ।',
          focus: ['Passiert jedem mal'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Danke! Damit das nicht noch mal passiert, checke ich Termine ab sofort doppelt.',
          en: 'Thanks! So it doesn\'t happen again, I\'ll double-check dates from now on.',
          ne: 'धन्यवाद! फेरि यस्तो नहोस् भनेर अबदेखि म मिति दुईपटक जाँचेर मात्र पठाउँछु।',
          focus: ['nicht noch mal passiert'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Crisp end-of-shift hand-off (Übergabe)',
        ne: 'सिफ्ट सकिँदा छोटो र सफा कामको जिम्मा (Übergabe)',
      },
      setting: {
        en: '2:55 p.m. handing off the desk to Lena — casual workplace "du".',
        ne: 'दिउँसो २:५५ बजे लेनालाई डेस्कको जिम्मा लगाउँदै — सहज अफिसको "du"।',
      },
      register: 'informal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lena',
          de: 'Moin Lakshmi! Alles ruhig heute, oder muss ich auf was achten?',
          en: 'Hey Lakshmi! All quiet today, or is there anything I need to watch out for?',
          ne: 'हाई लक्ष्मी! आज सब शान्त छ, कि मैले ध्यान दिनुपर्ने कुनै कुरा छ?',
          focus: ['auf was achten'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Kurze Übergabe: Die Post ist durch, aber ein Rückruf ist noch offen.',
          en: 'Quick hand-off: mail is done, but one callback is still open.',
          ne: 'छोटो जिम्मा (Übergabe): चिठीपत्रको काम सकियो, तर एउटा फोन कल अझै बाँकी छ।',
          focus: ['Kurze Übergabe'],
        },
        {
          id: 'd3-3',
          speaker: 'lena',
          de: 'Alles klar! Wer ruft denn nachher noch zurück?',
          en: 'Got it! Who\'s calling back later then?',
          ne: 'बुझेँ! एकछिनमा कसको फोन आउँदै छ नि?',
          focus: ['ruft denn nachher'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Frau Weber ruft um halb vier wegen ihrer Beschwerde noch mal an.',
          en: 'Frau Weber is calling back at 3:30 about her complaint.',
          ne: 'फ्राउ वेबरले साढे तीन बजे आफ्नो गुनासोबारे फेरि फोन गर्नुहुन्छ।',
          focus: ['Beschwerde'],
        },
        {
          id: 'd3-5',
          speaker: 'lena',
          de: 'Top, weiß ich Bescheid! Steht der Rest in unserer Liste?',
          en: 'Awesome, noted! Is the rest in our log?',
          ne: 'बबाल, मलाई थाहा भयो! बाँकी कुरा हाम्रो लिस्टमा लेखेकी छ्यौ नि?',
          focus: ['weiß ich Bescheid'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Ja, alles eingetragen! Wenn was unklar ist, schreib mir einfach kurz. Schönen Dienst!',
          spoken: 'Alles notiert! Schreib einfach kurz, falls was ist. Guten Dienst!',
          en: 'Yes, all logged! If anything\'s unclear, just text me quickly. Have a good shift!',
          ne: 'अँ, सबै टिपेकी छु! केही अलमल भयो भने म्यासेज गर है। सिफ्ट राम्रो जाओस्!',
          focus: ['alles eingetragen'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-34-p-1',
      de: 'Vielen Dank für Ihre Geduld — es tut mir leid, dass Sie warten mussten.',
      spoken: 'Danke, dass Sie so geduldig waren!',
      register: 'formal',
      en: 'Thank you very much for your patience — I\'m sorry you had to wait.',
      ne: 'तपाईंको धैर्यको लागि धेरै धन्यवाद — कुर्नु परेकोमा माफ गर्नुहोला।',
      note: {
        en: 'Leading with thanks immediately softens tension far better than nervous apologies.',
        ne: 'सुरुमै धैर्यको लागि धन्यवाद दिँदा रिसाएको मान्छे तुरुन्त अलि नरम हुन्छ।',
      },
    },
    {
      id: 'sf-34-p-2',
      de: 'Ich verstehe absolut, dass das gerade richtig ärgerlich ist.',
      register: 'neutral',
      en: 'I totally understand that this is really frustrating right now.',
      ne: 'यो अहिले साँच्चै रिस उठ्ने अवस्था हो, म पूरै बुझ्छु।',
      note: {
        en: 'Validating feelings without making excuses shows calm empathy.',
        ne: 'बहाना नबनाई अर्को मान्छेको भावना बुझिदिँदा तनाव आधा घट्छ।',
      },
    },
    {
      id: 'sf-34-p-3',
      de: 'Lassen Sie uns schauen, was ich sofort für Sie regeln kann.',
      spoken: 'Was ich sofort für Sie tun kann: Ich kläre das direkt!',
      register: 'formal',
      en: 'Let\'s look at what I can sort out for you right away.',
      ne: 'म तपाईंको लागि अहिले तुरुन्त के मिलाउन सक्छु, हेरौँ है।',
      note: {
        en: 'Pivots the conversation from past frustration straight to immediate solutions.',
        ne: 'बितेको समस्याबाट कुराकानीलाई तुरुन्तै समाधानतिर मोड्ने वाक्य।',
      },
    },
    {
      id: 'sf-34-p-4',
      de: 'Ich kümmere mich jetzt direkt persönlich darum.',
      spoken: 'Ich kümmer mich direkt drum!',
      register: 'neutral',
      en: 'I\'ll take care of this personally right now.',
      ne: 'म आफैँ अहिले तुरुन्तै यसमा लागिहाल्छु।',
      note: {
        en: 'Reassures anxious customers or patients that one clear person owns the fix.',
        ne: 'जिम्मेवार मान्छेले आफैँ काम सम्हाल्दै छ भन्ने विश्वास दिलाउँछ।',
      },
    },
    {
      id: 'sf-34-p-5',
      de: 'Aus Kulanz übernehmen wir das natürlich gern für Sie.',
      register: 'formal',
      en: 'As a goodwill gesture, we\'re of course happy to cover that for you.',
      ne: 'हाम्रो तर्फबाट सहुलियत (Kulanz) का रूपमा हामी यो खुसीसाथ बेहोर्छौँ।',
      note: {
        en: '"Kulanz" is a magic word in German customer service: voluntary goodwill even without legal obligation.',
        ne: '"Kulanz" जर्मन सेवा क्षेत्रको निकै राम्रो शब्द हो — नियमले अनिवार्य नभए पनि ग्राहकको खुसीका लागि गरिदिने सहुलियत।',
      },
    },
    {
      id: 'sf-34-p-6',
      de: 'Da lag wohl ein Missverständnis vor — ich kläre das sofort.',
      register: 'formal',
      en: 'There seems to have been a misunderstanding — I\'ll clear it up right away.',
      ne: 'यहाँ सायद अलि गलतफहमी भयो — म अहिले नै प्रस्ट पारिदिन्छु।',
      note: {
        en: 'Neutral framing that avoids blaming the customer or coworkers.',
        ne: 'ग्राहक वा सहकर्मी कसैलाई दोष नदिई समस्या सुल्झाउने सभ्य तरिका।',
      },
    },
    {
      id: 'sf-34-p-7',
      de: 'Das geht auf meine Kappe — ich bieg\'s gleich wieder gerade.',
      spoken: 'Mein Fehler — ich kümmer mich sofort drum!',
      register: 'informal',
      en: 'That one\'s on me — I\'ll straighten it out right away.',
      ne: 'यो मेरो गल्ती हो — म अहिले नै सबै ठिक पारिहाल्छु।',
      note: {
        en: '"Geht auf meine Kappe" sounds grown-up, accountable, and zero-drama.',
        ne: '"Geht auf meine Kappe" भन्दा समझदार र जिम्मेवार सुनिन्छ।',
      },
    },
    {
      id: 'sf-34-p-8',
      de: 'Ich korrigiere es sofort — das Update kommt bis spätestens 14 Uhr.',
      register: 'neutral',
      en: 'I\'m fixing it right away — the update will be in by 2 p.m. at the latest.',
      ne: 'म अहिले नै सच्याइहाल्छु — ढिलोमा दिउँसो २ बजेसम्म पूरा अपडेट आउँछ।',
      note: {
        en: 'Showing the fix is already underway immediately restores trust.',
        ne: 'समाधान सुरु भइसक्यो भनेर बताउँदा विश्वास तुरुन्तै फर्किन्छ।',
      },
    },
    {
      id: 'sf-34-p-9',
      de: 'Damit das nicht noch mal passiert, checke ich die Termine ab sofort doppelt.',
      register: 'neutral',
      en: 'So that doesn\'t happen again, I\'ll double-check the dates from now on.',
      ne: 'यस्तो फेरि नदोहोरियोस् भनेर अबदेखि म मिति दुईपटक जाँच्छु।',
      note: {
        en: 'Adding a concrete prevention step turns a mistake into proof of reliability.',
        ne: 'रोकथामको ठोस उपाय थप्दा सानो गल्तीपछि पनि तपाईंको भरपर्दो छवि बन्छ।',
      },
    },
    {
      id: 'sf-34-p-10',
      de: 'Kurze Übergabe: Punkt eins ist durch, bei Punkt zwei warte ich noch auf Antwort.',
      register: 'informal',
      en: 'Quick hand-off: item one is done, on item two I\'m still waiting for a reply.',
      ne: 'छोटो जिम्मा: पहिलो काम सकियो, दोस्रोमा अझै जवाफ कुरिरहेकी छु।',
      note: {
        en: 'Short bulleted hand-offs keep shifts stress-free for everyone.',
        ne: 'छोटो र बुँदागत रूपमा जिम्मा लगाउँदा अर्को सिफ्टको साथीलाई काम गर्न एकदम सजिलो हुन्छ।',
      },
    },
    {
      id: 'sf-34-p-11',
      de: 'Auf eine Sache musst du nachher noch achten: Frau Weber ruft um drei an.',
      register: 'informal',
      en: 'One thing you still need to watch for later: Frau Weber is calling at three.',
      ne: 'एकछिनमा एउटा कुरामा ध्यान देऊ है: तीन बजे फ्राउ वेबरको फोन आउँछ।',
      note: {
        en: 'Highlighting the single open flag prevents surprises after you leave.',
        ne: 'तपाईं निस्केपछि आउने मुख्य काम पहिल्यै भनिदिँदा अर्को साथी अलमलिनु पर्दैन।',
      },
    },
    {
      id: 'sf-34-p-12',
      de: 'Sagen Sie mir einfach Bescheid, wenn ich noch etwas für Sie tun kann.',
      register: 'formal',
      en: 'Just let me know if there\'s anything else I can do for you.',
      ne: 'मैले अरू केही सहयोग गर्न सक्ने भए भन्नुहोला है।',
      note: {
        en: 'Warm closing line at a clinic counter, café, or customer desk.',
        ne: 'क्लिनिक, क्याफे वा रिसेप्सनमा कुराकानी टुङ्ग्याउने मिठो वाक्य।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Gratitude + Action calms upset people fast',
        ne: 'धेरै माफी होइन — धन्यवाद र तुरुन्त समाधानले तनाव घटाउँछ',
      },
      body: {
        en: 'When someone is annoyed after waiting 25 minutes, repeating "Es tut mir so leid!" five times can make you sound flustered and keeps the focus on the delay. Flip it: thank them warmly ("Vielen Dank für Ihre Geduld"), validate once ("Ich verstehe total, dass das ärgerlich ist"), and pivot straight to what you CAN do right now.',
        ne: 'पच्चीस मिनेट कुरेर कोही रिसाएको बेला बारम्बार "माफ गर्नुहोला" मात्र भनिरहँदा मान्छे अझ आत्तिएको देखिन्छ। बरु सुरुमा धैर्यको लागि धन्यवाद दिनुहोस् ("Vielen Dank für Ihre Geduld"), एकपटक भावना बुझिदिनुहोस् अनि सीधै अहिले के समाधान दिन सकिन्छ त्यता लैजानुहोस्।',
      },
      examples: [
        {
          de: 'Danke für Ihre Geduld — ich schaue jetzt direkt nach Ihrer Akte.',
          en: 'Thanks for your patience — I\'m checking your file right now.',
          ne: 'धैर्यको लागि धन्यवाद — म अहिले नै तपाईंको फाइल हेरिहाल्छु।',
        },
        {
          de: 'Was ich sofort machen kann: Ich rufe direkt im Labor an.',
          en: 'What I can do right away: I\'ll call the lab directly.',
          ne: 'म तुरुन्त गर्न सक्ने कुरा: अहिले नै ल्याबमा सिधै फोन गर्छु।',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'The German 3-step mistake formula: Own -> Fix -> Prevent',
        ne: 'गल्ती हुँदाको ३-चरण जर्मन सूत्र: स्वीकार्नु -> सच्याउनु -> दोहोरिन नदिनु',
      },
      body: {
        en: 'Everyone slips up at work. In Germany, hiding a mistake or giving long excuses hurts trust far more than the mistake itself. Follow three calm sentences: 1) Own it ("Geht auf meine Kappe"), 2) State the fix ("Ich hab die Korrektur schon geschickt"), 3) Name one tiny prevention step.',
        ne: 'काम गर्दा सानोतिनो गल्ती जोसुकैबाट हुन्छ। जर्मनीमा गल्ती लुकाउनु वा लामो बहाना बनाउनु गल्तीभन्दा ठूलो समस्या मानिन्छ। शान्तसँग तीन वाक्य भन्नुहोस्: १) जिम्मा लिनुहोस् ("Geht auf meine Kappe"), २) समाधान बताउनुहोस्, र ३) अबदेखि नदोहोरियोस् भनेर सानो उपाय भन्नुहोस्।',
      },
      table: {
        caption: {
          en: 'Turning a slip-up into trust',
          ne: 'सानो गल्तीलाई विश्वासमा बदल्ने तरिका',
        },
        head: ['Step', 'Natural German line', 'Why it works'],
        rows: [
          ['1. Own it', 'Das geht auf meine Kappe!', 'Zero excuses, instant credibility'],
          ['2. Fix it', 'Ich bieg\'s sofort gerade — Update bis 14 Uhr.', 'Clear action + deadline'],
          ['3. Prevent it', 'Damit das nicht noch mal passiert, checke ich doppelt.', 'Shows reliability going forward'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Calm warmth without shrinking yourself',
        ne: 'नम्र र सहयोगी बन्ने, तर नडराई र नदबिई बोल्ने',
      },
      body: {
        en: 'Nepali hospitality gives you a huge natural gift in German customer or patient care: genuine warmth! Just keep your posture steady and voice calm — even with an irritated customer, polite German "Sie" keeps both of you on equal, respectful footing.',
        ne: 'नेपाली आतिथ्य र मिजासिलो स्वभाव जर्मनीको ग्राहक वा बिरामी सेवामा तपाईंको ठूलो शक्ति हो! रिसाएको ग्राहकअगाडि पनि नडराउनुहोस् र आवाज शान्त राख्नुहोस् — औपचारिक "Sie" ले तपाईं र ग्राहक दुवैलाई बराबर सम्मानको तहमा राख्छ।',
      },
      examples: [
        {
          de: 'Ich verstehe Ihren Ärger, und ich helfe Ihnen jetzt gern weiter.',
          en: 'I understand your frustration, and I\'m happy to help you from here.',
          ne: 'तपाईंलाई रिस उठ्नु स्वाभाविक हो, अब म खुसीसाथ तपाईंलाई सघाउँछु।',
        },
        {
          de: 'Kurze Übergabe: Alles läuft, nur Punkt zwei ist noch offen.',
          en: 'Quick hand-off: everything\'s running smoothly, only point two is still open.',
          ne: 'छोटो जिम्मा: सब ठिक चलिरहेको छ, बुँदा दुई मात्र बाँकी छ।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Es tut mir unendlich leid, ich bin schuld an der Verzögerung.',
      spoken: 'Danke, dass Sie so geduldig waren — ich kümmere mich jetzt direkt darum!',
      note: {
        en: 'Gratitude + action calms upset people far faster than nervous over-apologizing.',
        ne: 'आत्तिएर धेरै माफी माग्नुभन्दा धन्यवाद र तुरुन्त कदमले रिसाएको मान्छे छिटो शान्त हुन्छ।',
      },
    },
    {
      textbook: 'Mir ist bedauerlicherweise ein Missgeschick unterlaufen.',
      spoken: 'Geht auf meine Kappe — ich bieg\'s gleich wieder gerade.',
      note: {
        en: '"Mein Fehler" or "Geht auf meine Kappe" ("that one\'s on me") sounds grown-up, accountable, and calm.',
        ne: '"Mein Fehler" वा "Geht auf meine Kappe" ("यो मेरो गल्ती हो") एकदम समझदार र भरपर्दो सुनिन्छ।',
      },
    },
    {
      textbook: 'Ich übermittle nun den aktuellen Arbeitsstand.',
      spoken: 'Kurz zur Übergabe: Alles läuft, nur auf Punkt zwei musst du nachher achten.',
      note: {
        en: 'Three crisp bullet points make a golden shift hand-off.',
        ne: 'तीनवटा छोटा बुँदाले सिफ्टको जिम्मा लगाउने काम एकदम सफा र सजिलो बनाउँछ।',
      },
    },
    {
      textbook: 'Wir gewähren Ihnen aus Entgegenkommen einen Preisnachlass.',
      spoken: 'Das übernehmen wir aus Kulanz natürlich gern für Sie!',
      note: {
        en: 'Using "aus Kulanz" feels generous and professional in German service.',
        ne: '"aus Kulanz" भन्दा ग्राहकले विशेष सम्मान र सद्भाव पाएको महसुस गर्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-34-v-1',
      de: 'Geduld',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'patience',
      ne: 'धैर्य',
      example: {
        de: 'Vielen Dank für Ihre Geduld heute Morgen!',
        en: 'Thank you so much for your patience this morning!',
        ne: 'आज बिहानको तपाईंको धैर्यको लागि धेरै धन्यवाद!',
      },
    },
    {
      id: 'sf-34-v-2',
      de: 'Lösung',
      article: 'die',
      plural: 'die Lösungen',
      pos: 'noun',
      en: 'solution',
      ne: 'समाधान',
      example: {
        de: 'Wir finden dafür bestimmt schnell eine gute Lösung.',
        en: 'We\'ll definitely find a good solution for that quickly.',
        ne: 'हामी यसको लागि पक्कै छिट्टै राम्रो समाधान निकाल्छौँ।',
      },
    },
    {
      id: 'sf-34-v-3',
      de: 'Beschwerde',
      article: 'die',
      plural: 'die Beschwerden',
      pos: 'noun',
      en: 'complaint',
      ne: 'गुनासो / उजुरी',
      example: {
        de: 'Wir nehmen jede Beschwerde ernst und melden uns schnell.',
        en: 'We take every complaint seriously and get back quickly.',
        ne: 'हामी हरेक गुनासोलाई ध्यान दिएर सुन्छौँ र छिट्टै जवाफ दिन्छौँ।',
      },
    },
    {
      id: 'sf-34-v-4',
      de: 'Übergabe',
      article: 'die',
      plural: 'die Übergaben',
      pos: 'noun',
      en: 'shift hand-off / handover',
      ne: 'काम वा सिफ्टको जिम्मा लगाउने कुरा',
      example: {
        de: 'Vor dem Feierabend mache ich eine kurze Übergabe mit Lena.',
        en: 'Before clocking off, I do a quick hand-off with Lena.',
        ne: 'काम सकिनुअघि म लेनालाई छोटो सिफ्टको जिम्मा बुझाउँछु।',
      },
    },
    {
      id: 'sf-34-v-5',
      de: 'Kulanz',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'goodwill / courtesy gesture',
      ne: 'ग्राहकप्रतिको सद्भाव / विशेष सहुलियत',
      example: {
        de: 'Aus Kulanz tauschen wir den Artikel auch ohne Bon um.',
        en: 'As a goodwill gesture, we\'ll exchange the item even without a receipt.',
        ne: 'विशेष सहुलियतस्वरूप हामी बिल नभए पनि सामान साटिदिन्छौँ।',
      },
    },
    {
      id: 'sf-34-v-6',
      de: 'Korrektur',
      article: 'die',
      plural: 'die Korrekturen',
      pos: 'noun',
      en: 'correction',
      ne: 'सुधार / सच्याइ',
      example: {
        de: 'Ich schicke allen sofort eine kurze Korrektur per Mail.',
        en: 'I\'ll send everyone a quick correction by email right away.',
        ne: 'म सबैलाई तुरुन्तै इमेलमा सच्याएको छोटो सूचना पठाउँछु।',
      },
    },
    {
      id: 'sf-34-v-7',
      de: 'Missverständnis',
      article: 'das',
      plural: 'die Missverständnisse',
      pos: 'noun',
      en: 'misunderstanding',
      ne: 'गलतफहमी',
      example: {
        de: 'Gut, dass wir das Missverständnis direkt klären konnten.',
        en: 'Good that we could clear up the misunderstanding right away.',
        ne: 'गलतफहमी तुरुन्तै सुल्झाउन सक्यौँ, एकदम राम्रो भयो।',
      },
    },
    {
      id: 'sf-34-v-8',
      de: 'ärgerlich',
      pos: 'adj',
      en: 'annoying / frustrating',
      ne: 'रिस उठ्ने / दिक्कलाग्दो',
      example: {
        de: 'Ich verstehe total, dass die Wartezeit ärgerlich ist.',
        en: 'I totally understand that the wait is frustrating.',
        ne: 'कुर्नु पर्दा दिक्क लाग्छ भन्ने कुरा म पूरै बुझ्छु।',
      },
    },
    {
      id: 'sf-34-v-9',
      de: 'beruhigen',
      pos: 'verb',
      en: 'to calm down / reassure',
      ne: 'शान्त पार्नु',
      example: {
        de: 'Mit einer klaren Antwort konnte sie den Kunden schnell beruhigen.',
        en: 'With a clear answer she could calm the customer down quickly.',
        ne: 'स्पष्ट जवाफ दिएर उनले ग्राहकलाई छिट्टै शान्त पारिन्।',
      },
    },
    {
      id: 'sf-34-v-10',
      de: 'regeln',
      pos: 'verb',
      en: 'to sort out / arrange / handle',
      ne: 'मिलाउनु / समाधान गर्नु',
      example: {
        de: 'Keine Sorge, das regle ich heute noch für Sie!',
        en: 'Don\'t worry, I\'ll sort that out for you today!',
        ne: 'चिन्ता नगर्नुहोस्, म यो आजै तपाईंको लागि मिलाइदिन्छु!',
      },
    },
    {
      id: 'sf-34-v-11',
      de: 'geradebiegen',
      pos: 'verb',
      en: 'to straighten out / fix a slip-up',
      ne: 'बिग्रेको कुरा सच्याउनु / ठिक पार्नु',
      example: {
        de: 'Mein Fehler — ich biege das bis Mittag wieder gerade.',
        en: 'My mistake — I\'ll straighten it out by noon.',
        ne: 'मेरो गल्ती हो — म दिउँसोसम्म फेरि सबै ठिक पारिहाल्छु।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber has been waiting 25 minutes and is frustrated. Thank her for her patience and validate her feelings.',
        ne: 'फ्राउ वेबर २५ मिनेट कुरेर रिसाएकी छिन्। धैर्यको लागि धन्यवाद दिएर उनको भावना बुझिदिनुहोस्।',
      },
      cue: { de: 'Ich warte hier seit fast einer halben Stunde — so geht das nicht!', speaker: 'weber' },
      model: { de: 'Vielen Dank für Ihre Geduld — ich verstehe absolut, dass das gerade ärgerlich ist.', speaker: 'lakshmi' },
      explain: {
        en: 'Gratitude + calm validation immediately lowers the temperature.',
        ne: 'धन्यवाद र शान्त बुझाइले रिसाएको मान्छेलाई तुरुन्त नरम बनाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Now pivot straight to action: tell Frau Weber you\'ll see what you can sort out right away.',
        ne: 'अब सीधै समाधानतिर लाग्नुहोस्: अहिले तुरुन्त के मिलाउन सकिन्छ हेरौँ भन्नुहोस्।',
      },
      cue: { de: 'Ich habe in einer halben Stunde meinen nächsten Termin.', speaker: 'weber' },
      model: { de: 'Lassen Sie uns schauen, was ich sofort für Sie regeln kann.', speaker: 'lakshmi' },
      explain: {
        en: 'Action-focused language builds confidence and moves past the delay.',
        ne: 'समाधानमा केन्द्रित बोलीले ग्राहकलाई तुरुन्त राहत दिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias catches a wrong date you sent in an email. Own it cleanly and promise the correction by 2 p.m.',
        ne: 'तोबियासले तपाईंको इमेलमा गलत मिति भेट्टाए। खुला रूपमा जिम्मा लिएर २ बजेसम्म सच्याउँछु भन्नुहोस्।',
      },
      cue: { de: 'Hey, in der Mail an die Kunden stand leider das falsche Datum.', speaker: 'tobias' },
      model: { de: 'Das geht auf meine Kappe — ich korrigiere es gleich, Update bis 14 Uhr.', speaker: 'lakshmi' },
      explain: {
        en: 'Own + Fix + Deadline = peak German workplace accountability.',
        ne: 'जिम्मा लिने + सच्याउने + समय तोक्ने = जर्मन अफिसमा सबैभन्दा भरपर्दो शैली।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Add a quick prevention step so Tobias knows it won\'t repeat.',
        ne: 'यस्तो फेरि नदोहोरियोस् भनेर एउटा सानो रोकथामको उपाय पनि थप्नुहोस्।',
      },
      cue: { de: 'Danke fürs schnelle Korrigieren! Wie vermeiden wir das nächstes Mal?', speaker: 'tobias' },
      model: { de: 'Damit das nicht noch mal passiert, checke ich die Termine ab sofort vorab doppelt.', speaker: 'lakshmi' },
      explain: {
        en: 'Simple prevention habits show maturity without over-dramatizing a small error.',
        ne: 'सानो सावधानीको बानी बताउँदा गल्तीलाई धेरै तन्काउनु पर्दैन र समझदारी देखिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your shift is ending. Give Lena a crisp two-point hand-off mentioning Frau Weber\'s 3 p.m. callback.',
        ne: 'तपाईंको सिफ्ट सकियो। फ्राउ वेबरको ३ बजेको फोनबारे बताउँदै लेनालाई छोटो जिम्मा दिनुहोस्।',
      },
      cue: { de: 'Hey, ich übernehme! Was steht heute Nachmittag noch an?', speaker: 'lena' },
      model: { de: 'Kurze Übergabe: Punkt eins ist durch, und Frau Weber ruft um drei zurück.', speaker: 'lakshmi' },
      explain: {
        en: 'Short, structured hand-offs make you every coworker\'s favorite teammate.',
        ne: 'छोटो र व्यवस्थित रूपमा जिम्मा लगाउँदा तपाईं सबै सहकर्मीको मनपर्ने साथी बन्नुहुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Next time something takes longer than planned (even at home or in a café), replace an anxious "Sorry!" with a warm "Vielen Dank für deine/Ihre Geduld!" and notice how calmly people respond.',
    ne: 'अर्को पटक कुनै काम अलि ढिला हुँदा आत्तिएर "सरी" भन्नुको सट्टा मुस्कानसहित "Vielen Dank für deine/Ihre Geduld!" भनेर अभ्यास गर्नुहोस् र मान्छेको जवाफ कति शान्त हुन्छ हेर्नुहोस्।',
  },
};
