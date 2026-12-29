// Part I · Chapter 06 — Voll mein Ding / Nicht so meins
export default {
  id: 'sf-06',
  level: 'I',
  unit: 'kontakte',
  status: 'ready',
  scene: 'choice-coffee-tea',
  title: {
    de: 'Voll mein Ding / Nicht so meins',
    en: 'Likes, Gentle Dislikes, Choices & Agreeing',
    ne: 'मन पर्ने, त्यति मन नपर्ने र कुरा मिलाउने',
  },

  canDo: [
    {
      en: 'Share what you love and pass gently on things that are not your vibe.',
      ne: 'आफूलाई मन पर्ने कुरा खुसीसाथ बताउन र मन नपर्ने कुरा नमीठो नलाग्ने गरी टार्न सक्छु।',
    },
    {
      en: 'Choose cleanly between options or stay flexible with "Mir egal, passt beides."',
      ne: 'दुई विकल्पमध्ये सजिलै एउटा छान्न वा "दुवै चल्छ" भन्न सक्छु।',
    },
    {
      en: 'Agree with positive or negative takes and disagree softly without awkwardness.',
      ne: 'अरूको कुरामा हो मा हो मिलाउन, नकारात्मक कुरामा पनि साथ दिन र नबाझी फरक विचार राख्न सक्छु।',
    },
  ],

  situation: {
    en: 'Over coffee and cake in Köln with Jonas and Lena, Lakshmi shares what she enjoys and skips sparkling water politely. She picks cleanly between plans and disagrees softly without killing the vibe.',
    ne: 'कोलोनमा जोनास र लेनासँग कफी र केक खाँदै गर्दा लक्ष्मी आफूलाई के मन पर्छ र के त्यति मन पर्दैन भनेर सहजै बताउँछिन्। झगडा नगरी फरक विचार राख्ने र सजिलै छान्ने तरिका यहाँ अभ्यास हुन्छ।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Coffee or tea? Choosing cleanly',
        ne: 'कफी कि चिया? छान्ने तरिका',
      },
      setting: {
        en: 'Afternoon at Jonas’s WG kitchen — casual "du".',
        ne: 'दिउँसो जोनासको WG किचनमा — सहज "du"।',
      },
      register: 'informal',
      scene: 'choice-coffee-tea',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Hey Lakshmi, willst du lieber Kaffee oder Tee?',
          spoken: "Hey, willst du lieber 'nen Kaffee oder Tee?",
          en: 'Hey Lakshmi, would you rather have coffee or tea?',
          ne: 'हे लक्ष्मी, तिमी बरु कफी खान्छौ कि चिया?',
          focus: ['lieber Kaffee oder Tee'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Lieber Tee, danke! Hast du vielleicht schwarzen Tee?',
          en: 'Tea, please! Do you happen to have black tea?',
          ne: 'बरु चिया है, धन्यवाद! तिमीसँग कालो चिया छ कि?',
          focus: ['Lieber Tee'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Klar, Schwarztee oder Chai. Mit Milch oder ohne?',
          en: 'Sure, black tea or chai. With milk or without?',
          ne: 'छ नि, कालो चिया कि मसला चिया। दूध हालेर कि नहाली?',
          focus: ['Mit Milch oder ohne?'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Oh, Chai mag ich total! Gern mit Hafermilch.',
          spoken: 'Oh, Chai ist voll mein Ding! Gern mit Hafermilch.',
          en: 'Oh, I love chai! With oat milk, please.',
          ne: 'ओहो, मसला चिया त मलाई एकदम मन पर्छ! ओट मिल्क हालेर है।',
          focus: ['mag ich total'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Und magst du noch ein Stück Apfelkuchen dazu?',
          spoken: "Willst du noch 'n Stück Apfelkuchen?",
          en: 'And would you like a slice of apple cake with that?',
          ne: 'अनि सँगै एक टुक्रा एप्पल केक पनि खान्छौ?',
          focus: ['ein Stück Apfelkuchen'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Ja, voll gern! Da sag ich nicht nein.',
          en: "Yes, gladly! I won't say no to that.",
          ne: 'हुन्छ, एकदम खुसीसाथ! त्यो त नाइँ भन्दिनँ है।',
          focus: ['voll gern'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Sharing takes & soft disagreement',
        ne: 'नबाझी आफ्नो विचार राख्ने',
      },
      setting: {
        en: 'At the table with Lena and Jonas — casual "du".',
        ne: 'टेबलमा लेना र जोनाससँग गफगाफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Trinkt ihr auch Wasser? Ich hab nur Sprudel da.',
          en: 'Want some water too? I only have sparkling water here.',
          ne: 'तिमीहरू पानी पनि खान्छौ? मसँग त ग्यास भएको पानी मात्र छ।',
          focus: ['Sprudel'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Ehrlich gesagt, Sprudel ist nicht so meins. Leitungswasser reicht!',
          en: "Honestly, sparkling water isn't really my thing. Tap water is fine!",
          ne: 'साँच्चै भन्नुपर्दा, ग्यास भएको पानी मलाई त्यति मन पर्दैन। धाराको पानी नै चल्छ!',
          focus: ['nicht so meins'],
        },
        {
          id: 'd2-3',
          speaker: 'jonas',
          de: 'Geht mir genauso! Ach, den Film gestern fand ich anfangs gar nicht gut.',
          spoken: 'Meins auch nicht! Den Film gestern fand ich anfangs gar nicht gut.',
          en: "Same here! Oh, I didn't like the movie yesterday at all at first.",
          ne: 'मलाई पनि त्यस्तै हो! ए, हिजोको फिल्म त मलाई सुरुमा पटक्कै राम्रो लागेन।',
          focus: ['gar nicht'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Ich auch nicht! Und wie fandest du ihn insgesamt, Lena?',
          en: 'Me neither! And how did you like it overall, Lena?',
          ne: 'मलाई पनि लागेन! अनि लेना, तिमीलाई पूरै फिल्म कस्तो लाग्यो?',
          focus: ['Ich auch nicht!'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Ich fand den richtig stark — total spannend am Ende.',
          en: 'I thought it was really great — super gripping at the end.',
          ne: 'मलाई त एकदम दमदार लाग्यो — अन्त्यतिर निकै रोचक थियो।',
          focus: ['richtig stark'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Stimmt schon, das Ende war gut, aber mir war er zu lang.',
          en: 'Fair point, the ending was good, though it felt too long to me.',
          ne: 'कुरा त सही हो, अन्त्य राम्रो थियो, तर मलाई अलि लामो लाग्यो।',
          focus: ['Stimmt schon'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Staying flexible & picking a plan',
        ne: 'योजना छान्ने र "दुवै चल्छ" भन्ने',
      },
      setting: {
        en: 'Deciding what to do next in Köln — casual "du".',
        ne: 'अब के गर्ने भनेर कोलोनमा प्लान बनाउँदै — सहज "du"।',
      },
      register: 'informal',
      scene: 'thinking-choice',
      lines: [
        {
          id: 'd3-1',
          speaker: 'jonas',
          de: 'Wollen wir danach noch raus oder lieber drin bleiben?',
          en: 'Should we head outside afterward or rather stay in?',
          ne: 'त्यसपछि अलि बाहिर घुम्न जाने कि बरु भित्रै बस्ने?',
          focus: ['lieber drin bleiben'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Mir egal, passt beides! Worauf hast du Lust?',
          en: "I don't mind, either works! What are you in the mood for?",
          ne: 'मलाई जे भए नि हुन्छ, दुवै चल्छ! तिमीलाई के गर्न मन छ?',
          focus: ['Mir egal', 'passt beides'],
        },
        {
          id: 'd3-3',
          speaker: 'jonas',
          de: 'Am Rhein ist es gerade schön. Oder lieber ins Kino?',
          en: "It's nice by the Rhine right now. Or rather go to the cinema?",
          ne: 'अहिले राइन नदी किनारतिर रमाइलो छ। कि बरु हलमा फिल्म हेर्न जाने?',
          focus: ['Am Rhein'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Kino klingt cool, aber heute geh ich lieber an den Rhein.',
          en: "Cinema sounds cool, but today I'd rather walk by the Rhine.",
          ne: 'फिल्म हेर्न नि रमाइलो हुन्छ, तर आज चाहिँ म बरु राइनतिरै जान्छु।',
          focus: ['geh ich lieber'],
        },
        {
          id: 'd3-5',
          speaker: 'jonas',
          de: 'Voll gut! Unterwegs noch was Kleines essen ist eh am besten.',
          spoken: 'Voll gut! Unterwegs noch was essen ist eh am besten.',
          en: 'Awesome! Grabbing a little bite on the way is best anyway.',
          ne: 'एकदम राम्रो! बाटोमै अलिअलि केही खानु त झन् सबैभन्दा राम्रो हुन्छ।',
          focus: ['Voll gut'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Top, seh ich genauso! Ich hol kurz meine Jacke.',
          en: 'Great, I agree! Let me grab my jacket real quick.',
          ne: 'सही हो, मेरो पनि त्यही विचार छ! म एकछिनमा ज्याकेट लिएर आउँछु।',
          focus: ['seh ich genauso'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-06-p-1',
      de: 'Oh, das mag ich total!',
      spoken: 'Voll mein Ding!',
      register: 'informal',
      en: 'Oh, I really love that!',
      ne: 'ओहो, यो त मलाई एकदम मन पर्छ!',
      note: {
        en: 'Warm, enthusiastic way to react to food, music, or ideas.',
        ne: 'खाना, गीत वा कुनै आइडिया एकदम मन पर्दा सहजै भन्न मिल्ने।',
      },
    },
    {
      id: 'sf-06-p-2',
      de: 'Ehrlich gesagt, das ist nicht so meins.',
      spoken: 'Ist nicht so mein Ding.',
      register: 'informal',
      en: "Honestly, that's not really my thing.",
      ne: 'साँच्चै भन्नुपर्दा, त्यो मलाई त्यति मन पर्दैन।',
      note: {
        en: 'Softens a dislike so it never sounds rude or judgmental.',
        ne: 'सीधै "मन पर्दैन" नभनी मिठो पाराले टार्न काम लाग्छ।',
      },
    },
    {
      id: 'sf-06-p-3',
      de: 'Ich nehme lieber Tee, danke.',
      spoken: 'Lieber Tee, danke.',
      register: 'neutral',
      en: 'I would rather have tea, thanks.',
      ne: 'म बरु चिया लिन्छु, धन्यवाद।',
      note: {
        en: 'Clean, polite way to pick your preference at a café or friend’s place.',
        ne: 'क्याफे वा साथीको घरमा आफ्नो रोजाइ स्पष्ट र विनम्र तरिकाले भन्न।',
      },
    },
    {
      id: 'sf-06-p-4',
      de: 'Ich auch!',
      register: 'neutral',
      en: 'Me too!',
      ne: 'मलाई पनि! / म पनि!',
      note: {
        en: 'Only use this to agree with a positive statement.',
        ne: 'सकारात्मक कुरामा मात्र सहमति जनाउँदा प्रयोग गर्ने।',
      },
    },
    {
      id: 'sf-06-p-5',
      de: 'Ich auch nicht!',
      register: 'neutral',
      en: 'Me neither!',
      ne: 'मलाई पनि होइन! / म पनि गर्दिनँ!',
      note: {
        en: 'Always add "nicht" when agreeing with a negative statement.',
        ne: 'नकारात्मक कुरामा "म पनि होइन" भन्नुपर्दा सधैँ "nicht" थप्नुपर्छ।',
      },
    },
    {
      id: 'sf-06-p-6',
      de: 'Total! Seh ich genauso.',
      spoken: 'Voll! Seh ich genauso.',
      register: 'informal',
      en: 'Totally! I see it the exact same way.',
      ne: 'एकदम! मेरो पनि ठ्याक्कै त्यही विचार छ।',
      note: {
        en: 'Natural everyday agreement among friends.',
        ne: 'साथीहरूसँग कुरा मिल्दा सबैभन्दा बढी बोलिने शैली।',
      },
    },
    {
      id: 'sf-06-p-7',
      de: "Stimmt schon, aber ich seh's ein bisschen anders.",
      register: 'informal',
      en: 'Fair point, though I see it a bit differently.',
      ne: 'कुरा त ठिकै हो, तर मलाई अलि फरक लाग्छ।',
      note: {
        en: 'Validates the other person first before giving your own take.',
        ne: 'पहिले अर्कोको कुरा मानेर अनि आफ्नो फरक धारणा राख्दा कुरा बिग्रँदैन।',
      },
    },
    {
      id: 'sf-06-p-8',
      de: 'Mir egal, passt beides!',
      register: 'informal',
      en: 'Either way is fine with me!',
      ne: 'मलाई जे भए नि हुन्छ, दुवै चल्छ!',
      note: {
        en: 'Adding "passt beides" makes "Mir egal" sound friendly, not bored.',
        ne: '"Mir egal" मात्र भन्दा रुखो लाग्न सक्छ; "passt beides" थप्दा मिठो सुनिन्छ।',
      },
    },
    {
      id: 'sf-06-p-9',
      de: 'Da sag ich nicht nein.',
      register: 'informal',
      en: "I won't say no to that.",
      ne: 'त्यसमा त म नाइँ भन्दिनँ है।',
      note: {
        en: 'Playful, warm way to accept cake, coffee, or a fun invite.',
        ne: 'केक, कफी वा रमाइलो अफर पाउँदा हाँसेर स्वीकार्ने चलनचल्तीको भनाइ।',
      },
    },
    {
      id: 'sf-06-p-10',
      de: 'Ich finde das richtig gut.',
      spoken: "Find ich voll gut!",
      register: 'informal',
      en: 'I think that is really good.',
      ne: 'मलाई त्यो एकदम राम्रो लाग्छ।',
      note: {
        en: '"finden" is the everyday German verb for giving opinions.',
        ne: 'कुनै कुरा कस्तो लाग्यो भन्न जर्मनमा "finden" धेरै प्रयोग हुन्छ।',
      },
    },
    {
      id: 'sf-06-p-11',
      de: 'Mir wäre der Nachmittag lieber.',
      register: 'formal',
      en: 'The afternoon would work better for me.',
      ne: 'मेरो लागि दिउँसोको समय बरु सजिलो हुन्थ्यो।',
      note: {
        en: 'Polite formal phrasing for teachers, offices, or doctors.',
        ne: 'टिचर, अफिस वा डाक्टरसँग समय छान्दा विनम्र तरिका।',
      },
    },
    {
      id: 'sf-06-p-12',
      de: 'Da bin ich ehrlich gesagt anderer Meinung.',
      register: 'formal',
      en: 'Honestly, I have a different opinion on that.',
      ne: 'साँच्चै भन्नुपर्दा, यसमा मेरो विचार अलि फरक छ।',
      note: {
        en: 'Calm, respectful disagreement for seminars or work.',
        ne: 'क्लास वा अफिसको छलफलमा शान्त भएर फरक मत राख्ने तरिका।',
      },
    },
  ],

  theory: [
    {
      kind: 'watch',
      title: {
        en: 'Positive vs. negative agreement: "Ich auch" vs. "Ich auch nicht"',
        ne: '"Ich auch" र "Ich auch nicht" नझुक्किनुहोस्',
      },
      body: {
        en: 'If someone says they do NOT like something, answering "Ich auch!" sounds confusing in German. Match a negative sentence with "Ich auch nicht!" every time.',
        ne: 'कसैले "मलाई यो मन पर्दैन" भन्दा "Ich auch!" भन्नुभयो भने अर्थ उल्टो जस्तो सुनिन्छ। नकारात्मक कुरामा साथ दिन सधैँ "Ich auch nicht!" भन्नुपर्छ।',
      },
      table: {
        caption: {
          en: 'Match the polarity',
          ne: 'वाक्यअनुसार जवाफ मिलाउनुहोस्',
        },
        head: ['Statement', 'Your reply', 'Meaning'],
        rows: [
          ['Ich mag Chai total!', 'Ich auch!', 'Me too! (मलाई पनि!)'],
          ['Ich mag keinen Sprudel.', 'Ich auch nicht!', 'Me neither! (मलाई पनि मन पर्दैन!)'],
          ['Ich hab heute keine Lust.', 'Ich auch nicht.', 'Same, I do not feel like it either.'],
        ],
      },
    },
    {
      kind: 'say',
      title: {
        en: 'Softening dislikes without sounding blunt',
        ne: 'मन नपरेको कुरा नरुखो गरी कसरी भन्ने?',
      },
      body: {
        en: 'Flat textbook phrases like "Das gefällt mir nicht" can sound sharp in casual chat. Everyday German softens the edge with "nicht so meins", "ehrlich gesagt", or "Stimmt schon, aber...".',
        ne: 'किताबको "Das gefällt mir nicht" साथीभाइमा अलि कडा सुनिन्छ। बोलचालमा "nicht so meins" वा "Stimmt schon, aber..." भन्यो भने कुरा एकदमै सहज रहन्छ।',
      },
      examples: [
        {
          de: 'Ist nicht so meins.',
          en: 'Not really my thing.',
          ne: 'मलाई त्यति मन पर्दैन / मेरो टाइपको होइन।',
        },
        {
          de: 'Stimmt schon, aber mir war der Film zu lang.',
          en: 'True, though the movie felt too long to me.',
          ne: 'कुरा त सही हो, तर मलाई फिल्म अलि लामो लाग्यो।',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: '"lieber" works just like Nepali "बरु"',
        ne: '"lieber" ठ्याक्कै नेपालीको "बरु" जस्तै हो',
      },
      body: {
        en: 'When picking between two options, Nepali slips in "बरु" (बरु चिया खान्छु). German does the exact same thing with "lieber" right after the verb — no need to build a long sentence.',
        ne: 'दुई कुरामध्ये एउटा छान्दा नेपालीमा हामी "बरु चिया खान्छु" भन्छौँ। जर्मनमा पनि क्रियापछि ठ्याक्कै "lieber" राखिदिए पुग्छ — छोटो र प्राकृतिक सुनिन्छ।',
      },
      examples: [
        {
          de: 'Ich trinke lieber Tee.',
          en: 'I would rather drink tea.',
          ne: 'म बरु चिया खान्छु।',
        },
        {
          de: 'Heute bleibe ich lieber zu Hause.',
          en: 'Today I would rather stay home.',
          ne: 'आज म बरु घरमै बस्छु।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Das gefällt mir nicht.',
      spoken: 'Ist nicht so meins.',
      note: {
        en: 'Much softer than flat "Das gefällt mir nicht" — you will also hear "Nicht so mein Ding" among friends.',
        ne: 'सीधै "मन पर्दैन" भन्नुभन्दा धेरै नरम सुनिन्छ; साथीहरूमाझ "Nicht so mein Ding" पनि उत्तिकै चल्छ।',
      },
    },
    {
      textbook: 'Ich stimme dir zu.',
      spoken: 'Total! Seh ich genauso.',
      note: {
        en: 'Almost nobody says "Ich stimme dir zu" over coffee — "Total!", "Voll!", or "Stimmt!" is real speech.',
        ne: 'साथीहरूसँग कफी खाँदा कोही पनि "Ich stimme dir zu" भन्दैनन्; "Total!", "Voll!" वा "Stimmt!" नै चल्छ।',
      },
    },
    {
      textbook: 'Ich mag auch keinen Sprudel.',
      spoken: 'Ich auch nicht!',
      note: {
        en: 'Quick and natural — just remember "auch nicht", never plain "Ich auch!" for negatives.',
        ne: 'छोटो र सटिक जवाफ — नकारात्मक कुरामा "auch nicht" नछुटाउनुहोला।',
      },
    },
    {
      textbook: 'Es ist mir gleichgültig.',
      spoken: 'Mir egal, passt beides!',
      note: {
        en: '"Gleichgültig" sounds like a novel; "Mir egal, passt beides" is friendly everyday German.',
        ne: '"Gleichgültig" किताबमा मात्र हुन्छ; बोलचालमा "Mir egal, passt beides!" भनिन्छ।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-06-v-1',
      de: 'Kaffee',
      article: 'der',
      plural: 'die Kaffees',
      pos: 'noun',
      en: 'coffee',
      ne: 'कफी',
      example: {
        de: 'Morgens trinke ich immer einen Kaffee mit Hafermilch.',
        en: 'In the morning I always drink a coffee with oat milk.',
        ne: 'बिहान म सधैँ ओट मिल्क हालेको कफी खान्छु।',
      },
    },
    {
      id: 'sf-06-v-2',
      de: 'Tee',
      article: 'der',
      plural: 'die Tees',
      pos: 'noun',
      en: 'tea',
      ne: 'चिया',
      example: {
        de: 'Nachmittags nehme ich lieber einen warmen Tee.',
        en: 'In the afternoon I prefer a warm tea.',
        ne: 'दिउँसो म बरु तातो चिया लिन्छु।',
      },
    },
    {
      id: 'sf-06-v-3',
      de: 'Wasser',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'water',
      ne: 'पानी',
      example: {
        de: 'Ich trinke lieber stilles Wasser als Sprudel.',
        en: 'I prefer still water over sparkling water.',
        ne: 'मलाई ग्यास भएको भन्दा सादा पानी बढी मन पर्छ।',
      },
    },
    {
      id: 'sf-06-v-4',
      de: 'Meinung',
      article: 'die',
      plural: 'die Meinungen',
      pos: 'noun',
      en: 'opinion',
      ne: 'विचार / धारणा',
      example: {
        de: 'Was ist deine Meinung zu dem neuen Café?',
        en: 'What is your opinion on the new café?',
        ne: 'नयाँ क्याफेबारे तिम्रो विचार के छ?',
      },
    },
    {
      id: 'sf-06-v-5',
      de: 'Wahl',
      article: 'die',
      plural: 'die Wahlen',
      pos: 'noun',
      en: 'choice',
      ne: 'रोजाइ / विकल्प',
      example: {
        de: 'Der Apfelkuchen war echt eine gute Wahl!',
        en: 'The apple cake was really a good choice!',
        ne: 'एप्पल केक साँच्चै राम्रो रोजाइ भयो!',
      },
    },
    {
      id: 'sf-06-v-6',
      de: 'lieber',
      pos: 'adv',
      en: 'rather / preferably',
      ne: 'बरु / बढी मन पराएर',
      example: {
        de: 'Gehen wir lieber an den Rhein oder ins Kino?',
        en: 'Should we rather go to the Rhine or the cinema?',
        ne: 'हामी बरु राइनतिर जाने कि फिल्म हेर्न?',
      },
    },
    {
      id: 'sf-06-v-7',
      de: 'egal',
      pos: 'adj',
      en: 'does not matter / either way',
      ne: 'जे भए नि / फरक पर्दैन',
      example: {
        de: 'Mir ist es egal, wir können gern Pizza holen.',
        en: 'I do not mind, we can gladly grab pizza.',
        ne: 'मलाई जे भए नि हुन्छ, पिज्जा लिए नि ठिकै छ।',
      },
    },
    {
      id: 'sf-06-v-8',
      de: 'total',
      pos: 'adv',
      en: 'totally / really',
      ne: 'एकदम / पूरै',
      example: {
        de: 'Das Konzert gestern war total schön!',
        en: 'The concert yesterday was really great!',
        ne: 'हिजोको कन्सर्ट एकदम रमाइलो थियो!',
      },
    },
    {
      id: 'sf-06-v-9',
      de: 'mögen',
      pos: 'verb',
      en: 'to like',
      ne: 'मन पराउनु',
      example: {
        de: 'Ich mag scharfes Essen aus Nepal richtig gern.',
        en: 'I really like spicy food from Nepal.',
        ne: 'मलाई नेपालको पिरो खाना एकदम मन पर्छ।',
      },
    },
    {
      id: 'sf-06-v-10',
      de: 'finden',
      pos: 'verb',
      en: 'to think / to find (an opinion)',
      ne: 'लाग्नु (विचार बताउँदा)',
      example: {
        de: 'Wie findest du die Musik hier im Café?',
        en: 'What do you think of the music here in the café?',
        ne: 'यहाँ क्याफेको म्युजिक तिमीलाई कस्तो लाग्यो?',
      },
    },
    {
      id: 'sf-06-v-11',
      de: 'stimmen',
      pos: 'verb',
      en: 'to be right / to be true',
      ne: 'सही हुनु / कुरा मिल्नु',
      example: {
        de: 'Ja, das stimmt! Köln ist im Sommer super.',
        en: 'Yes, that is true! Köln is awesome in summer.',
        ne: 'हो, त्यो कुरा सही हो! गर्मीमा कोलोन एकदम रमाइलो हुन्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you want coffee or tea. Choose tea cleanly.',
        ne: 'जोनासले कफी कि चिया भनेर सोध्छन्। बरु चिया छान्नुहोस्।',
      },
      cue: { de: 'Willst du lieber Kaffee oder Tee?', speaker: 'jonas' },
      model: { de: 'Lieber Tee, danke! Hast du vielleicht Chai?', speaker: 'lakshmi' },
      explain: {
        en: 'Leading with "Lieber..." answers right away without overthinking.',
        ne: '"Lieber..." बाट सुरु गर्दा आफ्नो रोजाइ छिटो र सहजै भनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena offers sparkling water. Pass gently without sounding rude.',
        ne: 'लेनाले ग्यास भएको पानी अफर गर्छिन्। नमीठो नलाग्ने गरी टार्नुहोस्।',
      },
      cue: { de: 'Willst du auch ein Glas Sprudel?', speaker: 'lena' },
      model: { de: 'Ehrlich gesagt, Sprudel ist nicht so meins. Leitungswasser reicht!', speaker: 'lakshmi' },
      explain: {
        en: '"Ehrlich gesagt... nicht so meins" keeps the tone warm and casual.',
        ne: '"Ehrlich gesagt... nicht so meins" भन्दा कुरा एकदम सहज सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas says he does not like horror movies. Agree with his negative statement.',
        ne: 'जोनासले हरर फिल्म मन पर्दैन भन्छन्। नकारात्मक कुरामा साथ दिनुहोस्।',
      },
      cue: { de: 'Ich mag Horrorfilme überhaupt nicht.', speaker: 'jonas' },
      model: { de: 'Ich auch nicht! Ich schau lieber Komödien.', speaker: 'lakshmi' },
      explain: {
        en: 'Use "Ich auch nicht!" to agree with a negative — never "Ich auch!".',
        ne: 'नकारात्मक कुरामा "मलाई पनि होइन" भन्न "Ich auch nicht!" नै चाहिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena loved the movie. Disagree softly by noting it felt too long.',
        ne: 'लेनालाई फिल्म एकदम मन पर्‍यो। पहिले हल्का मानेर अलि लामो लाग्यो भन्नुहोस्।',
      },
      cue: { de: 'Der Film war einfach perfekt, oder?', speaker: 'lena' },
      model: { de: 'Stimmt schon, das Ende war super, aber mir war er zu lang.', speaker: 'lakshmi' },
      explain: {
        en: '"Stimmt schon, aber..." shows you heard her before sharing your own take.',
        ne: '"Stimmt schon, aber..." ले अरूको कुरा बुझेँ अनि मेरो विचार चाहिँ यस्तो छ भन्ने देखाउँछ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks whether to eat pizza or pasta. Say either works for you.',
        ne: 'जोनास पिज्जा कि पास्ता भनेर सोध्छन्। दुवै चल्छ भन्नुहोस्।',
      },
      cue: { de: 'Wollen wir Pizza oder Pasta bestellen?', speaker: 'jonas' },
      model: { de: 'Mir egal, passt beides! Worauf hast du Lust?', speaker: 'lakshmi' },
      explain: {
        en: 'Pairing "Mir egal" with "passt beides" sounds relaxed and easygoing.',
        ne: '"Mir egal" सँग "passt beides" जोड्दा मिलनसार सुनिन्छ।',
      },
    },
  ],

  mission: {
    en: 'Look around your kitchen right now and say aloud one thing you love ("... mag ich total!"), one thing you skip ("... ist nicht so meins"), and one preference ("Heute nehme ich lieber ...").',
    ne: 'अहिले आफ्नै किचनमा हेरेर एउटा एकदम मन पर्ने कुरा ("... mag ich total!"), एउटा त्यति मन नपर्ने कुरा ("... ist nicht so meins") र एउटा रोजाइ ("Heute nehme ich lieber ...") ठूलो स्वरमा भन्नुहोस्।',
  },
};
