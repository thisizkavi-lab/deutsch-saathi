// Part IV · Chapter 38 — Serien, Musik, Podcasts & „Nicht spoilern!“
export default {
  id: 'sf-38',
  level: 'IV',
  unit: 'kultur-natur',
  status: 'ready',
  scene: 'home-living',
  title: {
    de: 'Serien, Musik, Podcasts & „Nicht spoilern!“',
    en: 'Shows, Music, Podcasts, Reviews & Pop Culture',
    ne: 'सिरिज, फिल्म, गीत, पोडकास्ट र सल्लाह',
  },

  canDo: [
    {
      en: 'Swap series picks, stop friends before they spoil endings, and give fair, kind mini-reviews.',
      ne: 'सिरिजको सल्लाह साटासाट गर्न, स्पोइलर तुरुन्तै रोक्न र नराम्रो नमानी खुलस्त रिभ्यु दिन सक्छु।',
    },
    {
      en: 'Talk smoothly about your music moods, commute podcasts, and audiobooks without freezing.',
      ne: 'मन पर्ने गीत, बाटोमा सुन्ने पोडकास्ट र अडियोबुकबारे नअड्किई सहजै कुरा गर्न सक्छु।',
    },
    {
      en: 'Turn missed German pop-culture or Tatort references into warmth with "Klär mich mal auf!".',
      ne: 'नचिनेको जर्मन पप-कल्चर वा Tatort को कुरा आउँदा "Klär mich mal auf!" भनेर रमाइलोसँग बुझ्न सक्छु।',
    },
  ],

  situation: {
    en: 'On Friday night in her Köln WG, Lakshmi stops Jonas before he spoils episode six of a thriller and shares honest reviews with Hannah. On Sunday she asks Lena to decode German Tatort nostalgia and gets German podcast tips from Frau Weber.',
    ne: 'शुक्रबार बेलुका कोलोनको WG मा लक्ष्मी जोनासलाई सिरिजको छैटौँ एपिसोड स्पोइल गर्नबाट रोक्छिन् र हान्नासँग खुलस्त रिभ्यु साट्छिन्। आइतबार उनी लेनासँग जर्मनीको चर्चित Tatort बारे बुझ्छिन् र फ्राउ वेबरसँग जर्मन पोडकास्टको सल्लाह लिन्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Binge-watching, no spoilers & casual reviews',
        ne: 'सिरिजको कुरा, स्पोइलर रोक्ने र खुलस्त रिभ्यु',
      },
      setting: {
        en: 'Friday night on the WG couch with Jonas and Hannah — casual "du".',
        ne: 'शुक्रबार बेलुका WG को सोफामा जोनास र हान्नासँग गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'home-living',
      lines: [
        {
          id: 'd1-1',
          speaker: 'jonas',
          de: 'Schaut ihr auch die neue Thriller-Serie? Krass, was der Kommissar am Ende macht!',
          en: 'Are you watching the new thriller series too? Wild what the detective does at the end!',
          ne: 'तिमीहरू पनि त्यो नयाँ थ्रिलर सिरिज हेर्दै छौ? अन्त्यमा त्यो पुलिसले के गर्छ नि, अचम्म छ!',
          focus: ['Thriller-Serie'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Stopp — nicht spoilern! Sag nix, ich bin erst bei Folge vier!',
          en: 'Stop — don’t spoil it! Say nothing, I’m only on episode four!',
          ne: 'पख — स्पोइल नगर है! केही नभन्, म त बल्ल चौथो एपिसोडमा छु!',
          focus: ['nicht spoilern', 'Folge vier'],
        },
        {
          id: 'd1-3',
          speaker: 'hannah',
          de: 'Haha, knapp gerettet! Und, wie findest du sie bis jetzt? Lohnt sie sich?',
          en: 'Haha, close save! So, how do you like it so far? Is it worth it?',
          ne: 'हाहा, बल्लतल्ल बच्यो! अनि अहिलेसम्म कस्तो लाग्यो? हेर्न लायक छ त?',
          focus: ['Lohnt sie sich'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Die ersten zwei Folgen ziehen sich ’n bisschen, aber danach bin ich komplett hängengeblieben!',
          spoken: 'Zieht sich anfangs ’n bisschen, aber danach hab ich’s komplett durchgesuchtet!',
          en: 'The first two episodes drag a bit, yet after that I got totally hooked!',
          ne: 'सुरुका दुई एपिसोड अलि सुस्त छन्, तर त्यसपछि त म लगातार हेरेको हेर्‍यै भएँ!',
          focus: ['ziehen sich ’n bisschen', 'komplett hängengeblieben'],
        },
        {
          id: 'd1-5',
          speaker: 'jonas',
          de: 'Stark! Und hast du schon meinen Horrorfilm-Tipp von letzter Woche gesehen?',
          en: 'Awesome! And have you seen my horror movie pick from last week yet?',
          ne: 'बबाल! अनि मैले गत हप्ता भनेको हरर फिल्म हेर्‍यौ त?',
          focus: ['Horrorfilm-Tipp'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Handwerklich echt gut gemacht, aber Horror ist abends einfach nicht so meins.',
          en: 'Really well made craft-wise, yet horror at night is just not really my thing.',
          ne: 'बनाउन त एकदम राम्रो बनाएको रहेछ, तर राति हरर हेर्न मलाई त्यति मन पर्दैन।',
          focus: ['nicht so meins'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Music, podcasts & missing local references with charm',
        ne: 'गीत, पोडकास्ट र नचिनेको पप-कल्चर बुझ्ने',
      },
      setting: {
        en: 'Sunday evening cooking with Lena before 8:15 p.m. TV time — casual "du".',
        ne: 'आइतबार बेलुका लेनासँग खाना बनाउँदै गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'group-gathering',
      lines: [
        {
          id: 'd2-1',
          speaker: 'lena',
          de: 'Gleich Viertel nach acht — heute läuft mein Lieblings-Tatort aus Münster!',
          en: 'Almost quarter past eight — my favorite Münster Tatort is on tonight!',
          ne: 'सवा आठ बज्न लाग्यो — आज मलाई मन पर्ने म्युन्स्टरको Tatort आउँदै छ!',
          focus: ['Tatort'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Okay, klär mich mal auf — warum lieben hier eigentlich alle den Tatort?',
          spoken: 'Da steh ich auf’m Schlauch — klär mich mal auf: Warum gucken alle Tatort?',
          en: 'Okay, fill me in — why does everyone here love Tatort so much?',
          ne: 'ल, मलाई अलि बुझाऊ न — यहाँ सबैलाई Tatort किन यति धेरै मन पर्छ?',
          focus: ['klär mich mal auf'],
        },
        {
          id: 'd2-3',
          speaker: 'lena',
          de: 'Sonntagabend-Krimi seit Jahrzehnten! Pure Nostalgie — sogar viele Kneipen zeigen ihn live.',
          en: 'Sunday-night crime show for decades! Pure nostalgia — even lots of pubs screen it live.',
          ne: 'दशकौँदेखिको आइतबार बेलुकाको क्राइम सिरिज हो! पूरै पुरानो याद — कतिपय पबमा समेत लाइभ देखाउँछन्।',
          focus: ['Nostalgie'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Voll cool, dann schau ich heute mit! Was hörst du sonst unterwegs für Musik?',
          en: 'So cool, then I’ll watch tonight too! What music do you otherwise listen to out and about?',
          ne: 'कस्तो रमाइलो, आज म पनि सँगै हेर्छु! अनि बाटोमा हिँड्दा अरू कस्तो गीत सुन्छौ?',
          focus: ['Was hörst du sonst'],
        },
        {
          id: 'd2-5',
          speaker: 'lena',
          de: 'Meistens Indie-Rock oder True-Crime-Podcasts. Und bei dir, was läuft auf deiner Playlist?',
          en: 'Mostly indie rock or true-crime podcasts. And you, what’s on your playlist?',
          ne: 'प्रायः इन्डी रक वा ट्रु-क्राइम पोडकास्ट। तिम्रो प्लेलिस्टमा चाहिँ के चल्छ?',
          focus: ['Playlist'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Kommt auf meine Stimmung an — beim Lernen ruhig, unterwegs gern Nepali-Pop mit Ohrwurm-Garantie!',
          en: 'Depends on my mood — calm while studying, Nepali pop with catchy hooks on the go!',
          ne: 'मेरो मुडमा भर पर्छ — पढ्दा शान्त, बाटोमा चाहिँ मुखमै झुन्डिने नेपाली पप गीत!',
          focus: ['Kommt auf meine Stimmung an', 'Ohrwurm'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'Asking for German podcast & audiobook recommendations',
        ne: 'जर्मन पोडकास्ट र अडियोबुकको सल्लाह माग्ने',
      },
      setting: {
        en: 'Chatting briefly after class with Frau Weber — polite "Sie".',
        ne: 'क्लास सकिएपछि फ्राउ वेबरसँग छोटो कुराकानी — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'listening-nod',
      lines: [
        {
          id: 'd3-1',
          speaker: 'lakshmi',
          de: 'Frau Weber, hätten Sie eine gute Podcast-Empfehlung für den Weg zur Uni?',
          en: 'Ms. Weber, would you have a good podcast recommendation for my commute to uni?',
          ne: 'फ्राउ वेबर, युनिभर्सिटी आउजाउ गर्दा सुन्न मिल्ने राम्रो जर्मन पोडकास्ट सुझाइदिनुहुन्छ?',
          focus: ['Podcast-Empfehlung'],
        },
        {
          id: 'd3-2',
          speaker: 'weber',
          de: 'Sehr gern! Hören Sie lieber Nachrichten, Alltagstalk oder spannende Geschichten?',
          en: 'Gladly! Do you prefer news, everyday chat, or gripping stories?',
          ne: 'हजुर, खुसीसाथ! तपाईंलाई समाचार, दैनिक गफगाफ कि रोचक कथा सुन्न बढी मन पर्छ?',
          focus: ['Alltagstalk'],
        },
        {
          id: 'd3-3',
          speaker: 'lakshmi',
          de: 'Gern Alltagstalk oder ein fesselndes Hörbuch — Hauptsache, die Handlung ist nicht langatmig.',
          en: 'Everyday chat or a gripping audiobook — main thing is the plot doesn’t drag.',
          ne: 'दैनिक गफगाफ वा चाखलाग्दो अडियोबुक — मुख्य कुरा कथा धेरै लामो र बोरिङ नहोस्।',
          focus: ['fesselndes Hörbuch', 'langatmig'],
        },
        {
          id: 'd3-4',
          speaker: 'weber',
          de: 'Dann passt „Deutschlandfunk Nova“ super! Da sprechen alle ganz normal und modern.',
          en: 'Then “Deutschlandfunk Nova” fits great! Everyone speaks totally naturally and modern there.',
          ne: 'त्यसो भए "Deutschlandfunk Nova" एकदम मिल्छ! त्यहाँ सबैले सहज र आधुनिक जर्मन बोल्छन्।',
          focus: ['passt', 'super'],
        },
        {
          id: 'd3-5',
          speaker: 'lakshmi',
          de: 'Das klingt perfekt, genau so etwas habe ich gesucht! Ich höre heute mal rein.',
          en: 'That sounds perfect, that’s just what I was looking for! I’ll tune in today.',
          ne: 'यो त गजब सुनियो, मैले ठ्याक्कै यस्तै खोजेकी थिएँ! आजै सुनेर हेर्छु।',
          focus: ['höre heute mal rein'],
        },
        {
          id: 'd3-6',
          speaker: 'weber',
          de: 'Sagen Sie mir nächste Woche gern, ob der Podcast etwas für Sie war!',
          en: 'Do tell me next week whether the podcast was your cup of tea!',
          ne: 'अर्को हप्ता त्यो पोडकास्ट तपाईंलाई कस्तो लाग्यो मलाई पक्का सुनाउनुहोला है!',
          focus: ['etwas für Sie war'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-38-p-1',
      de: 'Stopp — nicht spoilern! Ich bin erst bei Folge vier!',
      register: 'informal',
      en: 'Stop — no spoilers! I’m only on episode four!',
      ne: 'पख — स्पोइल नगर! म त बल्ल चौथो एपिसोडमा छु!',
      note: {
        en: '"spoilern" is 100% everyday German — say it fast with both hands up!',
        ne: 'जर्मन बोलचालमा अङ्ग्रेजीबाट आएको "spoilern" शब्द ठ्याक्कै यही रूपमा चल्छ।',
      },
    },
    {
      id: 'sf-38-p-2',
      de: 'Ich wollt nur eine Folge schauen und war plötzlich um zwei Uhr nachts durch.',
      register: 'informal',
      en: 'I only meant to watch one episode and suddenly finished at two in the morning.',
      ne: 'एउटा मात्र एपिसोड हेर्छु भनेको, एक्कासि राति दुई बजे पो सबै सकियो।',
      note: {
        en: 'Relatable binge-watching confession — pairs well with "komplett durchgesuchtet!".',
        ne: 'लगातार सिरिज हेरेको रमाइलो अनुभव सुनाउन यो वाक्य गजब मिल्छ।',
      },
    },
    {
      id: 'sf-38-p-3',
      de: 'Ich bin komplett hängengeblieben — die Serie ist richtig stark!',
      spoken: 'Hab’s an einem Wochenende durchgesuchtet — richtig stark!',
      register: 'informal',
      en: 'I got completely hooked — the series is really strong!',
      ne: 'म त पूरै अडिएँ — यो सिरिज साँच्चै दामी रहेछ!',
      note: {
        en: '"hängenbleiben" (get hooked) and "durchsuchten" (binge-watch) are real German streaming slang.',
        ne: 'सिरिज लगातार हेर्नुलाई जर्मन बोलचालमा "hängenbleiben" वा "durchsuchten" भनिन्छ।',
      },
    },
    {
      id: 'sf-38-p-4',
      de: 'Die ersten zwei Folgen ziehen sich ’n bisschen, aber danach lohnt es sich mega!',
      register: 'informal',
      en: 'The first two episodes drag a bit, yet after that it’s hugely worth it!',
      ne: 'सुरुका दुई एपिसोड अलि सुस्त छन्, तर पछि चाहिँ हेर्दा मज्जा आउँछ!',
      note: {
        en: '"sich ziehen" = to drag on slowly — super useful for movies, books, and meetings too.',
        ne: '"sich ziehen" भनेको "अलि लामो वा सुस्त लाग्नु" — फिल्म, किताब वा मिटिङ सबैमा चल्छ।',
      },
    },
    {
      id: 'sf-38-p-5',
      de: 'War handwerklich gut gemacht, aber irgendwie nicht so meins.',
      register: 'neutral',
      en: 'It was well made craft-wise, yet somehow just not really my thing.',
      ne: 'बनाउन त राम्रो बनाएको रहेछ, तर मलाई चाहिँ खासै जमेन।',
      note: {
        en: 'Kindest way to disagree with a friend’s favorite movie without insulting their taste.',
        ne: 'साथीलाई मन परेको फिल्म आफूलाई मन नपर्दा चित्त नदुखाई भन्ने सबैभन्दा मिठो तरिका।',
      },
    },
    {
      id: 'sf-38-p-6',
      de: 'Okay, da steh ich komplett auf’m Schlauch — klär mich mal auf, wer ist das?',
      spoken: 'Da bin ich raus — klär mich mal auf!',
      register: 'informal',
      en: 'Okay, I’m totally lost here — fill me in, who is that?',
      ne: 'ल, यसमा त मैले केही बुझिनँ — मलाई अलि बुझाऊ न, ऊ को हो?',
      note: {
        en: '"auf dem Schlauch stehen" = to draw a blank; "Klär mich mal auf!" turns missed references into fun.',
        ne: 'थाहा नभएको पप-कल्चर आउँदा नलजाई "Klär mich mal auf!" भन्दा साथीहरू खुसीसाथ बुझाइदिन्छन्।',
      },
    },
    {
      id: 'sf-38-p-7',
      de: 'Kommt total auf meine Stimmung an — beim Lernen eher ruhig, unterwegs gern Indie oder Nepali-Pop.',
      register: 'informal',
      en: 'Totally depends on my mood — calmer while studying, indie or Nepali pop on the go.',
      ne: 'मेरो मुडमा भर पर्छ — पढ्दा शान्त गीत, बाटोमा चाहिँ इन्डी वा नेपाली पप।',
      note: {
        en: 'Beats freezing or saying a flat "Alles Mögliche" when someone asks about your music taste.',
        ne: '"कस्तो गीत मन पर्छ?" भनेर सोध्दा अड्किनुभन्दा मुडअनुसार जवाफ दिँदा गफ मज्जाले अघि बढ्छ।',
      },
    },
    {
      id: 'sf-38-p-8',
      de: 'Ich hab seit heute früh total den Ohrwurm von dem Song!',
      register: 'informal',
      en: 'I’ve had that song completely stuck in my head since early today!',
      ne: 'आज बिहानैदेखि त्यो गीत मेरो दिमागमा घुमेको घुम्यै छ!',
      note: {
        en: '"Ohrwurm" (literally ear-worm) is Germany’s favorite word for a catchy song stuck on repeat.',
        ne: 'कुनै गीत मनमा बारम्बार गुन्जिरहनुलाई जर्मनमा "Ohrwurm" भनिन्छ।',
      },
    },
    {
      id: 'sf-38-p-9',
      de: 'Kurz ohne Spoiler: Worum geht’s in der Serie eigentlich?',
      register: 'neutral',
      en: 'Quickly without spoilers: what is the series actually about?',
      ne: 'स्पोइल नगरी छोटकरीमा भन न: यो सिरिज खास केको बारेमा हो?',
      note: {
        en: '"Worum geht’s?" is your go-to question for books, films, podcasts, and news stories.',
        ne: 'कुनै पनि फिल्म, किताब वा पोडकास्टको विषय सोध्न "Worum geht’s?" एकदम सजिलो छ।',
      },
    },
    {
      id: 'sf-38-p-10',
      de: 'Ich hör da mal rein und sag dir dann, wie ich’s fand!',
      register: 'informal',
      en: 'I’ll give it a listen and tell you afterwards how I liked it!',
      ne: 'म एकचोटि सुनेर हेर्छु अनि कस्तो लाग्यो पछि भन्छु है!',
      note: {
        en: '"mal reinhören" (music/podcasts) and "mal reinschauen" (shows) feel super relaxed and warm.',
        ne: 'गीत-पोडकास्टमा "reinhören" र सिरिज-फिल्ममा "reinschauen" बोलचालमा निकै चल्छ।',
      },
    },
    {
      id: 'sf-38-p-11',
      de: 'Hast du gerade eine gute Podcast-Empfehlung für die Bahn?',
      register: 'informal',
      en: 'Do you have a good podcast recommendation for the train right now?',
      ne: 'रेलमा सुन्न मिल्ने कुनै राम्रो पोडकास्टको सल्लाह छ तिमीसँग?',
      note: {
        en: 'Great way to pick up authentic German listening recs from native friends.',
        ne: 'जर्मन साथीहरूसँग राम्रा पोडकास्ट सोध्ने र भाषा सुधार्ने सजिलो तरिका।',
      },
    },
    {
      id: 'sf-38-p-12',
      de: 'Das Ende hat mich echt umgehauen — damit hätte ich null gerechnet!',
      register: 'informal',
      en: 'The ending totally blew me away — I never saw that coming at all!',
      ne: 'अन्त्यले त मलाई छक्कै पार्‍यो — त्यस्तो होला भनेर मैले फिटिक्कै सोचेकी थिइनँ!',
      note: {
        en: '"null" instead of "gar nicht" is ultra-natural contemporary German emphasis.',
        ne: 'बोलचालमा "पटक्कै होइन" भन्न "null" शब्द एकदम धेरै सुनिन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'say',
      title: {
        en: 'Missed a German pop-culture joke? Use "Klär mich mal auf!"',
        ne: 'जर्मन पप-कल्चरको ठट्टा बुझ्नुभएन? "Klär mich mal auf!" भन्नुहोस्!',
      },
      body: {
        en: 'Every country has childhood TV shows, memes, and Sunday rituals like Tatort (Germany’s iconic Sunday 8:15 p.m. crime series running since 1970!) or Die Sendung mit der Maus. Don’t nod awkwardly and pretend you know — say "Da steh ich auf’m Schlauch — klär mich mal auf!"\n\nFriends LOVE explaining local nostalgia, and you can trade a Nepali classic right back.',
        ne: 'हरेक देशका आफ्नै बाल्यकालका शो र चलन हुन्छन् — जस्तै जर्मनीको आइतबार बेलुका ८:१५ को चर्चित Tatort (सन् १९७० देखि चलिरहेको!) वा Die Sendung mit der Maus। थाहा नभएको कुरामा अकमक्क परेर टाउको नहल्लाउनुहोस् — बरु हाँस्दै "Klär mich mal auf!" भन्नुहोस्।\n\nसाथीहरूलाई स्थानीय किस्सा सुनाउन साह्रै रमाइलो लाग्छ, अनि बदलामा तपाईं पनि नेपालका रमाइला कुरा बाँड्न सक्नुहुन्छ।',
      },
      examples: [
        {
          de: 'Okay, da bin ich raus — klär mich mal auf, wer ist das?',
          en: 'Okay, I’m out of the loop — fill me in, who is that?',
          ne: 'ल, मलाई चाहिँ थाहा भएन — अलि बुझाऊ न, ऊ को हो?',
        },
      ],
    },
    {
      kind: 'nepali',
      title: {
        en: 'Turning "What music do you like?" into a real conversation',
        ne: '"कस्तो गीत मन पर्छ?" भन्दा नअड्किने सजिलो सूत्र',
      },
      body: {
        en: 'In both Kathmandu and Köln, "Was hörst du so für Musik?" can make anyone freeze and mumble "alles Mögliche" (a bit of everything). Instead, split your answer by mood or situation: "Kommt auf meine Stimmung an — beim Lernen ruhig, unterwegs gern Indie oder Nepali-Pop."\n\nBonus: sharing a favorite Nepali track or band ("Sajjan Raj Vaidya", "Nepathya") makes you unforgettable.',
        ne: 'काठमाडौं होस् वा कोलोन, "कस्तो गीत सुन्छौ?" भन्दा धेरैजसो अड्किएर "सबै खालको" भनिदिन्छन्। त्यसको सट्टा मुडअनुसार जवाफ दिनुहोस्: पढ्दा शान्त, बाटोमा इन्डी वा नेपाली पप।\n\nअझै रमाइलो: आफ्नो मन पर्ने नेपाली गीत वा ब्यान्डको नाम सुनाउँदा कुराकानी साँच्चै यादगार बन्छ।',
      },
      examples: [
        {
          de: 'Kommt auf meine Stimmung an — unterwegs gern Indie oder Nepali-Pop!',
          en: 'Depends on my mood — on the go, gladly indie or Nepali pop!',
          ne: 'मुडमा भर पर्छ — बाटोमा चाहिँ इन्डी वा नेपाली पप सुन्न मन पर्छ!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Streaming German: "spoilern", "durchsuchten" & polite passing',
        ne: 'सिरिजका बोलचाल शब्द: spoilern, durchsuchten र मिठो तरिकाले अस्वीकार',
      },
      body: {
        en: 'Modern German mixes lively colloquial verbs with English loanwords adapted to German grammar:\n\n• "spoilern" (to spoil — "Nicht spoilern!")\n• "durchsuchten" (to binge-watch, from "Sucht" = addiction — "Ich hab’s komplett durchgesuchtet!")\n• "nicht so meins" (gentle way to pass on someone’s pick without saying "langweilig").',
        ne: 'आधुनिक जर्मन बोलचालमा अङ्ग्रेजीबाट आएका र स्थानीय शब्द रमाइलोसँग मिसिन्छन्:\n\n• "spoilern" (कथाको रहस्य पहिल्यै भनिदिनु)\n• "durchsuchten" (लगातार सबै एपिसोड हेरेर सक्नु)\n• "nicht so meins" (कसैको सल्लाह बोरिङ नभनी नरम पाराले मलाई त्यति जमेन भन्नु)।',
      },
      examples: [
        {
          de: 'Die Serie ist richtig stark — ich bin komplett hängengeblieben!',
          en: 'The series is really strong — I got completely hooked!',
          ne: 'यो सिरिज साँच्चै दामी छ — म त पूरै अडिएँ!',
        },
        {
          de: 'Zieht sich anfangs ’n bisschen, lohnt sich aber mega.',
          en: 'Drags a bit at first, yet totally worth it.',
          ne: 'सुरुमा अलि सुस्त छ, तर पछि हेर्दा मज्जा आउँछ।',
        },
        {
          de: 'Gut gemacht, aber irgendwie nicht so meins.',
          en: 'Well made, yet somehow just not really my thing.',
          ne: 'राम्रो बनाएको रहेछ, तर मलाई चाहिँ खासै जमेन।',
        },
        {
          de: 'War mir leider ein bisschen zu langatmig.',
          en: 'Was sadly a bit too slow-paced for me.',
          ne: 'मलाई चाहिँ अलि लामो र सुस्त लाग्यो।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Bitte verrate mir nicht den Ausgang der Geschichte.',
      spoken: 'Stopp, nicht spoilern! Ich bin noch nicht durch!',
      note: {
        en: '"Spoilern" is fully absorbed into everyday German.',
        ne: 'बोलचालको जर्मनमा "spoilern" पूरै घुलमिल भइसकेको छ।',
      },
    },
    {
      textbook: 'Ich kenne diese kulturelle Anspielung leider nicht.',
      spoken: 'Okay, da bin ich raus — klär mich mal auf!',
      note: {
        en: 'Curious confidence ("Klär mich mal auf!") makes friends love explaining local jokes and nostalgia.',
        ne: 'जिज्ञासु भएर "Klär mich mal auf!" भन्दा साथीहरूलाई स्थानीय कुरा बुझाउन रमाइलो लाग्छ।',
      },
    },
    {
      textbook: 'Ich höre je nach Stimmung unterschiedliche Musikrichtungen.',
      spoken: 'Kommt total auf meine Stimmung an — beim Lernen eher ruhig, unterwegs gern Indie oder Nepali-Pop.',
      note: {
        en: 'Beats freezing or saying a flat "Alles Mögliche".',
        ne: 'फिक्का "सबै खालको" भन्नुभन्दा मुडअनुसार सुनाउँदा गफ रमाइलो हुन्छ।',
      },
    },
    {
      textbook: 'Diese Serie hat mir leider nicht zugesagt.',
      spoken: 'War handwerklich gut gemacht, aber irgendwie nicht so meins.',
      note: {
        en: 'Honest yet warm — keeps recommendations flowing without awkwardness.',
        ne: 'इमानदार तर मिठो तरिका — यसले साथीको मन पनि दुखाउँदैन।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-38-v-1',
      de: 'Serie',
      article: 'die',
      plural: 'die Serien',
      pos: 'noun',
      en: 'TV / streaming series',
      ne: 'सिरिज',
      example: {
        de: 'Welche Serie schaust du gerade abends zum Abschalten?',
        en: 'Which series are you watching in the evenings to unwind right now?',
        ne: 'अहिले बेलुका आराम गर्न कुन सिरिज हेर्दै छौ?',
      },
    },
    {
      id: 'sf-38-v-2',
      de: 'Folge',
      article: 'die',
      plural: 'die Folgen',
      pos: 'noun',
      en: 'episode',
      ne: 'एपिसोड / भाग',
      example: {
        de: 'Okay, nur noch eine Folge — dann gehe ich wirklich schlafen!',
        en: 'Okay, just one more episode — then I’m really going to sleep!',
        ne: 'ल, अब एउटा मात्र एपिसोड — त्यसपछि त पक्का सुत्छु!',
      },
    },
    {
      id: 'sf-38-v-3',
      de: 'Handlung',
      article: 'die',
      plural: 'die Handlungen',
      pos: 'noun',
      en: 'plot / storyline',
      ne: 'कथावस्तु',
      example: {
        de: 'Die Handlung bleibt bis zur letzten Minute richtig spannend.',
        en: 'The plot stays really suspenseful right up to the last minute.',
        ne: 'यसको कथावस्तु अन्तिम मिनेटसम्म एकदम रोचक रहन्छ।',
      },
    },
    {
      id: 'sf-38-v-4',
      de: 'Empfehlung',
      article: 'die',
      plural: 'die Empfehlungen',
      pos: 'noun',
      en: 'recommendation',
      ne: 'सिफारिस / सल्लाह',
      example: {
        de: 'Danke für die tolle Podcast-Empfehlung, ich höre ihn jeden Morgen.',
        en: 'Thanks for the great podcast recommendation, I listen to it every morning.',
        ne: 'राम्रो पोडकास्टको सल्लाहका लागि धन्यवाद, म हरेक बिहान सुन्छु।',
      },
    },
    {
      id: 'sf-38-v-5',
      de: 'Podcast',
      article: 'der',
      plural: 'die Podcasts',
      pos: 'noun',
      en: 'podcast',
      ne: 'पोडकास्ट',
      example: {
        de: 'Beim Kochen läuft bei mir fast immer ein deutscher Podcast.',
        en: 'While cooking I almost always have a German podcast playing.',
        ne: 'खाना पकाउँदा मेरोमा प्रायः सधैँ जर्मन पोडकास्ट बजिरहन्छ।',
      },
    },
    {
      id: 'sf-38-v-6',
      de: 'Hörbuch',
      article: 'das',
      plural: 'die Hörbücher',
      pos: 'noun',
      en: 'audiobook',
      ne: 'अडियोबुक (सुन्ने किताब)',
      example: {
        de: 'Auf langen Zugfahrten höre ich total gern ein gutes Hörbuch.',
        en: 'On long train rides I really love listening to a good audiobook.',
        ne: 'लामो रेल यात्रामा मलाई राम्रो अडियोबुक सुन्न साह्रै मन पर्छ।',
      },
    },
    {
      id: 'sf-38-v-7',
      de: 'Ohrwurm',
      article: 'der',
      plural: 'die Ohrwürmer',
      pos: 'noun',
      en: 'catchy tune stuck in your head',
      ne: 'दिमागमा गुन्जिरहने गीत',
      example: {
        de: 'Dieser Refrain ist ein richtiger Ohrwurm — ich summe ihn dauernd!',
        en: 'That chorus is a real earworm — I keep humming it non-stop!',
        ne: 'त्यो गीतको भाका त मुखमै झुन्डिने रहेछ — म जतिबेला नि गुनगुनाउँदै छु!',
      },
    },
    {
      id: 'sf-38-v-8',
      de: 'Nostalgie',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'nostalgia',
      ne: 'पुरानो याद / नोस्टाल्जिया',
      example: {
        de: 'Alte Lieder aus meiner Schulzeit wecken immer sofort Nostalgie.',
        en: 'Old songs from my school days always spark instant nostalgia.',
        ne: 'स्कुलका दिनका पुराना गीतले सधैँ तुरुन्तै पुरानो याद दिलाउँछन्।',
      },
    },
    {
      id: 'sf-38-v-9',
      de: 'fesselnd',
      pos: 'adj',
      en: 'gripping / captivating',
      ne: 'रोचक / तान्ने खालको',
      example: {
        de: 'Die Doku war so fesselnd, dass wir nicht einmal aufs Handy geschaut haben.',
        en: 'The documentary was so gripping we didn’t even look at our phones.',
        ne: 'त्यो डकुमेन्ट्री यति रोचक थियो कि हामीले मोबाइलतिर हेर्नै बिर्सियौँ।',
      },
    },
    {
      id: 'sf-38-v-10',
      de: 'langatmig',
      pos: 'adj',
      en: 'long-winded / slow-paced',
      ne: 'लामो र सुस्त / झ्याउलाग्दो',
      example: {
        de: 'Der Mittelteil des Films war mir leider ein bisschen zu langatmig.',
        en: 'The middle part of the movie was sadly a bit too slow-paced for me.',
        ne: 'फिल्मको बीचको भाग मलाई अलि सुस्त लाग्यो।',
      },
    },
    {
      id: 'sf-38-v-11',
      de: 'spoilern',
      pos: 'verb',
      en: 'to spoil (reveal a plot twist)',
      ne: 'कथाको अन्त्य पहिल्यै भनिदिनु (स्पोइल गर्नु)',
      example: {
        de: 'Bitte nicht spoilern, ich schaue das Finale erst heute Abend!',
        en: 'Please don’t spoil it, I’m only watching the finale tonight!',
        ne: 'स्पोइलचाहिँ नगर है, म अन्तिम भाग आज बेलुका मात्र हेर्दै छु!',
      },
    },
    {
      id: 'sf-38-v-12',
      de: 'durchsuchten',
      pos: 'verb',
      en: 'to binge-watch (colloquial)',
      ne: 'लगातार हेरेर सक्नु (बिन्ज-वाच गर्नु)',
      example: {
        de: 'Letzten Sonntag bei Regen haben wir die ganze Staffel durchgesuchtet.',
        en: 'Last Sunday in the rain we binge-watched the entire season.',
        ne: 'गएको आइतबार पानी पर्दा हामीले पूरै सिजन एकैचोटि हेरेर सक्यौँ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'Jonas is about to blurt out the ending of the show you’re watching. Stop him right away!',
        ne: 'जोनास तपाईंले हेर्दै गरेको सिरिजको अन्त्य भन्नै आँटेका छन्। तुरुन्तै रोक्नुहोस्!',
      },
      cue: { de: 'Du glaubst nicht, wer am Ende wirklich der Täter ist!', speaker: 'jonas' },
      model: { de: 'Stopp — nicht spoilern! Ich bin erst bei Folge vier!', speaker: 'lakshmi' },
      explain: {
        en: 'Short, punchy, and unmistakable — "Stopp, nicht spoilern!" works immediately.',
        ne: 'छोटो र स्पष्ट — "Stopp, nicht spoilern!" ले तुरुन्तै रोकिहाल्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Lena references an old German childhood show you have never heard of. Ask her warmly to fill you in.',
        ne: 'लेनाले तपाईंलाई थाहा नभएको पुरानो जर्मन शोको कुरा गर्छिन्। रमाइलोसँग बुझाइदिन भन्नुहोस्।',
      },
      cue: { de: 'Das erinnert mich total an Peter Lustig von früher, oder?', speaker: 'lena' },
      model: { de: 'Okay, da steh ich auf’m Schlauch — klär mich mal auf, wer ist das?', speaker: 'lakshmi' },
      explain: {
        en: '"Klär mich mal auf!" turns a missing cultural reference into a fun bonding moment.',
        ne: '"Klär mich mal auf!" ले थाहा नभएको सन्दर्भलाई रमाइलो गफमा बदलिदिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah asks how you liked the show she recommended. Say the start was a bit slow, then you got hooked.',
        ne: 'हान्नाले सिफारिस गरेको सिरिज कस्तो लाग्यो सोध्छिन्। सुरुमा सुस्त तर पछि दामी लाग्यो भन्नुहोस्।',
      },
      cue: { de: 'Und, hast du schon in meine Serien-Empfehlung reingeschaut?', speaker: 'hannah' },
      model: { de: 'Die ersten zwei Folgen ziehen sich ’n bisschen, aber danach lohnt es sich mega!', speaker: 'lakshmi' },
      explain: {
        en: 'Balanced mini-reviews sound super natural and thoughtful in German.',
        ne: 'सुरु र पछिको अनुभव मिलाएर भन्दा रिभ्यु एकदम स्वाभाविक सुनिन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if you liked the sci-fi movie he recommended, which wasn’t really your taste. Pass kindly.',
        ne: 'जोनासले आफूले भनेको फिल्म कस्तो लाग्यो सोध्छन्। चित्त नदुखाई मलाई खासै जमेन भन्नुहोस्।',
      },
      cue: { de: 'Na, wie fandest du den Sci-Fi-Film gestern Abend?', speaker: 'jonas' },
      model: { de: 'War handwerklich gut gemacht, aber irgendwie nicht so meins.', speaker: 'lakshmi' },
      explain: {
        en: 'Praising the craft before saying "nicht so meins" keeps the chat light and friendly.',
        ne: 'पहिले राम्रो पाटो भनेर "nicht so meins" जोड्दा मित्रवत भाव रहिरहन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks what music you listen to. Answer by mood so the chat stays lively.',
        ne: 'तोबियासले कस्तो गीत सुन्नुहुन्छ भनेर सोध्छन्। मुडअनुसार रमाइलो जवाफ दिनुहोस्।',
      },
      cue: { de: 'Sag mal, was hörst du eigentlich so für Musik?', speaker: 'tobias' },
      model: { de: 'Kommt auf meine Stimmung an — beim Lernen ruhig, unterwegs gern Indie oder Nepali-Pop.', speaker: 'lakshmi' },
      explain: {
        en: 'Specific moods and genres invite instant follow-up questions.',
        ne: 'मुड र विधा खुलाएर भन्दा अर्को मान्छेलाई थप सोध्न सजिलो हुन्छ।',
      },
    },
  ],

  mission: {
    en: 'Pitch your current favorite show, song, or podcast aloud in two German sentences — without spoilers, ending with "Lohnt sich mega!" or "Klär mich mal auf!"',
    ne: 'आफूलाई अहिले मन परेको एउटा सिरिज, गीत वा पोडकास्टबारे स्पोइल नगरी २ वाक्य जर्मनमा मुखले भन्नुहोस् — अन्त्यमा "Lohnt sich mega!" जोड्दै।',
  },
};
