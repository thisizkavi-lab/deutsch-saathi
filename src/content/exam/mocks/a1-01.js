// Goethe-Zertifikat A1 (Start Deutsch 1) — Übungssatz 01 · Alltag & Reisen
// 100% original Goethe-calibrated A1 examination: 15 Hören · 15 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A1_01 = {
  id: 'a1-01',
  level: 'a1',
  title: 'Übungssatz 01 · Alltag & Reisen',

  // ═══════════════════════════════════════════════════════════════════════════
  // HÖREN — 3 Teile · 15 Aufgaben (20 min + 5 min Übertragungszeit)
  // ═══════════════════════════════════════════════════════════════════════════
  hoeren: {
    minutes: 20,
    transferMin: 5,
    parts: [
      {
        teil: 1,
        title: 'Alltagsgespräche',
        plays: 2,
        preReadSec: 15,
        directionsDe: 'Sie hören sechs kurze Gespräche. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 1 bis 6 die richtige Lösung: a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Was möchte der Mann trinken?',
          options: [
            { key: 'a', label: 'a', text: 'Kaffee.' },
            { key: 'b', label: 'b', text: 'Tee.' },
            { key: 'c', label: 'c', text: 'Mineralwasser.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch 1',
            turns: [
              {
                speaker: 'Gast',
                gender: 'male',
                de: 'Guten Tag! Ich möchte gern einen Kaffee und ein Stück Apfelkuchen.',
                marks: [
                  ['Apfelkuchen', 'trap'],
                ],
              },
              {
                speaker: 'Kellnerin',
                gender: 'female',
                de: 'Tut mir leid, Apfelkuchen haben wir heute nicht mehr. Möchten Sie vielleicht Käsekuchen oder ein Käsebrötchen?',
                marks: [
                  ['nicht mehr', 'clue'],
                  ['Käsekuchen', 'trap'],
                  ['ein Käsebrötchen', 'clue'],
                ],
              },
              {
                speaker: 'Gast',
                gender: 'male',
                de: 'Hm, Käsekuchen mag ich nicht so gern. Dann nehme ich ein Käsebrötchen und den Kaffee.',
                marks: [
                  ['Käsekuchen mag ich nicht so gern', 'trap'],
                  ['nehme ich ein Käsebrötchen', 'answer'],
                ],
              },
              {
                speaker: 'Kellnerin',
                gender: 'female',
                de: 'Sehr gern. Ich bringe es Ihnen sofort.',
                marks: [],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Was isst der Mann im Café?',
                options: [
                  { key: 'a', label: 'a', text: 'Apfelkuchen.' },
                  { key: 'b', label: 'b', text: 'Ein Käsebrötchen.' },
                  { key: 'c', label: 'c', text: 'Käsekuchen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wunsch-vs.-Auswahl-Falle',
                  en: 'First wish vs. final order trap',
                  ne: 'सुरुको चाहना र अन्तिम अर्डरको जाल',
                },
                evidence: 'Dann nehme ich ein Käsebrötchen und den Kaffee.',
                explain: {
                  en: 'Apple cake is sold out ("nicht mehr") and he does not like cheesecake ("mag ich nicht so gern"), so he orders a cheese roll ("ein Käsebrötchen").',
                  ne: 'स्याउको केक सकिएको छ ("nicht mehr") र उनलाई चीजकेक मन पर्दैन ("mag ich nicht so gern"), त्यसैले उनले चीज ब्रेडरोल ("ein Käsebrötchen") मगाए।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Morgen! Wann fährt der nächste Zug nach Frankfurt?',
                marks: [
                  ['Zug nach Frankfurt', 'clue'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Um 9 Uhr 15 fährt ein Zug, aber der ist heute schon voll. Sie können um 9 Uhr 45 fahren.',
                marks: [
                  ['Um 9 Uhr 15', 'trap'],
                  ['schon voll', 'clue'],
                  ['um 9 Uhr 45', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Gibt es auch noch einen Zug um 10 Uhr 15?',
                marks: [
                  ['um 10 Uhr 15', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiter',
                gender: 'male',
                de: 'Ja, aber der Zug um 9 Uhr 45 fährt direkt und ist schneller. Soll ich Ihnen das Ticket für 9 Uhr 45 geben?',
                marks: [
                  ['9 Uhr 45 fährt direkt', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, bitte! Um 9 Uhr 45 ist perfekt.',
                marks: [
                  ['Um 9 Uhr 45 ist perfekt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wann fährt die Frau nach Frankfurt?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 9 Uhr 15.' },
                  { key: 'b', label: 'b', text: 'Um 10 Uhr 15.' },
                  { key: 'c', label: 'c', text: 'Um 9 Uhr 45.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Uhrzeiten-Auswahl-Falle',
                  en: 'Multiple departure times trap',
                  ne: 'धेरै समयबीच छान्ने जाल',
                },
                evidence: 'Ja, bitte! Um 9 Uhr 45 ist perfekt.',
                explain: {
                  en: 'The 9:15 train is already full ("schon voll"), and she only asks about 10:15. She confirms the direct train at 9:45 ("Um 9 Uhr 45 ist perfekt").',
                  ne: '९:१५ को रेल भरिइसकेको छ ("schon voll"), अनि १०:१५ बारे उनले सोधेकी मात्र हुन्। अन्त्यमा उनले ९:४५ कै रेल पक्का गरिन्।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Guten Tag! Brauchen Sie eine Tüte?',
                marks: [],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Nein danke, ich habe eine Tasche. Was kosten die Äpfel und die Milch zusammen?',
                marks: [
                  ['zusammen', 'clue'],
                ],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Die Äpfel kosten 2 Euro 40 und die Milch 1 Euro 20. Das macht zusammen 3 Euro 60.',
                marks: [
                  ['zusammen 3 Euro 60', 'answer'],
                ],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Entschuldigung, 3 Euro 16?',
                marks: [
                  ['3 Euro 16', 'trap'],
                ],
              },
              {
                speaker: 'Kassiererin',
                gender: 'female',
                de: 'Nein, 3 Euro 60 — drei Euro sechzig, bitte.',
                marks: [
                  ['3 Euro 60', 'answer'],
                ],
              },
              {
                speaker: 'Kunde',
                gender: 'male',
                de: 'Ach so! Hier sind 5 Euro.',
                marks: [
                  ['5 Euro', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Wie viel bezahlt der Mann im Supermarkt?',
                options: [
                  { key: 'a', label: 'a', text: '3,60 Euro.' },
                  { key: 'b', label: 'b', text: '3,16 Euro.' },
                  { key: 'c', label: 'c', text: '5,00 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlen-Verwechslungs-Falle',
                  en: '-zehn vs. -zig & banknote trap',
                  ne: '१६ र ६० अङ्क अनि नोटको जाल',
                },
                evidence: 'Nein, 3 Euro 60 — drei Euro sechzig, bitte.',
                explain: {
                  en: 'The cashier corrects "sechzehn" (16) to "sechzig" (60), so the total price is 3.60 euros. The 5 euros is just the bill he hands over.',
                  ne: 'क्यासियरले १६ ("sechzehn") होइन ६० ("sechzig") भनेर सच्याउँछिन्, त्यसैले कुल मूल्य ३,६० युरो हो। ५ युरो त उनले तिर्न दिएको नोट मात्र हो।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Rezeptionistin',
                gender: 'female',
                de: 'Willkommen im Hotel Sonne! Herr Berger, Ihr Zimmer ist im zweiten Stock.',
                marks: [
                  ['im zweiten Stock', 'clue'],
                ],
              },
              {
                speaker: 'Herr Berger',
                gender: 'male',
                de: 'Danke! Ist das Zimmer 214?',
                marks: [
                  ['Zimmer 214', 'trap'],
                ],
              },
              {
                speaker: 'Rezeptionistin',
                gender: 'female',
                de: 'Einen Moment, bitte... Nein, 214 ist noch nicht sauber. Sie bekommen heute Zimmer 240. Der Aufzug ist gleich dort links.',
                marks: [
                  ['214 ist noch nicht sauber', 'trap'],
                  ['Zimmer 240', 'answer'],
                ],
              },
              {
                speaker: 'Herr Berger',
                gender: 'male',
                de: 'Alles klar, Zimmer 240. Und wann gibt es Frühstück?',
                marks: [
                  ['Zimmer 240', 'answer'],
                ],
              },
              {
                speaker: 'Rezeptionistin',
                gender: 'female',
                de: 'Von 7 bis 10 Uhr im ersten Stock.',
                marks: [
                  ['7 bis 10 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Zimmernummer hat Herr Berger?',
                options: [
                  { key: 'a', label: 'a', text: 'Zimmer 214.' },
                  { key: 'b', label: 'b', text: 'Zimmer 207.' },
                  { key: 'c', label: 'c', text: 'Zimmer 240.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Korrektur- & Zahlen-Falle',
                  en: 'Room-change & -zehn/-zig trap',
                  ne: 'कोठा सरेको र १४/४० अङ्कको जाल',
                },
                evidence: 'Nein, 214 ist noch nicht sauber. Sie bekommen heute Zimmer 240.',
                explain: {
                  en: 'Room 214 is not clean yet, so the receptionist changes it to 240 ("zweihundertvierzig"). Listen closely to "vierzehn" (14) vs. "vierzig" (40).',
                  ne: 'कोठा २१४ अझै सफा भएको छैन, त्यसैले रिसेप्सनिस्टले कोठा २४० ("zweihundertvierzig") दिन्छिन्। १४ ("vierzehn") र ४० ("vierzig") को आवाज ध्यानले सुन्नुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Helferin',
                gender: 'female',
                de: 'Praxis Dr. Klein, guten Tag. Was kann ich für Sie tun?',
                marks: [],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Guten Tag, hier ist Lakshmi Shrestha. Ich habe Fieber und möchte heute zur Ärztin kommen.',
                marks: [
                  ['heute', 'clue'],
                ],
              },
              {
                speaker: 'Helferin',
                gender: 'female',
                de: 'Heute Vormittag um 11 Uhr ist leider alles voll.',
                marks: [
                  ['um 11 Uhr ist leider alles voll', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Kann ich vielleicht heute Nachmittag um 15 Uhr kommen?',
                marks: [
                  ['um 15 Uhr', 'trap'],
                ],
              },
              {
                speaker: 'Helferin',
                gender: 'female',
                de: 'Um 15 Uhr geht es nicht, aber um 16 Uhr 30 hat Frau Dr. Klein Zeit. Passt das?',
                marks: [
                  ['Um 15 Uhr geht es nicht', 'trap'],
                  ['um 16 Uhr 30 hat Frau Dr. Klein Zeit', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, um 16 Uhr 30 komme ich gern. Vielen Dank!',
                marks: [
                  ['um 16 Uhr 30 komme ich gern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wann hat die Frau den Termin bei der Ärztin?',
                options: [
                  { key: 'a', label: 'a', text: 'Um 11 Uhr.' },
                  { key: 'b', label: 'b', text: 'Um 16 Uhr 30.' },
                  { key: 'c', label: 'c', text: 'Um 15 Uhr.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Termin-Korrektur-Falle',
                  en: 'Rejected vs. confirmed time trap',
                  ne: 'अस्वीकृत र पक्का समयको जाल',
                },
                evidence: 'Um 15 Uhr geht es nicht, aber um 16 Uhr 30 hat Frau Dr. Klein Zeit.',
                explain: {
                  en: '11:00 is fully booked and 15:00 does not work ("geht es nicht"). The confirmed appointment is right after "aber": 16:30.',
                  ne: '११ बजे पूरै प्याक छ र १५ बजे मिल्दैन ("geht es nicht")। "aber" पछाडि पक्का गरिएको समय १६:३० हो।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 6',
            turns: [
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Hallo Nina! Was machst du am Wochenende?',
                marks: [
                  ['am Wochenende', 'clue'],
                ],
              },
              {
                speaker: 'Nina',
                gender: 'female',
                de: 'Ich besuche meine Schwester in Salzburg. Zuerst wollte ich mit dem Auto fahren, aber mein Auto ist kaputt.',
                marks: [
                  ['Zuerst wollte ich mit dem Auto fahren', 'trap'],
                  ['Auto ist kaputt', 'clue'],
                ],
              },
              {
                speaker: 'Timo',
                gender: 'male',
                de: 'Oh, schade! Fährst du dann mit dem Bus?',
                marks: [
                  ['mit dem Bus', 'trap'],
                ],
              },
              {
                speaker: 'Nina',
                gender: 'female',
                de: 'Nein, der Bus dauert zu lange. Ich habe schon eine Fahrkarte für den Zug gekauft.',
                marks: [
                  ['der Bus dauert zu lange', 'trap'],
                  ['Fahrkarte für den Zug gekauft', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wie fährt Nina nach Salzburg?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit dem Zug.' },
                  { key: 'b', label: 'b', text: 'Mit dem Auto.' },
                  { key: 'c', label: 'c', text: 'Mit dem Bus.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Alter-Plan-Falle',
                  en: 'Changed plan trap',
                  ne: 'बदलिएको योजनाको जाल',
                },
                evidence: 'Ich habe schon eine Fahrkarte für den Zug gekauft.',
                explain: {
                  en: 'Her car is broken ("kaputt") and the bus takes too long ("dauert zu lange"). She already bought a train ticket ("für den Zug").',
                  ne: 'उनको गाडी बिग्रेको छ ("kaputt") र बसमा धेरै समय लाग्छ ("dauert zu lange")। उनले रेलको टिकट ("für den Zug") किनिसकेकी छिन्।',
                },
              },
            ],
          },
        ],
      },
      {
        teil: 2,
        title: 'Durchsagen',
        plays: 1,
        preReadSec: 15,
        directionsDe: 'Sie hören vier kurze Durchsagen. Sie hören jeden Text nur einmal. Lesen Sie zuerst den Satz und kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Die Fahrgäste sollen auf Gleis 3 warten.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Durchsage 1',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'female',
                de: 'Achtung am Bahnsteig! Eine Information für die Fahrgäste nach Nürnberg, Abfahrt 12 Uhr 20.',
                marks: [
                  ['nach Nürnberg', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage',
                gender: 'female',
                de: 'Dieser Zug fährt heute nicht von Gleis 5, sondern von Gleis 9 ab. Bitte gehen Sie direkt zu Gleis 9.',
                marks: [
                  ['nicht von Gleis 5', 'trap'],
                  ['sondern von Gleis 9 ab', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Der Zug nach Nürnberg fährt heute von Gleis 5 ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verneinungs- & Gleis-Falle',
                  en: 'Negation & platform-change trap',
                  ne: 'नकार र प्लेटफर्म परिवर्तनको जाल',
                },
                evidence: 'Dieser Zug fährt heute nicht von Gleis 5, sondern von Gleis 9 ab.',
                explain: {
                  en: 'You hear "Gleis 5", but right before it comes "nicht" — today the train leaves from platform 9 ("sondern von Gleis 9").',
                  ne: 'घोषणामा "Gleis 5" सुनिए पनि त्यसको अगाडि "nicht" छ — आज रेल प्लेटफर्म ९ ("sondern von Gleis 9") बाट छुट्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 2',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Liebe Kundinnen und Kunden! Heute haben wir ein besonderes Angebot für Sie: Frisches Obst und Gemüse sind 20 Prozent billiger.',
                marks: [
                  ['Angebot', 'clue'],
                  ['Frisches Obst und Gemüse sind 20 Prozent billiger', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'An der Bäckerei im Erdgeschoss bekommen Sie außerdem zwei Brötchen zum Preis von einem. Unser Supermarkt schließt heute wie immer um 20 Uhr.',
                marks: [
                  ['um 20 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 8,
                format: 'rf',
                prompt: 'Heute ist Obst im Supermarkt günstiger.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase-Falle',
                  en: 'Different-wording (billiger = günstiger) trap',
                  ne: 'उस्तै अर्थको अर्को शब्दको जाल',
                },
                evidence: 'Frisches Obst und Gemüse sind 20 Prozent billiger.',
                explain: {
                  en: 'The announcement uses "20 Prozent billiger" (20% cheaper), which means the same as "günstiger" in the sentence.',
                  ne: 'घोषणामा "20 Prozent billiger" (२० प्रतिशत सस्तो) भनिएको छ, जसको अर्थ वाक्यको "günstiger" सँग ठ्याक्कै मिल्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 3',
            turns: [
              {
                speaker: 'Reiseleiter',
                gender: 'male',
                de: 'Guten Morgen, liebe Reisegäste! Eine kurze Information zu unserem Tagesausflug an den See.',
                marks: [
                  ['Tagesausflug', 'clue'],
                ],
              },
              {
                speaker: 'Reiseleiter',
                gender: 'male',
                de: 'Unser Bus startet heute nicht um 9 Uhr vor dem Bahnhof, sondern schon um 8 Uhr 30 direkt vor dem Hotel. Bitte nehmen Sie eine Jacke mit.',
                marks: [
                  ['nicht um 9 Uhr', 'trap'],
                  ['schon um 8 Uhr 30', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Bus für den Ausflug fährt um 9 Uhr ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Zeitänderungs-Falle',
                  en: 'Earlier-departure trap',
                  ne: 'अगाडि सरेको समयको जाल',
                },
                evidence: 'Unser Bus startet heute nicht um 9 Uhr vor dem Bahnhof, sondern schon um 8 Uhr 30',
                explain: {
                  en: 'The bus does NOT leave at 9:00 ("nicht um 9 Uhr") — it leaves earlier, at 8:30 ("schon um 8 Uhr 30").',
                  ne: 'बस ९ बजे होइन ("nicht um 9 Uhr"), अझै अगाडि ८:३० मै ("schon um 8 Uhr 30") छुट्छ।',
                },
              },
            ],
          },
          {
            label: 'Durchsage 4',
            turns: [
              {
                speaker: 'Zugbegleiterin',
                gender: 'female',
                de: 'Sehr geehrte Fahrgäste, herzlich willkommen im ICE nach Stuttgart. In wenigen Minuten erreichen wir Mannheim.',
                marks: [],
              },
              {
                speaker: 'Zugbegleiterin',
                gender: 'female',
                de: 'Ein wichtiger Hinweis: Das Bordrestaurant in Wagen 6 ist heute leider geschlossen. Kalte Getränke und Brötchen können Sie aber am Platz kaufen — mein Kollege kommt gleich durch den Zug.',
                marks: [
                  ['Bordrestaurant in Wagen 6 ist heute leider geschlossen', 'trap'],
                  ['Kalte Getränke und Brötchen können Sie aber am Platz kaufen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'rf',
                prompt: 'Die Fahrgäste können im Zug Getränke und Brötchen kaufen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ausnahme-nach-Geschlossen-Falle',
                  en: 'Exception after "closed" trap',
                  ne: '"बन्द" पछाडिको विकल्पको जाल',
                },
                evidence: 'Kalte Getränke und Brötchen können Sie aber am Platz kaufen',
                explain: {
                  en: 'Even though the dining car is closed ("geschlossen"), passengers can still buy cold drinks and rolls right at their seat ("aber am Platz kaufen").',
                  ne: 'भोजन कोठा बन्द ("geschlossen") भए पनि यात्रुहरूले आफ्नै सिटमै चिसो पेय र ब्रेडरोल किन्न सक्छन् ("aber am Platz kaufen")।',
                },
              },
            ],
          },
        ],
      },
      {
        teil: 3,
        title: 'Telefonansagen',
        plays: 2,
        preReadSec: 15,
        directionsDe: 'Sie hören fünf Nachrichten am Telefon. Sie hören jeden Text zweimal. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung: a, b oder c.',
        clips: [
          {
            label: 'Nachricht 1',
            turns: [
              {
                speaker: 'Herr Hartmann',
                gender: 'male',
                de: 'Guten Tag, Frau Shrestha! Hier ist Herr Hartmann vom Hotel am Park in Dresden. Sie haben ein Einzelzimmer von Freitag bis Sonntag gebucht.',
                marks: [
                  ['von Freitag bis Sonntag', 'clue'],
                ],
              },
              {
                speaker: 'Herr Hartmann',
                gender: 'male',
                de: 'Normalerweise können Sie ab 14 Uhr ins Zimmer. Ihr Zimmer ist aber am Freitag schon ab 12 Uhr frei! Bitte rufen Sie uns kurz an, wenn Sie erst nach 18 Uhr ankommen. Vielen Dank!',
                marks: [
                  ['Normalerweise', 'clue'],
                  ['ab 14 Uhr', 'trap'],
                  ['am Freitag schon ab 12 Uhr frei', 'answer'],
                  ['nach 18 Uhr', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Ab wann ist das Hotelzimmer am Freitag frei?',
                options: [
                  { key: 'a', label: 'a', text: 'Ab 14 Uhr.' },
                  { key: 'b', label: 'b', text: 'Ab 18 Uhr.' },
                  { key: 'c', label: 'c', text: 'Ab 12 Uhr.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Regel-vs.-Ausnahme-Falle',
                  en: 'Usual check-in vs. special time trap',
                  ne: 'सामान्य नियम र आजको विशेष समयको जाल',
                },
                evidence: 'Ihr Zimmer ist aber am Freitag schon ab 12 Uhr frei!',
                explain: {
                  en: '14:00 is the usual time ("Normalerweise") and 18:00 is only for calling about late arrival. On Friday her room is already ready from 12:00.',
                  ne: '१४ बजे सामान्य समय हो ("Normalerweise") र १८ बजे त ढिलो आए फोन गर्न भनेको समय हो। शुक्रबार उनको कोठा १२ बजेदेखि नै खाली छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 2',
            turns: [
              {
                speaker: 'Ansage',
                gender: 'female',
                de: 'Guten Tag, Sie sind mit der Arztpraxis Dr. Sommer verbunden. Leider rufen Sie außerhalb unserer Sprechzeiten an.',
                marks: [],
              },
              {
                speaker: 'Ansage',
                gender: 'female',
                de: 'Am Mittwoch ist unsere Praxis nachmittags geschlossen. Am Donnerstag und Freitag sind wir von 8 bis 13 Uhr für Sie da. Bei einem Notfall rufen Sie bitte die Nummer 116 117 an.',
                marks: [
                  ['Am Mittwoch', 'clue'],
                  ['geschlossen', 'trap'],
                  ['Am Donnerstag und Freitag', 'clue'],
                  ['von 8 bis 13 Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wann ist die Arztpraxis am Donnerstag geöffnet?',
                options: [
                  { key: 'a', label: 'a', text: 'Von 8 bis 13 Uhr.' },
                  { key: 'b', label: 'b', text: 'Den ganzen Tag.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstag ist sie geschlossen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wochentag-Zuordnungs-Falle',
                  en: 'Day-of-week mix-up trap',
                  ne: 'बार छुट्याउने जाल',
                },
                evidence: 'Am Donnerstag und Freitag sind wir von 8 bis 13 Uhr für Sie da.',
                explain: {
                  en: 'Wednesday afternoon is closed ("geschlossen"), not Thursday. On Thursday and Friday the clinic is open from 8:00 to 13:00 ("für Sie da").',
                  ne: 'बुधबार दिउँसो बन्द ("geschlossen") हो, बिहीबार होइन। बिहीबार र शुक्रबार क्लिनिक ८ देखि १३ बजेसम्म खुला छ ("für Sie da")।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 3',
            turns: [
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Hallo Lakshmi, hier ist Lukas! Wir wollten uns heute um 17 Uhr im Café Zentral treffen, oder?',
                marks: [
                  ['im Café Zentral', 'clue'],
                ],
              },
              {
                speaker: 'Lukas',
                gender: 'male',
                de: 'Mein Zug aus Bonn hat leider 30 Minuten Verspätung. Ich komme erst um 17 Uhr 30 an. Warte bitte nicht am Bahnhof auf mich — geh schon ins Café und bestell dir einen Tee. Bis gleich!',
                marks: [
                  ['aus Bonn', 'trap'],
                  ['nicht am Bahnhof', 'trap'],
                  ['geh schon ins Café', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wo soll Lakshmi auf Lukas warten?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Bahnhof.' },
                  { key: 'b', label: 'b', text: 'Im Café Zentral.' },
                  { key: 'c', label: 'c', text: 'In Bonn.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Orts- & Verneinungs-Falle',
                  en: 'Place negation trap',
                  ne: 'ठाउँ र नकारको जाल',
                },
                evidence: 'Warte bitte nicht am Bahnhof auf mich — geh schon ins Café',
                explain: {
                  en: 'Bonn is where his train comes from, and he explicitly says NOT to wait at the station ("nicht am Bahnhof"). She should wait inside Café Zentral.',
                  ne: 'बोन त उनको रेल आएको सहर हो, अनि उनले स्टेसनमा नकुर्नू ("nicht am Bahnhof") भनेर सीधै Café Zentral भित्र जान भनेका छन्।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 4',
            turns: [
              {
                speaker: 'Frau Novak',
                gender: 'female',
                de: 'Guten Tag, Herr König! Hier spricht Frau Novak vom Markt in der Hauptstraße. Ihre Bestellung für die Party am Samstag ist fast fertig.',
                marks: [
                  ['am Samstag', 'clue'],
                ],
              },
              {
                speaker: 'Frau Novak',
                gender: 'female',
                de: 'Die zwei großen Kuchen und das Brot können Sie morgen ab 10 Uhr abholen. Nur die Erdbeeren sind leider erst am Samstagmorgen frisch da. Bringen Sie bitte Ihre Bestellnummer mit!',
                marks: [
                  ['zwei großen Kuchen und das Brot', 'trap'],
                  ['morgen ab 10 Uhr', 'clue'],
                  ['Nur die Erdbeeren', 'answer'],
                  ['erst am Samstagmorgen', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was kann Herr König erst am Samstag abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Erdbeeren.' },
                  { key: 'b', label: 'b', text: 'Die zwei Kuchen.' },
                  { key: 'c', label: 'c', text: 'Das Brot.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Wort-„Nur“-Ausnahme-Falle',
                  en: '"Only" exception trap',
                  ne: '"Nur" (मात्र) अपवादको जाल',
                },
                evidence: 'Nur die Erdbeeren sind leider erst am Samstagmorgen frisch da.',
                explain: {
                  en: 'The two cakes and bread are ready tomorrow from 10:00. Only the strawberries ("Nur die Erdbeeren") arrive on Saturday morning.',
                  ne: 'दुईवटा केक र रोटी त भोलि नै १० बजेदेखि लिन मिल्छ। स्ट्रबेरी मात्र ("Nur die Erdbeeren") शनिबार बिहान ताजा आइपुग्छ।',
                },
              },
            ],
          },
          {
            label: 'Nachricht 5',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Hi! Hier ist Miriam. Ich freue mich schon sehr auf unseren Ausflug in die Berge am Samstag!',
                marks: [
                  ['Ausflug in die Berge', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ich nehme das Essen für alle mit — Brot, Käse und Äpfel. Wasser habe ich auch schon gekauft. Kannst du bitte deinen Fotoapparat und gute Schuhe mitbringen? Es soll ein bisschen regnen.',
                marks: [
                  ['Ich nehme', 'clue'],
                  ['Brot, Käse und Äpfel', 'trap'],
                  ['Wasser habe ich auch schon gekauft', 'trap'],
                  ['Kannst du bitte', 'clue'],
                  ['deinen Fotoapparat und gute Schuhe mitbringen?', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was soll die Freundin zum Ausflug mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Brot und Käse.' },
                  { key: 'b', label: 'b', text: 'Wasser.' },
                  { key: 'c', label: 'c', text: 'Einen Fotoapparat und gute Schuhe.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Personen-Verwechslungs-Falle',
                  en: '"I bring" vs. "you bring" trap',
                  ne: 'कसले के ल्याउने (म vs तिमी) को जाल',
                },
                evidence: 'Kannst du bitte deinen Fotoapparat und gute Schuhe mitbringen?',
                explain: {
                  en: 'Miriam herself ("Ich") brings bread, cheese, apples, and water. She asks her friend ("Kannst du bitte …") to bring her camera and good shoes.',
                  ne: 'मिरियम आफैँले ("Ich") रोटी, चीज, स्याउ र पानी ल्याउँछिन्। उनले साथीलाई ("Kannst du bitte …") क्यामेरा र राम्रो जुत्ता ल्याउन भनेकी छिन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LESEN — 3 Teile · 15 Aufgaben (25 min)
  // ═══════════════════════════════════════════════════════════════════════════
  lesen: {
    minutes: 25,
    parts: [
      {
        teil: 1,
        title: 'Kurze Briefe & E-Mails',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die beiden Texte und die Aufgaben 1 bis 5. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Paul wohnt seit diesem Jahr in Berlin.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'email',
            header: 'Wochenendausflug nach Heidelberg!',
            subhead: 'Text 1 · Von: Clara Weiß · An: Lakshmi Shrestha · Mittwoch, 6. Mai',
            paragraphs: [
              {
                de: 'Liebe Lakshmi,',
                marks: [],
              },
              {
                de: 'am Samstag möchte ich mit meinem Bruder Martin einen Tagesausflug nach Heidelberg machen. Kommst du mit? Wir fahren um 8 Uhr 30 mit dem Zug vom Hauptbahnhof ab. Ich habe schon ein Gruppenticket gekauft — du musst also keine Fahrkarte kaufen.',
                marks: [
                  ['mit meinem Bruder Martin', 'answer'],
                  ['mit dem Zug', 'clue'],
                  ['du musst also keine Fahrkarte kaufen', 'answer'],
                ],
              },
              {
                de: 'Mittags möchten wir in einem kleinen Café in der Altstadt essen. Danach gehen wir zum Schloss und machen Fotos. Um 19 Uhr fahren wir wieder zurück nach Frankfurt. Sag mir bitte bis Freitagabend Bescheid! Viele Grüße, Clara',
                marks: [],
              },
            ],
          },
          {
            docType: 'email',
            header: 'Grüße aus dem Hotel in Freiburg!',
            subhead: 'Text 2 · Von: Stefan Bauer · An: Tobias Lindner · Montag, 18. Mai',
            paragraphs: [
              {
                de: 'Lieber Tobias,',
                marks: [],
              },
              {
                de: 'viele Grüße aus Freiburg! Ich bin seit gestern hier im Hotel „Linde“. Das Hotel liegt sehr ruhig, nur fünf Minuten zu Fuß vom Bahnhof. Mein Zimmer ist klein, aber das Frühstück ist super und kostet nichts extra.',
                marks: [
                  ['nur fünf Minuten zu Fuß vom Bahnhof', 'answer'],
                  ['das Frühstück ist super', 'clue'],
                  ['kostet nichts extra', 'answer'],
                ],
              },
              {
                de: 'Leider hatte ich heute Morgen starke Kopfschmerzen und musste zu einem Arzt gehen. Der Arzt hat mir Tabletten gegeben. Jetzt geht es mir schon viel besser! Morgen fahre ich mit dem Bus in den Schwarzwald. Viele Grüße, dein Stefan',
                marks: [
                  ['musste zu einem Arzt gehen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Clara möchte allein nach Heidelberg fahren.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Personen-Detail-Falle',
              en: '"Alone" vs. companion trap',
              ne: 'एक्लै कि सँगै जाने जाल',
            },
            evidence: 'am Samstag möchte ich mit meinem Bruder Martin einen Tagesausflug nach Heidelberg machen.',
            explain: {
              en: 'Clara is NOT going alone — she is travelling with her brother Martin ("mit meinem Bruder Martin") and invites Lakshmi too.',
              ne: 'क्लारा एक्लै जाने होइनन् — उनी आफ्नो भाइ मार्टिनसँग ("mit meinem Bruder Martin") जाँदै छिन् र लक्ष्मीलाई पनि बोलाएकी छिन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Lakshmi braucht keine eigene Fahrkarte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Paraphrase-Falle',
              en: 'Paraphrase ("musst keine kaufen" = "braucht keine") trap',
              ne: 'उस्तै अर्थको अर्को वाक्यको जाल',
            },
            evidence: 'Ich habe schon ein Gruppenticket gekauft — du musst also keine Fahrkarte kaufen.',
            explain: {
              en: 'Clara already bought a group ticket, so Lakshmi does not have to buy a ticket ("musst also keine Fahrkarte kaufen" = "braucht keine eigene Fahrkarte").',
              ne: 'क्लाराले पहिल्यै ग्रुप टिकट किनिसकेकी छिन्, त्यसैले लक्ष्मीले छुट्टै टिकट किन्नु पर्दैन ("du musst also keine Fahrkarte kaufen")।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Das Hotel „Linde“ ist weit vom Bahnhof entfernt.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Gegenteil-Falle (weit vs. 5 Minuten)',
              en: 'Opposite distance trap',
              ne: 'टाढा र नजिकको उल्टो अर्थ जाल',
            },
            evidence: 'nur fünf Minuten zu Fuß vom Bahnhof.',
            explain: {
              en: 'The hotel is only five minutes on foot from the station ("nur fünf Minuten zu Fuß"), so it is very close, NOT far ("weit").',
              ne: 'होटल स्टेसनबाट हिँडेर जम्मा ५ मिनेट टाढा छ ("nur fünf Minuten zu Fuß"), त्यसैले यो धेरै नजिक छ, टाढा ("weit") होइन।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Stefan muss im Hotel für das Frühstück extra bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle (nichts extra)',
              en: '"Costs nothing extra" negation trap',
              ne: '"nichts extra" नकारको जाल',
            },
            evidence: 'aber das Frühstück ist super und kostet nichts extra.',
            explain: {
              en: 'Breakfast is included in the hotel price and costs nothing extra ("kostet nichts extra"). Watch out for the small word "nichts"!',
              ne: 'होटलमा ब्रेकफास्टको छुट्टै पैसा लाग्दैन ("kostet nichts extra")। सानो शब्द "nichts" नछुटाउनुहोस्!',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Stefan war in Freiburg beim Arzt.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zeitform-Paraphrase-Falle',
              en: 'Past-tense paraphrase trap',
              ne: 'भूतकालको वाक्य मिलान जाल',
            },
            evidence: 'Leider hatte ich heute Morgen starke Kopfschmerzen und musste zu einem Arzt gehen.',
            explain: {
              en: 'He had bad headaches in Freiburg this morning, had to see a doctor ("musste zu einem Arzt gehen"), and got tablets from him.',
              ne: 'आज बिहान उनलाई फ्राइबुर्गमा कडा टाउको दुखेर डाक्टरकहाँ जानुपर्‍यो ("musste zu einem Arzt gehen") र डाक्टरले औषधि दिए।',
            },
          },
        ],
      },
      {
        teil: 2,
        title: 'Webseiten & Anzeigen',
        suggestedMin: 8,
        directionsDe: 'Lesen Sie die Aufgaben 6 bis 10 und die Webseiten (a und b). Welche Webseite passt? Kreuzen Sie an: a oder b.',
        beispiel: {
          num: '0',
          format: 'mc2',
          prompt: 'Sie möchten am Sonntag in Berlin frühstücken. Welche Webseite passt?',
          options: [
            { key: 'a', label: 'a', text: '0a · www.baeckerei-montag.de' },
            { key: 'b', label: 'b', text: '0b · www.cafe-sonntag-berlin.de' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Webseiten & Hinweise',
            cards: [
              {
                key: '1a',
                title: 'www.pension-muenchen-sued.de',
                meta: 'Aufgabe 6 · Webseite a',
                de: 'Pension München-Süd: Ruhige Einzel- und Doppelzimmer ab 58 Euro pro Nacht. Nur Übernachtung — kein Frühstück im Haus! Bäckerei 10 Minuten entfernt.',
                marks: [
                  ['ab 58 Euro pro Nacht', 'trap'],
                  ['kein Frühstück im Haus!', 'trap'],
                ],
              },
              {
                key: '1b',
                title: 'www.hotel-stern-muenchen.de',
                meta: 'Aufgabe 6 · Webseite b',
                de: 'Hotel Stern am Bahnhof München: Zimmer ab 62 Euro pro Nacht, Frühstück und WLAN inklusive! Ideal für eine Nacht oder ein kurzes Wochenende.',
                marks: [
                  ['Zimmer ab 62 Euro pro Nacht', 'clue'],
                  ['Frühstück und WLAN inklusive!', 'answer'],
                ],
              },
              {
                key: '2a',
                title: 'www.bahnhofsmarkt-express.de',
                meta: 'Aufgabe 7 · Webseite a',
                de: 'Bahnhofsmarkt Express im Hauptbahnhof: Brot, Milch, Obst, Getränke und Snacks. Jeden Tag geöffnet von 6 bis 23 Uhr — auch am Sonntag!',
                marks: [
                  ['im Hauptbahnhof', 'clue'],
                  ['Jeden Tag geöffnet von 6 bis 23 Uhr', 'answer'],
                ],
              },
              {
                key: '2b',
                title: 'www.bio-supermarkt-stadt.de',
                meta: 'Aufgabe 7 · Webseite b',
                de: 'Bio-Supermarkt in der Stadtmitte: Frisches Gemüse, Käse und Brot aus der Region. Öffnungszeiten: Montag bis Samstag 8 bis 20 Uhr. Sonntag geschlossen.',
                marks: [
                  ['in der Stadtmitte', 'trap'],
                  ['8 bis 20 Uhr', 'trap'],
                ],
              },
              {
                key: '3a',
                title: 'www.hausarzt-mitte.de',
                meta: 'Aufgabe 8 · Webseite a',
                de: 'Hausarztpraxis Dr. Wagner: Sprechzeiten Montag bis Freitag 8 bis 17 Uhr. Am Samstag und Sonntag ist die Praxis geschlossen. Termine telefonisch buchen.',
                marks: [
                  ['Montag bis Freitag', 'clue'],
                  ['Am Samstag und Sonntag ist die Praxis geschlossen', 'trap'],
                ],
              },
              {
                key: '3b',
                title: 'www.praxis-wochenende.de',
                meta: 'Aufgabe 8 · Webseite b',
                de: 'Ärztlicher Dienst am Hauptbahnhof: Hilfe bei Fieber, Husten und Schmerzen. Geöffnet Samstag und Sonntag von 9 bis 18 Uhr — ohne Termin!',
                marks: [
                  ['Ärztlicher Dienst', 'clue'],
                  ['Geöffnet Samstag und Sonntag von 9 bis 18 Uhr', 'answer'],
                ],
              },
              {
                key: '4a',
                title: 'www.bahn-reisen-ticket.de',
                meta: 'Aufgabe 9 · Webseite a',
                de: 'Günstige Zugtickets für ganz Deutschland! Wochenend-Tickets ab 29 Euro direkt online kaufen und auf dem Handy zeigen. Alle Abfahrtszeiten auf einen Blick.',
                marks: [
                  ['Günstige Zugtickets', 'clue'],
                  ['Wochenend-Tickets ab 29 Euro direkt online kaufen', 'answer'],
                ],
              },
              {
                key: '4b',
                title: 'www.bahnhof-museum.de',
                meta: 'Aufgabe 9 · Webseite b',
                de: 'Alte Züge und Geschichte der Eisenbahn! Besuchen Sie unser Museum am Alten Bahnhof. Eintritt 7 Euro, geöffnet Dienstag bis Sonntag 10 bis 17 Uhr. Keine Fahrkarten!',
                marks: [
                  ['Alte Züge', 'trap'],
                  ['Keine Fahrkarten!', 'trap'],
                ],
              },
              {
                key: '5a',
                title: 'www.kaffee-shop-online.de',
                meta: 'Aufgabe 10 · Webseite a',
                de: 'Kaffee-Shop Online: Bestellen Sie Kaffeebohnen, Tee und Kaffeemaschinen günstig im Internet. Lieferung in zwei Tagen nach Hause. Kein Verkauf vor Ort.',
                marks: [
                  ['Kaffeebohnen, Tee', 'trap'],
                  ['Kein Verkauf vor Ort', 'trap'],
                ],
              },
              {
                key: '5b',
                title: 'www.cafe-blume.de',
                meta: 'Aufgabe 10 · Webseite b',
                de: 'Café Blume im Park: Frischer Kaffee, Tee und hausgemachter Kuchen! Täglich von 10 bis 19 Uhr geöffnet. Bei schönem Wetter sitzen Sie gemütlich draußen.',
                marks: [
                  ['Frischer Kaffee, Tee und hausgemachter Kuchen!', 'answer'],
                  ['Täglich von 10 bis 19 Uhr geöffnet', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc2',
            prompt: 'Sie suchen ein günstiges Hotel in München mit Frühstück für eine Nacht. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '1a · www.pension-muenchen-sued.de' },
              { key: 'b', label: 'b', text: '1b · www.hotel-stern-muenchen.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Preis-vs.-Bedingung-Falle',
              en: 'Cheaper price missing breakfast trap',
              ne: 'सस्तो मूल्य तर ब्रेकफास्ट नहुने जाल',
            },
            evidence: 'Zimmer ab 62 Euro pro Nacht, Frühstück und WLAN inklusive!',
            explain: {
              en: 'Card 1a is slightly cheaper (58 €), but it explicitly has NO breakfast ("kein Frühstück im Haus!"). Card 1b includes breakfast and fits a one-night stay.',
              ne: '१a अलि सस्तो (५८ युरो) देखिए पनि त्यहाँ ब्रेकफास्ट छैन ("kein Frühstück im Haus!")। १b मा ब्रेकफास्ट र वाइफाइ दुवै सँगै छ।',
            },
          },
          {
            num: 7,
            format: 'mc2',
            prompt: 'Sie kommen um 21 Uhr am Hauptbahnhof an und möchten noch Lebensmittel kaufen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '2a · www.bahnhofsmarkt-express.de' },
              { key: 'b', label: 'b', text: '2b · www.bio-supermarkt-stadt.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Öffnungszeiten-Falle',
              en: 'Closing-time trap (20:00 vs. 23:00)',
              ne: 'पसल बन्द हुने समयको जाल (२० vs २३ बजे)',
            },
            evidence: 'Jeden Tag geöffnet von 6 bis 23 Uhr — auch am Sonntag!',
            explain: {
              en: 'The organic supermarket (2b) closes at 20:00, before you arrive at 21:00. The station market (2a) is right inside the main station and stays open until 23:00.',
              ne: 'बायो सुपरमार्केट (२b) २० बजे नै बन्द हुन्छ, तपाईं २१ बजे पुग्नुहुन्छ। स्टेसनको पसल (२a) मुख्य स्टेसनभित्रै छ र २३ बजेसम्म खुल्छ।',
            },
          },
          {
            num: 8,
            format: 'mc2',
            prompt: 'Sie sind am Samstag krank und suchen einen Arzt. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '3a · www.hausarzt-mitte.de' },
              { key: 'b', label: 'b', text: '3b · www.praxis-wochenende.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wochentag-Geschlossen-Falle',
              en: 'Closed-on-Saturday trap',
              ne: 'शनिबार बन्द हुने जाल',
            },
            evidence: 'Geöffnet Samstag und Sonntag von 9 bis 18 Uhr — ohne Termin!',
            explain: {
              en: 'Dr. Wagner (3a) is closed on Saturday and Sunday ("geschlossen"). The medical service in 3b is open Saturday and Sunday 9:00–18:00 without an appointment.',
              ne: 'डा. वाग्नरको क्लिनिक (३a) शनिबार र आइतबार बन्द छ ("geschlossen")। ३b को मेडिकल सेवा शनिबार–आइतबार ९ देखि १८ बजेसम्म खुलै छ।',
            },
          },
          {
            num: 9,
            format: 'mc2',
            prompt: 'Sie möchten eine günstige Zugfahrkarte für das Wochenende im Internet kaufen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '4a · www.bahn-reisen-ticket.de' },
              { key: 'b', label: 'b', text: '4b · www.bahnhof-museum.de' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Themen-Falle (Zugticket vs. Museum)',
              en: 'Topic word trap (train tickets vs. railway museum)',
              ne: 'शब्द मिल्ने जाल (रेल टिकट vs रेल सङ्ग्रहालय)',
            },
            evidence: 'Wochenend-Tickets ab 29 Euro direkt online kaufen und auf dem Handy zeigen.',
            explain: {
              en: 'Card 4b is a railway museum ("Keine Fahrkarten!"). Card 4a sells weekend train tickets starting at 29 € directly online.',
              ne: '४b त रेलको सङ्ग्रहालय मात्र हो ("Keine Fahrkarten!")। ४a मा अनलाइनबाटै २९ युरोदेखिको शनिबार–आइतबारको रेल टिकट किन्न मिल्छ।',
            },
          },
          {
            num: 10,
            format: 'mc2',
            prompt: 'Sie möchten am Nachmittag in einem Café Kaffee trinken und Kuchen essen. Welche Webseite passt?',
            options: [
              { key: 'a', label: 'a', text: '5a · www.kaffee-shop-online.de' },
              { key: 'b', label: 'b', text: '5b · www.cafe-blume.de' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kategorie-Falle (Online-Shop vs. Café)',
              en: 'Online store vs. real café trap',
              ne: 'अनलाइन पसल र वास्तविक क्याफेको जाल',
            },
            evidence: 'Café Blume im Park: Frischer Kaffee, Tee und hausgemachter Kuchen! Täglich von 10 bis 19 Uhr geöffnet.',
            explain: {
              en: 'Card 5a only delivers coffee beans and machines online ("Kein Verkauf vor Ort"). Card 5b is a real café serving fresh coffee and cake until 19:00.',
              ne: '५a अनलाइनबाट कफीको दाना र मेसिन बेच्ने पसल मात्र हो। ५b साँच्चिकै क्याफे हो जहाँ बेलुका १९ बजेसम्म ताजा कफी र केक पाइन्छ।',
            },
          },
        ],
      },
      {
        teil: 3,
        title: 'Schilder & Hinweise',
        suggestedMin: 9,
        directionsDe: 'Lesen Sie die fünf Schilder (11 bis 15) und die Aufgaben. Kreuzen Sie an: Richtig oder Falsch.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Im Bus darf man nicht rauchen.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Schilder im Alltag',
            cards: [
              {
                key: '11',
                title: 'Am Bahnhof · Fahrkartenautomat',
                de: 'ACHTUNG! An diesem Automaten können Sie heute leider nicht mit Karte bezahlen. Bitte bezahlen Sie bar mit Münzen oder Scheinen — oder kaufen Sie Ihr Ticket am Schalter in der Halle.',
                marks: [
                  ['leider nicht mit Karte bezahlen', 'answer'],
                  ['bar mit Münzen oder Scheinen', 'clue'],
                ],
              },
              {
                key: '12',
                title: 'Im Hotel · Hinweis an der Tür',
                de: 'Liebe Gäste! Frühstück gibt es von Montag bis Freitag von 6 Uhr 30 bis 10 Uhr. Am Samstag und Sonntag können Sie bis 11 Uhr frühstücken. Bitte geben Sie den Zimmerschlüssel bis 11 Uhr 30 an der Rezeption ab.',
                marks: [
                  ['Montag bis Freitag von 6 Uhr 30 bis 10 Uhr', 'trap'],
                  ['Am Samstag und Sonntag können Sie bis 11 Uhr frühstücken', 'answer'],
                ],
              },
              {
                key: '13',
                title: 'Im Supermarkt · Kasse 3',
                de: 'Schnellkasse! Hier können Sie nur bezahlen, wenn Sie maximal 10 Artikel kaufen. Bitte zahlen Sie an dieser Kasse nur mit Karte. Mit Bargeld gehen Sie bitte zu Kasse 1 oder 2.',
                marks: [
                  ['an dieser Kasse nur mit Karte', 'clue'],
                  ['Mit Bargeld gehen Sie bitte zu Kasse 1 oder 2', 'answer'],
                ],
              },
              {
                key: '14',
                title: 'Arztpraxis Dr. Braun · Schild an der Tür',
                de: 'Unsere Praxis macht Urlaub! Vom 4. bis 15. August bleibt die Praxis geschlossen. Ab Montag, dem 18. August, sind wir ab 8 Uhr wieder für Sie da. In dringenden Fällen gehen Sie bitte zu Dr. Richter, Marktplatz 5.',
                marks: [
                  ['Vom 4. bis 15. August bleibt die Praxis geschlossen', 'answer'],
                  ['Ab Montag, dem 18. August', 'clue'],
                ],
              },
              {
                key: '15',
                title: 'Im Café „Morgenrot“ · Schild auf dem Tisch',
                de: 'Willkommen! Unser WLAN ist für alle Gäste kostenlos. Das Passwort steht auf Ihrer Rechnung. Bitte bestellen Sie Kaffee und Kuchen direkt an der Theke — wir bringen alles an Ihren Tisch.',
                marks: [
                  ['Unser WLAN ist für alle Gäste kostenlos', 'answer'],
                  ['auf Ihrer Rechnung', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'rf',
            prompt: 'An diesem Automaten kann man heute mit Kreditkarte bezahlen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle (nicht mit Karte)',
              en: 'Card-payment negation trap',
              ne: 'कार्ड नचल्ने नकार जाल',
            },
            evidence: 'An diesem Automaten können Sie heute leider nicht mit Karte bezahlen.',
            explain: {
              en: 'Card payment is out of order at this machine today ("nicht mit Karte bezahlen") — you must pay cash or go to the ticket counter.',
              ne: 'यो मेसिनमा आज कार्ड चल्दैन ("nicht mit Karte bezahlen") — नगद तिर्नुपर्छ वा काउन्टरमा जानुपर्छ।',
            },
          },
          {
            num: 12,
            format: 'rf',
            prompt: 'Am Sonntag kann man im Hotel um 10 Uhr 30 frühstücken.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Wochentag-vs.-Wochenend-Zeit-Falle',
              en: 'Weekday vs. weekend hours trap',
              ne: 'सामान्य बार र शनिबार–आइतबार समयको जाल',
            },
            evidence: 'Am Samstag und Sonntag können Sie bis 11 Uhr frühstücken.',
            explain: {
              en: 'Breakfast ends at 10:00 only on Monday–Friday. On Saturday and Sunday it runs until 11:00, so 10:30 on Sunday is fine!',
              ne: 'सोमबारदेखि शुक्रबार मात्र १० बजेसम्म हो। शनिबार र आइतबार ११ बजेसम्म ब्रेकफास्ट पाइन्छ, त्यसैले आइतबार १०:३० मा मिल्छ!',
            },
          },
          {
            num: 13,
            format: 'rf',
            prompt: 'Wer mit Bargeld bezahlen möchte, muss zu Kasse 1 oder 2 gehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Kassen-Regel-Falle',
              en: 'Card-only vs. cash lane trap',
              ne: 'कार्ड र नगद काउन्टर छुट्याउने जाल',
            },
            evidence: 'Mit Bargeld gehen Sie bitte zu Kasse 1 oder 2.',
            explain: {
              en: 'Express checkout 3 accepts cards only ("nur mit Karte"). Anyone paying cash ("mit Bargeld") must go to checkout 1 or 2.',
              ne: 'काउन्टर ३ मा कार्ड मात्र चल्छ ("nur mit Karte")। नगद तिर्ने ग्राहक काउन्टर १ वा २ मा जानुपर्छ।',
            },
          },
          {
            num: 14,
            format: 'rf',
            prompt: 'Am 12. August kann man zu Dr. Braun gehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Datumsbereich-Falle',
              en: 'Date-range check trap',
              ne: 'मिति दायरा जाँच्ने जाल',
            },
            evidence: 'Vom 4. bis 15. August bleibt die Praxis geschlossen.',
            explain: {
              en: '12 August falls right inside the holiday range (4 to 15 August), when Dr. Braun’s office is closed ("geschlossen").',
              ne: '१२ अगस्ट बिदाको मिति (४ देखि १५ अगस्ट) भित्रै पर्छ, त्यसैले त्यस दिन डा. ब्राउनको क्लिनिक बन्द ("geschlossen") हुन्छ।',
            },
          },
          {
            num: 15,
            format: 'rf',
            prompt: 'Die Gäste bezahlen nichts für das WLAN im Café.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Paraphrase- & Wort-„Rechnung“-Falle',
              en: '"Kostenlos" = pay nothing + "Rechnung" distractor trap',
              ne: '"kostenlos" को अर्थ र "Rechnung" शब्दको जाल',
            },
            evidence: 'Unser WLAN ist für alle Gäste kostenlos.',
            explain: {
              en: '"Kostenlos" means free of charge ("bezahlen nichts"). The word "Rechnung" (receipt) only tells you where the password is printed.',
              ne: '"kostenlos" भनेको निःशुल्क ("bezahlen nichts") हो। "Rechnung" (बिल) त पासवर्ड कहाँ लेखिएको छ भनेर बताउन मात्र आएको हो।',
            },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SCHREIBEN — 2 Teile (20 min · Teil 1: Formular · Teil 2: Kurze Mitteilung)
  // ═══════════════════════════════════════════════════════════════════════════
  schreiben: {
    minutes: 20,
    parts: [
      {
        teil: 1,
        taskType: 'form',
        title: 'Formular ausfüllen',
        suggestedMin: 8,
        pointsLabel: '5 Punkte',
        directionsDe: 'Lesen Sie den Text und ergänzen Sie die fünf fehlenden Informationen im Formular.',
        scenario: {
          de: 'Ihre Freundin Lakshmi Shrestha (20 Jahre alt) kommt aus Kathmandu in Nepal und wohnt jetzt in Frankfurt, in der Bahnhofstraße 19. Sie möchte am Wochenende mit einer Freundin eine Reise nach Salzburg machen. Zuerst wollte sie am 14. Mai fahren, aber sie hat am Donnerstag noch Unterricht. Deshalb kommt sie erst am 15. Mai im Hotel „Alpenblick“ an und bleibt bis zum 17. Mai. Lakshmi möchte ein Doppelzimmer mit Frühstück, aber ohne Parkplatz, weil sie mit dem Zug fährt. Sie bezahlt nicht bar, sondern mit Karte. Helfen Sie Ihrer Freundin und tragen Sie die fünf fehlenden Informationen in das Formular ein.',
          marks: [
            ['20 Jahre alt', 'trap'],
            ['aus Kathmandu', 'trap'],
            ['wohnt jetzt in Frankfurt', 'answer'],
            ['mit einer Freundin', 'answer'],
            ['am 14. Mai', 'trap'],
            ['erst am 15. Mai', 'answer'],
            ['bis zum 17. Mai', 'trap'],
            ['ein Doppelzimmer', 'answer'],
            ['nicht bar', 'trap'],
            ['mit Karte', 'answer'],
          ],
        },
        formTitle: 'Hotel „Alpenblick“ Salzburg — Zimmerbuchung',
        givenRows: [
          { num: '0', label: 'Familienname, Vorname', value: 'Shrestha, Lakshmi' },
          { num: '0', label: 'Heimatland', value: 'Nepal' },
        ],
        fields: [
          {
            num: 1,
            label: 'Wohnort',
            kind: 'text',
            answer: 'Frankfurt',
            accepted: ['Frankfurt', 'Frankfurt am Main'],
            why: {
              en: 'Kathmandu is where she comes from and Salzburg is her trip destination; her current city ("wohnt jetzt in") is Frankfurt.',
              ne: 'काठमाडौँ उनको जन्म सहर हो र साल्जबुर्ग घुम्न जाने ठाउँ हो; अहिले बस्ने सहर ("wohnt jetzt in") फ्र्याङ्कफर्ट हो।',
            },
          },
          {
            num: 2,
            label: 'Anzahl der Personen',
            kind: 'text',
            answer: '2',
            accepted: ['2', 'zwei', '2 Personen', 'zwei Personen'],
            why: {
              en: 'Count Lakshmi plus one friend ("mit einer Freundin") = 2 people. Do not write 1 or her age (20).',
              ne: 'लक्ष्मी र उनकी एक साथी ("mit einer Freundin") गरेर जम्मा २ जना हुन्छन्। १ वा उनको उमेर (२०) नलेख्नुहोस्।',
            },
          },
          {
            num: 3,
            label: 'Anreise (Datum)',
            kind: 'text',
            answer: '15. Mai',
            accepted: ['15. Mai', '15.05.', '15.05', '15.5.', '15.5', '15 Mai'],
            why: {
              en: 'She still has class on 14 May, so her arrival ("kommt sie erst am 15. Mai … an") is 15 May — not 14 May or her checkout on 17 May.',
              ne: '१४ मे मा उनको कक्षा छ, त्यसैले होटल पुग्ने मिति १५ मे ("erst am 15. Mai … an") हो — १४ मे वा फर्किने १७ मे होइन।',
            },
          },
          {
            num: 4,
            label: 'Zimmertyp',
            kind: 'choice',
            choices: ['Einzelzimmer', 'Doppelzimmer'],
            answer: 'Doppelzimmer',
            accepted: ['Doppelzimmer'],
            why: {
              en: 'The text states clearly: "Lakshmi möchte ein Doppelzimmer mit Frühstück."',
              ne: 'पाठमा स्पष्ट लेखिएको छ: "Lakshmi möchte ein Doppelzimmer mit Frühstück."।',
            },
          },
          {
            num: 5,
            label: 'Zahlungsart',
            kind: 'choice',
            choices: ['Bar', 'Karte'],
            answer: 'Karte',
            accepted: ['Karte'],
            why: {
              en: 'Watch the negation: "Sie bezahlt nicht bar, sondern mit Karte." Tick Karte, never Bar.',
              ne: 'नकार शब्द हेर्नुहोस्: "nicht bar, sondern mit Karte" — त्यसैले Karte मा चिन्ह लगाउनुहोस्।',
            },
          },
        ],
      },
      {
        teil: 2,
        taskType: 'message',
        title: 'Kurze Mitteilung',
        suggestedMin: 12,
        targetWords: 30,
        minWordsKillSwitch: 15,
        pointsLabel: '10 Punkte',
        register: 'du',
        directionsDe: 'Sie möchten am nächsten Wochenende mit Ihrem Freund Markus einen Ausflug machen. Schreiben Sie eine kurze E-Mail an Markus. Schreiben Sie zu jedem Punkt ein bis zwei Sätze (ca. 30 Wörter). Vergessen Sie Anrede und Gruß nicht.',
        bullets: [
          {
            de: 'Wohin möchten Sie fahren und wann?',
            en: 'Where do you want to go and when?',
            ne: 'तपाईं कहाँ जान चाहनुहुन्छ र कहिले?',
          },
          {
            de: 'Wie fahren Sie dorthin? (Zug, Bus oder Auto?)',
            en: 'How will you travel there? (train, bus, or car?)',
            ne: 'त्यहाँ कसरी जाने हो? (रेल, बस कि गाडी?)',
          },
          {
            de: 'Wo und wann treffen Sie sich?',
            en: 'Where and when will you meet?',
            ne: 'कहाँ र कति बजे भेट्ने हो?',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt · alle 3 Punkte (9 Punkte)',
            en: 'Cover every part of all 3 bullets (destination + day, transport, meeting place + time). Leaving out even one half costs points.',
            ne: 'तीनै बुँदाका सबै भाग लेख्नुहोस् (ठाउँ + दिन, सवारीसाधन, भेट्ने ठाउँ + समय)। एउटा सानो भाग छुटे पनि अंक घट्छ।',
          },
          {
            criterion: 'Anrede & Gruß · du-Form (1 Punkt)',
            en: 'Markus is your friend, so use an informal greeting ("Lieber Markus,") and closing ("Viele Grüße" + first name).',
            ne: 'मार्कुस तपाईंको साथी हुन्, त्यसैले अनौपचारिक सुरुवात ("Lieber Markus,") र अन्त्य ("Viele Grüße" + पहिलो नाम) लेख्नुहोस्।',
          },
          {
            criterion: 'Verständlichkeit & Satzbau (~30 Wörter)',
            en: 'Keep sentences short with the verb in position 2 (or position 1 for questions), capitalize nouns, and stay near 30 words.',
            ne: 'वाक्य छोटा राख्नुहोस्, सामान्य वाक्यमा क्रिया दोस्रो स्थानमा राख्नुहोस्, सबै नाम ठूलो अक्षरमा लेख्नुहोस् र करिब ३० शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Lieber Markus,\n\nam Samstag möchte ich gern einen Ausflug nach Heidelberg machen. Wir fahren am besten mit dem Zug, das ist schnell und günstig. Treffen wir uns um 9 Uhr am Hauptbahnhof vor dem Café?\n\nViele Grüße\nLakshmi',
          marks: [
            ['Lieber Markus,', 'clue'],
            ['am Samstag möchte ich gern einen Ausflug nach Heidelberg machen.', 'answer'],
            ['mit dem Zug', 'answer'],
            ['Treffen wir uns um 9 Uhr am Hauptbahnhof vor dem Café?', 'answer'],
            ['Viele Grüße', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10: Natural informal greeting and closing for a friend ("du"), clear day + destination (Saturday, Heidelberg), clear transport (train), exact meeting time + place (9:00 at the main station in front of the café), and clean A1 word order (~33 body words).',
            ne: 'पूरा १०/१०: साथीलाई मिल्ने अनौपचारिक सुरु र अन्त्य, स्पष्ट दिन र ठाउँ (शनिबार, हाइडेलबर्ग), सवारीसाधन (रेल), अनि भेट्ने समय र ठाउँ (९ बजे मुख्य स्टेसनको क्याफेअगाडि) सबै समेटिएको सफा A1 इमेल।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Markus,\n\nich möchte nach Heidelberg fahren. Wir fahren mit dem Zug. Wir treffen uns am Bahnhof.\n\nMit freundlichen Grüßen\nLakshmi',
          marks: [
            ['Sehr geehrter Markus,', 'trap'],
            ['nach Heidelberg fahren.', 'clue'],
            ['mit dem Zug.', 'answer'],
            ['am Bahnhof.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10: Uses stiff formal greeting and closing for a close friend, forgets WHEN to go in bullet 1, forgets the meeting TIME in bullet 3, and stays barely above the minimum word floor.',
            ne: '६,५/१० मा झर्छ: साथीलाई औपचारिक "Sehr geehrter" र "Mit freundlichen Grüßen" लेख्यो, बुँदा १ मा कहिले जाने छुट्टायो, बुँदा ३ मा भेट्ने समय लेखेन र पाठ धेरै छोटो भयो।',
          },
        },
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SPRECHEN — 3 Teile (prepMin: 0 · T1: Intro · T2: Word Cards · T3: Requests)
  // ═══════════════════════════════════════════════════════════════════════════
  sprechen: {
    prepMin: 0,
    parts: [
      {
        teil: 1,
        title: 'Sich vorstellen',
        cardType: 'intro',
        prepMin: 0,
        speakMin: 3,
        modeLabel: {
          en: 'Self-intro & spelling',
          ne: 'परिचय र हिज्जे',
        },
        directionsDe: 'Stellen Sie sich kurz vor. Danach bittet die Prüferin oder der Prüfer Sie, Ihren Namen zu buchstabieren und eine Nummer zu nennen.',
        promptTitle: 'Stichwörter: Sich vorstellen, Buchstabieren & Zahlen',
        cards: [
          {
            head: 'Name · Alter · Land · Wohnort',
            prompt: 'Name? · Alter? · Land? · Wohnort?',
            cue: 'Ich heiße … / Ich bin … Jahre alt. / Ich komme aus … / Ich wohne in …',
          },
          {
            head: 'Sprachen · Beruf · Hobby',
            prompt: 'Sprachen? · Beruf? · Hobby?',
            cue: 'Ich spreche … / Ich bin … / In meiner Freizeit …',
          },
          {
            head: 'Buchstabieren',
            prompt: 'Wie schreibt man Ihren Familiennamen?',
            cue: 'S, H, R, E, S, T, H, A',
          },
          {
            head: 'Telefonnummer',
            prompt: 'Wie ist Ihre Telefonnummer?',
            cue: 'null, eins, sieben, vier …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha. Können Sie bitte Ihren Familiennamen buchstabieren?',
            en: 'Thank you, Ms. Shrestha. Could you please spell your surname?',
            ne: 'धन्यवाद, श्रेष्ठ जी। कृपया तपाईंको थर अक्षर-अक्षर गरेर भन्नुहोस् त?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Und wie ist Ihre Telefonnummer, bitte?',
            en: 'And what is your phone number, please?',
            ne: 'अनि तपाईंको फोन नम्बर के हो, कृपया?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Guten Tag! Ich heiße Lakshmi Shrestha und bin 20 Jahre alt. Ich komme aus Nepal und wohne in Kathmandu. Ich spreche Nepali, Englisch und ein bisschen Deutsch. Ich bin Studentin. In meiner Freizeit reise ich gern und gehe gern ins Café.',
            marks: [
              ['Ich heiße Lakshmi Shrestha', 'answer'],
              ['20 Jahre alt', 'answer'],
              ['aus Nepal', 'answer'],
              ['in Kathmandu', 'answer'],
              ['Nepali, Englisch und ein bisschen Deutsch', 'answer'],
              ['Studentin', 'answer'],
              ['reise ich gern', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Können Sie bitte Ihren Familiennamen buchstabieren und mir Ihre Telefonnummer sagen?',
            marks: [
              ['Familiennamen buchstabieren', 'clue'],
              ['Telefonnummer', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, gern! Mein Familienname ist S, H, R, E, S, T, H, A. Und meine Nummer ist null, eins, sieben, vier, drei, neun, zwei, sechs, fünf, acht.',
            marks: [
              ['S, H, R, E, S, T, H, A', 'answer'],
              ['null, eins, sieben, vier, drei, neun, zwei, sechs, fünf, acht', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wunderbar, alles klar! Vielen Dank, Frau Shrestha.',
            marks: [],
          },
        ],
        examinerWatch: {
          en: 'Speak calmly and hit all seven cues in short sentences. Pause briefly between letters when spelling and say phone numbers one digit at a time so E/I and reversed two-digit numbers cannot trip you up.',
          ne: 'हडबड नगरी छोटा वाक्यमा सातै बुँदा भन्नुहोस्। हिज्जे गर्दा हरेक अक्षरबीच हल्का रोकिनुहोस् र फोन नम्बर एक-एक अङ्क गरेर भन्नुहोस् — E/I वा दुई-अङ्के संख्या बिग्रने डर हुँदैन।',
        },
      },
      {
        teil: 2,
        title: 'Um Informationen bitten',
        cardType: 'word-cards',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Word cards Q&A',
          ne: 'शब्द कार्ड प्रश्नोत्तर',
        },
        directionsDe: 'Ziehen Sie eine Wortkarte zum Thema „Reisen & Alltag“. Stellen Sie Ihrer Partnerin oder Ihrem Partner eine Frage und antworten Sie auf ihre oder seine Frage.',
        promptTitle: 'Themenkarten: Reisen & Alltag',
        cards: [
          {
            head: 'Thema: Reisen',
            prompt: 'Zug',
            cue: 'Fahren Sie gern mit dem Zug?',
          },
          {
            head: 'Thema: Reisen',
            prompt: 'Hotel',
            cue: 'Schlafen Sie im Urlaub gern im Hotel?',
          },
          {
            head: 'Thema: Alltag',
            prompt: 'Café',
            cue: 'Gehen Sie oft ins Café?',
          },
          {
            head: 'Thema: Alltag',
            prompt: 'Supermarkt',
            cue: 'Wann gehen Sie in den Supermarkt?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Wann gehen Sie meistens in den Supermarkt?',
            en: 'When do you usually go to the supermarket?',
            ne: 'तपाईं प्रायः कति बेला सुपरमार्केट जानुहुन्छ?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Schlafen Sie auf einer Reise lieber im Hotel oder bei Freunden?',
            en: 'On a trip, do you prefer to sleep in a hotel or at friends’?',
            ne: 'यात्रामा जाँदा तपाईं होटलमा बस्न रुचाउनुहुन्छ कि साथीको घरमा?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Fahren Sie am Wochenende gern mit dem Zug?',
            marks: [
              ['Fahren Sie', 'clue'],
              ['mit dem Zug?', 'answer'],
            ],
          },
          {
            speaker: 'Daniel',
            gender: 'male',
            de: 'Ja, sehr gern! Im Zug kann ich bequem sitzen und ein Buch lesen.',
            marks: [
              ['Ja, sehr gern!', 'clue'],
              ['bequem sitzen und ein Buch lesen', 'answer'],
            ],
          },
          {
            speaker: 'Daniel',
            gender: 'male',
            de: 'Und wann gehen Sie meistens in den Supermarkt?',
            marks: [
              ['wann', 'clue'],
              ['in den Supermarkt?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich gehe meistens am Samstagvormittag in den Supermarkt und kaufe frisches Obst und Gemüse ein.',
            marks: [
              ['am Samstagvormittag', 'answer'],
              ['frisches Obst und Gemüse', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Your question must clearly include the card word AND match the theme on top. Always answer your partner in a full sentence ("Ich gehe meistens am Samstag…") instead of a single word.',
          ne: 'तपाईंको प्रश्नमा कार्डको शब्द र माथिको विषय दुवै मिल्नुपर्छ। साथीको प्रश्नमा एउटै शब्द मात्र नभई पूरा वाक्यमा ("Ich gehe meistens am Samstag…") जवाफ दिनुहोस्।',
        },
      },
      {
        teil: 3,
        title: 'Bitten formulieren',
        cardType: 'picture-cards',
        prepMin: 0,
        speakMin: 6,
        modeLabel: {
          en: 'Polite requests',
          ne: 'विनम्र अनुरोध',
        },
        directionsDe: 'Ziehen Sie eine Karte. Formulieren Sie eine höfliche Bitte für Ihre Partnerin oder Ihren Partner und reagieren Sie auf ihre oder seine Bitte.',
        promptTitle: 'Alltagskarten: Höfliche Bitten auf Reisen & im Café',
        cards: [
          {
            head: 'Karte 1 · Speisekarte',
            prompt: '[Bild: Eine Speisekarte im Café]',
            cue: 'Geben Sie mir bitte die Speisekarte?',
          },
          {
            head: 'Karte 2 · Koffer',
            prompt: '[Bild: Ein schwerer Koffer am Bahnhof]',
            cue: 'Können Sie mir bitte mit dem Koffer helfen?',
          },
          {
            head: 'Karte 3 · Fahrplan',
            prompt: '[Bild: Ein Zugfahrplan am Bahnsteig]',
            cue: 'Können Sie mir bitte sagen, wann der Zug fährt?',
          },
          {
            head: 'Karte 4 · Rechnung',
            prompt: '[Bild: Eine Rechnung auf dem Tisch im Café]',
            cue: 'Kann ich bitte bezahlen? Die Rechnung, bitte.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Entschuldigung, mein Koffer ist sehr schwer. Können Sie mir bitte kurz helfen?',
            en: 'Excuse me, my suitcase is very heavy. Could you please help me for a moment?',
            ne: 'माफ गर्नुहोस्, मेरो सुटकेस धेरै गह्रौँ छ। कृपया एकछिन मद्दत गर्न सक्नुहुन्छ?',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Entschuldigung, können Sie mir bitte sagen, von welchem Gleis der Zug fährt?',
            en: 'Excuse me, could you please tell me which platform the train leaves from?',
            ne: 'माफ गर्नुहोस्, रेल कुन प्लेटफर्मबाट छुट्छ भनिदिन सक्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Entschuldigung, geben Sie mir bitte die Speisekarte?',
            marks: [
              ['geben Sie mir bitte', 'clue'],
              ['die Speisekarte?', 'answer'],
            ],
          },
          {
            speaker: 'Daniel',
            gender: 'male',
            de: 'Ja, natürlich! Hier, bitte schön.',
            marks: [
              ['Ja, natürlich!', 'clue'],
              ['Hier, bitte schön.', 'answer'],
            ],
          },
          {
            speaker: 'Daniel',
            gender: 'male',
            de: 'Entschuldigung, mein Koffer ist sehr schwer. Können Sie mir bitte kurz helfen?',
            marks: [
              ['Können Sie mir bitte', 'clue'],
              ['kurz helfen?', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, sehr gern! Kein Problem, ich helfe Ihnen sofort.',
            marks: [
              ['Ja, sehr gern!', 'clue'],
              ['ich helfe Ihnen sofort', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Always make a complete polite request using "Entschuldigung", "bitte", and a verb ("Können Sie mir bitte …?", "Geben Sie mir bitte …?"). React naturally with "Ja, natürlich!", "Ja, sehr gern!", or "Kein Problem!".',
          ne: 'सधैँ "Entschuldigung", "bitte" र क्रिया जोडेर पूरा विनम्र अनुरोध गर्नुहोस् ("Können Sie mir bitte …?", "Geben Sie mir bitte …?")। अनि साथीको अनुरोधमा "Ja, natürlich!" वा "Ja, sehr gern!" जस्ता स्वाभाविक जवाफ दिनुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A1_01
