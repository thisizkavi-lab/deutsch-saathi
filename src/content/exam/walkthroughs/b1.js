// Goethe-Zertifikat B1 — Complete Authentic Exam Walkthrough (15 Teile: 4 Hören · 5 Lesen · 3 Schreiben · 3 Sprechen).
// 100% original exam-calibrated German items targeting official B1 Wortliste (~2,400 words),
// exact Goethe-Institut 1×/2× play rules, verbatim ordered 3-color semantic marks, and Kathmandu-natural Nepali decoding.

export const WALKTHROUGH_B1 = {
  hoeren: [
    // =========================================================================
    // HÖREN TEIL 1 · Fünf kurze Texte (2× · 1 R/F + 1 MC3)
    // =========================================================================
    {
      teil: 1,
      title: 'Fünf kurze Texte',
      plays: 2,
      preReadSec: 15,
      transferMin: 5,
      directionsDe:
        'Sie hören einen kurzen Text zweimal. Zu diesem Text lösen Sie zwei Aufgaben: Wählen Sie bei Aufgabe 1 „Richtig“ oder „Falsch“ und bei Aufgabe 2 die richtige Lösung (a, b oder c).',
      scenario: {
        de: 'Text 1: Nachricht auf dem Anrufbeantworter einer Fahrradwerkstatt',
        en: 'Clip 1: Voicemail message from a bike repair shop',
        ne: 'क्लिप १: साइकल मर्मत पसलबाट आएको फोन सन्देश',
      },
      turns: [
        {
          speaker: 'Frau Weber',
          gender: 'female',
          de: 'Guten Tag, Herr Lindner, hier ist Frau Weber von der Fahrradwerkstatt Radsport Keller. Sie wollten Ihr E-Bike ja eigentlich schon heute Nachmittag abholen.',
          marks: [
            ['wollten', 'clue'],
            ['eigentlich', 'clue'],
            ['heute Nachmittag abholen', 'trap'],
          ],
        },
        {
          speaker: 'Frau Weber',
          gender: 'female',
          de: 'Die neue Kette und die Bremsen sind auch schon fertig. Leider fehlt uns noch das bestellte Rücklicht, deshalb können wir das Rad erst morgen ab elf Uhr herausgeben.',
          marks: [
            ['sind auch schon fertig', 'trap'],
            ['Leider fehlt', 'clue'],
            ['erst morgen ab elf Uhr', 'answer'],
          ],
        },
        {
          speaker: 'Frau Weber',
          gender: 'female',
          de: 'Ach ja, und noch etwas zur Rechnung: Am Telefon hatte ich Ihnen rund neunzig Euro genannt, aber weil wir den alten Reifen nicht wechseln mussten, zahlen Sie nur fünfundsechzig Euro. Bitte bringen Sie den Abholschein mit. Auf Wiederhören!',
          marks: [
            ['neunzig Euro', 'trap'],
            ['aber weil', 'clue'],
            ['den alten Reifen nicht wechseln mussten', 'answer'],
            ['nur fünfundsechzig Euro', 'clue'],
            ['Abholschein mit', 'trap'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Herr Lindner kann sein Fahrrad heute Nachmittag abholen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Wunsch-vs.-Fakt-Falle',
            en: 'Plan vs. Reality Trap',
            ne: 'योजना र वास्तविकताको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: "heute Nachmittag abholen" is said verbatim, but only as his original plan ("wollten … eigentlich") — and the chain/brakes being ready is only partial.',
              ne: 'जाल: "heute Nachmittag abholen" ठ्याक्कै भनिन्छ, तर त्यो पहिलेको योजना मात्र हो ("wollten … eigentlich")।',
            },
            Falsch: {
              en: 'Correct: the rear light is still missing, so pickup is postponed until tomorrow from 11:00 ("erst morgen ab elf Uhr").',
              ne: 'सही: पछाडिको बत्ती आउन बाँकी भएकाले भोलि बिहान ११ बजेपछि मात्र साइकल लिन मिल्छ ("erst morgen ab elf Uhr")।',
            },
          },
          evidence: 'deshalb können wir das Rad erst morgen ab elf Uhr herausgeben',
          decodeNote: {
            en: 'Whenever you hear "eigentlich" or "wollten", wait for the "leider / aber" twist that cancels the first time.',
            ne: '"eigentlich" वा "wollten" सुन्नेबित्तिकै सावधान हुनुहोस् — लगत्तै "leider" वा "aber" आएर योजना बदलिन सक्छ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Warum bezahlt Herr Lindner weniger als gedacht?',
          options: [
            { key: 'a', label: 'a', text: 'Weil die Werkstatt das Rücklicht vergessen hat.' },
            { key: 'b', label: 'b', text: 'Weil der Reifen doch nicht erneuert werden muss.' },
            { key: 'c', label: 'c', text: 'Weil er seinen Abholschein mitbringt.' },
          ],
          answer: 'b',
          trapTag: {
            de: '1:1-Wort- & Synonym-Falle',
            en: 'Word-Bait vs. Synonym Trap',
            ne: 'उस्तै शब्दको जाल र समानार्थी उत्तर',
          },
          whyOptions: {
            a: {
              en: 'Trap: the missing rear light causes the delay, not the price reduction — and it was ordered, not forgotten.',
              ne: 'जाल: बत्ती ढिलो आएको कारण समय सरेको हो, पैसा घटेको होइन; अनि त्यो अर्डर गरिएको थियो, बिर्सिएको होइन।',
            },
            b: {
              en: 'Correct: "den alten Reifen nicht wechseln mussten" is paraphrased here as "der Reifen doch nicht erneuert werden muss".',
              ne: 'सही: "den alten Reifen nicht wechseln mussten" (टायर फेर्नु परेन) लाई यहाँ "erneuert werden muss" भनेर उस्तै अर्थमा दिइएको छ।',
            },
            c: {
              en: 'Trap: "Abholschein mit" is a 1:1 word echo from the last sentence, completely unrelated to the lower bill.',
              ne: 'जाल: "Abholschein" अन्तिम वाक्यको हुबहु शब्द मात्र हो, बिल कम हुनुसँग यसको कुनै सम्बन्ध छैन।',
            },
          },
          evidence: 'weil wir den alten Reifen nicht wechseln mussten, zahlen Sie nur fünfundsechzig Euro',
          decodeNote: {
            en: 'Goethe B1 MC answers almost always swap the audio verb for a synonym: "wechseln" becomes "erneuern".',
            ne: 'Goethe B1 का विकल्पमा अडियोको क्रिया बदलिएर समानार्थी आउँछ: "wechseln" यहाँ "erneuern" बनेर आएको छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Flag "eigentlich"', ne: '१. "eigentlich" चिन्नुहोस्' },
          en: 'Read both Q1 and Q2 before Play 1. Treat "wollten / eigentlich" as a warning that the real fact comes next.',
          ne: 'पहिलो प्लेअघि दुवै प्रश्न पढ्नुहोस्। "wollten / eigentlich" सुनेपछि वास्तविक कुरा पछि आउँछ भनेर कुर्नुहोस्।',
        },
        {
          label: { en: '2. Split Plays 1 & 2', ne: '२. दुवै प्ले बाँडेर प्रयोग गर्नुहोस्' },
          en: 'Lock the main facts on Play 1; use Play 2 strictly to double-check the reason after "weil" or "deshalb".',
          ne: 'पहिलो प्लेमा मुख्य तथ्य पक्का गर्नुहोस्; दोस्रो प्लेमा "weil" वा "deshalb" पछाडिको कारण जाँच्नुहोस्।',
        },
        {
          label: { en: '3. Hunt synonyms', ne: '३. समानार्थी खोज्नुहोस्' },
          en: 'Never pick an option just because a noun ("Rücklicht", "Abholschein") sounded identical. Match meaning, not echoing words.',
          ne: 'कुनै शब्द ("Rücklicht", "Abholschein") हुबहु सुनियो भन्दैमा नछान्नुहोस् — सधैँ अर्थ मिलाउनुहोस्।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 2 · Information / Führung (1× ONCE ONLY · MC3)
    // =========================================================================
    {
      teil: 2,
      title: 'Information / Führung',
      plays: 1,
      preReadSec: 25,
      transferMin: 5,
      directionsDe:
        'Sie hören eine Ansage zu einer Führung im Museum. Sie hören den Text nur EINMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      scenario: {
        de: 'Begrüßung zu einer Führung im Schlossmuseum Neustadt',
        en: 'Welcome briefing for a guided tour at Neustadt Castle Museum',
        ne: 'न्यूस्टाड्ट दरबार संग्रहालयको भ्रमण सुरु हुनुअघिको जानकारी',
      },
      turns: [
        {
          speaker: 'Museumsführer',
          gender: 'male',
          de: 'Herzlich willkommen im Schlossmuseum Neustadt! Mein Name ist Thomas Brandt und ich führe Sie heute etwa eine Stunde lang durch die historischen Räume. Bevor wir starten, bitte ich Sie, Ihre Rucksäcke und großen Taschen hier an der Garderobe abzugeben – kleine Handtaschen dürfen Sie selbstverständlich mitnehmen.',
          marks: [
            ['etwa eine Stunde', 'clue'],
            ['Rucksäcke und großen Taschen', 'clue'],
          ],
        },
        {
          speaker: 'Museumsführer',
          gender: 'male',
          de: 'Viele Gäste fragen mich immer nach Fotos. Im Erdgeschoss ist das Fotografieren ohne Blitz erlaubt, aber oben in der alten Bibliothek dürfen Sie überhaupt keine Bilder machen, weil die Gemälde sehr lichtempfindlich sind.',
          marks: [
            ['Im Erdgeschoss', 'answer'],
            ['ohne Blitz erlaubt', 'answer'],
            ['aber oben in der alten Bibliothek', 'clue'],
            ['überhaupt keine Bilder', 'trap'],
          ],
        },
        {
          speaker: 'Museumsführer',
          gender: 'male',
          de: 'Normalerweise endet unsere Führung im großen Festsaal. Da dort heute ein Konzert vorbereitet wird, gehen wir stattdessen zum Abschluss auf die Dachterrasse und trinken dort noch einen warmen Apfelsaft aus dem Schlossgarten.',
          marks: [
            ['Normalerweise endet', 'trap'],
            ['im großen Festsaal', 'trap'],
            ['ein Konzert vorbereitet wird', 'clue'],
            ['stattdessen zum Abschluss auf die Dachterrasse', 'answer'],
            ['warmen Apfelsaft', 'trap'],
          ],
        },
        {
          speaker: 'Museumsführer',
          gender: 'male',
          de: 'Der Eintritt in den Schlosspark ist in Ihrer Karte übrigens schon enthalten. Im Parkcafé bekommen Sie mit diesem Ticket allerdings keinen Rabatt mehr – diese Aktion gab es nur im Sommer. So, dann folgen Sie mir bitte in den ersten Saal!',
          marks: [
            ['Im Parkcafé', 'trap'],
            ['keinen Rabatt mehr', 'clue'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Wo dürfen die Besucher heute Fotos machen?',
          options: [
            { key: 'a', label: 'a', text: 'In allen Räumen, wenn sie keinen Blitz benutzen.' },
            { key: 'b', label: 'b', text: 'Nur im unteren Teil des Museums ohne Blitz.' },
            { key: 'c', label: 'c', text: 'Überall außer im großen Festsaal.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Einschränkungs-Falle',
            en: 'Scope-Limit Trap',
            ne: 'सीमा र शर्तको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: "ohne Blitz erlaubt" only applies to the ground floor — he adds "aber oben … überhaupt keine Bilder".',
              ne: 'जाल: बिना फ्ल्यास फोटो खिच्न भुइँतलामा मात्र पाइन्छ — माथिको लाइब्रेरीमा पूरै मनाही छ ("überhaupt keine Bilder")।',
            },
            b: {
              en: 'Correct: "Im Erdgeschoss … ohne Blitz erlaubt" matches "im unteren Teil des Museums ohne Blitz".',
              ne: 'सही: "Im Erdgeschoss" (भुइँतला) को अर्थ "im unteren Teil" हो र त्यहाँ बिना फ्ल्यास फोटो खिच्न पाइन्छ।',
            },
            c: {
              en: 'Trap: the Festsaal is closed for concert prep, not because of a photo ban.',
              ne: 'जाल: ठूलो हल कन्सर्ट तयारीका कारण बन्द भएको हो, फोटो खिच्न मनाही भएर होइन।',
            },
          },
          evidence: 'Im Erdgeschoss ist das Fotografieren ohne Blitz erlaubt, aber oben in der alten Bibliothek dürfen Sie überhaupt keine Bilder machen',
          decodeNote: {
            en: 'Watch out for "alle / überall" in options — Goethe loves adding a second-half "aber"-restriction.',
            ne: 'विकल्पमा "alle" वा "überall" देखिए सचेत हुनुहोस् — अडियोको दोस्रो भागमा "aber" सँग सीमा तोकिएको हुन्छ।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was ist heute anders als bei normalen Führungen?',
          options: [
            { key: 'a', label: 'a', text: 'Die Gruppe besucht am Ende nicht den Festsaal.' },
            { key: 'b', label: 'b', text: 'Die Führung dauert wegen eines Konzerts kürzer.' },
            { key: 'c', label: 'c', text: 'Im Parkcafé gibt es heute günstigeren Apfelsaft.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Stattdessen- & Misch-Falle',
            en: 'Pivot & Blended-Detail Trap',
            ne: 'दुई कुरा मिसाउने जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: normally it ends in the Festsaal, but today they go to the roof terrace instead ("stattdessen").',
              ne: 'सही: सामान्य दिनमा ठूलो हलमा सकिन्थ्यो, तर आज त्यसको सट्टा ("stattdessen") छतमा लगिन्छ।',
            },
            b: {
              en: 'Trap: he mentions a concert, but never says the one-hour tour is shortened.',
              ne: 'जाल: कन्सर्टको कुरा त आउँछ, तर एक घण्टाको भ्रमण छोटो हुन्छ भनेर कतै भनिएको छैन।',
            },
            c: {
              en: 'Trap: blends two separate facts — apple juice is served on the terrace, and the Parkcafé discount is over ("keinen Rabatt mehr").',
              ne: 'जाल: दुई अलग कुरा मिसाइएको छ — स्याउको जुस छतमा दिइन्छ, अनि पार्क क्याफेको छुट त पहिले नै सकियो ("keinen Rabatt mehr")।',
            },
          },
          evidence: 'Normalerweise endet unsere Führung im großen Festsaal. … gehen wir stattdessen zum Abschluss auf die Dachterrasse',
          decodeNote: {
            en: 'In 1× briefings, "normalerweise … heute … stattdessen" always signals the exact exam question.',
            ne: 'एक पटक मात्र बज्ने जानकारीमा "normalerweise … heute … stattdessen" सुन्नासाथ प्रश्नको उत्तर त्यहीँ छ भनेर बुझ्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Pre-read aggressively', ne: '१. पहिला नै विकल्प पढ्नुहोस्' },
          en: 'Teil 2 plays ONCE ONLY. Use every pre-read second to underline the key difference between a, b, and c.',
          ne: 'Teil 2 एक पटक मात्र बज्छ। पहिला नै a, b, c बीचको मुख्य फरक मनमा राख्नुहोस्।',
        },
        {
          label: { en: '2. Track order', ne: '२. क्रमसँगै हिँड्नुहोस्' },
          en: 'Questions strictly follow the speaker’s order. Once the topic shifts from photos to the tour ending, move on immediately.',
          ne: 'प्रश्नहरू बोल्ने मान्छेको क्रमअनुसार नै आउँछन्। विषय फोटोबाट समापनतिर सरेपछि अर्को प्रश्नमा ध्यान सार्नुहोस्।',
        },
        {
          label: { en: '3. Distrust blended nouns', ne: '३. मिसाइएका शब्दमा नझुक्किनुहोस्' },
          en: 'Options that glue a word from sentence 3 ("Apfelsaft") to sentence 4 ("Parkcafé") are classic Goethe distractors.',
          ne: 'एउटा वाक्यको शब्द ("Apfelsaft") र अर्को वाक्यको शब्द ("Parkcafé") जोडेर बनाइएको विकल्प प्रायः जाल हुन्छ।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 3 · Alltagsgespräch (1× ONCE ONLY · Richtig / Falsch)
    // =========================================================================
    {
      teil: 3,
      title: 'Alltagsgespräch',
      plays: 1,
      preReadSec: 25,
      transferMin: 5,
      directionsDe:
        'Sie hören ein Gespräch zwischen zwei Bekannten am Bahnhof. Sie hören den Text nur EINMAL. Entscheiden Sie, ob die Aussagen richtig oder falsch sind.',
      scenario: {
        de: 'Lukas und Miriam treffen sich zufällig am Bahnhof und sprechen über Wohnung und Job.',
        en: 'Lukas and Miriam bump into each other at the station and talk about her flat and new job.',
        ne: 'लुकास र मिरियम स्टेशनमा अचानक भेटिन्छन् र कोठा तथा नयाँ जागिरबारे कुरा गर्छन्।',
      },
      turns: [
        {
          speaker: 'Lukas',
          gender: 'male',
          de: 'Mensch, Miriam! Dich habe ich ja ewig nicht gesehen. Wartest du auch auf den Regionalzug nach Mainz?',
          marks: [],
        },
        {
          speaker: 'Miriam',
          gender: 'female',
          de: 'Hallo Lukas! Nein, ich hole nur meinen Bruder ab, sein Zug hat mal wieder zwanzig Minuten Verspätung. Und was machst du? Pendelst du immer noch jeden Tag ins Büro?',
          marks: [],
        },
        {
          speaker: 'Lukas',
          gender: 'male',
          de: 'Zum Glück nicht mehr. Seit März arbeite ich montags und freitags im Homeoffice, da spare ich enorm viel Zeit. Aber erzähl mal: Bist du nicht vor Kurzem nach Wiesbaden umgezogen?',
          marks: [
            ['vor Kurzem nach Wiesbaden umgezogen', 'trap'],
          ],
        },
        {
          speaker: 'Miriam',
          gender: 'female',
          de: 'Fast! Ich hatte dort wirklich eine tolle Zweizimmerwohnung gefunden und wollte den Vertrag schon unterschreiben. Doch kurz vor dem Termin hat der Vermieter die Miete um hundert Euro erhöht, sodass ich die Wohnung am Ende doch nicht genommen habe.',
          marks: [
            ['Fast!', 'clue'],
            ['tolle Zweizimmerwohnung gefunden', 'trap'],
            ['Doch kurz vor dem Termin', 'clue'],
            ['am Ende doch nicht genommen habe', 'answer'],
          ],
        },
        {
          speaker: 'Lukas',
          gender: 'male',
          de: 'Oh nein, wie ärgerlich! Das heißt, du wohnst weiterhin in deiner alten WG in der Innenstadt?',
          marks: [
            ['weiterhin in deiner alten WG', 'clue'],
          ],
        },
        {
          speaker: 'Miriam',
          gender: 'female',
          de: 'Genau, wenigstens bis zum Herbst. Aber mein neuer Job in der Buchhandlung macht mir riesigen Spaß – obwohl ich samstags arbeiten muss, möchte ich nicht wieder zurück ins Büro.',
          marks: [
            ['macht mir riesigen Spaß', 'answer'],
            ['obwohl ich samstags arbeiten muss', 'answer'],
            ['nicht wieder zurück ins Büro', 'clue'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Miriam ist vor Kurzem in eine neue Wohnung in Wiesbaden eingezogen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Verb-am-Ende-Falle',
            en: 'Verb-Final Reversal Trap',
            ne: 'वाक्यको अन्त्यमा उल्टिने जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: Lukas asks "nach Wiesbaden umgezogen?" and she describes finding a great flat — but that only almost happened ("Fast!").',
              ne: 'जाल: लुकासले सरेको हो भनेर सोध्छन् र मिरियमले राम्रो कोठा भेटेको कुरा गर्छिन्, तर त्यो हुन लागेर मात्र रोकिएको हो ("Fast!")।',
            },
            Falsch: {
              en: 'Correct: the landlord raised the rent, so at the very end of her sentence she flips it: "doch nicht genommen habe". She still lives in her old WG.',
              ne: 'सही: घरबेटीले भाडा बढाएपछि वाक्यको अन्त्यमा उनले "doch nicht genommen habe" (लिइनँ) भन्छिन्। उनी अझै पुरानै फ्ल्याटमा छिन्।',
            },
          },
          evidence: 'sodass ich die Wohnung am Ende doch nicht genommen habe',
          decodeNote: {
            en: 'In German subordinate clauses ("sodass …"), the negation and final verb land at the very end. Never tick before the speaker finishes!',
            ne: 'जर्मन सहायक वाक्यमा ("sodass …") नकारात्मक शब्द र मुख्य क्रिया एकैचोटि अन्त्यमा आउँछ। पूरै वाक्य नसुनी चिह्न नलगाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'rf',
          prompt: 'Miriam ist mit ihrer aktuellen Arbeit zufrieden, obwohl sie am Wochenende arbeitet.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
          trapTag: {
            de: 'Konzessiv- & Synonym-Falle',
            en: 'Concession & Synonym Trap',
            ne: '"obwohl" र समानार्थी शब्दको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Correct: "macht mir riesigen Spaß" = "zufrieden", and "samstags" = "am Wochenende" — the "obwohl" clause matches the statement exactly.',
              ne: 'सही: "macht mir riesigen Spaß" भन्नु नै सन्तुष्ट ("zufrieden") हुनु हो, अनि शनिबार ("samstags") हप्ताको अन्त्यमै पर्छ।',
            },
            Falsch: {
              en: 'Trap: hearing "nicht wieder zurück" does not mean she dislikes the job — she does not want to go BACK to her old office job.',
              ne: 'जाल: "nicht wieder zurück" सुनेर जागिर मन परेन नठान्नुहोस् — उनी पुरानो अफिसमा फर्कन चाहँदिनन्, अहिलेको काम त खुब मन परेको छ।',
            },
          },
          evidence: 'mein neuer Job in der Buchhandlung macht mir riesigen Spaß – obwohl ich samstags arbeiten muss',
          decodeNote: {
            en: 'Notice how Goethe maps concrete words to categories: "samstags" in audio becomes "am Wochenende" on paper.',
            ne: 'अडियोको खास शब्द ("samstags") प्रश्नपत्रमा फराकिलो शब्द ("am Wochenende") बनेर आउँछ भन्ने याद राख्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Wait for the end verb', ne: '१. अन्तिम क्रियासम्म कुर्नुहोस्' },
          en: 'Teil 3 plays ONCE ONLY. Hold your pen until the speaker hits the final verb ("genommen habe") after "doch / aber".',
          ne: 'Teil 3 एक पटक मात्र बज्छ। "doch / aber" पछि अन्तिम क्रिया नआएसम्म उत्तर नचिनो लगाउनुहोस्।',
        },
        {
          label: { en: '2. Ignore the questioner', ne: '२. प्रश्न सोध्नेको अनुमान नपत्याउनुहोस्' },
          en: 'One speaker often asks a wrong assumption ("Bist du umgezogen?"). Only the reply proves whether it is Richtig or Falsch.',
          ne: 'एक जनाले गलत अनुमान गरेर प्रश्न सोध्छन् ("Bist du umgezogen?")। अर्कोको जवाफ मात्र प्रमाण हुन्छ।',
        },
        {
          label: { en: '3. Check "nicht" targets', ne: '३. "nicht" कसका लागि हो हेर्नुहोस्' },
          en: 'Verify what "nicht" actually negates — "nicht zurück ins Büro" confirms she LOVES her current bookshop job.',
          ne: '"nicht" ले कुन कुरालाई अस्वीकार गरेको छ ठम्याउनुहोस् — "पुरानो अफिस नफर्कने" भन्नुको अर्थ नयाँ काम मन परेको हो।',
        },
      ],
    },

    // =========================================================================
    // HÖREN TEIL 4 · Radiodiskussion (2× · 3-Speaker Attribution a/b/c)
    // =========================================================================
    {
      teil: 4,
      title: 'Radiodiskussion',
      plays: 2,
      preReadSec: 30,
      transferMin: 5,
      directionsDe:
        'Sie hören eine Diskussion im Radio zum Thema „Vier-Tage-Woche im Beruf“. Sie hören die Diskussion zweimal. Ordnen Sie jede Aussage der richtigen Person zu: Moderator (a), Frau Richter (b) oder Herr Demir (c).',
      scenario: {
        de: 'Radiodiskussion „Standpunkt am Mittag“: Moderator, Personalberaterin Frau Richter, Bäckermeister Herr Demir',
        en: 'Radio debate: Host, HR consultant Ms. Richter, and bakery owner Mr. Demir discuss the 4-day workweek.',
        ne: 'रेडियो बहस: प्रस्तोता, परामर्शदाता फ्राउ रिख्टर र बेकरी सञ्चालक हेर डेमिरबीच चार-दिने कार्यहप्ताबारे छलफल।',
      },
      turns: [
        {
          speaker: 'Moderator',
          gender: 'male',
          de: 'Willkommen bei „Standpunkt am Mittag“. Immer mehr Firmen testen die Vier-Tage-Woche bei gleichem Gehalt. Frau Richter, Kritiker befürchten, dass die Wirtschaft dadurch schwächer wird. Teilen Sie diese Sorge?',
          marks: [
            ['Kritiker befürchten', 'trap'],
            ['Wirtschaft dadurch schwächer', 'trap'],
          ],
        },
        {
          speaker: 'Frau Richter',
          gender: 'female',
          de: 'Überhaupt nicht. Die bisherigen Studien aus Deutschland und Großbritannien zeigen klar: Wer einen Tag mehr frei hat, arbeitet an den anderen vier Tagen konzentrierter und ist seltener krank.',
          marks: [
            ['einen Tag mehr frei', 'clue'],
            ['konzentrierter und ist seltener krank', 'answer'],
          ],
        },
        {
          speaker: 'Herr Demir',
          gender: 'male',
          de: 'In einem großen Büro mag das funktionieren, Frau Richter, da widerspreche ich Ihnen gar nicht. Aber in meiner Bäckerei können wir die Brötchen nicht einfach schneller backen – wir brauchen für sechs Öffnungstage schlicht genug Personal.',
          marks: [
            ['mag das funktionieren', 'trap'],
            ['Aber in meiner Bäckerei', 'clue'],
            ['genug Personal', 'clue'],
          ],
        },
        {
          speaker: 'Moderator',
          gender: 'male',
          de: 'Das ist ein wichtiger Punkt, Herr Demir. Gerade kleinere Betriebe finden ohnehin kaum neue Fachkräfte. Müsste die Politik da nicht zuerst bessere Lösungen für die Kinderbetreuung schaffen, statt die Arbeitszeit pauschal zu kürzen?',
          marks: [
            ['Müsste die Politik da nicht zuerst', 'clue'],
            ['bessere Lösungen für die Kinderbetreuung schaffen', 'answer'],
            ['statt die Arbeitszeit pauschal zu kürzen', 'answer'],
          ],
        },
        {
          speaker: 'Frau Richter',
          gender: 'female',
          de: 'Natürlich hilft eine bessere Kinderbetreuung, aber flexible Arbeitszeiten machen genau diese Berufe doch erst wieder attraktiv für junge Bewerber. Manche Handwerksbetriebe bekommen plötzlich doppelt so viele Bewerbungen, seit sie vier Tage anbieten.',
          marks: [
            ['bessere Kinderbetreuung', 'trap'],
            ['aber flexible Arbeitszeiten', 'clue'],
          ],
        },
        {
          speaker: 'Herr Demir',
          gender: 'male',
          de: 'Da bin ich skeptisch. Wer vier Tage arbeitet, schafft pro Woche weniger Kundenaufträge – und am Ende müssen die Preise steigen, was viele Kundinnen und Kunden gar nicht bezahlen wollen.',
          marks: [
            ['weniger Kundenaufträge', 'clue'],
            ['müssen die Preise steigen', 'answer'],
          ],
        },
      ],
      questions: [
        {
          num: 1,
          format: 'match',
          prompt: 'Weniger Arbeitstage führen dazu, dass Angestellte gesünder und konzentrierter bleiben.',
          options: [
            { key: 'a', label: 'a', text: 'Moderator' },
            { key: 'b', label: 'b', text: 'Frau Richter' },
            { key: 'c', label: 'c', text: 'Herr Demir' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Sprecher-Verwechslung',
            en: 'Speaker-Attribution Trap',
            ne: 'कसले के भन्यो झुक्याउने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: the host only introduces the debate and quotes unnamed critics; he never mentions employee health.',
              ne: 'जाल: प्रस्तोताले विषय मात्र सुरु गर्छन्; कर्मचारीको स्वास्थ्यबारे उनी बोल्दैनन्।',
            },
            b: {
              en: 'Correct: Frau Richter cites studies showing staff work "konzentrierter" and are "seltener krank" (= gesünder).',
              ne: 'सही: फ्राउ रिख्टरले कर्मचारी अझ ध्यान दिएर काम गर्छन् ("konzentrierter") र कम बिरामी पर्छन् ("seltener krank") भन्छिन्।',
            },
            c: {
              en: 'Trap: Herr Demir politely says "mag das funktionieren" about offices, but it was Frau Richter who made the health/focus claim.',
              ne: 'जाल: हेर डेमिरले अफिसमा चल्न सक्छ भनेर शिष्ट सहमति मात्र दिन्छन्, स्वास्थ्य र एकाग्रताको तर्क फ्राउ रिख्टरको हो।',
            },
          },
          evidence: 'arbeitet an den anderen vier Tagen konzentrierter und ist seltener krank',
          decodeNote: {
            en: 'Notice the positive flip: "seltener krank" in audio matches "gesünder" in the printed statement.',
            ne: 'अडियोको "seltener krank" (कम बिरामी) प्रश्नपत्रमा "gesünder" (स्वस्थ) बनेर आएको छ।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt: 'Statt kürzerer Arbeitszeiten sollte der Staat zunächst die Kinderbetreuung ausbauen.',
          options: [
            { key: 'a', label: 'a', text: 'Moderator' },
            { key: 'b', label: 'b', text: 'Frau Richter' },
            { key: 'c', label: 'c', text: 'Herr Demir' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Moderatoren- & Echo-Falle',
            en: 'Host-Question & Word-Echo Trap',
            ne: 'प्रस्तोता र दोहोरिएको शब्दको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: the host directly proposes this as a rhetorical question: "Müsste die Politik da nicht zuerst bessere Lösungen für die Kinderbetreuung schaffen, statt die Arbeitszeit pauschal zu kürzen?"',
              ne: 'सही: प्रस्तोताले नै "पहिले बालबालिकाको हेरचाहको व्यवस्था राम्रो बनाउनु पर्दैन र?" भनेर यो विचार राख्छन्।',
            },
            b: {
              en: 'Trap: Frau Richter echoes the exact word "Kinderbetreuung", but immediately pivots with "aber" to defend the 4-day week.',
              ne: 'जाल: फ्राउ रिख्टरले "Kinderbetreuung" शब्द त दोहोर्‍याउँछिन्, तर तुरुन्तै "aber" भनेर चार-दिने हप्ताकै पक्ष लिन्छिन्।',
            },
            c: {
              en: 'Trap: Herr Demir talks about bakery staffing and rising prices, not childcare.',
              ne: 'जाल: हेर डेमिरले कर्मचारी अभाव र मूल्यवृद्धिको कुरा गर्छन्, बालबालिका हेरचाहको होइन।',
            },
          },
          evidence: 'Müsste die Politik da nicht zuerst bessere Lösungen für die Kinderbetreuung schaffen, statt die Arbeitszeit pauschal zu kürzen?',
          decodeNote: {
            en: 'In Goethe B1 Hören Teil 4, the Moderator CAN be the correct answer — listen carefully for "Müsste man nicht …?"',
            ne: 'Goethe B1 Hören Teil 4 मा प्रस्तोता (Moderator) पनि सही उत्तर हुन सक्छन् — "Müsste man nicht …?" जस्ता प्रश्नमा ध्यान दिनुहोस्।',
          },
        },
        {
          num: 3,
          format: 'match',
          prompt: 'Durch die Vier-Tage-Woche könnten Waren und Dienstleistungen teurer werden.',
          options: [
            { key: 'a', label: 'a', text: 'Moderator' },
            { key: 'b', label: 'b', text: 'Frau Richter' },
            { key: 'c', label: 'c', text: 'Herr Demir' },
          ],
          answer: 'c',
          trapTag: {
            de: 'Paraphrasen-Falle',
            en: 'Economic Paraphrase Trap',
            ne: 'अर्थ बदलिएको वाक्यको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: the host mentions a weaker economy ("Wirtschaft schwächer") at the start, not higher prices for customers.',
              ne: 'जाल: प्रस्तोताले सुरुमा अर्थतन्त्र कमजोर हुने कुरा मात्र उठाउँछन्, सामान महँगो हुने कुरा होइन।',
            },
            b: {
              en: 'Trap: Frau Richter argues strongly in favor of the 4-day week and mentions rising job applications, not prices.',
              ne: 'जाल: फ्राउ रिख्टर चार-दिने हप्ताको पक्षमा बोल्छिन्, मूल्य बढ्ने कुरा गर्दिनन्।',
            },
            c: {
              en: 'Correct: Herr Demir warns "am Ende müssen die Preise steigen", which directly means goods and services become more expensive ("teurer werden").',
              ne: 'सही: हेर डेमिरले "अन्त्यमा मूल्य बढ्नै पर्छ" ("müssen die Preise steigen") भन्छन्, जसको अर्थ सामान र सेवा महँगो हुन्छ भन्ने हो।',
            },
          },
          evidence: 'und am Ende müssen die Preise steigen, was viele Kundinnen und Kunden gar nicht bezahlen wollen',
          decodeNote: {
            en: 'Map each speaker’s stance on your scratchpad before Play 1: Host = neutral/probing, Richter = Pro, Demir = Contra.',
            ne: 'पहिलो प्लेमै कागजमा सबैको पक्ष टिप्नुहोस्: प्रस्तोता = प्रश्न गर्ने, रिख्टर = पक्षमा, डेमिर = विपक्षमा।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Lock the 3 voices', ne: '१. तीनै आवाज छुट्याउनुहोस्' },
          en: 'Use the opening 15 seconds to label each voice by role and gender (M-male, F-pro, M-contra) on the paper margin.',
          ne: 'सुरुको १५ सेकेन्डमै तीनै जनाको आवाज र भूमिका (प्रस्तोता, पक्ष, विपक्ष) कागजको छेउमा टिपिहाल्नुहोस्।',
        },
        {
          label: { en: '2. Ignore quoted echo', ne: '२. अरूको कुरा दोहोर्‍याएकोमा नझुक्किनुहोस्' },
          en: 'When Guest B repeats Guest A’s keyword ("Natürlich hilft … aber"), credit the person who originally championed it.',
          ne: 'जब एक जनाले अर्कोको शब्द दोहोर्‍याएर "aber" भन्छन्, त्यो विचार पहिले कसले ल्यायो भनेर छुट्याउनुहोस्।',
        },
        {
          label: { en: '3. Verify on Play 2', ne: '३. दोस्रो प्लेमा शंका हटाउनुहोस्' },
          en: 'Mark tentative letters on Play 1 and dedicate Play 2 solely to the 1–2 statements where two speakers sounded close.',
          ne: 'पहिलो प्लेमा सम्भावित अक्षर टिप्नुहोस् र दोस्रो प्ले पूरा शंका लागेका १–२ भनाइ पक्का गर्न लगाउनुहोस्।',
        },
      ],
    },
  ],

  lesen: [
    // =========================================================================
    // LESEN TEIL 1 · Blog / Tagebuch (Richtig / Falsch)
    // =========================================================================
    {
      teil: 1,
      title: 'Blog / Tagebuch',
      suggestedMin: 10,
      directionsDe:
        'Lesen Sie den Blogbeitrag und die Aufgaben 1 und 2. Sind die Aussagen richtig oder falsch?',
      document: {
        docType: 'blog',
        header: 'alltags-notizen.de/blog/mein-erstes-repair-cafe',
        subhead: '12. April · Beitrag von Katrin B., Leipzig',
        paragraphs: [
          {
            de: 'Seit Monaten stand meine alte Espressomaschine kaputt im Keller. Eigentlich wollte ich mir längst eine neue bestellen, weil die Reparatur in einem Fachgeschäft fast genauso teuer gewesen wäre wie ein neues Gerät. Letzten Samstag hat mich meine Nachbarin dann überredet, mit ihr ins Repair-Café im Kulturzentrum zu gehen.',
            marks: [
              ['Eigentlich wollte ich', 'clue'],
              ['fast genauso teuer', 'clue'],
            ],
          },
          {
            de: 'Ich dachte zuerst, dass ich die Maschine dort einfach abgeben und währenddessen gemütlich ein Stück Kuchen essen kann. Doch so läuft es gar nicht: Im Repair-Café repariert niemand etwas allein für die Gäste. Stattdessen saß ich fast zwei Stunden neben einem pensionierten Elektriker, habe selbst geschraubt und gelernt, wie man ein loses Kabel prüft. Am Ende lief die Maschine tatsächlich wieder!',
            marks: [
              ['Ich dachte zuerst', 'clue'],
              ['dort einfach abgeben', 'trap'],
              ['Doch so läuft es gar nicht', 'clue'],
              ['repariert niemand etwas allein für die Gäste', 'answer'],
              ['habe selbst geschraubt', 'answer'],
            ],
          },
          {
            de: 'Bezahlen musste ich nichts, nur für das kleine Ersatzteil habe ich eine freiwillige Spende in die Kasse geworfen. Besonders gefallen hat mir die entspannte Stimmung unter den Leuten. Nächsten Monat gehe ich wieder hin – allerdings ohne kaputtes Gerät, sondern um beim Nähen von Hosen und Jacken mitzuhelfen.',
            marks: [
              ['Nächsten Monat gehe ich wieder hin', 'clue'],
              ['ohne kaputtes Gerät', 'trap'],
              ['sondern um beim Nähen von Hosen und Jacken mitzuhelfen', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'rf',
          prompt: 'Im Repair-Café hat ein Fachmann Katrins Kaffeemaschine allein repariert.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Falsch',
          trapTag: {
            de: 'Erwartung-vs.-Realität-Falle',
            en: 'Expectation vs. Reality Trap',
            ne: 'अनुमान र यथार्थको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Trap: Katrin first assumed she could just drop it off ("Ich dachte zuerst … einfach abgeben"), and a retired electrician was indeed there — but not working alone for her.',
              ne: 'जाल: क्याट्रिनले सुरुमा त्यतिकै छोडिदिन मिल्छ भन्ने सोचेकी थिइन् ("Ich dachte zuerst"), र इलेक्ट्रिसियन पनि थिए — तर उनले एक्लै बनाएनन्।',
            },
            Falsch: {
              en: 'Correct: "repariert niemand etwas allein für die Gäste" — she sat with the electrician and repaired it herself ("habe selbst geschraubt").',
              ne: 'सही: त्यहाँ कसैले पनि पाहुनाका लागि एक्लै बनाइदिँदैन ("repariert niemand etwas allein") — उनले आफैँ स्क्रु खोलेर बनाइन्।',
            },
          },
          evidence: 'Im Repair-Café repariert niemand etwas allein für die Gäste. Stattdessen … habe selbst geschraubt',
          decodeNote: {
            en: 'In B1 blog posts, "Ich dachte zuerst … Doch …" is the classic signal that the first expectation is FALSE.',
            ne: 'B1 ब्लगमा "Ich dachte zuerst … Doch …" देखियो भने सुरुको अनुमान पक्कै गलत (Falsch) हुन्छ।',
          },
        },
        {
          num: 2,
          format: 'rf',
          prompt: 'Katrin plant, das Repair-Café im kommenden Monat als Helferin zu besuchen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
          trapTag: {
            de: 'Verneinungs- & Kontrast-Falle',
            en: 'Negation & "sondern"-Contrast Trap',
            ne: '"ohne … sondern" विरोधाभासको जाल',
          },
          whyOptions: {
            Richtig: {
              en: 'Correct: "Nächsten Monat gehe ich wieder hin … um beim Nähen … mitzuhelfen" directly means she plans to go as a volunteer helper ("als Helferin").',
              ne: 'सही: अर्को महिना कपडा सिलाउन सहयोग गर्न ("mitzuhelfen") जाने योजना छ — अर्थात् उनी सहयोगी ("als Helferin") भएर जाँदै छिन्।',
            },
            Falsch: {
              en: 'Trap: "ohne kaputtes Gerät" only means she is not bringing a broken appliance — read past "sondern" to see her real reason.',
              ne: 'जाल: "ohne kaputtes Gerät" देखेर झट्ट Falsch नलगाउनुहोस् — "sondern" पछाडि उनी सहयोग गर्न जान लागेको स्पष्ट छ।',
            },
          },
          evidence: 'Nächsten Monat gehe ich wieder hin – allerdings ohne kaputtes Gerät, sondern um beim Nähen von Hosen und Jacken mitzuhelfen',
          decodeNote: {
            en: 'Watch out for "ohne … sondern" and "nicht … sondern": the true exam fact ALWAYS sits after "sondern".',
            ne: '"ohne … sondern" वा "nicht … sondern" आएमा वास्तविक उत्तर सधैँ "sondern" पछाडि लुकेको हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Questions first', ne: '१. प्रश्न पहिला पढ्नुहोस्' },
          en: 'Read Q1 and Q2 first so you know what to hunt for — questions in Lesen Teil 1 follow the blog’s exact paragraph order.',
          ne: 'पहिले प्रश्नहरू पढ्नुहोस् — Lesen Teil 1 का प्रश्नहरू ब्लगको अनुच्छेदकै क्रमअनुसार आउँछन्।',
        },
        {
          label: { en: '2. Circle pivot words', ne: '२. मोडिने शब्द चिनो लगाउनुहोस्' },
          en: 'Underline "eigentlich", "zuerst", "doch", "stattdessen", and "sondern". They mark where the writer flips expectation into fact.',
          ne: '"eigentlich", "zuerst", "doch", "stattdessen" र "sondern" मा ध्यान दिनुहोस् — यिनले कुरा उल्टिने ठाउँ देखाउँछन्।',
        },
        {
          label: { en: '3. Prove every tick', ne: '३. हरेक उत्तरको प्रमाण खोज्नुहोस्' },
          en: 'Never pick Richtig or Falsch by gut feeling — point your finger at the exact German clause that proves or disproves it.',
          ne: 'अनुमानको भरमा नछान्नुहोस् — सही वा गलत प्रमाणित गर्ने ठ्याक्कै जर्मन वाक्य पाठमै औँल्याउनुहोस्।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 2 · Zwei Pressetexte (MC3)
    // =========================================================================
    {
      teil: 2,
      title: 'Zwei Pressetexte',
      suggestedMin: 20,
      directionsDe:
        'Lesen Sie den Pressetext und die Aufgaben 1 und 2. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      document: {
        docType: 'article',
        header: 'Mehr Ruhe im Zug: Wie leise sind Ruhebereiche wirklich?',
        subhead: 'Wochenblatt für Alltag & Verkehr · Reportage',
        paragraphs: [
          {
            de: 'Viele Bahnreisende buchen bewusst einen Sitzplatz im Ruhebereich, um ungestört zu lesen oder am Laptop zu arbeiten. Trotz großer Piktogramme an den Fenstern klagen jedoch zahlreiche Fahrgäste darüber, dass dort häufig laut telefoniert oder Videos ohne Kopfhörer abgespielt werden. Eine aktuelle Umfrage unter 1.800 Pendlerinnen und Pendlern zeigt: Fast zwei Drittel der Befragten haben im Ruheabteil schon einmal andere Reisende freundlich um Ruhe gebeten.',
            marks: [
              ['am Laptop zu arbeiten', 'trap'],
              ['klagen jedoch zahlreiche Fahrgäste', 'answer'],
            ],
          },
          {
            de: 'Interessanterweise führt nicht immer Böswilligkeit zu dem Lärm. Laut der Studie bemerken rund vierzig Prozent der störenden Fahrgäste das Hinweisschild beim Einsteigen gar nicht, weil sie in Eile den nächsten freien Platz suchen. Das Zugpersonal greift bei Konflikten zwar ein, betont aber, dass es keine Geldstrafen verhängen kann – im Unterschied zum Fahren ohne gültiges Ticket.',
            marks: [
              ['bemerken rund vierzig Prozent der störenden Fahrgäste das Hinweisschild beim Einsteigen gar nicht', 'answer'],
              ['Das Zugpersonal greift bei Konflikten zwar ein', 'trap'],
              ['keine Geldstrafen verhängen kann', 'trap'],
            ],
          },
          {
            de: 'Um das Problem zu entschärfen, testen einige Verkehrsunternehmen seit diesem Frühjahr neue Maßnahmen. Neben deutlicheren Bodenmarkierungen direkt im Eingangsbereich sollen kurze Durchsagen vor dem Start daran erinnern, in welchen Wagen Ruhe gilt. Erste Rückmeldungen zeigen, dass allein die klareren Hinweise am Boden die Zahl der Beschwerden spürbar gesenkt haben.',
            marks: [
              ['testen einige Verkehrsunternehmen seit diesem Frühjahr neue Maßnahmen', 'answer'],
              ['deutlicheren Bodenmarkierungen', 'clue'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'In diesem Zeitungsartikel geht es vor allem um …',
          options: [
            { key: 'a', label: 'a', text: 'höhere Strafen für laute Fahrgäste in Zügen.' },
            { key: 'b', label: 'b', text: 'Ursachen für Lärm im Ruhebereich und neue Lösungen.' },
            { key: 'c', label: 'c', text: 'den Bau neuer Züge mit mehr Arbeitsplätzen.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Detail-statt-Hauptthema-Falle',
            en: 'Single-Detail vs. Main-Idea Trap',
            ne: 'सानो विवरणलाई मुख्य विषय ठान्ने जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: the article explicitly states staff CANNOT issue fines ("keine Geldstrafen verhängen kann").',
              ne: 'जाल: लेखमा स्पष्ट छ कि कर्मचारीले जरिवाना तिराउन मिल्दैन ("keine Geldstrafen")।',
            },
            b: {
              en: 'Correct: paragraph 1 presents the noise problem, paragraph 2 explains why it happens, and paragraph 3 presents the new solutions.',
              ne: 'सही: पहिलो अनुच्छेदमा हल्लाको समस्या, दोस्रोमा कारण र तेस्रोमा नयाँ समाधान दिइएको छ।',
            },
            c: {
              en: 'Trap: "am Laptop zu arbeiten" is word bait from line 1; the article never mentions building new trains.',
              ne: 'जाल: पहिलो वाक्यमा "Laptop" शब्द मात्र आएको हो; नयाँ रेल बनाउने कुरा कतै छैन।',
            },
          },
          evidence: 'klagen jedoch zahlreiche Fahrgäste … testen einige Verkehrsunternehmen seit diesem Frühjahr neue Maßnahmen',
          decodeNote: {
            en: 'For "In diesem Text geht es um …", eliminate any choice that only touches one sentence or reverses a "kein" fact.',
            ne: '"In diesem Text geht es um …" प्रश्नमा पूरा लेख समेट्ने विकल्प छान्नुहोस्, एउटै वाक्यमा अड्किएको विकल्प हटाउनुहोस्।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was hat laut der Studie oft dazu geführt, dass Reisende im Ruhebereich stören?',
          options: [
            { key: 'a', label: 'a', text: 'Sie haben die Hinweise beim Einsteigen übersehen.' },
            { key: 'b', label: 'b', text: 'Das Zugpersonal hat keine Zeit, die Abteile zu kontrollieren.' },
            { key: 'c', label: 'c', text: 'Es gibt in den Zügen zu wenige Sitzplätze mit Steckdosen.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Paraphrasen- & Nicht-gesagt-Falle',
            en: 'Synonym vs. Not-Stated Trap',
            ne: 'समानार्थी र पाठमा नभएको कुराको जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: "bemerken … das Hinweisschild beim Einsteigen gar nicht" = "haben die Hinweise beim Einsteigen übersehen".',
              ne: 'सही: "Hinweisschild beim Einsteigen gar nicht bemerken" (चढ्दा बोर्ड नदेख्नु) को समानार्थी "Hinweise übersehen" हो।',
            },
            b: {
              en: 'Trap: "Zugpersonal" is word bait — the text says staff DOES intervene ("greift … zwar ein"), not that they lack time.',
              ne: 'जाल: रेलका कर्मचारीले विवाद हुँदा हस्तक्षेप गर्छन् ("greift zwar ein"), समय छैन भनिएको छैन।',
            },
            c: {
              en: 'Trap: power sockets ("Steckdosen") sound plausible in real life, but are never mentioned in the text (Nicht-gesagt-Falle).',
              ne: 'जाल: चार्जिङ सकेट ("Steckdosen") वास्तविक जीवनमा मिल्दो सुनिए पनि लेखमा कतै उल्लेख छैन।',
            },
          },
          evidence: 'bemerken rund vierzig Prozent der störenden Fahrgäste das Hinweisschild beim Einsteigen gar nicht',
          decodeNote: {
            en: 'Never let real-world logic ("maybe they needed a socket") override what is actually printed on the page.',
            ne: 'आफ्नै बाहिरी अनुमानलाई पाठभन्दा माथि नराख्नुहोस् — लेखमा नलेखिएको कुरा जति जायज सुनिए पनि गलत हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Skim title + first lines', ne: '१. शीर्षक र पहिलो लाइन हेर्नुहोस्' },
          en: 'Read the headline and first sentence of each paragraph first to lock the global "Es geht um …" question in 20 seconds.',
          ne: 'शीर्षक र हरेक अनुच्छेदको पहिलो वाक्य पढेर मुख्य विषय ("Es geht um …") २० सेकेन्डमै पक्का गर्नुहोस्।',
        },
        {
          label: { en: '2. Spot "nicht gesagt"', ne: '२. पाठमा नभएको कुरा काट्नुहोस्' },
          en: 'Cross out any option that introduces an unmentioned noun ("Steckdosen") or flips a clear "kein" ("keine Geldstrafen").',
          ne: 'पाठमै नभएको शब्द ("Steckdosen") वा "kein" उल्ट्याउने विकल्प तुरुन्तै काट्नुहोस्।',
        },
        {
          label: { en: '3. Match verb synonyms', ne: '३. क्रियाको समानार्थी मिलाउनुहोस्' },
          en: 'Train your eye for B1 press swaps: "gar nicht bemerken" → "übersehen", "entschärfen" → "lösen".',
          ne: 'पत्रिकाका समानार्थी चिन्नुहोस्: "gar nicht bemerken" → "übersehen" (नदेख्नु / आँखा छल्नु)।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 3 · Anzeigen zuordnen (A–E + '0' NO-MATCH!)
    // =========================================================================
    {
      teil: 3,
      title: 'Anzeigen zuordnen',
      suggestedMin: 10,
      directionsDe:
        'Lesen Sie die Situationen 1 und 2 und die Anzeigen A bis E. Finden Sie für jede Situation die passende Anzeige. Gibt es keine passende Anzeige, wählen Sie „0“.',
      document: {
        docType: 'ads',
        header: 'Anzeigen A–E · Deutsch lernen & Freizeit in der Stadt',
        cards: [
          {
            key: 'A',
            title: 'Sprach-Tandem im Nachbarschaftstreff',
            meta: 'Di & Do, 18:30–20:00 Uhr · Eintritt frei',
            de: 'Sie möchten Ihr Deutsch im Gespräch verbessern? Bei unserem offenen Sprachtreff üben internationale Teilnehmende gemeinsam bei Tee und Gebäck. Eine Anmeldung ist nicht nötig. Hinweis: Es handelt sich um kein Prüfungs- oder Grammatiktraining mit Lehrkraft.',
            marks: [
              ['gemeinsam', 'clue'],
              ['kein Prüfungs- oder Grammatiktraining mit Lehrkraft', 'trap'],
            ],
          },
          {
            key: 'B',
            title: 'Intensivkurs Deutsch B1 – Prüfungstraining',
            meta: 'Mo–Fr, 09:00–12:30 Uhr · 4 Wochen · 290 €',
            de: 'Gezielte Vorbereitung auf das Goethe-Zertifikat B1 in kleinen Gruppen (max. 10 Personen). Wir trainieren alle vier Module mit originalnahen Modelltests und persönlichem Feedback durch erfahrene Lehrkräfte. Nur vormittags!',
            marks: [
              ['Goethe-Zertifikat B1 in kleinen Gruppen', 'clue'],
              ['originalnahen Modelltests', 'clue'],
              ['Nur vormittags!', 'trap'],
            ],
          },
          {
            key: 'C',
            title: 'Abendkurs Deutsch für den Beruf (B1/B2)',
            meta: 'Mo & Mi, 18:00–20:15 Uhr · Volkshochschule',
            de: 'Für Berufstätige, die nach der Arbeit ihre Kommunikation im Büro und am Telefon verbessern möchten. Mit zertifizierter Deutschlehrerin, praxisnahen Rollenspielen und Schreibübungen für formelle E-Mails. Kosten: 145 € pro Semester.',
            marks: [
              ['Für Berufstätige, die nach der Arbeit', 'answer'],
              ['Kommunikation im Büro', 'trap'],
              ['Schreibübungen für formelle E-Mails', 'answer'],
            ],
          },
          {
            key: 'D',
            title: 'Online-Nachhilfe: Grammatik & Schreiben (A2–B2)',
            meta: 'Flexible Termine · auch am Wochenende',
            de: 'Einzelunterricht per Video mit einer studierten Germanistin – ideal, wenn Sie abends oder samstags lernen möchten. Wir korrigieren Ihre Texte live und erklären schwierige Regeln Schritt für Schritt. Erste Probestunde kostenlos.',
            marks: [
              ['Einzelunterricht per Video', 'trap'],
              ['abends oder samstags', 'clue'],
            ],
          },
          {
            key: 'E',
            title: 'Sommer-Werkstatt: Kreatives Schreiben auf Deutsch',
            meta: 'Sa, 10:00–16:00 Uhr · Stadtbibliothek',
            de: 'Lust auf eigene Kurzgeschichten? In diesem eintägigen Workshop für fortgeschrittene Lernende ab Niveau C1 schreiben und diskutieren wir literarische Texte. Getränke sind inklusive, Teilnahmegebühr 25 €.',
            marks: [
              ['Kurzgeschichten', 'trap'],
              ['ab Niveau C1', 'trap'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'match',
          prompt:
            'Ihre Kollegin Nadja arbeitet vollzeit bis 17 Uhr und möchte abends in einer Gruppe lernen, bessere geschäftliche E-Mails auf Deutsch zu schreiben.',
          options: [
            { key: 'A', label: 'A', text: 'A' },
            { key: 'B', label: 'B', text: 'B' },
            { key: 'C', label: 'C', text: 'C' },
            { key: 'D', label: 'D', text: 'D' },
            { key: 'E', label: 'E', text: 'E' },
            { key: '0', label: '0', text: '0' },
          ],
          answer: 'C',
          trapTag: {
            de: 'Alle-Bedingungen-Falle',
            en: 'All-Conditions Match Trap',
            ne: 'सबै शर्त मिल्नुपर्ने जाल',
          },
          whyOptions: {
            A: {
              en: 'No: evening & group, but casual conversation only — no teacher and no email writing.',
              ne: 'होइन: बेलुकाको समूह त हो, तर सामान्य गफ मात्र हुन्छ — इमेल लेखन सिकाइँदैन।',
            },
            B: {
              en: 'No: mornings only ("09:00–12:30 … Nur vormittags!"), which clashes with working until 17:00.',
              ne: 'होइन: बिहान मात्र ("Nur vormittags!") हुन्छ, जुन ५ बजेसम्म काम गर्ने नाद्यासँग मिल्दैन।',
            },
            C: {
              en: 'Correct: VHS evening group (18:00–20:15, fits after 17:00) for working adults, explicitly training "formelle E-Mails".',
              ne: 'सही: काम गर्नेहरूका लागि बेलुका ६ बजेपछिको समूह कक्षा हो र यसमा औपचारिक इमेल लेखन सिकाइन्छ।',
            },
            D: {
              en: 'No: offers evening writing help, but it is 1-on-1 video tutoring ("Einzelunterricht"), not a group class.',
              ne: 'होइन: बेलुका लेखन अभ्यास त छ, तर यो अनलाइन एकल ट्युसन ("Einzelunterricht") हो, समूह कक्षा होइन।',
            },
            E: {
              en: 'No: Saturday daytime, creative stories (not business emails), and requires C1 level.',
              ne: 'होइन: शनिबार दिउँसो कथा लेखन हो र C1 तह चाहिन्छ।',
            },
            0: {
              en: 'No: do not pick 0 when Ad C satisfies every single requirement (time, format, and topic).',
              ne: 'होइन: विज्ञापन C ले सबै शर्त पूरा गरेकाले ० छान्नु हुँदैन।',
            },
          },
          evidence: 'Mo & Mi, 18:00–20:15 Uhr · Für Berufstätige … Schreibübungen für formelle E-Mails',
          decodeNote: {
            en: 'Checklist method: break the situation into 3 hard requirements (after 17:00 + group + business emails). Only C ticks 3/3.',
            ne: 'अवस्थालाई ३ कडा शर्तमा टुक्र्याउनुहोस् (५ बजेपछि + समूह + अफिस इमेल)। विज्ञापन C ले मात्र तीनै शर्त पूरा गर्छ।',
          },
        },
        {
          num: 2,
          format: 'match',
          prompt:
            'Ihr Freund Tariq möchte sich abends nach 18 Uhr in einer Präsenzgruppe gezielt mit Modelltests auf die B1-Prüfung vorbereiten.',
          options: [
            { key: 'A', label: 'A', text: 'A' },
            { key: 'B', label: 'B', text: 'B' },
            { key: 'C', label: 'C', text: 'C' },
            { key: 'D', label: 'D', text: 'D' },
            { key: 'E', label: 'E', text: 'E' },
            { key: '0', label: '0', text: '0' },
          ],
          answer: '0',
          trapTag: {
            de: 'Teiltreffer- / 0-Falle',
            en: 'Partial-Match / Zero-Option Trap',
            ne: 'आंशिक मिलान र "०" विकल्पको जाल',
          },
          whyOptions: {
            A: {
              en: 'Trap: evening in-person group, but explicitly says "kein Prüfungs- oder Grammatiktraining".',
              ne: 'जाल: बेलुकाको प्रत्यक्ष समूह त हो, तर परीक्षा तयारी होइन ("kein Prüfungstraining") भनेर लेखिएको छ।',
            },
            B: {
              en: 'Trap: perfect B1 exam prep with Modelltests — EXCEPT the dealbreaker at the end: "Nur vormittags!" (09:00–12:30).',
              ne: 'जाल: B1 परीक्षा र मोडल टेस्ट त ठ्याक्कै मिल्छ, तर अन्तिम शब्द "Nur vormittags!" (बिहान मात्र) ले बेलुकाको शर्त तोड्छ।',
            },
            C: {
              en: 'Trap: evening B1/B2 in-person group, but focuses on office/phone German, not B1 exam Modelltests.',
              ne: 'जाल: बेलुकाको प्रत्यक्ष कक्षा त हो, तर यो अफिस कामका लागि हो — B1 परीक्षा र मोडल टेस्टको तयारी होइन।',
            },
            D: {
              en: 'Trap: flexible evenings, but online 1-on-1 ("Einzelunterricht per Video"), not an in-person group.',
              ne: 'जाल: बेलुका मिल्छ, तर यो अनलाइन एकल कक्षा हो, प्रत्यक्ष समूह ("Präsenzgruppe") होइन।',
            },
            E: {
              en: 'Trap: Saturday daytime creative writing for C1 — misses every single requirement.',
              ne: 'जाल: शनिबार दिउँसो C1 कथा लेखन हो — तारिकको कुनै शर्त मिल्दैन।',
            },
            0: {
              en: 'Correct: ZERO ads meet all 3 requirements (after 18:00 + in-person group + B1 Modelltests). This is Goethe’s classic "0" item!',
              ne: 'सही: बेलुका ६ बजेपछि + प्रत्यक्ष समूह + B1 मोडल टेस्ट — यी तीनै शर्त एउटै विज्ञापनमा मिल्दैनन्। त्यसैले उत्तर "0" हो!',
            },
          },
          evidence: 'B: Nur vormittags! · A: kein Prüfungs- … training · C: Kommunikation im Büro · D: Einzelunterricht per Video',
          decodeNote: {
            en: 'In Goethe B1 Lesen Teil 3, at least one situation has NO match (0). Never force a 2-out-of-3 ad — one broken constraint kills the ad!',
            ne: 'Goethe B1 Lesen Teil 3 मा कम्तीमा एउटा प्रश्नको उत्तर "0" हुन्छ। ३ मध्ये २ शर्त मिले पनि १ शर्त नमिले त्यो विज्ञापन गलत हुन्छ!',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. List 3 hard filters', ne: '१. ३ कडा शर्त छुट्याउनुहोस्' },
          en: 'Underline Time, Format (group/online), and Exact Goal in each situation before scanning any ad.',
          ne: 'विज्ञापन हेर्नुअघि नै समय, माध्यम (समूह/अनलाइन) र मुख्य उद्देश्य रेखांकित गर्नुहोस्।',
        },
        {
          label: { en: '2. Read the last line', ne: '२. अन्तिम लाइन नछुटाउनुहोस्' },
          en: 'Goethe hides the dealbreaker ("Nur vormittags!", "ab Niveau C1", "kein Prüfungstraining") in the final sentence of an ad.',
          ne: 'विज्ञापन रद्द गर्ने शर्त ("Nur vormittags!", "kein Prüfungstraining") प्रायः अन्तिम वाक्यमै लुकाइएको हुन्छ।',
        },
        {
          label: { en: '3. Dare to choose "0"', ne: '३. नमिले "0" छान्न नडराउनुहोस्' },
          en: 'If every tempting ad breaks even ONE requirement, trust your checklist and mark "0" cleanly.',
          ne: 'मिल्दो देखिने हरेक विज्ञापनमा एउटा भए पनि शर्त भाँचियो भने ढुक्क भएर "0" छान्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 4 · Leserbriefe / Meinung (Ja / Nein)
    // =========================================================================
    {
      teil: 4,
      title: 'Leserbriefe (Meinung)',
      suggestedMin: 15,
      directionsDe:
        'Lesen Sie die Leserbriefe 1 bis 3 zum Thema „Sollten in der Innenstadt alle Autos verboten werden?“. Entscheiden Sie: Ist die Person FÜR ein Autoverbot („Ja“) oder DAGEGEN („Nein“)?',
      document: {
        docType: 'opinions',
        header: 'Diskussionsforum: „Sollten in der Innenstadt alle Autos verboten werden?“',
        cards: [
          {
            key: '1',
            title: 'Anja, 34, Freiburg',
            meta: 'Leserbrief 1',
            de: 'Viele Geschäftsleute haben Angst, dass ohne Autos weniger Kunden in die Innenstadt kommen. Ich hatte am Anfang auch Bedenken, ob der Einkauf mit schweren Taschen dann noch klappt. Seit unsere Einkaufsstraße aber autofrei ist, gehe ich viel lieber dort spazieren – die Luft ist sauberer, Kinder können sicher laufen und die Cafés sind voller als je zuvor. Von mir aus dürfte die ganze Innenstadt autofrei werden.',
            marks: [
              ['hatte am Anfang auch Bedenken', 'trap'],
              ['Seit unsere Einkaufsstraße aber autofrei ist', 'clue'],
              ['Von mir aus dürfte die ganze Innenstadt autofrei werden', 'answer'],
            ],
          },
          {
            key: '2',
            title: 'Bernd, 58, Nürnberg',
            meta: 'Leserbrief 2',
            de: 'Eine ruhige Innenstadt ohne Abgase klingt natürlich wunderbar – wer wünscht sich das nicht? Trotzdem halte ich ein komplettes Verbot für völlig unrealistisch. Mein Vater ist über achtzig und kann nicht mehr weit zur Straßenbahn laufen, und auch Handwerker müssen ihr schweres Werkzeug irgendwie zu den Häusern bringen. Statt alles zu verbieten, sollten wir lieber Parkhäuser am Stadtrand günstiger machen.',
            marks: [
              ['klingt natürlich wunderbar', 'trap'],
              ['Trotzdem', 'clue'],
              ['halte ich ein komplettes Verbot für völlig unrealistisch', 'answer'],
              ['Statt alles zu verbieten', 'answer'],
            ],
          },
          {
            key: '3',
            title: 'Samira, 26, Wien',
            meta: 'Leserbrief 3',
            de: 'Ich selbst besitze gar kein Auto und fahre fast jede Strecke mit dem Fahrrad oder der U-Bahn. Deswegen denken meine Freunde oft, ich wäre sofort für ein strenges Fahrverbot im Zentrum. Ganz so einfach sehe ich das aber nicht: Solange die Busse abends im halbstündigen Takt fahren, brauchen Menschen aus den Vororten noch das Auto, um überhaupt in die Stadt zu kommen.',
            marks: [
              ['besitze gar kein Auto', 'trap'],
              ['mit dem Fahrrad oder der U-Bahn', 'trap'],
              ['Ganz so einfach sehe ich das aber nicht', 'answer'],
              ['brauchen Menschen aus den Vororten noch das Auto', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'jn',
          prompt: 'Ist Anja für ein Autoverbot in der Innenstadt?',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Ja',
          trapTag: {
            de: 'Einstiegs-Falle',
            en: 'Opening-Doubt Trap',
            ne: 'सुरुको शंकाले झुक्याउने जाल',
          },
          whyOptions: {
            Ja: {
              en: 'Correct: her past worries faded after seeing her car-free street; her final verdict is clearly pro-ban ("dürfte die ganze Innenstadt autofrei werden").',
              ne: 'सही: सुरुको शंका पछि हट्यो; अन्त्यमा उनी पूरै सहर केन्द्र गाडीमुक्त होस् ("autofrei werden") भन्ने पक्षमा छिन्।',
            },
            Nein: {
              en: 'Trap: "Angst" and "hatte am Anfang auch Bedenken" are in the past tense ("hatte") — never judge a reader letter by lines 1–2.',
              ne: 'जाल: "Angst" र "Bedenken" पहिलेको कुरा हो ("hatte") — पाठकको विचार सुरुका दुई लाइनबाट मात्र नतोक्नुहोस्।',
            },
          },
          evidence: 'Von mir aus dürfte die ganze Innenstadt autofrei werden',
          decodeNote: {
            en: 'Watch verb tense in Teil 4: "Ich hatte am Anfang Bedenken" (past) sets up a flip to her current opinion.',
            ne: 'कालमा ध्यान दिनुहोस्: "hatte am Anfang Bedenken" (पहिले शंका थियो) पछि अहिलेको वास्तविक विचार आउँछ।',
          },
        },
        {
          num: 2,
          format: 'jn',
          prompt: 'Ist Bernd für ein Autoverbot in der Innenstadt?',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Nein',
          trapTag: {
            de: 'Höflichkeits- & Trotzdem-Falle',
            en: 'Polite-Praise Pivot Trap',
            ne: 'सुरुमा तारिफ गरेर "Trotzdem" ले उल्ट्याउने जाल',
          },
          whyOptions: {
            Ja: {
              en: 'Trap: "klingt natürlich wunderbar" is classic polite concession — immediately cancelled by "Trotzdem".',
              ne: 'जाल: "klingt natürlich wunderbar" सुरुको शिष्ट सहमति मात्र हो — "Trotzdem" आएपछि विचार ठ्याक्कै उल्टिन्छ।',
            },
            Nein: {
              en: 'Correct: he calls a full ban "völlig unrealistisch" and explicitly says "Statt alles zu verbieten".',
              ne: 'सही: उनी पूर्ण प्रतिबन्ध अव्यावहारिक ("völlig unrealistisch") मान्छन् र प्रतिबन्धको सट्टा अरू उपाय सुझाइरहेका छन्।',
            },
          },
          evidence: 'Trotzdem halte ich ein komplettes Verbot für völlig unrealistisch',
          decodeNote: {
            en: 'The Goethe Teil 4 golden rule: anything before "aber / trotzdem / allerdings / jedoch" is usually bait; the real vote comes AFTER.',
            ne: 'Teil 4 को मुख्य नियम: "aber / trotzdem / allerdings / jedoch" भन्दा अगाडिको कुरा जाल हुन्छ, वास्तविक मत त्यसपछि आउँछ।',
          },
        },
        {
          num: 3,
          format: 'jn',
          prompt: 'Ist Samira für ein Autoverbot in der Innenstadt?',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Nein',
          trapTag: {
            de: 'Selbstbild-Kontrast-Falle',
            en: 'Personal-Habit vs. Stance Trap',
            ne: 'व्यक्तिगत बानी र विचार फरक हुने जाल',
          },
          whyOptions: {
            Ja: {
              en: 'Trap: she owns no car and cycles everywhere — so her friends ASSUME she wants a ban, but she rejects that assumption.',
              ne: 'जाल: आफूसँग गाडी नभएको र साइकल चलाउने भएकाले साथीहरूले पक्षमा होलिन् ठान्छन्, तर उनले त्यो अस्वीकार गर्छिन्।',
            },
            Nein: {
              en: 'Correct: "Ganz so einfach sehe ich das aber nicht" + suburban commuters still need cars until evening buses improve.',
              ne: 'सही: "Ganz so einfach sehe ich das aber nicht" भन्दै बेलुकाको बस सेवा नसुध्रिएसम्म बाहिरका मानिसलाई गाडी चाहिने बताउँछिन्।',
            },
          },
          evidence: 'Ganz so einfach sehe ich das aber nicht: Solange die Busse … brauchen Menschen aus den Vororten noch das Auto',
          decodeNote: {
            en: 'Personal lifestyle ≠ policy stance! Always check the final verdict sentence, not how the writer personally lives.',
            ne: 'व्यक्तिको आफ्नै बानी र उसको नीतिगत विचार फरक हुन सक्छ — सधैँ अन्तिम निष्कर्ष वाक्य हेर्नुहोस्।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Jump to the pivot', ne: '१. मोडिने शब्द खोज्नुहोस्' },
          en: 'Scan each reader card for "aber", "trotzdem", "doch", or "statt". The writer’s real Ja/Nein stance always lives after it.',
          ne: 'हरेक कार्डमा "aber", "trotzdem", "doch" वा "statt" खोज्नुहोस् — लेखकको वास्तविक मत त्यहीँपछि हुन्छ।',
        },
        {
          label: { en: '2. Ignore line-1 bait', ne: '२. पहिलो लाइनमा नलोभिनुहोस्' },
          en: 'Goethe writers almost always open with the opposite view ("klingt wunderbar", "hatte Bedenken") before revealing their verdict.',
          ne: 'Goethe का पाठक विचारहरू प्रायः उल्टो कुरा ("klingt wunderbar", "hatte Bedenken") बाट सुरु भएर अन्त्यमा वास्तविक पक्ष देखाउँछन्।',
        },
        {
          label: { en: '3. Check "solange / nur wenn"', ne: '३. शर्त राखेको छ कि हेर्नुहोस्' },
          en: 'If a writer says a ban only works "if X happens first, otherwise people still need it", their current vote is Nein.',
          ne: 'यदि लेखकले "पहिले यो नबनेसम्म गाडी चाहिन्छ" भन्ने शर्त राख्छन् भने, अहिलेको अवस्थामा उत्तर Nein हुन्छ।',
        },
      ],
    },

    // =========================================================================
    // LESEN TEIL 5 · Regeln & Hinweise (MC3)
    // =========================================================================
    {
      teil: 5,
      title: 'Regeln & Hinweise',
      suggestedMin: 10,
      directionsDe:
        'Lesen Sie die Benutzungsordnung der Stadtbibliothek und die Aufgaben 1 und 2. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
      document: {
        docType: 'rules',
        header: 'Benutzungsordnung der Stadtbibliothek Nord',
        subhead: 'Wichtige Regeln für Ausleihe, Verlängerung und Lernräume',
        paragraphs: [
          {
            de: '1. Ausleihe und Rückgabe: Mit einem gültigen Bibliotheksausweis können Sie bis zu zwanzig Medien gleichzeitig ausleihen. Bücher dürfen vier Wochen, Zeitschriften und Spiele zwei Wochen behalten werden. Die Rückgabe ist auch außerhalb der Öffnungszeiten über den Rückgabeautomaten links neben dem Haupteingang möglich.',
            marks: [
              ['bis zu zwanzig Medien', 'clue'],
              ['außerhalb der Öffnungszeiten', 'clue'],
            ],
          },
          {
            de: '2. Verlängerung und Gebühren: Die Leihfrist lässt sich bis zu zweimal online oder telefonisch verlängern, sofern das Medium nicht von einer anderen Person vorgemerkt wurde. Bei verspäteter Rückgabe berechnen wir ab dem ersten Tag eine Mahngebühr von 0,50 Euro pro Medium. Kinder und Jugendliche unter achtzehn Jahren zahlen für das Ausleihen keine Jahresgebühr, Mahngebühren gelten jedoch für alle Ausweise gleichermaßen.',
            marks: [
              ['bis zu zweimal', 'trap'],
              ['sofern das Medium nicht von einer anderen Person vorgemerkt wurde', 'answer'],
              ['unter achtzehn Jahren', 'trap'],
              ['keine Jahresgebühr', 'clue'],
            ],
          },
          {
            de: '3. Lernräume und Verpflegung: In den Gruppenräumen im zweiten Obergeschoss dürfen Sie leise diskutieren; eine vorherige Reservierung an der Infotheke ist dafür spätestens einen Tag vorher erforderlich. Offene Getränke und Speisen sind im gesamten Gebäude untersagt – lediglich Wasser in fest verschließbaren Flaschen darf mit an den Arbeitsplatz genommen werden.',
            marks: [
              ['vorherige Reservierung', 'trap'],
              ['spätestens einen Tag vorher erforderlich', 'clue'],
              ['Offene Getränke und Speisen sind im gesamten Gebäude untersagt', 'trap'],
              ['lediglich Wasser in fest verschließbaren Flaschen darf mit an den Arbeitsplatz genommen werden', 'answer'],
            ],
          },
        ],
      },
      questions: [
        {
          num: 1,
          format: 'mc3',
          prompt: 'Wann können Sie ein ausgeliehenes Buch NICHT verlängern?',
          options: [
            { key: 'a', label: 'a', text: 'Wenn Sie das Buch schon einmal verlängert haben.' },
            { key: 'b', label: 'b', text: 'Wenn jemand anderes das Buch bereits reserviert hat.' },
            { key: 'c', label: 'c', text: 'Wenn Sie noch nicht achtzehn Jahre alt sind.' },
          ],
          answer: 'b',
          trapTag: {
            de: 'Bedingungs- & Fachwort-Falle',
            en: 'Conditional & Official-Verb Trap',
            ne: 'औपचारिक शर्त र शब्दको जाल',
          },
          whyOptions: {
            a: {
              en: 'Trap: you may extend "bis zu zweimal" (up to twice), so extending once does not block a second extension.',
              ne: 'जाल: दुई पटकसम्म ("bis zu zweimal") म्याद थप्न पाइन्छ, त्यसैले एक पटक थपेकोले दोस्रो पटक रोक्दैन।',
            },
            b: {
              en: 'Correct: "sofern das Medium nicht von einer anderen Person vorgemerkt wurde" — "vormerken" is the official library word for "reservieren".',
              ne: 'सही: अर्को व्यक्तिले पहिले नै नाम लेखाएको ("vorgemerkt" = "reserviert") छ भने म्याद थप्न मिल्दैन।',
            },
            c: {
              en: 'Trap: the under-18 rule is about the free annual fee ("keine Jahresgebühr"), not about extending books.',
              ne: 'जाल: १८ वर्षमुनिको नियम वार्षिक शुल्क नलाग्ने कुरासँग सम्बन्धित छ, किताबको म्याद थप्ने कुरासँग होइन।',
            },
          },
          evidence: 'sofern das Medium nicht von einer anderen Person vorgemerkt wurde',
          decodeNote: {
            en: 'Learn key Teil 5 formal words: "sofern … nicht" (= wenn … nicht), "vormerken" (= reservieren), "untersagt" (= verboten).',
            ne: 'Teil 5 का औपचारिक शब्द याद राख्नुहोस्: "sofern … nicht" (नभएमा), "vormerken" (रिजर्भ गर्नु), "untersagt" (मनाही)।',
          },
        },
        {
          num: 2,
          format: 'mc3',
          prompt: 'Was ist in den Lernräumen der Bibliothek erlaubt?',
          options: [
            { key: 'a', label: 'a', text: 'Man darf Wasser aus einer verschließbaren Flasche trinken.' },
            { key: 'b', label: 'b', text: 'Man darf spontan ohne Anmeldung einen Gruppenraum nutzen.' },
            { key: 'c', label: 'c', text: 'Man darf Kaffee im Becher mitbringen, solange man nicht isst.' },
          ],
          answer: 'a',
          trapTag: {
            de: 'Ausnahme-Falle („lediglich“)',
            en: 'Exception-Word ("lediglich") Trap',
            ne: 'अपवाद शब्द ("lediglich") को जाल',
          },
          whyOptions: {
            a: {
              en: 'Correct: "lediglich" (= nur) carves out one allowed exception — water in tightly sealable bottles.',
              ne: 'सही: "lediglich" (मात्र) ले एउटा अपवाद दिन्छ — राम्रोसँग बिर्को लाग्ने बोतलमा पानी लैजान पाइन्छ।',
            },
            b: {
              en: 'Trap: group rooms require booking at the info desk at least one day in advance ("spätestens einen Tag vorher erforderlich").',
              ne: 'जाल: समूह कोठा कम्तीमा एक दिनअघि बुक ("vorherige Reservierung") गर्नै पर्छ, एक्कासी पस्न पाइँदैन।',
            },
            c: {
              en: 'Trap: BOTH open drinks and food are banned ("Offene Getränke und Speisen sind … untersagt").',
              ne: 'जाल: खुला पेय र खाना दुवै मनाही ("untersagt") छन् — कपमा कफी लैजान पाइँदैन।',
            },
          },
          evidence: 'lediglich Wasser in fest verschließbaren Flaschen darf mit an den Arbeitsplatz genommen werden',
          decodeNote: {
            en: 'House rules in Teil 5 love "untersagt … lediglich / ausschließlich / nur". That tiny exception word holds the answer.',
            ne: 'नियम पुस्तिकामा "untersagt … lediglich / ausschließlich" जस्ता अपवाद शब्दमै सही उत्तर लुकेको हुन्छ।',
          },
        },
      ],
      protocol: [
        {
          label: { en: '1. Jump by headings', ne: '१. शीर्षक हेरेर सिधै पुग्नुहोस्' },
          en: 'Never read rules top to bottom first — match the question keyword ("verlängern", "Lernräume") straight to numbered section 2 or 3.',
          ne: 'पूरा नियम सुरुदेखि नपढ्नुहोस् — प्रश्नको शब्द ("verlängern", "Lernräume") सिधै नम्बर २ वा ३ शीर्षकमा खोज्नुहोस्।',
        },
        {
          label: { en: '2. Translate official verbs', ne: '२. औपचारिक शब्द सरल बनाउनुहोस्' },
          en: 'Mentally swap bureaucratic B1 terms: "untersagt" → verboten, "erforderlich" → nötig, "lediglich" → nur, "vorgemerkt" → reserviert.',
          ne: 'औपचारिक शब्दलाई सजिलो जर्मनमा बदल्नुहोस्: "untersagt" → verboten, "erforderlich" → nötig, "lediglich" → nur।',
        },
        {
          label: { en: '3. Watch "NICHT" in prompts', ne: '३. प्रश्नको "NICHT" नछुटाउनुहोस्' },
          en: 'Underline negative words in the question ("Wann … NICHT") so you do not accidentally pick what IS allowed.',
          ne: 'प्रश्नमा "NICHT" छ भने तुरुन्त रेखांकित गर्नुहोस् — नत्र मिल्ने कुरा छानेर उल्टो गल्ती हुन सक्छ।',
        },
      ],
    },
  ],

  schreiben: [
    // =========================================================================
    // SCHREIBEN TEIL 1 · Persönliche E-Mail (~80 words · 40 Punkte · du)
    // =========================================================================
    {
      teil: 1,
      title: 'Persönliche E-Mail',
      suggestedMin: 20,
      targetWords: 80,
      minWordsKillSwitch: 40,
      pointsLabel: '40 Punkte',
      register: 'du',
      directionsDe:
        'Sie haben am letzten Wochenende gemeinsam mit Freunden einen Kochabend gemacht und dabei ein neues Gericht ausprobiert. Ihr Freund Daniel konnte leider nicht dabei sein. Schreiben Sie ihm eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
      bullets: [
        {
          de: 'Beschreiben Sie: Wie war der Kochabend und was haben Sie gekocht?',
          en: 'Describe how the cooking evening went and what you cooked.',
          ne: 'खाना पकाउने साँझ कस्तो रह्यो र के परिकार बनाउनुभयो लेख्नुहोस्।',
        },
        {
          de: 'Begründen Sie: Warum hat Ihnen der Abend besonders gut gefallen?',
          en: 'Explain why you enjoyed the evening so much.',
          ne: 'त्यो साँझ तपाईंलाई किन खासै मन पर्‍यो कारण दिनुहोस्।',
        },
        {
          de: 'Schlagen Sie ein baldiges Treffen mit Daniel vor.',
          en: 'Suggest meeting up with Daniel soon.',
          ne: 'डेनियलसँग छिट्टै भेट्ने प्रस्ताव राख्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Erfüllung',
          en: 'All 3 bullets answered clearly, warm du-greeting & closing, ~80 words (under 40 = 0 pts!).',
          ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० भन्दा कम भए ० अंक!)।',
        },
        {
          criterion: 'Kohärenz',
          en: 'Smooth flow between bullets using B1 connectors (weil, obwohl, deshalb, dann) and clean paragraphs.',
          ne: 'वाक्यहरूबीच सहज जोड (weil, obwohl, deshalb) र सफा अनुच्छेद संरचना।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Natural B1 everyday phrasing (zum ersten Mal, fantastisch geschmeckt) instead of repeating "gut / nett".',
          ne: '"gut / nett" दोहोर्‍याउनुको सट्टा स्वाभाविक B1 शब्द छनोट।',
        },
        {
          criterion: 'Strukturen',
          en: 'Accurate Perfekt, verb-final Nebensätze (weil … gelacht haben), and polite Konjunktiv II (könnten wir).',
          ne: 'सही Perfekt, सहायक वाक्यको अन्त्यमा क्रिया (weil … gelacht haben) र विनम्र Konjunktiv II।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: `Lieber Daniel,

schade, dass du am Samstag nicht dabei sein konntest! Ich wollte dir kurz von unserem Kochabend erzählen. Wir haben zu viert bei Hannah gekocht und zum ersten Mal selbst nepalesische Momos mit einer scharfen Tomatensoße gemacht.

Der Abend hat mir besonders gut gefallen, weil wir viel gelacht haben und alle zusammen in der Küche geholfen haben. Obwohl das Falten am Anfang gar nicht so einfach war, haben die Teigtaschen fantastisch geschmeckt.

Hast du nächsten Freitagabend Zeit? Dann könnten wir uns treffen und ich bringe dir das Rezept mit.

Viele Grüße
Lakshmi`,
        marks: [
          ['Lieber Daniel,', 'clue'],
          ['dass du am Samstag nicht dabei sein konntest!', 'clue'],
          ['zu viert bei Hannah gekocht und zum ersten Mal selbst nepalesische Momos mit einer scharfen Tomatensoße gemacht.', 'answer'],
          ['weil wir viel gelacht haben und alle zusammen in der Küche geholfen haben.', 'answer'],
          ['Obwohl das Falten am Anfang gar nicht so einfach war,', 'clue'],
          ['Hast du nächsten Freitagabend Zeit? Dann könnten wir uns treffen', 'answer'],
          ['Viele Grüße', 'clue'],
        ],
        why: {
          en: 'Hits all 3 bullets vividly in 93 words, uses warm du-register, mixes Perfekt + Präteritum + Konjunktiv II ("könnten"), and anchors every Nebensatz with exact verb-final order ("weil … geholfen haben", "Obwohl … war").',
          ne: '९३ शब्दमै तीनै बुँदा जीवन्त रूपमा समेटेको छ, सही अनौपचारिक शैली छ, अनि "weil" र "Obwohl" पछि क्रिया ठ्याक्कै अन्त्यमा राखिएको छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: `Hallo Daniel,

wie geht es dir? Am Samstag war der Kochabend bei Hannah. Wir haben gekocht und gegessen. Das Essen war sehr gut und ich fand den Abend super, weil wir haben viel gelacht. Es war wirklich nett.

Wir müssen uns auch mal wieder treffen. Sag mir Bescheid, wann du Zeit hast.

Tschüss
Lakshmi`,
        marks: [
          ['Wir haben gekocht und gegessen.', 'trap'],
          ['sehr gut', 'trap'],
          ['weil wir haben viel gelacht.', 'trap'],
          ['Es war wirklich nett.', 'trap'],
          ['Wir müssen uns auch mal wieder treffen.', 'clue'],
        ],
        why: {
          en: 'Loses points across every rubric line: never says WHAT they cooked (bullet 1 half-missing), repeats flat A1 words ("gut / super / nett"), puts the verb in position 2 after "weil" ("weil wir haben"), and gives no concrete day/activity for the meeting.',
          ne: 'के परिकार पकायो भन्ने नै छुटेको छ, A1 स्तरका हल्का शब्द ("gut / nett") दोहोरिएका छन्, "weil" पछि क्रिया अन्त्यमा नगएको गल्ती छ र भेट्ने खास दिन प्रस्ताव गरिएको छैन।',
        },
      },
      protocol: [
        {
          label: { en: '1. Map 3 paragraphs', ne: '१. ३ अनुच्छेद बनाउनुहोस्' },
          en: 'Give each prompt bullet its own 2-sentence paragraph so examiners immediately see 3/3 Erfüllung.',
          ne: 'हरेक बुँदालाई २ वाक्यको अलग अनुच्छेद दिनुहोस्, जसले परीक्षकलाई तीनै बुँदा पूरा भएको तुरुन्त देखाउँछ।',
        },
        {
          label: { en: '2. Pack 2 B1 connectors', ne: '२. कम्तीमा २ B1 जोड्ने शब्द राख्नुहोस्' },
          en: 'Include at least one "weil / obwohl" (verb at end!) and one "könnten wir …?" proposal to secure top Strukturen marks.',
          ne: 'कम्तीमा एउटा "weil / obwohl" (क्रिया अन्त्यमा!) र एउटा "könnten wir …?" प्रस्ताव राखेर व्याकरणको पूरा अंक लिनुहोस्।',
        },
        {
          label: { en: '3. Count words + check du', ne: '३. शब्द र "du" शैली जाँच्नुहोस्' },
          en: 'Spend the final 2 minutes verifying 75–95 words, warm greeting/closing, and verb-end after every "dass / weil / obwohl".',
          ne: 'अन्तिम २ मिनेटमा ७५–९५ शब्द, सही सुरुवात-अन्त्य र "dass / weil / obwohl" पछाडिको क्रिया जाँच्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // SCHREIBEN TEIL 2 · Forumsbeitrag / Meinung (~80 words · 40 Punkte)
    // =========================================================================
    {
      teil: 2,
      title: 'Forumsbeitrag (Meinung)',
      suggestedMin: 25,
      targetWords: 80,
      minWordsKillSwitch: 40,
      pointsLabel: '40 Punkte',
      register: 'neutral',
      directionsDe:
        'Sie haben im Fernsehen eine Diskussionssendung zum Thema „Handyverbot an Schulen“ gesehen. Im Online-Gästebuch der Sendung lesen Sie den Kommentar von Markus: „Smartphones gehören heute einfach zum Leben. Statt sie zu verbieten, sollten Kinder in der Schule lernen, sinnvoll damit umzugehen.“ Schreiben Sie nun Ihre Meinung (circa 80 Wörter):',
      bullets: [
        {
          de: 'Beziehen Sie sich kurz auf das Thema oder den Kommentar von Markus.',
          en: 'Briefly reference the topic or Markus’s comment.',
          ne: 'विषय वा मार्कुसको टिप्पणीमा छोटो सन्दर्भ जोड्नुहोस्।',
        },
        {
          de: 'Sagen Sie klar Ihre eigene Meinung zum Handyverbot an Schulen.',
          en: 'State your own clear position on banning phones at school.',
          ne: 'स्कुलमा मोबाइल प्रतिबन्धबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
        },
        {
          de: 'Begründen Sie Ihre Meinung mit einem konkreten Beispiel oder Vorschlag.',
          en: 'Back up your opinion with a concrete example or practical proposal.',
          ne: 'कुनै ठोस उदाहरण वा व्यावहारिक सुझावसहित आफ्नो तर्क पुष्टि गर्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Erfüllung',
          en: 'Direct link to Markus/topic, clear personal stance, convincing reason/example, ~80 words (no greeting needed in a forum!).',
          ne: 'मार्कुसको विचारमा प्रतिक्रिया, स्पष्ट आफ्नो मत, ठोस उदाहरण र करिब ८० शब्द (फोरममा "Liebe …" लेख्नुपर्दैन)।',
        },
        {
          criterion: 'Kohärenz',
          en: 'Logical argumentation using opinion & contrast links (zwar … trotzdem, Meiner Meinung nach, außerdem, deshalb).',
          ne: '"zwar … trotzdem", "Meiner Meinung nach", "deshalb" प्रयोग गरी तर्कसंगत प्रवाह।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Topic-accurate B1 terms (lenken ab, digitale Medien, Kompromiss, gezielt einsetzen) instead of copying the prompt.',
          ne: 'प्रश्नकै वाक्य नक्कल नगरी सान्दर्भिक B1 शब्द (lenken ab, Kompromiss, gezielt) प्रयोग।',
        },
        {
          criterion: 'Strukturen',
          en: 'Clean Wenn-clauses, Nebensätze, Passiv ("werden … eingesetzt"), and Konjunktiv II ("fände ich").',
          ne: 'सही Wenn-वाक्य, सहायक वाक्य, Passiv र Konjunktiv II को सन्तुलित प्रयोग।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: `Das Thema „Handyverbot an Schulen“ finde ich sehr aktuell. Markus hat zwar recht, dass Jugendliche den richtigen Umgang mit digitalen Medien lernen sollten. Trotzdem bin ich für klare Regeln im Unterricht.

Meiner Meinung nach lenken Smartphones zu stark ab, weil ständig neue Nachrichten auf dem Bildschirm erscheinen. Wenn Schülerinnen und Schüler während der Pause nur noch aufs Handy schauen, sprechen sie außerdem weniger miteinander.

Deshalb fände ich einen Kompromiss am besten: Im Unterricht bleiben die Handys ausgeschaltet in der Tasche, aber in speziellen Projektstunden werden sie gezielt zum Lernen eingesetzt.`,
        marks: [
          ['Markus hat zwar recht, dass', 'answer'],
          ['Trotzdem bin ich für klare Regeln im Unterricht.', 'answer'],
          ['Meiner Meinung nach lenken Smartphones zu stark ab, weil', 'clue'],
          ['Wenn Schülerinnen und Schüler während der Pause nur noch aufs Handy schauen,', 'answer'],
          ['Deshalb fände ich einen Kompromiss am besten:', 'clue'],
          ['werden sie gezielt zum Lernen eingesetzt.', 'clue'],
        ],
        why: {
          en: 'Textbook 100/100 B1 forum post (89 words): directly engages Markus with "zwar … trotzdem", states a crisp position, gives a concrete school-break example, and closes with a realistic compromise using Konjunktiv II ("fände") and Passiv ("werden … eingesetzt").',
          ne: '८९ शब्दको उत्कृष्ट B1 फोरम लेख: मार्कुसको कुरामा "zwar … trotzdem" बाट प्रतिक्रिया दिई स्पष्ट मत, ब्रेकको ठोस उदाहरण र व्यावहारिक समाधान प्रस्तुत गरेको छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: `Ich habe die Sendung gesehen. Das Thema ist sehr wichtig für alle Kinder. Ich finde, ein Handyverbot ist gut. Kinder spielen immer am Handy und hören dem Lehrer nicht zu. Man kann nicht gut lernen mit Handy. Aber manchmal braucht man das Handy für die Eltern. Deshalb weiß ich nicht genau, aber ein Verbot in der Schule ist besser.`,
        marks: [
          ['Ich habe die Sendung gesehen. Das Thema ist sehr wichtig', 'trap'],
          ['ein Handyverbot ist gut.', 'trap'],
          ['Man kann nicht gut lernen mit Handy.', 'trap'],
          ['Deshalb weiß ich nicht genau,', 'trap'],
        ],
        why: {
          en: 'Hits only 65%: opens with memorized boilerplate ("Ich habe die Sendung gesehen"), never reacts to Markus, contradicts itself ("weiß ich nicht genau"), uses flat "ist gut / ist besser" phrasing, and has a word-order slip ("lernen mit Handy" instead of "mit dem Handy lernen").',
          ne: 'रटेको सुरुवात ("Ich habe die Sendung gesehen"), मार्कुसको टिप्पणीमा प्रतिक्रिया नभएको, आफैँ अन्योलमा परेको ("weiß ich nicht genau") र वाक्य संरचनामा कमजोरी भएकाले ६५% मा सीमित हुन्छ।',
        },
      },
      protocol: [
        {
          label: { en: '1. Skip letter greetings', ne: '१. चिठीको सुरुवात नलेख्नुहोस्' },
          en: 'Teil 2 is an online comment, NOT an email — skip "Sehr geehrte…" and open straight on the topic or Markus’s point.',
          ne: 'Teil 2 अनलाइन फोरम टिप्पणी हो, इमेल होइन — सिधै विषय वा मार्कुसको विचारबाट सुरु गर्नुहोस्।',
        },
        {
          label: { en: '2. Use "zwar … trotzdem"', ne: '२. "zwar … trotzdem" सूत्र लगाउनुहोस्' },
          en: 'Acknowledge the other side in one clause ("hat zwar recht …"), then pivot with "Trotzdem …" into your clear stance.',
          ne: 'अर्को पक्षको एउटा कुरा स्वीकारेर ("hat zwar recht …") "Trotzdem" बाट आफ्नो स्पष्ट मत राख्नुहोस्।',
        },
        {
          label: { en: '3. Give 1 vivid scene', ne: '३. एउटा ठोस उदाहरण दिनुहोस्' },
          en: 'Never repeat generic filler ("Das Thema ist wichtig"). One concrete example (breaks, distraction) + a solution hits 100/100.',
          ne: '"Das Thema ist wichtig" जस्ता खाली वाक्य नलेखी एउटा ठोस उदाहरण र व्यावहारिक उपाय थप्नुहोस्।',
        },
      ],
    },

    // =========================================================================
    // SCHREIBEN TEIL 3 · Formelle E-Mail (~40 words · 20 Punkte · Sie)
    // =========================================================================
    {
      teil: 3,
      title: 'Formelle E-Mail',
      suggestedMin: 15,
      targetWords: 40,
      minWordsKillSwitch: 20,
      pointsLabel: '20 Punkte',
      register: 'Sie',
      directionsDe:
        'Sie besuchen einen Deutschkurs an der Volkshochschule. Am kommenden Donnerstag haben Sie einen wichtigen Termin beim Einwohnermeldeamt und können deshalb nicht am Unterricht teilnehmen. Schreiben Sie eine kurze formelle E-Mail an Ihre Kursleiterin, Frau Bergmann (circa 40 Wörter):',
      bullets: [
        {
          de: 'Entschuldigen Sie sich höflich für Ihr Fehlen.',
          en: 'Apologize politely for missing class.',
          ne: 'कक्षामा अनुपस्थित हुने कुरामा शिष्ट माफी माग्नुहोस्।',
        },
        {
          de: 'Nennen Sie kurz den Grund für Ihre Abwesenheit.',
          en: 'Briefly state the reason for your absence.',
          ne: 'अनुपस्थित हुनुपरेको कारण छोटकरीमा खुलाउनुहोस्।',
        },
        {
          de: 'Fragen Sie nach den Hausaufgaben oder dem Unterrichtsstoff.',
          en: 'Ask politely for the homework or class material.',
          ne: 'गृहकार्य वा पढाइएको पाठबारे विनम्रतापूर्वक सोध्नुहोस्।',
        },
      ],
      rubric: [
        {
          criterion: 'Erfüllung',
          en: 'All 3 points (apology + reason + homework ask) plus exact formal greeting ("Sehr geehrte Frau…") & closing ("Mit freundlichen Grüßen").',
          ne: 'माफी, कारण र गृहकार्यको प्रश्न पूरा; साथै सही औपचारिक सुरुवात ("Sehr geehrte Frau…") र अन्त्य।',
        },
        {
          criterion: 'Kohärenz',
          en: 'Crisp, direct 2-part flow (apology/reason → polite request) within ~40–55 words.',
          ne: '४०–५५ शब्दभित्रै सफा र छरितो दुई भागको संरचना।',
        },
        {
          criterion: 'Wortschatz',
          en: 'Polite Sie-register verbs (teilnehmen, mich entschuldigen, Vielen Dank im Voraus) — zero casual slang.',
          ne: 'शिष्ट "Sie" शैलीका शब्द (teilnehmen, mich entschuldigen, Vielen Dank im Voraus)।',
        },
        {
          criterion: 'Strukturen',
          en: 'Clean "da/weil" reason clause, polite "Könnten Sie…?" question, and capitalized "Sie/Ihnen" throughout.',
          ne: 'सही "da/weil" कारण वाक्य, विनम्र "Könnten Sie…?" र सबै ठाउँमा ठूलो अक्षरको "Sie/Ihnen"।',
        },
      ],
      model100: {
        score: '100 / 100',
        text: `Sehr geehrte Frau Bergmann,

leider kann ich am kommenden Donnerstag nicht am Deutschkurs teilnehmen, da ich einen wichtigen Termin beim Einwohnermeldeamt habe. Dafür möchte ich mich herzlich bei Ihnen entschuldigen.

Könnten Sie mir bitte kurz schreiben, welche Hausaufgaben wir bis Montag machen sollen? Vielen Dank im Voraus!

Mit freundlichen Grüßen
Lakshmi Thapa`,
        marks: [
          ['Sehr geehrte Frau Bergmann,', 'clue'],
          ['nicht am Deutschkurs teilnehmen, da ich einen wichtigen Termin beim Einwohnermeldeamt habe.', 'answer'],
          ['möchte ich mich herzlich bei Ihnen entschuldigen.', 'answer'],
          ['Könnten Sie mir bitte kurz schreiben, welche Hausaufgaben wir bis Montag machen sollen?', 'answer'],
          ['Mit freundlichen Grüßen', 'clue'],
        ],
        why: {
          en: 'Spotless 20/20 formal email (54 words): exact Sie-frame ("Sehr geehrte …" / "Mit freundlichen Grüßen" + full name), clear reason with "da", explicit apology, and polite Konjunktiv II indirect question ("Könnten Sie … welche … machen sollen?").',
          ne: '५४ शब्दको पूर्ण २०/२० औपचारिक इमेल: सही "Sie" ढाँचा, "da" सहित कारण, स्पष्ट माफी र "Könnten Sie …?" बाट अत्यन्त शिष्ट अनुरोध छ।',
        },
      },
      model65: {
        score: '65 / 100',
        text: `Hallo Frau Bergmann,

ich komme am Donnerstag nicht in den Kurs, weil ich habe einen Termin im Amt. Schicken Sie mir bitte die Hausaufgaben per Mail. Danke!

Viele Grüße
Lakshmi`,
        marks: [
          ['Hallo Frau Bergmann,', 'trap'],
          ['weil ich habe einen Termin', 'trap'],
          ['Schicken Sie mir bitte', 'trap'],
          ['Viele Grüße', 'trap'],
        ],
        why: {
          en: 'Classic Teil 3 point-losers: "Hallo" and "Viele Grüße" break formal Sie-register, there is NO apology (bullet 1 missing!), "weil ich habe" has wrong verb order, and "Schicken Sie" sounds pushy compared to "Könnten Sie …?"',
          ne: '"Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन, माफी माग्ने पहिलो बुँदा नै छुटेको छ, "weil ich habe" मा क्रियाको क्रम गलत छ र "Schicken Sie" आदेशजस्तो सुनिन्छ।',
        },
      },
      protocol: [
        {
          label: { en: '1. Lock the Sie frame', ne: '१. "Sie" ढाँचा पक्का गर्नुहोस्' },
          en: 'Start with "Sehr geehrte Frau/Herr …," and end with "Mit freundlichen Grüßen" + full name. Never use "Hallo" or "Tschüss".',
          ne: '"Sehr geehrte Frau/Herr …," बाट सुरु गरी "Mit freundlichen Grüßen" र पूरा नामले अन्त्य गर्नुहोस्।',
        },
        {
          label: { en: '2. Soften every request', ne: '२. अनुरोधलाई विनम्र बनाउनुहोस्' },
          en: 'Replace bare imperatives ("Schicken Sie") with "Könnten Sie mir bitte …?" or "Wäre es möglich, …?"',
          ne: 'सिधै आदेश ("Schicken Sie") नदिई सधैँ "Könnten Sie mir bitte …?" प्रयोग गर्नुहोस्।',
        },
        {
          label: { en: '3. Capitalize Sie / Ihnen', ne: '३. "Sie / Ihnen" ठूलो अक्षरमा' },
          en: 'Do a 30-second scan to check every formal "Sie / Ihnen / Ihr" has a capital letter and you did not skip the apology.',
          ne: 'अन्तिम ३० सेकेन्डमा सबै "Sie / Ihnen / Ihr" ठूलो अक्षरमा छ कि छैन र माफी छुटेको त छैन जाँच्नुहोस्।',
        },
      ],
    },
  ],

  sprechen: [
    // =========================================================================
    // SPRECHEN TEIL 1 · Gemeinsam planen (prepMin: 15 · 4 Punkte)
    // =========================================================================
    {
      teil: 1,
      title: 'Gemeinsam planen',
      cardType: 'cards',
      prepMin: 15,
      speakMin: 3,
      modeLabel: {
        en: 'Pair planning · 4 points',
        ne: 'जोडी योजना · ४ बुँदा',
      },
      promptTitle: 'Einen gemeinsamen Tagesausflug für den Deutschkurs planen',
      directionsDe:
        'Ihr Deutschkurs endet nächste Woche. Sie und Ihr Gesprächspartner / Ihre Gesprächspartnerin möchten zum Abschluss einen gemeinsamen Tagesausflug für die ganze Gruppe organisieren. Planen Sie gemeinsam den Ausflug und sprechen Sie über alle vier Punkte:',
      cards: [
        {
          head: 'Wann & Treffpunkt?',
          prompt: 'Welcher Tag passt für die meisten und wo treffen sich alle?',
          cue: 'Stichwort: Samstag, 9:00 Uhr, Hauptbahnhof',
        },
        {
          head: 'Wohin & Verkehrsmittel?',
          prompt: 'Welches Ziel wählen Sie und wie kommt die Gruppe dorthin?',
          cue: 'Stichwort: See / Regionalzug + Gruppenticket',
        },
        {
          head: 'Essen & Getränke?',
          prompt: 'Im Restaurant essen oder gemeinsam ein Picknick organisieren?',
          cue: 'Stichwort: Picknick – jeder bringt etwas mit',
        },
        {
          head: 'Schlechtes Wetter?',
          prompt: 'Welchen Plan B haben Sie, falls es am Ausflugstag regnet?',
          cue: 'Stichwort: Museum + gemütliches Café',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Hallo! Super, dass wir den Abschlussausflug zusammen planen. Ich hätte am Samstag ab neun Uhr Zeit. Wohin sollen wir fahren – vielleicht an den See?',
          en: 'Hi! Great that we’re planning the farewell trip together. I’m free Saturday from 9:00. Where should we go — maybe to the lake?',
          ne: 'हाई! हामी सँगै बिदाइ भ्रमणको योजना बनाउँदै छौँ, रमाइलो भयो। म शनिबार ९ बजेपछि फुर्सद छु। कहाँ जाने — तालतिर जाने हो?',
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Mit dem Gruppenticket sparen wir echt viel Geld! Beim Essen fände ich ein Restaurant praktisch, dann muss niemand etwas schleppen. Was meinst du?',
          en: 'A group ticket really saves money! For food I’d find a restaurant convenient so nobody has to carry things. What do you think?',
          ne: 'समूह टिकटले धेरै पैसा बचत हुन्छ! खानाचाहिँ रेस्टुरेन्टमै खाँदा सजिलो हुन्छ, कसैले बोकेर हिँड्नु पर्दैन। तिमीलाई कस्तो लाग्छ?',
        },
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Da hast du recht, ein Picknick passt besser ins Budget. Aber was machen wir, falls es am Samstag plötzlich den ganzen Tag regnet?',
          en: 'You’re right, a picnic fits everyone’s budget better. But what do we do if it suddenly rains all day on Saturday?',
          ne: 'तिमीले ठीक भन्यौ, पिकनिक सबैको बजेटमा मिल्छ। तर शनिबार दिनभरि पानी पर्‍यो भने के गर्ने?',
        },
      ],
      modelTurns: [
        {
          speaker: 'Partner',
          gender: 'male',
          de: 'Hallo! Super, dass wir den Abschlussausflug zusammen planen. Ich hätte am Samstag ab neun Uhr Zeit. Wohin sollen wir fahren – vielleicht an den See?',
          marks: [
            ['am Samstag ab neun Uhr', 'clue'],
            ['an den See', 'clue'],
          ],
        },
        {
          speaker: 'Kandidatin',
          gender: 'female',
          de: 'Das finde ich eine tolle Idee! Samstag um neun Uhr passt sicher für fast alle. Sollen wir uns direkt vor dem Hauptbahnhof treffen und mit dem Regionalzug fahren? Mit zwei Gruppentickets wird es für alle richtig günstig.',
          marks: [
            ['Das finde ich eine tolle Idee!', 'clue'],
            ['vor dem Hauptbahnhof treffen', 'answer'],
            ['mit dem Regionalzug fahren', 'answer'],
            ['Gruppentickets', 'answer'],
          ],
        },
        {
          speaker: 'Partner',
          gender: 'male',
          de: 'Ja, einverstanden! Beim Essen fände ich ein Restaurant am See praktisch, dann muss niemand etwas tragen. Was meinst du?',
          marks: [
            ['Restaurant am See', 'trap'],
          ],
        },
        {
          speaker: 'Kandidatin',
          gender: 'female',
          de: 'Hmm, ein Restaurant ist am See oft ziemlich teuer, und einige im Kurs achten aufs Geld. Wie wäre es, wenn jeder eine Kleinigkeit für ein internationales Picknick mitbringt? Ich könnte zum Beispiel Momos machen und eine Decke einpacken.',
          marks: [
            ['oft ziemlich teuer', 'clue'],
            ['Wie wäre es, wenn', 'clue'],
            ['internationales Picknick mitbringt', 'answer'],
          ],
        },
        {
          speaker: 'Partner',
          gender: 'male',
          de: 'Stimmt, daran habe ich gar nicht gedacht – ein internationales Picknick klingt sogar viel schöner! Und was machen wir, falls es am Samstag stark regnet?',
          marks: [
            ['falls es am Samstag stark regnet', 'clue'],
          ],
        },
        {
          speaker: 'Kandidatin',
          gender: 'female',
          de: 'Für schlechtes Wetter brauchen wir unbedingt einen Plan B. Dann könnten wir stattdessen zusammen ins Stadtmuseum gehen und danach in einem gemütlichen Café sitzen. Wenn du möchtest, schreibe ich gleich die Infos in unsere Kursgruppe und frage, wer was mitbringt. Abgemacht?',
          marks: [
            ['ins Stadtmuseum gehen und danach in einem gemütlichen Café', 'answer'],
            ['schreibe ich gleich die Infos in unsere Kursgruppe', 'clue'],
            ['Abgemacht?', 'clue'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Goethe examiners grade Interaktion heavily: politely push back on at least ONE partner idea ("Hmm, … oft ziemlich teuer. Wie wäre es, wenn …?"), use Konjunktiv II ("könnten", "wäre"), and divide concrete tasks at the end ("Abgemacht?").',
        ne: 'Goethe परीक्षकले आपसी संवाद (Interaktion) मा धेरै अंक दिन्छन्: साथीको कम्तीमा एउटा प्रस्तावमा शिष्ट असहमति जनाएर ("Wie wäre es, wenn …?") विकल्प दिनुहोस् र अन्त्यमा काम बाँडफाँड गरेर सहमति गर्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Prep 4 keywords only', ne: '१. ४ बुँदामा मुख्य शब्द मात्र टिप्नुहोस्' },
          en: 'In the 15-minute prep room, write 1 suggestion + 1 polite counter-idea per point — never scripted paragraphs.',
          ne: '१५ मिनेटको तयारीमा हरेक बुँदाका लागि १ प्रस्ताव र १ विकल्पका मुख्य शब्द मात्र लेख्नुहोस्, पूरै वाक्य होइन।',
        },
        {
          label: { en: '2. React, then propose', ne: '२. प्रतिक्रिया दिएर प्रस्ताव राख्नुहोस्' },
          en: 'Always react to what your partner just said ("Das finde ich gut, aber…") before moving to the next card.',
          ne: 'अर्को बुँदामा जानुअघि सधैँ साथीको कुरामा प्रतिक्रिया दिनुहोस् ("Das finde ich gut, aber…")।',
        },
        {
          label: { en: '3. Close with action', ne: '३. ठोस सहमतिमा टुङ्ग्याउनुहोस्' },
          en: 'End clearly by confirming who does what ("Ich schreibe in die Gruppe, und du kaufst die Tickets – einverstanden?").',
          ne: 'कसले के काम गर्ने भनेर स्पष्ट टुङ्ग्याउनुहोस् ("Ich schreibe in die Gruppe – abgemacht?")।',
        },
      ],
    },

    // =========================================================================
    // SPRECHEN TEIL 2 · Thema präsentieren (cardType: 'slides5', prepMin: 15, Nepal!)
    // =========================================================================
    {
      teil: 2,
      title: 'Thema präsentieren',
      cardType: 'slides5',
      prepMin: 15,
      speakMin: 3,
      modeLabel: {
        en: '5-slide presentation',
        ne: '५-स्लाइड प्रस्तुति',
      },
      promptTitle: 'Online einkaufen – praktisch oder ein Problem?',
      directionsDe:
        'Sie sollen Ihren Zuhörern ein aktuelles Thema präsentieren. Dazu finden Sie hier fünf Folien. Folgen Sie den Anweisungen links und notieren Sie rechts während der 15-minütigen Vorbereitungszeit nur Stichwörter. Ihr Vortrag dauert ca. 3 Minuten.',
      cards: [
        {
          head: 'Thema & Struktur',
          prompt: 'Stellen Sie Ihr Thema vor und erklären Sie kurz den Aufbau Ihrer Präsentation.',
          cue: 'Begrüßung · Thema · Ablauf (Ich, Nepal, Pro/Kontra, Meinung)',
        },
        {
          head: 'Persönliche Erfahrungen',
          prompt: 'Berichten Sie von Ihren eigenen Erfahrungen mit Online-Shopping.',
          cue: 'Deutschbücher online · Kleidung lieber im Laden anprobieren',
        },
        {
          head: 'Situation in meinem Heimatland',
          prompt: 'Wie kaufen die Menschen in Ihrem Heimatland (Nepal) ein? Geben Sie Beispiele.',
          cue: 'Kathmandu: Daraz & Apps · kleinere Orte: lokale Märkte & bar',
        },
        {
          head: 'Vor- und Nachteile',
          prompt: 'Nennen Sie wichtige Vor- und Nachteile des Online-Einkaufens.',
          cue: 'Pro: Zeit sparen, Preise · Kontra: Müll, kleine Läden',
        },
        {
          head: 'Eigene Meinung & Abschluss',
          prompt: 'Sagen Sie Ihre Meinung, beenden Sie den Vortrag und danken Sie den Zuhörern.',
          cue: 'Mischung am besten · Dank · „Haben Sie noch Fragen?“',
        },
      ],
      partnerCues: [
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Wir kommen nun zu Teil zwei. Bitte stellen Sie uns Ihr Thema vor. Sie haben ungefähr drei Minuten Zeit.',
          en: 'We now move to Part 2. Please present your topic to us. You have about three minutes.',
          ne: 'अब हामी भाग २ मा आउँछौँ। कृपया आफ्नो विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
        },
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Sie dürfen gern auf Ihre Stichwörter schauen, aber sprechen Sie bitte möglichst frei. Wenn Sie bereit sind, können Sie beginnen.',
          en: 'You may glance at your keywords, but please speak as freely as possible. You may begin whenever you are ready.',
          ne: 'आफ्नो मुख्य शब्दको नोट हेर्न पाउनुहुन्छ, तर सकेसम्म आफैँ खुलेर बोल्नुहोस्। तयार भएपछि सुरु गर्नुहोस्।',
        },
      ],
      modelTurns: [
        {
          speaker: 'Folie 1',
          gender: 'female',
          de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Online einkaufen – praktisch oder ein Problem?“ sprechen. Zuerst erzähle ich von meinen eigenen Erfahrungen, danach berichte ich über die Situation in meinem Heimatland Nepal. Anschließend nenne ich Vor- und Nachteile und zum Schluss sage ich meine persönliche Meinung.',
          marks: [
            ['Ich möchte heute über das Thema', 'clue'],
            ['Zuerst erzähle ich', 'clue'],
            ['danach berichte ich über die Situation in meinem Heimatland Nepal.', 'answer'],
            ['Anschließend', 'clue'],
            ['zum Schluss', 'clue'],
          ],
        },
        {
          speaker: 'Folie 2',
          gender: 'female',
          de: 'Was meine eigenen Erfahrungen betrifft, kaufe ich Bücher – vor allem meine Deutschlehrbücher – sehr gern im Internet, weil ich sie dort schnell finde. Bei Schuhen oder Jacken gehe ich dagegen lieber direkt ins Geschäft, damit ich die Größe sofort anprobieren kann und nichts zurückschicken muss.',
          marks: [
            ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
            ['Deutschlehrbücher – sehr gern im Internet, weil', 'answer'],
            ['dagegen lieber direkt ins Geschäft, damit', 'answer'],
          ],
        },
        {
          speaker: 'Folie 3',
          gender: 'female',
          de: 'In meinem Heimatland Nepal hat sich das Einkaufen in den letzten Jahren stark verändert. In größeren Städten wie Kathmandu bestellen vor allem junge Leute häufig über Plattformen wie Daraz oder über Liefer-Apps, weil der Verkehr sehr voll ist. In kleineren Städten und für frisches Gemüse gehen die meisten Menschen jedoch weiterhin auf den lokalen Markt und bezahlen am liebsten bar.',
          marks: [
            ['In meinem Heimatland Nepal', 'clue'],
            ['In größeren Städten wie Kathmandu bestellen vor allem junge Leute häufig', 'answer'],
            ['auf den lokalen Markt und bezahlen am liebsten bar.', 'answer'],
          ],
        },
        {
          speaker: 'Folie 4',
          gender: 'female',
          de: 'Natürlich hat Online-Shopping sowohl Vorteile als auch Nachteile. Ein großer Vorteil ist, dass man rund um die Uhr bestellen, Zeit sparen und Preise leicht vergleichen kann. Andererseits entsteht durch die vielen Pakete sehr viel Verpackungsmüll, und kleine Läden in der Innenstadt verlieren leider immer mehr Kundinnen und Kunden.',
          marks: [
            ['sowohl Vorteile als auch Nachteile.', 'clue'],
            ['rund um die Uhr bestellen, Zeit sparen und Preise leicht vergleichen', 'answer'],
            ['Andererseits', 'clue'],
            ['sehr viel Verpackungsmüll, und kleine Läden', 'answer'],
          ],
        },
        {
          speaker: 'Folie 5',
          gender: 'female',
          de: 'Meiner Meinung nach ist eine gesunde Mischung am besten: Praktische Dinge wie Bücher oder Technik kaufe ich online, aber frische Lebensmittel und Kleidung lieber vor Ort, um lokale Geschäfte zu unterstützen. Damit komme ich zum Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
          marks: [
            ['Meiner Meinung nach ist eine gesunde Mischung am besten:', 'answer'],
            ['um lokale Geschäfte zu unterstützen.', 'clue'],
            ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Never write full sentences during the 15-minute prep — reading aloud kills your Fluency score! Glance at 3–4 keywords per slide, look at BOTH your partner and the examiners, and signal every slide cleanly ("Zuerst…", "In meinem Heimatland…", "Andererseits…").',
        ne: '१५ मिनेटको तयारीमा पूरै वाक्य नलेख्नुहोस् — कागज हेरेर पढ्दा अंक काटिन्छ! हरेक स्लाइडका ३–४ मुख्य शब्द मात्र हेरेर परीक्षक र साथी दुवैतिर आँखा जुधाउँदै बोल्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Budget ~35 sec / slide', ne: '१. हरेक स्लाइड ~३५ सेकेन्ड' },
          en: 'Five slides in ~3 minutes means 2–3 clear sentences per slide — never spend 2 full minutes on Folie 2 and rush the ending.',
          ne: '३ मिनेटमा ५ स्लाइड भनेको हरेक स्लाइडमा २–३ स्पष्ट वाक्य मात्र हो — सुरुमै धेरै समय नलगाउनुहोस्।',
        },
        {
          label: { en: '2. Make Nepal concrete', ne: '२. नेपालको उदाहरण ठोस बनाउनुहोस्' },
          en: 'On Folie 3, contrast city vs. smaller town in Nepal (e.g. Kathmandu apps vs. local markets). Examiners love real, specific examples.',
          ne: 'स्लाइड ३ मा नेपालको सहर (काठमाडौँको अनलाइन अर्डर) र स्थानीय बजारको ठोस तुलना गर्नुहोस् — यस्ता वास्तविक उदाहरणमा पूरा अंक आउँछ।',
        },
        {
          label: { en: '3. Memorize the 5 bridges', ne: '३. ५ जोड्ने वाक्य कण्ठ पार्नुहोस्' },
          en: 'Lock 5 transition openers ("Ich möchte heute…", "Was mich betrifft…", "In meinem Heimatland…", "Einerseits…", "Vielen Dank…") so you never freeze.',
          ne: '५ स्लाइड जोड्ने सुरुवाती वाक्य पहिल्यै पक्का राख्नुहोस् — बीचमा अड्किने डर नै हुँदैन।',
        },
      ],
    },

    // =========================================================================
    // SPRECHEN TEIL 3 · Feedback & Nachfragen (prepMin: 0 · live reaction)
    // =========================================================================
    {
      teil: 3,
      title: 'Feedback & Nachfragen',
      cardType: 'cards',
      prepMin: 0,
      speakMin: 2,
      modeLabel: {
        en: 'Feedback & Q&A · no prep',
        ne: 'प्रतिक्रिया र प्रश्नोत्तर · तयारी समय हुँदैन',
      },
      promptTitle: 'Rückmeldung geben und spontan auf Fragen reagieren',
      directionsDe:
        'Nach Ihrer Präsentation stellen Ihr Partner / Ihre Partnerin und die Prüfenden Fragen zu Ihrem Vortrag. Danach geben Sie eine kurze Rückmeldung zur Präsentation Ihres Partners und stellen mindestens eine passende Frage.',
      cards: [
        {
          head: '1. Partnerfrage beantworten',
          prompt: 'Antworten Sie konkret und freundlich auf eine Nachfrage zu Ihrem Nepal-Beispiel.',
          cue: '„Das ist eine gute Frage! Bei uns in Nepal …“',
        },
        {
          head: '2. Prüferfrage begründen',
          prompt: 'Beantworten Sie eine vertiefende Frage der Prüfenden mit einer klaren Idee.',
          cue: '„Ich denke, dass kleine Läden … könnten, weil …“',
        },
        {
          head: '3. Feedback + eigene Frage',
          prompt: 'Loben Sie ein konkretes Detail aus dem Partnervortrag und stellen Sie eine offene Frage.',
          cue: '„Besonders interessant fand ich … Mich würde noch interessieren, …“',
        },
      ],
      partnerCues: [
        {
          speaker: 'Partner (Lukas)',
          gender: 'male',
          de: 'Vielen Dank für deinen interessanten Vortrag! Mich würde noch interessieren: Bezahlen die Leute in Nepal beim Online-Shopping meistens per Karte oder lieber bar an der Tür?',
          en: 'Thanks for your interesting talk! I’d also like to know: when people shop online in Nepal, do they mostly pay by card or cash at the door?',
          ne: 'रोचक प्रस्तुतिको लागि धन्यवाद! मलाई अझै जान्न मन लाग्यो: नेपालमा अनलाइन किनमेल गर्दा मानिसहरू प्रायः कार्डले तिर्छन् कि ढोकामै नगद?',
        },
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Sie haben erwähnt, dass kleine Geschäfte unter dem Onlinehandel leiden. Was könnten diese kleinen Läden denn tun, um trotzdem Kunden zu behalten?',
          en: 'You mentioned that small shops suffer from online retail. What could those small shops do to still keep their customers?',
          ne: 'तपाईंले साना पसललाई अनलाइन व्यापारले असर गर्छ भन्नुभयो। ग्राहक जोगाइराख्न ती साना पसलले के गर्न सक्छन् होला?',
        },
        {
          speaker: 'Prüferin',
          gender: 'female',
          de: 'Danke! Ihr Partner hat gerade über das Thema „Sport im Alltag“ gesprochen. Geben Sie ihm bitte eine kurze Rückmeldung und stellen Sie ihm eine Frage.',
          en: 'Thank you! Your partner just presented on "Sport in everyday life". Please give him brief feedback and ask him a question.',
          ne: 'धन्यवाद! तपाईंको साथीले भर्खरै "दैनिक जीवनमा खेलकुद" विषयमा प्रस्तुति दिनुभयो। कृपया छोटो प्रतिक्रिया दिएर एउटा प्रश्न सोध्नुहोस्।',
        },
      ],
      modelTurns: [
        {
          speaker: 'Antwort 1',
          gender: 'female',
          de: 'Das ist eine sehr gute Frage! In Nepal bezahlen immer noch sehr viele Menschen lieber bar bei der Lieferung, weil sie das Paket zuerst sehen möchten. Aber in den letzten Jahren nutzen besonders junge Leute in Kathmandu auch häufig mobile Zahlungs-Apps wie eSewa.',
          marks: [
            ['Das ist eine sehr gute Frage!', 'clue'],
            ['lieber bar bei der Lieferung, weil sie das Paket zuerst sehen möchten.', 'answer'],
            ['mobile Zahlungs-Apps wie eSewa.', 'answer'],
          ],
        },
        {
          speaker: 'Antwort 2',
          gender: 'female',
          de: 'Ich glaube, kleine Geschäfte haben einen großen Vorteil, nämlich die persönliche Beratung. Wenn sie zusätzlich auch einen kleinen Online-Katalog oder eine Bestellung per WhatsApp anbieten, können sie sowohl Stammkunden als auch jüngere Käufer erreichen.',
          marks: [
            ['einen großen Vorteil, nämlich die persönliche Beratung.', 'answer'],
            ['Wenn sie zusätzlich', 'clue'],
            ['sowohl Stammkunden als auch jüngere Käufer erreichen.', 'answer'],
          ],
        },
        {
          speaker: 'Feedback',
          gender: 'female',
          de: 'Dein Vortrag zum Thema „Sport im Alltag“ hat mir sehr gut gefallen, weil du klar strukturiert gesprochen hast. Besonders interessant fand ich deinen Tipp, einfach jeden Tag eine Station früher auszusteigen und zu Fuß zu gehen. Mich würde noch interessieren: Machst du selbst lieber Sport allein oder zusammen in einem Verein?',
          marks: [
            ['hat mir sehr gut gefallen, weil du klar strukturiert gesprochen hast.', 'clue'],
            ['Besonders interessant fand ich deinen Tipp,', 'answer'],
            ['Mich würde noch interessieren:', 'clue'],
            ['Sport allein oder zusammen in einem Verein?', 'answer'],
          ],
        },
      ],
      examinerWatch: {
        en: 'Never give empty one-word feedback ("Dein Vortrag war gut"). Listen actively during your partner’s talk and jot ONE concrete phrase you liked so your feedback + follow-up question sound genuinely interactive.',
        ne: '"Dein Vortrag war gut" जस्तो खाली प्रतिक्रिया कहिल्यै नदिनुहोस्। साथी बोल्दै गर्दा उसले भनेको एउटा खास कुरा टिपिराख्नुहोस् र त्यही जोडेर प्रशंसा तथा प्रश्न सोध्नुहोस्।',
      },
      protocol: [
        {
          label: { en: '1. Take 1 note while listening', ne: '१. साथी बोल्दा १ कुरा टिप्नुहोस्' },
          en: 'While your partner presents Teil 2, write down ONE detail they mentioned — that gives you instant, authentic Teil 3 feedback.',
          ne: 'साथीले Teil 2 प्रस्तुत गर्दा उसले भनेको एउटा खास विवरण टिपिराख्नुहोस् — त्यहीबाट उत्कृष्ट प्रतिक्रिया बन्छ।',
        },
        {
          label: { en: '2. Buy 2 seconds naturally', ne: '२. स्वाभाविक रूपमा २ सेकेन्ड समय लिनुहोस्' },
          en: 'If a question surprises you, open calmly with "Das ist eine gute Frage!" or "Darüber habe ich auch nachgedacht…" — never go silent.',
          ne: 'अचानक गाह्रो प्रश्न आए "Das ist eine gute Frage!" भनेर शान्त रूपमा २ सेकेन्ड सोच्नुहोस् — कहिल्यै चुप नबस्नुहोस्।',
        },
        {
          label: { en: '3. Ask an open question', ne: '३. खुला प्रश्न सोध्नुहोस्' },
          en: 'Ask a "wie / warum / oder"-question ("Machst du lieber Sport allein oder im Verein?") so your partner can give a real answer.',
          ne: 'साथीलाई बोल्न सजिलो हुने गरी खुला वा विकल्प भएको प्रश्न सोध्नुहोस् — यसले तपाईंको Interaktion अंक बढाउँछ।',
        },
      ],
    },
  ],
}
