// The German alphabet: 26 letters + Ä Ö Ü ß.
// `say` = German spelling of the letter NAME (for TTS). `approx` = rough Devanagari of the NAME.
// Schema: docs/CONTENT_SCHEMA.md › Foundations › alphabet.
// CHECK: listen to the generated TTS for 'Ce', 'Ku', 'Ix' and 'Ä/Ö/Ü' once — single-letter
// names can come out oddly. If needed, change only `say` (e.g. 'Zeh' for C, 'Kuh' for Q).

export default {
  intro: {
    ne: 'जर्मन वर्णमालामा अङ्ग्रेजीकै २६ अक्षर छन्, साथमा चारवटा विशेष: Ä, Ö, Ü र ß। अक्षर उही भए पनि नाम फरक छन् — जस्तै "J" लाई "जे" होइन, "योट" भनिन्छ।\n\nअक्षरका नाम किन सिक्ने? किनभने जर्मनीमा तपाईंले आफ्नो नाम बारम्बार हिज्जे गरेर (buchstabieren) भन्नुपर्छ — फोनमा, अफिसमा, डाक्टरकहाँ, र Goethe परीक्षामा पनि। नेपाली नाम जर्मनहरूका लागि नयाँ हुन्छ।\n\nहरेक अक्षर थिचेर सुन्नुहोस् र दोहोर्याउनुहोस्। देवनागरी केवल नजिकको अनुमान हो — सधैं आवाज सुनेर सिक्नुहोस्।',
    en: 'The German alphabet has the same 26 letters as English, plus four special ones: Ä, Ö, Ü and ß. The letters are the same, but the names are different — for example "J" is not "jay", it is "yot".\n\nWhy learn the letter names? Because in Germany you will often have to spell your name (buchstabieren) — on the phone, at offices, at the doctor\'s, and in the Goethe exam too. Nepali names are new for Germans.\n\nTap each letter, listen, and repeat. The Devanagari is only a rough guide — always learn from the audio.',
  },

  letters: [
    { letter: 'A', say: 'Ah', approx: 'आ', example: { de: 'Abend', ne: 'बेलुका', en: 'evening' } },
    { letter: 'B', say: 'Beh', approx: 'बे', example: { de: 'Brot', ne: 'पाउरोटी', en: 'bread' } },
    {
      letter: 'C', say: 'Zeh', approx: 'त्से',
      example: { de: 'Café', ne: 'क्याफे', en: 'café' },
      note: {
        ne: 'C एक्लै धेरै कम आउँछ — प्रायः "ch", "sch" वा "ck" भित्र। विदेशी शब्दमा "क" (Café) वा "त्स" (Celsius) जस्तो सुनिन्छ।',
        en: 'C alone is rare — it is mostly inside "ch", "sch" or "ck". In foreign words it sounds like "k" (Café) or "ts" (Celsius).',
      },
    },
    { letter: 'D', say: 'Deh', approx: 'डे', example: { de: 'danke', ne: 'धन्यवाद', en: 'thank you' } },
    {
      letter: 'E', say: 'Eh', approx: 'ए',
      example: { de: 'Essen', ne: 'खाना', en: 'food' },
      note: {
        ne: 'ध्यान दिनुहोस्: E को नाम "ए" हो, अङ्ग्रेजीको "ई" होइन। अङ्ग्रेजी जान्नेहरू यहाँ धेरै झुक्किन्छन्।',
        en: 'Careful: the name of E is "eh", not English "ee". People who know English often mix this up.',
      },
    },
    { letter: 'F', say: 'Eff', approx: 'एफ', example: { de: 'Frau', ne: 'महिला / श्रीमती', en: 'woman / Mrs' } },
    {
      letter: 'G', say: 'Geh', approx: 'गे',
      example: { de: 'gut', ne: 'राम्रो', en: 'good' },
      note: {
        ne: 'G सधैं "ग" हो, अङ्ग्रेजीको "Germany" जस्तो "ज" कहिल्यै होइन।',
        en: 'G is always a hard "g", never "j" like in English "Germany".',
      },
    },
    {
      letter: 'H', say: 'Ha', approx: 'हा',
      example: { de: 'Haus', ne: 'घर', en: 'house' },
      note: {
        ne: 'शब्दको सुरुमा "ह" स्पष्ट भनिन्छ (Haus)। स्वरपछि भने प्रायः बोलिँदैन, स्वर मात्र लामो हुन्छ (gehen, Sohn)।',
        en: 'At the start of a word, "h" is clearly spoken (Haus). After a vowel it is usually silent and just makes the vowel long (gehen, Sohn).',
      },
    },
    {
      letter: 'I', say: 'Ih', approx: 'ई',
      example: { de: 'ich', ne: 'म', en: 'I' },
      note: {
        ne: 'I को नाम "ई" हो, अङ्ग्रेजीको "आइ" होइन। E = "ए", I = "ई" — यी दुई राम्ररी छुट्याउनुहोस्।',
        en: 'The name of I is "ee", not English "eye". E = "eh", I = "ee" — keep these two clearly apart.',
      },
    },
    {
      letter: 'J', say: 'Jot', approx: 'योट',
      example: { de: 'Jahr', ne: 'वर्ष', en: 'year' },
      note: {
        ne: 'J = नेपाली "य"। "Jahr" = "यार", "ja" = "या"। अङ्ग्रेजीको "ज" होइन।',
        en: 'J = Nepali "य" (English "y"). "Jahr" sounds like "yaar", "ja" like "yaa". Not English "j".',
      },
    },
    { letter: 'K', say: 'Ka', approx: 'का', example: { de: 'Kaffee', ne: 'कफी', en: 'coffee' } },
    { letter: 'L', say: 'El', approx: 'एल', example: { de: 'Land', ne: 'देश', en: 'country' } },
    { letter: 'M', say: 'Em', approx: 'एम', example: { de: 'Mutter', ne: 'आमा', en: 'mother' } },
    { letter: 'N', say: 'En', approx: 'एन', example: { de: 'Name', ne: 'नाम', en: 'name' } },
    { letter: 'O', say: 'Oh', approx: 'ओ', example: { de: 'Obst', ne: 'फलफूल', en: 'fruit' } },
    { letter: 'P', say: 'Peh', approx: 'पे', example: { de: 'Post', ne: 'हुलाक / चिठीपत्र', en: 'post office / mail' } },
    {
      letter: 'Q', say: 'Kuh', approx: 'कू',
      example: { de: 'Quark', ne: 'क्वार्क (बाक्लो दहीजस्तो नरम चिज)', en: 'quark (soft cheese, like thick yoghurt)' },
      note: {
        ne: 'Q सधैं "u" सँग आउँछ: "qu" = "क्व" (जर्मन w सहित), जस्तै Quark = "क्वार्क"।',
        en: 'Q always comes with "u": "qu" = "kv", like Quark = "kvark".',
      },
    },
    {
      letter: 'R', say: 'Er', approx: 'एर',
      example: { de: 'Reis', ne: 'चामल / भात', en: 'rice' },
      note: {
        ne: 'जर्मन r घाँटीको पछाडिबाट आउँछ, जिब्रोको टुप्पोबाट होइन। अक्षरको नाम "Er" सुन्दा "एअ" जस्तो पनि लाग्न सक्छ।',
        en: 'German r comes from the back of the throat, not the tip of the tongue. The letter name "Er" can sound almost like "air".',
      },
    },
    {
      letter: 'S', say: 'Es', approx: 'एस',
      example: { de: 'Sonne', ne: 'घाम', en: 'sun' },
      note: {
        ne: 'स्वरअघि S मौरीजस्तो भुनभुनाउने "ज़" हुन्छ: Sonne = "ज़ोने"। शब्दको अन्त्यमा "स" नै (Haus)। "sch" = "श"।',
        en: 'Before a vowel, S is a buzzing "z" sound, like a bee: Sonne = "zone-uh". At the end of a word it is "s" (Haus). "sch" = "sh".',
      },
    },
    { letter: 'T', say: 'Teh', approx: 'टे', example: { de: 'Tee', ne: 'चिया', en: 'tea' } },
    { letter: 'U', say: 'Uh', approx: 'ऊ', example: { de: 'Uhr', ne: 'घडी', en: 'clock / watch' } },
    {
      letter: 'V', say: 'Vau', approx: 'फाउ',
      example: { de: 'Vater', ne: 'बुबा', en: 'father' },
      note: {
        ne: 'V प्रायः "फ" जस्तै सुनिन्छ: Vater = "फाटर", vier = "फीअ"। केही विदेशी शब्दमा मात्र "व" (Video)।',
        en: 'V usually sounds like "f": Vater = "faater", vier = "fee-uh". Only in some foreign words it is "v" (Video).',
      },
    },
    {
      letter: 'W', say: 'Weh', approx: 'वे',
      example: { de: 'Wasser', ne: 'पानी', en: 'water' },
      note: {
        ne: 'W = माथिल्लो दाँतले तल्लो ओठ छोएर भन्ने "व"। ओठ गोलो पारेर (अङ्ग्रेजी "water" जस्तो) होइन।',
        en: 'W = "v" with the upper teeth touching the lower lip. Not with round lips like English "water".',
      },
    },
    { letter: 'X', say: 'Iks', approx: 'इक्स', example: { de: 'Taxi', ne: 'ट्याक्सी', en: 'taxi' } },
    {
      letter: 'Y', say: 'Ypsilon', approx: 'युप्सिलोन',
      example: { de: 'Yoga', ne: 'योग', en: 'yoga' },
      note: {
        ne: 'नामको पहिलो आवाज छोटो "ü" हो ("ई" भन्ने जिब्रोमा ओठ "ऊ" जस्तो गोलो)। Y धेरै कम जर्मन शब्दमा आउँछ।',
        en: 'The first sound of the name is a short "ü" (tongue set for "ee", lips rounded like "oo"). Y appears in very few German words.',
      },
    },
    {
      letter: 'Z', say: 'Zett', approx: 'त्सेट',
      example: { de: 'Zug', ne: 'रेल', en: 'train' },
      note: {
        ne: 'Z सधैं "त्स" हो, शब्दको सुरुमा पनि: Zug = "त्सूक", zehn = "त्सेन"। अङ्ग्रेजीको "z" होइन।',
        en: 'Z is always "ts", even at the start of a word: Zug = "tsook", zehn = "tsehn". Not English "z".',
      },
    },
    {
      letter: 'Ä', say: 'Äh', approx: 'ए',
      example: { de: 'Käse', ne: 'चिज', en: 'cheese' },
      note: {
        ne: '"ए" जस्तै, तर मुख अलि बढी खोलेर। अङ्ग्रेजी "air" (r बिना) जस्तो।',
        en: 'Like "eh", but with the mouth a bit more open. Like English "air" without the r.',
      },
    },
    {
      letter: 'Ö', say: 'Öh', approx: 'ओ',
      example: { de: 'schön', ne: 'राम्रो / सुन्दर', en: 'beautiful / nice' },
      note: {
        ne: 'नयाँ आवाज — "ओ" ले मात्र पुग्दैन। जिब्रो "ए" भन्ने ठाउँमा राख्नुहोस्, ओठ "ओ" जस्तै गोलो पार्नुहोस्।',
        en: 'A new sound — "o" alone is not enough. Keep the tongue where it is for "eh" and make the lips round like "o".',
      },
    },
    {
      letter: 'Ü', say: 'Üh', approx: 'यू',
      example: { de: 'müde', ne: 'थकित', en: 'tired' },
      note: {
        ne: 'नयाँ आवाज — "य" र "ऊ" अलग-अलग होइन, एउटै आवाज। "ई" भन्नुहोस् र जिब्रो नचलाई ओठ "ऊ" जस्तै गोलो पार्नुहोस्।',
        en: 'A new sound — not "y" + "oo", but one single sound. Say "ee" and, without moving your tongue, make your lips round like "oo".',
      },
    },
    {
      letter: 'ß', say: 'Eszett', approx: 'एस्‌त्सेट',
      example: { de: 'Straße', ne: 'सडक', en: 'street' },
      note: {
        ne: 'ß = कडा "स" (ss)। यो "B" होइन! लामो स्वरपछि आउँछ (Straße, groß)। हिज्जे गर्दा "Eszett" भन्नुहोस्।',
        en: 'ß = a sharp "s" (ss). It is not a "B"! It comes after long vowels (Straße, groß). When spelling, say "Eszett".',
      },
    },
  ],

  spelling: {
    intro: {
      ne: 'जर्मनमा हिज्जे गर्नुलाई "buchstabieren" भनिन्छ। तपाईंलाई यो धेरै पटक चाहिन्छ: फोनमा नाम दिँदा, Bürgeramt (नगरपालिका कार्यालय) मा, डाक्टरकहाँ, र Goethe A1 को Sprechen Teil 1 मा — परीक्षकले "Buchstabieren Sie bitte Ihren Namen." भन्न सक्छन्।\n\nअक्षरहरू एक-एक गरी स्पष्ट र अलि बिस्तारै भन्नुहोस्। दुईवटा उस्तै अक्षर आयो भने "Doppel-" भन्नुहोस्, जस्तै "Doppel-L"। इमेलमा "@" लाई "ät" र "." लाई "Punkt" भनिन्छ।',
      en: 'Spelling in German is called "buchstabieren". You will need it often: giving your name on the phone, at the Bürgeramt (citizens\' office), at the doctor\'s, and in Goethe A1 Sprechen Part 1 — the examiner may say "Buchstabieren Sie bitte Ihren Namen."\n\nSay the letters one by one, clearly and a little slowly. For two of the same letter, say "Doppel-", for example "Doppel-L". In emails, "@" is said "ät" and "." is "Punkt".',
    },
    examples: [
      { de: 'Wie schreibt man das?', ne: 'यो कसरी लेखिन्छ?', en: 'How do you write that?' },
      { de: 'Können Sie das bitte buchstabieren?', ne: 'कृपया हिज्जे गरेर भनिदिनुहुन्छ?', en: 'Can you spell that, please?' },
      { de: 'Buchstabieren Sie bitte Ihren Namen.', ne: 'कृपया आफ्नो नाम हिज्जे गर्नुहोस्।', en: 'Please spell your name.' },
      { de: 'Lakshmi: L – A – K – S – H – M – I.', ne: 'लक्ष्मी: एल – आ – का – एस – हा – एम – ई (जर्मन अक्षर-नाममा)।', en: 'Lakshmi: "El – A – Ka – Es – Ha – Em – I" (German letter names).' },
      { de: 'Mit Doppel-L.', ne: 'दुईवटा L सँग।', en: 'With double L.' },
      { de: 'Noch einmal, bitte. Langsam, bitte.', ne: 'फेरि एकपटक, बिस्तारै भनिदिनुहोस्।', en: 'Once more, please. Slowly, please.' },
      // CHECK: TTS should say "ät" for "at"; if it reads German "at", change to 'ät' in the audio script only.
      { de: 'lakshmi punkt nepal ät gmail punkt com', ne: 'इमेलमा "." लाई "Punkt" र "@" लाई "ät" भनिन्छ।', en: 'In emails, "." = Punkt and "@" = "ät".' },
    ],
    practice: [
      { word: 'Lakshmi', ne: 'आफ्नो पहिलो नाम', en: 'your first name' },
      { word: 'Kathmandu', ne: 'राजधानी', en: 'the capital' },
      { word: 'Nepal', ne: 'देश', en: 'country' },
      { word: 'Weber', ne: 'शिक्षिकाको थर (W = वे)', en: 'the teacher\'s family name (W = "veh")' },
      { word: 'Schmidt', ne: 'साधारण जर्मन थर (S – C – H …)', en: 'a common German family name (S – C – H …)' },
      { word: 'Müller', ne: 'Ü र Doppel-L सहितको थर', en: 'a family name with Ü and double L' },
      { word: 'Straße', ne: 'ठेगानामा आउने शब्द (Eszett)', en: 'a word in addresses (Eszett)' },
    ],
  },
};
