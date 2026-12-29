// Part IV · Chapter 39 — Nachrichten, KI, Social Media & Datenschutz
export default {
  id: 'sf-39',
  level: 'IV',
  unit: 'gesellschaft',
  status: 'ready',
  scene: 'texting-email',
  title: {
    de: 'Nachrichten, KI, Social Media & Datenschutz',
    en: 'Headlines, Clickbait, Photo Consent, AI & German Privacy',
    ne: 'समाचार, AI, फोटो अनुमति र डेटा सुरक्षा',
  },

  canDo: [
    {
      en: 'Bring up news headlines casually, ask for the quick gist, and question clickbait calmly.',
      ne: 'ताजा समाचारको कुरा उठाउन, मुख्य सार सोध्न र क्लिकबेट समाचार शान्तसँग जाँच्न सक्छु।',
    },
    {
      en: 'Ask for German photo consent before posting — or politely keep your own picture offline.',
      ne: 'फोटो पोस्ट गर्नुअघि जर्मन चलनअनुसार अनुमति माग्न वा आफ्नो फोटो अनलाइन नराख्न नम्रसँग भन्न सक्छु।',
    },
    {
      en: 'Talk realistically about using KI (AI) for work and study while respecting German Datenschutz.',
      ne: 'पढाइ-काममा AI (KI) को व्यावहारिक प्रयोग र जर्मनीको कडा डेटा सुरक्षा (Datenschutz) बारे सहजै बोल्न सक्छु।',
    },
  ],

  situation: {
    en: 'Over coffee with Lena and Jonas, Lakshmi checks photo consent before posting a group picture and questions a sensational headline. At work with Tobias and in a call with Frau Weber, she navigates AI tools and Germany’s strong Datenschutz culture.',
    ne: 'लेना र जोनाससँग कफी खाँदै लक्ष्मी ग्रुप फोटो पोस्ट गर्नुअघि अनुमति लिन्छिन् र चकित पार्ने समाचारको स्रोत जाँच्छिन्। अफिसमा तोबियाससँग अनि फ्राउ वेबरसँगको भिडियो कलमा उनी AI (KI) र जर्मनीको कडा डेटा सुरक्षा (Datenschutz) बारे कुरा गर्छिन्।',
  },

  dialogues: [
    {
      id: 'd1',
      title: {
        en: 'Headlines, clickbait & German photo consent',
        ne: 'ताजा खबर, क्लिकबेट र फोटो पोस्ट गर्ने अनुमति',
      },
      setting: {
        en: 'At a Köln café table with Lena and Jonas right after taking a group selfie — casual "du".',
        ne: 'कोलोनको क्याफेमा ग्रुप फोटो खिचेपछि लेना र जोनाससँग — सहज "du"।',
      },
      register: 'informal',
      scene: 'texting-email',
      lines: [
        {
          id: 'd1-1',
          speaker: 'lena',
          de: 'Hast du die Schlagzeile zur Bahn-App mitbekommen? Angeblich fällt bald alles aus!',
          en: 'Did you catch the headline about the rail app? Supposedly everything’s shutting down soon!',
          ne: 'तिमीले त्यो रेल एपको ताजा खबर थाहा पायौ? सबै सेवा बन्द हुँदै छ रे नि!',
          focus: ['Schlagzeile', 'mitbekommen'],
        },
        {
          id: 'd1-2',
          speaker: 'lakshmi',
          de: 'Warte mal, aus welcher Quelle kommt das? Klingt stark nach Clickbait.',
          en: 'Hold on, what source is that from? Sounds strongly like clickbait.',
          ne: 'पख त, त्यो कुन स्रोतबाट आएको खबर हो? क्लिकबेटजस्तो लाग्यो है।',
          focus: ['Quelle', 'Clickbait'],
        },
        {
          id: 'd1-3',
          speaker: 'jonas',
          de: 'Stimmt, lieber hinterfragen — wohl nur ein Update. Zeig mal unser Foto!',
          en: 'True, better to question it — probably just an update. Show me our photo!',
          ne: 'हो त नि, जाँच्नैपर्छ — सायद सामान्य अपडेट होला। अनि हाम्रो फोटो देखाऊ त!',
          focus: ['hinterfragen'],
        },
        {
          id: 'd1-4',
          speaker: 'lakshmi',
          de: 'Mega schön! Lena, darf ich das Bild in meine Story packen?',
          spoken: 'Mega Foto! Ist es okay, wenn ich das poste — oder lieber privat?',
          en: 'Super nice! Lena, may I put the picture in my story?',
          ne: 'कस्तो राम्रो आयो! लेना, यो फोटो मेरो स्टोरीमा राखूँ कि नराखूँ?',
          focus: ['in meine Story packen'],
        },
        {
          id: 'd1-5',
          speaker: 'lena',
          de: 'Für mich voll okay! Und danke fürs Fragen — das machen nicht alle.',
          en: 'Totally fine for me! And thanks for asking — not everyone does.',
          ne: 'मेरो लागि त पूरै ठिक छ! अनि सोधिदिएकोमा धन्यवाद — सबैले सोध्दैनन्।',
          focus: ['danke fürs Fragen'],
        },
        {
          id: 'd1-6',
          speaker: 'lakshmi',
          de: 'Klar! Jonas, bei dir auch okay — oder lieber nicht online teilen?',
          en: 'Of course! Jonas, okay for you too — or better not share it online?',
          ne: 'हो नि! जोनास, तिम्रो लागि नि ठिक छ — कि अनलाइन नराखेकै राम्रो?',
          focus: ['online teilen'],
        },
        {
          id: 'd1-7',
          speaker: 'jonas',
          de: 'Mich bitte lieber nicht online stellen, danke fürs Fragen!',
          en: 'Please rather don’t put me online, thanks for asking!',
          ne: 'मेरो फोटो चाहिँ अनलाइन नराखिदेऊ न, सोधेकोमा धेरै धन्यवाद!',
          focus: ['nicht online stellen'],
        },
        {
          id: 'd1-8',
          speaker: 'lakshmi',
          de: 'Voll verständlich, bleibt komplett privat! Ich schick’s euch einfach in unseren Chat.',
          en: 'Totally understandable, keeping it completely private! I’ll just send it in our group chat.',
          ne: 'म पूरै बुझ्छु, प्राइभेट नै राख्छु! म तिमीहरूलाई हाम्रो च्याटमा मात्र पठाइदिन्छु।',
          focus: ['komplett privat'],
        },
      ],
    },
    {
      id: 'd2',
      title: {
        en: 'Using AI practically & German privacy boundaries',
        ne: 'पढाइ-काममा AI प्रयोग र डेटा सुरक्षाको सीमा',
      },
      setting: {
        en: 'Lunch break chat with coworker Tobias about AI tools and eerie algorithms — casual "du".',
        ne: 'अफिसको लन्च ब्रेकमा सहकर्मी तोबियाससँग AI र अल्गोरिदमबारे गफ — सहज "du"।',
      },
      register: 'informal',
      scene: 'opinion-table-chat',
      lines: [
        {
          id: 'd2-1',
          speaker: 'tobias',
          de: 'Gruselig! Ich hab nur über Laufschuhe geredet, schon zeigt mein Feed überall Werbung.',
          en: 'Creepy! I only talked about running shoes, and suddenly my feed shows ads everywhere.',
          ne: 'अचम्म! दौडने जुत्ताको कुरा मात्र गरेको थिएँ, फिडभरि त्यसैको विज्ञापन आयो।',
          focus: ['Feed', 'Werbung'],
        },
        {
          id: 'd2-2',
          speaker: 'lakshmi',
          de: 'Krass, wie genau der Algorithmus ist! Ich bin gestern wieder beim Doomscrolling versackt.',
          en: 'Wild how accurate the algorithm is! Yesterday I got stuck doomscrolling again.',
          ne: 'अल्गोरिदम कति चलाख हुँदो रहेछ! हिजो त म फेरि राति अबेरसम्म स्क्रोल गरेर अड्किएँ।',
          focus: ['Algorithmus', 'Doomscrolling'],
        },
        {
          id: 'd2-3',
          speaker: 'tobias',
          de: 'Geht mir genauso! Sag mal, nutzt du im Studium eigentlich oft KI zum Lernen?',
          en: 'Same here! Hey, do you actually use AI a lot for studying at uni?',
          ne: 'मलाई नि त्यस्तै हुन्छ! अनि पढाइमा तिमी AI (KI) धेरै प्रयोग गर्छौ?',
          focus: ['KI'],
        },
        {
          id: 'd2-4',
          speaker: 'lakshmi',
          de: 'Zum Brainstormen und Formulieren super — aber echte Daten gebe ich da nicht ein.',
          spoken: 'Zum Brainstormen mega — aber echte Daten hau ich da niemals rein!',
          en: 'Great for brainstorming and phrasing — yet I don’t enter real data in there.',
          ne: 'आइडिया निकाल्न र वाक्य मिलाउन गजब छ — तर निजी डेटा कहिल्यै हाल्दिनँ।',
          focus: ['echte Daten'],
        },
        {
          id: 'd2-5',
          speaker: 'tobias',
          de: 'Absolut richtig! Datenschutz und Privatsphäre nehmen wir hier in Deutschland echt ernst.',
          en: 'Totally right! We really take data protection and privacy seriously here in Germany.',
          ne: 'एकदम सही! यहाँ जर्मनीमा डेटा सुरक्षा र गोपनीयतालाई हामी साँच्चै गम्भीर रूपमा लिन्छौँ।',
          focus: ['Datenschutz', 'Privatsphäre'],
        },
        {
          id: 'd2-6',
          speaker: 'lakshmi',
          de: 'Find ich eigentlich richtig gut — am Ende muss man halt selbst mitdenken.',
          en: 'I actually think that’s really good — in the end you just have to think yourself.',
          ne: 'मलाई यो बानी साँच्चै राम्रो लाग्छ — आखिरमा आफैँले पनि दिमाग चलाउनैपर्छ।',
          focus: ['selbst mitdenken'],
        },
      ],
    },
    {
      id: 'd3',
      title: {
        en: 'AI guidelines, credible sources & recording consent',
        ne: 'सेमिनारमा AI नियम, भरपर्दो स्रोत र रेकर्डिङ अनुमति',
      },
      setting: {
        en: 'Quick video check-in with Frau Weber before a seminar presentation — polite "Sie".',
        ne: 'सेमिनार प्रेजेन्टेसनअघि फ्राउ वेबरसँग छोटो भिडियो कल — विनम्र "Sie"।',
      },
      register: 'formal',
      scene: 'video-call',
      lines: [
        {
          id: 'd3-1',
          speaker: 'weber',
          de: 'Hallo Frau Shrestha! Vorab kurz zum Datenschutz: Diese Besprechung wird nicht aufgezeichnet.',
          en: 'Hello Ms. Shrestha! Quickly on data privacy upfront: this meeting is not being recorded.',
          ne: 'नमस्ते फ्राउ श्रेष्ठ! सुरुमै डेटा सुरक्षाबारे जानकारी: यो मिटिङ रेकर्ड गरिएको छैन।',
          focus: ['zum Datenschutz'],
        },
        {
          id: 'd3-2',
          speaker: 'lakshmi',
          de: 'Vielen Dank für die Info! Brauchen wir für Gruppenfotos im Seminar eine schriftliche Einwilligung?',
          en: 'Thanks for the info! Do we need written consent for group photos in the seminar?',
          ne: 'जानकारीका लागि धन्यवाद! सेमिनारको ग्रुप फोटोका लागि लिखित अनुमति (Einwilligung) चाहिन्छ?',
          focus: ['Einwilligung'],
        },
        {
          id: 'd3-3',
          speaker: 'weber',
          de: 'Ja, unbedingt — ohne Einwilligung dürfen Bilder nicht auf der Uni-Seite erscheinen.',
          en: 'Yes, definitely — without consent, pictures may not appear on the uni webpage.',
          ne: 'हजुर, अनिवार्य — अनुमतिबिना युनिभर्सिटीको वेबसाइटमा फोटो राख्न पाइँदैन।',
          focus: ['ohne Einwilligung'],
        },
        {
          id: 'd3-4',
          speaker: 'lakshmi',
          de: 'Verstanden! Darf ich KI zur Sprachkorrektur nutzen, wenn ich das transparent angebe?',
          en: 'Understood! May I use AI for proofreading if I declare it transparently?',
          ne: 'बुझेँ! खुलेर उल्लेख गरेँ भने भाषा सुधार्न AI प्रयोग गर्न मिल्छ?',
          focus: ['transparent angebe'],
        },
        {
          id: 'd3-5',
          speaker: 'weber',
          de: 'Sehr gern, Transparenz ist wichtig. Prüfen Sie aber bitte, ob jede Quelle glaubwürdig ist.',
          en: 'Very gladly, transparency matters. Please just check whether every source is credible.',
          ne: 'हजुर, पक्का — खुला रूपमा बताउनु महत्त्वपूर्ण छ। तर हरेक स्रोत भरपर्दो (glaubwürdig) छ कि छैन जाँच्नुहोला है।',
          focus: ['glaubwürdig'],
        },
        {
          id: 'd3-6',
          speaker: 'lakshmi',
          de: 'Mache ich auf jeden Fall — ungeprüfte KI-Zitate kommen nicht in die Präsentation!',
          en: 'I definitely will — unverified AI quotes won’t go into the presentation!',
          ne: 'पक्का गर्छु — नजाँचेको AI को कुरा मेरो प्रेजेन्टेसनमा कहिल्यै राख्दिनँ!',
          focus: ['auf jeden Fall'],
        },
      ],
    },
  ],

  phrases: [
    {
      id: 'sf-39-p-1',
      de: 'Hast du das mit der Bahn-App mitbekommen? Worum ging’s da genau?',
      register: 'informal',
      en: 'Did you catch that thing about the rail app? What was that about exactly?',
      ne: 'तिमीले रेल एपको खबर थाहा पायौ? खास कुरा के रहेछ?',
      note: {
        en: '"Hast du … mitbekommen?" is the #1 natural way to bring up a trending headline.',
        ne: 'कुनै ताजा समाचारको कुरा झिक्न "Hast du … mitbekommen?" सबैभन्दा सहज सुरुवात हो।',
      },
    },
    {
      id: 'sf-39-p-2',
      de: 'Warte mal, aus welcher Quelle kommt das? Klingt stark nach Clickbait.',
      register: 'informal',
      en: 'Wait a second, what source is that from? Sounds strongly like clickbait.',
      ne: 'पख त, यो कुन स्रोतबाट आएको हो? साह्रै क्लिकबेटजस्तो सुनियो।',
      note: {
        en: 'Calm, curious skepticism — checks facts without sounding confrontational.',
        ne: 'वादविवाद नगरी शान्तसँग समाचारको सत्यता जाँच्ने स्मार्ट तरिका।',
      },
    },
    {
      id: 'sf-39-p-3',
      de: 'Mega Foto! Ist es für dich okay, wenn ich das poste — oder lieber privat?',
      spoken: 'Ist es okay, wenn ich das in meine Story packe?',
      register: 'informal',
      en: 'Super nice photo! Is it okay with you if I post it — or better keep it private?',
      ne: 'कस्तो राम्रो फोटो! यो पोस्ट गर्दा तिमीलाई ठिक छ — कि प्राइभेट नै राखूँ?',
      note: {
        en: 'Asking before posting someone’s face earns massive trust in Germany.',
        ne: 'जर्मनीमा अरूको फोटो पोस्ट गर्नुअघि सोध्नु धेरै ठूलो विश्वास र शिष्टाचार मानिन्छ।',
      },
    },
    {
      id: 'sf-39-p-4',
      de: 'Mich bitte lieber nicht online stellen, danke fürs Fragen!',
      register: 'neutral',
      en: 'Please rather don’t put me online, thanks for asking!',
      ne: 'मेरो फोटो चाहिँ अनलाइन नराखिदिनु न, सोधेकोमा धेरै धन्यवाद!',
      note: {
        en: 'Warm, totally normal boundary in Germany — zero awkwardness attached.',
        ne: 'जर्मनीमा आफ्नो फोटो अनलाइन नराख्न भन्नु एकदम सामान्य कुरा हो — कसैले नराम्रो मान्दैन।',
      },
    },
    {
      id: 'sf-39-p-5',
      de: 'Ich nutz KI gern zum Brainstormen, aber echte Daten hau ich da nicht rein.',
      register: 'informal',
      en: 'I like using AI for brainstorming, yet I don’t toss real data into it.',
      ne: 'म आइडिया निकाल्न AI चलाउँछु, तर निजी डेटा चाहिँ त्यसमा हाल्दिनँ।',
      note: {
        en: 'Notice Germans say "KI" (Künstliche Intelligenz), pronounced "Kah-Ee", not "AI".',
        ne: 'जर्मनमा AI लाई "KI" (Künstliche Intelligenz — उच्चारण: का-ई) भनिन्छ।',
      },
    },
    {
      id: 'sf-39-p-6',
      de: 'Als Werkzeug ist KI super praktisch — aber man muss schon noch selbst mitdenken!',
      register: 'neutral',
      en: 'As a tool AI is super handy — yet you still have to think for yourself!',
      ne: 'साधनको रूपमा AI निकै उपयोगी छ — तर आफैँले पनि दिमाग लगाउनैपर्छ!',
      note: {
        en: 'Grounded, realistic take that sounds natural with both coworkers and professors.',
        ne: 'सहकर्मी र प्रोफेसर दुवैसँग सहज सुनिने व्यावहारिक विचार।',
      },
    },
    {
      id: 'sf-39-p-7',
      de: 'Gruselig, wie genau der Algorithmus manchmal weiß, worüber wir reden!',
      register: 'informal',
      en: 'Creepy how accurately the algorithm sometimes knows what we’re talking about!',
      ne: 'हामीले बोलेको कुरा अल्गोरिदमले कसरी ठ्याक्कै थाहा पाउँछ, डरलाग्दो छ!',
      note: {
        en: 'Universal modern small-talk laugh whenever eerily targeted ads pop up.',
        ne: 'मोबाइलमा अचानक त्यही सामानको विज्ञापन देख्दा सबैले रमाइलो मान्ने गफ।',
      },
    },
    {
      id: 'sf-39-p-8',
      de: 'Ich bin gestern Abend wieder komplett beim Doomscrolling versackt.',
      register: 'informal',
      en: 'Yesterday evening I got completely sucked into doomscrolling again.',
      ne: 'हिजो बेलुका म फेरि मोबाइल स्क्रोल गर्दागर्दै नराम्ररी अड्किएँ।',
      note: {
        en: '"versacken" = to sink/get stuck somewhere longer than planned — super idiomatic.',
        ne: '"versacken" भनेको सोचेभन्दा धेरै समय कतै अड्किनु — बोलचालमा निकै चल्छ।',
      },
    },
    {
      id: 'sf-39-p-9',
      de: 'Ich hab mein Profil lieber auf privat gestellt.',
      register: 'neutral',
      en: 'I’ve set my profile to private, just to be safe.',
      ne: 'मैले मेरो प्रोफाइल प्राइभेट नै राखेकी छु।',
      note: {
        en: 'Very common in Germany — many young professionals keep Instagram/TikTok private.',
        ne: 'जर्मनीमा धेरै युवाहरूले आफ्नो सामाजिक सञ्जाल प्रोफाइल प्राइभेट राख्छन्।',
      },
    },
    {
      id: 'sf-39-p-10',
      de: 'Lass uns die Meldung lieber erst mal bei einer seriösen Quelle gegenchecken.',
      register: 'informal',
      en: 'Let’s better cross-check the report with a reputable source first.',
      ne: 'यो खबर पहिले कुनै भरपर्दो स्रोतमा जाँचेर मात्र पक्का गरौँ न।',
      note: {
        en: '"gegenchecken" (double-check/verify) is everyday German newsroom and office slang.',
        ne: '"gegenchecken" भनेको दोहोर्‍याएर जाँच्नु — दैनिक र अफिस दुवैतिर चल्छ।',
      },
    },
    {
      id: 'sf-39-p-11',
      de: 'Aus Datenschutzgründen möchte ich meine Nummer lieber nicht in die offene Gruppe schreiben.',
      register: 'formal',
      en: 'For privacy reasons I’d rather not write my phone number in the open group.',
      ne: 'डेटा सुरक्षाको कारणले मेरो फोन नम्बर खुला ग्रुपमा नलेखौँ कि भन्ने लाग्यो।',
      note: {
        en: 'Citing "Datenschutz" in Germany is instantly respected — no extra justification needed.',
        ne: 'जर्मनीमा "Datenschutz" को कारण देखाउँदा जो-कोहीले तुरुन्तै सम्मान गर्छन्।',
      },
    },
    {
      id: 'sf-39-p-12',
      de: 'Ich hab alle unnötigen Benachrichtigungen stummgeschaltet — voll entspannt!',
      register: 'informal',
      en: 'I muted all unnecessary notifications — so much more relaxed!',
      ne: 'मैले नचाहिने सबै नोटिफिकेसन म्युट गरिदिएँ — कति आनन्द भएको छ!',
      note: {
        en: '"stummschalten" works for both phone notifications and your mic on video calls.',
        ne: 'फोनको नोटिफिकेसन वा भिडियो कलको माइक बन्द गर्न "stummschalten" शब्द प्रयोग हुन्छ।',
      },
    },
  ],

  theory: [
    {
      kind: 'nepali',
      title: {
        en: 'Kathmandu group-photo sharing vs. German "Recht am eigenen Bild"',
        ne: 'काठमाडौंमा फटाफट फोटो पोस्ट vs. जर्मनीको फोटो अनुमति नियम',
      },
      body: {
        en: 'In Kathmandu, snapping a fun group photo with friends and posting it to Instagram or Facebook right away is totally normal and affectionate. In Germany, privacy ("Datenschutz") and the legal "Recht am eigenen Bild" (right to your own image) are deeply rooted in everyday etiquette.\n\nBefore uploading a photo with someone’s face — especially coworkers, classmates, or kids — always take 3 seconds to ask: "Ist es okay, wenn ich das poste?" People will genuinely appreciate your thoughtfulness.',
        ne: 'काठमाडौंमा साथीहरूसँग रमाइलो ग्रुप फोटो खिचेर तुरुन्तै इन्स्टाग्राम वा फेसबुकमा राख्नु माया र सामान्य कुरा हो। तर जर्मनीमा गोपनीयता (Datenschutz) र "Recht am eigenen Bild" (आफ्नो तस्बिरमाथिको अधिकार) दैनिक शिष्टाचारको ठूलो हिस्सा हो।\n\nविशेषगरी सहकर्मी, साथी वा बालबालिकाको अनुहार देखिने फोटो हाल्नुअघि सधैँ ३ सेकेन्ड लगाएर सोध्नुहोस्: "Ist es okay, wenn ich das poste?" यसले तुरुन्तै विश्वास बढाउँछ।',
      },
      examples: [
        {
          de: 'Ist es okay, wenn ich das Foto in meine Story packe?',
          en: 'Is it okay if I put the photo in my story?',
          ne: 'यो फोटो मेरो स्टोरीमा राख्दा तिमीलाई ठिक छ?',
        },
        {
          de: 'Mich bitte lieber nicht online stellen, danke fürs Fragen!',
          en: 'Please rather don’t put me online, thanks for asking!',
          ne: 'मेरो फोटो चाहिँ अनलाइन नराखिदिनु न, सोधेकोमा धन्यवाद!',
        },
      ],
    },
    {
      kind: 'know',
      title: {
        en: 'Why Germans say "KI" — and how to talk about it naturally',
        ne: 'जर्मनमा AI लाई किन "KI" भनिन्छ र कसरी कुरा गर्ने?',
      },
      body: {
        en: 'In Germany, AI is "die KI" (Künstliche Intelligenz). At universities and workplaces, using KI for brainstorming, structuring, or checking German phrasing is widely discussed — with two golden rules:\n\n1) Never paste sensitive personal, client, or company data into public chatbots ("Datenschutz!").\n2) Always fact-check sources and be transparent about how you used it.',
        ne: 'जर्मनीमा AI लाई "die KI" (Künstliche Intelligenz) भनिन्छ। युनिभर्सिटी र अफिसमा आइडिया निकाल्न वा जर्मन भाषा सुधार्न KI प्रयोग गर्दा दुइटा मुख्य नियम याद राख्नुहोस्:\n\n१) ग्राहक, अफिस वा व्यक्तिगत निजी डेटा पब्लिक च्याटबटमा कहिल्यै नहाल्नुहोस्।\n२) सधैँ स्रोत आफैँ जाँच्नुहोस् र कहाँ प्रयोग गरियो भन्ने कुरा खुला राख्नुहोस्।',
      },
      examples: [
        {
          de: 'Ich nutz KI zum Brainstormen, aber echte Daten hau ich da nicht rein.',
          en: 'I use AI for brainstorming, yet I never put real data in there.',
          ne: 'आइडिया निकाल्न KI चलाउँछु, तर वास्तविक निजी डेटा त्यसमा हाल्दिनँ।',
        },
      ],
    },
    {
      kind: 'watch',
      title: {
        en: 'Spotting Clickbait & checking "seriöse Quellen" in Germany',
        ne: 'क्लिकबेट चिन्ने र भरपर्दो जर्मन समाचार स्रोत',
      },
      body: {
        en: 'When someone mentions a dramatic headline, you don’t have to argue — just ask calmly: "Aus welcher Quelle kommt das?" In Germany, public broadcasters like Tagesschau (ARD), ZDFheute, and Deutschlandfunk are widely treated as solid everyday baseline news sources, while sensational social posts are casually called "Clickbait".',
        ne: 'कसैले सनसनीपूर्ण समाचार सुनाउँदा बहस नगरी शान्तसँग सोध्नुहोस्: "Aus welcher Quelle kommt das?" जर्मनीमा Tagesschau (ARD), ZDFheute र Deutschlandfunk जस्ता सार्वजनिक प्रसारणलाई दैनिक भरपर्दो स्रोत मानिन्छ, अनि अनावश्यक तर्साउने पोस्टलाई सजिलै "Clickbait" भनिन्छ।',
      },
      examples: [
        {
          de: 'Klingt stark nach Clickbait — lass uns das kurz bei der Tagesschau prüfen.',
          en: 'Sounds strongly like clickbait — let’s quickly check that on Tagesschau.',
          ne: 'साह्रै क्लिकबेटजस्तो लाग्यो — एकचोटि Tagesschau मा जाँचौँ न।',
        },
      ],
    },
  ],

  realTalk: [
    {
      textbook: 'Stimmen Sie der Veröffentlichung Ihres Bildnisses zu?',
      spoken: 'Ist es okay, wenn ich das in meine Story packe?',
      note: {
        en: 'In Germany, "Recht am eigenen Bild" (photo privacy) is taken seriously — asking takes 3 seconds and earns huge trust.',
        ne: 'जर्मनीमा फोटो अनुमतिलाई गम्भीर रूपमा लिइन्छ — सोध्न ३ सेकेन्ड लाग्छ र ठूलो विश्वास जित्छ।',
      },
    },
    {
      textbook: 'Ich verbringe abends zu viel Zeit in sozialen Netzwerken.',
      spoken: 'Ich bin gestern Abend wieder komplett beim Doomscrolling versackt.',
      note: {
        en: 'Natural, self-aware everyday tech humor.',
        ne: 'आधुनिक बोलचालमा आफैँमाथि हल्का रमाइलो गर्ने सहज शैली।',
      },
    },
    {
      textbook: 'Künstliche Intelligenz ist ein nützliches Hilfsmittel, erfordert jedoch eigenständiges Denken.',
      spoken: 'Als Werkzeug ist KI super praktisch — aber man muss schon noch selbst mitdenken!',
      note: {
        en: 'Grounded, natural tone instead of an essay sentence.',
        ne: 'किताबी निबन्धजस्तो नसुनी स्वाभाविक कुराकानीजस्तो सुनिने वाक्य।',
      },
    },
    {
      textbook: 'Die Glaubwürdigkeit dieser Nachricht erscheint mir zweifelhaft.',
      spoken: 'Warte mal, aus welcher Quelle kommt das? Klingt stark nach Clickbait.',
      note: {
        en: 'Relaxed, sharp everyday German for questioning sketchy posts.',
        ne: 'शंकास्पद पोस्ट देख्दा तनाव नलिई सजिलै प्रश्न गर्ने तरिका।',
      },
    },
  ],

  vocabulary: [
    {
      id: 'sf-39-v-1',
      de: 'Schlagzeile',
      article: 'die',
      plural: 'die Schlagzeilen',
      pos: 'noun',
      en: 'headline',
      ne: 'समाचारको मुख्य शीर्षक (हेडलाइन)',
      example: {
        de: 'Hinter der dramatischen Schlagzeile steckte zum Glück kaum etwas.',
        en: 'Behind the dramatic headline there was luckily barely anything.',
        ne: 'त्यो डरलाग्दो हेडलाइनभित्र भाग्यले खासै ठूलो कुरा रहेनछ।',
      },
    },
    {
      id: 'sf-39-v-2',
      de: 'Quelle',
      article: 'die',
      plural: 'die Quellen',
      pos: 'noun',
      en: 'source',
      ne: 'स्रोत',
      example: {
        de: 'Ich schaue bei wichtigen Nachrichten immer zuerst auf die Quelle.',
        en: 'With important news I always check the source first.',
        ne: 'महत्त्वपूर्ण समाचार देख्दा म सधैँ पहिले स्रोत हेर्छु।',
      },
    },
    {
      id: 'sf-39-v-3',
      de: 'Datenschutz',
      article: 'der',
      plural: '—',
      pos: 'noun',
      en: 'data protection / data privacy',
      ne: 'डेटा सुरक्षा',
      example: {
        de: 'Datenschutz spielt bei deutschen Firmen und Unis eine riesige Rolle.',
        en: 'Data protection plays a huge role at German companies and universities.',
        ne: 'जर्मन कम्पनी र युनिभर्सिटीमा डेटा सुरक्षाले ठूलो भूमिका खेल्छ।',
      },
    },
    {
      id: 'sf-39-v-4',
      de: 'Privatsphäre',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'privacy',
      ne: 'गोपनीयता / निजी जीवन',
      example: {
        de: 'Viele meiner Freunde schützen ihre Privatsphäre online sehr bewusst.',
        en: 'Many of my friends protect their privacy online very consciously.',
        ne: 'मेरा धेरै साथीहरू अनलाइनमा आफ्नो गोपनीयता निकै सचेत भएर जोगाउँछन्।',
      },
    },
    {
      id: 'sf-39-v-5',
      de: 'KI',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'AI (Künstliche Intelligenz)',
      ne: 'कृत्रिम बुद्धिमत्ता (AI / KI)',
      example: {
        de: 'Nutzt ihr im Büro schon KI zum Zusammenfassen von langen Texten?',
        en: 'Do you already use AI at the office for summarizing long texts?',
        ne: 'तपाईंहरू अफिसमा लामा लेख छोट्याउन KI प्रयोग गर्नुहुन्छ?',
      },
    },
    {
      id: 'sf-39-v-6',
      de: 'Algorithmus',
      article: 'der',
      plural: 'die Algorithmen',
      pos: 'noun',
      en: 'algorithm',
      ne: 'अल्गोरिदम',
      example: {
        de: 'Der Algorithmus schlägt mir ständig neue Kochvideos vor.',
        en: 'The algorithm keeps suggesting new cooking videos to me.',
        ne: 'अल्गोरिदमले मलाई जतिबेला नि नयाँ पकाउने भिडियोहरू देखाइरहन्छ।',
      },
    },
    {
      id: 'sf-39-v-7',
      de: 'Werbung',
      article: 'die',
      plural: '—',
      pos: 'noun',
      en: 'advertising / ads',
      ne: 'विज्ञापन',
      example: {
        de: 'Kaum suche ich einen Rucksack, sehe ich überall Werbung dafür.',
        en: 'No sooner do I search for a backpack than I see ads for it everywhere.',
        ne: 'एउटा ब्याग खोज्न पाएको छैन, जताततै त्यसैको विज्ञापन देखिन थाल्छ।',
      },
    },
    {
      id: 'sf-39-v-8',
      de: 'Einwilligung',
      article: 'die',
      plural: 'die Einwilligungen',
      pos: 'noun',
      en: 'consent / permission',
      ne: 'अनुमति / मन्जुरी',
      example: {
        de: 'Ohne Einwilligung darf man keine Fotos von anderen veröffentlichen.',
        en: 'Without consent you are not allowed to publish photos of others.',
        ne: 'अनुमतिबिना अरूको फोटो सार्वजनिक गर्न पाइँदैन।',
      },
    },
    {
      id: 'sf-39-v-9',
      de: 'Profil',
      article: 'das',
      plural: 'die Profile',
      pos: 'noun',
      en: 'online profile / account',
      ne: 'प्रोफाइल / अनलाइन खाता',
      example: {
        de: 'Mein Profil ist privat, damit nur Freunde meine Fotos sehen.',
        en: 'My profile is private so that only friends see my photos.',
        ne: 'साथीहरूले मात्र मेरा फोटो देखून् भनेर मेरो प्रोफाइल प्राइभेट छ।',
      },
    },
    {
      id: 'sf-39-v-10',
      de: 'glaubwürdig',
      pos: 'adj',
      en: 'credible / trustworthy',
      ne: 'भरपर्दो / विश्वासिलो',
      example: {
        de: 'Diese Studie wirkt auf mich deutlich glaubwürdiger als der Blogpost.',
        en: 'This study seems much more credible to me than the blog post.',
        ne: 'त्यो ब्लगभन्दा यो अध्ययन मलाई धेरै भरपर्दो लाग्यो।',
      },
    },
    {
      id: 'sf-39-v-11',
      de: 'teilen',
      pos: 'verb',
      en: 'to share (a post, link, or photo)',
      ne: 'सेयर गर्नु / बाँड्नु',
      example: {
        de: 'Bevor ich einen Artikel teile, lese ich ihn erst komplett durch.',
        en: 'Before I share an article, I read it all the way through first.',
        ne: 'कुनै लेख सेयर गर्नुअघि म पहिले पूरै पढ्छु।',
      },
    },
    {
      id: 'sf-39-v-12',
      de: 'hinterfragen',
      pos: 'verb',
      en: 'to question critically / scrutinize',
      ne: 'सत्यता जाँच्नु / प्रश्न उठाउनु',
      example: {
        de: 'Man sollte schnelle Behauptungen im Netz immer kurz hinterfragen.',
        en: 'You should always briefly question quick claims online.',
        ne: 'इन्टरनेटमा देखिने हतारका दाबीहरू सधैँ एकचोटि जाँच्नुपर्छ।',
      },
    },
  ],

  practice: [
    {
      type: 'respond',
      prompt: {
        en: 'You took a great selfie with Lena. Ask naturally if it’s okay to post it in your story.',
        ne: 'लेनासँग राम्रो सेल्फी खिच्नुभयो। स्टोरीमा राख्दा ठिक हुन्छ कि भनेर सहजै सोध्नुहोस्।',
      },
      cue: { de: 'Zeig mal das Foto! Oh, das ist ja echt süß geworden.', speaker: 'lena' },
      model: { de: 'Ist es für dich okay, wenn ich das in meine Story packe?', speaker: 'lakshmi' },
      explain: {
        en: 'Checking first takes three seconds and shows real respect for German photo privacy.',
        ne: 'तीन सेकेन्ड लगाएर सोधिदिँदा जर्मन फोटो गोपनीयताप्रति ठूलो सम्मान झल्किन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Jonas asks if he can post a party photo with you in it. Politely ask him to keep you offline.',
        ne: 'जोनासले पार्टीको फोटो पोस्ट गरूँ भनेर सोध्छन्। अनलाइन नराखिदिन नम्रसँग अनुरोध गर्नुहोस्।',
      },
      cue: { de: 'Hey Lakshmi, darf ich das Bild von gestern auf Instagram posten?', speaker: 'jonas' },
      model: { de: 'Mich bitte lieber nicht online stellen, danke fürs Fragen!', speaker: 'lakshmi' },
      explain: {
        en: 'Adding "danke fürs Fragen!" keeps the tone super friendly while holding your boundary.',
        ne: '"danke fürs Fragen!" थप्दा आफ्नो सीमा पनि रहन्छ र साथीलाई पनि नराम्रो लाग्दैन।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Hannah reads out a wild rumor from social media. Question the source calmly.',
        ne: 'हान्नाले सामाजिक सञ्जालको अनौठो हल्ला सुनाउँछिन्। शान्तसँग स्रोत सोध्नुहोस्।',
      },
      cue: { de: 'Krass, hier steht, dass das Semesterticket nächste Woche abgeschafft wird!', speaker: 'hannah' },
      model: { de: 'Warte mal, aus welcher Quelle kommt das? Klingt stark nach Clickbait.', speaker: 'lakshmi' },
      explain: {
        en: 'Asking for the source calms panic immediately without sounding rude.',
        ne: 'सीधै स्रोत सोध्दा अनावश्यक हल्लाबाट जोगिन र शान्त कुराकानी गर्न सजिलो हुन्छ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Tobias asks how you use AI in your daily work. Share a practical, privacy-smart answer.',
        ne: 'तोबियासले दैनिक काममा AI कसरी प्रयोग गर्नुहुन्छ भनेर सोध्छन्। व्यावहारिक र डेटा-सुरक्षित जवाफ दिनुहोस्।',
      },
      cue: { de: 'Sag mal, nutzt du KI eigentlich oft für Texte und Ideen?', speaker: 'tobias' },
      model: { de: 'Ich nutz KI gern zum Brainstormen, aber echte Daten hau ich da nicht rein.', speaker: 'lakshmi' },
      explain: {
        en: 'Shows you embrace modern tools while respecting German Datenschutz.',
        ne: 'आधुनिक प्रविधि चलाउने तर डेटा सुरक्षामा पनि सचेत रहने सन्तुलित जवाफ।',
      },
    },
    {
      type: 'respond',
      prompt: {
        en: 'Frau Weber asks whether you verified the quotes in your presentation. Reassure her clearly.',
        ne: 'फ्राउ वेबरले प्रेजेन्टेसनका स्रोत जाँच्नुभयो कि भनेर सोध्छिन्। स्पष्टसँग ढुक्क पार्नुहोस्।',
      },
      cue: { de: 'Haben Sie bei Ihren Quellen auch geprüft, ob alle Angaben glaubwürdig sind?', speaker: 'weber' },
      model: { de: 'Ja, auf jeden Fall — ich habe jede Quelle noch einmal selbst überprüft.', speaker: 'lakshmi' },
      explain: {
        en: 'Clear, accountable, and shows strong academic and workplace reliability.',
        ne: 'स्पष्ट र जिम्मेवार जवाफ — यसले पढाइ र काम दुवै ठाउँमा भरोसा बढाउँछ।',
      },
    },
  ],

  mission: {
    en: 'Next time you see a dramatic headline or snap a photo with a friend, say the German line aloud: "Aus welcher Quelle kommt das?" or "Ist es okay, wenn ich das poste?"',
    ne: 'अब कुनै सनसनीपूर्ण समाचार देख्दा वा साथीसँग फोटो खिच्दा मनमनै वा मुखले भन्नुहोस्: "Aus welcher Quelle kommt das?" वा "Ist es okay, wenn ich das poste?"',
  },
};
