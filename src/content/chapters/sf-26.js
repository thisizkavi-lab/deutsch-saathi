// Part III · Chapter 26 — Referat, Lerngruppe, Sprechstunde & Noten
export default {
  id: 'sf-26',
  level: 'III',
  unit: 'studium-ausbildung',
  status: 'ready',
  scene: 'classroom-campus',
  title: {
    de: 'Referat, Lerngruppe, Sprechstunde & Noten',
    en: 'Group Projects, Office Hours, Extensions & Grades',
    ne: 'ग्रुप प्रोजेक्ट, टिचर भेट, म्याद थप र ग्रेड',
  },

  canDo: [
    {
      en: 'Organize a German study group, borrow missed lecture notes, and split Referat slides fairly.',
      ne: 'स्टडी ग्रुप मिलाउन, छुटेको क्लासको नोट माग्न र प्रेजेन्टेसनको काम बराबर बाँड्न सक्छु।',
    },
    {
      en: 'Drop into a professor\'s Sprechstunde to request a short deadline extension or a reference letter politely.',
      ne: 'टिचरको Sprechstunde मा गएर म्याद थप्न वा सिफारिस पत्र (Gutachten) का लागि नम्र भएर सोध्न सक्छु।',
    },
    {
      en: 'Understand German 1,0–5,0 grades and use Klausureinsicht to learn from feedback.',
      ne: 'जर्मन १.० देखि ५.० सम्मको ग्रेड प्रणाली बुझ्न र परीक्षा पेपर हेर्न (Klausureinsicht) जान सक्छु।',
    },
  ],

  situation: {
    en: 'Exam season is ramping up in Köln: Lakshmi organizes a Lerngruppe with Jonas and Hannah to split their Referat cleanly, then visits Frau Weber\'s Sprechstunde about a short Fristverlängerung and a scholarship reference. Afterwards, she decodes her latest Klausur grade with Hannah.',
    ne: 'कोलोनमा परीक्षाको समय नजिकिँदै छ: लक्ष्मी जोनास र हान्नासँग स्टडी ग्रुपमा प्रेजेन्टेसनको काम बाँड्छिन्, अनि फ्राउ वेबरको Sprechstunde मा म्याद थप र छात्रवृत्ति सिफारिसबारे कुरा गर्छिन्। त्यसपछि उनी हान्नासँग आफ्नो परीक्षा ग्रेडबारे गफ गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Study group & splitting a Referat fairly',
        ne: 'स्टडी ग्रुप र प्रेजेन्टेसन काम बाँड्ने',
      },
      setting: {
        en: '3:00 p.m., study corner on campus with Jonas and Hannah — casual "du".',
        ne: 'दिउँसो ३ बजे, कलेजको स्टडी कर्नरमा जोनास र हान्नासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lakshmi',
          de: 'Hey Jonas, warst du gestern da? Kannst du mir deine Mitschrift schicken?',
          spoken: 'Hey Jonas, warst du gestern da? Schickst du mir kurz deine Mitschrift?',
          en: 'Hey Jonas, were you in class yesterday? Can you send me your notes?',
          ne: 'हे जोनास, हिजो क्लास गएको थियौ? मलाई तिम्रो नोट पठाइदिन सक्छौ?',
          focus: ['Mitschrift schicken'],
        },
        {
          id: 'd1-2',
          speaker: 'jonas',
          de: 'Klar, lad ich dir gleich hoch! Wollen wir unser Referat kurz aufteilen?',
          en: 'Sure, I\'ll upload it for you right away! Wanna split up our presentation?',
          ne: 'पक्का, अहिले नै अपलोड गरिदिन्छु! हाम्रो प्रेजेन्टेसनको काम बाँडौँ न?',
          focus: ['Referat kurz aufteilen'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Super Idee! Wer übernimmt welchen Teil? Ich mache gern die Einleitung.',
          en: 'Great idea! Who\'s taking which part? I\'m happy to do the intro.',
          ne: 'राम्रो आइडिया! कसले कुन भाग लिने? सुरुको भाग म गरिहाल्छु नि।',
          focus: ['Wer übernimmt welchen Teil?'],
        },
        {
          id: 'd1-4',
          speaker: 'hannah',
          de: 'Ich nehm die Beispiele am Ende. Jonas, passt dir der Hauptteil?',
          en: 'I\'ll take the examples at the end. Jonas, does the main section work for you?',
          ne: 'अन्तिम भागका उदाहरण म लिन्छु। जोनास, तिमीलाई बीचको मुख्य भाग ठिक छ?',
          focus: ['Hauptteil'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Läuft! Sollen wir Donnerstagabend kurz checken, wie weit wir mit den Folien sind?',
          en: 'Sounds good! Should we check in Thursday evening on how our slides are going?',
          ne: 'ठिक छ! बिहीबार बेलुका स्लाइड कति पुग्यो भनेर एकछिन हेरौँ न?',
          focus: ['Folien'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Perfekt! Und wenn jemand festhängt, einfach kurz melden — wir kriegen das hin.',
          en: 'Perfect! And if anyone gets stuck, just text — we\'ve got this.',
          ne: 'एकदम ठिक! अनि कोही कतै अड्कियो भने तुरुन्त म्यासेज गर है — हामी मिलाइहाल्छौँ।',
          focus: ['wir kriegen das hin'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'In office hours: extension, exam review & reference',
        ne: 'टिचर भेटमा म्याद थप, पेपर हेर्ने र सिफारिसको कुरा',
      },
      setting: {
        en: '11:00 a.m., Frau Weber\'s Sprechstunde — polite formal "Sie".',
        ne: 'बिहान ११ बजे, फ्राउ वेबरको Sprechstunde मा — औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'office-desk',
      lines: [
        {
          id: 'd2-1',
          speaker: 'weber',
          de: 'Guten Tag, Frau Shrestha! Kommen Sie rein — worum geht es denn?',
          en: 'Hello, Ms. Shrestha! Come on in — what can I help you with?',
          ne: 'नमस्ते, फ्राउ श्रेष्ठ! भित्र आउनुहोस् — के विषयमा कुरा गर्नु थियो?',
          focus: ['worum geht es denn'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Danke für Ihre Zeit! Wäre eine kurze Fristverlängerung um drei Tage möglich?',
          en: 'Thanks for your time! Would a short three-day extension be possible?',
          ne: 'समय दिनुभएकोमा धन्यवाद! के तीन दिनको सानो म्याद थप सम्भव होला?',
          focus: ['Fristverlängerung'],
        },
        {
          id: 'd2-3',
          speaker: 'weber',
          de: 'Wenn Sie letzte Woche krank waren, natürlich. Schicken Sie mir kurz das Attest.',
          en: 'If you were sick last week, of course. Just send me the doctor\'s note.',
          ne: 'अघिल्लो हप्ता बिरामी हुनुहुन्थ्यो भने अवश्य। मलाई डाक्टरको कागज पठाइदिनुहोस् है।',
          focus: ['Attest'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Mache ich heute noch! Könnte ich mir bei der Klausureinsicht meine Fehler ansehen?',
          spoken: 'Mach ich heut noch! Kann ich mir bei der Klausureinsicht meine Fehler anschauen?',
          en: 'I\'ll do that today! Could I look at my mistakes during exam review?',
          ne: 'आजै पठाउँछु! अनि पेपर हेर्ने बेला (Klausureinsicht) मैले कहाँ गल्ती गरेँ हेर्न मिल्छ?',
          focus: ['Klausureinsicht'],
        },
        {
          id: 'd2-5',
          speaker: 'weber',
          de: 'Sehr gern, Dienstag um vierzehn Uhr. Da gehen wir Ihre Fragen zusammen durch.',
          en: 'Gladly, Tuesday at 2 p.m. We\'ll go through your questions together then.',
          ne: 'अवश्य, मंगलबार दिउँसो २ बजे। त्यतिबेला तपाईंका प्रश्न सँगै हेरौँला।',
          focus: ['zusammen durch'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Hätten Sie eventuell Zeit, mir ein Gutachten für mein Stipendium zu schreiben?',
          en: 'Might you possibly have time to write a reference letter for my scholarship?',
          ne: 'के तपाईंले मेरो छात्रवृत्तिका लागि सिफारिस पत्र लेखिदिन भ्याउनुहुन्छ होला?',
          focus: ['Gutachten', 'Stipendium'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Decoding German grades after the Klausur',
        ne: 'परीक्षापछि जर्मन ग्रेड (१.०–५.०) बुझ्ने',
      },
      setting: {
        en: 'Outside the lecture building with Hannah right after grades are posted — casual "du".',
        ne: 'रिजल्ट आएपछि लेक्चर हलबाहिर हान्नासँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'classroom-campus',
      lines: [
        {
          id: 'd3-1',
          speaker: 'hannah',
          de: 'Die Noten sind online! Und, was hast du in der Klausur geschrieben?',
          en: 'Grades are online! So, what did you get on the exam?',
          ne: 'रिजल्ट अनलाइन आयो! अनि परीक्षामा तिम्रो कति ग्रेड आयो नि?',
          focus: ['was hast du', 'geschrieben'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Eine 2,3! Ich musste erst kurz umdenken — 1,0 ist hier ja top!',
          spoken: '\'Ne 2,3! Ich musste kurz umdenken — 1,0 ist hier ja das Beste!',
          en: 'A 2.3! I had to flip it in my head first — 1.0 is top here!',
          ne: '२.३ आयो! सुरुमा त झुक्किएँ — यहाँ १.० पो सबैभन्दा राम्रो हुन्छ नि!',
          focus: ['2,3', '1,0'],
        },
        {
          id: 'd3-3',
          speaker: 'hannah',
          de: 'Mega, Glückwunsch! 2,3 ist richtig gut — bis 4,0 hat man bestanden.',
          en: 'Awesome, congrats! 2.3 is really good — 4.0 and better is a pass.',
          ne: 'गजब, बधाई छ! २.३ त एकदम राम्रो हो — ४.० सम्म पास मानिन्छ।',
          focus: ['4,0', 'bestanden'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Zum Glück nicht durchgefallen! Bei dir auch alles gut gelaufen?',
          en: 'Thankfully didn\'t fail! Did everything go well for you too?',
          ne: 'धन्न फेल भइनँ! तिम्रो पनि सब राम्रै भयो नि?',
          focus: ['durchgefallen'],
        },
        {
          id: 'd3-5',
          speaker: 'hannah',
          de: 'Ja, \'ne 2,0! Gehst du nächste Woche trotzdem noch zur Klausureinsicht?',
          en: 'Yeah, a 2.0! Are you still going to exam review next week anyway?',
          ne: 'हो, २.० आयो! त्यति राम्रो आए पनि अर्को हप्ता पेपर हेर्न जान्छ्यौ?',
          focus: ['Klausureinsicht'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Auf jeden Fall — dann weiß ich genau, woran es lag!',
          en: 'Definitely — then I\'ll know exactly where I lost points!',
          ne: 'पक्का जान्छु — त्यसो गर्दा कहाँ अंक घट्यो भन्ने प्रस्ट थाहा हुन्छ!',
          focus: ['woran es lag'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-26-p-1',
      de: 'Hey, warst du gestern in der Vorlesung? Könntest du mir kurz deine Mitschrift schicken?',
      spoken: 'Warst du gestern da? Schickst du mir kurz deine Mitschrift?',
      register: 'informal',
      en: 'Hey, were you at the lecture yesterday? Could you quickly send me your notes?',
      ne: 'हे, हिजो लेक्चरमा गएको थियौ? मलाई तिम्रो नोट पठाइदिन सक्छौ?',
      note: {
        en: 'Saying "kurz" makes a favor request feel light and friendly among classmates.',
        ne: 'साथीसँग सहयोग माग्दा "kurz" थप्दा कुरा हलुका र मिठो सुनिन्छ।',
      },
    },
    {
      id: 'sf-26-p-2',
      de: 'Wollen wir kurz aufteilen, wer welche Folien macht?',
      register: 'informal',
      en: 'Shall we quickly split up who\'s making which slides?',
      ne: 'कसले कुन स्लाइड बनाउने भनेर एकछिन बाँडौँ न?',
      note: {
        en: 'Clear early division saves last-minute group-project stress.',
        ne: 'सुरुमै काम प्रस्ट बाँड्दा पछि ग्रुप प्रोजेक्टको तनाव हुँदैन।',
      },
    },
    {
      id: 'sf-26-p-3',
      de: 'Hey, wie kommst du mit deinem Teil voran? Brauchst du noch was?',
      register: 'informal',
      en: 'Hey, how are you getting along with your part? Do you need anything else?',
      ne: 'हे, तिम्रो भाग कति पुग्यो? अरू केही सहयोग चाहिन्छ?',
      note: {
        en: 'The warm, non-bossy way to nudge a quiet teammate.',
        ne: 'चुपचाप बसेको ग्रुप साथीलाई नरिसाई र नहेपी काम सोध्ने सबैभन्दा राम्रो तरिका।',
      },
    },
    {
      id: 'sf-26-p-4',
      de: 'Hätten Sie diese Woche noch kurz Zeit in der Sprechstunde?',
      register: 'formal',
      en: 'Would you still have a quick slot in office hours this week?',
      ne: 'के यो हप्ताको Sprechstunde मा तपाईंसँग अलि समय होला?',
      note: {
        en: 'German professors expect you to book Sprechstunde and bring 2–3 concrete questions.',
        ne: 'जर्मन प्रोफेसरलाई भेट्दा पहिल्यै समय लिएर २–३ वटा प्रस्ट प्रश्न तयार गरेर जानुपर्छ।',
      },
    },
    {
      id: 'sf-26-p-5',
      de: 'Wäre es möglich, die Abgabefrist um drei Tage zu verlängern?',
      register: 'formal',
      en: 'Would it be possible to extend the submission deadline by three days?',
      ne: 'के बुझाउने म्याद तीन दिन थप्न सम्भव होला?',
      note: {
        en: 'Ask BEFORE the deadline and suggest a concrete new date — lecturers respect proactive planning.',
        ne: 'म्याद सकिनुअघि नै नयाँ मिति तोकेर सोध्दा टिचरले तपाईंलाई जिम्मेवार ठान्छन्।',
      },
    },
    {
      id: 'sf-26-p-6',
      de: 'Ich war letzte Woche krank — das Attest reiche ich sofort nach.',
      register: 'formal',
      en: 'I was sick last week — I\'ll submit the doctor\'s certificate right away.',
      ne: 'म अघिल्लो हप्ता बिरामी थिएँ — डाक्टरको कागज तुरुन्तै बुझाइहाल्छु।',
      note: {
        en: 'An official "Attest" (medical note) unlocks extensions and exam withdrawals in Germany.',
        ne: 'जर्मनीमा बिरामी भएर म्याद थप्न वा परीक्षा सार्न डाक्टरको "Attest" चाहिन्छ।',
      },
    },
    {
      id: 'sf-26-p-7',
      de: 'Ich bin wegen der Klausureinsicht hier — könnten Sie mir kurz zeigen, woran es lag?',
      register: 'formal',
      en: 'I\'m here for exam review — could you briefly show me what went wrong?',
      ne: 'म पेपर हेर्न (Klausureinsicht) आएकी हुँ — कहाँ गल्ती भयो अलि देखाइदिन सक्नुहुन्छ?',
      note: {
        en: 'Every German uni gives you the right to inspect your graded exam — always go to learn!',
        ne: 'हरेक जर्मन युनिभर्सिटीमा जाँचिएको पेपर हेर्ने अधिकार हुन्छ — सिक्ने राम्रो मौका हो।',
      },
    },
    {
      id: 'sf-26-p-8',
      de: 'Hätten Sie eventuell Zeit, mir ein kurzes Gutachten für mein Stipendium zu schreiben?',
      register: 'formal',
      en: 'Might you have time to write a short reference letter for my scholarship?',
      ne: 'के मेरो छात्रवृत्तिका लागि सानो सिफारिस पत्र लेखिदिन भ्याउनुहुन्छ होला?',
      note: {
        en: 'Ask at least 3–4 weeks ahead and attach your CV plus a short summary of your goals.',
        ne: 'कम्तीमा ३–४ हप्ताअघि सोध्नुहोस् र आफ्नो सीभी अनि लक्ष्यको छोटो विवरण पनि पठाउनुहोस्।',
      },
    },
    {
      id: 'sf-26-p-9',
      de: 'Und, was hast du in der Klausur geschrieben?',
      spoken: 'Na, was hast du geschrieben?',
      register: 'informal',
      en: 'So, what grade did you get on the exam?',
      ne: 'अनि, परीक्षामा तिम्रो कति ग्रेड आयो?',
      note: {
        en: 'Students ask "Was hast du geschrieben?" instead of stiff "Welche Note hast du erhalten?" — and reply "\'Ne 2,3, bin mega zufrieden!"',
        ne: 'विद्यार्थीहरूले ग्रेड सोध्दा सहज भाषामा "Was hast du geschrieben?" भन्छन् र "\'Ne 2,3, bin mega zufrieden!" भनेर जवाफ दिन्छन्।',
      },
    },
    {
      id: 'sf-26-p-10',
      de: 'Zum Glück bestanden — eine 4,0 reicht!',
      spoken: 'Hauptsache bestanden — vier gewinnt!',
      register: 'informal',
      en: 'Luckily passed — a 4.0 is enough!',
      ne: 'धन्न पास भइयो — ४.० भए पुगिहाल्छ!',
      note: {
        en: 'Classic German student joke: "Vier gewinnt!" (4.0 wins — because 4,0 is the pass threshold).',
        ne: 'जर्मन विद्यार्थीको चर्चित ठट्टा: "Vier gewinnt!" — ४.० आए पनि पास भइयो भन्ने अर्थमा।',
      },
    },
    {
      id: 'sf-26-p-11',
      de: 'Wollen wir vor der Klausur eine kleine Lerngruppe gründen?',
      register: 'informal',
      en: 'Want to start a small study group before the exam?',
      ne: 'परीक्षाअघि एउटा सानो स्टडी ग्रुप बनाऔँ न?',
      note: {
        en: 'Explaining topics aloud in German inside a Lerngruppe boosts both grades and fluency.',
        ne: 'स्टडी ग्रुपमा जर्मनमै बुझाउँदै पढ्दा ग्रेड र बोल्ने बानी दुवै सुध्रिन्छ।',
      },
    },
    {
      id: 'sf-26-p-12',
      de: 'Könnten Sie mir ein kurzes Empfehlungsschreiben ausstellen?',
      register: 'formal',
      en: 'Could you issue me a brief recommendation letter?',
      ne: 'के मलाई एउटा छोटो सिफारिस पत्र बनाइदिन सक्नुहुन्छ?',
      note: {
        en: 'Use "Empfehlungsschreiben" for jobs/masters and "Gutachten" for scholarships/DAAD.',
        ne: 'जागिर वा मास्टर्सका लागि "Empfehlungsschreiben" र छात्रवृत्तिका लागि "Gutachten" भनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'German grades run backwards: 1,0 is best, 5,0 is fail!',
        ne: 'जर्मन ग्रेड उल्टो चल्छ: १.० उत्कृष्ट र ५.० फेल!',
      },
      body: {
        en: 'In Germany, lower numbers are better — and decimals use a comma (1,7, not 1.7). A 1,0 is top marks, anything around 2,0–2,7 is solid, 4,0 is the lowest passing grade ("Vier gewinnt!"), and 5,0 means failed (durchgefallen).',
        ne: 'जर्मनीमा सानो अंक राम्रो मानिन्छ र दशमलवमा कमा (,) लेखिन्छ। १.० सबैभन्दा उत्कृष्ट हो, २.०–२.७ राम्रो मानिन्छ, ४.० पास हुने अन्तिम सीमा हो, र ५.० आए फेल (durchgefallen) हुन्छ।',
      },
      table: {
        caption: {
          en: 'German university grade scale at a glance',
          ne: 'जर्मन युनिभर्सिटी ग्रेड तालिका',
        },
        head: ['Note', 'Meaning', 'Everyday feel'],
        rows: [
          ['1,0 – 1,5', 'sehr gut', 'Outstanding / top mark'],
          ['1,6 – 2,5', 'gut', 'Strong, very solid grade'],
          ['2,6 – 3,5', 'befriedigend', 'Okay / average pass'],
          ['3,6 – 4,0', 'ausreichend', 'Just passed ("Vier gewinnt!")'],
          ['5,0', 'nicht bestanden', 'Failed (durchgefallen)'],
        ],
      },
    },
    {
      kind: 'nepali',
      title: {
        en: 'Asking for an extension or Klausureinsicht is smart, not disrespectful',
        ne: 'म्याद थप्न वा पेपर हेर्न सोध्नु असभ्य होइन, बरु जिम्मेवारी हो',
      },
      body: {
        en: 'Coming from Nepal, you might hesitate to question a grade or ask a professor for extra days. In Germany, emailing early for a Fristverlängerung (with an Attest if sick) and attending Klausureinsicht to review your exam are completely normal signs of an engaged student.',
        ne: 'नेपालको बानीले गर्दा टिचरसँग म्याद थप्न वा जाँचिएको पेपर हेर्न सोध्न अलिकति लाज लाग्न सक्छ। तर जर्मनीमा बिरामी हुँदा पहिल्यै इमेल गरेर समय माग्नु र Klausureinsicht मा गएर गल्ती बुझ्नु एकदमै सामान्य र राम्रो बानी मानिन्छ।',
      },
      examples: [
        {
          de: 'Ich möchte gern verstehen, wie ich mich bei der nächsten Klausur verbessern kann.',
          en: 'I\'d like to understand how I can improve on the next exam.',
          ne: 'अर्को परीक्षामा कसरी सुधार गर्ने भनेर बुझ्न चाहन्छु।',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'How to nudge a quiet group-project teammate warmly',
        ne: 'ग्रुप प्रोजेक्टमा ढिला गर्ने साथीलाई नरिसाई कसरी सम्झाउने',
      },
      body: {
        en: 'German students appreciate directness, but accusing someone ("Du hast nichts gemacht!") kills group energy. Instead, check in warmly with a concrete next step and offer quick help.',
        ne: 'सीधै दोष लगाउनुभन्दा ("तिमीले केही गरेनौ!") मिठो तरिकाले कति पुग्यो भनेर सोध्ने र सहयोग चाहिए भन्नु भनिदिँदा काम छिटो र रमाइलोसँग बन्छ।',
      },
      examples: [
        {
          de: 'Hey, wie läuft\'s mit deinem Teil? Sag gern Bescheid, wenn du noch Quellen brauchst!',
          en: 'Hey, how\'s your section going? Let me know if you still need sources!',
          ne: 'हे, तिम्रो भाग कस्तो हुँदै छ? अरू सामग्री चाहिए भन है!',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich habe in der Klausur die Note 2,3 erhalten.',
      spoken: 'Ich hab \'ne 2,3 geschrieben — bin mega zufrieden!',
      note: {
        en: 'Remember: in Germany, 1,0 is the BEST grade and 5,0 is fail — the reverse of many other systems!',
        ne: 'याद राख्नुहोस्: जर्मनीमा १.० सबैभन्दा राम्रो ग्रेड हो र ५.० फेल — धेरै देशको भन्दा उल्टो!',
      },
    },
    {
      textbook: 'Du hast deinen Arbeitsanteil noch nicht geliefert.',
      spoken: 'Hey, wie läuft\'s mit deinem Teil? Brauchst du noch irgendwas von uns?',
      note: {
        en: 'Checking in warmly works way better than sounding like the group police.',
        ne: 'हप्काउनुभन्दा मिठो सोधपुछ गर्दा ग्रुपको काम धेरै छिटो र सहज रूपमा अगाडि बढ्छ।',
      },
    },
    {
      textbook: 'Darf ich einen Termin in Ihrer Sprechstunde vereinbaren?',
      spoken: 'Hätten Sie diese Woche noch kurz Zeit in der Sprechstunde?',
      note: {
        en: 'Always come to a German professor\'s Sprechstunde with 2–3 concrete, prepared questions.',
        ne: 'प्रोफेसरको Sprechstunde मा जाँदा सधैँ २–३ वटा प्रस्ट प्रश्न तयार पारेर जानुहोस्।',
      },
    },
    {
      textbook: 'Ich habe die Prüfung knapp bestanden.',
      spoken: 'Vier gewinnt — Hauptsache durch!',
      note: {
        en: 'Students playfully say "Vier gewinnt!" when a 4,0 gets them safely across the finish line.',
        ne: '४.० आएर बल्लतल्ल पास हुँदा जर्मन विद्यार्थीहरू ठट्टामा "Vier gewinnt!" भन्छन्।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-26-v-1',
      de: 'Referat',
      article: 'das',
      plural: 'die Referate',
      pos: 'noun',
      en: 'student presentation',
      ne: 'क्लास प्रेजेन्टेसन',
      example: {
        de: 'Nächsten Dienstag halten wir unser Referat zu dritt.',
        en: 'Next Tuesday the three of us are giving our presentation.',
        ne: 'अर्को मंगलबार हामी तीन जना मिलेर प्रेजेन्टेसन दिँदै छौँ।',
      },
    },
    {
      id: 'sf-26-v-2',
      de: 'Lerngruppe',
      article: 'die',
      plural: 'die Lerngruppen',
      pos: 'noun',
      en: 'study group',
      ne: 'स्टडी ग्रुप',
      example: {
        de: 'Unsere Lerngruppe trifft sich jeden Donnerstag in der Bib.',
        en: 'Our study group meets every Thursday in the library.',
        ne: 'हाम्रो स्टडी ग्रुप हरेक बिहीबार लाइब्रेरीमा भेटिन्छ।',
      },
    },
    {
      id: 'sf-26-v-3',
      de: 'Mitschrift',
      article: 'die',
      plural: 'die Mitschriften',
      pos: 'noun',
      en: 'lecture notes',
      ne: 'क्लासको नोट',
      example: {
        de: 'Danke für deine Mitschrift, die hat mir echt geholfen!',
        en: 'Thanks for your lecture notes, they really helped me!',
        ne: 'तिम्रो नोटको लागि धन्यवाद, त्यसले मलाई निकै सघायो!',
      },
    },
    {
      id: 'sf-26-v-4',
      de: 'Sprechstunde',
      article: 'die',
      plural: 'die Sprechstunden',
      pos: 'noun',
      en: 'professor\'s office hours',
      ne: 'टिचर भेट्ने समय',
      example: {
        de: 'Frau Weber hat mittwochs von elf bis zwölf Sprechstunde.',
        en: 'Frau Weber has office hours Wednesdays from eleven to twelve.',
        ne: 'फ्राउ वेबरको बुधबार ११ देखि १२ बजेसम्म भेट्ने समय हुन्छ।',
      },
    },
    {
      id: 'sf-26-v-5',
      de: 'Abgabe',
      article: 'die',
      plural: 'die Abgaben',
      pos: 'noun',
      en: 'submission / deadline hand-in',
      ne: 'बुझाउने काम / म्याद',
      example: {
        de: 'Die Abgabe der Hausarbeit ist am Freitag um Mitternacht.',
        en: 'The term paper submission is Friday at midnight.',
        ne: 'टर्म पेपर (Hausarbeit) बुझाउने अन्तिम समय शुक्रबार राति १२ बजे हो।',
      },
    },
    {
      id: 'sf-26-v-6',
      de: 'Fristverlängerung',
      article: 'die',
      plural: 'die Fristverlängerungen',
      pos: 'noun',
      en: 'deadline extension',
      ne: 'म्याद थप',
      example: {
        de: 'Wegen meiner Grippe habe ich eine Fristverlängerung bekommen.',
        en: 'Because of my flu, I got a deadline extension.',
        ne: 'मलाई फ्लु लागेकाले मैले म्याद थप पाएँ।',
      },
    },
    {
      id: 'sf-26-v-7',
      de: 'Klausur',
      article: 'die',
      plural: 'die Klausuren',
      pos: 'noun',
      en: 'written university exam',
      ne: 'लिखित परीक्षा',
      example: {
        de: 'Diesen Monat schreibe ich noch zwei wichtige Klausuren.',
        en: 'This month I still have two important written exams to take.',
        ne: 'यो महिना मेरो अझै दुइटा मुख्य लिखित परीक्षा छन्।',
      },
    },
    {
      id: 'sf-26-v-8',
      de: 'Note',
      article: 'die',
      plural: 'die Noten',
      pos: 'noun',
      en: 'grade / mark',
      ne: 'ग्रेड / अंक',
      example: {
        de: 'Mit einer Note von 2,0 bin ich super zufrieden.',
        en: 'With a grade of 2.0 I\'m super happy.',
        ne: '२.० ग्रेड आएर म एकदमै खुसी छु।',
      },
    },
    {
      id: 'sf-26-v-9',
      de: 'Klausureinsicht',
      article: 'die',
      plural: 'die Klausureinsichten',
      pos: 'noun',
      en: 'graded exam review session',
      ne: 'जाँचिएको पेपर हेर्ने समय',
      example: {
        de: 'Bei der Klausureinsicht konnte ich meine Fehler genau nachvollziehen.',
        en: 'During the exam review I could clearly see where I went wrong.',
        ne: 'पेपर हेर्ने बेला मैले आफ्ना गल्ती प्रस्ट बुझ्न पाएँ।',
      },
    },
    {
      id: 'sf-26-v-10',
      de: 'Gutachten',
      article: 'das',
      plural: 'die Gutachten',
      pos: 'noun',
      en: 'academic reference / evaluation letter',
      ne: 'सिफारिस वा मूल्याङ्कन पत्र',
      example: {
        de: 'Für das DAAD-Stipendium brauche ich ein Gutachten meiner Dozentin.',
        en: 'For the DAAD scholarship I need a reference from my lecturer.',
        ne: 'DAAD छात्रवृत्तिका लागि मलाई टिचरको सिफारिस पत्र चाहिन्छ।',
      },
    },
    {
      id: 'sf-26-v-11',
      de: 'bestehen',
      pos: 'verb',
      en: 'to pass (an exam)',
      ne: 'पास हुनु',
      example: {
        de: 'Hast du die Mathe-Klausur bestanden?',
        en: 'Did you pass the math exam?',
        ne: 'तिमी गणितको परीक्षामा पास भयौ?',
      },
    },
    {
      id: 'sf-26-v-12',
      de: 'durchfallen',
      pos: 'verb',
      en: 'to fail (an exam)',
      ne: 'फेल हुनु',
      example: {
        de: 'Keine Panik — selbst wenn man durchfällt, gibt es einen Zweitversuch.',
        en: 'Don\'t panic — even if you fail, there\'s a retake.',
        ne: 'नआत्तिऊ — फेल भए पनि फेरि परीक्षा दिने मौका हुन्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You missed yesterday\'s lecture because you were sick. Ask Jonas casually for his notes.',
        ne: 'हिजो बिरामी भएर क्लास छुट्यो। जोनाससँग सहज तरिकाले हिजोको नोट माग्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, schön, dass du wieder fit bist!', speaker: 'jonas' },
      model: { de: 'Danke! Warst du gestern in der Vorlesung? Könntest du mir kurz deine Mitschrift schicken?', speaker: 'lakshmi' },
      explain: {
        en: 'Warm, direct, and "kurz" keeps the ask casual.',
        ne: 'सहज र सिधा तरिकाले "kurz" थपेर माग्दा साथीलाई बोझ लाग्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Your group is meeting to plan a presentation. Suggest dividing who makes which slides.',
        ne: 'प्रेजेन्टेसनको योजना बनाउन ग्रुप भेला भएको छ। कसले कुन स्लाइड बनाउने बाँडौँ भन्नुहोस्।',
      },
      cue: { de: 'Okay, das Thema steht — wie gehen wir jetzt am besten vor?', speaker: 'hannah' },
      model: { de: 'Wollen wir kurz aufteilen, wer welche Folien macht? Ich übernehm gern die Einleitung.', speaker: 'lakshmi' },
      explain: {
        en: 'Volunteering for one concrete section immediately gets the group moving.',
        ne: 'आफूले एउटा भाग लिइहाल्दा ग्रुपको काम तुरुन्तै अगाडि बढ्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You were ill and need 3 extra days for your paper. Ask Frau Weber politely in office hours.',
        ne: 'बिरामी भएर काम बुझाउन ३ दिन थप समय चाहियो। फ्राउ वेबरसँग नम्र भएर माग्नुहोस्।',
      },
      cue: { de: 'Womit kann ich Ihnen heute helfen, Frau Shrestha?', speaker: 'weber' },
      model: { de: 'Wäre es möglich, die Abgabefrist um drei Tage zu verlängern? Das Attest reiche ich sofort nach.', speaker: 'lakshmi' },
      explain: {
        en: 'Naming the exact days + promising your Attest right away shows you\'re organized.',
        ne: 'ठ्याक्कै कति दिन चाहिने र Attest को कुरा राख्दा टिचरलाई विश्वास लाग्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'You want to see where you lost points on your exam. Ask Frau Weber about Klausureinsicht.',
        ne: 'परीक्षामा कहाँ अंक घट्यो भनेर हेर्न चाहनुहुन्छ। फ्राउ वेबरलाई पेपर हेर्नेबारे सोध्नुहोस्।',
      },
      cue: { de: 'Haben Sie sonst noch eine Frage zur letzten Klausur?', speaker: 'weber' },
      model: { de: 'Ja, könnte ich bei der Klausureinsicht kurz sehen, woran es lag?', speaker: 'lakshmi' },
      explain: {
        en: 'Curiosity-first phrasing ("woran es lag") feels collaborative, not defensive.',
        ne: 'गुनासो नगरी सिक्ने भावले "woran es lag" भन्दा टिचर खुसीसाथ बुझाइदिन्छन्।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks what grade you got on the exam. Tell her you got a 2,3 and you\'re super happy.',
        ne: 'हान्नाले परीक्षामा कति ग्रेड आयो सोध्छिन्। २.३ आयो र एकदम खुसी छु भन्नुहोस्।',
      },
      cue: { de: 'Und, hast du schon nachgeschaut? Was hast du geschrieben?', speaker: 'hannah' },
      model: { de: 'Ja, \'ne 2,3 — ich bin mega zufrieden!', speaker: 'lakshmi' },
      explain: {
        en: '"\'Ne 2,3" (= eine 2,3) sounds completely natural on any German campus.',
        ne: '"\'Ne 2,3" जर्मन कलेजहरूमा ग्रेड सुनाउने सबैभन्दा स्वाभाविक तरिका हो।',
      },
    },
  ],

  mission: {
    en: 'Say your polite office-hours extension request aloud once ("Wäre es möglich, die Abgabefrist um drei Tage zu verlängern?") and practice reading three German grades with commas ("1,7", "2,3", "4,0 — bestanden!").',
    ne: 'म्याद थप्न माग्ने वाक्य ("Wäre es möglich, die Abgabefrist um drei Tage zu verlängern?") ठूलो स्वरले भन्नुहोस् अनि जर्मनमा तीनवटा ग्रेड ("1,7", "2,3", "4,0 — bestanden!") उच्चारण गरेर अभ्यास गर्नुहोस्।',
  },
};
