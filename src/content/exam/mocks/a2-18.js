// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 18)
// Theme: Bank, Versicherung & Verträge (Sparkasse-Termin, EC-Karte sperren, Handyvertrag im Shop, Mietkaution-Beratung, Bankfiliale-Infotafel, E-Mail an Krankenversicherung, Beratungsstellen-Anzeigen)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_18 = {
  id: 'a2-18',
  level: 'a2',
  title: 'Übungssatz 18 · Bank, Versicherung & Verträge',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 4 Teile · 20 Aufgaben (30 min + 3 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 30,
    transferMin: 3,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 1 · Radio & Durchsagen (2×, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Radio & Durchsagen',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange ist die Sparkasse am Hauptbahnhof am Donnerstag geöffnet?',
          options: [
            { key: 'a', label: 'a', text: 'Bis 16 Uhr.' },
            { key: 'b', label: 'b', text: 'Bis 18 Uhr.' },
            { key: 'c', label: 'c', text: 'Bis 13 Uhr.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Bergmann (Sparkasse Bremen-Mitte)',
                gender: 'female',
                de: 'Guten Tag, Frau Shrestha, hier spricht Frau Bergmann von der Sparkasse Bremen-Mitte. Wir freuen uns auf Ihren Termin am Freitag um 10 Uhr 30 zur Eröffnung Ihres kostenlosen Studentenkontos.',
                marks: [
                  ['Termin am Freitag um 10 Uhr 30 zur Eröffnung Ihres kostenlosen Studentenkontos', 'clue'],
                ],
              },
              {
                speaker: 'Frau Bergmann (Sparkasse Bremen-Mitte)',
                gender: 'female',
                de: 'Eine Kopie von Ihrem Reisepass haben wir ja schon per E-Mail erhalten, und Ihren Mietvertrag brauchen wir für das Konto nicht. Bringen Sie am Freitag bitte unbedingt noch Ihre aktuelle Studienbescheinigung im Original mit, damit das Konto für Sie gebührenfrei bleibt. Bis Freitag!',
                marks: [
                  ['Kopie von Ihrem Reisepass haben wir ja schon per E-Mail erhalten', 'trap'],
                  ['Ihren Mietvertrag brauchen wir für das Konto nicht.', 'trap'],
                  ['Bringen Sie am Freitag bitte unbedingt noch Ihre aktuelle Studienbescheinigung im Original mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Was muss Frau Shrestha am Freitag noch zu ihrem Termin bei der Sparkasse mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihren Mietvertrag.' },
                  { key: 'b', label: 'b', text: 'Eine Kopie vom Reisepass.' },
                  { key: 'c', label: 'c', text: 'Ihre Studienbescheinigung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Dokumenten-Ausschluss-Falle („schon erhalten“ / „nicht“)',
                  en: 'Already-sent & not-needed document trap',
                  ne: 'पहिल्यै पठाइसकेको र नचाहिने कागजको जाल',
                },
                evidence: 'Bringen Sie am Freitag bitte unbedingt noch Ihre aktuelle Studienbescheinigung im Original mit, damit das Konto für Sie gebührenfrei bleibt.',
                explain: {
                  en: 'The bank already received her passport copy by email and does not need her rental contract. She must bring her current student enrollment certificate ("Studienbescheinigung") in original (c).',
                  ne: 'बैंकले पासपोर्टको प्रति इमेलबाट पहिल्यै पाइसक्यो र भाडा सम्झौता चाहिँदैन। खाता निःशुल्क राख्न उनले हालको विद्यार्थी प्रमाणपत्र ("Studienbescheinigung") सँगै लैजानुपर्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Telefonansage Nordbank Bremen',
                gender: 'male',
                de: 'Willkommen beim Telefon-Service der Nordbank Bremen. Damit wir Sie schnell mit dem richtigen Team verbinden können, wählen Sie bitte eine Taste auf Ihrem Telefon.',
                marks: [
                  ['Telefon-Service der Nordbank Bremen', 'clue'],
                ],
              },
              {
                speaker: 'Telefonansage Nordbank Bremen',
                gender: 'male',
                de: 'Für Fragen zu Ihrem Kontostand oder zu einer neuen Geheimzahl drücken Sie bitte die Taste 1. Möchten Sie einen Beratungstermin für ein Sparkonto oder ein Mietkautionskonto vereinbaren, drücken Sie bitte die Taste 2. Haben Sie Ihre EC-Karte verloren und möchten sie sofort sperren lassen, drücken Sie bitte direkt die Taste 3.',
                marks: [
                  ['Kontostand oder zu einer neuen Geheimzahl drücken Sie bitte die Taste 1.', 'trap'],
                  ['Beratungstermin für ein Sparkonto oder ein Mietkautionskonto vereinbaren, drücken Sie bitte die Taste 2.', 'trap'],
                  ['Haben Sie Ihre EC-Karte verloren und möchten sie sofort sperren lassen, drücken Sie bitte direkt die Taste 3.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welche Taste müssen Anrufer drücken, wenn sie ihre EC-Karte sperren lassen wollen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Taste 3.' },
                  { key: 'b', label: 'b', text: 'Die Taste 1.' },
                  { key: 'c', label: 'c', text: 'Die Taste 2.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Telefonmenü-Verwechslungs-Falle (Taste 1 / 2 / 3)',
                  en: 'Phone-menu key swap trap (1 / 2 / 3)',
                  ne: 'फोन मेनुको बटन झुक्किने जाल (१ / २ / ३)',
                },
                evidence: 'Haben Sie Ihre EC-Karte verloren und möchten sie sofort sperren lassen, drücken Sie bitte direkt die Taste 3.',
                explain: {
                  en: 'Key 1 is for account balance or a new PIN, and Key 2 is for savings or deposit appointments. To block a lost debit card ("EC-Karte sperren"), callers must press Key 3 (a).',
                  ne: 'बटन १ खाताको ब्यालेन्स वा पिनका लागि हो र बटन २ बचत वा धरौटी खाताको समय लिन हो। हराएको EC-कार्ड तुरुन्तै ब्लक गर्न बटन ३ थिच्नुपर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Durchsage Handyshop NordFunk',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden im Handyshop NordFunk, entdecken Sie nur heute unsere Herbst-Aktion für neue Mobilfunk-Tarife!',
                marks: [
                  ['Handyshop NordFunk', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage Handyshop NordFunk',
                gender: 'female',
                de: 'Unser beliebter Tarif mit 20 Gigabyte Datenvolumen kostet normalerweise 19 Euro im Monat, und unser großer Familien-Tarif kostet 35 Euro. Doch nur heute bekommen alle Neukundinnen und Neukunden mit Studentenausweis den 20-Gigabyte-Tarif für unglaubliche 12 Euro im Monat – und wir schenken Ihnen sogar die Anschlussgebühr!',
                marks: [
                  ['kostet normalerweise 19 Euro im Monat', 'trap'],
                  ['Familien-Tarif kostet 35 Euro.', 'trap'],
                  ['den 20-Gigabyte-Tarif für unglaubliche 12 Euro im Monat', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel kostet der Handyvertrag mit 20 Gigabyte heute im Sonderangebot?',
                options: [
                  { key: 'a', label: 'a', text: '19 Euro im Monat.' },
                  { key: 'b', label: 'b', text: '12 Euro im Monat.' },
                  { key: 'c', label: 'c', text: '35 Euro im Monat.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Dreifach-Preis-Falle (Normalpreis vs. Aktion)',
                  en: 'Three-price promotion trap',
                  ne: 'तीनवटा दरबीचको छुट जाल',
                },
                evidence: 'Doch nur heute bekommen alle Neukundinnen und Neukunden mit Studentenausweis den 20-Gigabyte-Tarif für unglaubliche 12 Euro im Monat',
                explain: {
                  en: '19 euros is the usual monthly price and 35 euros is the family plan. During today’s special student offer, the 20 GB plan costs only 12 euros per month (b).',
                  ne: '१९ युरो सामान्य मासिक शुल्क हो र ३५ युरो पारिवारिक प्याकेजको मूल्य हो। आजको विशेष विद्यार्थी छुटमा २० जीबी प्याकेज महिनामा १२ युरो मात्र पर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Guten Morgen bei Radio Bremen Aktuell – Zeit für unseren täglichen Tipp für alle, die gerade eine neue Wohnung oder ein Zimmer suchen und eine Mietkaution zahlen müssen!',
                marks: [
                  ['Mietkaution zahlen müssen', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Viele glauben, dass man beim Einzug sofort vier Monatsmieten auf einmal in bar übergeben muss. Das stimmt aber nicht! Nach deutschem Gesetz darf die Kaution höchstens drei Monatsmieten ohne Nebenkosten betragen – und ganz wichtig: Sie haben das Recht, die Mietkaution bequem in drei monatlichen Raten zu bezahlen.',
                marks: [
                  ['sofort vier Monatsmieten auf einmal in bar übergeben muss. Das stimmt aber nicht!', 'trap'],
                  ['Sie haben das Recht, die Mietkaution bequem in drei monatlichen Raten zu bezahlen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wie dürfen Mieterinnen und Mieter die Mietkaution laut Radiotipp bezahlen?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur in bar beim Einzug.' },
                  { key: 'b', label: 'b', text: 'Sofort als vier Monatsmieten zusammen.' },
                  { key: 'c', label: 'c', text: 'In drei monatlichen Raten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Irrtums-Korrektur („Viele glauben ... Das stimmt aber nicht!“)',
                  en: 'Myth-busting payment rule trap',
                  ne: 'गलत धारणा सच्याउने नियमको जाल',
                },
                evidence: 'Sie haben das Recht, die Mietkaution bequem in drei monatlichen Raten zu bezahlen.',
                explain: {
                  en: 'The radio host corrects the myth about paying four rents in cash at move-in: tenants have the legal right to pay the deposit in three monthly installments ("in drei monatlichen Raten", c).',
                  ne: 'रेडियो प्रस्तोताले सर्ने दिनमै चार महिनाको भाडा नगद दिनुपर्छ भन्ने धारणा गलत भएको बताउँछन्: भाडावालले धरौटी तीन मासिक किस्तामा तिर्न पाउँछन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Herr Krüger (Krankenkasse Nord)',
                gender: 'male',
                de: 'Guten Tag, Herr Demir, hier ist Thomas Krüger von der Krankenkasse Nord in Bremen. Ihre neue Mitgliedsbescheinigung für Ihren Arbeitgeber liegt jetzt fertig bei uns bereit.',
                marks: [
                  ['Mitgliedsbescheinigung für Ihren Arbeitgeber liegt jetzt fertig', 'clue'],
                ],
              },
              {
                speaker: 'Herr Krüger (Krankenkasse Nord)',
                gender: 'male',
                de: 'Bitte denken Sie an unsere geänderten Öffnungszeiten diese Woche: Am Montag bleibt unser Büro wegen einer internen Schulung den ganzen Tag geschlossen, und am Mittwoch machen wir schon mittags um 12 Uhr 30 zu. Kommen Sie aber gern am Dienstag zu uns – da sind wir auch nachmittags bis 17 Uhr 30 für Sie da!',
                marks: [
                  ['Am Montag bleibt unser Büro wegen einer internen Schulung den ganzen Tag geschlossen', 'trap'],
                  ['am Mittwoch machen wir schon mittags um 12 Uhr 30 zu.', 'trap'],
                  ['Kommen Sie aber gern am Dienstag zu uns – da sind wir auch nachmittags bis 17 Uhr 30 für Sie da!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wann kann Herr Demir am Nachmittag bei der Krankenkasse Nord vorbeikommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Dienstag.' },
                  { key: 'b', label: 'b', text: 'Am Montag.' },
                  { key: 'c', label: 'c', text: 'Am Mittwoch.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Öffnungszeiten- & Tageszeit-Falle',
                  en: 'Closed-day vs. afternoon-hours trap',
                  ne: 'बन्द दिन र दिउँसो खुल्ने दिनको जाल',
                },
                evidence: 'Kommen Sie aber gern am Dienstag zu uns – da sind wir auch nachmittags bis 17 Uhr 30 für Sie da!',
                explain: {
                  en: 'Monday is closed all day for training and Wednesday closes at 12:30. Only Tuesday has afternoon hours until 17:30 (a).',
                  ne: 'सोमबार तालिमको कारण पूरै दिन बन्द छ र बुधबार १२:३० मै बन्द हुन्छ। मङ्गलबार मात्र दिउँसो १७:३० सम्म खुला रहन्छ (a)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 2 · Zusammenhängendes Gespräch (1×, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Zusammenhängendes Gespräch',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch zwischen Jonas und Lakshmi. Sie hören den Text einmal. Was erledigen die Freunde diese Woche rund um Bank, Verträge und Versicherungen? Wählen Sie für die Aufgaben 6 bis 10 die passende Erledigung: a bis g. Eine Erledigung passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Jonas',
          options: [
            { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
            { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
            { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
            { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
            { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
            { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
            { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hi Lakshmi! Hast du heute Nachmittag Lust auf einen Spaziergang an der Weser? Ich muss vorher nur kurz in den Handyshop NordFunk und einen günstigeren Handyvertrag abschließen.',
                marks: [
                  ['in den Handyshop NordFunk und einen günstigeren Handyvertrag abschließen', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, sehr gern, aber erst gegen fünf Uhr! Ich muss heute nach dem Kurs selbst noch etwas Wichtiges erledigen.',
                marks: [
                  ['selbst noch etwas Wichtiges erledigen', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Lass mich raten: Nach deinem Umzug musst du heute endlich deinen alten Stromvertrag online kündigen, oder?',
                marks: [
                  ['deinen alten Stromvertrag online kündigen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, den Stromvertrag habe ich zum Glück schon letzten Monat gekündigt! Heute gehe ich zur Krankenkasse Nord und melde dort meine neue Adresse, damit sie mir eine neue Gesundheitskarte schicken.',
                marks: [
                  ['Stromvertrag habe ich zum Glück schon letzten Monat gekündigt', 'trap'],
                  ['melde dort meine neue Adresse', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Gute Idee, das vergisst man beim Umzug leicht! Und was macht eigentlich deine Mitbewohnerin Clara heute? Sie sah vorhin ziemlich nervös aus – muss sie ihre EC-Karte sperren lassen?',
                marks: [
                  ['Clara', 'clue'],
                  ['muss sie ihre EC-Karte sperren lassen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, ihre Karte ist zum Glück sicher in ihrem Geldbeutel! Clara war nur aufgeregt, weil sie heute Nachmittag ihren ersten Termin hat: Sie eröffnet ein kostenloses Studentenkonto bei der Sparkasse.',
                marks: [
                  ['ihre Karte ist zum Glück sicher', 'trap'],
                  ['Sie eröffnet ein kostenloses Studentenkonto bei der Sparkasse.', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Super, da spart sie jeden Monat Kontogebühren! Aber warte mal – wen habe ich denn vorhin am Telefon mit der Bank sprechen hören? War das Emre? Geht er nicht heute zur Beratung wegen seiner Mietkaution?',
                marks: [
                  ['Emre', 'clue'],
                  ['Beratung wegen seiner Mietkaution?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, mit seiner Kaution ist alles in Ordnung. Der Arme hat gestern Abend im Fitnessstudio sein Portemonnaie verloren – deshalb ruft Emre heute die Hotline an und lässt seine verlorene EC-Karte sperren.',
                marks: [
                  ['mit seiner Kaution ist alles in Ordnung', 'trap'],
                  ['lässt seine verlorene EC-Karte sperren.', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Oh je, wie ärgerlich! Und Hannah aus unserem Kurs – sie wollte doch diese Woche eine private Haftpflichtversicherung vergleichen, stimmt das?',
                marks: [
                  ['Hannah', 'clue'],
                  ['eine private Haftpflichtversicherung vergleichen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Eine Haftpflichtversicherung hat Hannah schon seit letztem Jahr. Sie hat gerade Streit mit ihrem alten Vermieter und lässt sich heute im Mieterverein wegen der Mietkaution beraten. Aber unser Freund Lukas ist gerade frisch in eine WG gezogen – er vergleicht heute Nachmittag verschiedene Angebote für eine private Haftpflichtversicherung.',
                marks: [
                  ['lässt sich heute im Mieterverein wegen der Mietkaution beraten.', 'answer'],
                  ['Lukas', 'clue'],
                  ['vergleicht heute Nachmittag verschiedene Angebote für eine private Haftpflichtversicherung.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
                  { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
                  { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
                  { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
                  { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
                  { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schon-erledigt-Falle (Stromvertrag letzten Monat)',
                  en: 'Already-finished-last-month trap',
                  ne: 'अघिल्लो महिना नै सकिसकेको कामको जाल',
                },
                evidence: 'Heute gehe ich zur Krankenkasse Nord und melde dort meine neue Adresse, damit sie mir eine neue Gesundheitskarte schicken.',
                explain: {
                  en: 'Jonas guesses cancelling an electricity contract (g), but Lakshmi already did that last month. Today she is reporting her new address to her health insurance (e).',
                  ne: 'योनासले बिजुलीको सम्झौता रद्द गर्ने (g) होला भन्छन्, तर लक्ष्मीले त्यो अघिल्लो महिना नै गरिसकिन्। आज उनी स्वास्थ्य बीमा कार्यालयमा नयाँ ठेगाना टिपाउन जाँदै छिन् (e)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Clara',
                options: [
                  { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
                  { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
                  { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
                  { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
                  { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
                  { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Falsche-Vermutung-Falle (Karte sicher vs. neues Konto)',
                  en: 'Wrong-guess correction trap',
                  ne: 'गलत अनुमान सच्याइने जाल',
                },
                evidence: 'Sie eröffnet ein kostenloses Studentenkonto bei der Sparkasse.',
                explain: {
                  en: 'Jonas asks if Clara has to block her card (a), but her card is safe — she is opening a free student account at the Sparkasse today (b).',
                  ne: 'योनासले क्लाराले कार्ड ब्लक गर्नुपर्ने हो कि (a) भनेर सोध्छन्, तर उनको कार्ड सुरक्षित छ — उनी आज स्पारकासेमा निःशुल्क विद्यार्थी खाता खोल्दै छिन् (b)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Emre',
                options: [
                  { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
                  { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
                  { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
                  { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
                  { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
                  { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Personen-Tausch-Falle (Kaution vs. verlorene Karte)',
                  en: 'Person-task swap trap (deposit vs. lost card)',
                  ne: 'मान्छे र काम साटिने जाल (धरौटी बनाम हराएको कार्ड)',
                },
                evidence: 'deshalb ruft Emre heute die Hotline an und lässt seine verlorene EC-Karte sperren.',
                explain: {
                  en: 'Emre’s deposit is fine; he lost his wallet at the gym and is calling the hotline to block his lost debit card (a).',
                  ne: 'एम्रेको धरौटीमा कुनै समस्या छैन; हिजो जिममा वालेट हराएकाले आज उनी हराएको EC-कार्ड ब्लक गराउँदै छन् (a)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Hannah',
                options: [
                  { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
                  { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
                  { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
                  { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
                  { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
                  { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Bereits-vorhanden-Falle (Versicherung seit letztem Jahr)',
                  en: 'Already-has-insurance trap',
                  ne: 'अघिल्लो वर्ष नै बीमा गरिसकेको जाल',
                },
                evidence: 'Sie hat gerade Streit mit ihrem alten Vermieter und lässt sich heute im Mieterverein wegen der Mietkaution beraten.',
                explain: {
                  en: 'Hannah has had liability insurance since last year (f). Today she is getting advice at the tenants’ association about her rental deposit (d).',
                  ne: 'हानासँग अघिल्लो वर्षदेखि नै दायित्व बीमा छ (f)। आज उनी पुरानो घरबेटीसँगको विवादले भाडा धरौटीबारे सल्लाह लिन जाँदै छिन् (d)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Lukas',
                options: [
                  { key: 'a', label: 'a', text: 'Die verlorene EC-Karte sperren lassen' },
                  { key: 'b', label: 'b', text: 'Ein kostenloses Studentenkonto bei der Sparkasse eröffnen' },
                  { key: 'c', label: 'c', text: 'Einen günstigeren Handyvertrag im Shop abschließen' },
                  { key: 'd', label: 'd', text: 'Sich wegen der Mietkaution beraten lassen' },
                  { key: 'e', label: 'e', text: 'Die neue Adresse bei der Krankenversicherung melden' },
                  { key: 'f', label: 'f', text: 'Eine private Haftpflichtversicherung vergleichen' },
                  { key: 'g', label: 'g', text: 'Einen alten Stromvertrag online kündigen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Schluss-Info im letzten Satz',
                  en: 'Final-sentence task reveal',
                  ne: 'अन्तिम वाक्यमा आउने कामको जानकारी',
                },
                evidence: 'Aber unser Freund Lukas ist gerade frisch in eine WG gezogen – er vergleicht heute Nachmittag verschiedene Angebote für eine private Haftpflichtversicherung.',
                explain: {
                  en: 'In the final sentence, Lakshmi mentions that Lukas just moved into a shared flat and is comparing offers for private liability insurance this afternoon (f).',
                  ne: 'अन्तिम वाक्यमा लक्ष्मीले लुकास भर्खरै नयाँ WG मा सरेकाले आज दिउँसो निजी दायित्व बीमाका विकल्पहरू दाँजिरहेको बताउँछिन् (f)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 3 · Fünf Einzelgespräche (1×, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'Fünf Einzelgespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung: a, b oder c.',
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag! Ich suche einen neuen Handytarif, weil ich viel unterwegs bin und oft per Internet mit meiner Familie telefoniere. Ein neues Handy brauche ich nicht.',
                marks: [
                  ['neuen Handytarif', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer (NordFunk)',
                gender: 'male',
                de: 'Gern! Am günstigsten ist unsere Prepaid-Karte für 9 Euro im Monat – da sind allerdings nur 3 Gigabyte Internet dabei.',
                marks: [
                  ['Prepaid-Karte für 9 Euro im Monat – da sind allerdings nur 3 Gigabyte', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Hm, 3 Gigabyte sind für Videoanrufe leider viel zu wenig. Was haben Sie denn mit mehr Daten?',
                marks: [
                  ['viel zu wenig', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer (NordFunk)',
                gender: 'male',
                de: 'Dann passt unser Smart-Tarif für 15 Euro im Monat mit 15 Gigabyte und monatlicher Kündigung. Oder der Profi-Tarif für 29 Euro mit unbegrenztem Internet, aber mit zwei Jahren fester Laufzeit.',
                marks: [
                  ['Smart-Tarif für 15 Euro im Monat mit 15 Gigabyte und monatlicher Kündigung.', 'answer'],
                  ['Profi-Tarif für 29 Euro', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Zwei Jahre sind mir zu lang, und 15 Gigabyte reichen mir völlig. Ich nehme den Tarif für 15 Euro im Monat, bitte!',
                marks: [
                  ['Ich nehme den Tarif für 15 Euro im Monat, bitte!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welchen Handytarif wählt Lakshmi im Shop?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Prepaid-Karte für 9 Euro.' },
                  { key: 'b', label: 'b', text: 'Den Tarif für 15 Euro im Monat.' },
                  { key: 'c', label: 'c', text: 'Den Vertrag für 29 Euro mit zwei Jahren Laufzeit.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Drei-Tarife-Abwägung (Daten & Laufzeit)',
                  en: 'Three-plan data & contract-length trap',
                  ne: 'तीनवटा मोबाइल प्याकेज छनोटको जाल',
                },
                evidence: 'Ich nehme den Tarif für 15 Euro im Monat, bitte!',
                explain: {
                  en: '3 GB on the 9 € prepaid card is too little for video calls, and two years on the 29 € contract is too long. Lakshmi picks the 15 € monthly plan (b).',
                  ne: '९ युरोको प्रिपेडमा ३ जीबी धेरै कम हुन्छ र २९ युरोको दुई वर्षे अवधि धेरै लामो लाग्छ। लक्ष्मीले महिनामा १५ युरो पर्ने प्याकेज रोजिन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Karten-Service der Sparkasse Bremen, guten Tag! Wie kann ich Ihnen helfen?',
                marks: [
                  ['Karten-Service der Sparkasse Bremen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Guten Tag, hier ist Martin Seidel. Ich habe gerade meine EC-Karte in der Straßenbahn verloren und möchte sie sofort sperren lassen.',
                marks: [
                  ['EC-Karte in der Straßenbahn verloren', 'clue'],
                ],
              },
              {
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Kein Problem, Herr Seidel, ich habe Ihre alte Karte jetzt gesperrt und direkt eine neue bestellt.',
                marks: [
                  ['alte Karte jetzt gesperrt', 'clue'],
                ],
              },
              {
                speaker: 'Herr Seidel',
                gender: 'male',
                de: 'Vielen Dank! Muss ich die neue Karte morgen in der Hauptfiliale abholen oder bringt sie heute Abend ein Kurier?',
                marks: [
                  ['morgen in der Hauptfiliale abholen oder bringt sie heute Abend ein Kurier?', 'trap'],
                ],
              },
              {
                speaker: 'Bankmitarbeiterin',
                gender: 'female',
                de: 'Weder noch, Herr Seidel! Ersatzkarten werden nicht in der Filiale ausgegeben und auch nicht per Kurier geliefert. Ihre neue EC-Karte kommt ganz bequem in ungefähr vier Werktagen per Post zu Ihnen nach Hause.',
                marks: [
                  ['nicht in der Filiale ausgegeben und auch nicht per Kurier geliefert.', 'trap'],
                  ['Ihre neue EC-Karte kommt ganz bequem in ungefähr vier Werktagen per Post zu Ihnen nach Hause.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie bekommt Herr Seidel seine neue EC-Karte?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie kommt in wenigen Tagen per Post nach Hause.' },
                  { key: 'b', label: 'b', text: 'Er muss sie morgen in der Hauptfiliale abholen.' },
                  { key: 'c', label: 'c', text: 'Ein Kurier bringt sie noch heute Abend.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Doppel-Ablehnung („Weder noch ... per Post“)',
                  en: '"Neither ... nor" delivery correction trap',
                  ne: 'दुवै अनुमान अस्वीकार गर्ने ("Weder noch") जाल',
                },
                evidence: 'Ihre neue EC-Karte kommt ganz bequem in ungefähr vier Werktagen per Post zu Ihnen nach Hause.',
                explain: {
                  en: 'The bank worker rejects both branch pickup and same-day courier ("Weder noch") and explains the replacement debit card arrives at home by post in about four working days (a).',
                  ne: 'बैंक कर्मचारीले शाखामा लिन आउने र कुरियर दुवै होइन ("Weder noch") भनी नयाँ EC-कार्ड करिब चार कार्यदिनभित्र हुलाकमार्फत घरमै आउने बताउँछिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Samira',
                gender: 'female',
                de: 'Guten Tag! Ich ziehe nächsten Monat in eine neue Wohnung und soll 900 Euro Mietkaution zahlen. Darf ich das Geld einfach auf meinem eigenen Girokonto liegen lassen?',
                marks: [
                  ['900 Euro Mietkaution zahlen', 'clue'],
                  ['auf meinem eigenen Girokonto liegen lassen?', 'trap'],
                ],
              },
              {
                speaker: 'Berater (Mieterverein)',
                gender: 'male',
                de: 'Nein, das geht leider nicht, denn der Vermieter braucht die Sicherheit. Sie sollten das Geld aber auch niemals einfach so in bar ohne Quittung beim Vermieter zu Hause abgeben.',
                marks: [
                  ['niemals einfach so in bar ohne Quittung', 'trap'],
                ],
              },
              {
                speaker: 'Samira',
                gender: 'female',
                de: 'Und was macht der Vermieter dann mit dem Geld, wenn ich es ihm überwiesen habe? Bleibt es auf seinem normalen Privatkonto?',
                marks: [
                  ['auf seinem normalen Privatkonto?', 'trap'],
                ],
              },
              {
                speaker: 'Berater (Mieterverein)',
                gender: 'male',
                de: 'Auf keinen Fall! Der Vermieter ist gesetzlich verpflichtet, die Kaution getrennt von seinem eigenen Vermögen auf ein eigenes Kautionskonto zu legen. Lassen Sie sich dafür unbedingt eine schriftliche Bestätigung geben!',
                marks: [
                  ['Auf keinen Fall!', 'trap'],
                  ['die Kaution getrennt von seinem eigenen Vermögen auf ein eigenes Kautionskonto zu legen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was muss der Vermieter laut Berater mit der Mietkaution machen?',
                options: [
                  { key: 'a', label: 'a', text: 'Er darf das Geld einfach auf seinem privaten Girokonto lassen.' },
                  { key: 'b', label: 'b', text: 'Er soll das Geld in bar zu Hause aufbewahren.' },
                  { key: 'c', label: 'c', text: 'Er muss das Geld auf ein eigenes Kautionskonto legen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kontotyp-Falle (Privatkonto vs. Kautionskonto)',
                  en: 'Private account vs. separate deposit account trap',
                  ne: 'व्यक्तिगत खाता र छुट्टै धरौटी खाताको जाल',
                },
                evidence: 'Der Vermieter ist gesetzlich verpflichtet, die Kaution getrennt von seinem eigenen Vermögen auf ein eigenes Kautionskonto zu legen.',
                explain: {
                  en: 'The advisor strongly rejects cash at home and the landlord’s private account ("Auf keinen Fall!"): by law, the landlord must put the deposit into a separate deposit account ("ein eigenes Kautionskonto", c).',
                  ne: 'सल्लाहकारले घरमा नगद राख्ने वा व्यक्तिगत खातामा हाल्ने दुवै नियमविरुद्ध हो भनी घरबेटीले धरौटी रकम छुट्टै धरौटी खाता ("eigenes Kautionskonto") मा राख्नैपर्छ भन्छन् (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Hallo Frau Albrecht! Ich habe nächste Woche einen Termin für eine professionelle Zahnreinigung. Mein Zahnarzt verlangt dafür 110 Euro. Bezahlt die Krankenkasse Nord den ganzen Betrag?',
                marks: [
                  ['professionelle Zahnreinigung', 'clue'],
                  ['110 Euro. Bezahlt die Krankenkasse Nord den ganzen Betrag?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Albrecht (Krankenkasse Nord)',
                gender: 'female',
                de: 'Hallo Herr Meyer! Die vollen 110 Euro können wir leider nicht übernehmen, weil die Zahnreinigung eine Zusatzleistung ist.',
                marks: [
                  ['Die vollen 110 Euro können wir leider nicht übernehmen', 'trap'],
                ],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Schade! Bekomme ich denn wenigstens einen kleinen Zuschuss – vielleicht 20 Euro?',
                marks: [
                  ['vielleicht 20 Euro?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Albrecht (Krankenkasse Nord)',
                gender: 'female',
                de: 'Sogar deutlich mehr! Mit unserem Gesundheitsbonus zahlen wir Ihnen für eine professionelle Zahnreinigung bis zu 60 Euro im Jahr zurück. Laden Sie nach dem Termin einfach die Rechnung in unserer App hoch.',
                marks: [
                  ['zahlen wir Ihnen für eine professionelle Zahnreinigung bis zu 60 Euro im Jahr zurück.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie viel bezahlt die Krankenkasse Nord pro Jahr für eine professionelle Zahnreinigung?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis zu 60 Euro.' },
                  { key: 'b', label: 'b', text: 'Nur 20 Euro.' },
                  { key: 'c', label: 'c', text: 'Die vollen 110 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Betrags-Korrektur-Falle (110 € / 20 € / 60 €)',
                  en: 'Three-amount reimbursement trap (110 € / 20 € / 60 €)',
                  ne: 'तीनवटा रकमबीचको जाल (११० / २० / ६० युरो)',
                },
                evidence: 'Mit unserem Gesundheitsbonus zahlen wir Ihnen für eine professionelle Zahnreinigung bis zu 60 Euro im Jahr zurück.',
                explain: {
                  en: 'They do not cover the full 110 euros, and Nils’s guess of 20 euros is too low. Frau Albrecht says the insurance reimburses up to 60 euros per year (a).',
                  ne: 'बीमाले पूरै ११० युरो तिर्दैन र निल्सको २० युरोको अनुमान पनि कम भयो। फ्राउ आल्ब्रेख्तले वर्षमा ६० युरोसम्म फिर्ता पाइने बताउँछिन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Lakshmi, unser Internet in der WG ist schon wieder so langsam und viel zu teuer! Ich will den alten Vertrag endlich kündigen. Soll ich heute Nachmittag bei der Hotline anrufen?',
                marks: [
                  ['alten Vertrag endlich kündigen', 'clue'],
                  ['bei der Hotline anrufen?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Am Telefon wartet man ewig, und dann hat man gar keinen schriftlichen Beweis für die Kündigung.',
                marks: [
                  ['gar keinen schriftlichen Beweis', 'trap'],
                ],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Stimmt! Dann drucke ich lieber heute Abend einen Brief aus und schicke ihn morgen bei der Post per Einschreiben.',
                marks: [
                  ['schicke ihn morgen bei der Post per Einschreiben.', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das Porto kannst du dir sparen! Schau mal hier auf der Internetseite vom Anbieter ganz unten: Dort gibt es den gesetzlichen Kündigungsbutton. Wir kündigen einfach direkt über diesen Knopf auf der Internetseite und bekommen sofort eine Bestätigung per E-Mail!',
                marks: [
                  ['Das Porto kannst du dir sparen!', 'trap'],
                  ['Wir kündigen einfach direkt über diesen Knopf auf der Internetseite und bekommen sofort eine Bestätigung per E-Mail!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wie wollen Clara und Lakshmi ihren alten Internetvertrag kündigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Per Telefon bei der Kundenhotline.' },
                  { key: 'b', label: 'b', text: 'Mit einem Brief per Einschreiben.' },
                  { key: 'c', label: 'c', text: 'Direkt über den Knopf auf der Internetseite.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Späte-Lösungs-Falle (Telefon → Brief → Website-Button)',
                  en: 'Two rejected methods before final online solution',
                  ne: 'दुई तरिका अस्वीकार गरी अन्तिम अनलाइन उपाय रोजिने जाल',
                },
                evidence: 'Wir kündigen einfach direkt über diesen Knopf auf der Internetseite und bekommen sofort eine Bestätigung per E-Mail!',
                explain: {
                  en: 'They reject calling the hotline (no written proof) and sending a registered letter (unnecessary postage). Instead, they use the cancel button right on the provider’s website (c).',
                  ne: 'फोन गर्दा लिखित प्रमाण नहुने र हुलाकबाट चिठी पठाउँदा खर्च लाग्ने भएकाले उनीहरूले वेबसाइटको "Kündigungsbutton" बाटै सिधै रद्द गर्ने निर्णय गरे (c)।',
                },
              },
            ],
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // HÖREN TEIL 4 · Radiointerview (2×, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Radiointerview mit Frau Hoffmann von der Verbraucherzentrale Bremen zum Thema Bank, Versicherungen und Verträge. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Frau Hoffmann arbeitet seit acht Jahren als Beraterin bei der Verbraucherzentrale Bremen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Radiointerview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Willkommen bei Radio Bremen Aktuell! Heute ist Frau Hoffmann bei mir im Studio. Sie beraten seit acht Jahren junge Menschen und Neuzugezogene bei der Verbraucherzentrale Bremen. Hand aufs Herz: Braucht man in Deutschland wirklich gleich fünf oder sechs verschiedene Versicherungen?',
                marks: [
                  ['seit acht Jahren', 'clue'],
                  ['gleich fünf oder sechs verschiedene Versicherungen?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Hoffmann',
                gender: 'female',
                de: 'Guten Tag! Viele Leute haben am Anfang Angst und schließen viel zu viele teure Verträge ab. Aber das stimmt gar nicht: Für den Alltag braucht man eigentlich nur zwei wirklich wichtige Versicherungen – erstens die gesetzliche Krankenversicherung und zweitens eine private Haftpflichtversicherung.',
                marks: [
                  ['Aber das stimmt gar nicht:', 'trap'],
                  ['braucht man eigentlich nur zwei wirklich wichtige Versicherungen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Über die Krankenversicherung wissen die meisten Bescheid, weil sie Pflicht ist. Aber wofür genau ist denn diese private Haftpflichtversicherung so wichtig?',
                marks: [
                  ['wofür genau ist denn diese private Haftpflichtversicherung so wichtig?', 'clue'],
                ],
              },
              {
                speaker: 'Frau Hoffmann',
                gender: 'female',
                de: 'Stellen Sie sich vor, Sie lassen aus Versehen den teuren Laptop eines Freundes fallen oder beschädigen den Boden in Ihrer Mietwohnung. Genau für solche Missgeschicke zahlt die private Haftpflichtversicherung den Schaden – und sie kostet oft nur ungefähr 50 Euro im ganzen Jahr!',
                marks: [
                  ['Sie lassen aus Versehen den teuren Laptop eines Freundes fallen oder beschädigen den Boden in Ihrer Mietwohnung. Genau für solche Missgeschicke zahlt die private Haftpflichtversicherung den Schaden', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das lohnt sich wirklich! Kommen wir zum Thema Bank: Viele Hörerinnen und Hörer schreiben uns, dass ein Girokonto heute auch für Studierende immer mindestens acht Euro im Monat kostet. Stimmt das?',
                marks: [
                  ['immer mindestens acht Euro im Monat kostet.', 'trap'],
                ],
              },
              {
                speaker: 'Frau Hoffmann',
                gender: 'female',
                de: 'Nein, das stimmt zum Glück nicht! Viele Sparkassen und Direktbanken bieten für Studierende und Auszubildende bis 25 oder 27 Jahre weiterhin ein komplett kostenloses Girokonto an. Man muss nur einmal im Jahr seine Studienbescheinigung einreichen.',
                marks: [
                  ['Nein, das stimmt zum Glück nicht!', 'trap'],
                  ['bieten für Studierende und Auszubildende bis 25 oder 27 Jahre weiterhin ein komplett kostenloses Girokonto an.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und was ist mit Handy- oder Fitnessstudio-Verträgen? Früher war man ja sofort wieder ein ganzes Jahr gebunden, wenn man die Kündigung vergessen hat.',
                marks: [
                  ['sofort wieder ein ganzes Jahr gebunden', 'trap'],
                ],
              },
              {
                speaker: 'Frau Hoffmann',
                gender: 'female',
                de: 'Da hat sich das Gesetz zum Glück stark verbessert! Nach dem Ende der ersten Mindestlaufzeit von zwei Jahren darf ein Vertrag sich nicht mehr um ein ganzes Jahr verlängern. Wenn der Vertrag weiterläuft, kann man ihn ab dann jeden Monat mit einer Frist von einem Monat kündigen.',
                marks: [
                  ['Wenn der Vertrag weiterläuft, kann man ihn ab dann jeden Monat mit einer Frist von einem Monat kündigen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss noch eine praktische Frage: Wenn Studierende ein Problem mit einer Rechnung haben – gibt es Ihre Beratung bei der Verbraucherzentrale nur am Telefon?',
                marks: [
                  ['nur am Telefon?', 'trap'],
                ],
              },
              {
                speaker: 'Frau Hoffmann',
                gender: 'female',
                de: 'Telefon- und Videoberatung sind natürlich sehr beliebt, weil es schnell geht. Aber wir beraten keineswegs nur am Telefon: Man kann jederzeit auch persönlich in unsere Beratungsstelle in der Bremer Innenstadt kommen und alle Verträge einfach mitbringen!',
                marks: [
                  ['Aber wir beraten keineswegs nur am Telefon: Man kann jederzeit auch persönlich in unsere Beratungsstelle in der Bremer Innenstadt kommen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Junge Leute brauchen in Deutschland mindestens fünf verschiedene Versicherungen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zahlen-Korrektur (5 Versicherungen vs. nur 2)',
                  en: 'Number correction trap (5 policies vs. only 2)',
                  ne: 'सङ्ख्या सच्याउने जाल (५ बीमा बनाम २ मात्र)',
                },
                evidence: 'Aber das stimmt gar nicht: Für den Alltag braucht man eigentlich nur zwei wirklich wichtige Versicherungen',
                explain: {
                  en: 'Frau Hoffmann directly rejects the host’s number ("das stimmt gar nicht"): you only need two essential policies — health insurance and private liability insurance. Statement is Falsch.',
                  ne: 'फ्राउ हफमानले ५–६ बीमा चाहिँदैन ("das stimmt gar nicht") भनी दैनिक जीवनका लागि स्वास्थ्य र निजी दायित्व गरी २ वटा बीमा मात्र मुख्य हुने बताउँछिन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Die private Haftpflichtversicherung hilft, wenn man aus Versehen etwas von anderen kaputtmacht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Beispiel-Paraphrase („Laptop fallen lassen“ = „kaputtmachen“)',
                  en: 'Real-life example paraphrase match',
                  ne: 'उदाहरण र समानार्थी मिलान',
                },
                evidence: 'Stellen Sie sich vor, Sie lassen aus Versehen den teuren Laptop eines Freundes fallen oder beschädigen den Boden in Ihrer Mietwohnung. Genau für solche Missgeschicke zahlt die private Haftpflichtversicherung den Schaden',
                explain: {
                  en: 'She explains that if you accidentally drop a friend’s laptop or damage a rented apartment floor, private liability insurance pays for the damage. Statement is Richtig.',
                  ne: 'उनी भन्छिन् कि झुक्किएर साथीको ल्यापटप खस्यो वा भाडाको कोठाको भुइँ बिग्रियो भने निजी दायित्व बीमाले क्षतिपूर्ति तिरिदिन्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Ein Girokonto bei der Bank kostet für Studierende immer mindestens acht Euro im Monat.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolut-Wort-Falle („immer mindestens 8 €“ vs. „kostenlos“)',
                  en: 'Extreme-word fee trap ("always at least 8 €")',
                  ne: '"सधैँ कम्तीमा ८ युरो" बनाम "निःशुल्क" को जाल',
                },
                evidence: 'Viele Sparkassen und Direktbanken bieten für Studierende und Auszubildende bis 25 oder 27 Jahre weiterhin ein komplett kostenloses Girokonto an.',
                explain: {
                  en: 'Frau Hoffmann says that is not true: many Sparkassen and online banks still offer a completely free checking account ("kostenloses Girokonto") for students. Statement is Falsch.',
                  ne: 'फ्राउ हफमानले त्यो गलत भएको बताउँछिन्: धेरै स्पारकासे र अनलाइन बैंकले विद्यार्थीका लागि पूरै निःशुल्क चल्ती खाता दिन्छन्। त्यसैले Falsch हुन्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Wenn ein Vertrag nach zwei Jahren automatisch weiterläuft, kann man ihn jeden Monat kündigen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Heute-Gesetzesregel',
                  en: 'Old rule vs. current monthly-cancellation law',
                  ne: 'पुरानो नियम बनाम हालको मासिक रद्द नियम',
                },
                evidence: 'Wenn der Vertrag weiterläuft, kann man ihn ab dann jeden Monat mit einer Frist von einem Monat kündigen.',
                explain: {
                  en: 'After the first two-year term ends, contracts no longer lock you in for a full year — you can cancel every month with one month’s notice. Statement is Richtig.',
                  ne: 'पहिलो दुई वर्षको अवधि सकिएपछि सम्झौता पूरै एक वर्षका लागि थपिँदैन — त्यसपछि हरेक महिना एक महिनाको सूचना दिएर रद्द गर्न मिल्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Die Beratung bei der Verbraucherzentrale ist für Studierende nur am Telefon möglich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Einschränkungs-Falle („nur am Telefon“ vs. „keineswegs nur“)',
                  en: 'Restriction trap ("phone only" vs. in-person option)',
                  ne: '"फोनमा मात्र" बनाम प्रत्यक्ष भेट्न पनि मिल्ने जाल',
                },
                evidence: 'Aber wir beraten keineswegs nur am Telefon: Man kann jederzeit auch persönlich in unsere Beratungsstelle in der Bremer Innenstadt kommen',
                explain: {
                  en: 'She clearly says they do not advise by phone only ("keineswegs nur am Telefon") — people can also come in person to the downtown Bremen office. Statement is Falsch.',
                  ne: 'उनी फोनमा मात्र होइन ("keineswegs nur am Telefon"), जुनसुकै बेला ब्रेमेन सहरको कार्यालयमा प्रत्यक्ष भेटेर सल्लाह लिन मिल्छ भन्छिन्। त्यसैले Falsch हो।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 4 Teile · 20 Aufgaben (30 min)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 30,
    parts: [
      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 1 · Medientext / Blog (ca. 8 min, Aufgaben 1–5)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 1,
        title: 'Medientext / Blog',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie den Blog-Text und die Aufgaben 1 bis 5. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In welcher Stadt hat Lakshmi ihr erstes deutsches Bankkonto eröffnet?',
          options: [
            { key: 'a', label: 'a', text: 'In Hamburg.' },
            { key: 'b', label: 'b', text: 'In Bremen.' },
            { key: 'c', label: 'c', text: 'In Berlin.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erstes Konto, meine erste Versicherung – vier Dinge, die ich in Bremen gelernt habe',
            subhead: 'Studierendenblog „Ankommen im Norden“ · von Lakshmi Shrestha · 14. November',
            paragraphs: [
              {
                de: 'Als ich vor drei Monaten zum Studieren nach Bremen gekommen bin, brauchte ich sofort ein deutsches Girokonto für meine WG-Miete und meinen Handyvertrag. Eigentlich wollte ich das Konto bequem abends vom Sofa aus über eine Video-App eröffnen. Leider hat das mit meinem ausländischen Reisepass in der App nicht funktioniert, deshalb habe ich kurzfristig einen persönlichen Termin in der Sparkassen-Filiale am Markt gebucht.',
                marks: [
                  ['nach Bremen gekommen', 'clue'],
                  ['über eine Video-App eröffnen.', 'trap'],
                  ['Leider hat das mit meinem ausländischen Reisepass in der App nicht funktioniert, deshalb habe ich kurzfristig einen persönlichen Termin in der Sparkassen-Filiale am Markt gebucht.', 'answer'],
                ],
              },
              {
                de: 'Zum Glück hat meine Mitbewohnerin Clara mir vor dem Termin genau gesagt, was ich einpacken muss: Reisepass, Meldebestätigung und meine aktuelle Studienbescheinigung. Dank der Studienbescheinigung bezahle ich für das Girokonto 0 Euro statt der normalen 6,90 Euro im Monat! Meine neue EC-Karte kam fünf Tage später per Post zu mir nach Hause. Aus Sicherheitsgründen schickte die Bank die geheime PIN erst zwei Tage später in einem zweiten Brief, damit niemand Karte und Nummer zusammen stehlen kann.',
                marks: [
                  ['0 Euro statt der normalen 6,90 Euro im Monat!', 'clue'],
                  ['Aus Sicherheitsgründen schickte die Bank die geheime PIN erst zwei Tage später in einem zweiten Brief, damit niemand Karte und Nummer zusammen stehlen kann.', 'answer'],
                ],
              },
              {
                de: 'Meine zweite große Aufgabe war die Mietkaution von 750 Euro für mein Zimmer. Am Einzugstag hatte ich noch nicht den ganzen Betrag auf dem Konto und war ziemlich besorgt. Eine Beraterin vom Studierendenwerk hat mich aber beruhigt: In Deutschland darf man die Kaution in drei monatlichen Raten bezahlen. Mein Vermieter Herr Köhler war sofort einverstanden, sodass ich dreimal 250 Euro überwiesen habe.',
                marks: [
                  ['noch nicht den ganzen Betrag auf dem Konto', 'trap'],
                  ['In Deutschland darf man die Kaution in drei monatlichen Raten bezahlen.', 'answer'],
                  ['dreimal 250 Euro überwiesen habe.', 'answer'],
                ],
              },
              {
                de: 'Im zweiten Monat hätte ich im Einkaufszentrum fast einen teuren Handyvertrag mit einem neuen Smartphone für 42 Euro im Monat und zwei Jahren Laufzeit unterschrieben. Zum Glück habe ich vorher mit Clara die Gesamtkosten ausgerechnet: Mein altes Handy funktioniert noch prima! Jetzt habe ich einen einfachen Tarif ohne neues Handy für nur 11 Euro im Monat, den ich sogar monatlich kündigen kann.',
                marks: [
                  ['neuen Smartphone für 42 Euro im Monat und zwei Jahren Laufzeit', 'trap'],
                  ['Jetzt habe ich einen einfachen Tarif ohne neues Handy für nur 11 Euro im Monat, den ich sogar monatlich kündigen kann.', 'answer'],
                ],
              },
              {
                de: 'Zuletzt habe ich noch eine private Haftpflichtversicherung für 45 Euro im Jahr abgeschlossen. Eigentlich hielt ich das erst für unnötig, aber ein Mitschüler aus meinem Deutschkurs hat neulich aus Versehen den teuren Glastisch seines Vermieters zerstört und musste ohne Versicherung viel Geld zahlen. Seitdem liegen alle meine wichtigen Verträge ordentlich in einem blauen Ordner auf meinem Schreibtisch.',
                marks: [
                  ['Eigentlich hielt ich das erst für unnötig', 'trap'],
                  ['ein Mitschüler aus meinem Deutschkurs hat neulich aus Versehen den teuren Glastisch seines Vermieters zerstört', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi ihr Bankkonto persönlich in der Filiale eröffnet?',
            options: [
              { key: 'a', label: 'a', text: 'Weil ihr ausländischer Reisepass in der Video-App nicht funktionierte.' },
              { key: 'b', label: 'b', text: 'Weil die Sparkasse gar kein Online-Banking anbietet.' },
              { key: 'c', label: 'c', text: 'Weil ihre Mitbewohnerin Clara dort arbeitet.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Plan-vs.-Problem-Falle (Video-App gescheitert)',
              en: 'Planned online vs. app-issue trap',
              ne: 'अनलाइन खोल्ने सोच र एप नचलेको कारण',
            },
            evidence: 'Leider hat das mit meinem ausländischen Reisepass in der App nicht funktioniert, deshalb habe ich kurzfristig einen persönlichen Termin in der Sparkassen-Filiale am Markt gebucht.',
            explain: {
              en: 'She first wanted to open the account via a video app from her sofa, but her foreign passport did not work in the app, so she booked an in-person branch appointment (a).',
              ne: 'उनी पहिले घरैबाट भिडियो एपमार्फत खाता खोल्न चाहन्थिन्, तर विदेशी पासपोर्ट एपमा नचलेकाले शाखामा प्रत्यक्ष अपोइन्टमेन्ट लिइन् (a)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Warum kamen die EC-Karte und die Geheimzahl (PIN) in zwei verschiedenen Briefen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Bank beim ersten Brief einen Fehler gemacht hat.' },
              { key: 'b', label: 'b', text: 'Weil Lakshmi in der gleichen Woche umgezogen ist.' },
              { key: 'c', label: 'c', text: 'Aus Sicherheitsgründen, damit niemand beides zusammen stehlen kann.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sicherheitsgrund-Abfrage („damit niemand ... stehlen kann“)',
              en: 'Security-reason detail check',
              ne: 'सुरक्षाको कारण पहिचान जाँच',
            },
            evidence: 'Aus Sicherheitsgründen schickte die Bank die geheime PIN erst zwei Tage später in einem zweiten Brief, damit niemand Karte und Nummer zusammen stehlen kann.',
            explain: {
              en: 'For security reasons ("Aus Sicherheitsgründen"), the bank sent the PIN two days later in a second envelope so nobody could steal both the card and PIN together (c).',
              ne: 'सुरक्षाको कारणले ("Aus Sicherheitsgründen") कार्ड र पिन सँगै चोरी नहोस् भनेर बैंकले दुई दिनपछि छुट्टै खाममा पिन पठायो (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi ihre Mietkaution von 750 Euro bezahlt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie musste den ganzen Betrag am Einzugstag in bar bezahlen.' },
              { key: 'b', label: 'b', text: 'Sie hat die Kaution in drei monatlichen Raten überwiesen.' },
              { key: 'c', label: 'c', text: 'Das Studierendenwerk hat die Kaution für sie bezahlt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ratenzahlung-Prüfung (3 × 250 €)',
              en: 'Installment-payment check (3 × 250 €)',
              ne: 'तीन किस्तामा भुक्तानी जाँच (३ × २५० युरो)',
            },
            evidence: 'In Deutschland darf man die Kaution in drei monatlichen Raten bezahlen. Mein Vermieter Herr Köhler war sofort einverstanden, sodass ich dreimal 250 Euro überwiesen habe.',
            explain: {
              en: 'An advisor explained tenants can pay the deposit in three monthly installments, and her landlord agreed to three transfers of 250 euros (b).',
              ne: 'सल्लाहकारले तीन मासिक किस्तामा तिर्न मिल्ने बताएपछि घरबेटी सहमत भए र लक्ष्मीले तीन पटक २५० युरोका दरले पठाइन् (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Wofür hat sich Lakshmi beim Handyvertrag entschieden?',
            options: [
              { key: 'a', label: 'a', text: 'Für einen günstigen Tarif ohne neues Handy für 11 Euro im Monat.' },
              { key: 'b', label: 'b', text: 'Für ein neues Smartphone mit 24 Monaten Laufzeit für 42 Euro.' },
              { key: 'c', label: 'c', text: 'Für gar keinen Tarif, weil sie nur das WLAN in der Uni nutzt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Beinahe-Entscheidung-Falle („hätte ... fast unterschrieben“)',
              en: '"Almost signed" vs. actual choice trap',
              ne: '"झन्डै हस्ताक्षर गरेको" र वास्तविक रोजाइको जाल',
            },
            evidence: 'Jetzt habe ich einen einfachen Tarif ohne neues Handy für nur 11 Euro im Monat, den ich sogar monatlich kündigen kann.',
            explain: {
              en: 'She almost signed the 42-euro smartphone deal, but after checking the total cost with Clara she chose a simple 11-euro SIM-only plan without a new phone (a).',
              ne: 'उनले झन्डै ४२ युरोको नयाँ फोनसहितको सम्झौता गर्न लागेकी थिइन्, तर क्लारासँग हिसाब गरेपछि बिना फोनको महिनामा ११ युरो पर्ने सस्तो प्याकेज रोजिन् (a)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi am Ende doch eine private Haftpflichtversicherung abgeschlossen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die Universität das von allen Studierenden verlangt.' },
              { key: 'b', label: 'b', text: 'Weil sie selbst den Glastisch in ihrer WG zerstört hat.' },
              { key: 'c', label: 'c', text: 'Weil ein Mitschüler aus Versehen den Tisch seines Vermieters kaputtgemacht hat.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Personen-Prüfung (Mitschüler statt Lakshmi selbst)',
              en: 'Who-broke-it check (classmate vs. Lakshmi)',
              ne: 'कसले बिगार्‍यो भन्ने जाँच (सहपाठी बनाम लक्ष्मी)',
            },
            evidence: 'ein Mitschüler aus meinem Deutschkurs hat neulich aus Versehen den teuren Glastisch seines Vermieters zerstört und musste ohne Versicherung viel Geld zahlen.',
            explain: {
              en: 'She first thought it was unnecessary, until a classmate from her German course accidentally broke his landlord’s glass table and had to pay a lot out of pocket (c).',
              ne: 'सुरुमा उनलाई यो नचाहिने लागेको थियो, तर जर्मन कक्षाको एक सहपाठीले झुक्किएर घरबेटीको सिसाको टेबुल फुटाएर धेरै पैसा तिर्नुपरेपछि उनले बीमा गरिन् (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 2 · Informationstafel (ca. 7 min, Aufgaben 6–10)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 2,
        title: 'Informationstafel',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die Informationstafel in der Sparkasse Bremen-Mitte und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wann können Kundinnen und Kunden den SB-Bereich mit den Geldautomaten nutzen?',
          options: [
            { key: 'a', label: 'a', text: 'Nur montags bis freitags bis 16 Uhr.' },
            { key: 'b', label: 'b', text: 'Täglich von 6:00 bis 23:00 Uhr.' },
            { key: 'c', label: 'c', text: 'Nur mit vorherigem Termin.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Sparkasse Bremen-Mitte · Filiale am Markt · Wegweiser & Service',
            subhead: 'Beratungszeiten: Mo, Di, Mi 9:00–16:00 Uhr · Do 9:00–18:00 Uhr · Fr 9:00–13:00 Uhr · SB-Bereich täglich 6:00–23:00 Uhr',
            paragraphs: [
              {
                de: 'Eingangsbereich (SB-Zone, täglich 6:00–23:00 Uhr): Drei Geldautomaten für Auszahlungen und Einzahlungen (Achtung: Automat 3 nimmt nur Geldscheine, keine Münzen!), zwei Kontoauszugsdrucker sowie ein Überweisungsterminal. Die Eingangstür öffnet ab 19:00 Uhr nur mit einer gültigen Bankkarte.',
                marks: [
                  ['Die Eingangstür öffnet ab 19:00 Uhr nur mit einer gültigen Bankkarte.', 'answer'],
                ],
              },
              {
                de: 'Erdgeschoss (EG) – Schnellservice & Kasse: Empfang und Information (Schalter 1), Ausgabe von neuen EC-Karten und Kreditkarten (Schalter 2, bitte Personalausweis oder Reisepass mitbringen), Kasse für Fremdwährungen und Münzrollen (Mo–Do 9:00–12:30 Uhr, freitags keine Kasse!).',
                marks: [
                  ['Ausgabe von neuen EC-Karten und Kreditkarten (Schalter 2', 'clue'],
                  ['Kasse für Fremdwährungen und Münzrollen (Mo–Do 9:00–12:30 Uhr, freitags keine Kasse!).', 'answer'],
                ],
              },
              {
                de: '1. Stock – Privatkunden & Girokonto: Eröffnung neuer Girokonten und kostenloser Studentenkonten (Zimmer 104–108, nur mit vorherigem Termin!), Hilfe beim Einrichten der Online-Banking-App (Zimmer 110, dienstags und donnerstags von 14:00 bis 16:30 Uhr auch ohne Termin).',
                marks: [
                  ['nur mit vorherigem Termin!', 'trap'],
                  ['Hilfe beim Einrichten der Online-Banking-App (Zimmer 110, dienstags und donnerstags von 14:00 bis 16:30 Uhr auch ohne Termin).', 'answer'],
                ],
              },
              {
                de: '2. Stock – Sparen, Mietkaution & Versicherungen: Beratung zu Sparkonten und Mietkautionskonten (Zimmer 202), Übersicht über private Haftpflicht- und Hausratversicherungen (Zimmer 205) sowie sichere Schließfächer für wichtige Dokumente (Jahresgebühr ab 48 Euro).',
                marks: [
                  ['2. Stock – Sparen, Mietkaution & Versicherungen: Beratung zu Sparkonten und Mietkautionskonten (Zimmer 202), Übersicht über private Haftpflicht- und Hausratversicherungen (Zimmer 205)', 'answer'],
                ],
              },
              {
                de: '3. Stock – Baufinanzierung & Geschäftskunden: Kredite für Haus- und Wohnungskauf, Firmenkonten für Selbstständige sowie ruhiger Wartebereich mit Wasserspender und barrierefreien Toiletten.',
                marks: [
                  ['Kredite für Haus- und Wohnungskauf, Firmenkonten für Selbstständige', 'trap'],
                ],
              },
              {
                de: 'Wichtige Sicherheitshinweise: Karte verloren oder gestohlen? Rufen Sie sofort den kostenlosen Sperr-Notruf 116 116 an (24 Stunden erreichbar) oder sperren Sie Ihre Karte direkt in der Banking-App. Bitte verdecken Sie bei der Eingabe Ihrer PIN am Automaten immer das Tastenfeld. Mitarbeiterinnen und Mitarbeiter der Sparkasse fragen Sie niemals am Telefon nach Ihrer PIN!',
                marks: [
                  ['Sperr-Notruf 116 116', 'clue'],
                  ['Mitarbeiterinnen und Mitarbeiter der Sparkasse fragen Sie niemals am Telefon nach Ihrer PIN!', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten abends um 20 Uhr am Geldautomaten Geld abheben. Was müssen Sie beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Der SB-Bereich ist ab 18 Uhr komplett geschlossen.' },
              { key: 'b', label: 'b', text: 'Sie müssen zuerst am Empfang klingeln.' },
              { key: 'c', label: 'c', text: 'Sie brauchen Ihre Bankkarte, um die Eingangstür zu öffnen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Abendzugangs-Regel (ab 19:00 Uhr nur mit Bankkarte)',
              en: 'After-19:00 door-access rule check',
              ne: 'साँझ १९ बजेपछि बैंक कार्डले मात्र ढोका खुल्ने नियम',
            },
            evidence: 'Die Eingangstür öffnet ab 19:00 Uhr nur mit einer gültigen Bankkarte.',
            explain: {
              en: 'The self-service zone stays open until 23:00 daily, but after 19:00 the entrance door only opens with a valid bank card (c).',
              ne: 'सेल्फ-सर्भिस क्षेत्र राति २३ बजेसम्म खुल्छ, तर साँझ १९ बजेपछि भित्र पस्न मान्य बैंक कार्ड चाहिन्छ (c)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten am Freitagvormittag um 10 Uhr an der Kasse Dollar für eine Reise wechseln. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie können an der Kasse im Erdgeschoss bis 13 Uhr Geld wechseln.' },
              { key: 'b', label: 'b', text: 'Am Freitag ist die Kasse für Fremdwährungen geschlossen.' },
              { key: 'c', label: 'c', text: 'Sie müssen dafür in den 2. Stock gehen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Filialzeiten-vs.-Kassenzeiten-Falle („freitags keine Kasse!“)',
              en: 'Branch hours vs. teller-desk hours trap',
              ne: 'शाखाको समय र क्यास काउन्टरको समय फरक हुने जाल',
            },
            evidence: 'Kasse für Fremdwährungen und Münzrollen (Mo–Do 9:00–12:30 Uhr, freitags keine Kasse!).',
            explain: {
              en: 'Even though consulting runs until 13:00 on Fridays, the ground-floor cash desk for foreign currency explicitly warns "freitags keine Kasse!" (b).',
              ne: 'शुक्रबार सल्लाह सेवा १३ बजेसम्म खुले पनि विदेशी मुद्रा साट्ने क्यास काउन्टरमा "freitags keine Kasse!" (शुक्रबार बन्द) स्पष्ट लेखिएको छ (b)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie brauchen Hilfe beim Einrichten Ihrer Online-Banking-App und haben keinen Termin. Wann können Sie einfach vorbeikommen?',
            options: [
              { key: 'a', label: 'a', text: 'Am Dienstag- und Donnerstagnachmittag in Zimmer 110.' },
              { key: 'b', label: 'b', text: 'Jeden Vormittag in Zimmer 104.' },
              { key: 'c', label: 'c', text: 'Am Freitagvormittag an Schalter 2.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mit-Termin-vs.-Ohne-Termin-Falle (1. Stock)',
              en: 'Appointment-required vs. walk-in hours trap',
              ne: 'अपोइन्टमेन्ट चाहिने र नचाहिने समय छुट्ट्याउने जाल',
            },
            evidence: 'Hilfe beim Einrichten der Online-Banking-App (Zimmer 110, dienstags und donnerstags von 14:00 bis 16:30 Uhr auch ohne Termin).',
            explain: {
              en: 'Rooms 104–108 require an appointment, but Room 110 offers walk-in help for setting up the online banking app every Tuesday and Thursday from 14:00 to 16:30 (a).',
              ne: 'कोठा १०४–१०८ मा अपोइन्टमेन्ट चाहिन्छ, तर कोठा ११० मा हरेक मङ्गलबार र बिहीबार दिउँसो १४:००–१६:३० बजेसम्म बिना अपोइन्टमेन्ट बैंकिङ एप मिलाउन सहयोग पाइन्छ (a)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wo erhalten Sie Informationen über eine private Haftpflichtversicherung oder ein Mietkautionskonto?',
            options: [
              { key: 'a', label: 'a', text: 'Im 1. Stock.' },
              { key: 'b', label: 'b', text: 'Im 2. Stock.' },
              { key: 'c', label: 'c', text: 'Im 3. Stock.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Stockwerk-Zuordnung (2. Stock: Sparen, Kaution & Versicherungen)',
              en: 'Floor directory lookup (2nd floor)',
              ne: 'तला छनोट जाँच (दोस्रो तला: बचत, धरौटी र बीमा)',
            },
            evidence: '2. Stock – Sparen, Mietkaution & Versicherungen: Beratung zu Sparkonten und Mietkautionskonten (Zimmer 202), Übersicht über private Haftpflicht- und Hausratversicherungen (Zimmer 205)',
            explain: {
              en: 'Rental deposit accounts (Room 202) and private liability insurance (Room 205) are both located on the 2nd floor (b).',
              ne: 'भाडा धरौटी खाता (कोठा २०२) र निजी दायित्व बीमा (कोठा २०५) दुवै दोस्रो तलामा छन् (b)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Jemand ruft Sie an, nennt sich Mitarbeiter der Sparkasse und fragt nach Ihrer PIN. Was steht auf der Tafel?',
            options: [
              { key: 'a', label: 'a', text: 'Sie sollen die PIN nur nennen, wenn die Nummer 116 116 angezeigt wird.' },
              { key: 'b', label: 'b', text: 'Sie sollen die PIN beim Sperren der Karte einmal vorlesen.' },
              { key: 'c', label: 'c', text: 'Sparkassen-Mitarbeiter fragen am Telefon niemals nach der PIN.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sicherheitshinweis-Prüfung („niemals am Telefon“)',
              en: 'Phone-scam safety warning check',
              ne: 'फोन सुरक्षा चेतावनीको जाँच ("कहिल्यै पिन सोध्दैनन्")',
            },
            evidence: 'Mitarbeiterinnen und Mitarbeiter der Sparkasse fragen Sie niemals am Telefon nach Ihrer PIN!',
            explain: {
              en: 'The safety notice states clearly that Sparkasse staff never ask for your PIN over the phone ("niemals am Telefon", c).',
              ne: 'सुरक्षा सूचनामा स्पारकासेका कर्मचारीले फोनमा कहिल्यै पिन सोध्दैनन् ("niemals am Telefon") भनी स्पष्ट लेखिएको छ (c)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 3 · E-Mail (ca. 8 min, Aufgaben 11–15)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 3,
        title: 'E-Mail',
        suggestedMin: 8,
        directionsDe:
          'Lesen Sie die E-Mail und die Aufgaben 11 bis 15. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer hat diese E-Mail an Frau Shrestha geschrieben?',
          options: [
            { key: 'a', label: 'a', text: 'Ihre Sparkasse.' },
            { key: 'b', label: 'b', text: 'Ihre Krankenversicherung.' },
            { key: 'c', label: 'c', text: 'Ihr Handy-Anbieter.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihre neue Gesundheitskarte, Adressänderung & Online-Service der Krankenkasse Nord',
            subhead: 'Von: service@krankenkasse-nord.de · An: Lakshmi Shrestha',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre Nachricht über Ihren Umzug innerhalb von Bremen! Wir haben Ihre neue Adresse in der Osterholzstraße 18 bereits in unserem System gespeichert. Damit wir Ihnen Ihre neue elektronische Gesundheitskarte schicken können, brauchen wir noch ein aktuelles Passfoto von Ihnen – Ihre alte Karte bleibt bis zum 31. Dezember weiterhin gültig.',
                marks: [
                  ['brauchen wir noch ein aktuelles Passfoto von Ihnen', 'answer'],
                  ['bis zum 31. Dezember', 'trap'],
                ],
              },
              {
                de: 'Sie müssen für das Foto nicht persönlich in unsere Geschäftsstelle kommen: Laden Sie einfach ein gut beleuchtetes Porträtfoto vor einer hellen Wand in unserer App „KK Nord Digital“ hoch. Alternativ können Sie ein ausgedrucktes Foto per Post senden; bitte schreiben Sie dann Ihren Namen und Ihre Versichertennummer auf die Rückseite. Das Erstellen und Zusenden der neuen Karte ist für Sie komplett kostenlos.',
                marks: [
                  ['bitte schreiben Sie dann Ihren Namen und Ihre Versichertennummer auf die Rückseite.', 'answer'],
                  ['Das Erstellen und Zusenden der neuen Karte ist für Sie komplett kostenlos.', 'answer'],
                ],
              },
              {
                de: 'Noch ein praktischer Hinweis zu Ihrem monatlichen Beitrag: Da Sie als Studentin versichert sind, buchen wir den festen Studentenbeitrag immer am 15. jedes Monats automatisch per Lastschrift von Ihrem Girokonto ab. Falls sich durch Ihren Bankwechsel Ihre Kontonummer (IBAN) geändert hat, teilen Sie uns die neue IBAN bitte bis spätestens zum 5. Dezember in der App oder per E-Mail mit, damit es keine Mahngebühr gibt.',
                marks: [
                  ['immer am 15. jedes Monats', 'trap'],
                  ['teilen Sie uns die neue IBAN bitte bis spätestens zum 5. Dezember in der App oder per E-Mail mit', 'answer'],
                ],
              },
              {
                de: 'Übrigens: Als Mitglied können Sie einmal im Jahr an unserem Bonusprogramm teilnehmen. Wenn Sie eine Zahnvorsorge und eine Schutzimpfung nachweisen, erhalten Sie 50 Euro Zuschuss für Sportkurse oder eine professionelle Zahnreinigung. Bei Fragen erreichen Sie mich Montag bis Donnerstag von 8:30 bis 16:30 Uhr direkt unter dieser E-Mail-Adresse. Mit freundlichen Grüßen, Thomas Krüger · Kundenservice Krankenkasse Nord',
                marks: [
                  ['erhalten Sie 50 Euro Zuschuss für Sportkurse oder eine professionelle Zahnreinigung.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was braucht die Krankenkasse Nord noch, bevor sie die neue Gesundheitskarte schickt?',
            options: [
              { key: 'a', label: 'a', text: 'Den neuen Mietvertrag von Frau Shrestha.' },
              { key: 'b', label: 'b', text: 'Ein aktuelles Passfoto von Frau Shrestha.' },
              { key: 'c', label: 'c', text: 'Die alte Gesundheitskarte per Post.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Fehlende-Unterlage-Prüfung',
              en: 'Missing-item check (recent passport photo)',
              ne: 'नपुगेको कागज/फोटोको जाँच',
            },
            evidence: 'Damit wir Ihnen Ihre neue elektronische Gesundheitskarte schicken können, brauchen wir noch ein aktuelles Passfoto von Ihnen',
            explain: {
              en: 'Her new address is already saved and her old card stays valid until 31 December. The insurer only still needs a recent passport photo ("ein aktuelles Passfoto", b).',
              ne: 'उनको नयाँ ठेगाना पहिले नै दर्ता भइसक्यो र पुरानो कार्ड ३१ डिसेम्बरसम्म चल्छ। नयाँ कार्ड पठाउन बीमा कम्पनीलाई हालको पासपोर्ट फोटो मात्र चाहियो (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie viel kostet die neue elektronische Gesundheitskarte?',
            options: [
              { key: 'a', label: 'a', text: 'Sie kostet nichts.' },
              { key: 'b', label: 'b', text: 'Sie kostet 50 Euro.' },
              { key: 'c', label: 'c', text: 'Sie kostet 15 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zahlen-Verwechslung (50 € Bonus / 15. des Monats vs. kostenlos)',
              en: 'Cross-paragraph number trap (50 € / 15th vs. free)',
              ne: 'अर्को अनुच्छेदको अङ्क मिसाउने जाल (५० युरो / १५ तारिख बनाम निःशुल्क)',
            },
            evidence: 'Das Erstellen und Zusenden der neuen Karte ist für Sie komplett kostenlos.',
            explain: {
              en: '50 euros is the annual bonus grant and the 15th is the monthly debit date. Making and mailing the new health card is completely free ("komplett kostenlos", a).',
              ne: '५० युरो वार्षिक बोनस अनुदान हो र १५ तारिख मासिक शुल्क काटिने मिति हो। नयाँ कार्ड बनाउने र पठाउने सेवा पूरै निःशुल्क ("komplett kostenlos") छ (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was soll Frau Shrestha tun, wenn sie das Foto per Post schickt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie soll das Foto persönlich bei Herrn Krüger abgeben.' },
              { key: 'b', label: 'b', text: 'Sie soll eine Kopie ihrer Bankkarte in den Brief legen.' },
              { key: 'c', label: 'c', text: 'Sie soll ihren Namen und ihre Versichertennummer auf die Rückseite schreiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Post-Anweisung-Prüfung (Rückseite beschriften)',
              en: 'Mail-in photo instruction check',
              ne: 'हुलाकबाट फोटो पठाउँदाको नियम जाँच',
            },
            evidence: 'Alternativ können Sie ein ausgedrucktes Foto per Post senden; bitte schreiben Sie dann Ihren Namen und Ihre Versichertennummer auf die Rückseite.',
            explain: {
              en: 'If she mails a printed photo instead of using the app, she should write her name and insurance number on the back of the photo (c).',
              ne: 'एपको सट्टा हुलाकबाट छापिएको फोटो पठाउने हो भने फोटोको पछाडिपट्टि आफ्नो नाम र बीमा नम्बर लेख्न भनिएको छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Bis wann muss Frau Shrestha eine neue Bankverbindung (IBAN) melden?',
            options: [
              { key: 'a', label: 'a', text: 'Bis zum 15. Dezember.' },
              { key: 'b', label: 'b', text: 'Bis zum 5. Dezember.' },
              { key: 'c', label: 'c', text: 'Bis zum 31. Dezember.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Drei-Daten-Falle (5. / 15. / 31. Dezember)',
              en: 'Three-date deadline trap (5 / 15 / 31 Dec)',
              ne: 'तीनवटा मितिबीचको जाल (५ / १५ / ३१ डिसेम्बर)',
            },
            evidence: 'teilen Sie uns die neue IBAN bitte bis spätestens zum 5. Dezember in der App oder per E-Mail mit, damit es keine Mahngebühr gibt.',
            explain: {
              en: 'The 15th is the automatic debit day and 31 December is when the old card expires. A changed IBAN must be reported by 5 December at the latest (b).',
              ne: '१५ तारिख पैसा काटिने दिन हो र ३१ डिसेम्बर पुरानो कार्डको म्याद हो। बदलिएको बैंक खाता नम्बर (IBAN) ढिलोमा ५ डिसेम्बरभित्र जानकारी गराउनुपर्छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Wofür gibt es im Bonusprogramm der Krankenkasse 50 Euro Zuschuss?',
            options: [
              { key: 'a', label: 'a', text: 'Für Sportkurse oder eine professionelle Zahnreinigung.' },
              { key: 'b', label: 'b', text: 'Für eine neue Brille oder Kontaktlinsen.' },
              { key: 'c', label: 'c', text: 'Für die Monatskarte im Bus und in der Straßenbahn.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Leistungs-Detail im Schlussabsatz',
              en: 'Bonus-program benefit check',
              ne: 'अन्तिम अनुच्छेदको बोनस सुविधा जाँच',
            },
            evidence: 'Wenn Sie eine Zahnvorsorge und eine Schutzimpfung nachweisen, erhalten Sie 50 Euro Zuschuss für Sportkurse oder eine professionelle Zahnreinigung.',
            explain: {
              en: 'In the bonus program, showing proof of a dental checkup and vaccination grants a 50-euro contribution toward sports courses or professional teeth cleaning (a).',
              ne: 'बोनस कार्यक्रममा दाँतको जाँच र खोपको प्रमाण देखाउँदा खेलकुद कोर्स वा दाँत सफाइका लागि ५० युरो सहयोग पाइन्छ (a)।',
            },
          },
        ],
      },

      // ────────────────────────────────────────────────────────────────────────
      // LESEN TEIL 4 · Anzeigen zuordnen (ca. 7 min, Aufgaben 16–20)
      // ────────────────────────────────────────────────────────────────────────
      {
        teil: 4,
        title: 'Anzeigen zuordnen',
        suggestedMin: 7,
        directionsDe:
          'Lesen Sie die sechs Anzeigen a bis f und die Aufgaben 16 bis 20. Welche Anzeige passt zu welcher Person? Wenn keine Anzeige passt, wählen Sie 0. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Timo (21) studiert im zweiten Semester in Bremen und möchte wissen, wie viele Stunden er im Nebenjob arbeiten darf, ohne sein Stipendium zu verlieren.',
          options: [
            { key: 'a', label: 'a', text: '' },
            { key: 'b', label: 'b', text: '' },
            { key: 'c', label: 'c', text: '' },
            { key: 'd', label: 'd', text: '' },
            { key: 'e', label: 'e', text: '' },
            { key: 'f', label: 'f', text: '' },
            { key: '0', label: '0', text: '' },
          ],
          answer: 'f',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Beratungsstellen & Angebote a–f: Geld, Verträge & Versicherung',
            cards: [
              {
                key: 'a',
                title: 'Mieterverein Bremen – Mietrecht & Kautions-Check',
                de: 'Probleme mit der Nebenkostenabrechnung, Fragen zur Mietkaution oder Ärger vor dem Auszug? Unsere erfahrenen Fachleute prüfen Ihren Mietvertrag und erklären Ihre Rechte verständlich. Offene Sprechstunde jeden Dienstag von 15:00 bis 18:00 Uhr am Bahnhofsplatz 14. Für Studierende und Auszubildende kostet die Erstberatung nur 10 Euro (Mitglieder kostenlos).',
                marks: [
                  ['Fragen zur Mietkaution', 'answer'],
                  ['prüfen Ihren Mietvertrag', 'answer'],
                  ['jeden Dienstag von 15:00 bis 18:00 Uhr', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Verbraucherzentrale – Hilfe bei Handy- und Internetverträgen',
                de: 'Zu hohe Handyrechnung, ungewolltes Abo oder Streit beim Kündigen Ihres DSL-Vertrags? Wir schauen uns Ihre Rechnungen und Verträge genau an und helfen beim Schreiben von Kündigungen. Persönliche Termine montags bis donnerstags nach Vereinbarung oder Online-Videoberatung bequem von zu Hause. Info und Anmeldung unter 0421 555 2010.',
                marks: [
                  ['Zu hohe Handyrechnung', 'answer'],
                  ['helfen beim Schreiben von Kündigungen.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Schuldner- & Budgetberatung „Klarer Kopf“',
                de: 'Offene Rechnungen stapeln sich oder Sie möchten lernen, wie Sie jeden Monat besser mit einem kleinen Einkommen planen? Unsere soziale Beratungsstelle unterstützt kostenlos und streng vertraulich bei Haushaltsplänen und Zahlungsproblemen. Jeden Mittwoch von 10:00 bis 16:00 Uhr im Bürgerhaus West. Ohne Anmeldung – alle Gespräche sind gratis!',
                marks: [
                  ['unterstützt kostenlos und streng vertraulich bei Haushaltsplänen und Zahlungsproblemen.', 'answer'],
                  ['Jeden Mittwoch von 10:00 bis 16:00 Uhr', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Unabhängiger Versicherungscheck im Beratungszentrum Mitte',
                de: 'Bezahlen Sie zu viel für Ihre Autoversicherung, Hausratversicherung oder private Rentenvorsorge? Wir vergleichen über 40 Anbieter neutral und ohne Provision. Beratung immer freitags von 13:00 bis 17:00 Uhr im Beratungszentrum Mitte. Hinweis: Keine Beratung zu gesetzlichen Krankenversicherungen und keine Hilfe bei Bankkonten!',
                marks: [
                  ['freitags von 13:00 bis 17:00 Uhr im Beratungszentrum Mitte.', 'trap'],
                  ['Hinweis: Keine Beratung zu gesetzlichen Krankenversicherungen und keine Hilfe bei Bankkonten!', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Volkshochschule Bremen: Kurs „Online-Banking & sicher bezahlen“',
                de: 'Sie möchten Überweisungen sicher am Smartphone oder Tablet erledigen und betrügerische E-Mails sofort erkennen? In unserem kompakten Wochenendkurs (Samstag, 10:00–15:00 Uhr, Kursgebühr 24 Euro) üben wir Schritt für Schritt an Test-Konten – ideal für Anfängerinnen und Anfänger sowie ältere Menschen. Bitte eigenes Smartphone oder Tablet mitbringen!',
                marks: [
                  ['Überweisungen sicher am Smartphone oder Tablet erledigen und betrügerische E-Mails sofort erkennen?', 'answer'],
                  ['Wochenendkurs (Samstag, 10:00–15:00 Uhr', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Studierendenwerk – Kostenlose Finanz- & Stipendienberatung',
                de: 'Fragen zur Studienfinanzierung, zum Kindergeld, zu Stipendien oder zu den Regeln beim Nebenjob? Unsere Beraterinnen und Berater informieren Studierende aller Bremer Hochschulen kostenlos über Geld und Versicherungen im Studium. Offene Sprechzeit jeden Montag und Donnerstag von 10:00 bis 13:00 Uhr auf dem Uni-Campus (Haus C, Raum 12).',
                marks: [
                  ['zu Stipendien oder zu den Regeln beim Nebenjob?', 'clue'],
                  ['Studierende aller Bremer Hochschulen kostenlos', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Daria hat eine viel zu hohe Rechnung von ihrem Mobilfunk-Anbieter bekommen und braucht Hilfe beim Kündigen ihres Handyvertrags.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Handyrechnung- & Kündigungs-Treffer',
              en: 'High phone bill & cancellation help match',
              ne: 'महँगो फोन बिल र रद्द सहयोग मिलान',
            },
            evidence: 'Zu hohe Handyrechnung, ungewolltes Abo oder Streit beim Kündigen Ihres DSL-Vertrags? Wir schauen uns Ihre Rechnungen und Verträge genau an und helfen beim Schreiben von Kündigungen.',
            explain: {
              en: 'Ad (b) directly handles high mobile phone bills, checks contracts, and helps customers write contract cancellations.',
              ne: 'विज्ञापन (b) मा महँगो मोबाइल बिल जाँच्ने र सम्झौता रद्द गर्ने चिठी लेख्न सघाउने सेवा स्पष्ट उल्लेख छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Herr Winter (68) möchte am Wochenende in einem Kurs lernen, wie man sicher Online-Banking am Tablet benutzt und Betrugs-E-Mails erkennt.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Wochenendkurs- & Online-Banking-Passung',
              en: 'Weekend online-banking & scam-email course match',
              ne: 'शनिबारको अनलाइन बैंकिङ र ठगी इमेल चिन्ने तालिम मिलान',
            },
            evidence: 'Sie möchten Überweisungen sicher am Smartphone oder Tablet erledigen und betrügerische E-Mails sofort erkennen? In unserem kompakten Wochenendkurs (Samstag, 10:00–15:00 Uhr',
            explain: {
              en: 'Ad (e) is a Saturday weekend course aimed at beginners and older learners on safe online banking on tablets/smartphones and spotting scam emails.',
              ne: 'विज्ञापन (e) शनिबार सञ्चालन हुने कोर्स हो, जसमा ट्याब्लेट/स्मार्टफोनबाट सुरक्षित अनलाइन बैंकिङ र ठगी इमेल चिन्न सिकाइन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Marco zieht aus seiner WG aus, aber sein Vermieter will die Mietkaution nicht zurückzahlen. Marco sucht am Dienstagnachmittag eine Beratung zu seinem Mietvertrag.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mietkaution- & Dienstag-Passung',
              en: 'Rental-deposit & Tuesday-afternoon match',
              ne: 'भाडा धरौटी र मङ्गलबार दिउँसोको सेवा मिलान',
            },
            evidence: 'Fragen zur Mietkaution oder Ärger vor dem Auszug? Unsere erfahrenen Fachleute prüfen Ihren Mietvertrag und erklären Ihre Rechte verständlich. Offene Sprechstunde jeden Dienstag von 15:00 bis 18:00 Uhr',
            explain: {
              en: 'Ad (a) checks rental contracts and helps with rental deposit issues during open Tuesday afternoon hours (15:00–18:00).',
              ne: 'विज्ञापन (a) ले भाडा सम्झौता जाँच्ने र धरौटीसम्बन्धी समस्यामा हरेक मङ्गलबार दिउँसो १५:००–१८:०० बजेसम्म परामर्श दिन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Katja arbeitet Vollzeit in einem Büro und möchte am Freitagnachmittag im Beratungszentrum Mitte verschiedene gesetzliche Krankenversicherungen vergleichen lassen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle („Keine Beratung zu gesetzlichen Krankenversicherungen“)',
              en: 'No-match "0" trap (statutory health insurance excluded)',
              ne: 'कुनै नमिलेको "0" जाल (सरकारी स्वास्थ्य बीमा परामर्श नहुने)',
            },
            evidence: 'Hinweis: Keine Beratung zu gesetzlichen Krankenversicherungen und keine Hilfe bei Bankkonten!',
            explain: {
              en: 'Ad (d) runs Friday afternoons at Beratungszentrum Mitte, but explicitly excludes statutory health insurance ("Keine Beratung zu gesetzlichen Krankenversicherungen"), and ad (f) is only for students on Mon/Thu. So no ad matches (0).',
              ne: 'विज्ञापन (d) शुक्रबार दिउँसो भए पनि त्यहाँ सरकारी स्वास्थ्य बीमाबारे सल्लाह दिइँदैन ("Keine Beratung zu gesetzlichen Krankenversicherungen") र विज्ञापन (f) विद्यार्थीका लागि मात्र हो। त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Sven hat mehrere offene Rechnungen und sucht am Mittwoch eine kostenlose Beratungsstelle, die ihm vertraulich hilft, einen guten Haushaltsplan zu machen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Haushaltsplan-, Mittwoch- & Kostenlos-Treffer',
              en: 'Budget-plan, Wednesday & free confidential help match',
              ne: 'बजेट योजना, बुधबार र निःशुल्क गोप्य सहयोग मिलान',
            },
            evidence: 'Unsere soziale Beratungsstelle unterstützt kostenlos und streng vertraulich bei Haushaltsplänen und Zahlungsproblemen. Jeden Mittwoch von 10:00 bis 16:00 Uhr',
            explain: {
              en: 'Ad (c) offers free, confidential help with unpaid bills and household budgets every Wednesday from 10:00 to 16:00.',
              ne: 'विज्ञापन (c) ले हरेक बुधबार १०:००–१६:०० बजेसम्म बाँकी बिल र घरायसी बजेट योजनामा निःशुल्क तथा गोप्य सहयोग गर्छ।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (30 min · Teil 1: SMS · Teil 2: Halbformelle E-Mail)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: {
    minutes: 30,
    parts: [
      {
        teil: 1,
        taskType: 'message',
        title: 'SMS / Kurznachricht',
        suggestedMin: 12,
        targetWords: 25,
        minWordsKillSwitch: 13,
        pointsLabel: '10 Punkte',
        register: 'du',
        directionsDe:
          'Sie wohnen zusammen mit Ihrer Mitbewohnerin Clara und wollten heute Nachmittag um 17 Uhr die Einkäufe für das Abendessen mitbringen. Sie müssen aber zuerst noch bei der Bank vorbei, um Ihre neue EC-Karte abzuholen. Schreiben Sie eine SMS an Clara (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, warum Sie heute etwas später nach Hause kommen.',
            en: 'Write why you are coming home a little later today.',
            ne: 'आज तपाईं किन अलि ढिलो घर आइपुग्नुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Sagen Sie, was Sie in der Bank abholen müssen.',
            en: 'Say what you need to pick up at the bank.',
            ne: 'बैंकमा के लिन जानुपर्ने हो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann Sie ungefähr mit den Einkäufen zu Hause sind.',
            en: 'Write roughly what time you will be home with the groceries.',
            ne: 'किराना सामान लिएर लगभग कति बजे घर आइपुग्नुहुन्छ भनेर लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: coming home slightly later, stopping by the bank to pick up the new debit card, and an approximate time you will arrive with the groceries.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: अलि ढिलो हुने कुरा, बैंकबाट नयाँ EC-कार्ड लिनुपर्ने कारण, र किनमेलका सामान लिएर आइपुग्ने अनुमानित समय।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use warm, natural SMS style for a roommate ("Hallo Clara,", "LG Lakshmi").',
            ne: 'रुममेटका लागि स्वाभाविक अनौपचारिक SMS शैली ("Hallo Clara,", "LG Lakshmi") प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Keep verb-final order after "weil" ("abholen muss"), stay clear and concise around 30–38 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा ("abholen muss") राख्नुहोस् र वाक्य सफा राख्दै करिब ३०–३८ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Clara,\nich komme heute leider etwas später, weil ich erst bei der Sparkasse meine neue EC-Karte abholen muss. Danach gehe ich schnell in den Supermarkt und bin um 18 Uhr mit den Einkäufen da!\nLG Lakshmi',
          marks: [
            ['Hallo Clara,', 'clue'],
            ['komme heute leider etwas später,', 'answer'],
            ['weil ich erst bei der Sparkasse meine neue EC-Karte abholen muss.', 'answer'],
            ['um 18 Uhr mit den Einkäufen da!', 'answer'],
            ['LG Lakshmi', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (37 words): Natural roommate SMS register, clean verb-final word order after "weil" ("abholen muss"), explicitly names the new debit card at the bank, and gives a clear arrival time (18:00) with the groceries.',
            ne: 'पूरा १०/१० (३७ शब्द): रुममेटका लागि स्वाभाविक SMS शैली, "weil" पछि शुद्ध क्रिया स्थान ("abholen muss"), बैंकबाट नयाँ EC-कार्ड लिनुपर्ने कारण स्पष्ट छ, र सामान लिएर १८ बजे आइपुग्ने समय पनि प्रस्ट छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrte Clara,\nich komme heute später nach Hause, weil ich muss zur Bank gehen. Ich bringe die Einkäufe irgendwann mit.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrte Clara,', 'trap'],
            ['weil ich muss zur Bank gehen.', 'trap'],
            ['irgendwann mit.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (24 words): Uses an overly formal greeting and sign-off for a roommate, gets word order wrong after "weil" ("muss" belongs at the end), skips bullet 2 (does not mention picking up the debit card), gives vague "irgendwann" instead of a time, and omits her name.',
            ne: '६,५/१० मा झर्छ (२४ शब्द): रुममेटलाई धेरै औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया अन्त्यमा राखेन, बुँदा २ (नयाँ EC-कार्ड लिने कुरा) छुटायो, निश्चित समयको सट्टा "irgendwann" मात्र लेख्यो र आफ्नो नाम बिर्सियो।',
          },
        },
      },
      {
        teil: 2,
        taskType: 'email',
        title: 'Halbformelle E-Mail',
        suggestedMin: 18,
        targetWords: 35,
        minWordsKillSwitch: 18,
        pointsLabel: '10 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie sind letzte Woche innerhalb von Bremen umgezogen. Schreiben Sie eine E-Mail an Herrn Krüger von der Krankenkasse Nord (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Schreiben Sie, dass Sie umgezogen sind, und nennen Sie Ihre neue Adresse.',
            en: 'Write that you have moved and give your new address.',
            ne: 'तपाईं नयाँ ठाउँमा सर्नुभएको कुरा र नयाँ ठेगाना लेख्नुहोस्।',
          },
          {
            de: 'Bitten Sie um eine neue Gesundheitskarte.',
            en: 'Ask for a new health insurance card.',
            ne: 'नयाँ स्वास्थ्य बीमा कार्डका लागि अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Fragen Sie, welches Dokument oder Foto Sie dafür schicken müssen.',
            en: 'Ask which document or photo you need to send for it.',
            ne: 'त्यसका लागि कुन कागज वा फोटो पठाउनुपर्छ भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Include all three points: move + concrete new street address, polite request for a new health insurance card, and question about which document or photo to send.',
            ne: 'तीनै बुँदा पूरा गर्नुहोस्: बसाइँसराइ र नयाँ ठेगाना, नयाँ स्वास्थ्य कार्डको अनुरोध, अनि कुन कागज वा फोटो पठाउनुपर्छ भन्ने प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite formal "Sie" throughout: "Sehr geehrter Herr Krüger," + capital "Sie / Ihnen" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म औपचारिक "Sie" राख्नुहोस्: "Sehr geehrter Herr Krüger," + ठूलो "Sie / Ihnen" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use clean Perfekt ("bin ... umgezogen"), polite "Könnten Sie mir bitte schreiben, welches ... senden muss?", and stay around 42–48 words.',
            ne: 'शुद्ध भूतकाल ("bin ... umgezogen"), विनम्र अप्रत्यक्ष प्रश्न ("Könnten Sie mir bitte schreiben, welches ... senden muss?"), र करिब ४२–४८ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrter Herr Krüger,\n\nich bin letzte Woche umgezogen und wohne jetzt in der Osterholzstraße 18 in Bremen. Deshalb möchte ich Sie bitten, mir eine neue Gesundheitskarte zuzuschicken. Könnten Sie mir bitte schreiben, welches Dokument oder Foto ich Ihnen dafür senden muss?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrter Herr Krüger,', 'clue'],
            ['bin letzte Woche umgezogen und wohne jetzt in der Osterholzstraße 18 in Bremen.', 'answer'],
            ['mir eine neue Gesundheitskarte zuzuschicken.', 'answer'],
            ['welches Dokument oder Foto ich Ihnen dafür senden muss?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Consistent formal "Sie" register with full-name closing, gives her exact new address, politely requests a new health insurance card, and asks cleanly in verb-final indirect word order which document or photo to send.',
            ne: 'पूरा १०/१० (४७ शब्द): पूरा नामसहित एकरूप औपचारिक "Sie" शैली, स्पष्ट नयाँ ठेगाना, नयाँ स्वास्थ्य कार्डको विनम्र अनुरोध, र कुन कागज वा फोटो पठाउनुपर्छ भन्ने शुद्ध अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Herr Krüger,\n\nich habe eine neue Wohnung in Bremen. Kannst du mir bitte bald eine neue Karte schicken? Vielen Dank für deine Hilfe!\n\nViele Grüße\nLakshmi',
          marks: [
            ['Hallo Herr Krüger,', 'trap'],
            ['neue Wohnung in Bremen.', 'trap'],
            ['Kannst du mir bitte bald eine neue Karte schicken?', 'trap'],
            ['deine Hilfe!', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (27 words): Mixes "Herr Krüger" with informal "Kannst du" and "deine Hilfe", leaves out the actual new street address, writes vague "Karte" instead of "Gesundheitskarte", completely skips bullet 3 (asking what document to send), and omits her surname.',
            ne: '६,५/१० मा झर्छ (२७ शब्द): "Herr Krüger" सँग अनौपचारिक "Kannst du" र "deine Hilfe" मिसायो, नयाँ सडक ठेगाना लेखेन, "Gesundheitskarte" को सट्टा "Karte" मात्र लेख्यो, बुँदा ३ (कुन कागज पठाउने) पूरै छुटायो र थर लेखेन।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Fragen · T2: Erzählen · T3: Aushandeln)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: {
    prepMin: 0,
    parts: [
      {
        teil: 1,
        title: 'Fragen zur Person',
        cardType: 'word-cards',
        prepMin: 0,
        speakMin: 4,
        modeLabel: {
          en: '4 topic cards',
          ne: '४ विषय कार्ड',
        },
        directionsDe:
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Bank, Versicherung & Verträge“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Bank, Versicherung & Verträge',
        cards: [
          {
            head: 'Karte 1 · Bankkonto',
            prompt: 'Girokonto / Filiale / Online-Banking',
            cue: 'Bei welcher Bank haben Sie ein Konto und nutzen Sie Online-Banking?',
          },
          {
            head: 'Karte 2 · Bezahlen (bar / Karte)',
            prompt: 'Bargeld / EC-Karte / Smartphone',
            cue: 'Bezahlen Sie im Alltag lieber bar oder mit Karte?',
          },
          {
            head: 'Karte 3 · Handyvertrag',
            prompt: 'Tarif / Prepaid / Kosten im Monat',
            cue: 'Haben Sie einen Handyvertrag oder eine Prepaid-Karte?',
          },
          {
            head: 'Karte 4 · Wichtige Dokumente',
            prompt: 'Verträge / Versicherung / Ordner',
            cue: 'Wo bewahren Sie Ihre wichtigen Dokumente und Verträge auf?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo! Ich fange gern mit meiner ersten Karte an: Bei welcher Bank haben Sie ein Konto und benutzen Sie oft Online-Banking?',
            en: 'Hello! I will start with my first card: Which bank do you have an account with, and do you often use online banking?',
            ne: 'नमस्ते! म पहिलो कार्डबाट सुरु गर्छु: तपाईंको खाता कुन बैंकमा छ र तपाईं अनलाइन बैंकिङ धेरै चलाउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Bezahlen Sie im Alltag lieber bar mit Münzen und Scheinen oder meistens mit Ihrer EC-Karte?',
            en: 'In everyday life, do you prefer paying in cash with coins and bills, or mostly with your debit card?',
            ne: 'दैनिक जीवनमा तपाईं नगदले पैसा तिर्न रुचाउनुहुन्छ कि धेरैजसो EC-कार्डले?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und noch meine letzte Frage: Wo bewahren Sie Ihre wichtigen Dokumente wie Ihren Mietvertrag oder Ihre Versicherung auf?',
            en: 'And my last question: Where do you keep your important documents like your rental contract or insurance papers?',
            ne: 'अनि मेरो अन्तिम प्रश्न: तपाईं भाडा सम्झौता वा बीमाजस्ता महत्त्वपूर्ण कागजपत्र कहाँ राख्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Guten Tag! Ich starte mit Karte 1: Bei welcher Bank haben Sie ein Konto und nutzen Sie Online-Banking?',
            marks: [
              ['Bei welcher Bank haben Sie ein Konto und nutzen Sie Online-Banking?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich habe ein kostenloses Studentenkonto bei der Sparkasse Bremen und nutze fast jeden Tag die Banking-App, weil ich damit meine Miete schnell überweisen kann. Und Sie – bezahlen Sie im Alltag lieber bar oder mit Karte?',
            marks: [
              ['kostenloses Studentenkonto bei der Sparkasse Bremen', 'answer'],
              ['weil ich damit meine Miete schnell überweisen kann.', 'answer'],
              ['bezahlen Sie im Alltag lieber bar oder mit Karte?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Im Supermarkt bezahle ich fast immer mit meiner EC-Karte, aber für die Bäckerei oder den Wochenmarkt habe ich gern etwas Bargeld dabei. Haben Sie eigentlich einen Handyvertrag oder eine Prepaid-Karte?',
            marks: [
              ['Haben Sie eigentlich einen Handyvertrag oder eine Prepaid-Karte?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich habe einen günstigen Handyvertrag ohne neues Smartphone für 11 Euro im Monat, weil ich ihn jeden Monat kündigen kann. Wo bewahren Sie denn Ihre wichtigen Dokumente und Verträge auf?',
            marks: [
              ['günstigen Handyvertrag ohne neues Smartphone für 11 Euro im Monat', 'answer'],
              ['weil ich ihn jeden Monat kündigen kann.', 'clue'],
              ['Wo bewahren Sie denn Ihre wichtigen Dokumente und Verträge auf?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Alle Papierbriefe von der Bank und der Krankenkasse liegen bei mir in einem Ordner im Regal, und die wichtigsten Seiten habe ich auch als Foto auf meinem Laptop gespeichert.',
            marks: [
              ['in einem Ordner im Regal', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das mache ich genauso! Dann findet man im Notfall sofort die richtige Vertragsnummer oder die Telefonnummer der Versicherung.',
            marks: [
              ['sofort die richtige Vertragsnummer oder die Telefonnummer der Versicherung.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a complete question ("Handyvertrag" -> "Haben Sie einen Handyvertrag oder eine Prepaid-Karte?"), answer in 2 connected sentences with a concrete "weil"-reason, and keep polite "Sie" steady across all four cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Handyvertrag" -> "Haben Sie einen Handyvertrag oder eine Prepaid-Karte?"), २ जोडिएका वाक्यमा ठोस "weil" कारणसहित जवाफ दिनुहोस्, अनि चारै कार्डमा औपचारिक "Sie" एकरूप राख्नुहोस्।',
        },
      },
      {
        teil: 2,
        title: 'Von sich erzählen',
        cardType: 'mindmap',
        prepMin: 0,
        speakMin: 5,
        modeLabel: {
          en: 'Personal monologue',
          ne: 'व्यक्तिगत वर्णन',
        },
        directionsDe:
          'Sie bekommen eine Aufgabenkarte mit einem Thema und vier Punkten. Erzählen Sie etwas über sich zu allen vier Punkten. Danach stellt Ihnen die Prüferin eine Frage.',
        promptTitle: 'Thema: Wie gehen Sie im Alltag mit Geld und Rechnungen um?',
        cards: [
          {
            head: 'Punkt 1 · Einkaufen',
            prompt: 'Supermarkt, Preise vergleichen, bar oder mit Karte',
            cue: 'Beim Einkaufen achte ich meistens darauf, …',
          },
          {
            head: 'Punkt 2 · Online-Banking',
            prompt: 'Miete überweisen, Kontostand prüfen, Banking-App',
            cue: 'Mit dem Online-Banking erledige ich …',
          },
          {
            head: 'Punkt 3 · Sparen',
            prompt: 'Monatsbudget, feste Summe zurücklegen, für Reisen',
            cue: 'Jeden Monat versuche ich …',
          },
          {
            head: 'Punkt 4 · Hilfe bei Verträgen',
            prompt: 'Mitbewohnerin, Verbraucherzentrale, genau lesen',
            cue: 'Wenn ich einen Vertrag oder eine Rechnung nicht verstehe, …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Wie gehen Sie im Alltag mit Geld und Rechnungen um?',
            en: 'Please tell us: How do you handle money and bills in everyday life?',
            ne: 'कृपया हामीलाई भन्नुहोस्: दैनिक जीवनमा तपाईं पैसा र बिलहरू कसरी व्यवस्थापन गर्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine Frage dazu: Schreiben Sie Ihre Ausgaben lieber in ein kleines Heft oder kontrollieren Sie alles nur in Ihrer Banking-App?',
            en: 'Thank you, Ms. Shrestha! One follow-up question: Do you prefer writing your expenses in a small notebook, or checking everything only in your banking app?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा थप प्रश्न: तपाईं आफ्नो खर्च सानो कापीमा टिप्न रुचाउनुहुन्छ कि बैंकिङ एपमा मात्र हेर्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, Sie sind jetzt dran. Erzählen Sie bitte: Wie gehen Sie im Alltag mit Geld und Rechnungen um?',
            marks: [
              ['Wie gehen Sie im Alltag mit Geld und Rechnungen um?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich im Alltag mit Geld und Rechnungen umgehe“. Beim Einkaufen im Supermarkt schreibe ich vorher immer eine Liste, vergleiche die Preise und bezahle meistens mit meiner EC-Karte. Für meine Miete und meine Handyrechnung benutze ich Online-Banking, weil ich in der App sofort meinen Kontostand sehen und Überweisungen pünktlich erledigen kann. Außerdem versuche ich jeden Monat ungefähr 50 Euro zu sparen, damit ich genug Geld für eine Reise nach Nepal oder für kleine Notfälle habe. Und wenn ich einmal einen schwierigen Vertrag oder einen Brief von der Versicherung nicht ganz verstehe, frage ich zuerst meine Mitbewohnerin Clara oder hole mir Hilfe bei der Verbraucherzentrale.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['vergleiche die Preise und bezahle meistens mit meiner EC-Karte.', 'answer'],
              ['benutze ich Online-Banking, weil ich in der App sofort meinen Kontostand sehen', 'answer'],
              ['jeden Monat ungefähr 50 Euro zu sparen', 'answer'],
              ['frage ich zuerst meine Mitbewohnerin Clara oder hole mir Hilfe bei der Verbraucherzentrale.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Schreiben Sie Ihre Ausgaben lieber in ein kleines Heft oder kontrollieren Sie alles nur in Ihrer Banking-App?',
            marks: [
              ['in ein kleines Heft oder kontrollieren Sie alles nur in Ihrer Banking-App?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich kontrolliere das meiste direkt in meiner Banking-App, weil dort alle Kartenzahlungen automatisch gespeichert sind. Nur wenn ich auf dem Wochenmarkt bar bezahle, mache ich mir kurz eine Notiz auf dem Handy, damit ich den Überblick behalte.',
            marks: [
              ['direkt in meiner Banking-App, weil dort alle Kartenzahlungen automatisch gespeichert sind.', 'answer'],
              ['mache ich mir kurz eine Notiz auf dem Handy', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 minutes of prep time, start smoothly with "Mein Thema ist …" and visit all 4 spokes (Einkaufen, Online-Banking, Sparen, Hilfe bei Verträgen) without pausing. In the follow-up answer, state a clear habit and back it up with "weil".',
          ne: 'तयारी समय शून्य हुने भएकाले सीधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा (Einkaufen, Online-Banking, Sparen, Hilfe bei Verträgen) नरोकी बोल्नुहोस्। थप प्रश्नमा स्पष्ट बानी र "weil" कारण बताउनुहोस्।',
        },
      },
      {
        teil: 3,
        title: 'Etwas aushandeln',
        cardType: 'calendar',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Calendar negotiation',
          ne: 'क्यालेन्डर मिलाउने',
        },
        directionsDe:
          'Sie möchten am Mittwoch gemeinsam mit Ihrer Partnerin oder Ihrem Partner zuerst zur Sparkasse am Markt gehen und danach zusammen im Handyshop „NordFunk“ nach einem günstigeren Handytarif fragen. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Mittwoch – Bankfiliale & Handyshop',
        cards: [
          {
            head: '08:30 – 12:00 Uhr · Belegt',
            prompt: 'Vorlesung und Deutschkurs an der Uni',
            cue: 'Absagen: Tut mir leid, am Vormittag um 10 Uhr kann ich nicht, weil …',
          },
          {
            head: '12:30 – 14:00 Uhr · Belegt',
            prompt: 'Telefontermin mit der Krankenkasse Nord & Mittagessen',
            cue: 'Absagen: Um 13 Uhr geht es leider noch nicht, da habe ich …',
          },
          {
            head: '14:30 – 17:00 Uhr · FREI',
            prompt: 'Zeit für die Sparkasse am Markt und den Handyshop NordFunk',
            cue: 'Vorschlagen: Wie wäre es ab 14 Uhr 30 oder um 15 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Nebenjob im Café am Bahnhof',
            cue: 'Grenze nennen: Ab halb sechs muss ich leider schon bei meinem Nebenjob sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Wir wollten doch am Mittwoch zusammen zur Sparkasse und danach in den Handyshop NordFunk gehen! Passt es dir schon vormittags um 10 Uhr?',
            en: 'We wanted to go to the Sparkasse together and then to the NordFunk phone shop on Wednesday! Does 10 AM in the morning work for you?',
            ne: 'हामी बुधबार सँगै स्पारकासे बैंक र त्यसपछि नर्डफङ्क मोबाइल पसल जाने हो नि! के तिमीलाई बिहान १० बजे नै मिल्छ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Um 14 Uhr 30 muss ich leider noch kurz meine Waschmaschine ausräumen, aber um 15 Uhr bin ich in der Stadt. Passt 15 Uhr für dich, und wo treffen wir uns?',
            en: 'At 2:30 PM I still have to quickly unload my washing machine, but I can be downtown at 3 PM. Does 3 PM work for you, and where should we meet?',
            ne: 'दिउँसो २:३० बजे त मैले वासिङ मेसिनबाट लुगा निकाल्नुपर्छ, तर ३ बजे सहरमा पुग्छु। तिमीलाई ३ बजे मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann gehen wir am Mittwoch zusammen zur Sparkasse und danach in den Handyshop? Hast du schon vormittags um 10 Uhr Zeit?',
            marks: [
              ['schon vormittags um 10 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich bis 12 Uhr an der Uni bin. Und von halb eins bis 14 Uhr habe ich einen Telefontermin mit der Krankenkasse Nord und esse kurz zu Mittag. Wie wäre es um 14 Uhr 30?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich bis 12 Uhr an der Uni bin.', 'clue'],
              ['Wie wäre es um 14 Uhr 30?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hm, um halb drei schaffe ich es leider noch nicht ganz, weil ich zu Hause noch etwas erledigen muss. Aber um 15 Uhr bin ich frei! Geht 15 Uhr für dich?',
            marks: [
              ['um halb drei schaffe ich es leider noch nicht ganz', 'trap'],
              ['um 15 Uhr bin ich frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 15 Uhr passt super! Ab 17 Uhr 30 muss ich zwar bei meinem Nebenjob im Café sein, aber zwei Stunden reichen locker für die Sparkasse und den Handyshop. Sollen wir uns direkt vor dem Eingang der Sparkasse am Markt treffen?',
            marks: [
              ['15 Uhr passt super!', 'answer'],
              ['Ab 17 Uhr 30 muss ich zwar bei meinem Nebenjob im Café sein', 'clue'],
              ['direkt vor dem Eingang der Sparkasse am Markt treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Klasse Idee, von dort sind es ja nur drei Minuten zu Fuß bis zum Handyshop NordFunk! Also Mittwoch um 15 Uhr vor der Sparkasse am Markt.',
            marks: [
              ['Mittwoch um 15 Uhr vor der Sparkasse am Markt.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Vergiss deinen Ausweis und deine Studienbescheinigung nicht, damit wir das günstige Angebot bekommen. Bis Mittwoch um drei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['Bis Mittwoch um drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never agree to a busy slot just to end fast! Decline busy morning and midday slots politely with calendar reasons ("weil ..."), propose your free afternoon window (14:30–17:00), mention your 17:30 limit, and confirm BOTH the agreed time (15:00) and exact meeting spot.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! बिहान र दिउँसोका व्यस्त समय क्यालेन्डरको कारण ("weil ...") दिएर विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१४:३०–१७:००) प्रस्ताव गर्नुहोस्, १७:३० को सीमा बताउनुहोस्, अनि अन्त्यमा समय (१५:००) र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_18
