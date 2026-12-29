// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 15)
// Theme: Kleidung & Mode (Tailor alteration, dry cleaner hours, winter sale department store, shoe exchange, second-hand swap ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_15 = {
  id: 'a2-15',
  level: 'a2',
  title: 'Übungssatz 15 · Kleidung & Mode',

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
          prompt: 'An welchem Tag beginnt der Winterschlussverkauf im Modehaus „Nordstern“?',
          options: [
            { key: 'a', label: 'a', text: 'Am Montag.' },
            { key: 'b', label: 'b', text: 'Am Mittwoch.' },
            { key: 'c', label: 'c', text: 'Am Freitag.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Özdemir (Änderungsschneiderei)',
                gender: 'female',
                de: 'Guten Tag, Herr Bauer, hier spricht Frau Özdemir von der Änderungsschneiderei „Nadel und Faden“. Ich rufe wegen Ihres blauen Wintermantels und Ihrer grauen Hose an.',
                marks: [
                  ['Änderungsschneiderei „Nadel und Faden“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Özdemir (Änderungsschneiderei)',
                gender: 'female',
                de: 'Die Ärmel vom Mantel sind schon fertig gekürzt, aber für die Hose musste ich erst einen neuen Reißverschluss bestellen. Morgen am Donnerstag ist unser Geschäft wegen einer Fortbildung geschlossen. Sie können Mantel und Hose zusammen am Freitag ab 14 Uhr abholen – oder natürlich am Samstag bis 13 Uhr.',
                marks: [
                  ['am Donnerstag ist unser Geschäft wegen einer Fortbildung geschlossen', 'trap'],
                  ['Sie können Mantel und Hose zusammen am Freitag ab 14 Uhr abholen', 'answer'],
                  ['am Samstag bis 13 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Ab wann kann Herr Bauer seinen Mantel und seine Hose zusammen abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab Donnerstagmittag.' },
                  { key: 'b', label: 'b', text: 'Ab Freitagnachmittag.' },
                  { key: 'c', label: 'c', text: 'Erst am Samstagvormittag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schließtag- & Abholzeit-Falle',
                  en: 'Closed-day & earliest pickup trap',
                  ne: 'पसल बन्द हुने दिन र लिने समयको जाल',
                },
                evidence: 'Sie können Mantel und Hose zusammen am Freitag ab 14 Uhr abholen',
                explain: {
                  en: 'The tailor shop is closed on Thursday for training, and Saturday is only a later option. Both items are ready together starting Friday at 14:00 (Friday afternoon).',
                  ne: 'बिहीबार तालिमको कारण पसल बन्द छ र शनिबार त पछिको विकल्प मात्र हो। कोट र पाइन्ट दुवै सँगै शुक्रबार दिउँसो १४ बजेदेखि लिन मिल्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Anrufbeantworter (Textilreinigung)',
                gender: 'male',
                de: 'Willkommen bei der Textilreinigung „SauberFix“ in der Färbergasse. Sie rufen außerhalb unserer aktuellen Öffnungszeiten an.',
                marks: [
                  ['Textilreinigung „SauberFix“', 'clue'],
                ],
              },
              {
                speaker: 'Anrufbeantworter (Textilreinigung)',
                gender: 'male',
                de: 'Normalerweise haben wir von Montag bis Freitag bis 19 Uhr und am Samstag bis 14 Uhr geöffnet. Weil wir diese Woche eine neue Reinigungsmaschine einbauen, bleiben wir am Mittwoch ganz geschlossen und schließen am Donnerstag und Freitag schon um 17 Uhr 30. Ab Montag gelten wieder die normalen Zeiten.',
                marks: [
                  ['Normalerweise haben wir von Montag bis Freitag bis 19 Uhr', 'trap'],
                  ['am Samstag bis 14 Uhr', 'trap'],
                  ['schließen am Donnerstag und Freitag schon um 17 Uhr 30.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Bis wann ist die Reinigung diese Woche am Donnerstag und Freitag geöffnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Bis 17 Uhr 30.' },
                  { key: 'b', label: 'b', text: 'Bis 19 Uhr.' },
                  { key: 'c', label: 'c', text: 'Bis 14 Uhr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Normalzeit-vs.-Ausnahme-Falle',
                  en: 'Regular hours vs. this week’s exception trap',
                  ne: 'सधैँको समय र यो हप्ताको अपवादको जाल',
                },
                evidence: 'schließen am Donnerstag und Freitag schon um 17 Uhr 30.',
                explain: {
                  en: '19:00 is the usual weekday closing time and 14:00 is for Saturday. Because of the new machine this week, they close early at 17:30 on Thursday and Friday.',
                  ne: '१९ बजे सधैँ बन्द हुने समय हो र १४ बजे शनिबारको लागि हो। यो हप्ता नयाँ मेसिन जडान गर्ने भएकाले बिहीबार र शुक्रबार १७:३० मै बन्द हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Durchsage im Kaufhaus',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, herzlich willkommen beim großen Winterschlussverkauf im Kaufhaus „Kornmarkt“! Nur heute bis 18 Uhr haben wir besondere Angebote auf allen Etagen.',
                marks: [
                  ['Winterschlussverkauf im Kaufhaus „Kornmarkt“', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Kaufhaus',
                gender: 'female',
                de: 'Gleich hier im Erdgeschoss erhalten Sie 30 Prozent Rabatt auf warme Schals, Mützen und Handschuhe. Im ersten Stock sind alle Hemden und Blusen um 20 Prozent reduziert. Und unser Tages-Highlight finden Sie im zweiten Stock: Dort gibt es heute ganze 50 Prozent Rabatt auf alle Winterjacken und gefütterten Mäntel!',
                marks: [
                  ['im Erdgeschoss erhalten Sie 30 Prozent Rabatt', 'trap'],
                  ['Im ersten Stock sind alle Hemden und Blusen um 20 Prozent reduziert.', 'trap'],
                  ['im zweiten Stock: Dort gibt es heute ganze 50 Prozent Rabatt auf alle Winterjacken', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wo gibt es heute 50 Prozent Rabatt auf Winterjacken?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
                  { key: 'b', label: 'b', text: 'Im 1. Stock.' },
                  { key: 'c', label: 'c', text: 'Im 2. Stock.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Etagen- & Prozent-Zuordnungs-Falle',
                  en: 'Floor & discount-rate matching trap',
                  ne: 'तला र छुट प्रतिशत झुक्किने जाल',
                },
                evidence: 'Und unser Tages-Highlight finden Sie im zweiten Stock: Dort gibt es heute ganze 50 Prozent Rabatt auf alle Winterjacken und gefütterten Mäntel!',
                explain: {
                  en: 'The ground floor has 30% off scarves and hats, and the 1st floor has 20% off shirts and blouses. The 50% discount on winter jackets is on the 2nd floor.',
                  ne: 'भुइँतलामा स्कार्फ र टोपीमा ३०% छुट छ र पहिलो तलामा सर्ट र ब्लाउजमा २०% छुट छ। जाडोको ज्याकेटमा ५०% छुट दोस्रो तलामा पाइन्छ।',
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
                de: 'Und jetzt noch ein Tipp für alle Modefans in Augsburg: Diesen Sonntag findet wieder der beliebte Kleidertausch „Zweite Runde“ von 11 bis 16 Uhr statt.',
                marks: [
                  ['Kleidertausch „Zweite Runde“', 'clue'],
                ],
              },
              {
                speaker: 'Radiomoderator',
                gender: 'male',
                de: 'Achtung, diesmal an einem neuen Ort! Im Bürgerhaus West wird gerade die Heizung repariert, deshalb kann der Tausch dort nicht stattfinden. Gehen Sie bitte auch nicht zum Rathausplatz, dort ist nur der Antiquitätenmarkt. Der Kleidertausch findet am Sonntag in der großen Sporthalle an der Lindenallee statt – Eintritt ist wie immer frei!',
                marks: [
                  ['Im Bürgerhaus West wird gerade die Heizung repariert', 'trap'],
                  ['auch nicht zum Rathausplatz, dort ist nur der Antiquitätenmarkt.', 'trap'],
                  ['Der Kleidertausch findet am Sonntag in der großen Sporthalle an der Lindenallee statt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Wo findet der Kleidertausch am Sonntag statt?',
                options: [
                  { key: 'a', label: 'a', text: 'In der Sporthalle an der Lindenallee.' },
                  { key: 'b', label: 'b', text: 'Im Bürgerhaus West.' },
                  { key: 'c', label: 'c', text: 'Auf dem Rathausplatz.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ortswechsel-Falle (alter Ort vs. neuer Ort)',
                  en: 'Venue-change trap (usual hall vs. new location)',
                  ne: 'पुरानो ठाउँ बदलिएर नयाँ ठाउँ हुने जाल',
                },
                evidence: 'Der Kleidertausch findet am Sonntag in der großen Sporthalle an der Lindenallee statt',
                explain: {
                  en: 'Bürgerhaus West is under heating repair and Rathausplatz only has an antiques market. This Sunday the clothes swap moves to the sports hall on Lindenallee.',
                  ne: 'Bürgerhaus West मा हिटर मर्मत भइरहेको छ र Rathausplatz मा पुरानो सामानको बजार मात्र छ। आइतबार कपडा साटासाट Lindenallee को खेल हलमा हुन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Herr Seitz (Schuhhaus)',
                gender: 'male',
                de: 'Guten Tag, Frau Lange, hier spricht Herr Seitz vom Schuhhaus „Schrittwerk“ in der Weberstraße. Sie haben ja vorgestern Ihre zu engen schwarzen Lederstiefel in Größe 38 zurückgebracht.',
                marks: [
                  ['Schuhhaus „Schrittwerk“', 'clue'],
                  ['schwarzen Lederstiefel in Größe 38', 'trap'],
                ],
              },
              {
                speaker: 'Herr Seitz (Schuhhaus)',
                gender: 'male',
                de: 'Im Laden hatten wir vorgestern leider nur braune Stiefel in Größe 39 vorrätig. Gute Nachricht: Die bestellten schwarzen Stiefel in Größe 39 sind gerade heute Morgen angekommen! Sie liegen drei Tage lang an Kasse 2 für Sie bereit – bringen Sie bitte einfach Ihren Umtauschbeleg mit.',
                marks: [
                  ['nur braune Stiefel in Größe 39 vorrätig.', 'trap'],
                  ['Die bestellten schwarzen Stiefel in Größe 39 sind gerade heute Morgen angekommen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Welche Stiefel liegen jetzt für Frau Lange im Schuhhaus bereit?',
                options: [
                  { key: 'a', label: 'a', text: 'Braune Stiefel in Größe 39.' },
                  { key: 'b', label: 'b', text: 'Schwarze Stiefel in Größe 39.' },
                  { key: 'c', label: 'c', text: 'Schwarze Stiefel in Größe 38.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Farb- & Größen-Verwechslungs-Falle',
                  en: 'Color & size mix-up trap',
                  ne: 'रङ र साइज झुक्किने जाल',
                },
                evidence: 'Die bestellten schwarzen Stiefel in Größe 39 sind gerade heute Morgen angekommen!',
                explain: {
                  en: 'Black size 38 was the tight pair she returned, and brown size 39 was the other color in stock earlier. Her ordered black boots in size 39 just arrived today.',
                  ne: 'कालो ३८ नम्बर त उनले कसिलो भएर फिर्ता गरेको जुत्ता हो र खैरो ३९ पहिले पसलमा भएको रङ हो। उनले अर्डर गरेको कालो ३९ नम्बरको बुट आज आइपुगेको छ।',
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
          'Sie hören ein Gespräch zwischen Lakshmi und ihrer Freundin Maren über Kleidung und Besorgungen in dieser Woche. Sie hören den Text einmal. Was macht jede Person diese Woche? Wählen Sie für die Aufgaben 6 bis 10 die passende Lösung a bis g. Eine Lösung bleibt übrig. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Lakshmi',
          options: [
            { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
            { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
            { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
            { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
            { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
            { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
            { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Hi Lakshmi! Du hast ja eine große Tasche dabei – warst du schon im Winterschlussverkauf?',
                marks: [
                  ['Winterschlussverkauf', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Noch nicht! Ich komme gerade von der Änderungsschneiderei. Meine neue dunkelblaue Hose war mir viel zu lang, deshalb lasse ich sie dort kürzen. Und was planst du diese Woche, Maren? Wolltest du nicht deine neuen Winterschuhe umtauschen?',
                marks: [
                  ['Meine neue dunkelblaue Hose war mir viel zu lang, deshalb lasse ich sie dort kürzen.', 'clue'],
                  ['deine neuen Winterschuhe umtauschen?', 'trap'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Ach, meine Schuhe passen mit dünneren Einlagen jetzt doch prima! Nein, ich gehe morgen in den Winterschlussverkauf und suche einen guten Regenmantel mit Kapuze, weil mein alter kaputt ist.',
                marks: [
                  ['meine Schuhe passen mit dünneren Einlagen jetzt doch prima!', 'trap'],
                  ['ich gehe morgen in den Winterschlussverkauf und suche einen guten Regenmantel mit Kapuze', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Oh, das ist schlau! Kommt dein Bruder Tobias eigentlich mit? Er wollte doch eine warme Wollmütze kaufen.',
                marks: [
                  ['dein Bruder Tobias', 'clue'],
                  ['eine warme Wollmütze kaufen.', 'trap'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Eine Mütze braucht er nicht mehr, die hat ihm unsere Oma schon gestrickt! Tobias hat diese Woche wenig Zeit, er muss am Donnerstag seinen grauen Anzug für ein Bewerbungsgespräch aus der Reinigung abholen.',
                marks: [
                  ['Eine Mütze braucht er nicht mehr', 'trap'],
                  ['er muss am Donnerstag seinen grauen Anzug für ein Bewerbungsgespräch aus der Reinigung abholen.', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Verstehe! Übrigens habe ich heute im Treppenhaus meine nette Nachbarin Frau Albers getroffen. Sie räumt gerade ihren ganzen Kleiderschrank auf.',
                marks: [
                  ['meine nette Nachbarin Frau Albers', 'clue'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Wirft sie die alten Sachen weg oder verkauft sie alles im Internet?',
                marks: [
                  ['verkauft sie alles im Internet?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Weder noch! Frau Albers hat drei warme Pullover, die ihr nicht mehr passen, und sie will sie am Sonntag beim Kleidertausch im Viertel abgeben. Ach, und Kenji aus meinem Deutschkurs hat auch ein kleines Mode-Problem diese Woche.',
                marks: [
                  ['Frau Albers hat drei warme Pullover, die ihr nicht mehr passen, und sie will sie am Sonntag beim Kleidertausch im Viertel abgeben.', 'answer'],
                  ['Kenji aus meinem Deutschkurs', 'clue'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Was ist denn bei Kenji passiert? Muss er auch zum Schneider?',
                marks: [
                  ['Muss er auch zum Schneider?', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, er hat sich gestern Winterschuhe gekauft, aber zu Hause waren sie vorne zu eng. Deshalb geht Kenji morgen ins Schuhgeschäft und tauscht die neuen Winterschuhe gegen eine größere Nummer um. Und was macht deine Mitbewohnerin Sofia am Wochenende?',
                marks: [
                  ['geht Kenji morgen ins Schuhgeschäft und tauscht die neuen Winterschuhe gegen eine größere Nummer um.', 'answer'],
                  ['deine Mitbewohnerin Sofia', 'clue'],
                ],
              },
              {
                speaker: 'Maren',
                gender: 'female',
                de: 'Sofia ist am Samstag auf der Hochzeit ihrer Cousine eingeladen. Ihr grünes Seidenkleid ist total zerknittert, deshalb bringt sie das Kleid heute Nachmittag weg und lässt es professionell für die Feier bügeln.',
                marks: [
                  ['bringt sie das Kleid heute Nachmittag weg und lässt es professionell für die Feier bügeln.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Maren',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
                  { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
                  { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
                  { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
                  { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
                  { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
                  { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Erledigtes Problem (Schuhe passen doch)',
                  en: 'Resolved-problem trap (shoes fit after all)',
                  ne: 'समस्या आफैँ मिलिसकेको जाल',
                },
                evidence: 'Nein, ich gehe morgen in den Winterschlussverkauf und suche einen guten Regenmantel mit Kapuze, weil mein alter kaputt ist.',
                explain: {
                  en: 'Lakshmi asks about exchanging winter shoes (c), but Maren says they fit fine now with thinner insoles. Instead, she is looking for a raincoat at the winter sale (g).',
                  ne: 'लक्ष्मीले जुत्ता साट्ने (c) बारे सोध्छिन्, तर मारेनले अब जुत्ता ठीक भयो भन्छिन्। बरु उनी विन्टर सेलमा रेनकोट खोज्न जान्छिन् (g)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Tobias (Marens Bruder)',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
                  { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
                  { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
                  { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
                  { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
                  { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
                  { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Geschenk-Falle (Mütze schon bekommen)',
                  en: 'Already-gifted trap (wool hat no longer needed)',
                  ne: 'टोपी पहिले नै पाइसकेको जाल',
                },
                evidence: 'er muss am Donnerstag seinen grauen Anzug für ein Bewerbungsgespräch aus der Reinigung abholen.',
                explain: {
                  en: 'Tobias no longer needs to buy a wool hat (d) because his grandmother knitted him one. This week he has to pick up his grey suit from the dry cleaner (a).',
                  ne: 'टोबियासलाई ऊनी टोपी (d) किन्नु पर्दैन किनकि हजुरआमाले बुनिदिनुभयो। यो हप्ता उनले ड्राइक्लिनरबाट आफ्नो सुट लिनुपर्छ (a)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Frau Albers (Lakshmis Nachbarin)',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
                  { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
                  { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
                  { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
                  { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
                  { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
                  { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
                ],
                answer: 'e',
                trapTag: {
                  de: '„Weder noch“-Korrektur',
                  en: '"Neither one" correction clue',
                  ne: '"दुवै होइन" भन्दै सच्याइने जाल',
                },
                evidence: 'Frau Albers hat drei warme Pullover, die ihr nicht mehr passen, und sie will sie am Sonntag beim Kleidertausch im Viertel abgeben.',
                explain: {
                  en: 'Frau Albers neither throws her sweaters away nor sells them online — she plans to drop off three warm sweaters at the neighborhood clothing swap (e).',
                  ne: 'फ्राउ अल्बर्सले स्वेटर फाल्ने वा अनलाइन बेच्ने होइनन् — उनी तीनवटा न्यानो स्वेटर कपडा साटासाट कार्यक्रममा दिन जान्छिन् (e)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Kenji (aus dem Deutschkurs)',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
                  { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
                  { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
                  { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
                  { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
                  { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
                  { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Falsche Vermutung („auch zum Schneider?“)',
                  en: 'Wrong guess trap ("to the tailor too?")',
                  ne: 'गलत अनुमान ("सिलाइमा जाने?") को जाल',
                },
                evidence: 'Deshalb geht Kenji morgen ins Schuhgeschäft und tauscht die neuen Winterschuhe gegen eine größere Nummer um.',
                explain: {
                  en: 'Maren guesses Kenji is going to the tailor (b), but Lakshmi says no: his new winter shoes pinch at the front, so he is exchanging them for a bigger size (c).',
                  ne: 'मारेनले केन्जी सिलाइ पसल जान्छन् कि भनी अनुमान गर्छिन्, तर लक्ष्मीले होइन भन्छिन्: उनका नयाँ जाडोका जुत्ता कसिलो भएकाले ठूलो साइजमा साट्न जान्छन् (c)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Sofia (Marens Mitbewohnerin)',
                options: [
                  { key: 'a', label: 'a', text: 'Einen Anzug aus der Reinigung abholen' },
                  { key: 'b', label: 'b', text: 'Eine Hose beim Schneider kürzen lassen' },
                  { key: 'c', label: 'c', text: 'Neue Winterschuhe umtauschen' },
                  { key: 'd', label: 'd', text: 'Eine warme Wollmütze kaufen' },
                  { key: 'e', label: 'e', text: 'Alte Pullover beim Kleidertausch abgeben' },
                  { key: 'f', label: 'f', text: 'Ein Kleid für eine Feier bügeln lassen' },
                  { key: 'g', label: 'g', text: 'Einen Regenmantel im Winterschlussverkauf suchen' },
                ],
                answer: 'f',
                trapTag: {
                  de: 'Schluss-Info im letzten Redebeitrag',
                  en: 'Final-turn detail check',
                  ne: 'अन्तिम संवादको स्पष्ट जानकारी',
                },
                evidence: 'deshalb bringt sie das Kleid heute Nachmittag weg und lässt es professionell für die Feier bügeln.',
                explain: {
                  en: 'Sofia’s green silk dress for her cousin’s wedding is wrinkled, so she is having it professionally ironed for the celebration (f).',
                  ne: 'सोफियाको बिहेमा लगाउने हरियो लुगा खुम्चिएको छ, त्यसैले उनी पार्टीका लागि प्रोफेसनल आइरन गराउन लैजान्छिन् (f)।',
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
                speaker: 'Kunde',
                gender: 'male',
                de: 'Guten Tag! Bei meiner Winterjacke geht der Reißverschluss leider nicht mehr zu. Können Sie ihn reparieren?',
                marks: [
                  ['der Reißverschluss leider nicht mehr zu', 'clue'],
                ],
              },
              {
                speaker: 'Schneiderin',
                gender: 'female',
                de: 'Zeigen Sie mal her … Hm, hier fehlen schon mehrere Zähne. Eine einfache Reparatur für 12 Euro hält leider nicht mehr. Ich müsste einen komplett neuen Reißverschluss einnähen.',
                marks: [
                  ['einfache Reparatur für 12 Euro hält leider nicht mehr.', 'trap'],
                  ['komplett neuen Reißverschluss einnähen.', 'clue'],
                ],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Und was kostet ein neuer Reißverschluss? Letztes Mal habe ich fürs Ärmelkürzen 15 Euro bezahlt.',
                marks: [
                  ['fürs Ärmelkürzen 15 Euro bezahlt.', 'trap'],
                ],
              },
              {
                speaker: 'Schneiderin',
                gender: 'female',
                de: 'Bei einer dicken Winterjacke kostet ein neuer Reißverschluss inklusive Arbeit 22 Euro. Soll ich das für Sie machen?',
                marks: [
                  ['kostet ein neuer Reißverschluss inklusive Arbeit 22 Euro.', 'answer'],
                ],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Ja, gern! Die Jacke war teuer und hält super warm – 22 Euro sind total in Ordnung.',
                marks: [
                  ['22 Euro sind total in Ordnung.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie viel bezahlt der Kunde für den neuen Reißverschluss an seiner Jacke?',
                options: [
                  { key: 'a', label: 'a', text: '12 Euro.' },
                  { key: 'b', label: 'b', text: '15 Euro.' },
                  { key: 'c', label: 'c', text: '22 Euro.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Drei-Preise-Falle (12 € / 15 € / 22 €)',
                  en: 'Three-prices trap (12 € / 15 € / 22 €)',
                  ne: 'तीनवटा मूल्यको जाल (१२ / १५ / २२ युरो)',
                },
                evidence: 'Bei einer dicken Winterjacke kostet ein neuer Reißverschluss inklusive Arbeit 22 Euro.',
                explain: {
                  en: '12 euros would be a simple repair that will not hold, and 15 euros was what he paid earlier to shorten sleeves. Putting in a new zipper costs 22 euros (c).',
                  ne: '१२ युरोको सामान्य मर्मत टिक्दैन र १५ युरो त अघिल्लो पटक बाहुला छोट्याउँदा तिरेको हो। नयाँ जिपर हाल्दा २२ युरो लाग्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Entschuldigung, ich habe gestern diese Sportschuhe im Sonderangebot gekauft, aber sie drücken vorne. Kann ich mein Geld bar zurückbekommen?',
                marks: [
                  ['mein Geld bar zurückbekommen?', 'trap'],
                ],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Bei reduzierten Schuhen dürfen wir leider kein Bargeld auszahlen. Sie können aber gern einen Gutschein bekommen – oder wir schauen einfach, ob wir das Modell noch eine Nummer größer in 41 da haben.',
                marks: [
                  ['leider kein Bargeld auszahlen.', 'clue'],
                  ['gern einen Gutschein bekommen', 'trap'],
                  ['eine Nummer größer in 41 da haben.', 'clue'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Oh, die Schuhe gefallen mir eigentlich richtig gut! Könnte ich Größe 41 mal kurz anprobieren?',
                marks: [
                  ['Größe 41 mal kurz anprobieren?', 'clue'],
                ],
              },
              {
                speaker: 'Verkäufer',
                gender: 'male',
                de: 'Klar, hier ist das letzte Paar in 41. Wie fühlen sie sich an?',
                marks: [
                  ['das letzte Paar in 41.', 'clue'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Super bequem, gar nichts drückt mehr! Dann brauche ich keinen Gutschein, ich nehme direkt dieses Paar in 41 mit.',
                marks: [
                  ['brauche ich keinen Gutschein', 'trap'],
                  ['ich nehme direkt dieses Paar in 41 mit.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wofür entscheidet sich die Kundin beim Schuh-Umtausch?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie nimmt die Schuhe eine Nummer größer.' },
                  { key: 'b', label: 'b', text: 'Sie bekommt ihr Geld bar zurück.' },
                  { key: 'c', label: 'c', text: 'Sie nimmt einen Gutschein für das Geschäft.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ablehnungs- & Endentscheidungs-Falle',
                  en: 'Policy refusal & final choice trap',
                  ne: 'नियम अस्वीकार र अन्तिम निर्णयको जाल',
                },
                evidence: 'Dann brauche ich keinen Gutschein, ich nehme direkt dieses Paar in 41 mit.',
                explain: {
                  en: 'Cash refunds are not allowed for sale shoes, and she turns down the voucher once size 41 fits comfortably. She takes the bigger size (a).',
                  ne: 'छुटका जुत्तामा नगद फिर्ता मिल्दैन र ४१ साइज आरामले मिलेपछि उनले भाउचर पनि चाहिँदैन भन्छिन्। उनले एक नम्बर ठूलो जुत्ता लिइन् (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'David, schau mal hier auf dem Tisch beim Winterschlussverkauf! Der rote Wollpullover sieht richtig schick aus. Probier ihn doch an!',
                marks: [
                  ['Der rote Wollpullover', 'trap'],
                ],
              },
              {
                speaker: 'David',
                gender: 'male',
                de: 'Hm, die Farbe ist toll, aber fass mal an – die Wolle kratzt total am Hals. Was meinst du zu dem grauen Kapuzenpullover dort hinten?',
                marks: [
                  ['die Wolle kratzt total am Hals.', 'clue'],
                  ['grauen Kapuzenpullover', 'trap'],
                ],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Ich schaue mal aufs Etikett … Schade, den grauen gibt es nur noch in XXL, der ist dir viel zu weit. Aber direkt daneben hängt ein dunkelblauer Strickpullover in Größe M!',
                marks: [
                  ['den grauen gibt es nur noch in XXL, der ist dir viel zu weit.', 'clue'],
                  ['dunkelblauer Strickpullover in Größe M!', 'answer'],
                ],
              },
              {
                speaker: 'David',
                gender: 'male',
                de: 'Zeig mal! Der Stoff ist super weich aus Baumwolle und er ist 30 Prozent billiger. Perfekt, ich nehme den dunkelblauen Pullover gleich mit zur Kasse!',
                marks: [
                  ['ich nehme den dunkelblauen Pullover gleich mit zur Kasse!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welchen Pullover kauft David im Winterschlussverkauf?',
                options: [
                  { key: 'a', label: 'a', text: 'Den roten Wollpullover.' },
                  { key: 'b', label: 'b', text: 'Den dunkelblauen Pullover.' },
                  { key: 'c', label: 'c', text: 'Den grauen Kapuzenpullover.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausschluss-Falle (Alle 3 Pullover genannt)',
                  en: 'Three-items elimination trap',
                  ne: 'तीनवटै स्वेटर नाम आउने छनोट जाल',
                },
                evidence: 'Perfekt, ich nehme den dunkelblauen Pullover gleich mit zur Kasse!',
                explain: {
                  en: 'The red wool sweater is itchy ("kratzt") and the grey hoodie is only left in XXL. David buys the soft dark-blue sweater in size M (b).',
                  ne: 'रातो ऊनी स्वेटरले घाँटी चिलाउँछ ("kratzt") र खैरो हुडी XXL मा मात्र बाँकी छ। डेभिडले गाढा नीलो स्वेटर किन्छन् (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Guten Morgen! Ich habe leider Kaffee auf meine weiße Seidenbluse geschüttet. Schaffen Sie die Reinigung vielleicht per Express bis heute Abend?',
                marks: [
                  ['per Express bis heute Abend?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Bei normaler Baumwolle klappt Express bis abends, aber feine Seide braucht ein spezielles, schonendes Programm. Heute Abend ist leider unmöglich.',
                marks: [
                  ['Heute Abend ist leider unmöglich.', 'clue'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Ach, schade! Wie sieht es dann morgen am Mittwochnachmittag aus? Ich wollte die Bluse zu einem Treffen anziehen.',
                marks: [
                  ['am Mittwochnachmittag aus?', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Am Mittwochnachmittag trocknet sie noch und wird danach vorsichtig von Hand gebügelt. Am Donnerstag ab 10 Uhr vormittags können Sie die Bluse sicher abholen.',
                marks: [
                  ['Am Mittwochnachmittag trocknet sie noch', 'clue'],
                  ['Am Donnerstag ab 10 Uhr vormittags können Sie die Bluse sicher abholen.', 'answer'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Gut, dann hole ich sie am Donnerstagvormittag ab. Hauptsache, der Fleck geht ganz raus!',
                marks: [
                  ['hole ich sie am Donnerstagvormittag ab.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wann kann die Kundin ihre weiße Bluse wieder abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Heute Abend.' },
                  { key: 'b', label: 'b', text: 'Am Mittwochnachmittag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstagvormittag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zeitstufen-Falle (heute → Mittwoch → Donnerstag)',
                  en: 'Three-timeslot step-down trap',
                  ne: 'समय सर्दै जाने जाल (आज → बुधबार → बिहीबार)',
                },
                evidence: 'Am Donnerstag ab 10 Uhr vormittags können Sie die Bluse sicher abholen.',
                explain: {
                  en: 'Same-day express does not work for silk, and on Wednesday afternoon it is still drying and being ironed. It will be ready Thursday morning from 10:00 (c).',
                  ne: 'सिल्क लुगा आज बेलुकासम्म हुँदैन र बुधबार दिउँसो सुकाएर आइरन गरिन्छ। बिहीबार बिहान १० बजेपछि लिन मिल्छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Hallo! Ich habe zu Hause zwei gut erhaltene Wintermäntel, die ich nicht mehr trage. Kann ich sie einfach am Montagvormittag vorbeibringen?',
                marks: [
                  ['am Montagvormittag vorbeibringen?', 'trap'],
                ],
              },
              {
                speaker: 'Ladenbesitzerin',
                gender: 'female',
                de: 'Schön, dass Sie fragen! Am Montag haben wir leider gar keine Kleiderannahme, da sortieren wir nur unser Lager. Und am Samstag ist der Laden für die Annahme zu voll, da verkaufen wir nur.',
                marks: [
                  ['Am Montag haben wir leider gar keine Kleiderannahme', 'trap'],
                  ['am Samstag ist der Laden für die Annahme zu voll', 'trap'],
                ],
              },
              {
                speaker: 'Kundin',
                gender: 'female',
                de: 'Aha, gut zu wissen! An welchen Tagen kann ich die Mäntel denn abgeben?',
                marks: [
                  ['An welchen Tagen', 'clue'],
                ],
              },
              {
                speaker: 'Ladenbesitzerin',
                gender: 'female',
                de: 'Saubere Winterkleidung nehmen wir immer mittwochs und freitags zwischen 10 und 17 Uhr an – ganz ohne Termin!',
                marks: [
                  ['nehmen wir immer mittwochs und freitags zwischen 10 und 17 Uhr an', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wann kann die Kundin ihre Wintermäntel im Secondhand-Laden abgeben?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Mittwoch und am Freitag.' },
                  { key: 'b', label: 'b', text: 'Am Montagvormittag.' },
                  { key: 'c', label: 'c', text: 'Am Samstagnachmittag.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Ausschluss-Falle',
                  en: 'Day-exclusion trap',
                  ne: 'बार अस्वीकार र सही बार चिन्ने जाल',
                },
                evidence: 'Saubere Winterkleidung nehmen wir immer mittwochs und freitags zwischen 10 und 17 Uhr an – ganz ohne Termin!',
                explain: {
                  en: 'Monday has no drop-off (stock sorting) and Saturday is sales-only because it is too busy. Clean winter clothes are accepted on Wednesdays and Fridays (a).',
                  ne: 'सोमबार सामान मिलाउने दिन हो र शनिबार भीड हुने भएकाले बिक्री मात्र हुन्छ। सफा जाडोका लुगा बुधबार र शुक्रबार मात्र लिइन्छ (a)।',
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
          'Sie hören ein Radiointerview mit Katja Brenner über ihren monatlichen Kleidertausch-Treff „Zweite Runde“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Katja Brenner organisiert den Kleidertausch-Treff seit vier Jahren.',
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
                de: 'Herzlich willkommen bei Radio Augsburg Lokal! Heute spreche ich mit Katja Brenner, die bei uns seit vier Jahren jeden Monat den Kleidertausch „Zweite Runde“ organisiert. Frau Brenner, viele denken, man muss wie auf einem Flohmarkt zehn Euro Eintritt oder Standgebühr zahlen. Stimmt das?',
                marks: [
                  ['seit vier Jahren jeden Monat den Kleidertausch', 'clue'],
                  ['zehn Euro Eintritt oder Standgebühr zahlen.', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brenner',
                gender: 'female',
                de: 'Hallo zusammen! Nein, überhaupt nicht. Bei uns geht es gar nicht ums Geldverdienen, deshalb ist der Eintritt für alle Besucherinnen und Besucher komplett kostenlos. Nur wer an der Theke Kaffee und Kuchen möchte, wirft einfach eine kleine freiwillige Spende in unsere Kasse.',
                marks: [
                  ['überhaupt nicht.', 'clue'],
                  ['der Eintritt für alle Besucherinnen und Besucher komplett kostenlos.', 'answer'],
                  ['kleine freiwillige Spende', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Das klingt toll! Wie viele Kleidungsstücke darf man denn eigentlich mitbringen – gleich einen ganzen Koffer voll?',
                marks: [
                  ['einen ganzen Koffer voll?', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brenner',
                gender: 'female',
                de: 'Lieber nicht, sonst brechen unsere Tische zusammen! Wir haben eine klare Regel: Jede Person darf höchstens fünf saubere Kleidungsstücke mitbringen – und im Gegenzug natürlich auch bis zu fünf schöne neue Teile mit nach Hause nehmen.',
                marks: [
                  ['Jede Person darf höchstens fünf saubere Kleidungsstücke mitbringen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Und welche Sachen passen gut auf eure Tische? Kann ich auch meine alten Winterschuhe oder Socken mitbringen?',
                marks: [
                  ['alten Winterschuhe oder Socken', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brenner',
                gender: 'female',
                de: 'Mäntel, Pullover, Hosen, Kleider, Blusen und Schals sind immer sehr beliebt. Aber Schuhe, Socken und Unterwäsche nehmen wir aus hygienischen Gründen leider nicht an – die sortieren wir am Eingang freundlich wieder aus.',
                marks: [
                  ['Aber Schuhe, Socken und Unterwäsche nehmen wir aus hygienischen Gründen leider nicht an', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Ich habe gehört, ihr habt seit diesem Winter auch zwei Nähmaschinen im Raum stehen. Wofür braucht man die beim Kleidertausch?',
                marks: [
                  ['zwei Nähmaschinen im Raum', 'clue'],
                ],
              },
              {
                speaker: 'Katja Brenner',
                gender: 'female',
                de: 'Manchmal findet jemand eine tolle Hose oder Jacke, bei der bloß ein Knopf locker ist oder ein kleines Loch in der Tasche steckt. In unserer kleinen Näh-Ecke helfen drei Freiwillige kostenlos dabei, lose Knöpfe anzunähen oder kleine Löcher sofort zu flicken.',
                marks: [
                  ['helfen drei Freiwillige kostenlos dabei, lose Knöpfe anzunähen oder kleine Löcher sofort zu flicken.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Eine letzte Frage noch: Was passiert am Abend um 16 Uhr mit den Pullovern und Jacken, die niemand mitgenommen hat? Landen die am Ende im Müll?',
                marks: [
                  ['Landen die am Ende im Müll?', 'trap'],
                ],
              },
              {
                speaker: 'Katja Brenner',
                gender: 'female',
                de: 'Auf keinen Fall! Bei uns wird kein einziges tragbares Teil weggeworfen. Alles, was am Ende auf den Tischen übrig bleibt, packen wir ordentlich in Kisten und bringen es direkt am Montag zur sozialen Kleiderkammer in der Innenstadt.',
                marks: [
                  ['Bei uns wird kein einziges tragbares Teil weggeworfen.', 'answer'],
                  ['zur sozialen Kleiderkammer in der Innenstadt.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Für den Eintritt beim Kleidertausch muss man zehn Euro bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderator-Frage-Falle (10 € wird verneint)',
                  en: 'Host-guess negation trap (10 € denied)',
                  ne: 'प्रस्तोताको अनुमान अस्वीकार हुने जाल',
                },
                evidence: 'deshalb ist der Eintritt für alle Besucherinnen und Besucher komplett kostenlos.',
                explain: {
                  en: 'Only the host mentions 10 euros as a common myth. Katja firmly says "Nein, überhaupt nicht" and confirms entry is completely free.',
                  ne: '१० युरोको कुरा त प्रस्तोताले अनुमान मात्र गरेका हुन्। कात्याले सिधै "होइन" भन्छिन् र प्रवेश पूरै निःशुल्क रहेको स्पष्ट पार्छिन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Jede Person darf maximal fünf Kleidungsstücke zum Tauschen mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Paar („höchstens“ = „maximal“)',
                  en: 'Limit synonym ("höchstens" = "maximal")',
                  ne: 'समानार्थी सीमा ("höchstens" = "maximal")',
                },
                evidence: 'Jede Person darf höchstens fünf saubere Kleidungsstücke mitbringen',
                explain: {
                  en: '"Höchstens fünf" means the exact same as "maximal fünf" — each visitor may bring at most five clean clothing items.',
                  ne: '"höchstens fünf" र "maximal fünf" एउटै हो — हरेक व्यक्तिले बढीमा पाँचवटा सफा लुगा मात्र ल्याउन पाउँछन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Beim Kleidertausch kann man auch Schuhe und Unterwäsche abgeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausschluss-Falle („nehmen wir … leider nicht an“)',
                  en: 'Excluded-items negation trap',
                  ne: 'अस्वीकार गरिने सामानको जाल',
                },
                evidence: 'Aber Schuhe, Socken und Unterwäsche nehmen wir aus hygienischen Gründen leider nicht an',
                explain: {
                  en: 'Shoes, socks, and underwear are explicitly NOT accepted for hygiene reasons ("nehmen wir ... leider nicht an").',
                  ne: 'जुत्ता, मोजा र भित्री लुगा सरसफाइको कारणले लिइँदैन ("leider nicht an")। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Freiwillige helfen vor Ort dabei, kleine Löcher oder lose Knöpfe zu nähen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase („flicken“ / „annähen“ = „nähen“)',
                  en: 'Sewing-help paraphrase match',
                  ne: 'सिलाइ सहयोगको समानार्थी मिलान',
                },
                evidence: 'In unserer kleinen Näh-Ecke helfen drei Freiwillige kostenlos dabei, lose Knöpfe anzunähen oder kleine Löcher sofort zu flicken.',
                explain: {
                  en: 'Three volunteers in the sewing corner help sew on loose buttons and patch small holes for free right on site.',
                  ne: 'सिलाइ कुनामा तीन जना स्वयंसेवकले खुकुलो टाँक सिलाइदिन्छन् र सानो प्वाल तुरुन्तै टालिदिन्छन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Kleidung, die am Ende übrig bleibt, wird weggeworfen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Klare Verneinung („Auf keinen Fall!“)',
                  en: 'Strong denial ("Auf keinen Fall!") trap',
                  ne: 'कडा अस्वीकार ("Auf keinen Fall!") को जाल',
                },
                evidence: 'Bei uns wird kein einziges tragbares Teil weggeworfen.',
                explain: {
                  en: 'Katja immediately rejects throwing clothes away ("Auf keinen Fall! ... kein einziges tragbares Teil weggeworfen") — leftovers go to a local charity clothing bank.',
                  ne: 'कात्याले लुगा फाल्ने कुरा तुरुन्तै अस्वीकार गर्छिन् — बाँकी रहेका सबै लुगा सामाजिक कपडा बैंकमा पुर्‍याइन्छ। त्यसैले Falsch हुन्छ।',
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
          prompt: 'Woher kommt Lakshmi ursprünglich?',
          options: [
            { key: 'a', label: 'a', text: 'Aus München.' },
            { key: 'b', label: 'b', text: 'Aus Kathmandu.' },
            { key: 'c', label: 'c', text: 'Aus Augsburg.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein erster deutscher Winter – warm anziehen ohne viel Geld',
            subhead: 'Alltagsblog „Gut angezogen“ · von Lakshmi Shrestha · 18. November',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit September für meinen Deutschkurs in Augsburg. Am Anfang dachte ich, meine dünne Jacke aus Nepal reicht für den Herbst. Aber schon Mitte Oktober hatten wir morgens nur vier Grad und kalten Regen! Statt im Internet einen neuen Mantel für 180 Euro zu bestellen, bin ich mit einer Freundin aus dem Kurs in einen Secondhand-Laden in der Altstadt gegangen. Dort habe ich einen warmen dunkelgrünen Wollmantel für nur 32 Euro gefunden!',
                marks: [
                  ['komme aus Kathmandu', 'clue'],
                  ['im Internet einen neuen Mantel für 180 Euro zu bestellen', 'trap'],
                  ['in einen Secondhand-Laden in der Altstadt gegangen. Dort habe ich einen warmen dunkelgrünen Wollmantel für nur 32 Euro gefunden!', 'answer'],
                ],
              },
              {
                de: 'Der Mantel sah fast wie neu aus, aber die Ärmel waren für mich fünf Zentimeter zu lang und ein Knopf saß locker. Zuerst wollte ich den Mantel selbst zu Hause nähen, doch der dicke Wollstoff war für meine kleine Nähnadel viel zu fest. Deshalb habe ich ihn zur kleinen Änderungsschneiderei neben meiner Bushaltestelle gebracht. Nach zwei Tagen war alles perfekt gekürzt und festgenäht – für faire 14 Euro.',
                marks: [
                  ['wollte ich den Mantel selbst zu Hause nähen', 'trap'],
                  ['doch der dicke Wollstoff war für meine kleine Nähnadel viel zu fest.', 'answer'],
                  ['zur kleinen Änderungsschneiderei neben meiner Bushaltestelle gebracht.', 'clue'],
                ],
              },
              {
                de: 'Als Nächstes brauchte ich wasserdichte Winterstiefel. Im Schuhgeschäft im Zentrum habe ich schöne Stiefel in Größe 37 anprobiert – mit meinen dünnen Socken fühlten sie sich im Laden ganz bequem an. Zu Hause mit dicken Wollsocken drückten sie aber sofort an den Zehen! Zum Glück hatte ich den Kassenbon aufgehoben und die Stiefel draußen noch nicht getragen. Am nächsten Morgen konnte ich sie an der Kasse ohne Probleme gegen Größe 38 umtauschen.',
                marks: [
                  ['Größe 37 anprobiert', 'trap'],
                  ['Zum Glück hatte ich den Kassenbon aufgehoben und die Stiefel draußen noch nicht getragen.', 'answer'],
                  ['ohne Probleme gegen Größe 38 umtauschen.', 'clue'],
                ],
              },
              {
                de: 'Auch bei der Pflege von Winterkleidung habe ich hier eine wichtige Lektion gelernt. In der ersten kalten Woche habe ich meinen neuen Wollschal einfach bei 60 Grad in die Waschmaschine gesteckt – danach war er winzig klein wie ein Puppenschal! Seitdem schaue ich immer auf das kleine Waschetikett im Stoff. Wolle wasche ich nur noch kalt mit der Hand, und meinen dicken Mantel bringe ich am Ende des Winters einmal in die Reinigung.',
                marks: [
                  ['meinen neuen Wollschal einfach bei 60 Grad in die Waschmaschine gesteckt – danach war er winzig klein wie ein Puppenschal!', 'answer'],
                  ['einmal in die Reinigung.', 'trap'],
                ],
              },
              {
                de: 'Am letzten Sonntag war ich zum ersten Mal bei einem Kleidertausch im Kulturcafé. Ich habe zwei leichte Sommerblusen mitgebracht, die mir nicht mehr gefallen haben, und dafür völlig kostenlos eine gemütliche Strickjacke und eine warme Mütze mit nach Hause genommen. Im Frühling möchte ich unbedingt wieder mit meinen Mitbewohnerinnen dorthin gehen!',
                marks: [
                  ['zwei leichte Sommerblusen mitgebracht', 'trap'],
                  ['völlig kostenlos eine gemütliche Strickjacke und eine warme Mütze mit nach Hause genommen.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Wo hat Lakshmi ihren warmen Wintermantel gekauft?',
            options: [
              { key: 'a', label: 'a', text: 'In einem Secondhand-Laden in der Altstadt.' },
              { key: 'b', label: 'b', text: 'In einem Online-Shop für 180 Euro.' },
              { key: 'c', label: 'c', text: 'Auf dem Kleidertausch im Kulturcafé.' },
            ],
            answer: 'a',
            trapTag: {
              de: '„Statt“-Vergleichs-Falle (Internet vs. Secondhand)',
              en: '"Instead of" comparison trap',
              ne: '"को सट्टा" तुलनामा झुक्किने जाल',
            },
            evidence: 'bin ich mit einer Freundin aus dem Kurs in einen Secondhand-Laden in der Altstadt gegangen. Dort habe ich einen warmen dunkelgrünen Wollmantel für nur 32 Euro gefunden!',
            explain: {
              en: 'She did NOT order a 180-euro coat online ("Statt ... zu bestellen"). She found a warm wool coat for 32 euros at a second-hand shop in the old town (a).',
              ne: 'उनले अनलाइनमा १८० युरोको कोट किनिनन् ("Statt ... zu bestellen")। उनले पुरानो सहरको सेकेन्ड-ह्यान्ड पसलमा ३२ युरोमा न्यानो ऊनी कोट किनिन् (a)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Warum hat Lakshmi ihren Mantel zur Änderungsschneiderei gebracht?',
            options: [
              { key: 'a', label: 'a', text: 'Weil der Mantel insgesamt zu eng war.' },
              { key: 'b', label: 'b', text: 'Weil sie zu Hause gar keine Nähnadel hatte.' },
              { key: 'c', label: 'c', text: 'Weil der dicke Stoff zum Selbstnähen zu fest war.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ursachen-Prüfung („doch der dicke Wollstoff …“)',
              en: 'Exact reason check (thick fabric vs. no needle)',
              ne: 'ठ्याक्कै कारण पहिचान (बाक्लो कपडा)',
            },
            evidence: 'Zuerst wollte ich den Mantel selbst zu Hause nähen, doch der dicke Wollstoff war für meine kleine Nähnadel viel zu fest.',
            explain: {
              en: 'She did have a small needle at home, and the sleeves were too long (not tight). The wool fabric was simply too thick for her small needle to sew by hand (c).',
              ne: 'उनको घरमा सानो सियो त थियो र कोट कसिलो होइन, बाहुला लामो थियो। बाक्लो ऊनी कपडा सानो सियोले आफैँ सिलाउन धेरै कडा भएकाले सिलाइ पसलमा दिइन् (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Warum konnte Lakshmi ihre neuen Winterstiefel am nächsten Tag problemlos umtauschen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie die Stiefel im Internet bestellt hatte.' },
              { key: 'b', label: 'b', text: 'Weil sie den Kassenbon hatte und die Stiefel draußen nicht getragen hatte.' },
              { key: 'c', label: 'c', text: 'Weil sie im Laden gleich dicke Wollsocken anhatte.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Umtausch-Bedingung („Kassenbon“ + „draußen nicht getragen“)',
              en: 'Exchange-condition check (receipt + unworn outside)',
              ne: 'साट्ने सर्त जाँच (रसिद + बाहिर नलगाएको)',
            },
            evidence: 'Zum Glück hatte ich den Kassenbon aufgehoben und die Stiefel draußen noch nicht getragen.',
            explain: {
              en: 'In the shop she only wore thin socks (c is false), and she bought them at a shop in the city center (a is false). Keeping the receipt and not wearing them outside made the exchange easy (b).',
              ne: 'पसलमा पातलो मोजा लगाएकी थिइन् र जुत्ता सहरकै पसलमा किनेकी थिइन्। रसिद जोगाएको र बाहिर नलगाएको कारण सजिलै साट्न पाइन् (b)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Was ist mit Lakshmis neuem Wollschal passiert?',
            options: [
              { key: 'a', label: 'a', text: 'Er ist beim heißen Waschen viel zu klein geworden.' },
              { key: 'b', label: 'b', text: 'Er wurde in der Reinigung versehentlich verwechselt.' },
              { key: 'c', label: 'c', text: 'Sie hat ihn bei der Änderungsschneiderei vergessen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bildhafter Vergleich („winzig klein wie ein Puppenschal“)',
              en: 'Shrinkage description check',
              ne: 'तातो पानीमा खुम्चिएको वर्णन जाँच',
            },
            evidence: 'In der ersten kalten Woche habe ich meinen neuen Wollschal einfach bei 60 Grad in die Waschmaschine gesteckt – danach war er winzig klein wie ein Puppenschal!',
            explain: {
              en: 'She washed her wool scarf at 60 degrees in the washing machine, and it shrank to the tiny size of a doll’s scarf (a). Only her coat goes to the dry cleaner.',
              ne: 'उनले ऊनी स्कार्फ ६० डिग्रीमा वासिङ मेसिनमा धुँदा गुडियाको जत्रो एकदम सानो खुम्चियो (a)। ड्राइक्लिनरमा त कोट मात्र लैजान्छिन्।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was hat Lakshmi vom Kleidertausch mit nach Hause genommen?',
            options: [
              { key: 'a', label: 'a', text: 'Zwei leichte Sommerblusen.' },
              { key: 'b', label: 'b', text: 'Einen dunkelgrünen Wollmantel.' },
              { key: 'c', label: 'c', text: 'Eine Strickjacke und eine warme Mütze.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Mitgebracht-vs.-Mitgenommen-Falle',
              en: 'Brought vs. took-home swap trap',
              ne: 'ल्याएको र घर लगेको साटिने जाल',
            },
            evidence: 'und dafür völlig kostenlos eine gemütliche Strickjacke und eine warme Mütze mit nach Hause genommen.',
            explain: {
              en: 'Watch the direction! She BROUGHT two summer blouses to give away, and TOOK HOME a cozy cardigan ("Strickjacke") and a warm hat ("Mütze") (c).',
              ne: 'दिशा ध्यान दिनुहोस्! दुईवटा गर्मीका ब्लाउज त उनले दिन लगेकी थिइन्, अनि घर फर्किँदा न्यानो स्वेटर ("Strickjacke") र टोपी ("Mütze") लिएर आइन् (c)।',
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
          'Lesen Sie die Informationstafel im Modehaus „Nordstern“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten eine neue Damenbluse anprobieren. Wohin gehen Sie?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Erdgeschoss.' },
            { key: 'b', label: 'b', text: 'In den 1. Stock.' },
            { key: 'c', label: 'c', text: 'In den 2. Stock.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Modehaus „Nordstern“ am Kornmarkt · Etagenplan & Service',
            subhead: 'Öffnungszeiten: Mo–Fr 9:30–20:00 Uhr · Sa 9:30–19:00 Uhr · Großer Winterschlussverkauf vom 15. bis 31. Januar',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Große Schuhabteilung für Damen, Herren und Kinder, Regenschirme, Koffer und Taschen, Kunden-Schließfächer sowie unser Schuhreparatur-Service für Absätze und Sohlen (Mo–Fr 10:00–17:00 Uhr, samstags geschlossen!).',
                marks: [
                  ['Schuhreparatur-Service für Absätze und Sohlen (Mo–Fr 10:00–17:00 Uhr, samstags geschlossen!).', 'answer'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Hauptkasse und Kundeninformation, Geschenkgutscheine, Schals, Mützen und Handschuhe, Parfümerie sowie Umtausch-Schalter (Umtausch gegen Kassenbon innerhalb von 14 Tagen; für stark reduzierte Ware ab 50 % Rabatt erhalten Sie nur einen Gutschein, kein Bargeld).',
                marks: [
                  ['Umtausch-Schalter', 'clue'],
                  ['für stark reduzierte Ware ab 50 % Rabatt erhalten Sie nur einen Gutschein, kein Bargeld', 'answer'],
                ],
              },
              {
                de: '1. Stock: Damenmode (Mäntel, Kleider, Blusen, Hosen und Strickmode), große helle Umkleidekabinen, Still- und Wickelraum.',
                marks: [
                  ['Damenmode (Mäntel, Kleider, Blusen, Hosen und Strickmode)', 'clue'],
                ],
              },
              {
                de: '2. Stock: Herrenmode (Anzüge, Hemden, Jeans und Winterjacken) und Änderungsschneiderei „Exakt“ (Hosen kürzen ab 10 Euro; für bei uns gekaufte Anzüge ist das Kürzen kostenlos; Annahme von Kleidung bis 18:30 Uhr).',
                marks: [
                  ['Hosen kürzen ab 10 Euro', 'trap'],
                  ['für bei uns gekaufte Anzüge ist das Kürzen kostenlos', 'answer'],
                  ['Annahme von Kleidung bis 18:30 Uhr', 'trap'],
                ],
              },
              {
                de: '3. Stock: Kinder- und Babymode, Sport- und Outdoor-Abteilung (wasserdichte Skijacken, Funktionswäsche, Wanderschuhe und Rucksäcke) sowie Kundentoiletten.',
                marks: [
                  ['Sport- und Outdoor-Abteilung (wasserdichte Skijacken, Funktionswäsche, Wanderschuhe und Rucksäcke)', 'answer'],
                ],
              },
              {
                de: '4. Stock: Café „Stoffwechsel“ (Kaffee, Kuchen und warme Suppen, geöffnet bis 18:30 Uhr) und unsere Secondhand-Ecke „Noch gut!“ (immer freitags und samstags von 10:00 bis 18:00 Uhr: gut erhaltene Winterjacken abgeben und einen 10-Euro-Einkaufsgutschein erhalten).',
                marks: [
                  ['geöffnet bis 18:30 Uhr', 'trap'],
                  ['Secondhand-Ecke „Noch gut!“ (immer freitags und samstags von 10:00 bis 18:00 Uhr: gut erhaltene Winterjacken abgeben und einen 10-Euro-Einkaufsgutschein erhalten).', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Sie möchten am Samstag um 15 Uhr im Modehaus den Absatz Ihrer Stiefel reparieren lassen. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie gehen einfach ins Untergeschoss zur Schuhreparatur.' },
              { key: 'b', label: 'b', text: 'Das ganze Modehaus schließt samstags schon um 14 Uhr.' },
              { key: 'c', label: 'c', text: 'Der Schuhreparatur-Service ist am Samstag geschlossen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Sonderzeiten-Falle in Klammern („samstags geschlossen!“)',
              en: 'Special counter hours in brackets trap',
              ne: 'कोष्ठकभित्रको फरक समयको जाल',
            },
            evidence: 'Schuhreparatur-Service für Absätze und Sohlen (Mo–Fr 10:00–17:00 Uhr, samstags geschlossen!).',
            explain: {
              en: 'Although the department store is open on Saturdays until 19:00, the shoe repair desk in the basement operates Monday–Friday only and is closed on Saturdays (c).',
              ne: 'स्टोर शनिबार १९ बजेसम्म खुले पनि बेस्मेन्टको जुत्ता मर्मत काउन्टर सोमबारदेखि शुक्रबार मात्र खुल्छ र शनिबार बन्द रहन्छ (c)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie haben im Winterschlussverkauf eine Jacke mit 50 Prozent Rabatt gekauft und möchten sie nach drei Tagen zurückgeben. Was bekommen Sie am Umtausch-Schalter?',
            options: [
              { key: 'a', label: 'a', text: 'Den vollen Kaufpreis in bar zurück.' },
              { key: 'b', label: 'b', text: 'Einen Gutschein für das Modehaus.' },
              { key: 'c', label: 'c', text: 'Reduzierte Kleidung darf man überhaupt nicht zurückgeben.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Rabatt-Sonderregel („ab 50 % Rabatt … nur einen Gutschein“)',
              en: '50%-off exchange rule trap',
              ne: '५०% छुटको विशेष साटफेर नियमको जाल',
            },
            evidence: 'für stark reduzierte Ware ab 50 % Rabatt erhalten Sie nur einen Gutschein, kein Bargeld',
            explain: {
              en: 'You CAN return items within 14 days with a receipt, but for heavily discounted items at 50% off or more you only receive a store voucher ("Gutschein"), no cash (b).',
              ne: 'रसिदसहित १४ दिनभित्र फिर्ता गर्न मिल्छ, तर ५०% वा सोभन्दा धेरै छुट भएको सामानमा नगद होइन, स्टोरको भाउचर ("Gutschein") मात्र पाइन्छ (b)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie kaufen im Modehaus „Nordstern“ einen Herrenanzug, aber die Hose ist zu lang. Was gilt in der Änderungsschneiderei im 2. Stock?',
            options: [
              { key: 'a', label: 'a', text: 'Das Kürzen der Anzughose kostet für Sie nichts.' },
              { key: 'b', label: 'b', text: 'Sie müssen mindestens 10 Euro für das Kürzen bezahlen.' },
              { key: 'c', label: 'c', text: 'Sie können die Hose werktags bis 20:00 Uhr abgeben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Vorteil („ab 10 Euro“ vs. „bei uns gekaufte Anzüge kostenlos“)',
              en: 'Regular price vs. free in-house suit tailoring trap',
              ne: 'सामान्य शुल्क र यहीँ किनेको सुटमा निःशुल्क अपवादको जाल',
            },
            evidence: 'für bei uns gekaufte Anzüge ist das Kürzen kostenlos',
            explain: {
              en: 'Normally shortening trousers starts at 10 euros and drop-off ends at 18:30 (not 20:00), but shortening suits bought at Nordstern is free ("kostenlos") (a).',
              ne: 'सामान्यतया पाइन्ट छोट्याउन १० युरोदेखि लाग्छ र १८:३० सम्म मात्र लिइन्छ, तर यहीँ किनेको सुट छोट्याउन निःशुल्क ("kostenlos") छ (a)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie suchen eine wasserdichte Skijacke für den Winterurlaub. Auf welcher Etage finden Sie sie?',
            options: [
              { key: 'a', label: 'a', text: 'Im Erdgeschoss.' },
              { key: 'b', label: 'b', text: 'Im 2. Stock.' },
              { key: 'c', label: 'c', text: 'Im 3. Stock.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Winterjacken-vs.-Skijacken-Falle (2. Stock vs. 3. Stock)',
              en: 'Everyday jackets vs. ski jackets floor trap',
              ne: 'सामान्य ज्याकेट र स्की ज्याकेटको तला झुक्किने जाल',
            },
            evidence: '3. Stock: Kinder- und Babymode, Sport- und Outdoor-Abteilung (wasserdichte Skijacken, Funktionswäsche, Wanderschuhe und Rucksäcke)',
            explain: {
              en: 'Regular men’s winter jackets are on the 2nd floor, while waterproof ski jackets ("wasserdichte Skijacken") are in the Sports & Outdoor section on the 3rd floor (c).',
              ne: 'सामान्य जाडोका ज्याकेट दोस्रो तलामा छन्, तर वाटरप्रुफ स्की ज्याकेट ("wasserdichte Skijacken") तेस्रो तलाको खेलकुद र आउटडोर भागमा पाइन्छ (c)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Sie möchten eine gut erhaltene Winterjacke abgeben und dafür in der Ecke „Noch gut!“ einen 10-Euro-Gutschein bekommen. Wann können Sie das machen?',
            options: [
              { key: 'a', label: 'a', text: 'An jedem Tag von Montag bis Samstag.' },
              { key: 'b', label: 'b', text: 'Am Freitag und am Samstag im 4. Stock.' },
              { key: 'c', label: 'c', text: 'Immer am Abend nach 18:30 Uhr.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Öffnungstage- & Uhrzeit-Prüfung (Fr & Sa, 10–18 Uhr)',
              en: 'Specific days & closing-hour check',
              ne: 'निश्चित बार र समयको जाँच',
            },
            evidence: 'Secondhand-Ecke „Noch gut!“ (immer freitags und samstags von 10:00 bis 18:00 Uhr: gut erhaltene Winterjacken abgeben und einen 10-Euro-Einkaufsgutschein erhalten).',
            explain: {
              en: 'The second-hand corner "Noch gut!" on the 4th floor is only open Fridays and Saturdays from 10:00 to 18:00 — not every weekday and not after 18:30 (b).',
              ne: 'चौथो तलाको "Noch gut!" कुना शुक्रबार र शनिबार बिहान १० देखि १८ बजेसम्म मात्र खुल्छ — हरेक दिन वा १८:३० पछि होइन (b)।',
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
          prompt: 'Wer hat diese E-Mail geschrieben?',
          options: [
            { key: 'a', label: 'a', text: 'Ein Schuhgeschäft in der Altstadt.' },
            { key: 'b', label: 'b', text: 'Eine Textilreinigung.' },
            { key: 'c', label: 'c', text: 'Ein großes Kaufhaus.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Neue Öffnungszeiten, Wintermantel-Aktion & Lieferservice',
            subhead: 'Von: info@sauberfix-augsburg.de · An: Alle Kundinnen und Kunden der Textilreinigung SauberFix',
            paragraphs: [
              {
                de: 'Liebe Kundinnen und Kunden, ab dem 1. Februar ändern wir unsere Öffnungszeiten, damit auch Berufstätige ihre gereinigte Kleidung entspannt nach der Arbeit abholen können. Von Montag bis Freitag sind wir künftig von 8:00 bis 19:30 Uhr für Sie da (bisher bis 18:00 Uhr). Dafür bleibt unser Geschäft am Samstagnachmittag geschlossen – samstags öffnen wir nur noch von 9:00 bis 13:00 Uhr.',
                marks: [
                  ['Von Montag bis Freitag sind wir künftig von 8:00 bis 19:30 Uhr für Sie da', 'answer'],
                  ['bisher bis 18:00 Uhr', 'trap'],
                  ['samstags öffnen wir nur noch von 9:00 bis 13:00 Uhr.', 'answer'],
                ],
              },
              {
                de: 'Den ganzen Februar über (bis zum 28. Februar) bieten wir Ihnen unsere Winter-Pflegeaktion an: Die Reinigung eines Wintermantels oder einer Daunenjacke kostet statt 24 Euro nur 18 Euro. Wenn Sie gleichzeitig einen zweiten Mantel abgeben, reinigen wir zusätzlich einen Wollschal oder eine Mütze gratis mit. Für diesen Aktionspreis brauchen Sie keinen Gutschein – der Rabatt wird automatisch an der Kasse abgezogen.',
                marks: [
                  ['kostet statt 24 Euro nur 18 Euro.', 'clue'],
                  ['Für diesen Aktionspreis brauchen Sie keinen Gutschein – der Rabatt wird automatisch an der Kasse abgezogen.', 'answer'],
                ],
              },
              {
                de: 'Noch ein wichtiger Hinweis zur Abholung: Bitte bringen Sie immer Ihren Abholzettel aus Papier oder einfach ein Foto des Zettels auf Ihrem Handy mit. Ohne Auftragsnummer können wir Ihre Kleidung leider nicht herausgeben. Ab Februar bieten wir außerdem dienstags und donnerstags ab 17:00 Uhr einen Lieferservice im Stadtgebiet an. Die Lieferung kostet 4 Euro pro Bestellung – ab einem Auftragswert von 40 Euro liefern wir kostenlos direkt an Ihre Wohnungstür.',
                marks: [
                  ['immer Ihren Abholzettel aus Papier oder einfach ein Foto des Zettels auf Ihrem Handy mit.', 'answer'],
                  ['Die Lieferung kostet 4 Euro pro Bestellung', 'trap'],
                  ['ab einem Auftragswert von 40 Euro liefern wir kostenlos direkt an Ihre Wohnungstür.', 'answer'],
                ],
              },
              {
                de: 'Zum Schluss eine kurze Information zu unserer kleinen Näh-Ecke im Geschäft: Unsere Schneiderin Frau Kovács macht vom 11. bis 17. Februar Urlaub. In dieser Woche nehmen wir selbstverständlich weiterhin Kleidung zur Reinigung an und geben fertige Aufträge aus. Änderungen wie Hosen kürzen oder Reißverschlüsse wechseln sind aber erst wieder ab Montag, dem 18. Februar, möglich. Herzliche Grüße, Ihr Team von SauberFix!',
                marks: [
                  ['nehmen wir selbstverständlich weiterhin Kleidung zur Reinigung an', 'trap'],
                  ['Änderungen wie Hosen kürzen oder Reißverschlüsse wechseln sind aber erst wieder ab Montag, dem 18. Februar, möglich.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wie sind die neuen Öffnungszeiten von „SauberFix“ ab dem 1. Februar?',
            options: [
              { key: 'a', label: 'a', text: 'Montag bis Freitag bis 18:00 Uhr, Samstag bis 19:30 Uhr.' },
              { key: 'b', label: 'b', text: 'Montag bis Freitag bis 19:30 Uhr, Samstag bis 13:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Am Samstag bleibt das Geschäft den ganzen Tag geschlossen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Alt-vs.-Neu- & Halbtages-Falle („bisher“ / „Samstagnachmittag“)',
              en: 'Old vs. new hours & Saturday half-day trap',
              ne: 'पुरानो र नयाँ समय अनि शनिबार आधा दिनको जाल',
            },
            evidence: 'Von Montag bis Freitag sind wir künftig von 8:00 bis 19:30 Uhr für Sie da (bisher bis 18:00 Uhr). Dafür bleibt unser Geschäft am Samstagnachmittag geschlossen – samstags öffnen wir nur noch von 9:00 bis 13:00 Uhr.',
            explain: {
              en: '18:00 was the OLD closing time ("bisher"), and Saturday is only closed in the afternoon — it stays open 9:00–13:00. Weekdays extend to 19:30 (b).',
              ne: '१८ बजे त पुरानो समय ("bisher") हो र शनिबार दिउँसो मात्र बन्द हुन्छ, बिहान ९ देखि १३ बजेसम्म खुल्छ। सोमबार–शुक्रबार १९:३० सम्म खुल्छ (b)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was müssen Kunden tun, um den günstigeren Preis für die Mantelreinigung zu bekommen?',
            options: [
              { key: 'a', label: 'a', text: 'Nichts Besonderes – der Rabatt wird automatisch abgezogen.' },
              { key: 'b', label: 'b', text: 'Sie müssen zuerst einen Gutschein im Internet ausdrucken.' },
              { key: 'c', label: 'c', text: 'Sie müssen mindestens zwei Mäntel gleichzeitig abgeben.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Verwechslung (2. Mantel nur für Gratis-Schal)',
              en: 'Bonus-condition mix-up trap',
              ne: 'अर्को बोनस सर्तमा झुक्किने जाल',
            },
            evidence: 'Für diesen Aktionspreis brauchen Sie keinen Gutschein – der Rabatt wird automatisch an der Kasse abgezogen.',
            explain: {
              en: 'Bringing a second coat is only for getting a free scarf/hat cleaned, and no voucher is needed ("keinen Gutschein"). The lower price applies automatically at checkout (a).',
              ne: 'दोस्रो कोट त स्कार्फ वा टोपी निःशुल्क धुनका लागि मात्र हो, र कुनै भाउचर चाहिँदैन ("keinen Gutschein")। छुट काउन्टरमै आफैँ घट्छ (a)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was braucht man, wenn man seine gereinigte Kleidung abholen möchte?',
            options: [
              { key: 'a', label: 'a', text: 'Den Personalausweis und diese E-Mail.' },
              { key: 'b', label: 'b', text: 'Immer unbedingt den originalen Zettel aus Papier.' },
              { key: 'c', label: 'c', text: 'Den Abholzettel oder ein Foto davon auf dem Handy.' },
            ],
            answer: 'c',
            trapTag: {
              de: '„Oder“-Alternative-Falle (Papier ODER Handyfoto)',
              en: '"Or" alternative check (paper OR phone photo)',
              ne: '"वा" विकल्प जाँच (कागज वा मोबाइल फोटो)',
            },
            evidence: 'Bitte bringen Sie immer Ihren Abholzettel aus Papier oder einfach ein Foto des Zettels auf Ihrem Handy mit.',
            explain: {
              en: 'Option (b) is too strict ("immer unbedingt ... Papier"). The email explicitly allows either the paper pickup slip OR a photo of it on your phone (c).',
              ne: 'विकल्प (b) मा सधैँ कागज नै चाहिन्छ भनिएको छ जुन गलत हो। इमेलमा कागजको रसिद वा मोबाइलमा खिचेको फोटो दुवै चल्छ भनिएको छ (c)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Wann ist der neue Lieferservice von „SauberFix“ kostenlos?',
            options: [
              { key: 'a', label: 'a', text: 'Immer am Dienstag und am Donnerstag.' },
              { key: 'b', label: 'b', text: 'Wenn der Auftrag mindestens 40 Euro kostet.' },
              { key: 'c', label: 'c', text: 'Für alle Kunden, die im Stadtgebiet wohnen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Mindestbetrag-Falle (4 € vs. ab 40 € kostenlos)',
              en: 'Minimum-order threshold trap (4 € vs. free from 40 €)',
              ne: 'न्यूनतम रकम सर्तको जाल (४ युरो बनाम ४० युरोमाथि निःशुल्क)',
            },
            evidence: 'Die Lieferung kostet 4 Euro pro Bestellung – ab einem Auftragswert von 40 Euro liefern wir kostenlos direkt an Ihre Wohnungstür.',
            explain: {
              en: 'Delivery runs Tuesdays and Thursdays across the city for 4 euros, and becomes free only for orders of 40 euros or more (b).',
              ne: 'सहरभित्र मङ्गलबार र बिहीबार डेलिभरीको सामान्य शुल्क ४ युरो लाग्छ; ४० युरो वा सोभन्दा माथिको अर्डरमा मात्र निःशुल्क हुन्छ (b)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was ist zwischen dem 11. und 17. Februar bei „SauberFix“ NICHT möglich?',
            options: [
              { key: 'a', label: 'a', text: 'Hosen kürzen oder Reißverschlüsse wechseln lassen.' },
              { key: 'b', label: 'b', text: 'Einen Wintermantel zur Reinigung abgeben.' },
              { key: 'c', label: 'c', text: 'Fertige gereinigte Hemden abholen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'NICHT-Frage + Urlaubs-Einschränkung',
              en: 'NOT-question & partial-service vacation trap',
              ne: 'नकार प्रश्न र आंशिक सेवा बन्दको जाल',
            },
            evidence: 'Änderungen wie Hosen kürzen oder Reißverschlüsse wechseln sind aber erst wieder ab Montag, dem 18. Februar, möglich.',
            explain: {
              en: 'Dry-cleaning drop-off and pickup continue normally while Frau Kovács is on vacation. Only sewing alterations — shortening trousers or replacing zippers — pause until 18 February (a).',
              ne: 'सिलाइ गर्ने फ्राउ कोभाक्स बिदामा हुँदा लुगा धुने र फिर्ता लिने काम चलिरहन्छ। पाइन्ट छोट्याउने र जिपर फेर्ने सिलाइ काम मात्र १८ फेब्रुअरीसम्म बन्द हुन्छ (a)।',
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
          prompt: 'Marco braucht nächstes Wochenende für die Hochzeit seines Bruders einen eleganten Anzug, möchte aber keinen neuen kaufen.',
          options: [
            { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
            { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
            { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
            { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
            { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
            { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
            { key: '0', label: '0', text: 'Keine Anzeige passt' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Kleidertausch-Samstag „Zweite Runde“',
                de: 'Jeden ersten Samstag im Monat (11:00–16:00 Uhr) im Kulturcafé Nord: Bring bis zu 5 saubere Kleidungsstücke (Pullover, Hosen, Kleider, Jacken) und nimm kostenlos bis zu 5 „neue“ Lieblingsteile mit! Nur für Erwachsene (Größe XS bis XXL). Keine Kinderkleidung und keine Schuhe.',
                marks: [
                  ['Bring bis zu 5 saubere Kleidungsstücke (Pullover, Hosen, Kleider, Jacken) und nimm kostenlos bis zu 5 „neue“ Lieblingsteile mit!', 'answer'],
                  ['Keine Kinderkleidung und keine Schuhe.', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'Festmode-Verleih „Glanzpunkt“',
                de: 'Hochzeit, Abschlussball oder Bewerbungsgespräch? Mieten statt kaufen! Elegante Abendkleider und moderne Herrenanzüge für 3 Tage ab 39 Euro – inklusive Reinigung nach der Rückgabe. Anprobe nach kurzer Terminvereinbarung unter 0821-449012, auch abends bis 20:00 Uhr.',
                marks: [
                  ['Mieten statt kaufen! Elegante Abendkleider und moderne Herrenanzüge', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Kinder-Kleiderbasar in der Turnhalle Süd',
                de: 'Diesen Sonntag von 10:00 bis 14:00 Uhr: Gut erhaltene Kinderjacken, Gummistiefel, Babybodys und Schneeanzüge (Größe 62 bis 152) zu kleinen Preisen! Barzahlung vor Ort, Kaffee und Kuchen für Eltern. Eintritt frei.',
                marks: [
                  ['Diesen Sonntag von 10:00 bis 14:00 Uhr', 'answer'],
                  ['Gut erhaltene Kinderjacken, Gummistiefel, Babybodys und Schneeanzüge (Größe 62 bis 152) zu kleinen Preisen!', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Näh-Workshop für Anfänger: „Flick & Fit“',
                de: 'Knopf ab, Hose zu lang oder Loch in der Jeans? Lerne an einem Abend (immer mittwochs, 18:00–20:30 Uhr), wie du deine Kleidung selbst reparierst und kürzt! Nähmaschinen, Scheren und Garn sind da. Kursgebühr: 15 Euro, für Studierende 10 Euro.',
                marks: [
                  ['immer mittwochs, 18:00–20:30 Uhr', 'answer'],
                  ['wie du deine Kleidung selbst reparierst und kürzt!', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Secondhand-Boutique „Stilwechsel“',
                de: 'Du suchst schicke Marken-Kleidung und Lederstiefel für Damen und Herren? Bei uns findest du geprüfte Secondhand-Mode in Top-Zustand zum Kaufen. Geöffnet Di–Fr 10:00–18:00 Uhr, Sa 10:00–15:00 Uhr. Ankauf sauberer Saisonware nur mit Termin am Dienstagvormittag.',
                marks: [
                  ['Secondhand-Mode in Top-Zustand zum Kaufen.', 'trap'],
                  ['Ankauf sauberer Saisonware nur mit Termin am Dienstagvormittag.', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Schuh- und Taschenwerkstatt „Meister Brandt“',
                de: 'Wir retten deine Lieblingsschuhe! Neue Sohlen, Absätze, Reißverschlüsse für Stiefel und professionelle Lederpflege. Schnellservice in 24 Stunden gegen kleinen Aufpreis möglich. Geöffnet Mo–Fr 9:00–18:00 Uhr in der Weberstraße 7.',
                marks: [
                  ['Reißverschlüsse für Stiefel', 'answer'],
                  ['Schnellservice in 24 Stunden gegen kleinen Aufpreis möglich.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Familie Yilmaz sucht günstige Winterjacken und Gummistiefel für ihre vierjährige Tochter und hat am Sonntagvormittag Zeit.',
            options: [
              { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
              { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
              { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
              { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
              { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
              { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Tag- & Kindergrößen-Passung (Sonntag + Kinderjacken)',
              en: 'Sunday-morning & kids’-gear match',
              ne: 'आइतबार बिहान र बच्चाको लुगा मिल्ने जाँच',
            },
            evidence: 'Diesen Sonntag von 10:00 bis 14:00 Uhr: Gut erhaltene Kinderjacken, Gummistiefel, Babybodys und Schneeanzüge (Größe 62 bis 152) zu kleinen Preisen!',
            explain: {
              en: 'Ad (c) takes place Sunday morning (10:00–14:00) and offers affordable children’s jackets and rain boots (sizes 62–152). Ad (a) excludes children’s clothes and shoes.',
              ne: 'विज्ञापन (c) आइतबार बिहान १० देखि १४ बजेसम्म हुन्छ र सस्तोमा बच्चाका ज्याकेट र गमबुट पाइन्छ। विज्ञापन (a) मा बच्चाका लुगा र जुत्ता मिल्दैन।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Jonas möchte endlich selbst lernen, wie man eine Jeans kürzt und Knöpfe annäht, und hat mittwochs nach der Arbeit Zeit.',
            options: [
              { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
              { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
              { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
              { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
              { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
              { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Selbst-lernen- & Abendzeit-Passung (Mittwoch ab 18 Uhr)',
              en: 'DIY sewing class & Wednesday-evening match',
              ne: 'बुधबार साँझ आफैँ सिलाइ सिक्ने मिलान',
            },
            evidence: 'Lerne an einem Abend (immer mittwochs, 18:00–20:30 Uhr), wie du deine Kleidung selbst reparierst und kürzt!',
            explain: {
              en: 'Ad (d) is a beginner sewing workshop held Wednesday evenings (18:00–20:30, after work) that teaches how to hem jeans and fix buttons yourself.',
              ne: 'विज्ञापन (d) बुधबार साँझ १८ देखि २०:३० बजेसम्म चल्ने सिलाइ कार्यशाला हो जहाँ आफैँ जिन्स छोट्याउन र टाँक सिलाउन सिकिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Lea hat zu Hause drei Paar fast neue Damen-Winterstiefel in Größe 39 und möchte sie am Wochenende kostenlos gegen andere Schuhe tauschen.',
            options: [
              { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
              { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
              { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
              { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
              { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
              { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: '0',
            trapTag: {
              de: 'Null-Treffer-Falle („keine Schuhe“ + kein Tausch in e)',
              en: 'No-match trap ("no shoes" at swap & shop only buys on Tuesday)',
              ne: 'कुनै नमिलेको जाल (साटासाटमा जुत्ता नलिने सर्त)',
            },
            evidence: 'Keine Kinderkleidung und keine Schuhe.',
            explain: {
              en: 'Watch the final line of ad (a): "Keine Kinderkleidung und keine Schuhe" — shoes are excluded from the free swap! And boutique (e) sells/buys clothes (buying only Tuesday mornings), not a free weekend shoe swap. So no ad fits (0).',
              ne: 'विज्ञापन (a) को अन्तिम वाक्य हेर्नुहोस्: "Keine Kinderkleidung und keine Schuhe" — निःशुल्क साटासाटमा जुत्ता मिल्दैन! बुटिक (e) ले पनि साटासाट गर्दैन। त्यसैले कुनै विज्ञापन मिल्दैन (0)।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Der Reißverschluss an Herrn Hoffmanns Lieblings-Lederstiefeln ist kaputt und er braucht die Stiefel schon übermorgen für eine Dienstreise.',
            options: [
              { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
              { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
              { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
              { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
              { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
              { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Eil-Reparatur-Passung (Stiefel-Reißverschluss + 24 Stunden)',
              en: 'Boot zipper & 24-hour express repair match',
              ne: 'बुटको जिपर र २४ घण्टे छिटो मर्मत मिलान',
            },
            evidence: 'Neue Sohlen, Absätze, Reißverschlüsse für Stiefel und professionelle Lederpflege. Schnellservice in 24 Stunden gegen kleinen Aufpreis möglich.',
            explain: {
              en: 'Ad (f) repairs boot zippers ("Reißverschlüsse für Stiefel") and offers a 24-hour express service, so his boots will be ready before his trip the day after tomorrow.',
              ne: 'विज्ञापन (f) ले बुटको जिपर मर्मत गर्छ र २४ घण्टे द्रुत सेवा पनि दिन्छ, त्यसैले पर्सिको यात्राअघि नै जुत्ता तयार हुन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Nina hat zwei saubere Pullover, die sie nicht mehr trägt, und möchte sie am Samstag ohne Geld gegen andere Damenkleidung tauschen.',
            options: [
              { key: 'a', label: 'a', text: 'Kleidertausch „Zweite Runde“' },
              { key: 'b', label: 'b', text: 'Festmode-Verleih „Glanzpunkt“' },
              { key: 'c', label: 'c', text: 'Kinder-Kleiderbasar Turnhalle Süd' },
              { key: 'd', label: 'd', text: 'Näh-Workshop „Flick & Fit“' },
              { key: 'e', label: 'e', text: 'Secondhand-Boutique „Stilwechsel“' },
              { key: 'f', label: 'f', text: 'Schuhwerkstatt „Meister Brandt“' },
              { key: '0', label: '0', text: 'Keine Anzeige passt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kostenloser Samstag-Tausch („ohne Geld“ = „kostenlos“)',
              en: 'Free Saturday clothing swap match',
              ne: 'शनिबार निःशुल्क लुगा साटासाट मिलान',
            },
            evidence: 'Jeden ersten Samstag im Monat (11:00–16:00 Uhr) im Kulturcafé Nord: Bring bis zu 5 saubere Kleidungsstücke (Pullover, Hosen, Kleider, Jacken) und nimm kostenlos bis zu 5 „neue“ Lieblingsteile mit!',
            explain: {
              en: 'Ad (a) runs on Saturdays and lets adults swap up to 5 clean sweaters, trousers, dresses, or jackets for free ("kostenlos").',
              ne: 'विज्ञापन (a) शनिबार चल्छ र यसमा ५ वटासम्म सफा स्वेटर वा लुगा बिना पैसा ("kostenlos") अरू लुगासँग साट्न पाइन्छ।',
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
          'Sie wollten heute Nachmittag um 15:00 Uhr mit Ihrer Freundin Maren im Modehaus „Nordstern“ im Winterschlussverkauf einkaufen. Sie müssen aber zuerst Ihre neuen Stiefel umtauschen und kommen später. Schreiben Sie eine SMS an Maren (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Entschuldigen Sie sich und sagen Sie, warum Sie später kommen.',
            en: 'Apologize and explain why you will arrive later.',
            ne: 'माफी माग्नुहोस् र किन ढिलो आउनुहुन्छ भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, was Sie im Winterschlussverkauf suchen möchten.',
            en: 'Write what you want to look for in the winter sale.',
            ne: 'विन्टर सेलमा के किन्न खोज्नुभएको हो भनेर लेख्नुहोस्।',
          },
          {
            de: 'Machen Sie einen Vorschlag für eine neue Uhrzeit und einen Treffpunkt.',
            en: 'Suggest a new time and meeting spot.',
            ne: 'भेट्ने नयाँ समय र ठाउँ प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every bullet clearly: apology + boot-exchange reason, what item you want to buy, and both a new time and an exact meeting spot.',
            ne: 'तीनै बुँदा स्पष्ट समेट्नुहोस्: माफी र जुत्ता साट्ने कारण, किन्न खोजेको लुगा, अनि भेट्ने नयाँ समय र ठाउँ दुवै।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Use natural informal SMS tone for a friend ("Hallo Maren,", "wir/du", "Bis gleich!" + first name).',
            ne: 'साथीलाई मिल्ने स्वाभाविक अनौपचारिक SMS शैली ("Hallo Maren,", "du/wir", "Bis gleich!" + पहिलो नाम) चलाउनुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the conjugated verb at the end after "weil", use clear A2 clothing words, and stay near 25–35 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, स्पष्ट A2 लुगाफाटाका शब्द चलाउनुहोस् र करिब २५–३५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Maren,\ntut mir leid, ich komme später, weil ich noch meine engen Stiefel umtauschen muss. Im Winterschlussverkauf suche ich eine warme Jacke. Treffen wir uns um 15:45 Uhr vor dem Modehaus?\nBis gleich!\nLakshmi',
          marks: [
            ['Hallo Maren,', 'clue'],
            ['tut mir leid,', 'answer'],
            ['weil ich noch meine engen Stiefel umtauschen muss.', 'answer'],
            ['suche ich eine warme Jacke.', 'answer'],
            ['um 15:45 Uhr vor dem Modehaus?', 'answer'],
            ['Bis gleich!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (35 words): Warm informal SMS style, clean apology plus verb-final "weil"-clause ("umtauschen muss"), concrete shopping item (warm jacket), and both exact new time (15:45) and meeting spot (in front of the fashion store).',
            ne: 'पूरा १०/१० (३५ शब्द): साथीलाई मिल्ने न्यानो अनौपचारिक शैली, स्पष्ट माफी र "weil" वाक्यमा क्रिया अन्त्यमा ("umtauschen muss"), किन्न खोजेको लुगा (न्यानो ज्याकेट), अनि ठ्याक्कै नयाँ समय (१५:४५) र ठाउँ (स्टोरअगाडि) सबै पूरा छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrte Maren,\nich komme spät, weil ich muss meine Schuhe umtauschen. Wir treffen uns später im Geschäft.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrte Maren,', 'trap'],
            ['weil ich muss meine Schuhe umtauschen.', 'trap'],
            ['später im Geschäft.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (21 words): Uses stiff formal greeting and closing for a close friend, puts the verb in the wrong spot after "weil", skips bullet 2 (what she wants to look for in the winter sale), writes vague "später" instead of a clock time, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२१ शब्द): मिल्ने साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया गलत ठाउँमा राख्यो, बुँदा २ (के किन्न खोजेको) पूरै छुटायो, ठोस समयको सट्टा "später" मात्र लेख्यो र आफ्नो नाम छुटायो।',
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
          'Sie haben Ihren Wintermantel in der Änderungsschneiderei „Nadel und Faden“ zum Ärmelkürzen abgegeben. Eigentlich wollten Sie ihn am Donnerstag abholen, aber Sie müssen an diesem Tag länger arbeiten. Schreiben Sie eine E-Mail an Frau Özdemir (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie den Mantel am Donnerstag nicht abholen können.',
            en: 'Explain why you cannot pick up the coat on Thursday.',
            ne: 'बिहीबार कोट किन लिन आउन सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob Sie den Mantel am Freitagnachmittag oder am Samstag abholen können.',
            en: 'Ask whether you can pick up the coat on Friday afternoon or Saturday.',
            ne: 'शुक्रबार दिउँसो वा शनिबार कोट लिन आउन मिल्छ कि भनेर सोध्नुहोस्।',
          },
          {
            de: 'Fragen Sie, was die Änderung kostet und ob Sie mit Karte zahlen können.',
            en: 'Ask how much the alteration costs and whether you can pay by card.',
            ne: 'सिलाइ खर्च कति पर्छ र कार्डबाट तिर्न मिल्छ कि भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Address all 3 bullets completely: work reason for Thursday, Friday afternoon or Saturday pickup question, and both price and card-payment question.',
            ne: 'तीनै बुँदा पूरा समेट्नुहोस्: बिहीबार कामको कारण, शुक्रबार दिउँसो वा शनिबार लिने प्रश्न, अनि खर्च र कार्ड भुक्तानीबारे दुवै प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Keep polite "Sie" from start to finish: "Sehr geehrte Frau Özdemir," + capital "Sie/Ihnen" + "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र "Sie" रूप राख्नुहोस्: "Sehr geehrte Frau Özdemir," + ठूलो "Sie" + "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use polite indirect questions ("Könnten Sie mir sagen, was ... kostet und ob ..."), accurate verb placement, and 35–48 words.',
            ne: '"Könnten Sie mir sagen, was ... kostet und ob ..." जस्तो विनम्र अप्रत्यक्ष प्रश्न, सही क्रिया स्थान, र ३५–४८ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Özdemir,\n\nam Donnerstag kann ich meinen Wintermantel leider nicht abholen, weil ich bis 19 Uhr arbeiten muss. Kann ich ihn am Freitagnachmittag oder am Samstag abholen? Könnten Sie mir sagen, was die Änderung kostet und ob Kartenzahlung möglich ist?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Özdemir,', 'clue'],
            ['weil ich bis 19 Uhr arbeiten muss.', 'answer'],
            ['am Freitagnachmittag oder am Samstag abholen?', 'answer'],
            ['was die Änderung kostet und ob Kartenzahlung möglich ist?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (47 words): Steady polite "Sie" register with full-name closing, clear work reason in a correct "weil"-clause, both alternate pickup days asked, and polite indirect questions covering both price and card payment.',
            ne: 'पूरा १०/१० (४७ शब्द): पूरा नामसहित सफा औपचारिक "Sie" शैली, "weil" वाक्यमा स्पष्ट कामको कारण, शुक्रबार दिउँसो र शनिबार दुवै विकल्पको प्रश्न, अनि शुल्क र कार्ड भुक्तानी दुवै समेटिएको विनम्र अप्रत्यक्ष प्रश्न छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Hallo Frau Özdemir,\n\nich kann am Donnerstag nicht kommen, weil ich arbeite lange. Kannst du mir den Mantel am Samstag geben? Wie viel kostet es?\n\nTschüss\nLakshmi',
          marks: [
            ['Hallo Frau Özdemir,', 'trap'],
            ['weil ich arbeite lange.', 'trap'],
            ['Kannst du', 'trap'],
            ['Tschüss', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (27 words, under the 30-word target): Mixes "Frau Özdemir" with informal "Kannst du" and "Tschüss", breaks verb-final order after "weil" ("lange arbeite"), forgets to ask about Friday afternoon and card payment, and omits her surname.',
            ne: '६,५/१० मा झर्छ (२७ शब्द, ३० भन्दा कम): "Frau Özdemir" सँग अनौपचारिक "Kannst du" र "Tschüss" मिसायो, "weil" पछि क्रिया अन्त्यमा राखेन, शुक्रबार दिउँसो र कार्ड भुक्तानीबारे सोध्न भुल्यो अनि थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Kleidung & Mode“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Kleidung & Mode',
        cards: [
          {
            head: 'Karte 1 · Lieblingskleidung',
            prompt: 'Im Alltag / Im Winter',
            cue: 'Welche Kleidung tragen Sie im Alltag am liebsten?',
          },
          {
            head: 'Karte 2 · Einkaufen',
            prompt: 'Modehaus / Internet / Secondhand',
            cue: 'Wo kaufen Sie meistens Ihre Kleidung ein?',
          },
          {
            head: 'Karte 3 · Farben & Stil',
            prompt: 'Bunt / Bequem / Schick',
            cue: 'Welche Farben tragen Sie gern? Mögen Sie es lieber bequem oder schick?',
          },
          {
            head: 'Karte 4 · Schuhe',
            prompt: 'Turnschuhe / Stiefel / Umtausch',
            cue: 'Was für Schuhe tragen Sie am liebsten? Haben Sie schon einmal Schuhe umgetauscht?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Guten Tag! Ich fange einfach mit meiner ersten Karte an: Welche Kleidung tragen Sie im Alltag am liebsten?',
            en: 'Hello! I’ll start with my first card: What kind of clothes do you like to wear most in everyday life?',
            ne: 'नमस्ते! म मेरो पहिलो कार्डबाट सुरु गर्छु: तपाईं दैनिक जीवनमा कस्तो लुगा लगाउन सबैभन्दा बढी मन पराउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Und kaufen Sie Ihre Kleidung lieber im Geschäft, im Internet oder Secondhand?',
            en: 'And do you prefer buying your clothes in a store, online, or second-hand?',
            ne: 'अनि तपाईं लुगा पसलमा, अनलाइनमा कि सेकेन्ड-ह्यान्डमा किन्न बढी मन पराउनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Hallo! Welche Kleidung tragen Sie denn im Alltag am liebsten?',
            marks: [
              ['Welche Kleidung tragen Sie denn im Alltag am liebsten?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Im Alltag trage ich am liebsten eine bequeme Jeans und einen warmen Strickpullover, weil es hier im Winter ziemlich kalt ist. Und Sie – welche Farben tragen Sie gern?',
            marks: [
              ['eine bequeme Jeans und einen warmen Strickpullover', 'answer'],
              ['weil es hier im Winter ziemlich kalt ist.', 'answer'],
              ['welche Farben tragen Sie gern?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Ich trage meistens dunkle Farben wie Blau, Grau oder Schwarz, im Sommer aber auch gern bunte T-Shirts. Wo kaufen Sie meistens Ihre Kleidung ein?',
            marks: [
              ['Wo kaufen Sie meistens Ihre Kleidung ein?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich kaufe gern im Geschäft oder in einem Secondhand-Laden ein, weil ich die Sachen vorher anprobieren möchte. Im Internet passen die Größen oft nicht. Was für Schuhe tragen Sie am liebsten?',
            marks: [
              ['im Geschäft oder in einem Secondhand-Laden', 'answer'],
              ['weil ich die Sachen vorher anprobieren möchte.', 'answer'],
              ['Was für Schuhe tragen Sie am liebsten?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Im Frühling und Sommer trage ich fast nur Turnschuhe, und im Winter warme Lederstiefel. Haben Sie schon einmal Schuhe umgetauscht?',
            marks: [
              ['Haben Sie schon einmal Schuhe umgetauscht?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, erst letzten Monat! Meine neuen Stiefel waren mit dicken Socken zu eng, aber mit dem Kassenbon konnte ich sie sofort gegen eine Nummer größer umtauschen.',
            marks: [
              ['mit dem Kassenbon konnte ich sie sofort gegen eine Nummer größer umtauschen.', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn each keyword card into a full natural question ("Schuhe" → "Was für Schuhe tragen Sie am liebsten?") and give a 2-sentence answer with one concrete detail or "weil"-reason. Keep "Sie" or "du" steady across all 4 cards.',
          ne: 'हरेक कार्डको शब्दबाट पूरा स्वाभाविक प्रश्न बनाउनुहोस् ("Schuhe" → "Was für Schuhe tragen Sie am liebsten?") र २ वाक्यमा एउटा ठोस विवरण वा "weil" कारणसहित जवाफ दिनुहोस्। चारै कार्डमा "Sie" वा "du" एकै रूप राख्नुहोस्।',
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
        promptTitle: 'Thema: Wie kaufen Sie Ihre Kleidung ein?',
        cards: [
          {
            head: 'Punkt 1 · Wo einkaufen?',
            prompt: 'Modehaus, Secondhand, Internet oder Kleidertausch?',
            cue: 'Meistens kaufe ich meine Kleidung …',
          },
          {
            head: 'Punkt 2 · Was ist wichtig?',
            prompt: 'Preis, Qualität, Farbe oder Bequemlichkeit?',
            cue: 'Für mich ist besonders wichtig, dass …',
          },
          {
            head: 'Punkt 3 · Pflegen & Reparieren',
            prompt: 'Waschen, Reinigung oder Änderungsschneiderei?',
            cue: 'Wenn eine Hose zu lang ist oder ein Knopf fehlt, …',
          },
          {
            head: 'Punkt 4 · Letzter Einkauf',
            prompt: 'Was haben Sie zuletzt gekauft?',
            cue: 'Zuletzt habe ich mir … gekauft.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, bitte erzählen Sie uns: Wie kaufen Sie Ihre Kleidung ein?',
            en: 'Ms. Shrestha, please tell us: How do you shop for your clothes?',
            ne: 'श्रेष्ठ जी, कृपया हामीलाई भन्नुहोस्: तपाईं आफ्नो लुगा कसरी किन्नुहुन्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Noch eine kurze Frage: Kaufen Sie lieber ganz neue Kleidung oder finden Sie gebrauchte Kleidung aus dem Secondhand-Laden genauso gut?',
            en: 'Thank you! One quick question: Do you prefer buying brand-new clothes, or do you find used clothes from a second-hand shop just as good?',
            ne: 'धन्यवाद! एउटा छोटो प्रश्न: तपाईं पूरै नयाँ लुगा किन्न मन पराउनुहुन्छ कि सेकेन्ड-ह्यान्ड पसलका पुराना लुगा पनि उस्तै राम्रो लाग्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie dran. Erzählen Sie bitte: Wie kaufen Sie Ihre Kleidung ein?',
            marks: [
              ['Wie kaufen Sie Ihre Kleidung ein?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Wie ich meine Kleidung einkaufe“. Meistens kaufe ich meine Kleidung im Modehaus im Winterschlussverkauf oder in Secondhand-Läden, weil die Preise dort fair sind und ich alles direkt anprobieren kann. Für mich ist besonders wichtig, dass die Kleidung bequem ist, warm hält und lange gut aussieht – teure Marken sind mir gar nicht so wichtig. Wenn eine Hose zu lang ist oder ein Reißverschluss kaputtgeht, werfe ich sie nicht weg, sondern bringe sie zur Änderungsschneiderei, und meinen dicken Mantel gebe ich einmal im Jahr in die Reinigung. Zuletzt habe ich mir einen dunkelgrünen Wollmantel für 32 Euro gekauft und die Ärmel kürzen lassen.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['im Modehaus im Winterschlussverkauf oder in Secondhand-Läden', 'answer'],
              ['dass die Kleidung bequem ist, warm hält und lange gut aussieht', 'answer'],
              ['bringe sie zur Änderungsschneiderei', 'answer'],
              ['Zuletzt habe ich mir einen dunkelgrünen Wollmantel für 32 Euro gekauft', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Kaufen Sie lieber ganz neue Kleidung oder finden Sie Secondhand-Kleidung genauso gut?',
            marks: [
              ['Secondhand-Kleidung genauso gut?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Bei Mänteln, Jacken und Pullovern finde ich Secondhand-Kleidung genauso gut, weil sie viel günstiger ist und man tolle Einzelstücke findet. Nur Schuhe und Socken kaufe ich lieber neu im Geschäft.',
            marks: [
              ['finde ich Secondhand-Kleidung genauso gut', 'answer'],
              ['weil sie viel günstiger ist', 'answer'],
              ['Nur Schuhe und Socken kaufe ich lieber neu', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'With 0 prep minutes, start straight away with "Mein Thema ist …" and cover all 4 mindmap points in linked sentences (including Perfekt for your last purchase: "habe ... gekauft"). Give a balanced preference plus a "weil"-reason in the follow-up.',
          ne: 'तयारी समय शून्य भएकाले सिधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः जोडेर बोल्नुहोस् (पछिल्लो किनमेलमा "habe ... gekauft" भूतकाल प्रयोग गर्नुहोस्)। थप प्रश्नमा सन्तुलित विचार र "weil" कारण दिनुहोस्।',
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
          'Sie möchten am Samstag mit Ihrer Partnerin oder Ihrem Partner zusammen im Modehaus „Nordstern“ im Winterschlussverkauf einkaufen gehen und danach alte Jacken in der Secondhand-Ecke abgeben. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Gemeinsam einkaufen',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Wäsche waschen & Zimmer aufräumen',
            cue: 'Absagen: Tut mir leid, um 10:30 Uhr kann ich nicht, weil …',
          },
          {
            head: '11:00 – 12:30 Uhr · Belegt',
            prompt: 'Wintermantel in der Reinigung abholen',
            cue: 'Absagen: Bis halb eins bin ich leider noch unterwegs, weil …',
          },
          {
            head: '13:00 – 16:30 Uhr · FREI',
            prompt: 'Zeit für den Winterschlussverkauf im Modehaus',
            cue: 'Vorschlagen: Wie wäre es ab 13 Uhr oder um 14 Uhr?',
          },
          {
            head: 'Ab 17:00 Uhr · Belegt',
            prompt: 'Geburtstagsessen bei einer Kursfreundin',
            cue: 'Grenze nennen: Ab 17 Uhr bin ich schon zum Essen eingeladen.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Hey Lakshmi! Wir wollen ja am Samstag zusammen in den Winterschlussverkauf gehen. Passt es dir gleich vormittags um 10:30 Uhr?',
            en: 'Hey Lakshmi! We want to go to the winter sale together on Saturday. Does 10:30 in the morning work for you?',
            ne: 'हे लक्ष्मी! हामी शनिबार सँगै विन्टर सेलमा किनमेल जाने हो नि। के तिमीलाई बिहान १०:३० बजे मिल्छ?',
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Um 13 Uhr esse ich leider noch mit meinen Eltern zu Mittag, aber ab 14 Uhr habe ich Zeit! Geht 14 Uhr für dich, und wo treffen wir uns?',
            en: 'At 1 PM I’m still having lunch with my parents, but I’m free from 2 PM! Does 2 PM work for you, and where should we meet?',
            ne: 'दिउँसो १ बजे त म आमाबुबासँग खाना खाँदै हुन्छु, तर २ बजेदेखि खाली छु! तिमीलाई २ बजे मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann sollen wir am Samstag in den Winterschlussverkauf im Modehaus gehen? Hast du schon um 10:30 Uhr Zeit?',
            marks: [
              ['schon um 10:30 Uhr Zeit?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um halb elf kann ich leider nicht, weil ich morgens meine Wäsche wasche und mein Zimmer aufräume. Danach muss ich bis halb eins meinen Mantel in der Reinigung abholen. Wie wäre es um 13 Uhr?',
            marks: [
              ['um halb elf kann ich leider nicht', 'answer'],
              ['weil ich morgens meine Wäsche wasche und mein Zimmer aufräume.', 'clue'],
              ['Wie wäre es um 13 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Hm, um 13 Uhr esse ich noch mit meinen Eltern zu Mittag. Aber ab 14 Uhr bin ich komplett frei! Passt dir 14 Uhr?',
            marks: [
              ['um 13 Uhr esse ich noch mit meinen Eltern zu Mittag.', 'trap'],
              ['ab 14 Uhr bin ich komplett frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14 Uhr passt super! Ab 17 Uhr bin ich zwar zum Geburtstagsessen eingeladen, aber zweieinhalb Stunden reichen locker fürs Anprobieren und für die Secondhand-Ecke. Treffen wir uns direkt am Haupteingang vom Modehaus „Nordstern“?',
            marks: [
              ['14 Uhr passt super!', 'answer'],
              ['Ab 17 Uhr bin ich zwar zum Geburtstagsessen eingeladen', 'clue'],
              ['direkt am Haupteingang vom Modehaus „Nordstern“?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Felix)',
            gender: 'male',
            de: 'Super Idee! Dann können wir gleich zusammen hoch in die Jackenabteilung fahren. Also am Samstag um 14 Uhr am Haupteingang vom Modehaus „Nordstern“.',
            marks: [
              ['am Samstag um 14 Uhr am Haupteingang vom Modehaus „Nordstern“.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Perfekt, abgemacht! Ich bringe meine alte Jacke für den Gutschein mit – bis Samstag um zwei!',
            marks: [
              ['Perfekt, abgemacht!', 'clue'],
              ['bis Samstag um zwei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Do not accept a busy slot on your calendar just to finish quickly! Politely decline busy times with your calendar reasons ("weil ..."), propose your open window (13:00–16:30), mention your 17:00 limit, and agree clearly on BOTH the exact time and meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil ...") विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१३:००–१६:३०) प्रस्ताव गर्नुहोस्, १७ बजेको सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_15
