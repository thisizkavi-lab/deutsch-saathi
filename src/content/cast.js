// The recurring cast for Contemporary German Social Fluency.
// Every character reflects real contemporary Germany with Lakshmi Shrestha as our protagonist.
// `voice` = Google Cloud / Gemini TTS voice preset.

export const cast = {
  lakshmi: {
    name: 'Lakshmi',
    voice: 'Leda',
    role: {
      ne: 'काठमाडौंकी २० वर्षीया लक्ष्मी, अहिले कोलोनको WG मा बसेर पढाइ र काम गर्दै जर्मन सिक्दै छिन्।',
      en: '20-year-old Lakshmi from Kathmandu, living in a WG in Köln while studying, working, and speaking real German.',
    },
  },
  jonas: {
    name: 'Jonas',
    voice: 'Leda',
    role: {
      ne: 'कोलोनका मिलनसार छिमेकी र साथी जोनास — सहज बोलचालको "du" जर्मन बोल्छन्।',
      en: 'Friendly neighbor and buddy in Köln (24); warm, relaxed everyday German ("du").',
    },
  },
  lena: {
    name: 'Lena',
    voice: 'Leda',
    role: {
      ne: 'ह्याम्बर्गबाट आएकी WG साथी लेना — छिटो र वास्तविक बोलचालको जर्मन बोल्छिन्।',
      en: 'WG-mate and uni friend originally from Hamburg (23); fast casual spoken German ("du").',
    },
  },
  hannah: {
    name: 'Hannah',
    voice: 'Leda',
    role: {
      ne: 'लक्ष्मीकी मिल्ने साथी हान्ना — मनका कुरा, अनुभव र दैनिक गफगाफका लागि।',
      en: 'Close friend and classmate (21); warm sounding board for stories, emotions, and boundaries ("du").',
    },
  },
  weber: {
    name: 'Frau Weber',
    voice: 'Leda',
    role: {
      ne: 'क्लासकी टिचर / सिनियर मेन्टर फ्राउ वेबर — सधैं औपचारिक "Sie" बोल्छिन्।',
      en: 'Course teacher, seminar professor, or senior mentor; clear, warm formal "Sie".',
    },
  },
  schmidt: {
    name: 'Herr Schmidt',
    voice: 'Leda',
    role: {
      ne: 'पसल, बेकरी, बैंक, घरबेटी वा सरकारी कार्यालयका कर्मचारी हेर श्मिट — औपचारिक "Sie" बोल्छन्।',
      en: 'Baker, shopkeeper, landlord, bank clerk, or Bürgeramt officer; brisk real-world "Sie".',
    },
  },
  klein: {
    name: 'Dr. Klein',
    voice: 'Leda',
    role: {
      ne: 'डाक्टर र फार्मासिस्ट डा. क्लाइन — शान्त र स्पष्ट "Sie" बोल्छन्।',
      en: 'Family doctor (Hausarzt) or pharmacist; calm, clear medical "Sie".',
    },
  },
  tobias: {
    name: 'Tobias',
    voice: 'Leda',
    role: {
      ne: 'म्युनिखका सिनियर सहकर्मी तोबियास — अफिसको सीधा फिडब्याक र काम गर्ने ठाउँको बोलचाल सिकाउँछन्।',
      en: 'Team lead and coworker originally from Munich (29); workplace Sie -> du, direct feedback, and southern color.',
    },
  },
  narrator: {
    name: 'Stimme',
    voice: 'Leda',
    role: { ne: 'शब्द र उच्चारणका लागि आवाज।', en: 'Voice for words and pronunciation.' },
  },
  examiner: {
    name: 'Prüfer',
    voice: 'Leda',
    role: { ne: 'परीक्षक (Goethe परीक्षा अभ्यास)।', en: 'Examiner (Goethe exam practice).' },
  },
};

export const DEFAULT_VOICE = cast.narrator.voice;

export function voiceFor(speaker) {
  return cast[speaker]?.voice ?? DEFAULT_VOICE;
}
