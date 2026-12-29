// Personalized Level Zero reading content for learning German (English / Nepali).

const en = {
  letters: {
    title: 'Das Alphabet',
    supportTitle: 'The Alphabet',
    sections: [
      {
        id: 'letters-start',
        title: '26 letters you know, plus Ä, Ö, Ü and ß.',
        paragraphs: [
          'German uses the same 26 letters as English, but **the letter names are different**: A is "ah", E is "eh", I is "ee", J is "yot", V is "fow", W is "veh", and Z is "tset".',
          'Four extra letters complete the German alphabet: **Ä, Ö, Ü** (the two dots are called Umlaut) and **ß** (Eszett, a sharp double s as in Straße).',
          'Learning the German names pays off right away — whenever you spell your name (**L – A – K – S – H – M – I**) on the phone, at an office, or in the Goethe A1 exam ("Buchstabieren Sie bitte Ihren Namen."). Tap any letter to hear its name and see how it behaves.',
        ],
      },
      {
        id: 'letters-board',
        title: 'All 30 German letters',
        paragraphs: [],
        widget: 'alphabet',
      },
    ],
  },
}

const ne = {
  letters: {
    title: 'Das Alphabet',
    supportTitle: 'वर्णमाला',
    sections: [
      {
        id: 'letters-start',
        title: 'चिनेका २६ अक्षर, अनि Ä, Ö, Ü र ß।',
        paragraphs: [
          'जर्मनमा अङ्ग्रेजीकै २६ अक्षर हुन्छन्, तर **तिनका नाम फरक छन्**: A "आ", E "ए", I "ई", J "योट", V "फाउ", W "वे", र Z "त्सेट"।',
          'साथमा चारवटा विशेष अक्षर थपिन्छन्: **Ä, Ö, Ü** (माथिका दुई थोपालाई Umlaut भनिन्छ) र **ß** (Eszett, कडा दोहोरो s, जस्तै Straße)।',
          'जर्मनीमा फोन, अफिस, डाक्टरकहाँ र Goethe A1 परीक्षामा समेत **आफ्नो नाम हिज्जे (L – A – K – S – H – M – I)** गर्नुपर्ने हुनाले अक्षरका नाम सुरुमै जान्नु उपयोगी हुन्छ। हरेक अक्षर थिचेर नाम र उच्चारणको नियम सुन्नुहोस्।',
        ],
      },
      {
        id: 'letters-board',
        title: 'सबै ३० जर्मन अक्षर',
        paragraphs: [],
        widget: 'alphabet',
      },
    ],
  },
}

export function germanFoundationModel(id, language) {
  const source = language === 'ne' ? ne : en
  return source[id] ?? null
}
