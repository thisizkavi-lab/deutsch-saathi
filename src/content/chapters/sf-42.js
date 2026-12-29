// Part IV · Chapter 42 — Zuhören & respektvoll diskutieren
export default {
  id: 'sf-42',
  level: 'IV',
  unit: 'gesellschaft',
  status: 'ready',
  scene: 'opinion-table-chat',
  title: {
    de: 'Zuhören & respektvoll diskutieren',
    en: 'Empathetic Listening, Streitkultur & Sidestepping Politics',
    ne: 'मन लगाएर सुन्ने र शान्तसँग छलफल गर्ने',
  },

  canDo: [
    {
      en: 'Validate someone\'s lived experience warmly without having to agree with their conclusion.',
      ne: 'अरूको निष्कर्षसँग सहमत नभए पनि उनीहरूको अनुभवलाई सम्मानसाथ बुझिदिन सक्छु।',
    },
    {
      en: 'Stay relaxed inside Germany\'s direct Streitkultur without mistaking debate for anger.',
      ne: 'जर्मन शैलीको खुला बहस (Streitkultur) लाई झगडा नठानी शान्तसँग भाग लिन सक्छु।',
    },
    {
      en: 'Pivot smoothly away from heated politics at dinners or work while keeping the mood warm.',
      ne: 'खानाको टेबुल वा अफिसमा तातेको राजनीतिक बहसलाई मिठोसँग अन्त मोड्न सक्छु।',
    },
  ],

  situation: {
    en: 'At a lively Köln dinner table, Tobias and Lena debate car-free city centers passionately while Lakshmi validates both sides calmly. Later, when an acquaintance starts pushing heated politics, she bridges neutrally and steers back to a lighter mood.',
    ne: 'कोलोनको डिनर टेबुलमा तोबियास र लेना गाडीमुक्त सहरबारे खुलेर बहस गर्छन्, अनि लक्ष्मी दुवैको कुरा शान्तसँग सुन्छिन्। पछि अर्को भेटमा तातेको राजनीतिक कुरा निस्किँदा उनी वातावरण नबिगारी मिठो तरिकाले विषय मोडिदिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'German Streitkultur at the dinner table',
        ne: 'डिनर टेबुलमा जर्मन शैलीको खुला छलफल',
      },
      setting: {
        en: 'Friday dinner in the WG — lively, friendly "du" debate with Tobias and Lena.',
        ne: 'शुक्रबार WG को डिनरमा — तोबियास र लेनासँग सहज "du" बहस।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd1-1',
          speaker: 'tobias',
          de: 'Ganz ehrlich: Die Innenstadt sollte endlich komplett autofrei werden!',
          en: 'Honestly: the city center should finally become completely car-free!',
          ne: 'साँच्चै भन्ने हो भने सहरको भित्री भाग अब पूरै गाडीमुक्त हुनुपर्छ!',
          focus: ['autofrei'],
        },
        {
          id: 'd1-2',
          speaker: 'lena',
          de: 'Moment mal! Und was machen Handwerker oder Leute vom Stadtrand?',
          en: 'Hold on! What about tradespeople or folks commuting from the outskirts?',
          ne: 'पख न! अनि मिस्त्री वा सहरबाहिरबाट आउने मान्छेले के गर्ने?',
          focus: ['Moment mal'],
        },
        {
          id: 'd1-3',
          speaker: 'lakshmi',
          de: 'Spannender Blickwinkel, Lena! Ich kann total nachvollziehen, was du meinst.',
          spoken: 'Spannender Punkt, Lena! Kann ich total nachvollziehen.',
          en: 'Interesting angle, Lena! I can totally understand what you mean.',
          ne: 'राम्रो पाटो उठायौ, लेना! तिमीले भन्न खोजेको कुरा म मजाले बुझ्छु।',
          focus: ['Spannender Blickwinkel', 'nachvollziehen'],
        },
        {
          id: 'd1-4',
          speaker: 'tobias',
          de: 'Klar, für Lieferanten braucht man Ausnahmen — aber sonst wär\'s viel ruhiger.',
          en: 'Sure, deliveries need exceptions — otherwise it\'d be way quieter.',
          ne: 'हो, सामान पुर्याउनेलाई छुट चाहिन्छ — नत्र त कति शान्त हुन्थ्यो।',
          focus: ['Ausnahmen'],
        },
        {
          id: 'd1-5',
          speaker: 'lakshmi',
          de: 'Das ist echt ein komplexes Thema, aber der Kompromiss klingt vernünftig.',
          spoken: 'Echt ein komplexes Thema, aber der Kompromiss klingt gut.',
          en: 'That\'s really a complex topic, though that compromise sounds sensible.',
          ne: 'यो साँच्चै जटिल विषय हो, तर त्यो बीचको बाटो चाहिँ ठिक लाग्यो।',
          focus: ['komplexes Thema', 'Kompromiss'],
        },
        {
          id: 'd1-6',
          speaker: 'lena',
          de: 'Stimmt! So eine Lösung mit guten Bussen fänd ich auch super.',
          en: 'True! A solution like that with solid buses would be great too.',
          ne: 'हो नि! राम्रो बस सेवासहितको त्यस्तो उपाय भए मलाई पनि मन पर्छ।',
          focus: ['Lösung'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Sidestepping heated politics gracefully',
        ne: 'तातेको राजनीतिक बहस शान्तसँग अन्त मोड्ने',
      },
      setting: {
        en: 'At a neighborhood dinner — polite "Sie" with Herr Schmidt.',
        ne: 'छिमेकको भोजमा — हेर श्मिटसँग औपचारिक "Sie"।',
      },
      register: 'formal',
      scene: 'listening-nod',
      lines: [
        {
          id: 'd2-1',
          speaker: 'schmidt',
          de: 'Also, was diese Partei gerade wieder treibt — da platzt mir der Kragen!',
          en: 'Honestly, what that party is pulling again — it makes my blood boil!',
          ne: 'त्यो पार्टीले फेरि के गरिरहेको छ नि — मलाई त रिसले चुर बनायो!',
          focus: ['platzt mir der Kragen'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Ich merke schon, das Thema beschäftigt Sie heute wirklich sehr.',
          en: 'I can tell this topic is really weighing on you today.',
          ne: 'बुझेँ, यो विषयले आज तपाईंलाई निकै छोएको रहेछ।',
          focus: ['beschäftigt Sie'],
        },
        {
          id: 'd2-3',
          speaker: 'schmidt',
          de: 'Und wie! Wie sehen Sie das denn? Das kann doch nicht sein!',
          en: 'You bet! How do you see it? That just can\'t be right!',
          ne: 'अनि त! तपाईंलाई कस्तो लाग्छ नि? यस्तो त हुनै नहुने हो!',
          focus: ['Wie sehen Sie das'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Da hat jeder seine Erfahrung — sonst machen wir ein großes Fass auf!',
          en: 'Everyone has their own take — otherwise we\'ll open a huge can of worms!',
          ne: 'यसमा त सबैको आफ्नै अनुभव हुन्छ — नत्र त ठूलो बहस नै खुल्छ!',
          focus: ['großes Fass'],
        },
        {
          id: 'd2-5',
          speaker: 'schmidt',
          de: 'Na ja, stimmt wohl — eigentlich verdirbt Politik nur den Appetit.',
          en: 'Well, fair enough — politics really just spoils the appetite anyway.',
          ne: 'हो नि, सही कुरा हो — राजनीतिले त खानको स्वाद मात्र बिगार्छ।',
          focus: ['Appetit'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Genau! Lassen Sie uns heute lieber das Essen genießen. Schmeckt Ihnen die Suppe?',
          spoken: 'Genau! Genießen wir lieber das Essen — wie schmeckt Ihnen die Suppe?',
          en: 'Exactly! Let\'s enjoy the food tonight instead. How\'s the soup?',
          ne: 'ठ्याक्कै! आज बरु खानामा रमाऔँ न। सुप कस्तो लाग्यो तपाईंलाई?',
          focus: ['Essen genießen'],
        },
        {
          id: 'd2-7',
          speaker: 'schmidt',
          de: 'Haha, da haben Sie recht! Die Suppe ist wirklich hervorragend.',
          en: 'Haha, you\'re right! The soup really is fantastic.',
          ne: 'हाहा, सही भन्नुभयो! सुप चाहिँ साँच्चै एकदम मिठो छ।',
          focus: ['da haben Sie recht'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Debriefing Streitkultur & agreeing to disagree',
        ne: 'खुला बहस र मतभिन्नता सहजै स्वीकार्ने',
      },
      setting: {
        en: 'Walking home along the street — relaxed "du" with Jonas.',
        ne: 'घर फर्किँदै बाटोमा — जोनाससँग सहज "du"।',
      },
      register: 'informal',
      scene: 'thinking-pause',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Am Anfang dachte ich echt, Tobias und Lena streiten sich richtig!',
          en: 'At first I really thought Tobias and Lena were having an actual fight!',
          ne: 'सुरुमा त मलाई तोबियास र लेना साँच्चै झगडा गर्दै छन् जस्तो लाग्यो!',
          focus: ['streiten sich'],
        },
        {
          id: 'd3-2',
          speaker: 'jonas',
          de: 'Haha, nee! Bei uns ist Streitkultur halt oft laut, aber null persönlich.',
          en: 'Haha, nah! Around here debate culture is often loud, just zero percent personal.',
          ne: 'हाहा, होइन नि! यहाँ बहस चर्को सुनिन्छ, तर कसैले मनमा राख्दैन।',
          focus: ['Streitkultur', 'null persönlich'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Stimmt, fünf Minuten später haben beide wieder zusammen gelacht.',
          en: 'True, five minutes later they were both laughing together again.',
          ne: 'हो नि, पाँच मिनेटपछि नै दुवै फेरि सँगै हाँसिरहेका थिए।',
          focus: ['zusammen gelacht'],
        },
        {
          id: 'd3-4',
          speaker: 'jonas',
          de: 'Und manchmal kommt man eben nicht auf einen Nenner — völlig okay.',
          en: 'And sometimes you just don\'t reach common ground — totally fine.',
          ne: 'अनि कहिलेकाहीँ एउटै कुरामा सहमत भइँदैन — त्यो पनि ठिकै हो।',
          focus: ['auf einen Nenner'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Genau! Da sind wir uns einig, dass wir uns nicht einig sind.',
          spoken: 'Genau! Einfach einig, dass wir uns nicht einig sind.',
          en: 'Exactly! We agree to disagree.',
          ne: 'ठ्याक्कै! हामी आ-आफ्नै विचारमा रहन सहमत भयौँ।',
          focus: ['einig'],
        },
        {
          id: 'd3-6',
          speaker: 'jonas',
          de: 'Perfekt gesagt! Und genau so bleibt\'s entspannt beim Abendessen.',
          en: 'Perfectly said! And that\'s how dinner stays relaxed.',
          ne: 'एकदम सही भन्यौ! अनि यसरी नै डिनरमा रमाइलो भइरहन्छ।',
          focus: ['entspannt'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-42-p-1',
      de: 'Ich kann total nachvollziehen, warum dich das frustriert.',
      spoken: 'Kann ich total nachvollziehen, dass dich das nervt.',
      register: 'informal',
      en: 'I can totally understand why that frustrates you.',
      ne: 'त्यो कुराले तिमीलाई किन दिक्क लाग्यो भन्ने म मजाले बुझ्छु।',
      note: {
        en: 'Validates feelings without forcing you to agree with every claim.',
        ne: 'सबै कुरामा सहमत नभए पनि भावना बुझिदिने एकदम राम्रो वाक्य।',
      },
    },
    {
      id: 'sf-42-p-2',
      de: 'Spannender Punkt — aus der Perspektive hab ich\'s noch gar nicht gesehen.',
      spoken: 'Spannender Blickwinkel! So hab ich\'s noch nie gesehen.',
      register: 'informal',
      en: 'Interesting point — I hadn\'t looked at it from that angle yet.',
      ne: 'राम्रो तर्क — मैले त त्यो पाटोबाट सोचेकै थिइनँ।',
      note: {
        en: 'Instantly lowers defensiveness in any debate.',
        ne: 'कुनै पनि बहसको तनाव तुरुन्तै घटाउने मिठो जवाफ।',
      },
    },
    {
      id: 'sf-42-p-3',
      de: 'Das ist echt ein komplexes Thema mit vielen Grauzonen.',
      spoken: 'Das ist echt ein komplexes Thema.',
      register: 'neutral',
      en: 'That\'s really a complex topic with a lot of gray areas.',
      ne: 'यो धेरै पाटा भएको साँच्चै जटिल विषय हो।',
      note: {
        en: 'Polite neutral bridge when someone wants a black-and-white answer.',
        ne: 'कसैले सीधा हो वा होइन खोज्दा सन्तुलित जवाफ दिने तरिका।',
      },
    },
    {
      id: 'sf-42-p-4',
      de: 'Puh, damit machen wir ein großes Fass auf — lieber nicht beim Essen!',
      register: 'informal',
      en: 'Phew, that\'ll open a huge can of worms — better not over dinner!',
      ne: 'ओहो, त्यसले त ठूलो बहस नै खोल्छ — बरु खाना खाँदा नगरौँ!',
      note: {
        en: '"Ein großes Fass aufmachen" means opening a huge, messy topic.',
        ne: 'जर्मनमा ठूलो र झन्झटिलो विषय खोल्नुलाई "ein großes Fass aufmachen" भनिन्छ।',
      },
    },
    {
      id: 'sf-42-p-5',
      de: 'Da kommen wir heute Abend wohl nicht mehr auf einen Nenner.',
      spoken: 'Da kommen wir heut nicht mehr auf einen Nenner.',
      register: 'neutral',
      en: 'We probably won\'t find common ground on that tonight.',
      ne: 'आज बेलुका त यसमा हाम्रो कुरा मिल्लाजस्तो छैन।',
      note: {
        en: 'Clean, respectful signal to wrap up a circular debate.',
        ne: 'एउटै कुरामा घुमिरहेको बहस सम्मानसाथ टुङ्ग्याउने तरिका।',
      },
    },
    {
      id: 'sf-42-p-6',
      de: 'Lass uns lieber das Essen genießen!',
      spoken: 'Lass uns heut lieber mal abschalten!',
      register: 'informal',
      en: 'Let\'s just enjoy the food instead!',
      ne: 'बरु अहिले मिठो खानाको मज्जा लिऔँ न!',
      note: {
        en: 'Warm pivot back to shared pleasure at the table.',
        ne: 'डिनरलाई फेरि रमाइलो बनाउने सजिलो मोड।',
      },
    },
    {
      id: 'sf-42-p-7',
      de: 'Das Thema ist mir nach der langen Woche grad ein bisschen zu schwer.',
      register: 'informal',
      en: 'That topic feels a bit too heavy for me after a long week.',
      ne: 'लामो हप्तापछि यो विषय मलाई अलि भारी लागिरहेको छ।',
      note: {
        en: 'Honest, blame-free boundary — nobody feels scolded.',
        ne: 'कसैलाई दोष नदिई आफ्नो सहजता बताउने मिठो सीमा।',
      },
    },
    {
      id: 'sf-42-p-8',
      de: 'Gut, da sind wir uns einig, dass wir uns nicht einig sind — Prost!',
      register: 'informal',
      en: 'Alright, we agree to disagree — cheers!',
      ne: 'ल, आ-आफ्नै विचारमा रहन सहमत भयौँ — चियर्स!',
      note: {
        en: 'Classic German humor that turns disagreement back into warmth.',
        ne: 'मतभिन्नतालाई पनि हाँसो र मित्रतामा बदल्ने जर्मन शैली।',
      },
    },
    {
      id: 'sf-42-p-9',
      de: 'Da hat wohl jeder seine ganz eigene Erfahrung.',
      register: 'neutral',
      en: 'Everyone probably has their very own experience with that.',
      ne: 'यसमा त सबैको आ-आफ्नै अनुभव हुन्छ होला।',
      note: {
        en: 'Safe, polite neutral bridge in formal Sie settings.',
        ne: 'औपचारिक "Sie" भेटघाटमा सुरक्षित र तटस्थ जवाफ।',
      },
    },
    {
      id: 'sf-42-p-10',
      de: 'Da ticken wir ein bisschen anders — ist ja auch völlig okay!',
      register: 'informal',
      en: 'We think a bit differently on that — which is totally fine too!',
      ne: 'यसमा हाम्रो सोच अलि फरक छ — त्यो पनि एकदम ठिकै हो नि!',
      note: {
        en: '"Anders ticken" is super idiomatic for thinking or operating differently.',
        ne: 'सोच वा स्वभाव फरक हुनुलाई बोलचालमा "anders ticken" भनिन्छ।',
      },
    },
    {
      id: 'sf-42-p-11',
      de: 'Mir ist wichtig, dass wir das sachlich besprechen.',
      register: 'formal',
      en: 'It\'s important to me that we discuss this calmly and factually.',
      ne: 'हामीले यो विषय शान्त र विषयमै केन्द्रित भएर छलफल गरौँ भन्ने मलाई लाग्छ।',
      note: {
        en: 'Helpful anchor in workplace or formal group discussions.',
        ne: 'अफिस वा औपचारिक छलफललाई सन्तुलित राख्ने वाक्य।',
      },
    },
  ],

  theory: [
    {
      kind: 'know',
      title: {
        en: 'German Streitkultur is NOT a personal fight',
        ne: 'जर्मन "Streitkultur" भनेको झगडा होइन',
      },
      body: {
        en: 'In Germany, debating an idea directly ("Moment mal, sehe ich anders!") is a sign of engagement and respect — not anger. People argue passionately about city policy or work ideas and share a laugh two minutes later.',
        ne: 'जर्मनीमा कुनै विचारमा सिधै असहमति जनाउनु ("मलाई अलि फरक लाग्यो!") रिसाउनु होइन, बरु चासो र सम्मानको चिह्न मानिन्छ। मान्छेहरू चर्को छलफल गर्छन् अनि दुई मिनेटमै सँगै हाँस्छन्।',
      },
      examples: [
        {
          de: 'Spannender Punkt, aber ich sehe da noch ein Problem.',
          en: 'Interesting point, though I still see a problem there.',
          ne: 'राम्रो तर्क हो, तर मलाई अझै एउटा समस्या देखिन्छ।',
        },
        {
          de: 'Da ticken wir halt anders — kein Problem!',
          en: 'We just see it differently — no problem!',
          ne: 'हाम्रो सोच अलि फरक पर्‍यो — केही समस्या छैन!',
        },
      ],
    },
    {
      kind: 'say',
      title: {
        en: 'The 3-step polite pivot out of heated politics',
        ne: 'तातेको राजनीतिक कुरा शान्तसँग मोड्ने ३ तरिका',
      },
      body: {
        en: 'Never snap "I don\'t talk politics." Instead: (1) briefly acknowledge their feeling, (2) drop a neutral bridge ("komplexes Thema"), and (3) offer a warm next topic right away.',
        ne: 'सीधै "म राजनीति बोल्दिनँ" भन्दा अलि रुखो सुनिन्छ। बरु (१) उनीहरूको भाव बुझेको देखाउनुहोस्, (२) तटस्थ वाक्य भन्नुहोस् ("जटिल विषय हो"), अनि (३) तुरुन्तै अर्को रमाइलो विषय सोध्नुहोस्।',
      },
      examples: [
        {
          de: 'Da hat jeder seine Erfahrung — was macht eigentlich Ihr Garten?',
          en: 'Everyone has their own take — by the way, how\'s your garden doing?',
          ne: 'सबैको आफ्नै अनुभव हुन्छ — अनि तपाईंको बगैँचा कस्तो हुँदै छ?',
        },
        {
          de: 'Lass uns heut Abend lieber abschalten — hast du den neuen Film gesehen?',
          en: 'Let\'s switch off tonight instead — did you see that new movie?',
          ne: 'आज बरु हल्का गफ गरौँ — त्यो नयाँ फिल्म हेर्यौ?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Validating experience vs. agreeing (बुझिदिने vs. सहमत हुने)',
        ne: 'अनुभव बुझिदिने र विचारमा सहमत हुने बीचको फरक',
      },
      body: {
        en: 'In Nepali hospitality, we often nod "हो, हो" to keep harmony. In German, "Ich kann das nachvollziehen" lets you honor someone\'s feeling warmly without pretending you agree with their opinion.',
        ne: 'नेपाली संस्कारमा कुरा मिलाउन हामी धेरैजसो "हो, हो" भनिदिन्छौँ। जर्मनमा चाहिँ "Ich kann das nachvollziehen" भन्दा तपाईंले विचारमा सहमति नजनाई पनि उनीहरूको अनुभवको सम्मान गर्न सक्नुहुन्छ।',
      },
      examples: [
        {
          de: 'Ich kann total nachvollziehen, wie du das erlebst.',
          en: 'I can totally understand how you experience that.',
          ne: 'तिमीले त्यो कुरा कस्तो महसुस गर्यौ भन्ने म मजाले बुझ्छु।',
        },
        {
          de: 'Versteh ich gut, auch wenn ich selbst anders entscheiden würde.',
          en: 'I get that completely, even if I\'d decide differently myself.',
          ne: 'म राम्ररी बुझ्छु, तर म आफैँ भएको भए चाहिँ फरक निर्णय गर्थेँ होला।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Ich möchte dieses politische Thema nicht erörtern.',
      spoken: 'Oh, spannendes Thema, aber lass uns heute Abend lieber mal abschalten!',
      note: {
        en: 'A warm pivot keeps the mood friendly while protecting your peace.',
        ne: 'मिठो तरिकाले विषय मोड्दा सम्बन्ध पनि न्यानो रहन्छ र मन पनि शान्त हुन्छ।',
      },
    },
    {
      textbook: 'Ihre Sichtweise ist nachvollziehbar.',
      spoken: 'Versteh ich total — macht Sinn, wie du das erlebst.',
      note: {
        en: 'Validating someone\'s experience does not mean you have to agree with their conclusion.',
        ne: 'कसैको अनुभव बुझिदिनुको अर्थ उनीहरूको निष्कर्षमा सहमत हुनैपर्छ भन्ने होइन।',
      },
    },
    {
      textbook: 'Wir haben unterschiedliche Auffassungen.',
      spoken: 'Da ticken wir ein bisschen anders — ist ja auch völlig okay!',
      note: {
        en: 'Normalizes healthy disagreement in everyday German conversation.',
        ne: 'दैनिक जर्मन गफगाफमा फरक विचार हुनु सामान्य हो भन्ने देखाउँछ।',
      },
    },
    {
      textbook: 'Wir werden heute keine Einigung erzielen.',
      spoken: 'Da kommen wir heut Abend nicht mehr auf einen Nenner — Prost!',
      note: {
        en: '"Auf einen Nenner kommen" + a lighthearted toast closes a debate with zero tension.',
        ne: 'कुरा नमिले पनि हाँस्दै गिलास उठाएर बहस टुङ्ग्याउने जर्मन चलन।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-42-v-1',
      de: 'Streitkultur',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'culture of constructive debate',
      ne: 'स्वस्थ र खुला बहसको चलन',
      example: {
        de: 'Eine gute Streitkultur trennt immer die Sache von der Person.',
        en: 'Good debate culture always separates the issue from the person.',
        ne: 'स्वस्थ बहसको चलनले सधैं विषय र व्यक्तिलाई छुट्टै राख्छ।',
      },
    },
    {
      id: 'sf-42-v-2',
      de: 'Perspektive',
      article: 'die',
      plural: 'die Perspektiven',
      pos: 'noun',
      en: 'perspective / point of view',
      ne: 'दृष्टिकोण / हेर्ने पाटो',
      example: {
        de: 'Aus deiner Perspektive klingt das absolut logisch.',
        en: 'From your perspective that sounds completely logical.',
        ne: 'तिम्रो दृष्टिकोणबाट हेर्दा त्यो कुरा एकदम ठिक सुनिन्छ।',
      },
    },
    {
      id: 'sf-42-v-3',
      de: 'Verständnis',
      article: 'das',
      plural: '—',
      pos: 'noun',
      en: 'understanding / empathy',
      ne: 'बुझाइ / बुझिदिने भाव',
      example: {
        de: 'Ein bisschen Verständnis hilft in fast jeder Diskussion.',
        en: 'A little understanding helps in almost every discussion.',
        ne: 'अलिअलि बुझाइले लगभग हरेक छलफललाई सहज बनाउँछ।',
      },
    },
    {
      id: 'sf-42-v-4',
      de: 'Kompromiss',
      article: 'der',
      plural: 'die Kompromisse',
      pos: 'noun',
      en: 'compromise / middle ground',
      ne: 'सहमति / बीचको बाटो',
      example: {
        de: 'Am Ende haben wir einen fairen Kompromiss gefunden.',
        en: 'In the end we found a fair compromise.',
        ne: 'अन्त्यमा हामीले दुवैलाई मिल्ने बीचको बाटो निकाल्यौँ।',
      },
    },
    {
      id: 'sf-42-v-5',
      de: 'Nenner',
      article: 'der',
      plural: 'die Nenner',
      pos: 'noun',
      en: 'common denominator (in "auf einen Nenner kommen")',
      ne: 'साझा बिन्दु / सहमति',
      example: {
        de: 'Bei manchen Themen kommt man einfach nicht auf einen Nenner.',
        en: 'On some topics you simply don\'t reach common ground.',
        ne: 'केही विषयमा चाहिँ एउटै साझा बिन्दुमा पुग्न सकिँदैन।',
      },
    },
    {
      id: 'sf-42-v-6',
      de: 'Standpunkt',
      article: 'der',
      plural: 'die Standpunkte',
      pos: 'noun',
      en: 'standpoint / position',
      ne: 'अडान / आफ्नो विचार',
      example: {
        de: 'Sie hat ihren Standpunkt ruhig und klar erklärt.',
        en: 'She explained her standpoint calmly and clearly.',
        ne: 'उनले आफ्नो विचार शान्त र स्पष्ट तरिकाले राखिन्।',
      },
    },
    {
      id: 'sf-42-v-7',
      de: 'Thema',
      article: 'das',
      plural: 'die Themen',
      pos: 'noun',
      en: 'topic / subject',
      ne: 'विषय',
      example: {
        de: 'Wollen wir beim Essen lieber das Thema wechseln?',
        en: 'Shall we switch topics over dinner instead?',
        ne: 'खाना खाँदा बरु अर्को विषयमा कुरा गरौँ कि?',
      },
    },
    {
      id: 'sf-42-v-8',
      de: 'komplex',
      pos: 'adj',
      en: 'complex / layered',
      ne: 'जटिल / धेरै पाटा भएको',
      example: {
        de: 'Das Thema ist zu komplex für eine schnelle Antwort.',
        en: 'The topic is too complex for a quick answer.',
        ne: 'छिटो जवाफ दिनको लागि यो विषय अलि धेरै जटिल छ।',
      },
    },
    {
      id: 'sf-42-v-9',
      de: 'respektvoll',
      pos: 'adj',
      en: 'respectful',
      ne: 'सम्मानजनक',
      example: {
        de: 'Mir gefällt, wie respektvoll ihr miteinander diskutiert.',
        en: 'I like how respectfully you guys debate with each other.',
        ne: 'तिमीहरू कति सम्मानपूर्वक छलफल गर्छौ, मलाई साह्रै मन पर्छ।',
      },
    },
    {
      id: 'sf-42-v-10',
      de: 'nachvollziehen',
      pos: 'verb',
      en: 'to follow / understand someone\'s reasoning',
      ne: 'बुझ्नु / महसुस गर्न सक्नु',
      example: {
        de: 'Ich kann deine Bedenken komplett nachvollziehen.',
        en: 'I can completely understand your concerns.',
        ne: 'तिम्रो चिन्ता म पूरै बुझ्न सक्छु।',
      },
    },
    {
      id: 'sf-42-v-11',
      de: 'umlenken',
      pos: 'verb',
      en: 'to steer / redirect (a conversation)',
      ne: 'अन्त मोड्नु (कुराकानी)',
      example: {
        de: 'Sie konnte das Gespräch charmant auf ein leichteres Thema umlenken.',
        en: 'She managed to steer the chat gracefully to a lighter topic.',
        ne: 'उनले कुराकानीलाई मिठोसँग हल्का विषयतिर मोडिदिइन्।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Lena shares a strong concern during a friendly dinner debate. Validate her angle warmly.',
        ne: 'डिनरको छलफलमा लेनाले आफ्नो गहिरो चिन्ता राख्छिन्। उनको दृष्टिकोणलाई सम्मानपूर्वक बुझेको देखाउनुहोस्।',
      },
      cue: { de: 'Ohne gute Busse funktioniert eine autofreie Innenstadt einfach nicht!', speaker: 'lena' },
      model: { de: 'Spannender Punkt — ich kann total nachvollziehen, was du meinst.', speaker: 'lakshmi' },
      explain: {
        en: '"Spannender Punkt" + "total nachvollziehen" validates without escalating.',
        ne: '"Spannender Punkt" र "total nachvollziehen" ले बहसलाई शान्त र सम्मानजनक राख्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Herr Schmidt tries to pull you into heated partisan politics at a dinner. Pivot warmly in formal Sie.',
        ne: 'हेर श्मिटले भोजमा तातेको राजनीतिक कुरातिर तान्न खोज्छन्। शिष्ट "Sie" मा मिठोसँग विषय मोड्नुहोस्।',
      },
      cue: { de: 'Was die da oben entscheiden, ist doch Irrsinn! Oder was meinen Sie?', speaker: 'schmidt' },
      model: { de: 'Da hat jeder seine Erfahrung — lassen Sie uns lieber das Essen genießen!', speaker: 'lakshmi' },
      explain: {
        en: 'Neutral bridge + warm redirect keeps both sides smiling.',
        ne: 'तटस्थ वाक्यपछि खानातिर कुरा मोड्दा वातावरण सहज रहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias realizes you two see an issue differently. Wrap it up with friendly German humor.',
        ne: 'तोबियासले तिमीहरू दुईको विचार फरक परेको महसुस गर्छन्। हल्का रमाइलोसँग कुरा टुङ्ग्याउनुहोस्।',
      },
      cue: { de: 'Okay, ich glaub, da werden wir uns heute nicht mehr einig!', speaker: 'tobias' },
      model: { de: 'Dann sind wir uns einig, dass wir uns nicht einig sind — Prost!', speaker: 'lakshmi' },
      explain: {
        en: 'Agreeing to disagree with a smile shows real German social fluency.',
        ne: 'मुस्कुराउँदै मतभिन्नता स्वीकार्नु नै उच्च तहको बोलचालको कला हो।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas starts bringing up heavy news right after a tiring workweek. Set a gentle, friendly pivot.',
        ne: 'थकाइलाग्दो हप्तापछि जोनासले भारी समाचारको कुरा निकाल्छन्। मिठोसँग हल्का गफतिर मोडिनुहोस्।',
      },
      cue: { de: 'Hast du heute die ganzen Debatten in den Nachrichten verfolgt?', speaker: 'jonas' },
      model: { de: 'Das ist mir heute ein bisschen zu schwer — wie lief deine Woche?', speaker: 'lakshmi' },
      explain: {
        en: 'Naming your energy level honestly + asking about him feels warm and natural.',
        ne: 'आफ्नो थकान इमानदारीसाथ बताएर उताको हालखबर सोध्दा एकदम स्वाभाविक लाग्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah worries she sounded too direct during a group discussion. Reassure her about German Streitkultur.',
        ne: 'ग्रुप छलफलमा अलि बढी सीधा बोलेँ कि भनेर हान्ना चिन्तित छिन्। जर्मन खुला बहसको शैली सम्झाएर ढुक्क पार्नुहोस्।',
      },
      cue: { de: 'Meinst du, ich hab vorhin zu direkt widersprochen?', speaker: 'hannah' },
      model: { de: 'Quatsch, gar nicht! Ihr habt sachlich diskutiert und das war völlig respektvoll.', speaker: 'lakshmi' },
      explain: {
        en: '"Sachlich diskutiert" (discussed factually) reassures her clearly.',
        ne: '"Sachlich diskutiert" ले बहस विषयमै केन्द्रित र सम्मानजनक थियो भनेर स्पष्ट पार्छ।',
      },
    },
  ],

  mission: {
    en: 'Practice one smooth dinner-table pivot aloud today: "Spannendes Thema, aber lass uns heute Abend lieber mal abschalten — wie läuft eigentlich dein Projekt?"',
    ne: 'आजै मुखले विषय मोड्ने एउटा मिठो वाक्य अभ्यास गर्नुहोस्: "Spannendes Thema, aber lass uns heute Abend lieber mal abschalten — wie läuft eigentlich dein Projekt?"',
  },
};
