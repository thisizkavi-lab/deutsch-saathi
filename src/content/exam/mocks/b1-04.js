// Goethe-Zertifikat B1 — Übungssatz 04 · Verkehr & Umwelt
// Complete official-length B1 exam (30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen).
// 100% original B1 German calibrated to post-1996 Duden spelling and everyday mobility & environment topics.

export const MOCK_B1_04 = {
  id: 'b1-04',
  level: 'b1',
  title: 'Übungssatz 04 · Verkehr & Umwelt',

  // ===========================================================================
  // MODUL 1: HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf kurze Texte (2× · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf kurze Texte',
        plays: 2,
        preReadSec: 15,
        directionsDe:
          'Sie hören fünf kurze Durchsagen, Nachrichten und Radiobeiträge jeweils zweimal. Zu jedem Text bearbeiten Sie zwei Aufgaben: Entscheiden Sie zuerst zwischen „Richtig“ und „Falsch“ und wählen Sie danach die passende Antwort (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Der Bus zum Stadtpark fährt heute pünktlich ab.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wo können Fahrgäste stattdessen einsteigen?',
            options: [
              { key: 'a', label: 'a', text: 'Am Hauptplatz.' },
              { key: 'b', label: 'b', text: 'Vor der Stadtbibliothek.' },
              { key: 'c', label: 'c', text: 'Am Südbahnhof.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // Text 1 (Aufgaben 1–2)
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Liebe Fahrgäste im Regional-Express 14 nach Marburg, bitte beachten Sie eine wichtige Änderung. Wegen umgestürzter Äste nach dem Sturm gestern Abend ist die Strecke ab Gießen zurzeit gesperrt.',
                marks: [
                  ['nach Marburg', 'trap'],
                  ['wichtige Änderung', 'clue'],
                  ['Strecke ab Gießen zurzeit gesperrt', 'clue'],
                ],
              },
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Deshalb endet dieser Zug heute leider schon in Gießen auf Gleis fünf. Für die Weiterfahrt nach Marburg stehen direkt am Busbahnhof Ost Ersatzbusse bereit, die alle zwanzig Minuten abfahren. Ihre Fahrkarten gelten dort selbstverständlich weiter.',
                marks: [
                  ['endet dieser Zug heute leider schon in Gießen', 'answer'],
                  ['Ersatzbusse bereit', 'clue'],
                  ['Ihre Fahrkarten gelten dort selbstverständlich weiter', 'trap'],
                ],
              },
              {
                speaker: 'Zugbegleiter',
                gender: 'male',
                de: 'Ein Hinweis für alle, die ein Fahrrad dabei haben: Im Ersatzbus dürfen aus Platzgründen nur zusammengeklappte Räder mitfahren. Wenn Sie ein normales Rad mitnehmen möchten, warten Sie bitte in Gießen auf den nächsten Regionalzug in vierzig Minuten – bis dahin soll das Gleis wieder frei sein.',
                marks: [
                  ['nur zusammengeklappte Räder mitfahren', 'trap'],
                  ['Wenn Sie ein normales Rad mitnehmen möchten', 'clue'],
                  ['warten Sie bitte in Gießen auf den nächsten Regionalzug', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Regional-Express 14 fährt heute ohne Umstieg bis nach Marburg.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zielort-Falle',
                  en: 'Normal Destination Trap',
                  ne: 'नियमित गन्तव्यको जाल',
                },
                evidence: 'Deshalb endet dieser Zug heute leider schon in Gießen auf Gleis fünf.',
                explain: {
                  en: 'The conductor announces "nach Marburg" right at the start, which sounds like the train goes all the way. Right after, he cancels that: fallen branches blocked the track, so the train ends early in Gießen.',
                  ne: 'सुरुमै "nach Marburg" भन्दा ट्रेन त्यहीँसम्म पुग्छ जस्तो लाग्छ, तर लगत्तै आँधीले हाँगा खसेर बाटो बन्द भएकाले ट्रेन Gießen मै रोकिन्छ भनिन्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was sollen Fahrgäste mit einem normalen Fahrrad tun?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sollen das Fahrrad in den Ersatzbus laden.' },
                  { key: 'b', label: 'b', text: 'Sie sollen die nächste Regionalbahn abwarten.' },
                  { key: 'c', label: 'c', text: 'Sie müssen in Gießen ein neues Ticket lösen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausnahme-Falle',
                  en: 'Exception Detail Trap',
                  ne: 'अपवाद विवरणको जाल',
                },
                evidence: 'Wenn Sie ein normales Rad mitnehmen möchten, warten Sie bitte in Gießen auf den nächsten Regionalzug',
                explain: {
                  en: 'Option a is a trap because only folding bikes fit on the replacement bus. Option c fails because tickets remain valid. Normal bike riders are told to wait for the next regional train in 40 minutes.',
                  ne: 'विकल्प a गलत हो किनभने बसमा फोल्ड हुने साइकल मात्र लान मिल्छ। विकल्प c पनि गलत छ किनभने पुरानै टिकट चल्छ। सामान्य साइकल भएकाले ४० मिनेटपछिको अर्को ट्रेन कुर्नुपर्छ।',
                },
              },
            ],
          },

          // Text 2 (Aufgaben 3–4)
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Berger',
                gender: 'female',
                de: 'Guten Tag, Herr Albers, hier spricht Sabine Berger von der Carsharing-Zentrale Stadtmobil Süd. Sie haben für Samstagmorgen um acht Uhr unseren kleinen Elektrowagen an der Station Westpark gebucht.',
                marks: [
                  ['kleinen Elektrowagen', 'trap'],
                  ['Station Westpark', 'trap'],
                ],
              },
              {
                speaker: 'Frau Berger',
                gender: 'female',
                de: 'Leider musste genau dieses Fahrzeug heute Morgen wegen eines kaputten Seitenspiegels in die Werkstatt. Wir haben für Sie aber sofort ein etwas größeres Hybridauto reserviert – selbstverständlich ohne Aufpreis, Sie zahlen also genau den vereinbarten Betrag.',
                marks: [
                  ['in die Werkstatt', 'trap'],
                  ['etwas größeres Hybridauto', 'clue'],
                  ['ohne Aufpreis, Sie zahlen also genau den vereinbarten Betrag', 'answer'],
                ],
              },
              {
                speaker: 'Frau Berger',
                gender: 'female',
                de: 'Bitte holen Sie den Wagen am Samstag direkt an unserer Station am Bahnhofsplatz ab; Ihre Kundenkarte öffnet das Auto wie gewohnt. Falls Ihnen das nicht passt, können Sie die Buchung bis Freitag achtzehn Uhr kostenlos in der App stornieren.',
                marks: [
                  ['direkt an unserer Station am Bahnhofsplatz', 'answer'],
                  ['bis Freitag achtzehn Uhr kostenlos in der App stornieren', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Herr Albers muss für das größere Ersatzauto extra Geld bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Upgrade-Falle',
                  en: 'Bigger-Means-Pricier Trap',
                  ne: 'ठूलो भए महँगो हुने अनुमानको जाल',
                },
                evidence: 'selbstverständlich ohne Aufpreis, Sie zahlen also genau den vereinbarten Betrag',
                explain: {
                  en: 'Even though he gets a larger hybrid car, Frau Berger stresses "ohne Aufpreis" (no surcharge) and that he pays the exact price already agreed upon.',
                  ne: 'अलि ठूलो हाइब्रिड गाडी पाए पनि "ohne Aufpreis" (थप शुल्क नलाग्ने) र पहिले तोकिएकै पैसा तिरे पुग्ने स्पष्ट भनिएको छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo steht das reservierte Hybridauto am Samstag?',
                options: [
                  { key: 'a', label: 'a', text: 'An der Station Westpark.' },
                  { key: 'b', label: 'b', text: 'Vor der Autowerkstatt.' },
                  { key: 'c', label: 'c', text: 'An der Station am Bahnhofsplatz.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ortswechsel-Falle',
                  en: 'Location Switch Trap',
                  ne: 'स्थान परिवर्तनको जाल',
                },
                evidence: 'Bitte holen Sie den Wagen am Samstag direkt an unserer Station am Bahnhofsplatz ab',
                explain: {
                  en: 'Westpark was his original booking and the workshop has the broken electric car. The replacement hybrid is waiting at Bahnhofsplatz.',
                  ne: 'Westpark पुरानो बुकिङको ठाउँ हो र वर्कसपमा बिग्रेको गाडी छ। नयाँ हाइब्रिड गाडीचाहिँ Bahnhofsplatz स्टेसनमा राखिएको छ।',
                },
              },
            ],
          },

          // Text 3 (Aufgaben 5–6)
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Und hier eine gute Nachricht für alle Pendler in unserer Region: Diesen Sonntag um zehn Uhr eröffnet die Stadt endlich den neuen, sechs Kilometer langen Radschnellweg entlang der Lahn.',
                marks: [
                  ['Diesen Sonntag um zehn Uhr', 'clue'],
                  ['neuen, sechs Kilometer langen Radschnellweg', 'clue'],
                ],
              },
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Ursprünglich sollte die Strecke schon im Mai fertig sein, aber der viele Regen im Frühjahr hat die Bauarbeiten um mehrere Wochen verschoben. Zur Eröffnung gibt es am Sonntag kostenlose Fahrradchecks und Getränke am Bootshaus.',
                marks: [
                  ['Ursprünglich', 'clue'],
                  ['schon im Mai fertig', 'trap'],
                  ['Bauarbeiten um mehrere Wochen verschoben', 'answer'],
                ],
              },
              {
                speaker: 'Radiosprecherin',
                gender: 'female',
                de: 'Ab Montag gilt außerdem eine neue Regelung: Der alte, schmale Uferpfad direkt am Wasser ist dann ausschließlich für Fußgänger und Familien mit Kinderwagen gedacht, damit sich niemand mehr in die Quere kommt.',
                marks: [
                  ['Ab Montag', 'clue'],
                  ['alte, schmale Uferpfad', 'clue'],
                  ['ausschließlich für Fußgänger und Familien mit Kinderwagen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Der neue Radweg am Fluss konnte wie geplant schon im Mai eröffnet werden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Plan-vs.-Wirklichkeit-Falle',
                  en: 'Original Plan Trap',
                  ne: 'पुरानो योजना र वास्तविकताको जाल',
                },
                evidence: 'Ursprünglich sollte die Strecke schon im Mai fertig sein, aber der viele Regen im Frühjahr hat die Bauarbeiten um mehrere Wochen verschoben.',
                explain: {
                  en: '"Ursprünglich sollte..." signals a canceled plan. Heavy spring rain pushed construction back by several weeks, so it only opens this Sunday.',
                  ne: '"Ursprünglich sollte..." ले पहिलेको योजना मात्र जनाउँछ। वसन्तमा धेरै पानी परेकाले काम हप्तौँ ढिलो भयो र अहिले आइतबार मात्र खुल्दै छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wer darf ab Montag den alten schmalen Weg direkt am Wasser nutzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur Menschen zu Fuß und mit Kinderwagen.' },
                  { key: 'b', label: 'b', text: 'Berufspendler mit schnellen E-Bikes.' },
                  { key: 'c', label: 'c', text: 'Langsame Radfahrer und Fußgänger gemeinsam.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschließlich-Falle',
                  en: 'Exclusive-Use Trap',
                  ne: '"मात्र" नियमको जाल',
                },
                evidence: 'Der alte, schmale Uferpfad direkt am Wasser ist dann ausschließlich für Fußgänger und Familien mit Kinderwagen gedacht',
                explain: {
                  en: 'The key word is "ausschließlich" (exclusively). Cyclists move onto the new wide bike lane, leaving the old riverbank path strictly for walkers and strollers.',
                  ne: '"ausschließlich" (केवल/मात्र) मुख्य शब्द हो। साइकल यात्रु नयाँ बाटोमा जान्छन् र पुरानो साँघुरो बाटो पैदल यात्रु अनि बालगाडीका लागि मात्र रहन्छ।',
                },
              },
            ],
          },

          // Text 4 (Aufgaben 7–8)
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Liebe Besucherinnen und Besucher des Wertstoffhofs Nord, herzlich willkommen. Bitte sortieren Sie Papier, Altglas und Metall direkt in die grünen Container links hinter der Einfahrt; kaputte Elektrogeräte geben Sie in Halle drei ab.',
                marks: [
                  ['Papier, Altglas und Metall', 'trap'],
                  ['Halle drei', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Außerdem haben wir heute bis sechzehn Uhr wieder unseren beliebten Tauschtisch direkt beim Ausgang aufgebaut. Dort können Sie gut erhaltene Bücher, Geschirr oder funktionierende Kleingeräte abstellen und selbst etwas mitnehmen – natürlich völlig gratis.',
                marks: [
                  ['heute bis sechzehn Uhr', 'trap'],
                  ['Tauschtisch direkt beim Ausgang', 'clue'],
                  ['gut erhaltene Bücher, Geschirr oder funktionierende Kleingeräte abstellen und selbst etwas mitnehmen – natürlich völlig gratis', 'answer'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Bitte merken Sie sich für Ihren nächsten Besuch noch eine Änderung bei den Öffnungszeiten: Grünschnitt und Gartenabfälle nehmen wir mittwochs nicht mehr an. Bringen Sie Äste und Laub künftig bitte nur noch freitags oder samstags vorbei.',
                marks: [
                  ['Grünschnitt und Gartenabfälle', 'clue'],
                  ['mittwochs nicht mehr an', 'trap'],
                  ['nur noch freitags oder samstags', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Beim Ausgang des Wertstoffhofs kann man heute gratis intakte Haushaltssachen tauschen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Prüfung',
                  en: 'Synonym Match',
                  ne: 'समानार्थी अर्थ मिलान',
                },
                evidence: 'Dort können Sie gut erhaltene Bücher, Geschirr oder funktionierende Kleingeräte abstellen und selbst etwas mitnehmen – natürlich völlig gratis.',
                explain: {
                  en: '"Intakte Haushaltssachen" paraphrases "gut erhaltene ... Geschirr oder funktionierende Kleingeräte", and the swap table is right by the exit and free of charge.',
                  ne: '"intakte Haushaltssachen" को अर्थ यहाँ राम्ररी चलेका र नबिग्रेका घरायसी सामान ("gut erhaltene ... funktionierende Kleingeräte") हो, र बाहिर निस्कने ठाउँमा यो निःशुल्क छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wann dürfen Besucher künftig Gartenabfälle abgeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Immer mittwochs bis sechzehn Uhr.' },
                  { key: 'b', label: 'b', text: 'An allen Werktagen in Halle drei.' },
                  { key: 'c', label: 'c', text: 'Am Freitag und am Samstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negated Day Trap',
                  ne: 'निषेध गरिएको बारको जाल',
                },
                evidence: 'Bringen Sie Äste und Laub künftig bitte nur noch freitags oder samstags vorbei.',
                explain: {
                  en: 'Wednesday is specifically canceled ("mittwochs nicht mehr"), and 16:00 belonged to the swap table. Hall 3 is for electronics. Garden waste is now Friday and Saturday only.',
                  ne: 'बुधबार अब नलिने ("mittwochs nicht mehr") भनिएको छ, र हल ३ बिजुलीका सामानका लागि हो। बगैँचाको फोहोर शुक्रबार र शनिबार मात्र बुझाउन मिल्छ।',
                },
              },
            ],
          },

          // Text 5 (Aufgaben 9–10)
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Und jetzt noch das Ausflugswetter für das Wochenende im Überblick. Morgen am Samstag startet der Tag erst einmal ziemlich grau mit leichtem Nieselregen, also packen Sie früh morgens besser noch keine Wanderschuhe aus.',
                marks: [
                  ['Morgen am Samstag', 'clue'],
                  ['ziemlich grau mit leichtem Nieselregen', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Erst am Samstagnachmittag lockern die Wolken auf und es wird freundlich bei einundzwanzig Grad. Am Sonntag dagegen scheint die Sonne schon ab dem Frühstück, perfekt für einen Besuch im Botanischen Park.',
                marks: [
                  ['Erst am Samstagnachmittag', 'clue'],
                  ['Am Sonntag dagegen scheint die Sonne schon ab dem Frühstück', 'trap'],
                  ['Botanischen Park', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Noch ein Tipp zur Anreise: Der große Parkplatz vor dem Botanischen Park bleibt wegen Bauarbeiten am Eingang das ganze Wochenende geschlossen. Nehmen Sie am besten die Straßenbahnlinie vier – sie fährt samstags und sonntags alle zehn Minuten direkt bis vors Tor.',
                marks: [
                  ['Parkplatz vor dem Botanischen Park bleibt wegen Bauarbeiten', 'trap'],
                  ['Nehmen Sie am besten die Straßenbahnlinie vier', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Am Samstagvormittag soll bereits die Sonne scheinen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Tageszeit-Falle',
                  en: 'Time-of-Day Trap',
                  ne: 'दिनको समय साटिने जाल',
                },
                evidence: 'Morgen am Samstag startet der Tag erst einmal ziemlich grau mit leichtem Nieselregen',
                explain: {
                  en: 'Saturday morning starts gray with light drizzle. Sun only appears in the afternoon (and Sunday morning is sunny from breakfast).',
                  ne: 'शनिबार बिहान बादल र सिमसिमे पानी पर्छ। घाम त शनिबार दिउँसोपछि मात्र लाग्छ — बिहानै घाम लाग्नेचाहिँ आइतबार हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Wie empfiehlt das Radio die Fahrt zum Botanischen Park?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem eigenen Auto bis zum großen Parkplatz.' },
                  { key: 'b', label: 'b', text: 'Mit der Straßenbahn Nummer vier.' },
                  { key: 'c', label: 'c', text: 'Zu Fuß über den neuen Wanderweg.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gesperrt-Falle',
                  en: 'Closed-Facility Trap',
                  ne: 'बन्द सुविधाको जाल',
                },
                evidence: 'Nehmen Sie am besten die Straßenbahnlinie vier – sie fährt samstags und sonntags alle zehn Minuten direkt bis vors Tor.',
                explain: {
                  en: 'Driving is discouraged because the parking lot is closed for construction all weekend. Tram line 4 stops right outside the park gate every 10 minutes.',
                  ne: 'निर्माण कार्यले गर्दा पार्किङ पूरै बन्द छ, त्यसैले कार होइन, हरेक १० मिनेटमा गेटमै पुर्‍याउने ट्राम नम्बर ४ चढ्न सुझाव दिइएको छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie nehmen an einer Führung durch einen neu gestalteten Umweltpark teil. Sie hören die Begrüßung und die wichtigsten Hinweise nur EINMAL. Wählen Sie bei jeder Aufgabe (11–15) die richtige Antwort (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo beginnt die Führung?',
          options: [
            { key: 'a', label: 'a', text: 'Im Gewächshaus.' },
            { key: 'b', label: 'b', text: 'Am Nordeingang des Umweltparks.' },
            { key: 'c', label: 'c', text: 'Am Südausgang.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung im Umweltpark Grünau',
            turns: [
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Herzlich willkommen hier am Nordeingang unseres Umweltparks Grünau! Mein Name ist Miriam Brandt und ich freue mich sehr, Sie heute rund neunzig Minuten lang durch unser Gelände zu begleiten.',
                marks: [
                  ['am Nordeingang unseres Umweltparks Grünau', 'clue'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Kaum zu glauben, wenn man heute die vielen jungen Bäume sieht: Noch vor zwölf Jahren lag genau auf dieser Fläche ein alter Güterbahnhof. Einige alte Stahlschienen haben wir bewusst im Gras liegen lassen, damit man die Geschichte des Ortes noch erkennen kann. Viele Besucher vermuten zuerst eine frühere Fabrik, aber hier wurden früher wirklich nur Waren verladen.',
                marks: [
                  ['Noch vor zwölf Jahren', 'clue'],
                  ['ein alter Güterbahnhof', 'answer'],
                  ['frühere Fabrik', 'trap'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Unser zweiter Halt führt gleich zu den großen Dachflächen unserer Holzpavillons. Dort fangen wir das gesamte Regenwasser auf und leiten es in riesige unterirdische Tanks. Dieses Wasser nutzen unsere Gärtner im heißen Sommer, um die jungen Obstbäume und Gemüsebeete zu gießen. Baden darf man im flachen Teich daneben übrigens nicht – der gehört allein den Fröschen und Wasservögeln.',
                marks: [
                  ['gesamte Regenwasser auf', 'clue'],
                  ['um die jungen Obstbäume und Gemüsebeete zu gießen', 'answer'],
                  ['Baden darf man im flachen Teich daneben übrigens nicht', 'trap'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Besonders stolz sind wir auf unsere große Wildblumenwiese im Mittelteil des Parks. Auf den erhöhten Holzstegen dürfen Sie gern stehen bleiben und so viele Fotos von Bienen und Schmetterlingen machen, wie Sie möchten.',
                marks: [
                  ['Holzstegen dürfen Sie gern stehen bleiben', 'trap'],
                  ['Fotos von Bienen und Schmetterlingen machen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Eine wichtige Bitte habe ich aber an alle: Verlassen Sie dort niemals die Wege, laufen Sie nicht in das hohe Gras hinein und pflücken Sie keine Blumen. Schon ein paar Schritte zerstören die Nester seltener Wildbienen.',
                marks: [
                  ['wichtige Bitte', 'clue'],
                  ['laufen Sie nicht in das hohe Gras hinein und pflücken Sie keine Blumen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Nach dem Rundgang durch das kleine Klimahaus – der Eintritt dort ist in Ihrer Führung bereits enthalten – legen wir um halb zwölf am Bio-Kiosk eine zwanzigminütige Pause ein. Dort bekommen Sie frisches Leitungswasser kostenlos oder können einen Kaffee kaufen. Für Kinder gibt es sonntagnachmittags auch eine Bastelwerkstatt für Insektenhotels, aber heute Mittag bleiben wir einfach als Gruppe zusammen.',
                marks: [
                  ['Eintritt dort ist in Ihrer Führung bereits enthalten', 'trap'],
                  ['um halb zwölf am Bio-Kiosk eine zwanzigminütige Pause ein', 'answer'],
                  ['Bastelwerkstatt für Insektenhotels', 'trap'],
                ],
              },
              {
                speaker: 'Frau Brandt',
                gender: 'female',
                de: 'Unsere Tour endet gegen zwölf Uhr fünfundvierzig am Südausgang neben dem kleinen Parkladen. Zeigen Sie dort ruhig Ihren grünen Teilnehmer-Aufkleber vor: Damit erhalten Sie heute zehn Prozent Rabatt auf alle Blumensamen und wiederverwendbaren Stofftaschen. Leihfahrräder am Bahnhof nebenan kosten leider den normalen Preis. So, dann starten wir!',
                marks: [
                  ['am Südausgang', 'trap'],
                  ['grünen Teilnehmer-Aufkleber', 'clue'],
                  ['zehn Prozent Rabatt auf alle Blumensamen und wiederverwendbaren Stofftaschen', 'answer'],
                  ['Leihfahrräder', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was befand sich früher auf dem Gelände des Umweltparks?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein alter Güterbahnhof.' },
                  { key: 'b', label: 'b', text: 'Eine stillgelegte Fabrik.' },
                  { key: 'c', label: 'c', text: 'Ein städtischer Obstgarten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Vermutungs-Falle',
                  en: 'False-Guess Trap',
                  ne: 'गलत अनुमानको जाल',
                },
                evidence: 'Noch vor zwölf Jahren lag genau auf dieser Fläche ein alter Güterbahnhof.',
                explain: {
                  en: 'Frau Brandt mentions that visitors often guess an old factory ("vermuten zuerst eine frühere Fabrik"), then corrects it: it was actually an old freight train station (Güterbahnhof).',
                  ne: 'धेरैजनाले पुरानो कारखाना थियो होला भनेर अनुमान गर्छन्, तर वास्तवमा त्यहाँ पुरानो मालवाहक रेल स्टेसन ("alter Güterbahnhof") थियो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wofür wird das gesammelte Regenwasser verwendet?',
                options: [
                  { key: 'a', label: 'a', text: 'Für einen Natur-Badeteich.' },
                  { key: 'b', label: 'b', text: 'Für das Bewässern der Pflanzen.' },
                  { key: 'c', label: 'c', text: 'Für das kostenlose Trinkwasser am Kiosk.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verb-Synonym-Falle',
                  en: 'Verb Synonym Trap',
                  ne: 'क्रिया समानार्थीको जाल',
                },
                evidence: 'Dieses Wasser nutzen unsere Gärtner im heißen Sommer, um die jungen Obstbäume und Gemüsebeete zu gießen.',
                explain: {
                  en: '"Gießen" (to water) is paraphrased as "das Bewässern". Option a fails because swimming is forbidden in the pond, and drinking water at the kiosk is tap water.',
                  ne: 'अडियोमा भनिएको "gießen" (पानी हाल्ने) लाई विकल्पमा "Bewässern" भनेर दिइएको छ। पोखरीमा पौडी खेल्न मनाही छ र कियोस्कको पानी धाराको हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was ist bei der Wildblumenwiese nicht erlaubt?',
                options: [
                  { key: 'a', label: 'a', text: 'Von den Holzstegen aus Insekten zu fotografieren.' },
                  { key: 'b', label: 'b', text: 'Auf den Wegen kurz anzuhalten.' },
                  { key: 'c', label: 'c', text: 'Durch das hohe Gras zu gehen oder Blumen abzureißen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Erlaubt-vs.-Verboten-Falle',
                  en: 'Allowed vs. Forbidden Trap',
                  ne: 'अनुमति र निषेधको जाल',
                },
                evidence: 'laufen Sie nicht in das hohe Gras hinein und pflücken Sie keine Blumen',
                explain: {
                  en: 'Stopping on the wooden walkways and taking photos are explicitly allowed. Walking into the tall grass and picking ("pflücken" = "abreißen") flowers are forbidden.',
                  ne: 'काठको बाटोमा उभिएर फोटो खिच्न पाइन्छ। अग्लो घाँसमा छिर्न र फूल टिप्न ("pflücken") मात्र निषेध गरिएको छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was steht um elf Uhr dreißig auf dem Programm?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Workshop zum Bauen von Insektenhotels.' },
                  { key: 'b', label: 'b', text: 'Eine kurze Pause am Bio-Kiosk.' },
                  { key: 'c', label: 'c', text: 'Das Ende der Führung am Südausgang.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Uhrzeit-Zuordnungs-Falle',
                  en: 'Schedule Mix-Up Trap',
                  ne: 'समय-तालिका साटिने जाल',
                },
                evidence: 'legen wir um halb zwölf am Bio-Kiosk eine zwanzigminütige Pause ein',
                explain: {
                  en: '"Halb zwölf" equals 11:30! The insect-hotel workshop is only on Sunday afternoons for children, and the tour finishes at 12:45.',
                  ne: '"halb zwölf" भनेको ११:३० हो! त्यति बेला बायो-कियोस्कमा २० मिनेट विश्राम हुन्छ। कीराको घर बनाउने कार्यक्रम आइतबार दिउँसो केटाकेटीका लागि मात्र हो।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Vorteil bringt der grüne Teilnehmer-Aufkleber heute?',
                options: [
                  { key: 'a', label: 'a', text: 'Freien Eintritt ins Klimahaus.' },
                  { key: 'b', label: 'b', text: 'Günstigere Preise auf bestimmte Artikel im Parkladen.' },
                  { key: 'c', label: 'c', text: 'Eine kostenlose Stunde mit einem Leihfahrrad.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Verwechslungs-Falle',
                  en: 'Perk Mix-Up Trap',
                  ne: 'सुविधा अलमलको जाल',
                },
                evidence: 'Damit erhalten Sie heute zehn Prozent Rabatt auf alle Blumensamen und wiederverwendbaren Stofftaschen.',
                explain: {
                  en: 'The Klimahaus entry is already part of the tour itself, and rental bikes cost full price. The sticker gives 10% off flower seeds and cloth bags in the park shop.',
                  ne: 'Klimahaus को प्रवेश पहिले नै टुरमा समावेश छ र भाडाको साइकलमा छुट छैन। हरियो स्टिकर देखाउँदा पसलमा फूलको बीउ र कपडाको झोलामा १०% छुट पाइन्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich zufällig am Bahnhof treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie für die Aussagen 16 bis 22: Sind sie „Richtig“ oder „Falsch“?',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katja und Timo warten auf denselben Regionalzug.',
          answer: 'Falsch',
        },
        clips: [
          {
            label: 'Gespräch am Bahnhof',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hey Katja! Dich habe ich ja ewig nicht am Bahnhof gesehen. Musst du auch Richtung Wiesbaden?',
                marks: [
                  ['Richtung Wiesbaden', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Hallo Timo! Nee, ich fahre in die andere Richtung nach Bingen zu einer Kundin. Und dass du mich hier siehst, hat einen guten Grund: Vor einem Vierteljahr habe ich meinen alten Kleinwagen endlich verkauft.',
                marks: [
                  ['in die andere Richtung', 'clue'],
                  ['Vor einem Vierteljahr habe ich meinen alten Kleinwagen endlich verkauft', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Echt jetzt? Ganz ohne eigenes Auto? Verlierst du denn morgens auf dem Weg ins Büro nicht wahnsinnig viel Zeit?',
                marks: [
                  ['Verlierst du denn morgens', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Das dachte ich am Anfang auch! Aber über den neuen Radweg am Rhein entlang bin ich mit meinem E-Bike sogar zehn Minuten schneller im Büro als früher im Berufsverkehr.',
                marks: [
                  ['Das dachte ich am Anfang auch!', 'clue'],
                  ['sogar zehn Minuten schneller im Büro', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Wow, zehn Minuten schneller! Ich stehe jeden Morgen im Stau auf der Brücke, und auf dem Firmenparkplatz sind fast immer alle Plätze belegt. Manchmal drehe ich eine Viertelstunde lang Runden im Viertel, bis ich irgendwo eine Lücke finde.',
                marks: [
                  ['fast immer alle Plätze belegt', 'answer'],
                  ['drehe ich eine Viertelstunde lang Runden', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Das klingt total stressig. Und wenn es regnet, nehme ich einfach die S-Bahn mit dem Deutschlandticket. Das kostet im Monat deutlich weniger als Versicherung, Benzin und Reparaturen zusammen.',
                marks: [
                  ['S-Bahn mit dem Deutschlandticket', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Stimmt schon. Nur: Wie machst du das bei größeren Einkäufen, zum Beispiel wenn du Getränkekisten oder schwere Sachen aus dem Baumarkt brauchst?',
                marks: [
                  ['bei größeren Einkäufen', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Dafür bin ich bei einem Carsharing-Anbieter angemeldet. Zwei Straßen weiter stehen immer drei Autos bereit, und für zwei Stunden zahle ich vielleicht zehn Euro. Das reicht mir völlig.',
                marks: [
                  ['Carsharing-Anbieter angemeldet', 'answer'],
                  ['für zwei Stunden zahle ich vielleicht zehn Euro', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Clever! Und wie machst du es im Sommerurlaub? Fliegst du dieses Jahr weg?',
                marks: [
                  ['im Sommerurlaub', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Nein, ich habe schon Tickets für den Nachtzug nach Wien gebucht! Man schläft im Abteil und wacht morgens mitten in der Stadt auf. Was habt ihr vor?',
                marks: [
                  ['ich habe schon Tickets für den Nachtzug nach Wien gebucht', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Meine Schwester und ich wollen fünf Tage lang am Elberadweg entlangfahren – ganz entspannt mit kleinen Pensionen unterwegs. Apropos Fahrrad: Mein altes Rad quietscht furchtbar, ich müsste die Bremsen mal richten lassen.',
                marks: [
                  ['am Elberadweg entlangfahren', 'trap'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Komm doch nächsten Monat mal in unser Reparatur-Café in der Neustadt! Jeden ersten Samstag treffen sich dort Leute aus dem Viertel und reparieren kostenlos Toaster, Lampen oder eben Fahrräder – man zahlt nur eventuelle Ersatzteile.',
                marks: [
                  ['Jeden ersten Samstag', 'answer'],
                  ['reparieren kostenlos Toaster, Lampen oder eben Fahrräder', 'answer'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Super Tipp, das merke ich mir! Eigentlich überlege ich auch, mir ein Klapprad für den Weg zum Bahnhof zuzulegen, damit ich endlich Zug fahren kann. Gekauft habe ich aber noch keins – mein Nachbar leiht mir nächste Woche erst mal seines zum Ausprobieren.',
                marks: [
                  ['Klapprad für den Weg zum Bahnhof', 'trap'],
                  ['Gekauft habe ich aber noch keins', 'answer'],
                  ['erst mal seines zum Ausprobieren', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Katja hat ihr Auto vor drei Monaten abgeschafft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitangaben-Synonym',
                  en: 'Time Expression Synonym',
                  ne: 'समयको समानार्थी शब्द',
                },
                evidence: 'Vor einem Vierteljahr habe ich meinen alten Kleinwagen endlich verkauft.',
                explain: {
                  en: '"Ein Vierteljahr" (a quarter of a year) equals exactly three months, and "verkauft" matches "abgeschafft" (got rid of).',
                  ne: '"ein Vierteljahr" भनेको वर्षको एक चौथाइ अर्थात् ठ्याक्कै तीन महिना हो, र कार बेचेको कुरा मिलेको छ।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Ohne Auto dauert Katjas Weg zur Arbeit jetzt länger.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erwartung-vs.-Ergebnis-Falle',
                  en: 'Expected vs. Actual Trap',
                  ne: 'सोचेको र वास्तविक नतिजाको जाल',
                },
                evidence: 'bin ich mit meinem E-Bike sogar zehn Minuten schneller im Büro als früher im Berufsverkehr.',
                explain: {
                  en: 'She first feared losing time ("Das dachte ich am Anfang auch"), but in reality she arrives ten minutes faster than in rush-hour traffic.',
                  ne: 'सुरुमा समय बढी लाग्छ कि भन्ने सोचेकी थिइन्, तर वास्तवमा ई-बाइकमा १० मिनेट छिटो अफिस पुग्छिन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Bei Timos Arbeitsplatz gibt es normalerweise genug freie Parkplätze.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Direct Opposite Trap',
                  ne: 'उल्टो अर्थको जाल',
                },
                evidence: 'auf dem Firmenparkplatz sind fast immer alle Plätze belegt. Manchmal drehe ich eine Viertelstunde lang Runden',
                explain: {
                  en: 'The exact opposite is true: the company lot is almost always full, and Timo often circles the neighborhood for 15 minutes.',
                  ne: 'ठ्याक्कै उल्टो कुरा छ — अफिसको पार्किङ सधैँजसो भरिन्छ र टिमोले १५ मिनेटसम्म खाली ठाउँ खोज्दै घुम्नुपर्छ।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für schwere Einkäufe mietet Katja bei Bedarf ein Auto.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Umschreibung-Erkennen',
                  en: 'Paraphrase Check',
                  ne: 'अर्थ बुझ्ने जाँच',
                },
                evidence: 'Dafür bin ich bei einem Carsharing-Anbieter angemeldet. Zwei Straßen weiter stehen immer drei Autos bereit',
                explain: {
                  en: 'When Timo asks about drinks crates or hardware-store runs, Katja explains she uses a nearby carsharing service for a couple of hours.',
                  ne: 'भारी सामान वा किनमेलका लागि नजिकैको कारसेयरिङबाट दुई घण्टाको लागि गाडी लिन्छु भन्छिन्, जुन "mietet bei Bedarf" सँग मिल्छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Timo plant für den Sommer eine Reise mit dem Nachtzug nach Wien.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen-Verwechslung',
                  en: 'Speaker Swap Trap',
                  ne: 'व्यक्ति साटिने जाल',
                },
                evidence: 'ich habe schon Tickets für den Nachtzug nach Wien gebucht!',
                explain: {
                  en: 'Classic speaker swap: Katja booked the night train to Vienna, whereas Timo is planning a five-day bike trip along the Elbe with his sister.',
                  ne: 'व्यक्ति साटिएको छ — भियना जाने रात्रि ट्रेनको टिकट कात्याले काटेकी हुन्, टिमो त बहिनीसँग एल्बे नदी छेउ साइकल यात्रामा जाँदै छन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Einmal im Monat können Nachbarn in Katjas Viertel kaputte Geräte reparieren lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Häufigkeits-Synonym',
                  en: 'Frequency Synonym',
                  ne: 'पटक-पटकको समानार्थी',
                },
                evidence: 'Jeden ersten Samstag treffen sich dort Leute aus dem Viertel und reparieren kostenlos Toaster, Lampen oder eben Fahrräder',
                explain: {
                  en: '"Jeden ersten Samstag" means once a month, and neighbors fix broken items like toasters, lamps, and bikes at the Repair Café.',
                  ne: '"Jeden ersten Samstag" (हरेक महिनाको पहिलो शनिबार) को अर्थ महिनामा एकपटक हो, जहाँ बिग्रिएका सामान निःशुल्क मर्मत गरिन्छ।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Timo besitzt bereits ein Klapprad für den täglichen Arbeitsweg.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Noch-nicht-Falle',
                  en: 'Not-Yet Trap',
                  ne: '"अझै भएको छैन" जाल',
                },
                evidence: 'Gekauft habe ich aber noch keins – mein Nachbar leiht mir nächste Woche erst mal seines zum Ausprobieren.',
                explain: {
                  en: 'He is only thinking about buying a folding bike and explicitly says "Gekauft habe ich aber noch keins" — he will test his neighbor’s bike first.',
                  ne: 'उनले फोल्डिङ साइकल किन्ने सोच मात्र बनाएका छन्, अझै किनेका छैनन् ("noch keins") — अर्को हप्ता छिमेकीको साइकल चलाएर हेर्दै छन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Radiodiskussion (2× · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Radiodiskussion',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören eine Diskussion im Radio zum Thema „Autofreie Innenstädte“. Sie hören den Beitrag ZWEIMAL. Ordnen Sie die Aussagen 23 bis 30 der richtigen Person zu: Moderatorin (a), Tobias Beck (b) oder Nadia Özkan (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Städte verringern die Zahl der Parkplätze im Zentrum.',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin' },
            { key: 'b', label: 'b', text: 'Tobias Beck' },
            { key: 'c', label: 'c', text: 'Nadia Özkan' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion: Autofreie Innenstadt',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Herzlich willkommen bei „Stadtgespräch“! Immer mehr Städte verringern Parkplätze im Zentrum und sperren Einkaufsstraßen für Autos. Darüber streiten Geschäftsleute und Anwohner in vielen Kommunen schon seit Jahren. Heute diskutiere ich darüber mit dem Stadtplaner Tobias Beck und der Buchhändlerin Nadia Özkan.',
                marks: [
                  ['verringern Parkplätze im Zentrum', 'clue'],
                  ['streiten Geschäftsleute und Anwohner in vielen Kommunen schon seit Jahren', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Beck',
                gender: 'male',
                de: 'Guten Tag! Ich sehe diese Entwicklung sehr positiv. Unsere Messungen in fünf Pilotstädten zeigen ganz klar: Wenn die Straßen breiter für Fußgänger werden, bleiben die Menschen länger im Zentrum, setzen sich in ein Café und kaufen am Ende sogar mehr ein als vorher.',
                marks: [
                  ['bleiben die Menschen länger im Zentrum', 'answer'],
                  ['kaufen am Ende sogar mehr ein als vorher', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Özkan',
                gender: 'female',
                de: 'Entschuldigung, Herr Beck, diese Zahlen klingen schön, aber im Alltag meines kleinen Buchladens sieht es oft anders aus. Erst einmal machen uns die engen Lieferzeiten Probleme: Wenn der Großhändler meine Bücherkisten nur zwischen sechs und acht Uhr morgens bringen darf, muss ich jeden Tag zwei Stunden vor Ladenöffnung dort sein.',
                marks: [
                  ['engen Lieferzeiten Probleme', 'answer'],
                  ['nur zwischen sechs und acht Uhr morgens', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das erleben sicher viele kleinere Betriebe. Wir haben vor der Sendung eine Umfrage unter unseren Hörerinnen und Hörern gemacht: Fast fünfzig Prozent lehnten ein völliges Fahrverbot in der Innenstadt ab, vor allem aus Sorge um die Erreichbarkeit.',
                marks: [
                  ['Umfrage unter unseren Hörerinnen und Hörern', 'clue'],
                  ['Fast fünfzig Prozent lehnten ein völliges Fahrverbot in der Innenstadt ab', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Özkan',
                gender: 'female',
                de: 'Genau das meine ich! Viele meiner Stammkundinnen sind über siebzig und wohnen in den Dörfern außerhalb. Wenn die direkten Parkplätze vor dem Marktplatz wegfallen und der Bus nur einmal pro Stunde fährt, kommen diese Menschen einfach nicht mehr in die Innenstadt.',
                marks: [
                  ['über siebzig und wohnen in den Dörfern außerhalb', 'answer'],
                  ['kommen diese Menschen einfach nicht mehr in die Innenstadt', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Beck',
                gender: 'male',
                de: 'Die Sorge um ältere Bürgerinnen und Bürger nehme ich total ernst, Frau Özkan. Natürlich darf niemand ausgeschlossen werden. Deshalb schlagen wir vor, kleine elektrische Shuttlebusse einzusetzen, die im Fünf-Minuten-Takt kostenlos vom Parkhaus am Stadtrand bis direkt vor die Geschäfte fahren.',
                marks: [
                  ['Die Sorge um ältere Bürgerinnen und Bürger nehme ich total ernst', 'trap'],
                  ['kleine elektrische Shuttlebusse einzusetzen', 'answer'],
                  ['vom Parkhaus am Stadtrand bis direkt vor die Geschäfte', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Herr Beck, neben dem Handel sprechen Sie als Planer oft auch über das Stadtklima. Welche Rolle spielen autofreie Zonen dabei?',
                marks: [
                  ['Stadtklima', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Beck',
                gender: 'male',
                de: 'Eine riesige! Asphaltierte Parkflächen heizen sich im Juli und August extrem auf. Wenn wir stattdessen Schattenbäume pflanzen, kleine Wasserflächen anlegen und Bänke aufstellen, sinkt die Temperatur auf den Plätzen spürbar – das hilft allen gegen die Sommerhitze.',
                marks: [
                  ['Schattenbäume pflanzen', 'answer'],
                  ['Bänke aufstellen', 'answer'],
                  ['hilft allen gegen die Sommerhitze', 'answer'],
                ],
              },
              {
                speaker: 'Nadia Özkan',
                gender: 'female',
                de: 'Gegen mehr Grün und kühlere Plätze hat ja niemand etwas! Aber mich stört, wenn das Rathaus solche Pläne von heute auf morgen dauerhaft beschließt. Viel klüger wäre es, eine autofreie Zone erst einmal ein halbes Jahr lang als Versuch zu testen und danach gemeinsam zu prüfen, was wirklich funktioniert.',
                marks: [
                  ['Gegen mehr Grün und kühlere Plätze hat ja niemand etwas', 'trap'],
                  ['erst einmal ein halbes Jahr lang als Versuch zu testen', 'answer'],
                  ['danach gemeinsam zu prüfen', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Beck',
                gender: 'male',
                de: 'Ein halbes Jahr Testphase finde ich tatsächlich einen guten Kompromiss – solange die Stadt in dieser Zeit auch die Busverbindungen deutlich verbessert und die Lieferfenster flexibel gestaltet.',
                marks: [
                  ['Testphase finde ich tatsächlich einen guten Kompromiss', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Damit haben Sie beide ja sogar einen gemeinsamen Nenner gefunden! Vielen Dank an Tobias Beck und Nadia Özkan für dieses spannende Gespräch – und liebe Hörerinnen und Hörer, schreiben Sie uns gern Ihre Erfahrungen in unsere App.',
                marks: [
                  ['gemeinsamen Nenner gefunden', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Breitere Wege für Fußgänger sorgen dafür, dass Leute länger bleiben und mehr kaufen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Experten-Aussage',
                  en: 'Expert Evidence Check',
                  ne: 'विशेषज्ञको भनाइ',
                },
                evidence: 'Wenn die Straßen breiter für Fußgänger werden, bleiben die Menschen länger im Zentrum, setzen sich in ein Café und kaufen am Ende sogar mehr ein als vorher.',
                explain: {
                  en: 'City planner Tobias Beck cites pilot-city data showing people stay longer and spend more when streets are opened up to pedestrians.',
                  ne: 'सहर योजनाकार Tobias Beck ले पाँच सहरको तथ्याङ्क दिँदै पैदल बाटो फराकिलो हुँदा मानिसहरू धेरै बेर बस्छन् र बढी किनमेल गर्छन् भन्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Strenge Lieferzeiten am frühen Morgen erschweren den Arbeitsalltag kleiner Läden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Alltagsbeispiel-Zuordnung',
                  en: 'Shopkeeper Detail',
                  ne: 'व्यापारीको अनुभव',
                },
                evidence: 'Erst einmal machen uns die engen Lieferzeiten Probleme: Wenn der Großhändler meine Bücherkisten nur zwischen sechs und acht Uhr morgens bringen darf',
                explain: {
                  en: 'Bookshop owner Nadia Özkan complains that restricted 6–8 AM delivery slots force her to open two hours early every day.',
                  ne: 'पुस्तक पसलकी मालिक्नी Nadia Özkan बिहान ६ देखि ८ बजेभित्र मात्र सामान झार्न पाइने नियमले सानो पसल चलाउन गाह्रो भएको बताउँछिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Bei einer Befragung war beinahe die Hälfte gegen ein komplettes Autoverbot.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Fakt',
                  en: 'Host Survey Fact',
                  ne: 'सञ्चालिकाको सर्वेक्षण तथ्य',
                },
                evidence: 'Wir haben vor der Sendung eine Umfrage unter unseren Hörerinnen und Hörern gemacht: Fast fünfzig Prozent lehnten ein völliges Fahrverbot in der Innenstadt ab',
                explain: {
                  en: 'The host introduces the station’s pre-show listener poll: "Fast fünfzig Prozent" matches "beinahe die Hälfte" (nearly half).',
                  ne: 'सञ्चालिकाले कार्यक्रमअघिको श्रोता सर्वेक्षण सुनाउँदै करिब ५०% ("beinahe die Hälfte") ले पूर्ण प्रतिबन्ध अस्वीकार गरेको बताउँछिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Ältere Kundschaft aus dem Umland bleibt weg, wenn zentrale Parkplätze fehlen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Echo-Falle',
                  en: 'Reply Echo Trap',
                  ne: 'जवाफमा दोहोरिने शब्दको जाल',
                },
                evidence: 'Viele meiner Stammkundinnen sind über siebzig und wohnen in den Dörfern außerhalb. Wenn die direkten Parkplätze vor dem Marktplatz wegfallen ... kommen diese Menschen einfach nicht mehr',
                explain: {
                  en: 'Tobias Beck later says he takes older citizens seriously, which is a trap. Nadia Özkan is the one who argues her older village customers stop coming.',
                  ne: 'Tobias Beck ले पछि वृद्धहरूको चिन्ता बुझ्छु मात्र भन्छन्। बाहिरका गाउँका पाका ग्राहक बजार आउन छोड्छन् भन्ने मुख्य तर्क Nadia Özkan को हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Kleine elektrische Busse sollten die Strecke vom Parkhaus zu den Geschäften abdecken.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Lösungsvorschlag',
                  en: 'Solution Proposal',
                  ne: 'समाधानको प्रस्ताव',
                },
                evidence: 'Deshalb schlagen wir vor, kleine elektrische Shuttlebusse einzusetzen, die im Fünf-Minuten-Takt kostenlos vom Parkhaus am Stadtrand bis direkt vor die Geschäfte fahren.',
                explain: {
                  en: 'Tobias Beck proposes free electric shuttle buses running every five minutes from edge-of-town parking garages to the shops.',
                  ne: 'पार्किङ घरदेखि पसलसम्म हरेक ५ मिनेटमा निःशुल्क विद्युतीय सटल बस चलाउने सुझाव Tobias Beck ले दिन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Städte sollten autofreie Zonen zuerst vorübergehend erproben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Falle',
                  en: 'Agreement Trap',
                  ne: 'सहमतिको जाल',
                },
                evidence: 'Viel klüger wäre es, eine autofreie Zone erst einmal ein halbes Jahr lang als Versuch zu testen',
                explain: {
                  en: 'Watch out: Tobias Beck later agrees to the compromise, but Nadia Özkan is the speaker who proposes testing it for six months first.',
                  ne: 'सावधान: पछि Tobias Beck ले सहमति जनाउँछन्, तर ६ महिना परीक्षणका रूपमा सुरु गर्नुपर्छ भन्ने प्रस्ताव पहिले Nadia Özkan ले राखेकी हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Mehr Bäume und Sitzgelegenheiten kühlen die Plätze an heißen Sommertagen ab.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Themenfrage-Falle',
                  en: 'Prompt-Question Trap',
                  ne: 'सञ्चालिकाको प्रश्न र अतिथिको तर्क',
                },
                evidence: 'Wenn wir stattdessen Schattenbäume pflanzen, kleine Wasserflächen anlegen und Bänke aufstellen, sinkt die Temperatur auf den Plätzen spürbar',
                explain: {
                  en: 'The host only asks about city climate, and Nadia briefly says nobody minds greenery. Tobias Beck actually explains how shade trees and benches lower summer heat.',
                  ne: 'सञ्चालिकाले मौसमबारे प्रश्न मात्र सोध्छिन्। रुख र बेन्च राख्दा गर्मीमा तापक्रम घट्छ भन्ने मुख्य कुरा Tobias Beck ले भन्छन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Der Konflikt zwischen Handel und Anwohnern über den Verkehr im Zentrum dauert schon lange an.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin' },
                  { key: 'b', label: 'b', text: 'Tobias Beck' },
                  { key: 'c', label: 'c', text: 'Nadia Özkan' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einstiegs-Fakt',
                  en: 'Opening Frame Check',
                  ne: 'सुरुवाती परिचयको तथ्य',
                },
                evidence: 'Darüber streiten Geschäftsleute und Anwohner in vielen Kommunen schon seit Jahren.',
                explain: {
                  en: 'Right in her opening welcome, the moderator notes that shop owners and residents have been arguing over this for years ("schon seit Jahren" = "dauert schon lange an").',
                  ne: 'कार्यक्रमको सुरुमै सञ्चालिकाले धेरै सहरमा व्यापारी र स्थानीय बासिन्दाबीच वर्षौँदेखि यसबारे विवाद चलिरहेको बताउँछिन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2: LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (Aufgaben 1–6)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den Blogbeitrag von Janina Kraft und die Aussagen 1 bis 6. Entscheiden Sie für jede Aussage, ob sie „Richtig“ oder „Falsch“ ist.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Janina hat in diesem Sommer eine zweiwöchige Zugreise unternommen.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'unterwegs-auf-schienen.de',
            subhead: 'Montag, 18. August · Beitrag von Janina Kraft',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! In den letzten Jahren bin ich im August meistens nach Spanien geflogen, aber diesmal wollte ich etwas Klimafreundlicheres ausprobieren: vierzehn Tage Urlaub ausschließlich mit Regionalzügen durch Süddeutschland und Österreich. Mein Freund Markus kam die ersten fünf Tage mit, musste dann aber zurück ins Büro – die übrige Zeit bin ich also allein weitergereist.',
                marks: [
                  ['vierzehn Tage Urlaub ausschließlich mit Regionalzügen', 'clue'],
                  ['kam die ersten fünf Tage mit', 'trap'],
                  ['die übrige Zeit bin ich also allein weitergereist', 'answer'],
                ],
              },
              {
                de: 'Vor der Abfahrt hatte ich viele Reiseblogs gelesen und zum Glück auf den wichtigsten Tipp gehört: Ich habe nur einen leichten Rucksack gepackt. Damit konnte ich an kleinen Bahnhöfen ohne Aufzug mühelos Treppen hochrennen und knappe Anschlüsse erreichen. Markus hingegen hatte einen schweren Rollkoffer dabei und hat beim Umsteigen ziemlich geschwitzt.',
                marks: [
                  ['nur einen leichten Rucksack gepackt', 'answer'],
                  ['mühelos Treppen hochrennen und knappe Anschlüsse erreichen', 'answer'],
                  ['einen schweren Rollkoffer dabei', 'trap'],
                ],
              },
              {
                de: 'Natürlich lief nicht jede Fahrt nach Plan. Am Donnerstag vor Rosenheim blieb unser Regionalzug wegen einer technischen Störung fünfundvierzig Minuten stehen, sodass wir den Anschluss nach Salzburg verpassten. Statt uns zu ärgern, spazierten wir einfach durch die Altstadt, kauften frische Brezeln und tranken Kaffee am Marktplatz – lustigerweise war dieser ungeplante Stopp später mein Lieblingstag.',
                marks: [
                  ['fünfundvierzig Minuten stehen', 'clue'],
                  ['sodass wir den Anschluss nach Salzburg verpassten', 'answer'],
                  ['ungeplante Stopp später mein Lieblingstag', 'clue'],
                ],
              },
              {
                de: 'Viele Leser haben mich nach den Kosten gefragt. Klar, in manchen beliebten Bergtälern waren kleine Pensionen gar nicht billig. Weil ich aber meistens in einfachen Jugendherbergen übernachtet und mein Deutschlandticket sowie einen günstigen Regionalpass genutzt habe, habe ich unterm Strich weniger bezahlt als für meinen Flugurlaub im letzten Jahr.',
                marks: [
                  ['kleine Pensionen gar nicht billig', 'trap'],
                  ['unterm Strich weniger bezahlt als für meinen Flugurlaub im letzten Jahr', 'answer'],
                ],
              },
              {
                de: 'Mein persönliches Highlight war der Tag am Bodensee. Eigentlich wollte ich mir am Bahnhof ein E-Bike ausleihen, aber um halb zehn morgens waren leider schon alle elektrischen Räder vergeben. Also nahm ich ein ganz normales Tourenrad, fuhr achtunddreißig Kilometer direkt am Ufer entlang und machte zwischendurch zweimal Pause zum Schwimmen.',
                marks: [
                  ['Eigentlich wollte ich mir am Bahnhof ein E-Bike ausleihen', 'trap'],
                  ['schon alle elektrischen Räder vergeben', 'clue'],
                  ['nahm ich ein ganz normales Tourenrad', 'answer'],
                ],
              },
              {
                de: 'Mein Fazit: Langsamer zu reisen verändert den ganzen Blick auf die Landschaft. Man sieht kleine Dörfer, kommt im Zug schnell mit Fremden ins Gespräch und startet viel entspannter in den Alltag zurück. Für den kommenden Herbst habe ich schon das nächste Ziel im Kopf – dann möchte ich zum ersten Mal mit dem Nachtzug nach Norditalien fahren!',
                marks: [
                  ['Für den kommenden Herbst', 'clue'],
                  ['möchte ich zum ersten Mal mit dem Nachtzug nach Norditalien fahren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Janina verbrachte die gesamten zwei Urlaubswochen gemeinsam mit ihrem Freund.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Teildauer-Falle',
              en: 'Partial-Duration Trap',
              ne: 'आंशिक समयको जाल',
            },
            evidence: 'Mein Freund Markus kam die ersten fünf Tage mit, musste dann aber zurück ins Büro – die übrige Zeit bin ich also allein weitergereist.',
            explain: {
              en: 'Markus joined only for the first five days before heading back to work. Janina traveled the rest of the 14 days solo.',
              ne: 'मार्कस सुरुका ५ दिन मात्र सँगै थिए, बाँकी दिन जानिना एक्लै घुमेकी हुन् — पूरै दुई हप्ता सँगै थिएनन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Mit ihrem Gepäck kam Janina beim Umsteigen gut zurecht.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Personen-Kontrast',
              en: 'Two-Person Contrast',
              ne: 'दुई व्यक्तिको तुलना',
            },
            evidence: 'Ich habe nur einen leichten Rucksack gepackt. Damit konnte ich an kleinen Bahnhöfen ohne Aufzug mühelos Treppen hochrennen und knappe Anschlüsse erreichen.',
            explain: {
              en: 'Markus struggled with his heavy wheeled suitcase, not Janina. Her light backpack let her dash up stairs effortlessly ("mühelos").',
              ne: 'भारी सुटकेसले मार्कसलाई गाह्रो भएको थियो, जानिनालाई होइन। हल्का झोला भएकाले जानिनालाई ट्रेन फेर्न एकदम सजिलो भयो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Durch eine Verspätung bei Rosenheim erreichten sie ihren Weiterzug nicht mehr.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Synonym-Prüfung',
              en: 'Synonym Match',
              ne: 'समानार्थी मिलान',
            },
            evidence: 'blieb unser Regionalzug wegen einer technischen Störung fünfundvierzig Minuten stehen, sodass wir den Anschluss nach Salzburg verpassten.',
            explain: {
              en: '"Den Anschluss verpassten" directly matches "erreichten ihren Weiterzug nicht mehr" (missed their connecting train).',
              ne: '"den Anschluss verpassten" भन्नु नै अर्को जोड्ने ट्रेन ("Weiterzug") छुट्नु हो।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Alles in allem war die Zugreise teurer als Janinas Flugreise im Jahr zuvor.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Einzelpreis-vs.-Gesamtkosten-Falle',
              en: 'Single-Item vs. Total Cost Trap',
              ne: 'एउटा खर्च र कुल खर्चको जाल',
            },
            evidence: 'habe ich unterm Strich weniger bezahlt als für meinen Flugurlaub im letzten Jahr.',
            explain: {
              en: 'Although a few mountain guesthouses were pricey, overall ("unterm Strich") she spent LESS than on last year’s flight trip.',
              ne: 'केही पहाडी गेस्टहाउस महँगो भए पनि कुल मिलाएर ("unterm Strich") गत वर्षको हवाई यात्राभन्दा कम खर्च लाग्यो।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Am Bodensee mietete Janina ein Elektrofahrrad.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Wunsch-vs.-Fakt-Falle',
              en: 'Wanted vs. Got Trap',
              ne: 'इच्छा र वास्तविकताको जाल',
            },
            evidence: 'Eigentlich wollte ich mir am Bahnhof ein E-Bike ausleihen, aber um halb zehn morgens waren leider schon alle elektrischen Räder vergeben. Also nahm ich ein ganz normales Tourenrad',
            explain: {
              en: '"Eigentlich wollte ich" marks an unfulfilled plan: all e-bikes were already rented out, so she rode a regular touring bike.',
              ne: '"Eigentlich wollte ich" ले पूरा नभएको इच्छा देखाउँछ — सबै ई-बाइक सकिएकाले उनले साधारण साइकल लिइन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Für den nächsten Herbst überlegt Janina schon eine neue Bahnreise.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Schlussabsatz-Check',
              en: 'Final-Paragraph Detail',
              ne: 'अन्तिम अनुच्छेदको विवरण',
            },
            evidence: 'Für den kommenden Herbst habe ich schon das nächste Ziel im Kopf – dann möchte ich zum ersten Mal mit dem Nachtzug nach Norditalien fahren!',
            explain: {
              en: 'In the last paragraph she clearly states her next autumn plan: taking a night train to northern Italy.',
              ne: 'अन्तिम अनुच्छेदमा उनले आउँदो शरद ऋतुमा रात्रि ट्रेनबाट उत्तरी इटाली जाने योजना बनाइरहेको लेखेकी छिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (Aufgaben 7–12)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsartikel (Text 1 und Text 2) und wählen Sie zu jeder Aufgabe (7–12) die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wo wurden die neuen geschützten Radwege ein Jahr lang getestet?',
          options: [
            { key: 'a', label: 'a', text: 'In einem kleinen Dorf auf dem Land.' },
            { key: 'b', label: 'b', text: 'Auf drei stark befahrenen Hauptstraßen in Kassel.' },
            { key: 'c', label: 'c', text: 'Auf einer stillgelegten Autobahn.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Sicherer radeln durch geschützte Spuren',
            subhead: 'Nordhessen-Rundschau · Stadt & Mobilität',
            paragraphs: [
              {
                de: 'Ein Jahr lang hat die Stadt Kassel auf drei stark befahrenen Hauptstraßen etwas Neues ausprobiert: Statt den Fahrradstreifen wie bisher nur mit weißer Farbe auf den Asphalt zu malen, wurden die Radspuren durch niedrige Betonsteine und bepflanzte Holztröge physisch von den Autospuren getrennt.',
                marks: [
                  ['mit weißer Farbe auf den Asphalt zu malen', 'clue'],
                  ['durch niedrige Betonsteine und bepflanzte Holztröge physisch von den Autospuren getrennt', 'answer'],
                ],
              },
              {
                de: 'Der Grund für den Umbau war eindeutig: Auf den alten, bloß aufgemalten Linien stellten Paketdienste und Autofahrer trotzdem ständig kurz ihre Fahrzeuge ab. Radfahrende mussten dann plötzlich auf die Fahrbahn der Autos ausweichen – eine der häufigsten Ursachen für gefährliche Situationen im Berufsverkehr.',
                marks: [
                  ['stellten Paketdienste und Autofahrer trotzdem ständig kurz ihre Fahrzeuge ab', 'answer'],
                  ['plötzlich auf die Fahrbahn der Autos ausweichen', 'clue'],
                ],
              },
              {
                de: 'Die erste Bilanz nach zwölf Monaten fällt positiv aus: Auf den drei Teststraßen sind heute rund fünfunddreißig Prozent mehr Menschen mit dem Rad unterwegs als vorher. Besonders erfreulich finden die Verkehrsplaner, dass wieder deutlich mehr Eltern ihre Kinder allein mit dem Fahrrad zur Schule fahren lassen.',
                marks: [
                  ['fünfunddreißig Prozent mehr Menschen mit dem Rad unterwegs', 'clue'],
                ],
              },
              {
                de: 'Am Anfang hatten einige Ladenbesitzer befürchtet, ohne Parkplätze direkt vor dem Schaufenster weniger Kundschaft zu haben. Die Stadt reagierte rasch und richtete in den angrenzenden Nebenstraßen kostenlose Zwanzig-Minuten-Ladezonen ein. Inzwischen melden die meisten Geschäfte stabile Umsätze, sodass im nächsten Jahr vier weitere Straßen umgebaut werden sollen – für das gesamte Stadtnetz reicht das Geld allerdings noch nicht.',
                marks: [
                  ['einige Ladenbesitzer befürchtet', 'clue'],
                  ['in den angrenzenden Nebenstraßen kostenlose Zwanzig-Minuten-Ladezonen ein', 'answer'],
                  ['für das gesamte Stadtnetz reicht das Geld allerdings noch nicht', 'trap'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Zweites Leben für Mixer, Laptop und Co.',
            subhead: 'Umwelt-Journal · Kreislaufwirtschaft',
            paragraphs: [
              {
                de: 'Jedes Jahr landen in Deutschland Millionen kleiner Elektrogeräte im Müll, obwohl oft nur ein Kabel locker sitzt oder ein Akku schwach geworden ist. Dabei stecken in Kaffeemaschinen, Handys und Staubsaugern wertvolle Rohstoffe wie Kupfer und seltene Metalle, deren Gewinnung viel Energie kostet.',
                marks: [
                  ['Millionen kleiner Elektrogeräte im Müll', 'clue'],
                ],
              },
              {
                de: 'Um das Wegwerfen zu bremsen, bieten inzwischen mehrere Bundesländer einen sogenannten Reparaturbonus an. Wer ein defektes Haushaltsgerät in einer teilnehmenden Fachwerkstatt instand setzen lässt, bekommt die Hälfte der Rechnung – bis zu hundert Euro pro Gerät – vom Land erstattet. Beim Kauf eines Neugeräts gibt es diesen Zuschuss ausdrücklich nicht.',
                marks: [
                  ['Reparaturbonus', 'clue'],
                  ['die Hälfte der Rechnung – bis zu hundert Euro pro Gerät – vom Land erstattet', 'answer'],
                  ['Beim Kauf eines Neugeräts gibt es diesen Zuschuss ausdrücklich nicht', 'trap'],
                ],
              },
              {
                de: 'Vor dem Start hatten viele Fachleute erwartet, dass vor allem ältere Menschen mit viel Zeit einen Antrag stellen würden. Die aktuellen Zahlen überraschen jedoch: Über vierzig Prozent der Nutzerinnen und Nutzer sind jünger als fünfunddreißig Jahre. Studierende und junge Familien wollen damit zugleich Geld sparen und Elektroschrott vermeiden.',
                marks: [
                  ['vor allem ältere Menschen', 'trap'],
                  ['aktuellen Zahlen überraschen jedoch', 'clue'],
                  ['Über vierzig Prozent der Nutzerinnen und Nutzer sind jünger als fünfunddreißig Jahre', 'answer'],
                ],
              },
              {
                de: 'Trotz des Erfolgs sehen Handwerker noch ein großes Hindernis: Bei vielen sehr günstigen Geräten sind Gehäuse fest verklebt statt verschraubt. Das Öffnen dauert dann oft länger, als ein Ersatzteil kostet. Verbraucherschützer fordern deshalb gesetzliche Vorgaben, damit Hersteller Akkus und Einzelteile leichter austauschbar bauen müssen.',
                marks: [
                  ['großes Hindernis', 'clue'],
                  ['Gehäuse fest verklebt statt verschraubt', 'answer'],
                  ['Das Öffnen dauert dann oft länger', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'In Text 1 geht es hauptsächlich um …',
            options: [
              { key: 'a', label: 'a', text: 'Ergebnisse eines Versuchs mit baulich geschützten Radwegen.' },
              { key: 'b', label: 'b', text: 'ein geplantes Fahrverbot für Lieferwagen in der Innenstadt.' },
              { key: 'c', label: 'c', text: 'die Finanzierung eines kostenlosen Schulbusses in Kassel.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Hauptthema-Check',
              en: 'Main-Idea Check',
              ne: 'मुख्य विषयको पहिचान',
            },
            evidence: 'Ein Jahr lang hat die Stadt Kassel auf drei stark befahrenen Hauptstraßen etwas Neues ausprobiert ... wurden die Radspuren durch niedrige Betonsteine und bepflanzte Holztröge physisch von den Autospuren getrennt.',
            explain: {
              en: 'Text 1 reports on Kassel’s one-year trial of physically separated bike lanes and the positive results after 12 months.',
              ne: 'लेख १ मा कासेल सहरले एक वर्षसम्म भौतिक रूपमा छुट्याइएका साइकल लेन परीक्षण गरेको र त्यसको राम्रो नतिजा आएको कुरा मुख्य विषय हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Warum reichten die früheren aufgemalten Radstreifen laut Text 1 nicht aus?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die weiße Farbe nach wenigen Monaten verblasste.' },
              { key: 'b', label: 'b', text: 'Weil Autos und Paketwagen dort trotzdem oft kurz anhielten.' },
              { key: 'c', label: 'c', text: 'Weil die Wege für Lastenräder viel zu schmal waren.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ursache-Wirkung-Check',
              en: 'Cause-and-Effect Match',
              ne: 'कारण र असरको मिलान',
            },
            evidence: 'Auf den alten, bloß aufgemalten Linien stellten Paketdienste und Autofahrer trotzdem ständig kurz ihre Fahrzeuge ab.',
            explain: {
              en: 'Painted lines did not stop delivery vans and cars from parking briefly on the bike strip, forcing cyclists to swerve into car lanes.',
              ne: 'सेतो धर्सो मात्र हुँदा डेलिभरी भ्यान र कारहरू त्यहीँ रोक्थे, जसले गर्दा साइकल यात्रु कारको बाटोमा जान बाध्य हुन्थे।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wie hat die Stadt die Bedenken der Geschäfte gelöst?',
            options: [
              { key: 'a', label: 'a', text: 'Sie zahlte den Händlern einen monatlichen Ausgleich.' },
              { key: 'b', label: 'b', text: 'Sie baute die Betonsteine vor den Läden wieder ab.' },
              { key: 'c', label: 'c', text: 'Sie schuf in den Seitenstraßen kurze Ladezonen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wort-Synonym-Check',
              en: 'Synonym Match',
              ne: 'समानार्थी शब्द मिलान',
            },
            evidence: 'Die Stadt reagierte rasch und richtete in den angrenzenden Nebenstraßen kostenlose Zwanzig-Minuten-Ladezonen ein.',
            explain: {
              en: '"Angrenzende Nebenstraßen" matches "Seitenstraßen", and "Zwanzig-Minuten-Ladezonen" matches "kurze Ladezonen".',
              ne: 'नजिकका भित्री सडक ("Nebenstraßen" = "Seitenstraßen") मा २० मिनेटको निःशुल्क लोडिङ जोन बनाएर पसलेहरूको चिन्ता समाधान गरियो।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Wofür bekommt man laut Text 2 den Reparaturbonus?',
            options: [
              { key: 'a', label: 'a', text: 'Für einen Teil der Kosten einer Reparatur in einer Fachwerkstatt.' },
              { key: 'b', label: 'b', text: 'Für den Kauf eines besonders energiesparenden Neugeräts.' },
              { key: 'c', label: 'c', text: 'Für die Abgabe alter Handys beim Wertstoffhof.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausschluss-Falle',
              en: 'Explicit-Exclusion Trap',
              ne: 'स्पष्ट निषेधको जाल',
            },
            evidence: 'Wer ein defektes Haushaltsgerät in einer teilnehmenden Fachwerkstatt instand setzen lässt, bekommt die Hälfte der Rechnung – bis zu hundert Euro pro Gerät – vom Land erstattet.',
            explain: {
              en: 'The state refunds 50% (up to €100) of a certified repair bill. Option b is explicitly ruled out ("Beim Kauf eines Neugeräts gibt es diesen Zuschuss ausdrücklich nicht").',
              ne: 'दर्ता भएको मर्मत पसलमा सामान बनाउँदा आधा बिल (१०० युरोसम्म) फिर्ता पाइन्छ। नयाँ सामान किन्दा यो सहयोग पाइँदैन भनेर स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Welche Entwicklung beim Reparaturbonus kam für Experten unerwartet?',
            options: [
              { key: 'a', label: 'a', text: 'Dass fast ausschließlich Rentnerinnen und Rentner teilnehmen.' },
              { key: 'b', label: 'b', text: 'Dass sehr viele junge Erwachsene unter fünfunddreißig Anträge stellen.' },
              { key: 'c', label: 'c', text: 'Dass kaum Werkstätten bei dem Programm mitmachen möchten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Erwartung-vs.-Realität-Falle',
              en: 'Expected vs. Actual Trap',
              ne: 'अनुमान र वास्तविकताको जाल',
            },
            evidence: 'Die aktuellen Zahlen überraschen jedoch: Über vierzig Prozent der Nutzerinnen und Nutzer sind jünger als fünfunddreißig Jahre.',
            explain: {
              en: 'Experts had expected mostly older people (trap in a), so the surprise is that over 40% of applicants are under 35.',
              ne: 'विशेषज्ञले वृद्धहरू धेरै आउँछन् होला भन्ने सोचेका थिए (विकल्प a जाल हो), तर ४०% भन्दा बढी ३५ वर्षमुनिका युवा हुनु अनपेक्षित नतिजा बन्यो।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Warum lohnt sich die Reparatur bei manchen billigen Geräten laut Handwerkern kaum?',
            options: [
              { key: 'a', label: 'a', text: 'Weil es für ältere Modelle keine Kupferkabel mehr gibt.' },
              { key: 'b', label: 'b', text: 'Weil Kunden die Wartezeit von mehreren Wochen ablehnen.' },
              { key: 'c', label: 'c', text: 'Weil die verklebten Gehäuse nur sehr schwer zu öffnen sind.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Detail-Verständnis',
              en: 'Technical Detail Match',
              ne: 'प्राविधिक विवरण मिलान',
            },
            evidence: 'Bei vielen sehr günstigen Geräten sind Gehäuse fest verklebt statt verschraubt. Das Öffnen dauert dann oft länger, als ein Ersatzteil kostet.',
            explain: {
              en: 'Cheap devices are glued shut instead of screwed together ("fest verklebt statt verschraubt"), making opening them overly slow and costly.',
              ne: 'सस्ता उपकरणमा पेचको सट्टा गमले टाँसिएको ("fest verklebt") हुनाले खोल्नै धेरै समय र खर्च लाग्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (Aufgaben 13–19 · EXACTLY ONE '0'!)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die sieben Situationen (13–19) und die zehn Anzeigen (a–j). Finden Sie für jede Situation die passende Anzeige. Für EINE Situation gibt es keine passende Anzeige – markieren Sie dort bitte „0“.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Jonas möchte am Samstag kostenlos lernen, wie man einen platten Fahrradreifen selbst flickt.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j',
            cards: [
              {
                key: 'a',
                title: 'Carsharing „GrünMobil“ – Flex ohne Grundgebühr',
                de: 'Sie brauchen nur ab und zu ein Auto? Bei GrünMobil zahlen Sie null Euro Monatsgebühr – abgerechnet wird fair nach Stunden und Kilometern. An 18 Stationen im Stadtgebiet stehen Kleinwagen und geräumige Transporter für Umzüge rund um die Uhr per App bereit. Einzige Bedingung: mindestens ein Jahr Führerschein.',
                marks: [
                  ['null Euro Monatsgebühr', 'answer'],
                  ['geräumige Transporter für Umzüge', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Kostenloser Lastenrad-Verleih „KiezRad“',
                de: 'Schwere Getränkekisten oder den Großeinkauf ganz ohne Auto transportieren? Die Stadt stellt Bürgerinnen und Bürgern sechs moderne Lastenräder (bis 80 kg Zuladung) völlig kostenlos zur Verfügung! Online reservieren, bis zu drei Tage ausleihen und im Nachbarschaftshaus abholen. Kein Verleih für organisierte Gruppenausflüge.',
                marks: [
                  ['sechs moderne Lastenräder (bis 80 kg Zuladung) völlig kostenlos', 'answer'],
                  ['Kein Verleih für organisierte Gruppenausflüge', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Selbsthilfewerkstatt „Speiche“',
                de: 'Platter Reifen oder schleifende Bremse? Jeden Samstag von 11 bis 15 Uhr öffnen unsere Ehrenamtlichen die Werkstatt im Kulturhof. Werkzeug und Tipps sind gratis – wir zeigen Ihnen Schritt für Schritt, wie Sie Ihr Fahrrad selbst reparieren. Nur neue Ersatzschläuche kosten ein paar Euro.',
                marks: [
                  ['Werkzeug und Tipps sind gratis', 'clue'],
                  ['wie Sie Ihr Fahrrad selbst reparieren', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Pendler-Netz Nord – Gemeinsam zur Arbeit',
                de: 'Jeden Morgen allein im Stau ins Gewerbegebiet? Über unsere geprüfte Mitfahr-Plattform finden Berufstätige feste Fahrgemeinschaften von Montag bis Freitag. Einfach Strecke eintragen, Spritkosten fair teilen und CO2 sparen! Nur für regelmäßige Arbeitswege, keine Urlaubsfahrten am Wochenende.',
                marks: [
                  ['feste Fahrgemeinschaften von Montag bis Freitag', 'answer'],
                  ['Spritkosten fair teilen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Stadtteilgarten „Blütenhof“ sucht Mitgärtner!',
                de: 'Kein eigener Garten, aber Lust auf frische Kräuter, Tomaten und Salat? In unserem offenen Gemeinschaftsgarten pflegen wir zusammen 30 Hochbeete. Gartenerfahrung ist nicht nötig – Werkzeug, Samen und Gießkannen sind vorhanden. Wir treffen uns donnerstags ab 17:30 Uhr und sonntags um 10 Uhr und teilen die gesamte Ernte.',
                marks: [
                  ['offenen Gemeinschaftsgarten', 'answer'],
                  ['Gartenerfahrung ist nicht nötig', 'answer'],
                  ['teilen die gesamte Ernte', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Reisebüro „Schienenwelt“ – Europa per Zug',
                de: 'Klimafreundlich in den Urlaub statt ins Flugzeug! Wir planen Ihre individuelle Zugreise nach Frankreich, Italien, Österreich oder Skandinavien – inklusive persönlicher Beratung vor Ort oder per Video, Schlafwagen-Reservierung im Nachtzug und Fahrradstellplatz. Transparente Preise, buchbar das ganze Jahr.',
                marks: [
                  ['individuelle Zugreise nach Frankreich', 'answer'],
                  ['persönlicher Beratung', 'answer'],
                  ['Schlafwagen-Reservierung im Nachtzug', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'E-Scooter-Sharing „Flitz“',
                de: 'Schnell für zehn Minuten vom Bahnhof ins Büro? Entsperren Sie einen unserer 400 elektrischen Tretroller per Smartphone (ab 18 Jahren, 0,25 € pro Minute). Bitte parken Sie nur in den markierten Zonen. Fahren in Stadtparks und außerhalb des Stadtrings ist nicht gestattet.',
                marks: [
                  ['elektrischen Tretroller', 'trap'],
                  ['Fahren in Stadtparks und außerhalb des Stadtrings ist nicht gestattet', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Unverpackt-Laden „Korn & Glas“',
                de: 'Schluss mit unnötigem Plastikmüll! Bei uns kaufen Sie Bio-Nudeln, Linsen, Haferflocken, Nüsse, Gewürze und Waschmittel grammgenau und ohne Einwegverpackung. Bringen Sie einfach Ihre eigenen sauberen Gläser oder Stoffbeutel mit – wir wiegen sie vor dem Befüllen ab. Geöffnet Di–Sa, 9–19 Uhr.',
                marks: [
                  ['ohne Einwegverpackung', 'answer'],
                  ['eigenen sauberen Gläser oder Stoffbeutel mit', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Möbelhalle „Zweite Runde“',
                de: 'Gut erhaltene Tische, Regale, Stühle und geprüfte Gebrauchträder zu sozialen Preisen! Alle Stücke stammen aus Haushaltsauflösungen und wurden gereinigt. Lieferung innerhalb der Stadt für 25 € möglich. Achtung: Wir bieten keine Reparaturen für private Möbel und keinen Transporter-Verleih an.',
                marks: [
                  ['geprüfte Gebrauchträder', 'trap'],
                  ['keinen Transporter-Verleih an', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Geführte Natur-Radtour „Auen & Wälder“',
                de: 'Entdecken Sie am Sonntag ab 10 Uhr auf einer 45 km langen Tour mit unserer Biologin seltene Flusslandschaften und Naturschutzgebiete! Teilnahme 18 € inkl. Picknickpause. Wichtig: Bitte bringen Sie Ihr eigenes verkehrssicheres Fahrrad mit – ein Fahrradverleih existiert am Treffpunkt leider nicht.',
                marks: [
                  ['am Sonntag ab 10 Uhr', 'trap'],
                  ['Tour mit unserer Biologin', 'clue'],
                  ['ein Fahrradverleih existiert am Treffpunkt leider nicht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Lakshmi zieht am Samstag in eine neue WG um und braucht für vier Stunden einen Transporter, möchte aber keinen monatlichen Vertrag zahlen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Vertrags-Bedingung',
              en: 'Contract Condition Match',
              ne: 'सर्त मिलान जाँच',
            },
            evidence: 'null Euro Monatsgebühr – abgerechnet wird fair nach Stunden und Kilometern ... geräumige Transporter für Umzüge',
            explain: {
              en: 'Ad a (GrünMobil) has zero monthly base fee ("null Euro Monatsgebühr") and offers spacious vans for moves. Ad i explicitly says it does NOT rent out vans.',
              ne: 'विज्ञापन a (GrünMobil) मा मासिक शुल्क लाग्दैन र कोठा सार्न ठूला भ्यान (Transporter) पाइन्छ। विज्ञापन i मा भ्यान भाडामा नदिने स्पष्ट छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Herr Seifert hat keinen eigenen Balkon und möchte zusammen mit anderen eigenes Gemüse anbauen, obwohl er Anfänger ist.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Anfänger-Check',
              en: 'Beginner-Friendly Match',
              ne: 'नयाँ सिकारुको सर्त',
            },
            evidence: 'In unserem offenen Gemeinschaftsgarten pflegen wir zusammen 30 Hochbeete. Gartenerfahrung ist nicht nötig',
            explain: {
              en: 'Ad e invites people without their own garden to grow herbs and vegetables together, and explicitly states no gardening experience is needed.',
              ne: 'विज्ञापन e ले आफ्नै बगैँचा नभएका र अनुभव नभएका मानिसलाई पनि सँगै तरकारी रोप्न स्वागत गर्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Miriam will Nudeln, Haferflocken und Gewürze ohne Plastikverpackung kaufen und eigene Gläser mitbringen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Direkt-Treffer',
              en: 'Direct Detail Match',
              ne: 'सीधा विवरण मिलान',
            },
            evidence: 'kaufen Sie Bio-Nudeln, Linsen, Haferflocken, Nüsse, Gewürze ... ohne Einwegverpackung. Bringen Sie einfach Ihre eigenen sauberen Gläser',
            explain: {
              en: 'Ad h (Korn & Glas) sells pasta, oats, and spices plastic-free and weighs customers’ own glass jars before filling.',
              ne: 'विज्ञापन h (Korn & Glas) मा प्लास्टिकबिना पास्ता, ओट्स र मसला आफ्नै सिसाको बट्टामा तौलेर किन्न पाइन्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Familie Kaya möchte am Sonntag an einer geführten Radtour durch die Natur teilnehmen und direkt vor Ort vier Fahrräder ausleihen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Lösung (K.-o.-Satz)',
              en: 'Zero-Match Dealbreaker Trap',
              ne: 'नमिलेको ("0") निर्णायक सर्त',
            },
            evidence: 'Bitte bringen Sie Ihr eigenes verkehrssicheres Fahrrad mit – ein Fahrradverleih existiert am Treffpunkt leider nicht.',
            explain: {
              en: 'Ad j looks right at first (guided Sunday nature bike tour), but the final sentence kills the match: there is NO bike rental at the meeting point! Ad b also rules out group tours. So the correct answer is 0.',
              ne: 'विज्ञापन j सुरुमा मिलेजस्तो देखिन्छ (आइतबारको निर्देशित प्रकृति साइकल टुर), तर अन्तिम वाक्यले काट्छ: भेट्ने ठाउँमा साइकल भाडामा पाइँदैन! त्यसैले उत्तर "0" हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Lukas fährt wochentags allein mit dem Auto ins Gewerbegebiet und sucht Mitfahrer, um die Benzinkosten zu teilen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Umgangssprache-Synonym',
              en: 'Everyday Synonym Check',
              ne: 'दैनिक बोलीचालीको समानार्थी',
            },
            evidence: 'feste Fahrgemeinschaften von Montag bis Freitag ... Spritkosten fair teilen',
            explain: {
              en: 'Ad d (Pendler-Netz Nord) matches Mon–Fri commuters to the industrial park so they can split fuel costs ("Spritkosten" = "Benzinkosten").',
              ne: 'विज्ञापन d सोमबारदेखि शुक्रबार काममा जानेहरूका लागि गाडी बाँड्ने र पेट्रोल खर्च ("Spritkosten") आधा-आधा गर्ने सेवा हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sabine und ihr Mann wollen klimafreundlich mit dem Nachtzug nach Frankreich reisen und suchen persönliche Beratung für die Buchung.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Leistungs-Treffer',
              en: 'Service Checklist Match',
              ne: 'सेवा बुँदा मिलान',
            },
            evidence: 'individuelle Zugreise nach Frankreich ... persönlicher Beratung vor Ort oder per Video, Schlafwagen-Reservierung im Nachtzug',
            explain: {
              en: 'Ad f (Reisebüro Schienenwelt) covers every requirement: France by train, personal advice, and night-train sleeping-car booking.',
              ne: 'विज्ञापन f (Schienenwelt) मा फ्रान्सको रेल यात्रा, व्यक्तिगत सल्लाह र रात्रि ट्रेनको स्लिपर सिट बुकिङ सबै मिल्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Paul will für einen großen Getränke-Einkauf gratis ausprobieren, ob ein Lastenrad für ihn praktisch ist.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: 'g', label: 'g', text: '' },
              { key: 'h', label: 'h', text: '' },
              { key: 'i', label: 'i', text: '' },
              { key: 'j', label: 'j', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kostenlos-Check',
              en: 'Free-Trial Match',
              ne: 'निःशुल्क परीक्षण मिलान',
            },
            evidence: 'Schwere Getränkekisten oder den Großeinkauf ganz ohne Auto transportieren? ... sechs moderne Lastenräder (bis 80 kg Zuladung) völlig kostenlos',
            explain: {
              en: 'Ad b (KiezRad) lends modern cargo bikes completely free for up to three days — ideal for testing a heavy drinks run.',
              ne: 'विज्ञापन b (KiezRad) बाट ३ दिनसम्म निःशुल्क कार्गो साइकल लिएर भारी किनमेल बोक्न परीक्षण गर्न मिल्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (Aufgaben 20–26)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Online-Zeitung lesen Sie Lesermeinungen zum Thema „Soll der öffentliche Nahverkehr in der Stadt für alle kostenlos werden?“. Entscheiden Sie bei den Aufgaben 20 bis 26: Ist die Person dafür (Ja) oder dagegen (Nein)?',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Tanja (Beispiel) ist für kostenlosen Nahverkehr.',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: „Kostenloser Nahverkehr für alle?“',
            cards: [
              {
                key: '20',
                title: 'Farid, 27, Leipzig',
                de: 'Viele sagen sofort, dass kostenlose Busse zu teuer für die Stadtkasse sind. Aber wir vergessen oft, wie viel Geld heute allein für Fahrkartenautomaten, Apps und Kontrollen draufgeht! Wenn man einfach einsteigen kann, lassen deutlich mehr Menschen ihr Auto stehen – und Familien mit kleinem Einkommen atmen endlich auf. Ich bin klar dafür.',
                marks: [
                  ['dass kostenlose Busse zu teuer für die Stadtkasse sind', 'trap'],
                  ['Aber wir vergessen oft', 'clue'],
                  ['Ich bin klar dafür', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Monika, 54, Ulm',
                de: 'Auf den ersten Blick klingt ein Null-Euro-Ticket natürlich wunderbar. Aber man muss ehrlich rechnen: Ohne Einnahmen aus dem Verkauf fehlen den Verkehrsbetrieben Millionen, um neue Elektrobusse zu kaufen und Fahrer ordentlich zu bezahlen. Mir ist ein fairer, günstiger Preis deutlich lieber, wenn Busse dafür pünktlich und sauber alle zehn Minuten fahren.',
                marks: [
                  ['klingt ein Null-Euro-Ticket natürlich wunderbar', 'trap'],
                  ['Aber man muss ehrlich rechnen', 'clue'],
                  ['Mir ist ein fairer, günstiger Preis deutlich lieber', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Kevin, 19, Bremen',
                de: 'In meiner Berufsschulklasse fahren viele noch ein altes gebrauchtes Auto, weil ein einzelnes Busticket für drei Euro hin und zurück echt wehtut. Wenn Bus und Straßenbahn nichts mehr kosten würden, wären die Straßen morgens viel leerer und die Luft sauberer. Die Stadt sollte diesen mutigen Schritt endlich wagen!',
                marks: [
                  ['Wenn Bus und Straßenbahn nichts mehr kosten würden', 'clue'],
                  ['Die Stadt sollte diesen mutigen Schritt endlich wagen', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Heike, 61, Kassel',
                de: 'Ich schätze öffentliche Verkehrsmittel sehr und nutze selbst jeden Tag die Straßenbahn. Trotzdem halte ich wenig von kostenlosen Fahrten: Studien aus Modellstädten zeigen, dass dann vor allem Fußgänger und Radfahrer in den Bus steigen, während überzeugte Autofahrer gar nicht umsteigen. Bessere Taktzeiten und gute Park-and-Ride-Häuser bringen fürs Klima viel mehr.',
                marks: [
                  ['Ich schätze öffentliche Verkehrsmittel sehr', 'trap'],
                  ['Trotzdem halte ich wenig von kostenlosen Fahrten', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Sina, 24, Freiburg',
                de: 'Jedes Mal, wenn ich eine andere Stadt besuche, stehe ich ratlos vor dem Automaten und verstehe die komplizierten Tarifzonen nicht. Ein komplett kostenloser Nahverkehr würde diese Hürde sofort abschaffen! Außerdem profitieren Geschäfte, Schulen und das Klima gleichermaßen – für mich die beste Investition in eine lebenswerte Stadt.',
                marks: [
                  ['diese Hürde sofort abschaffen', 'clue'],
                  ['für mich die beste Investition in eine lebenswerte Stadt', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Bernd, 48, Regensburg',
                de: 'Als Bewohner eines Dorfes fünfzehn Kilometer außerhalb ärgere ich mich über diese Debatte. Bei uns fahren am Tag gerade einmal drei Busse, am Wochenende gar keiner. Wenn Großstädte ihren Nahverkehr über höhere Steuern umsonst anbieten, bezahlen wir auf dem Land etwas mit, das wir überhaupt nicht nutzen können. Deshalb sage ich Nein dazu.',
                marks: [
                  ['ärgere ich mich über diese Debatte', 'clue'],
                  ['Deshalb sage ich Nein dazu', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Amina, 35, Hannover',
                de: 'Mit zwei kleinen Kindern summieren sich Einzelfahrscheine am Nachmittag ganz schön schnell. Für Straßenbau und kostenlose Parkplätze am Straßenrand geben Städte doch seit Jahrzehnten riesige Summen aus, ohne dass sich jemand beschwert. Genauso selbstverständlich sollten auch Busse und Bahnen für alle frei zugänglich sein.',
                marks: [
                  ['Genauso selbstverständlich sollten auch Busse und Bahnen für alle frei zugänglich sein', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Farid für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Gegenargument-Einstieg',
              en: 'Counter-Argument Opener',
              ne: 'अर्को पक्षबाट सुरुवात',
            },
            evidence: 'Wenn man einfach einsteigen kann, lassen deutlich mehr Menschen ihr Auto stehen ... Ich bin klar dafür.',
            explain: {
              en: 'Farid opens by quoting critics ("Viele sagen sofort..."), then refutes them with "Aber" and finishes clearly: "Ich bin klar dafür."',
              ne: 'फरिदले सुरुमा आलोचकको कुरा उल्लेख गरे पनि "Aber" पछि टिकट मेसिनको खर्च बच्छ भन्दै अन्त्यमा "Ich bin klar dafür" (म पक्षमा छु) भन्छन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Monika für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Zwar-aber-Kippstelle',
              en: 'Nice-Sounding-But Trap',
              ne: 'सुरुमा राम्रो, पछि विरोधको जाल',
            },
            evidence: 'Auf den ersten Blick klingt ein Null-Euro-Ticket natürlich wunderbar. Aber ... Mir ist ein fairer, günstiger Preis deutlich lieber',
            explain: {
              en: 'Her opening praise ("klingt wunderbar") is immediately reversed by "Aber": she prefers fair low ticket prices so transit operators can afford clean, frequent buses.',
              ne: 'सुरुमा राम्रो सुनिन्छ भने पनि "Aber" पछि उनले राम्रो र समयमा चल्ने बसका लागि उचित कम भाडा नै ठीक हुन्छ भन्दै निःशुल्कको विरोध गर्छिन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Kevin für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Forderungs-Signal',
              en: 'Clear Recommendation',
              ne: 'स्पष्ट समर्थन सङ्केत',
            },
            evidence: 'Die Stadt sollte diesen mutigen Schritt endlich wagen!',
            explain: {
              en: 'Kevin thinks free transit would get young drivers out of old cars and explicitly urges the city to take that bold step.',
              ne: 'केभिन निःशुल्क बस भए सडक खाली र हावा सफा हुन्छ भन्दै सहरले यो साहसी कदम चाल्नुपर्छ भन्छन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Heike für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Lob-als-Falle',
              en: 'Pro-Transit-Yet-Against Trap',
              ne: 'प्रशंसा तर असहमतिको जाल',
            },
            evidence: 'Trotzdem halte ich wenig von kostenlosen Fahrten',
            explain: {
              en: 'Even though Heike loves and uses trams daily, "halte ich wenig von" means "I don’t think much of it" — she argues free tickets fail to convert car drivers.',
              ne: 'हाइके आफैँ दिनहुँ ट्राम चढ्छिन् (यो जाल हो), तर "Trotzdem halte ich wenig von" ले निःशुल्क बनाउने कुरामा उनको असहमति स्पष्ट देखाउँछ।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Sina für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bewertungs-Ausdruck',
              en: 'Strong Positive Verdict',
              ne: 'सकारात्मक निष्कर्ष',
            },
            evidence: 'für mich die beste Investition in eine lebenswerte Stadt.',
            explain: {
              en: 'Sina sees free transit as removing confusing tariff zones and calls it "the best investment in a livable city."',
              ne: 'सिनाका अनुसार टिकट जोनको झन्झट हट्छ र यो सहरका लागि सबैभन्दा राम्रो लगानी हो।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Bernd für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Direkte Ablehnung',
              en: 'Direct Refusal',
              ne: 'सीधा अस्वीकार',
            },
            evidence: 'bezahlen wir auf dem Land etwas mit, das wir überhaupt nicht nutzen können. Deshalb sage ich Nein dazu.',
            explain: {
              en: 'Living in a village with only three buses a day, Bernd feels funding free city transit through taxes is unfair to rural residents.',
              ne: 'गाउँमा दिनको ३ वटा मात्र बस चल्ने भएकाले सहरको निःशुल्क बसका लागि कर तिर्नु अन्याय हुन्छ भन्दै बर्नड सिधै "Nein" भन्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Amina für kostenlosen Nahverkehr?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Synonym-Ausdruck',
              en: 'Paraphrased Support',
              ne: 'समानार्थी समर्थन',
            },
            evidence: 'Genauso selbstverständlich sollten auch Busse und Bahnen für alle frei zugänglich sein.',
            explain: {
              en: 'Amina compares public transit to free public roads and concludes that buses and trains should be freely accessible ("frei zugänglich") to everyone.',
              ne: 'सडक र पार्किङमा जस्तै बस र ट्रेन पनि सबैका लागि निःशुल्क खुला ("frei zugänglich") हुनुपर्छ भनेर अमिनाले समर्थन गर्छिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (Aufgaben 27–30)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die Benutzungsordnung für den Stadtpark Rosenhöhe und wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Antwort (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Benutzungsordnung für den Stadtpark Rosenhöhe',
            subhead: 'Grünflächenamt · Gültig ab 1. April',
            paragraphs: [
              {
                de: '1. Öffnungszeiten & Schutzgebiete: Der Stadtpark ist täglich von 6:00 bis 22:00 Uhr geöffnet. In den Wintermonaten (November bis Februar) wird das Südtor bereits um 19:00 Uhr verschlossen, während der Haupteingang im Norden bis 22:00 Uhr offen bleibt. Im ausgeschilderten Vogelschutzgebiet am Westufer dürfen die markierten Wege nicht verlassen werden.',
                marks: [
                  ['In den Wintermonaten (November bis Februar)', 'trap'],
                  ['Vogelschutzgebiet am Westufer', 'clue'],
                ],
              },
              {
                de: '2. Picknicken & Grillen: Picknicken ist auf der großen Mittelwiese herzlich willkommen. Das Grillen ist dagegen ausschließlich auf der besonders markierten Kiesfläche am Ostteich erlaubt – und zwar nur mit einem eigenen Grill, der mindestens dreißig Zentimeter über dem Boden steht. Einweggrills direkt auf dem Rasen sind wegen Brandgefahr streng verboten. Abgekühlte Asche gehört in die roten Metallbehälter vor Ort.',
                marks: [
                  ['Picknicken ist auf der großen Mittelwiese', 'trap'],
                  ['ausschließlich auf der besonders markierten Kiesfläche am Ostteich erlaubt', 'answer'],
                  ['mindestens dreißig Zentimeter über dem Boden steht', 'answer'],
                  ['Einweggrills direkt auf dem Rasen sind wegen Brandgefahr streng verboten', 'trap'],
                ],
              },
              {
                de: '3. Hunde & Parktiere: Hunde sind im gesamten Stadtpark an einer kurzen Leine zu führen. Eine Ausnahme gilt lediglich auf der eingezäunten Hundewiese hinter den Tennisplätzen, wo die Tiere frei laufen dürfen. Bitte füttern Sie keine Enten oder Schwäne am Teich – Brot schadet den Vögeln und verschmutzt das Wasser.',
                marks: [
                  ['im gesamten Stadtpark an einer kurzen Leine zu führen', 'answer'],
                  ['Ausnahme gilt lediglich auf der eingezäunten Hundewiese hinter den Tennisplätzen', 'answer'],
                ],
              },
              {
                de: '4. Fahrräder & Sport: Radfahren ist im Park nur auf dem breiten Hauptrundweg und ausschließlich in Schrittgeschwindigkeit gestattet. Auf allen schmalen Nebenwegen und rund um die Spielplätze müssen Radfahrende absteigen und ihr Rad schieben. Ballspiele sind auf der Südwiese erlaubt; Lautsprecher und Musikboxen dürfen im gesamten Park jedoch nicht benutzt werden.',
                marks: [
                  ['nur auf dem breiten Hauptrundweg und ausschließlich in Schrittgeschwindigkeit', 'trap'],
                  ['Auf allen schmalen Nebenwegen', 'clue'],
                  ['müssen Radfahrende absteigen und ihr Rad schieben', 'answer'],
                  ['Lautsprecher und Musikboxen dürfen im gesamten Park jedoch nicht benutzt werden', 'trap'],
                ],
              },
              {
                de: '5. Mülltrennung & Gruppenfeiern: An jedem Ausgang stehen farbige Sammelbehälter für Papier, Glas, Verpackungen und Restmüll. Wer Abfall liegen lässt, muss mit einem Bußgeld von bis zu hundert Euro rechnen. Private Feiern wie Geburtstage mit mehr als zwanzig Personen sind mindestens eine Woche im Voraus kostenlos beim Parkbüro anzumelden.',
                marks: [
                  ['Bußgeld von bis zu hundert Euro', 'trap'],
                  ['mit mehr als zwanzig Personen', 'clue'],
                  ['mindestens eine Woche im Voraus kostenlos beim Parkbüro anzumelden', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wo und wie darf man im Stadtpark grillen?',
            options: [
              { key: 'a', label: 'a', text: 'Überall auf der Mittelwiese, solange man einen Einweggrill benutzt.' },
              { key: 'b', label: 'b', text: 'Nur auf der Kiesfläche am Ostteich mit einem erhöhten eigenen Grill.' },
              { key: 'c', label: 'c', text: 'Auf der eingezäunten Fläche hinter den Tennisplätzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausschluss- & Orts-Falle',
              en: 'Rule & Location Trap',
              ne: 'नियम र स्थानको जाल',
            },
            evidence: 'Das Grillen ist dagegen ausschließlich auf der besonders markierten Kiesfläche am Ostteich erlaubt – und zwar nur mit einem eigenen Grill, der mindestens dreißig Zentimeter über dem Boden steht.',
            explain: {
              en: 'The central meadow is for picnicking only and disposable grills are strictly banned. Behind the tennis courts is the dog meadow. Only the gravel zone by the east pond with a raised grill (30+ cm) is allowed.',
              ne: 'बीचको चौरमा पिकनिक मात्र पाइन्छ र डिस्पोजेबल ग्रिल मनाही छ। पूर्वी पोखरी छेउको गिट्टी क्षेत्रमा ३० से.मी. अग्लो आफ्नै ग्रिलमा मात्र ग्रिल गर्न पाइन्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Welche Regel gilt für Hunde im Stadtpark?',
            options: [
              { key: 'a', label: 'a', text: 'Hunde dürfen nur auf der eingezäunten Hundewiese ohne Leine laufen.' },
              { key: 'b', label: 'b', text: 'Hunde dürfen ab neunzehn Uhr überall frei im Park spielen.' },
              { key: 'c', label: 'c', text: 'Hunde sind im gesamten Stadtpark aus Tierschutzgründen verboten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Regel',
              en: 'Single-Exception Rule',
              ne: 'एकमात्र अपवादको नियम',
            },
            evidence: 'Hunde sind im gesamten Stadtpark an einer kurzen Leine zu führen. Eine Ausnahme gilt lediglich auf der eingezäunten Hundewiese hinter den Tennisplätzen',
            explain: {
              en: 'Dogs are allowed in the park on a short leash everywhere, with just ONE exception ("lediglich"): off-leash play is only permitted inside the fenced dog meadow.',
              ne: 'पार्कभरि कुकुरलाई डोरीमा बाँध्नुपर्छ, र टेनिस कोर्ट पछाडिको बार लगाएको चौरमा मात्र ("lediglich") खुला छोड्न पाइन्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was müssen Radfahrerinnen und Radfahrer auf schmalen Parkwegen beachten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie dürfen langsam in Schrittgeschwindigkeit weiterfahren.' },
              { key: 'b', label: 'b', text: 'Sie müssen ihr Fahrrad am Haupteingang stehen lassen.' },
              { key: 'c', label: 'c', text: 'Sie müssen absteigen und das Fahrrad schieben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Bereichs-Verwechslung',
              en: 'Zone-Rule Mix-Up Trap',
              ne: 'क्षेत्र अनुसार नियम साटिने जाल',
            },
            evidence: 'Auf allen schmalen Nebenwegen und rund um die Spielplätze müssen Radfahrende absteigen und ihr Rad schieben.',
            explain: {
              en: 'Walking-pace cycling ("Schrittgeschwindigkeit") applies ONLY to the wide main loop. On all narrow paths, riders must get off and push their bikes.',
              ne: 'बिस्तारै चलाउने नियम चौडा मुख्य बाटोमा मात्र हो। साँघुरा बाटो र खेलमैदान वरपर साइकलबाट ओर्लेर डोर्‍याउनुपर्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Sie möchten im Park mit fünfundzwanzig Personen Ihren Geburtstag feiern. Was gilt dafür?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen hundert Euro Kaution beim Parkbüro hinterlegen.' },
              { key: 'b', label: 'b', text: 'Sie müssen die Feier mindestens eine Woche vorher kostenlos anmelden.' },
              { key: 'c', label: 'c', text: 'Sie dürfen eine kleine Musikbox mitbringen, solange Sie keinen Müll hinterlassen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zahlen-Verknüpfungs-Falle',
              en: 'Wrong-Number Trap',
              ne: 'गलत अङ्क जोडिने जाल',
            },
            evidence: 'Private Feiern wie Geburtstage mit mehr als zwanzig Personen sind mindestens eine Woche im Voraus kostenlos beim Parkbüro anzumelden.',
            explain: {
              en: 'Since 25 exceeds 20 people, you must register free of charge at least one week ahead. €100 is the fine for littering (trap in a), and loudspeakers are banned park-wide (trap in c).',
              ne: '२० जनाभन्दा बढी भएकाले कम्तीमा १ हप्ताअघि निःशुल्क नाम दर्ता गर्नुपर्छ। १०० युरो फोहोर फाल्दा लाग्ने जरिवाना हो र स्पिकर पूरै निषेध छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3: SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (40 Punkte · ~80 Wörter · du)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'email',
        title: 'Persönliche E-Mail',
        suggestedMin: 20,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'du',
        directionsDe:
          'Am vergangenen Samstag haben Sie bei einer Freiwilligen-Aktion in Ihrem Stadtteil geholfen: Nachbarn haben gemeinsam Müll im Stadtpark gesammelt und junge Bäume gepflanzt. Ihr Freund Jonas konnte leider nicht mitkommen, weil er seine Eltern besucht hat. Schreiben Sie ihm eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie: Wie war die Aktion im Park und was haben Sie genau gemacht?',
            en: 'Describe what the park event was like and what you specifically did.',
            ne: 'पार्कको कार्यक्रम कस्तो रह्यो र तपाईंले ठ्याक्कै के काम गर्नुभयो, वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie: Warum hat Ihnen dieser Tag besonders gut gefallen?',
            en: 'Give reasons why you especially enjoyed that day.',
            ne: 'त्यो दिन तपाईंलाई किन विशेष मन पर्‍यो, कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie vor: Wann und wo treffen Sie sich, um Fotos anzuschauen und die nächste Aktion zu planen?',
            en: 'Suggest when and where to meet to look at photos and plan the next event.',
            ne: 'फोटो हेर्न र अर्को कार्यक्रमको योजना बनाउन कहिले र कहाँ भेट्ने सुझाव दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (Inhalt)',
            en: 'Cover all 3 bullet points fully with concrete details and a real reason ("weil / deshalb").',
            ne: 'तीनवटै बुँदामा ठोस विवरण र कारण ("weil / deshalb") सहित लेख्नुपर्छ।',
          },
          {
            criterion: 'Kohärenz (Aufbau)',
            en: 'Include informal greeting, natural bridges between points, and a friendly closing.',
            ne: 'साथीलाई मिल्ने सरल सुरुवात ("Lieber Jonas,"), वाक्य जोड्ने शब्द र मिठो समापन राख्नुहोस्।',
          },
          {
            criterion: 'Wortschatz (B1)',
            en: 'Use varied everyday words around parks, recycling, and meeting up — avoid repeating "gut / schön".',
            ne: 'पार्क, सरसफाइ र भेटघाटसम्बन्धी विविध शब्द प्रयोग गर्नुहोस् — एउटै "gut / schön" नदोहोर्‍याउनुहोस्।',
          },
          {
            criterion: 'Strukturen & Register (du)',
            en: 'Stay consistently informal ("du / dir / dein") and include subordinate clauses with verb at the end.',
            ne: 'सुरुदेखि अन्त्यसम्म "du" रूपमै रहनुहोस् र "weil / dass / damit" वाक्यमा क्रिया अन्त्यमा राख्नुहोस्।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Jonas,

wie war dein Wochenende bei deinen Eltern? Ich wollte dir unbedingt von der Umweltaktion im Stadtpark am Samstag erzählen! Wir waren fast vierzig Leute aus dem Viertel. Zuerst habe ich mit zwei Nachbarn am Teich Plastikflaschen und Papier eingesammelt, und danach haben wir fünf junge Apfelbäume gepflanzt.

Der Tag hat mir total gut gefallen, weil die Stimmung super herzlich war und man am Abend sofort gesehen hat, wie sauber der Park wieder aussah. Außerdem gab es für alle warmen Tee und selbst gebackenen Kuchen.

Hast du am Mittwoch um 17 Uhr Zeit? Dann könnten wir uns im Café am Marktplatz treffen, damit ich dir die Fotos zeige und wir die nächste Aktion zusammen planen.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Jonas,', 'clue'],
            ['am Teich Plastikflaschen und Papier eingesammelt, und danach haben wir fünf junge Apfelbäume gepflanzt.', 'answer'],
            ['weil die Stimmung super herzlich war und man am Abend sofort gesehen hat, wie sauber der Park wieder aussah.', 'answer'],
            ['am Mittwoch um 17 Uhr', 'answer'],
            ['im Café am Marktplatz treffen, damit ich dir die Fotos zeige', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'All 3 bullets are answered with vivid specifics (119 words), smooth B1 connectors ("zuerst", "danach", "weil", "außerdem", "damit"), natural "du" tone, and a concrete time + place proposal.',
            ne: 'तीनवटै बुँदा स्पष्ट उदाहरणसहित पूरा भएका छन्, "weil / außerdem / damit" ले वाक्य मज्जाले जोडेको छ, "du" शैली मिलेको छ र भेट्ने समय अनि ठाउँ तोकिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jonas,

am Samstag war ich im Stadtpark. Es war sehr gut. Wir haben viel Müll gesammelt und Bäume gepflanzt. Es hat mir gefallen, weil es schön war und das Wetter war gut. Wir können uns nächste Woche treffen und Fotos sehen. Schreib mir bitte.

Tschüss
Lakshmi`,
          marks: [
            ['Es war sehr gut.', 'trap'],
            ['weil es schön war und das Wetter war gut.', 'trap'],
            ['nächste Woche treffen', 'trap'],
          ],
          why: {
            en: 'Barely over the 40-word floor (~47 words), repetitive ("gut", "schön"), wrong word order after "weil" ("das Wetter war gut"), and the meeting suggestion lacks both a concrete day/time and a place.',
            ne: 'जम्मा ४७ शब्द मात्र छ, "gut / schön" दोहोरिएको छ, कारण अलि कमजोर छ र भेट्ने निश्चित दिन, समय अनि ठाउँ छुटाइएको छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag (40 Punkte · ~80 Wörter · neutral)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'forum',
        title: 'Forumsbeitrag (Meinung)',
        suggestedMin: 25,
        targetWords: 80,
        minWordsKillSwitch: 40,
        pointsLabel: '40 Punkte',
        register: 'neutral',
        directionsDe:
          'In einem Online-Forum zum Thema „Klimafreundlich reisen“ lesen Sie folgenden Kommentar: „Kurzstreckenflüge innerhalb Deutschlands und in direkte Nachbarländer sollten endlich verboten werden. Für Strecken unter sechs Stunden gibt es doch schnelle Züge!“ Schreiben Sie nun Ihren eigenen Forumsbeitrag (circa 80 Wörter):',
        bullets: [
          {
            de: 'Nehmen Sie klar Stellung: Sind Sie für oder gegen ein Verbot von Kurzstreckenflügen?',
            en: 'Take a clear stand: are you for or against banning short-haul flights?',
            ne: 'छोटो दूरीको उडान बन्द गर्ने कि नगर्ने, आफ्नो स्पष्ट धारणा राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vor- oder Nachteile von Zugreisen im Vergleich zum Flugzeug.',
            en: 'Name pros or cons of train travel compared with flying.',
            ne: 'हवाईजहाजको तुलनामा रेल यात्राका फाइदा वा बेफाइदा बताउनुहोस्।',
          },
          {
            de: 'Berichten Sie kurz von einer eigenen Erfahrung mit der Bahn oder dem Flugzeug.',
            en: 'Share a brief personal experience with traveling by train or plane.',
            ne: 'ट्रेन वा प्लेनमा यात्रा गरेको आफ्नो छोटो अनुभव सुनाउनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (Inhalt)',
            en: 'Clearly state your opinion, weigh at least one pro/con, and include a real personal example.',
            ne: 'स्पष्ट राय, कम्तीमा एक फाइदा-बेफाइदा र आफ्नो वास्तविक अनुभव तीनै कुरा समेट्नुहोस्।',
          },
          {
            criterion: 'Kohärenz (Argumentation)',
            en: 'Connect ideas cleanly with B1 opinion linkers ("Meiner Meinung nach", "Einerseits ... andererseits", "Deshalb").',
            ne: '"Meiner Meinung nach", "Einerseits ... andererseits", "Deshalb" जस्ता जोड्ने शब्द प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Wortschatz (B1)',
            en: 'Use topic words like "Klimaschutz", "Umsteigen", "Verspätung", "Bahnticket" accurately.',
            ne: 'वातावरण र यात्रासम्बन्धी सही जर्मन शब्दहरू प्रयोग गर्नुहोस्।',
          },
          {
            criterion: 'Strukturen & Genauigkeit',
            en: 'Avoid repeating bare main clauses; mix "obwohl", "wenn", and infinitive "um ... zu" clauses.',
            ne: 'साधारण वाक्य मात्र नलेखी "obwohl", "wenn", "um ... zu" जस्ता संरचना मिलाएर लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Das Thema „Klimafreundlich reisen“ betrifft uns alle. Meiner Meinung nach sollten extrem kurze Flüge innerhalb eines Landes tatsächlich stark eingeschränkt werden, um das Klima zu schützen. Einerseits verbraucht ein Zug deutlich weniger Energie und bringt Reisende direkt ins Stadtzentrum, ohne langes Warten an der Sicherheitskontrolle. Andererseits sind Bahntickets manchmal leider teurer als Billigflüge, und Verspätungen nerven viele Pendler.

Ich bin letzten Sommer mit dem Zug von München nach Wien gefahren. Obwohl der Zug zwanzig Minuten später ankam, war die Fahrt total entspannt, weil ich lesen und die Landschaft sehen konnte. Deshalb sollten zuerst die Züge günstiger und pünktlicher werden – dann steigen die meisten Menschen freiwillig um!`,
          marks: [
            ['Meiner Meinung nach sollten extrem kurze Flüge innerhalb eines Landes tatsächlich stark eingeschränkt werden, um das Klima zu schützen.', 'answer'],
            ['Einerseits verbraucht ein Zug deutlich weniger Energie', 'answer'],
            ['Andererseits sind Bahntickets manchmal leider teurer als Billigflüge', 'answer'],
            ['Ich bin letzten Sommer mit dem Zug von München nach Wien gefahren.', 'answer'],
            ['Obwohl der Zug zwanzig Minuten später ankam', 'clue'],
            ['Deshalb sollten zuerst die Züge günstiger und pünktlicher werden', 'clue'],
          ],
          why: {
            en: 'Hits 106 words with a direct forum opening (no email greeting), nuanced stand, balanced pros/cons ("Einerseits ... Andererseits"), a concrete personal trip ("München nach Wien"), and accurate B1 grammar ("um ... zu", "Obwohl", "Deshalb").',
            ne: 'सन्तुलित राय, "Einerseits ... Andererseits" बाट फाइदा-बेफाइदा, म्युनिख-भियना ट्रेन यात्राको निजी अनुभव र शुद्ध B1 व्याकरण भएकाले पूरा अंक आउँछ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo,

ich bin gegen kurze Flüge. Fliegen ist sehr schlecht für die Umwelt und kostet viel Benzin. Zugfahren ist besser für die Natur und man kann aus dem Fenster schauen. Aber Züge haben oft Verspätung und kosten viel Geld. Die Regierung muss die Preise billiger machen. Dann fahren alle Leute mit dem Zug.

Viele Grüße`,
          marks: [
            ['kostet viel Benzin', 'trap'],
            ['Aber Züge haben oft Verspätung', 'clue'],
            ['Dann fahren alle Leute mit dem Zug.', 'trap'],
          ],
          why: {
            en: 'Completely misses bullet 3 (no personal experience at all!), uses wrong word choice ("Benzin" instead of fuel/energy for planes), and relies on repetitive short sentences.',
            ne: 'तेस्रो बुँदा (आफ्नो अनुभव) पूरै छुटेको छ, शब्द छनोट कमजोर छ ("Benzin") र वाक्य संरचना साधारण A2 स्तरको मात्र छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (20 Punkte · ~40 Wörter · Sie)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        taskType: 'email',
        title: 'Formelle E-Mail',
        suggestedMin: 15,
        targetWords: 40,
        minWordsKillSwitch: 20,
        pointsLabel: '20 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie haben sich beim Mobilitätszentrum Ihrer Stadt (Ansprechpartner: Herr Klein) für einen Kurs „Fahrrad sicher reparieren“ am kommenden Donnerstag um 18 Uhr angemeldet. Wegen Bauarbeiten auf Ihrer Zugstrecke fällt Ihr Regionalzug jedoch aus, sodass Sie nicht rechtzeitig kommen können. Schreiben Sie Herrn Klein eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie den Grund für Ihre Absage.',
            en: 'Apologize politely and briefly give the reason why you cannot attend.',
            ne: 'शिष्ट तरिकाले माफी माग्नुहोस् र उपस्थित हुन नसक्ने कारण छोटकरीमा लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach einem Ersatztermin oder der Teilnahme im nächsten Monat.',
            en: 'Ask for an alternative date or whether you can join next month’s course.',
            ne: 'अर्को वैकल्पिक मिति वा अर्को महिनाको कक्षामा सहभागी हुन मिल्छ कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung (Inhalt)',
            en: 'Include a clear apology, the train cancellation reason, and a polite question about a new date.',
            ne: 'माफी, ट्रेन रद्द भएको कारण र नयाँ मितिको प्रश्न सबै समेट्नुहोस्।',
          },
          {
            criterion: 'Formelles Register (Sie)',
            en: 'Use "Sehr geehrter Herr Klein,", capitalized "Sie/Ihnen", and "Mit freundlichen Grüßen" + full name.',
            ne: '"Sehr geehrter Herr Klein,", ठूला अक्षरमा "Sie/Ihnen" र "Mit freundlichen Grüßen" सहित पूरा नाम लेख्नुहोस्।',
          },
          {
            criterion: 'Kürze & Klarheit',
            en: 'Keep it crisp (40–60 words) without unnecessary filler stories.',
            ne: 'अनावश्यक लामो नबनाई ४०–६० शब्दमा स्पष्ट र छरितो लेख्नुहोस्।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Check modal verbs and polite Konjunktiv II ("könnte", "würde mich freuen").',
            ne: 'शिष्ट भाषाका लागि "könnte" वा "würde" शुद्ध रूपमा प्रयोग गर्नुहोस्।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Klein,

leider muss ich mich für den Kurs „Fahrrad sicher reparieren“ am kommenden Donnerstag entschuldigen. Wegen Bauarbeiten auf meiner Strecke fällt mein Regionalzug aus, sodass ich nicht rechtzeitig ankommen kann.

Könnte ich stattdessen an einem Ersatztermin oder am nächsten Kurs im kommenden Monat teilnehmen? Über eine kurze Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Klein,', 'clue'],
            ['leider muss ich mich für den Kurs „Fahrrad sicher reparieren“ am kommenden Donnerstag entschuldigen.', 'answer'],
            ['Wegen Bauarbeiten auf meiner Strecke fällt mein Regionalzug aus', 'answer'],
            ['Könnte ich stattdessen an einem Ersatztermin oder am nächsten Kurs im kommenden Monat teilnehmen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Crisp (61 words), completely formal ("Sehr geehrter Herr Klein", "Mit freundlichen Grüßen" + full name), covers apology + reason + alternative-date request with polite Konjunktiv II.',
            ne: 'छरितो र पूरै औपचारिक छ — माफी, ट्रेन रद्द भएको कारण र अर्को मितिको अनुरोध शिष्ट "Könnte ich..." शैलीमा स्पष्ट लेखिएको छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Klein,

ich kann am Donnerstag nicht zum Fahrradkurs kommen, weil mein Zug nicht fährt. Hast du nächste Woche einen anderen Termin für mich? Danke!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Klein,', 'trap'],
            ['Hast du', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Major register slip: mixes Herr Klein with informal "Hallo", "Hast du", and "Liebe Grüße", and completely omits a polite apology.',
            ne: 'ठूलो शैली गल्ती: औपचारिक व्यक्तिलाई "Hallo", "Hast du" र "Liebe Grüße" लेखिएको छ अनि माफी माग्ने बुँदा पनि छुटेको छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4: SPRECHEN (15 Minuten Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (ca. 3 Minuten)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Gemeinsam planen',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: 'Pair planning',
          ne: 'जोडी योजना',
        },
        cardType: 'cards',
        promptTitle: 'Einen klimafreundlichen Wochenendausflug für die Kursgruppe planen',
        directionsDe:
          'Ihre Sprachkursgruppe möchte am Wochenende einen gemeinsamen, möglichst umweltfreundlichen Tagesausflug in einen Naturpark unternehmen. Planen Sie den Ausflug zusammen mit Ihrem Gesprächspartner oder Ihrer Gesprächspartnerin und besprechen Sie alle vier Punkte:',
        cards: [
          {
            head: 'Wann & klimafreundliche Anreise?',
            prompt: 'Welcher Tag passt für die Gruppe und mit welchem Verkehrsmittel fahren Sie?',
            cue: 'Stichwort: Sonntag 9:00 · Regionalzug + Gruppenticket',
          },
          {
            head: 'Programm im Naturpark?',
            prompt: 'Welche Aktivitäten passen für alle (z. B. leichte Radtour, Wanderung oder Führung)?',
            cue: 'Stichwort: Leichte 15-km-Radtour · Leihräder am Bahnhof',
          },
          {
            head: 'Essen ohne viel Müll?',
            prompt: 'Wie organisieren Sie das Picknick, damit möglichst wenig Plastikmüll entsteht?',
            cue: 'Stichwort: Mehrwegdosen, eigene Trinkflaschen, jeder bringt etwas mit',
          },
          {
            head: 'Alternative bei Regen?',
            prompt: 'Was machen Sie, falls es am Ausflugstag stark regnet?',
            cue: 'Stichwort: Naturkundemuseum + gemütliches Bio-Café',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Hallo Lakshmi! Schön, dass wir den Umwelt-Ausflug zusammen planen. Sollen wir am Samstagmorgen einfach mit zwei Autos in den Naturpark fahren? Dann sind wir total flexibel.',
            en: 'Hi Lakshmi! Nice that we’re planning the eco-trip together. Should we just drive to the nature park Saturday morning in two cars? Then we’re super flexible.',
            ne: 'हाई लक्ष्मी! हामी सँगै वातावरणमैत्री घुमफिरको योजना बनाउँदै छौँ, रमाइलो भयो। शनिबार बिहान दुईवटा कारमा नेचर पार्क जाने हो? त्यसो गर्दा सजिलो हुन्छ।',
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Stimmt, Regionalzug passt viel besser! Und was essen wir unterwegs? Wir könnten ja einfach beim Bäcker belegte Brötchen in Plastiktüten und Getränkedosen kaufen.',
            en: 'True, the regional train fits way better! And what about food? We could just grab sandwiches in plastic bags and drink cans at a bakery.',
            ne: 'हो नि, रिजनल ट्रेन झन् सुहाउँछ! अनि खानाचाहिँ के गर्ने? बेकरीबाट प्लास्टिक झोलामा स्यान्डविच र क्यान जुस किनेर लैजाऔँ कि?',
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Super Idee mit den Mehrwegdosen! Nur eine Sache noch: Was machen wir, wenn es am Sonntag plötzlich den ganzen Tag in Strömen regnet?',
            en: 'Great idea with reusable boxes! Just one more thing: what do we do if it pours rain all day on Sunday?',
            ne: 'पुनः प्रयोग हुने बट्टा लैजाने आइडिया गजब छ! एउटा कुरा बाँकी रह्यो: आइतबार दिनभरि मुसलधारे पानी पर्‍यो भने के गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Hallo Lakshmi! Schön, dass wir den Umwelt-Ausflug zusammen planen. Sollen wir am Samstagmorgen einfach mit zwei Autos in den Naturpark fahren? Dann sind wir total flexibel.',
            marks: [
              ['am Samstagmorgen', 'trap'],
              ['mit zwei Autos', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo David! Hmm, weil es ja ein klimafreundlicher Ausflug sein soll, fände ich Autos nicht so passend – und am Samstag müssen zwei aus unserem Kurs noch arbeiten. Wie wäre es mit Sonntag um neun Uhr? Dann könnten wir zusammen den Regionalzug nehmen und zwei Gruppentickets kaufen.',
            marks: [
              ['fände ich Autos nicht so passend', 'clue'],
              ['Wie wäre es mit Sonntag um neun Uhr?', 'answer'],
              ['Regionalzug nehmen und zwei Gruppentickets kaufen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Da hast du völlig recht, Sonntag mit dem Zug ist viel besser und günstiger! Und was machen wir im Park? Ich habe gehört, direkt am Bahnhof kann man günstig Fahrräder ausleihen.',
            marks: [
              ['direkt am Bahnhof kann man günstig Fahrräder ausleihen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das klingt klasse! Eine leichte Radtour von etwa fünfzehn Kilometern rund um den See schafft wirklich jeder im Kurs. Für diejenigen, die nicht so gern radeln, gibt es dort auch eine schöne Wanderstrecke.',
            marks: [
              ['Das klingt klasse!', 'clue'],
              ['leichte Radtour von etwa fünfzehn Kilometern', 'answer'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Einverstanden! Und beim Essen könnten wir einfach am Bahnhof Snacks in Plastiktüten und Getränkedosen kaufen, oder?',
            marks: [
              ['Snacks in Plastiktüten und Getränkedosen', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Na ja, dabei entsteht leider wahnsinnig viel Müll. Besser wäre es, wenn jeder etwas Selbstgemachtes in wiederverwendbaren Dosen und eine eigene Trinkflasche mitbringt. Ich mache gern Obstsalat und vegetarische Sandwiches. Was hältst du davon?',
            marks: [
              ['dabei entsteht leider wahnsinnig viel Müll', 'clue'],
              ['in wiederverwendbaren Dosen und eine eigene Trinkflasche mitbringt', 'answer'],
              ['Was hältst du davon?', 'clue'],
            ],
          },
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Super Vorschlag, ich bringe dann eine große Thermoskanne Tee und Nüsse mit! Aber was machen wir, falls es am Sonntag stark regnet?',
            marks: [
              ['falls es am Sonntag stark regnet', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für Regenwetter sollten wir unbedingt einen Plan B haben: Dann fahren wir mit der Straßenbahn ins Naturkundemuseum und setzen uns danach in das kleine Bio-Café gegenüber. Wenn es für dich passt, reserviere ich die Leihräder und du schreibst heute Abend alle Infos in unsere Kursgruppe. Abgemacht?',
            marks: [
              ['ins Naturkundemuseum und setzen uns danach in das kleine Bio-Café', 'answer'],
              ['reserviere ich die Leihräder und du schreibst heute Abend alle Infos', 'clue'],
              ['Abgemacht?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Notice how Lakshmi politely challenges two partner ideas ("fände ich Autos nicht so passend", "dabei entsteht leider wahnsinnig viel Müll"), offers concrete green alternatives using Konjunktiv II ("wäre", "könnten"), and closes by splitting clear tasks.',
          ne: 'लक्ष्मीले साथीका दुईवटा प्रस्तावमा शिष्ट असहमति जनाउँदै ("fände ich ... nicht so passend") विकल्प दिन्छिन् र अन्त्यमा काम बाँडफाँड गरेर सहमतिमा पुग्छिन् — यही आपसी संवादमा पूरा अंक आउँछ।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · ca. 3 Minuten)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Ein Thema präsentieren',
        prepMin: 15,
        speakMin: 3,
        modeLabel: {
          en: '5-slide presentation',
          ne: '५-स्लाइड प्रस्तुति',
        },
        cardType: 'slides5',
        promptTitle: 'Fahrrad oder Auto in der Stadt – wie kommen wir am besten ans Ziel?',
        directionsDe:
          'Sie sollen Ihren Zuhörerinnen und Zuhörern ein aktuelles Thema präsentieren. Auf den fünf Folien sehen Sie den genauen Aufbau. Notieren Sie sich in der Vorbereitungszeit nur kurze Stichwörter und sprechen Sie ungefähr drei Minuten möglichst frei.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die Punkte Ihres Vortrags.',
            cue: 'Begrüßung · Thema · Ablauf (Erfahrung, Nepal, Pro/Kontra, Meinung)',
          },
          {
            head: 'Persönliche Erfahrungen',
            prompt: 'Wie sind Sie selbst im Alltag in der Stadt unterwegs? Erzählen Sie kurz.',
            cue: 'Gebrauchtes Fahrrad + Bus bei Regen · stressfrei & günstig',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Welche Rolle spielen Fahrrad, Motorrad, Bus und Auto in Ihrem Heimatland Nepal?',
            cue: 'Kathmandu: viel Stau, Motorräder & Busse · erste Radwege in Lalitpur & mehr E-Busse',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche Vorteile und Nachteile hat das Fahrrad gegenüber dem Auto in der Stadt?',
            cue: 'Pro: sauber, gesund, kein Parkplatzproblem · Kontra: Wetter, schwere Einkäufe',
          },
          {
            head: 'Eigene Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Sichere Radwege + Carsharing für Ausnahmen · Dank · Fragen?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Nun beginnen wir mit Teil zwei. Bitte präsentieren Sie uns Ihr Thema. Sie haben etwa drei Minuten Zeit.',
            en: 'Now we start Part 2. Please present your topic to us. You have about three minutes.',
            ne: 'अब भाग २ सुरु गरौँ। कृपया आफ्नो विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Schauen Sie gern kurz auf Ihre Notizen, aber lesen Sie bitte keine ganzen Sätze ab. Sie können anfangen, sobald Sie bereit sind.',
            en: 'Feel free to glance at your notes, but please don’t read full sentences aloud. Start whenever you are ready.',
            ne: 'आफ्नो टिपोटमा यसो एकछिन हेर्न सक्नुहुन्छ, तर पूरै वाक्य हेरेर नपढ्नुहोस्। तयार भएपछि सुरु गर्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über das Thema „Fahrrad oder Auto in der Stadt“ sprechen. Zuerst erzähle ich kurz von meinen persönlichen Erfahrungen, danach schildere ich die Situation in meinem Heimatland Nepal. Anschließend vergleiche ich wichtige Vor- und Nachteile und zum Schluss sage ich meine eigene Meinung.',
            marks: [
              ['Ich möchte heute über das Thema', 'clue'],
              ['Zuerst erzähle ich kurz', 'clue'],
              ['danach schildere ich die Situation in meinem Heimatland Nepal', 'answer'],
              ['Anschließend', 'clue'],
              ['zum Schluss', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Zu meinen eigenen Erfahrungen: Hier in Deutschland habe ich kein Auto, sondern fahre fast jeden Tag mit einem gebrauchten Fahrrad zum Kurs und zum Einkaufen. Wenn es stark regnet oder schneit, nehme ich einfach die Straßenbahn. Ich merke, dass ich dadurch morgens viel wacher bin und jeden Monat viel Geld spare.',
            marks: [
              ['Zu meinen eigenen Erfahrungen:', 'clue'],
              ['mit einem gebrauchten Fahrrad zum Kurs und zum Einkaufen', 'answer'],
              ['Wenn es stark regnet oder schneit, nehme ich einfach die Straßenbahn', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal sieht der Stadtverkehr ziemlich anders aus. In Kathmandu fahren sehr viele Menschen mit dem Motorrad oder mit vollen Minibussen, und in den Stoßzeiten steht man oft lange im Stau. Gleichzeitig ändert sich langsam etwas: In Städten wie Lalitpur wurden erste Fahrradspuren angelegt, und immer mehr moderne Elektrobusse helfen gegen die Luftverschmutzung.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['In Kathmandu fahren sehr viele Menschen mit dem Motorrad oder mit vollen Minibussen', 'answer'],
              ['In Städten wie Lalitpur wurden erste Fahrradspuren angelegt, und immer mehr moderne Elektrobusse', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Vergleicht man Fahrrad und Auto in der Stadt, gibt es klare Vor- und Nachteile. Ein großer Vorteil des Fahrrads ist, dass man keine Abgase produziert, keinen Parkplatz suchen muss und automatisch etwas für die Gesundheit tut. Andererseits ist man auf dem Rad vom Wetter abhängig, und schwere Einkäufe oder Fahrten mit kleinen Kindern sind im Auto oft bequemer.',
            marks: [
              ['klare Vor- und Nachteile.', 'clue'],
              ['keine Abgase produziert, keinen Parkplatz suchen muss und automatisch etwas für die Gesundheit tut', 'answer'],
              ['Andererseits', 'clue'],
              ['vom Wetter abhängig, und schwere Einkäufe', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach gehört dem Fahrrad und guten öffentlichen Verkehrsmitteln die Zukunft in unseren Städten. Wenn Städte breite, sichere Radwege bauen und man für schwere Transporte einfach Carsharing nutzt, brauchen die meisten Stadtbewohner kein eigenes Auto mehr. Damit bin ich am Ende meines Vortrags. Vielen Dank fürs Zuhören – haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach', 'clue'],
              ['breite, sichere Radwege bauen und man für schwere Transporte einfach Carsharing nutzt', 'answer'],
              ['Vielen Dank fürs Zuhören – haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Speak ~35 seconds per slide with eye contact across both the partner and examiners. Concrete details about Nepal (Kathmandu traffic vs. Lalitpur bike lanes & e-buses) make Slide 3 sound authentic and earn top marks for content and fluency.',
          ne: 'हरेक स्लाइडमा करिब ३५ सेकेन्ड समय मिलाएर बोल्नुहोस्। स्लाइड ३ मा काठमाडौँको ट्राफिक र ललितपुरको साइकल लेन तथा विद्युतीय बसको वास्तविक उदाहरण दिँदा प्रस्तुति स्वाभाविक र प्रभावशाली बन्छ।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ca. 2 Min)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Über ein Thema sprechen (Feedback & Fragen)',
        prepMin: 0,
        speakMin: 2,
        modeLabel: {
          en: 'Feedback & Q&A',
          ne: 'प्रतिक्रिया र प्रश्नोत्तर',
        },
        cardType: 'cards',
        promptTitle: 'Auf Fragen antworten, Rückmeldung geben und nachfragen',
        directionsDe:
          'Nach Ihrer Präsentation stellen Ihr Partner und die Prüfenden Fragen zu Ihrem Vortrag. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Mülltrennung im Alltag – lohnt sich der Aufwand?“) und stellen ihm eine passende Frage.',
        cards: [
          {
            head: 'Feedback zur Partnerpräsentation',
            prompt: 'Sagen Sie konkret, was Ihnen am Vortrag Ihres Partners zum Thema „Mülltrennung“ gefallen hat.',
            cue: '„Mir hat besonders gefallen, wie klar du … erklärt hast.“',
          },
          {
            head: 'Rückfrage stellen & Fragen beantworten',
            prompt: 'Beantworten Sie Nachfragen zu Ihrem Vortrag freundlich und stellen Sie dem Partner eine offene Frage.',
            cue: '„Das ist eine gute Frage! … Mich würde noch interessieren: …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (David)',
            gender: 'male',
            de: 'Danke für deinen spannenden Vortrag, Lakshmi! Du hast die neuen Elektrobusse in Kathmandu erwähnt – werden die dort von jungen Leuten gut angenommen?',
            en: 'Thanks for your engaging talk, Lakshmi! You mentioned the new electric buses in Kathmandu — are young people using them a lot there?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! तिमीले काठमाडौँका नयाँ विद्युतीय बसको कुरा गर्‍यौ — त्यहाँका युवाहरूले ती बस धेरै चढ्छन्?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Und eine Frage von mir: Was müsste Ihrer Meinung nach passieren, damit sich noch mehr Menschen trauen, im Stadtverkehr Rad zu fahren? Danach geben Sie bitte David kurz Feedback zu seinem Vortrag über Mülltrennung.',
            en: 'Thank you! One question from me: in your view, what needs to happen so more people feel confident cycling in city traffic? After that, please give David brief feedback on his talk about waste sorting.',
            ne: 'धन्यवाद! मेरो एउटा प्रश्न: अझै धेरै मानिसले सहरमा ढुक्कसँग साइकल चलाउन के परिवर्तन हुनुपर्छ जस्तो लाग्छ? अनि त्यसपछि डेभिडको फोहोर वर्गीकरणसम्बन्धी प्रस्तुतिमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi (Antwort 1)',
            gender: 'female',
            de: 'Das ist eine tolle Frage, David! Ja, viele Studierende und junge Berufstätige in Kathmandu fahren inzwischen sehr gern mit den Elektrobussen, weil sie leise, sauber und klimatisiert sind. Wenn es noch mehr Linien und feste Fahrpläne gäbe, würden sicher noch viel mehr Leute umsteigen.',
            marks: [
              ['Das ist eine tolle Frage, David!', 'clue'],
              ['weil sie leise, sauber und klimatisiert sind', 'answer'],
              ['Wenn es noch mehr Linien und feste Fahrpläne gäbe', 'clue'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke schön! Und was meinen Sie: Was braucht es hier in der Stadt, damit mehr Menschen sich sicher auf dem Fahrrad fühlen?',
            marks: [
              ['sicher auf dem Fahrrad fühlen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi (Antwort 2)',
            gender: 'female',
            de: 'Ich glaube, am wichtigsten sind baulich getrennte Radwege, auf denen keine Autos parken können, sowie gut beleuchtete Kreuzungen im Winter. Wenn sich sogar Kinder und ältere Menschen sicher fühlen, steigen automatisch mehr Bürger aufs Rad um.',
            marks: [
              ['baulich getrennte Radwege, auf denen keine Autos parken können', 'answer'],
              ['gut beleuchtete Kreuzungen im Winter', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi (Feedback & Rückfrage)',
            gender: 'female',
            de: 'Und jetzt noch zu deinem Vortrag, David: Mir hat besonders gut gefallen, wie anschaulich du am Beispiel deiner WG gezeigt hast, wie einfach man Biomüll und Verpackungen trennen kann. Man hat sofort gemerkt, dass dir das Thema am Herzen liegt. Mich würde noch interessieren: Habt ihr in eurem Haus auch schon mal einen gemeinsamen Tauschtag für alte Kleidung oder Bücher organisiert?',
            marks: [
              ['Mir hat besonders gut gefallen, wie anschaulich du am Beispiel deiner WG gezeigt hast', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['einen gemeinsamen Tauschtag für alte Kleidung oder Bücher organisiert?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid vague praise like "Es war interessant". Name ONE exact detail from your partner’s talk ("am Beispiel deiner WG") and follow up with an open question tied directly to their topic.',
          ne: '"राम्रो थियो" मात्र भनेर नटार्नुहोस् — साथीले भनेको एउटा ठोस उदाहरण ("am Beispiel deiner WG") उल्लेख गरेर प्रशंसा गर्नुहोस् र विषयसँगै जोडिएको खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_04
