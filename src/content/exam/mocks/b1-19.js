// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 19 · Landleben, Umzug & Regionales).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_19 = {
  id: 'b1-19',
  level: 'b1',
  title: 'Übungssatz 19 · Landleben, Umzug & Regionales',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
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
          'Sie hören nun fünf kurze Alltags- und Ansagetexte. Jeder Text wird zweimal abgespielt. Lösen Sie zu jedem Text zwei Aufgaben: Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach die passende Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Das Bürgerbüro der Gemeinde Oberndorf hat am Mittwochnachmittag geöffnet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wie können Neubürger ihren Wohnsitz am schnellsten anmelden?',
            options: [
              { key: 'a', text: 'Ohne Anmeldung direkt am Samstagvormittag erscheinen.' },
              { key: 'b', text: 'Vorab online einen festen Termin im Rathaus buchen.' },
              { key: 'c', text: 'Die Formulare einfach per Post ohne Ausweis einsenden.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Gemeinde Birkenbach (Ansage)',
                gender: 'female',
                de: 'Willkommen beim Infotelefon der Gemeinde Birkenbach! Hier erhalten Sie aktuelle Hinweise zu unserem ehrenamtlichen Dorf-Bürgerbus. Der Kleinbus verbindet ab sofort montags bis freitags alle vier Ortsteile im Stundentakt direkt mit dem Regionalbahnhof und dem Ärztehaus.',
                marks: [
                  ['ehrenamtlichen Dorf-Bürgerbus', 'clue'],
                  ['montags bis freitags alle vier Ortsteile im Stundentakt direkt mit dem Regionalbahnhof', 'answer'],
                ],
              },
              {
                speaker: 'Gemeinde Birkenbach (Ansage)',
                gender: 'female',
                de: 'Am Samstag pausiert der Bürgerbus allerdings weiterhin; für Einkäufe auf dem Wochenmarkt steht Ihnen samstags unser Anruf-Sammeltaxi zur Verfügung. Die Mitfahrt im Bürgerbus bleibt für alle Bürgerinnen und Bürger kostenlos, sodass Sie im Rathaus keine Fahrkarte vorab kaufen müssen.',
                marks: [
                  ['Am Samstag pausiert der Bürgerbus allerdings weiterhin', 'trap'],
                  ['im Rathaus keine Fahrkarte vorab kaufen müssen', 'trap'],
                ],
              },
              {
                speaker: 'Gemeinde Birkenbach (Ansage)',
                gender: 'female',
                de: 'Noch eine kleine Bitte an Fahrgäste mit Kinderwagen oder Rollator: Da unser Bus nur begrenzte Stellfläche bietet, melden Sie Ihren Fahrtwunsch bitte bis achtzehn Uhr am Vortag kurz unter dieser Nummer an. Ein Aufpreis entsteht dadurch selbstverständlich nicht. Vielen Dank!',
                marks: [
                  ['Fahrgäste mit Kinderwagen oder Rollator', 'clue'],
                  ['melden Sie Ihren Fahrtwunsch bitte bis achtzehn Uhr am Vortag kurz unter dieser Nummer an', 'answer'],
                  ['Ein Aufpreis entsteht dadurch selbstverständlich nicht.', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Der Bürgerbus von Birkenbach fährt unter der Woche direkt bis zum Regionalbahnhof.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Werktag-vs.-Samstag-Falle',
                  en: 'Weekday vs. Saturday Trap',
                  ne: 'साताको दिन र शनिबार छुट्याउने जाल',
                },
                evidence: 'Der Kleinbus verbindet ab sofort montags bis freitags alle vier Ortsteile im Stundentakt direkt mit dem Regionalbahnhof',
                explain: {
                  en: 'The community bus runs Monday to Friday ("unter der Woche") every hour directly to the regional station; only Saturdays are covered by a dial-a-ride taxi.',
                  ne: 'नागरिक बस सोमबारदेखि शुक्रबारसम्म ("unter der Woche") हरेक घण्टा सीधै क्षेत्रीय स्टेसनसम्म जान्छ; शनिबार मात्र कल-ट्याक्सी चल्छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was sollen Fahrgäste mit Kinderwagen oder Rollator beachten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen beim Einsteigen einen kleinen Aufpreis zahlen.' },
                  { key: 'b', label: 'b', text: 'Sie sollen vorab im Rathaus ein Sonderticket abholen.' },
                  { key: 'c', label: 'c', text: 'Sie sollen ihre Fahrt bis achtzehn Uhr am Vortag telefonisch anmelden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs-Echo-Falle',
                  en: 'Negated-Detail Trap',
                  ne: 'नचाहिने शर्तबाट झुक्क्याउने जाल',
                },
                evidence: 'melden Sie Ihren Fahrtwunsch bitte bis achtzehn Uhr am Vortag kurz unter dieser Nummer an',
                explain: {
                  en: 'Because space is limited, passengers with a stroller or walker should call by 18:00 the day before. There is no extra charge and no ticket from the town hall.',
                  ne: 'ठाउँ सीमित भएकाले बेबी-स्ट्रोलर वा वकर भएका यात्रुले अघिल्लो दिन साँझ ६ बजेभित्र फोन गरेर टिपाउनुपर्छ। थप शुल्क वा टिकट चाहिँदैन।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Baumann (Umzugsfirma)',
                gender: 'male',
                de: 'Guten Tag, Frau Sommer, hier spricht Markus Baumann von der Umzugsfirma AlpenTrans. Ich rufe noch einmal kurz wegen Ihres Umzugs aus München hinaus nach Oberstaufen an.',
                marks: [
                  ['Umzugs aus München hinaus nach Oberstaufen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Baumann (Umzugsfirma)',
                gender: 'male',
                de: 'Sie hatten ursprünglich vorgeschlagen, dass unser Team erst gegen dreizehn Uhr startet. Wegen der engen Straße im Münchner Viertel und der langen Fahrt ins Allgäu beginnen unsere drei Helfer am Freitag aber unbedingt schon pünktlich um sieben Uhr dreißig mit dem Beladen. Um dreizehn Uhr wollen wir nämlich bereits oben im Dorf Ihren Kleiderschrank aufbauen.',
                marks: [
                  ['ursprünglich vorgeschlagen, dass unser Team erst gegen dreizehn Uhr startet', 'trap'],
                  ['beginnen unsere drei Helfer am Freitag aber unbedingt schon pünktlich um sieben Uhr dreißig mit dem Beladen', 'answer'],
                  ['Um dreizehn Uhr wollen wir nämlich bereits oben im Dorf Ihren Kleiderschrank aufbauen.', 'trap'],
                ],
              },
              {
                speaker: 'Herr Baumann (Umzugsfirma)',
                gender: 'male',
                de: 'Die Halteverbotsschilder vor Ihrer alten Wohnung haben wir schon gestern aufgestellt, und um das Abklemmen der Waschmaschine kümmern sich unsere Monteure. Ihre einzige Aufgabe bis Donnerstagabend wäre es, jeden einzelnen Umzugskarton gut sichtbar mit dem jeweiligen Zielzimmer zu beschriften, damit im neuen Haus nichts durcheinanderkommt. Bis Freitag früh!',
                marks: [
                  ['Halteverbotsschilder vor Ihrer alten Wohnung haben wir schon gestern aufgestellt', 'trap'],
                  ['um das Abklemmen der Waschmaschine kümmern sich unsere Monteure', 'trap'],
                  ['jeden einzelnen Umzugskarton gut sichtbar mit dem jeweiligen Zielzimmer zu beschriften', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Umzugshelfer beginnen am Freitag erst am Nachmittag mit dem Beladen des Wagens.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ursprünglicher-Vorschlag-Falle',
                  en: 'Original-Suggestion Trap',
                  ne: 'पहिलेको प्रस्तावबाट झुक्क्याउने जाल',
                },
                evidence: 'beginnen unsere drei Helfer am Freitag aber unbedingt schon pünktlich um sieben Uhr dreißig mit dem Beladen',
                explain: {
                  en: 'Frau Sommer had suggested starting at 13:00, but the crew must start loading at 7:30 a.m. sharp — by 13:00 they plan to already be assembling her wardrobe in the village.',
                  ne: 'फ्राउ जोमरले दिउँसो १ बजे सुरु गर्ने सुझाव दिएकी थिइन्, तर टोली बिहान ठीक ७:३० बजे नै सामान लोड गर्न थाल्छ। दिउँसो १ बजे त गाउँको नयाँ घरमा दराज जोडिसक्ने योजना छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was soll Frau Sommer bis Donnerstagabend selbst erledigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Auf jeden Umzugskarton deutlich das passende Zielzimmer schreiben.' },
                  { key: 'b', label: 'b', text: 'Vor der alten Wohnung rechtzeitig Halteverbotsschilder aufstellen.' },
                  { key: 'c', label: 'c', text: 'Die Waschmaschine in der Küche selbst vom Wasseranschluss trennen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zuständigkeits-Falle',
                  en: 'Responsibility-Swap Trap',
                  ne: 'जिम्मेवारी साट्ने जाल',
                },
                evidence: 'jeden einzelnen Umzugskarton gut sichtbar mit dem jeweiligen Zielzimmer zu beschriften',
                explain: {
                  en: 'Her only task is labeling each moving box with the destination room. The moving company already put up the no-parking signs and will disconnect the washing machine.',
                  ne: 'उनको एउटै काम हरेक कार्टुनमा कुन कोठाको सामान हो स्पष्ट लेख्नु हो। नो-पार्किङ बोर्ड र वासिङ मेसिन खोल्ने काम कम्पनी आफैँ गर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Mensch Jonas, die Tomaten und der Käse auf deinem Tisch riechen ja fantastisch! Hast du das alles auf dem großen Wochenmarkt in der Stadt geholt?',
                marks: [
                  ['Wochenmarkt in der Stadt', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Nein, ich habe seit gut zwei Monaten ein Abo für eine regionale Gemüsekiste direkt vom Tannenhof draußen vor der Stadt. Jeden Donnerstag bekomme ich frisches Obst, Gemüse und nach Wunsch auch Hofkäse aus der Umgebung.',
                marks: [
                  ['seit gut zwei Monaten ein Abo für eine regionale Gemüsekiste direkt vom Tannenhof', 'answer'],
                  ['Jeden Donnerstag', 'clue'],
                ],
              },
              {
                speaker: 'Clara',
                gender: 'female',
                de: 'Toll! Und bringen die dir die Kiste bis vor die Wohnungstür, oder musst du immer extra dorthin fahren?',
                marks: [
                  ['bis vor die Wohnungstür', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Die liefern eigentlich auch direkt nach Hause, sogar bis in den dritten Stock. Ich hole meine Kiste aber donnerstags lieber persönlich im Hofladen im Nachbardorf ab, weil ich auf dem Rückweg von der Arbeit sowieso direkt dort vorbeikomme und mir so jede Woche vier Euro Liefergebühr spare. Kostenloses Brot gibt es zwar nicht dazu, aber man plaudert immer kurz mit dem Bauern.',
                marks: [
                  ['liefern eigentlich auch direkt nach Hause', 'trap'],
                  ['weil ich auf dem Rückweg von der Arbeit sowieso direkt dort vorbeikomme und mir so jede Woche vier Euro Liefergebühr spare', 'answer'],
                  ['Kostenloses Brot gibt es zwar nicht dazu', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Jonas bekommt seit ungefähr zwei Monaten jede Woche eine regionale Kiste von einem Bauernhof.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wochenmarkt-vs.-Hofabo',
                  en: 'Market vs. Farm-Box Check',
                  ne: 'हाटबजार र फार्म बक्स छुट्याउने जाँच',
                },
                evidence: 'ich habe seit gut zwei Monaten ein Abo für eine regionale Gemüsekiste direkt vom Tannenhof',
                explain: {
                  en: 'Clara guesses the city market, and Jonas corrects her: he has subscribed to a weekly regional farm box from Tannenhof for about two months.',
                  ne: 'क्लाराले सहरको बजार भनी अनुमान गर्छिन्, अनि योनासले होइन, करिब दुई महिनादेखि फार्मबाट हरेक हप्ता ताजा तरकारीको बक्स लिने गरेको बताउँछन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Warum holt Jonas seine Gemüsekiste donnerstags selbst im Nachbardorf ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil der Bauernhof überhaupt nicht bis in die Stadt liefert.' },
                  { key: 'b', label: 'b', text: 'Weil der Hof auf seinem Arbeitsweg liegt und er die Liefergebühr spart.' },
                  { key: 'c', label: 'c', text: 'Weil Selbstabholer dort donnerstags ein kostenloses Brot erhalten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Grund-Verwechslungs-Falle',
                  en: 'Reason-Swap Trap',
                  ne: 'कारण साट्ने जाल',
                },
                evidence: 'weil ich auf dem Rückweg von der Arbeit sowieso direkt dort vorbeikomme und mir so jede Woche vier Euro Liefergebühr spare',
                explain: {
                  en: 'The farm does deliver to homes, and there is no free bread; Jonas picks it up himself simply because he passes by on his commute home and saves the 4 Euro delivery fee.',
                  ne: 'फार्मले घरैमा पनि पुर्‍याइदिन्छ र सित्तैमा पाउरोटी दिँदैन; योनास कामबाट फर्किने बाटोमै पर्ने र हप्तामा ४ युरो डेलिभरी शुल्क बच्ने भएकाले आफैँ ल्याउँछन्।',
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
                de: 'Gute Nachrichten für sechs kleinere Dörfer im Weserbergland, in denen es seit Jahren keine eigene Hausarztpraxis mehr gibt: Ab Juni rollt dort regelmäßig das neue Gesundheitsmobil durch den Landkreis. Frau Winter vom Landratsamt, was genau bietet dieser umgebaute Kleinbus an?',
                marks: [
                  ['Gesundheitsmobil', 'clue'],
                ],
              },
              {
                speaker: 'Frau Winter (Landratsamt)',
                gender: 'female',
                de: 'Viele Einwohner dachten anfangs, der Bus sei bloß für geplante Schutzimpfungen gedacht. Tatsächlich übernehmen eine erfahrene Ärztin und eine Pflegekraft darin fast die komplette Grundversorgung: Blutdruck messen, Blutabnahmen, Rezepte verlängern und bei Bedarf sogar eine direkte Videosprechstunde mit Fachärzten im Kreiskrankenhaus.',
                marks: [
                  ['bloß für geplante Schutzimpfungen gedacht', 'trap'],
                  ['übernehmen eine erfahrene Ärztin und eine Pflegekraft darin fast die komplette Grundversorgung: Blutdruck messen, Blutabnahmen, Rezepte verlängern', 'answer'],
                ],
              },
              {
                speaker: 'Frau Winter (Landratsamt)',
                gender: 'female',
                de: 'Wichtig für die älteren Bürgerinnen und Bürger ist vor allem die kurze Strecke zu Fuß. Deshalb parkt das Mobil nicht draußen vor der Grundschule am Ortsrand und auch nicht am Supermarkt im Nachbarort, sondern in jeder Gemeinde zentral auf dem Dorfplatz direkt neben dem Feuerwehrhaus. Ein fester Termin ist dafür nicht nötig.',
                marks: [
                  ['nicht draußen vor der Grundschule am Ortsrand', 'trap'],
                  ['nicht am Supermarkt im Nachbarort', 'trap'],
                  ['zentral auf dem Dorfplatz direkt neben dem Feuerwehrhaus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Das neue Gesundheitsmobil im Weserbergland bietet ausschließlich Impfungen an.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Annahme-vs.-Realität-Falle',
                  en: 'Initial-Assumption Trap',
                  ne: 'सुरुको भ्रम र यथार्थको जाल',
                },
                evidence: 'Viele Einwohner dachten anfangs, der Bus sei bloß für geplante Schutzimpfungen gedacht. Tatsächlich übernehmen eine erfahrene Ärztin und eine Pflegekraft darin fast die komplette Grundversorgung',
                explain: {
                  en: 'Residents initially thought it was only for vaccinations, but in reality a doctor and nurse provide nearly full primary care (blood tests, prescriptions, video consults).',
                  ne: 'सुरुमा मान्छेले खोपको लागि मात्र होला भन्ठानेका थिए, तर वास्तवमा डाक्टर र नर्सले लगभग पूरै प्राथमिक स्वास्थ्य सेवा दिन्छन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wo hält das Gesundheitsmobil in den sechs teilnehmenden Dörfern?',
                options: [
                  { key: 'a', label: 'a', text: 'Vor der Grundschule am äußeren Ortsrand.' },
                  { key: 'b', label: 'b', text: 'Auf dem großen Supermarktparkplatz im Nachbarort.' },
                  { key: 'c', label: 'c', text: 'Auf dem Dorfplatz direkt neben dem Feuerwehrhaus.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle',
                  en: 'Ruled-Out-Location Trap',
                  ne: 'हटाइएको ठाउँबाट झुक्क्याउने जाल',
                },
                evidence: 'sondern in jeder Gemeinde zentral auf dem Dorfplatz direkt neben dem Feuerwehrhaus',
                explain: {
                  en: 'Both the primary school at the village edge and the supermarket in the next town are explicitly ruled out; the bus stops centrally on the village square next to the fire station.',
                  ne: 'गाउँको छेउको स्कुल र अर्को गाउँको सुपरमार्केट दुवै होइन; गाडी हरेक गाउँको बीचमा रहेको चोकमा दमकल घरकै छेउमा रोकिन्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage (Erntefest Odenwald)',
                gender: 'male',
                de: 'Liebe Gäste unseres regionalen Erntefests hier in Michelstadt! Wir freuen uns sehr, dass heute so viele Familien aus der ganzen Region mit der Bahn angereist sind.',
                marks: [
                  ['regionalen Erntefests hier in Michelstadt', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage (Erntefest Odenwald)',
                gender: 'male',
                de: 'Zur entspannten Heimreise eine gute Information: Da die reguläre Buslinie abends schon um zwanzig Uhr endet, hat die Gemeinde heute einen kostenlosen Sonderbus eingerichtet. Er pendelt halbstündlich vom Festplatz zurück zum Regionalbahnhof – die letzte Abfahrt ist heute Abend um dreiundzwanzig Uhr.',
                marks: [
                  ['reguläre Buslinie abends schon um zwanzig Uhr endet', 'trap'],
                  ['kostenlosen Sonderbus eingerichtet', 'clue'],
                  ['die letzte Abfahrt ist heute Abend um dreiundzwanzig Uhr', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage (Erntefest Odenwald)',
                gender: 'male',
                de: 'Und schauen Sie gleich unbedingt noch im großen Festzelt vorbei! Der Kinderkurs zum Apfelsaftpressen ist zwar schon um vierzehn Uhr zu Ende gegangen, aber genau um siebzehn Uhr beginnt dort die feierliche Preisverleihung für den besten hausgemachten Apfelkuchen des Landkreises. Die Jugendblaskapelle startet ihr Abschlusskonzert anschließend um neunzehn Uhr dreißig auf der Außenbühne.',
                marks: [
                  ['Kinderkurs zum Apfelsaftpressen ist zwar schon um vierzehn Uhr zu Ende gegangen', 'trap'],
                  ['genau um siebzehn Uhr beginnt dort die feierliche Preisverleihung für den besten hausgemachten Apfelkuchen des Landkreises', 'answer'],
                  ['Jugendblaskapelle startet ihr Abschlusskonzert anschließend um neunzehn Uhr dreißig', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Ein Sonderbus bringt die Besucher des Erntefests heute noch bis 23:00 Uhr zurück zum Bahnhof.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Regelbus-vs.-Sonderbus',
                  en: 'Regular Bus vs. Special Shuttle',
                  ne: 'नियमित बस र विशेष बस छुट्याउने जाँच',
                },
                evidence: 'hat die Gemeinde heute einen kostenlosen Sonderbus eingerichtet. Er pendelt halbstündlich vom Festplatz zurück zum Regionalbahnhof – die letzte Abfahrt ist heute Abend um dreiundzwanzig Uhr.',
                explain: {
                  en: 'The regular bus stops at 20:00, so the municipality added a free special shuttle running every 30 minutes to the regional station until 23:00.',
                  ne: 'नियमित बस बेलुका ८ बजे नै बन्द हुने भएकाले नगरपालिकाले राति ११ बजेसम्म (२३:००) स्टेसन पुर्‍याउने निःशुल्क विशेष बस राखेको छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welcher Programmpunkt beginnt um 17:00 Uhr im großen Festzelt?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Auszeichnung für den besten hausgemachten Apfelkuchen.' },
                  { key: 'b', label: 'b', text: 'Ein Mitmachkurs zum frischen Apfelsaftpressen für Kinder.' },
                  { key: 'c', label: 'c', text: 'Das große Abendkonzert der regionalen Jugendblaskapelle.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Uhrzeiten-Verwechslungs-Falle',
                  en: 'Time-Slot Mix Trap',
                  ne: 'समय तालिका मिसाउने जाल',
                },
                evidence: 'genau um siebzehn Uhr beginnt dort die feierliche Preisverleihung für den besten hausgemachten Apfelkuchen des Landkreises',
                explain: {
                  en: 'At 17:00 the award ceremony ("Preisverleihung" = Auszeichnung) for the best homemade apple cake starts. Apple pressing ended at 14:00, and the brass band starts at 19:30.',
                  ne: 'साँझ ५ बजे (१७:००) उत्कृष्ट घरेलु एप्पल केकको पुरस्कार वितरण सुरु हुन्छ। स्याउको जुस बनाउने कार्यक्रम दिउँसो २ बजे सकियो र ब्यान्डको कन्सर्ट ७:३० बजे मात्र छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Information / Führung (1× EINMAL · Aufgaben 11–15)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Information / Führung',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören nun eine Führung auf einem Bio-Bauernhof mit Hofladen im Fränkischen Seenland. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange arbeitet der Lindenhof der Familie Huber bereits als anerkannter Bio-Betrieb?',
          options: [
            { key: 'a', text: 'Erst seit dem vergangenen Frühjahr.' },
            { key: 'b', text: 'Bereits seit zwölf Jahren.' },
            { key: 'c', text: 'Schon seit über fünfzig Jahren.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Hofladen-Führung',
            turns: [
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Grüß Gott und herzlich willkommen auf unserem Lindenhof hier am Brombachsee! Ich bin Katrin Huber und freue mich riesig, dass unsere heutige Samstagsführung wieder bis auf den letzten Platz ausgebucht ist. Den Hof gibt es in unserer Familie zwar schon seit über fünfzig Jahren, aber als zertifizierten Bio-Betrieb führen mein Mann und ich ihn nun seit genau zwölf Jahren.',
                marks: [
                  ['Lindenhof hier am Brombachsee', 'clue'],
                  ['als zertifizierten Bio-Betrieb führen mein Mann und ich ihn nun seit genau zwölf Jahren', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Wir stehen zuerst direkt vor unserer kleinen Hofkäserei. Sie sehen durch das breite Glasfenster meinen Mann beim Abfüllen von frischem Kräuterquark – wir stellen nämlich auch samstags vormittags frische Milchprodukte her. Hineingehen dürfen Besuchergruppen leider nicht, weil strenge Hygienevorschriften den Zutritt während der laufenden Verarbeitung klar verbieten. Die neuen Kühlregale bauen wir übrigens erst nächsten Monat nach den Herbstferien ein.',
                marks: [
                  ['wir stellen nämlich auch samstags vormittags frische Milchprodukte her', 'trap'],
                  ['weil strenge Hygienevorschriften den Zutritt während der laufenden Verarbeitung klar verbieten', 'answer'],
                  ['neuen Kühlregale bauen wir übrigens erst nächsten Monat', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Wenn wir ein paar Schritte weiter zum Hoftor gehen, sehen Sie rechts unser hölzernes Selbstbedienungs-Häuschen. Das ist ideal für Berufstätige aus dem Dorf, die abends erst nach neunzehn Uhr nach Hause kommen, wenn unser eigentlicher Hofladen schon geschlossen hat. Dort stehen frische Eier, Rohmilch und Kartoffeln rund um die Uhr bereit.',
                marks: [
                  ['hölzernes Selbstbedienungs-Häuschen', 'clue'],
                  ['rund um die Uhr bereit', 'clue'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Viele Gäste fragen gleich nach der Bezahlung im Häuschen: Eine komplizierte Hof-App müssen Sie dafür nicht herunterladen, und Monatsrechnungen schreiben wir nur für Restaurants. Sie werfen den Betrag ganz unkompliziert passend in bar in unsere Kasse oder zahlen bequem kontaktlos mit Ihrer normalen Bankkarte am kleinen Automaten.',
                marks: [
                  ['komplizierte Hof-App müssen Sie dafür nicht herunterladen', 'trap'],
                  ['Monatsrechnungen schreiben wir nur für Restaurants', 'trap'],
                  ['passend in bar in unsere Kasse oder zahlen bequem kontaktlos mit Ihrer normalen Bankkarte am kleinen Automaten', 'answer'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Hinten hinter den alten Apfelbäumen erkennen Sie lauter kleine, bunte Beete mit Holzschildern. Ferienwohnungen über dem Kuhstall haben wir zwar noch nicht, und Reitstunden bieten wir mangels Pferden ebenfalls nicht an. Stattdessen vermieten wir dort von April bis Oktober zwanzig fertige Gemüsegärten an Familien aus der Stadt, die am Wochenende ihr eigenes Gemüse gießen, pflegen und ernten möchten.',
                marks: [
                  ['Ferienwohnungen über dem Kuhstall haben wir zwar noch nicht', 'trap'],
                  ['Reitstunden bieten wir mangels Pferden ebenfalls nicht an', 'trap'],
                  ['vermieten wir dort von April bis Oktober zwanzig fertige Gemüsegärten an Familien aus der Stadt', 'answer'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Jetzt betreten wir unseren Hofladen. Neben eigenem Käse, Honig und Apfelsaft riecht es hier heute besonders lecker nach frischem Sauerteigbrot. Viele denken, wir hätten hinten in der Scheune einen eigenen Holzofen, aber dafür fehlt uns schlicht die Zeit. Wir liefern unseren eigenen Bio-Roggen zweimal pro Woche an eine kleine Handwerksbäckerei drei Kilometer weiter im Nachbarort, und sie bringt uns frühmorgens die noch warmen Brote zurück – Tiefkühlware vom Großhändler kommt uns nicht ins Regal.',
                marks: [
                  ['eigenen Holzofen, aber dafür fehlt uns schlicht die Zeit', 'trap'],
                  ['liefern unseren eigenen Bio-Roggen zweimal pro Woche an eine kleine Handwerksbäckerei drei Kilometer weiter im Nachbarort, und sie bringt uns frühmorgens die noch warmen Brote zurück', 'answer'],
                  ['Tiefkühlware vom Großhändler kommt uns nicht ins Regal', 'trap'],
                ],
              },
              {
                speaker: 'Katrin Huber (Lindenhof)',
                gender: 'female',
                de: 'Und zum schönen Abschluss unserer Führung erwartet Sie kein trockener Vortrag über Agrarpolitik und wir müssen auch nicht extra ins Dorfgasthaus spazieren. Direkt draußen unter der großen Linde im Innenhof stehen schon Holzbretter mit drei Sorten unseres Hofkäses und kaltem Apfelsaft für eine kostenlose Verkostung bereit. Greifen Sie gleich kräftig zu!',
                marks: [
                  ['kein trockener Vortrag über Agrarpolitik', 'trap'],
                  ['nicht extra ins Dorfgasthaus spazieren', 'trap'],
                  ['Holzbretter mit drei Sorten unseres Hofkäses und kaltem Apfelsaft für eine kostenlose Verkostung bereit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Warum kann die Besuchergruppe die Hofkäserei heute nur durch das Fenster ansehen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Handwerker dort gerade neue Kühlregale einbauen.' },
                  { key: 'b', label: 'b', text: 'Weil Hygienevorschriften den Besuch während der Herstellung verbieten.' },
                  { key: 'c', label: 'c', text: 'Weil am Samstag keine Milchprodukte verarbeitet werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zeit-und-Ausschluss-Falle',
                  en: 'Timing & Negation Trap',
                  ne: 'समय र नकार शब्दको जाल',
                },
                evidence: 'Hineingehen dürfen Besuchergruppen leider nicht, weil strenge Hygienevorschriften den Zutritt während der laufenden Verarbeitung klar verbieten.',
                explain: {
                  en: 'Strict hygiene rules prohibit visitor entry during live production. They are actively making herb quark on Saturday morning, and the new fridges won’t be installed until next month.',
                  ne: 'उत्पादन चलिरहेका बेला कडा सरसफाइ नियमका कारण आगन्तुक भित्र जान पाउँदैनन्। शनिबार बिहान पनि उत्पादन भइरहेकै छ र नयाँ फ्रिज अर्को महिना मात्र जोडिन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie bezahlt man im Selbstbedienungs-Häuschen am Hoftor?',
                options: [
                  { key: 'a', label: 'a', text: 'Passend in bar oder kontaktlos mit einer Bankkarte am Automaten.' },
                  { key: 'b', label: 'b', text: 'Ausschließlich über eine eigene App des Lindenhofs.' },
                  { key: 'c', label: 'c', text: 'Einmal im Monat gesammelt per Überweisung auf Rechnung.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zahlungsart-Verwechslungs-Falle',
                  en: 'Payment-Method Swap Trap',
                  ne: 'भुक्तानी तरिका साट्ने जाल',
                },
                evidence: 'Sie werfen den Betrag ganz unkompliziert passend in bar in unsere Kasse oder zahlen bequem kontaktlos mit Ihrer normalen Bankkarte am kleinen Automaten.',
                explain: {
                  en: 'Customers pay either exact cash into the box or contactless by bank card. No farm app is required, and monthly invoices are only for restaurants.',
                  ne: 'नगद ठिक्क पारेर बाकसमा हाल्न वा सामान्य बैंक कार्डबाट मेसिनमा तिर्न मिल्छ। एप चाहिँदैन र मासिक बिल रेस्टुरेन्टका लागि मात्र हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welches besondere Angebot gibt es auf dem Hof für Familien aus der Stadt?',
                options: [
                  { key: 'a', label: 'a', text: 'Günstige Reitstunden für Kinder auf dem Hofgelände.' },
                  { key: 'b', label: 'b', text: 'Neu eingerichtete Ferienwohnungen direkt über dem Kuhstall.' },
                  { key: 'c', label: 'c', text: 'Gemüsegärten zur Miete für eine ganze Saison von April bis Oktober.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Noch-nicht-Falle',
                  en: 'Not-Available-Yet Trap',
                  ne: 'नभएको सुविधाबाट झुक्क्याउने जाल',
                },
                evidence: 'Stattdessen vermieten wir dort von April bis Oktober zwanzig fertige Gemüsegärten an Familien aus der Stadt',
                explain: {
                  en: 'The farm rents out 20 ready-to-tend vegetable plots from April to October. They have neither holiday apartments yet nor horses for riding lessons.',
                  ne: 'फार्मले सहरका परिवारलाई अप्रिलदेखि अक्टोबरसम्म आफ्नै तरकारी लगाउने २० वटा बारी भाडामा दिन्छ। गेस्ट रुम र घोडा सवारी दुवै छैनन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie gelangt das frische Sauerteigbrot in den Hofladen?',
                options: [
                  { key: 'a', label: 'a', text: 'Familie Huber backt es jeden Morgen im eigenen Holzofen.' },
                  { key: 'b', label: 'b', text: 'Eine Bäckerei im Nachbarort backt es aus dem Getreide des Hofs.' },
                  { key: 'c', label: 'c', text: 'Es wird tiefgekühlt von einem Großhändler aus der Stadt geliefert.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Annahme-vs.-Kooperation-Falle',
                  en: 'Assumption vs. Partnership Trap',
                  ne: 'अनुमान र साझेदारी छुट्याउने जाल',
                },
                evidence: 'Wir liefern unseren eigenen Bio-Roggen zweimal pro Woche an eine kleine Handwerksbäckerei drei Kilometer weiter im Nachbarort, und sie bringt uns frühmorgens die noch warmen Brote zurück',
                explain: {
                  en: 'They don’t have time for their own wood oven and reject frozen wholesale goods; instead, a craft bakery 3 km away bakes the loaves using the farm’s own organic rye.',
                  ne: 'आफ्नै भट्टीमा पकाउने समय छैन र फ्रोजन सामान राख्दैनन्; आफ्नै जैविक अन्न ३ किमी परको स्थानीय बेकरीमा पठाएर ताजा पाउरोटी ल्याइन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was passiert direkt nach dem Ende der Hofführung?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gäste können im Innenhof kostenlos Käse und Apfelsaft probieren.' },
                  { key: 'b', label: 'b', text: 'Die Gruppe geht gemeinsam zum Mittagessen ins Dorfgasthaus.' },
                  { key: 'c', label: 'c', text: 'Frau Huber hält einen Vortrag über aktuelle Agrarpolitik.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kein-Verneinungs-Falle',
                  en: 'Negated-Program Trap',
                  ne: 'नहुने कार्यक्रमबाट झुक्क्याउने जाल',
                },
                evidence: 'Direkt draußen unter der großen Linde im Innenhof stehen schon Holzbretter mit drei Sorten unseres Hofkäses und kaltem Apfelsaft für eine kostenlose Verkostung bereit.',
                explain: {
                  en: 'Both the policy lecture and the walk to the village inn are explicitly ruled out; waiting under the linden tree is a free tasting of three farm cheeses and apple juice.',
                  ne: 'भाषण र गाउँको होटेल जाने कुरा दुवै होइन भनिएको छ; आँगनको रूखमुनि तीन थरी चिज र स्याउको जुस निःशुल्क चाख्ने व्यवस्था छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Alltagsgespräch (1× EINMAL · Aufgaben 16–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Alltagsgespräch',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen zwei früheren Kollegen, die sich zufällig in einem Regionalzug Richtung Frankfurt treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Stefan und Eva begegnen sich zufällig im Regionalzug nach Frankfurt.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Stefan? Das gibt’s doch nicht! Steigst du hier mitten auf dem Land in meinen Regionalzug nach Frankfurt ein? Wohnst du gar nicht mehr in unserer alten Nachbarschaft in Bornheim?',
                marks: [
                  ['Regionalzug nach Frankfurt', 'clue'],
                  ['alten Nachbarschaft in Bornheim', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hallo Eva, was für eine Überraschung! Nein, wir haben letztes Jahr im Oktober tatsächlich den großen Schritt gewagt und sind mit unseren beiden Kindern aus Frankfurt weggezogen. Wir wohnen jetzt in einem gemütlichen alten Fachwerkhaus hier in einem kleinen Dorf im Taunus.',
                marks: [
                  ['letztes Jahr im Oktober tatsächlich den großen Schritt gewagt', 'clue'],
                  ['wohnen jetzt in einem gemütlichen alten Fachwerkhaus hier in einem kleinen Dorf im Taunus', 'answer'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Ein ganzes Fachwerkhaus mit Garten? Wahnsinn! Aber sag ehrlich: Müsst ihr dafür jetzt nicht eine deutlich höhere Miete zahlen als früher in eurer Dreizimmerwohnung?',
                marks: [
                  ['deutlich höhere Miete zahlen', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Überhaupt nicht, ganz im Gegenteil! Selbst wenn ich die etwas höheren Heizkosten im Winter dazuzähle, zahlen wir für das ganze Haus jeden Monat fast dreihundert Euro weniger als zuletzt in der Frankfurter Innenstadt. Das war für uns als vierköpfige Familie wirklich eine riesige Erleichterung.',
                marks: [
                  ['Überhaupt nicht, ganz im Gegenteil!', 'answer'],
                  ['zahlen wir für das ganze Haus jeden Monat fast dreihundert Euro weniger als zuletzt in der Frankfurter Innenstadt.', 'answer'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Dreihundert Euro weniger für so viel Platz – das klingt ja traumhaft! Und wie schaffst du jetzt den Weg zur Arbeit? Musst du jeden Morgen mit dem Auto im Berufsverkehr nach Frankfurt fahren?',
                marks: [
                  ['jeden Morgen mit dem Auto im Berufsverkehr', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Oh nein, jeden Tag im Stau zu stehen hätte ich niemals mitgemacht! Zum Glück erlaubt meine Firma seit dem Umzug drei feste Tage Homeoffice pro Woche. Und an den zwei Bürotagen fahre ich morgens fünf Minuten mit dem Rad zum kleinen Bahnhof und nehme ganz entspannt diesen Regionalzug hier.',
                marks: [
                  ['jeden Tag im Stau zu stehen hätte ich niemals mitgemacht!', 'answer'],
                  ['drei feste Tage Homeoffice pro Woche', 'answer'],
                  ['nehme ganz entspannt diesen Regionalzug hier', 'clue'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Das ist natürlich perfekt geregelt. Aber mal Hand aufs Herz: Gibt es gar nichts aus der Großstadt, was dir draußen auf dem Dorf manchmal fehlt?',
                marks: [
                  ['was dir draußen auf dem Dorf manchmal fehlt', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Doch, klar – die Natur und die Stille nachts liebe ich zwar, aber abends nach zwanzig Uhr fehlt mir das spontane Stadtleben schon sehr. Mal eben zu Fuß ins Programmkino laufen oder schnell beim Vietnamesen um die Ecke essen gehen, das geht bei uns im Dorf einfach nicht. Dafür muss man immer alles vorher planen.',
                marks: [
                  ['abends nach zwanzig Uhr fehlt mir das spontane Stadtleben schon sehr.', 'answer'],
                  ['Mal eben zu Fuß ins Programmkino laufen oder schnell beim Vietnamesen um die Ecke essen gehen, das geht bei uns im Dorf einfach nicht.', 'answer'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Stimmt, das würde mir auch sofort auffallen! Und wie habt ihr euch in der Dorfgemeinschaft eingelebt? Man hört ja manchmal, dass Zugezogene aus der Stadt es anfangs schwer haben.',
                marks: [
                  ['Zugezogene aus der Stadt es anfangs schwer haben', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das hatte ich erst auch befürchtet, aber bei uns lief es unglaublich herzlich! Schon am allerersten Abend nach dem Umzug standen zwei Nachbarn mit einem großen Topf heißer Kartoffelsuppe vor der Tür. Am nächsten Tag haben sie uns sofort eine lange Leiter und einen Rasenmäher geliehen – so schnell hatten wir in Frankfurt in zehn Jahren keine Kontakte.',
                marks: [
                  ['Schon am allerersten Abend nach dem Umzug standen zwei Nachbarn mit einem großen Topf heißer Kartoffelsuppe vor der Tür.', 'answer'],
                  ['sofort eine lange Leiter und einen Rasenmäher geliehen', 'answer'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Wie rührend! Ehrlich gesagt finde ich das Land für sonntägliche Wanderungen wunderschön, aber selbst wegziehen möchte ich auf keinen Fall. Ich habe gar keinen Führerschein und möchte abends in fünf Minuten zu Fuß bei meinen Freunden und im Theater sein – ich bleibe ein echtes Stadtkind.',
                marks: [
                  ['für sonntägliche Wanderungen wunderschön', 'trap'],
                  ['selbst wegziehen möchte ich auf keinen Fall.', 'answer'],
                  ['bleibe ein echtes Stadtkind', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Kann ich absolut verstehen, jeder tickt da anders! Aber dann komm uns doch wenigstens bald mal auf Kaffee und Kuchen im Garten besuchen – vielleicht schon diesen Sonntag? Da soll die Sonne scheinen!',
                marks: [
                  ['vielleicht schon diesen Sonntag', 'trap'],
                ],
              },
              {
                speaker: 'Eva',
                gender: 'female',
                de: 'Ach, total gern, aber an diesem Wochenende klappt es leider nicht: Meine Schwester zieht am Samstag um und am Sonntag muss ich ihr beim Streichen der Wände helfen. Wollen wir stattdessen lieber einen Sonntag im nächsten Monat festmachen?',
                marks: [
                  ['an diesem Wochenende klappt es leider nicht', 'answer'],
                  ['lieber einen Sonntag im nächsten Monat festmachen', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Abgemacht, Eva! Ich schicke dir morgen Abend ein paar freie Termine für nächsten Monat. Oh, wir fahren schon in den Hauptbahnhof ein – bis ganz bald!',
                marks: [
                  ['freie Termine für nächsten Monat', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Stefan lebt seit dem letzten Herbst mit seiner Familie in einem Fachwerkhaus auf dem Land.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Jahreszeit-Synonym',
                  en: 'Season Synonym (Oktober = Herbst)',
                  ne: 'ऋतु समानार्थी (अक्टोबर = शरद)',
                },
                evidence: 'wir haben letztes Jahr im Oktober tatsächlich den großen Schritt gewagt und sind mit unseren beiden Kindern aus Frankfurt weggezogen. Wir wohnen jetzt in einem gemütlichen alten Fachwerkhaus hier in einem kleinen Dorf im Taunus.',
                explain: {
                  en: 'Stefan moved with his family last October (autumn = Herbst) into an old timber-frame house in a small Taunus village.',
                  ne: 'स्टेफान अघिल्लो वर्ष अक्टोबर (शरद ऋतु) मा परिवारसहित टाउनसको सानो गाउँको पुरानो घरमा सरेका हुन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Stefan bezahlt für das Haus im Dorf mehr Geld als früher für seine Frankfurter Wohnung.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frage-Umkehr-Falle',
                  en: 'Reversed-Question Trap',
                  ne: 'प्रश्न उल्ट्याउने जाल',
                },
                evidence: 'Überhaupt nicht, ganz im Gegenteil! Selbst wenn ich die etwas höheren Heizkosten im Winter dazuzähle, zahlen wir für das ganze Haus jeden Monat fast dreihundert Euro weniger als zuletzt in der Frankfurter Innenstadt.',
                explain: {
                  en: 'Eva asks if rent is higher, and Stefan says the exact opposite ("ganz im Gegenteil"): even including winter heating, they pay nearly 300 Euro less per month.',
                  ne: 'एभाले भाडा महँगो छ कि भनी सोध्दा स्टेफानले उल्टै ("ganz im Gegenteil") हिउँदको हिटिङ खर्च जोड्दा पनि महिनाको झन्डै ३०० युरो कम पर्छ भन्छन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Stefan pendelt an allen fünf Werktagen mit seinem Auto nach Frankfurt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Verkehrsmittel-und-Tage-Falle',
                  en: 'Commute Mode & Days Trap',
                  ne: 'यातायात र दिन साट्ने जाल',
                },
                evidence: 'Zum Glück erlaubt meine Firma seit dem Umzug drei feste Tage Homeoffice pro Woche. Und an den zwei Bürotagen fahre ich morgens fünf Minuten mit dem Rad zum kleinen Bahnhof und nehme ganz entspannt diesen Regionalzug hier.',
                explain: {
                  en: 'He works three days from home and takes the regional train — not a car — on his two office days.',
                  ne: 'उनी हप्तामा तीन दिन घरबाटै काम गर्छन् र बाँकी दुई दिन कार होइन क्षेत्रीय ट्रेन चढेर अफिस जान्छन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Auf dem Dorf fehlt es Stefan besonders, abends spontan ins Kino oder essen zu gehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwar-Aber-Fokus',
                  en: 'Concession-Pivot Match',
                  ne: '"zwar … aber" मुख्य भाव मिलान',
                },
                evidence: 'abends nach zwanzig Uhr fehlt mir das spontane Stadtleben schon sehr. Mal eben zu Fuß ins Programmkino laufen oder schnell beim Vietnamesen um die Ecke essen gehen, das geht bei uns im Dorf einfach nicht.',
                explain: {
                  en: 'He enjoys nature and silence, but admits he really misses spontaneously walking to an arthouse cinema or neighborhood restaurant in the evening.',
                  ne: 'प्रकृति र शान्ति मन परे पनि साँझ अचानक सिनेमा हेर्न वा नजिकैको रेस्टुरेन्टमा खान जाने सुविधा गाउँमा नहुँदा धेरै खड्किन्छ भन्छन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Die Dorfbewohner haben Stefans Familie direkt nach dem Einzug freundlich unterstützt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Vorurteil-vs.-Erfahrung',
                  en: 'Stereotype vs. Experience Check',
                  ne: 'अनुमान र वास्तविक अनुभव जाँच',
                },
                evidence: 'Schon am allerersten Abend nach dem Umzug standen zwei Nachbarn mit einem großen Topf heißer Kartoffelsuppe vor der Tür. Am nächsten Tag haben sie uns sofort eine lange Leiter und einen Rasenmäher geliehen',
                explain: {
                  en: 'Despite worries about cold reception, two neighbors brought hot potato soup on the first evening and lent them a ladder and lawnmower the next day.',
                  ne: 'सुरुमा डर लागे पनि बसाइँ सरेकै पहिलो साँझ छिमेकीले तातो सुप ल्याइदिए र भोलिपल्ट भर्‍याङ र घाँस काट्ने मेसिन सापटी दिए।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Eva plant ebenfalls, in nächster Zeit in ein ruhiges Dorf außerhalb der Stadt zu ziehen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausflug-vs.-Umzug-Falle',
                  en: 'Day-Trip vs. Move Trap',
                  ne: 'घुम्ने र बसाइँ सर्ने कुरा साट्ने जाल',
                },
                evidence: 'Ehrlich gesagt finde ich das Land für sonntägliche Wanderungen wunderschön, aber selbst wegziehen möchte ich auf keinen Fall.',
                explain: {
                  en: 'Eva enjoys the countryside for Sunday hikes, but says she definitely does not want to move out of the city ("auf keinen Fall") since she has no driver’s license and loves walking to friends and theater.',
                  ne: 'एभालाई आइतबार हाइकिङ गर्न गाउँ राम्रो लाग्छ, तर उनी आफैँ बसाइँ सर्न पटक्कै चाहँदिनन् ("auf keinen Fall")।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Eva besucht Stefan und seine Familie bereits am kommenden Sonntag im Taunus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vorschlag-vs.-Einigung-Falle',
                  en: 'Proposal vs. Final-Plan Trap',
                  ne: 'प्रस्ताव र अन्तिम निर्णयको जाल',
                },
                evidence: 'an diesem Wochenende klappt es leider nicht: Meine Schwester zieht am Samstag um und am Sonntag muss ich ihr beim Streichen der Wände helfen. Wollen wir stattdessen lieber einen Sonntag im nächsten Monat festmachen?',
                explain: {
                  en: 'Stefan suggests this Sunday, but Eva is helping her sister move and paint walls; they agree on a Sunday next month instead.',
                  ne: 'स्टेफानले यही आइतबार बोलाउँछन्, तर एभा बहिनीको कोठा सर्न र रङ लगाउन सघाउनुपर्ने भएकाले अर्को महिनाको आइतबार जाने सहमति हुन्छ।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Leben auf dem Land oder in der Großstadt – wo wohnt es sich heute besser?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: der Moderator (a), Frau Vogt (b) oder Herr Prof. Scholz (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Hohe städtische Mieten bringen viele junge Familien dazu, über einen Umzug aufs Land nachzudenken.',
          options: [
            { key: 'a', text: 'Moderator Martin Brenner' },
            { key: 'b', text: 'Julia Vogt' },
            { key: 'c', text: 'Prof. Dr. Rainer Scholz' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderator (Martin Brenner)',
                gender: 'male',
                de: 'Willkommen bei „Lebensraum im Wandel“ auf Südwest-Radio! Hohe städtische Mieten bringen viele junge Familien dazu, über einen Umzug aufs Land nachzudenken. Doch hält der Traum vom ruhigen Dorfleben wirklich, was er verspricht? Darüber spreche ich heute mit Julia Vogt, selbstständige Grafikerin, die vor drei Jahren von Köln in ein Eifeldorf gezogen ist, und mit dem Regionalforscher Professor Doktor Rainer Scholz aus Mainz. Schön, dass Sie bei uns sind!',
                marks: [
                  ['Hohe städtische Mieten bringen viele junge Familien dazu, über einen Umzug aufs Land nachzudenken.', 'clue'],
                  ['von Köln in ein Eifeldorf gezogen', 'clue'],
                ],
              },
              {
                speaker: 'Julia Vogt',
                gender: 'female',
                de: 'Vielen Dank für die Einladung! Für mich war der größte Unterschied gar nicht der Wald vor der Haustür, sondern das Miteinander. In einem kleinen Dorf merkt man sofort, dass Nachbarn einander im Alltag ganz selbstverständlich und viel schneller helfen als in einem anonymen Großstadthaus – ob beim Paketeannehmen oder beim Kinderbetreuen.',
                marks: [
                  ['In einem kleinen Dorf merkt man sofort, dass Nachbarn einander im Alltag ganz selbstverständlich und viel schneller helfen als in einem anonymen Großstadthaus', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Rainer Scholz',
                gender: 'male',
                de: 'Diese starke Gemeinschaft ist tatsächlich ein riesiger Pluspunkt, Frau Vogt. Unsere Langzeitdaten zeigen aber auch die Kehrseite: Wenn schnelles Glasfaser-Internet und verlässliche Bahnverbindungen fehlen, packen viele junge Berufstätige nach zwei oder drei Jahren frustriert wieder die Koffer und kehren in die Stadt zurück.',
                marks: [
                  ['Wenn schnelles Glasfaser-Internet und verlässliche Bahnverbindungen fehlen, packen viele junge Berufstätige nach zwei oder drei Jahren frustriert wieder die Koffer und kehren in die Stadt zurück.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Martin Brenner)',
                gender: 'male',
                de: 'Das bestätigt auch eine neue Erhebung des Statistischen Bundesamtes: Trotz aller Landlust leben heute immer noch fast drei Viertel der Menschen in Deutschland in Großstädten oder dicht besiedelten stadtnahen Regionen.',
                marks: [
                  ['Trotz aller Landlust leben heute immer noch fast drei Viertel der Menschen in Deutschland in Großstädten oder dicht besiedelten stadtnahen Regionen.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Rainer Scholz',
                gender: 'male',
                de: 'Ganz genau, und ein Hauptgrund dafür ist das tägliche Pendeln! Viele unterschätzen vor dem Umzug die Entfernungen: Wer weit draußen wohnt und jeden Tag zwei Stunden im Auto auf der Landstraße verbringt, verliert durch Stress und Spritkosten einen großen Teil der gewonnenen Lebensqualität sofort wieder.',
                marks: [
                  ['Wer weit draußen wohnt und jeden Tag zwei Stunden im Auto auf der Landstraße verbringt, verliert durch Stress und Spritkosten einen großen Teil der gewonnenen Lebensqualität sofort wieder.', 'answer'],
                ],
              },
              {
                speaker: 'Julia Vogt',
                gender: 'female',
                de: 'Da habe ich als Grafikerin im Homeoffice natürlich Glück. Für mich überwiegen die Vorteile klar: Für das gleiche Geld wie meine frühere kleine Kölner Wohnung habe ich heute ein eigenes Arbeitszimmer, einen Garten – und ich kann abends ohne Straßenlärm viel besser abschalten und durchschlafen.',
                marks: [
                  ['Für das gleiche Geld wie meine frühere kleine Kölner Wohnung habe ich heute ein eigenes Arbeitszimmer, einen Garten – und ich kann abends ohne Straßenlärm viel besser abschalten und durchschlafen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Martin Brenner)',
                gender: 'male',
                de: 'Und viele ländliche Regionen schlafen ja nicht mehr! Immer mehr kleinere Gemeinden werben inzwischen gezielt mit kostenlosen Kita-Plätzen, modernen Co-Working-Räumen und schnellen Bürgerbussen um neue Einwohnerinnen und Einwohner.',
                marks: [
                  ['Immer mehr kleinere Gemeinden werben inzwischen gezielt mit kostenlosen Kita-Plätzen, modernen Co-Working-Räumen und schnellen Bürgerbussen um neue Einwohnerinnen und Einwohner.', 'answer'],
                ],
              },
              {
                speaker: 'Julia Vogt',
                gender: 'female',
                de: 'Ja, genau solche Angebote machen den Unterschied! Trotzdem gebe ich allen Stadtmenschen, die von einem alten Bauernhaus träumen, immer denselben Rat: Kaufen Sie nichts überstürzt im sonnigen Juli! Wohnen Sie unbedingt einmal mehrere Wochen im grauen, nassen Winter zur Probe auf dem Dorf – erst dann wissen Sie ehrlich, ob es zu Ihnen passt.',
                marks: [
                  ['Wohnen Sie unbedingt einmal mehrere Wochen im grauen, nassen Winter zur Probe auf dem Dorf – erst dann wissen Sie ehrlich, ob es zu Ihnen passt.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Rainer Scholz',
                gender: 'male',
                de: 'Ein hervorragender Tipp, Frau Vogt! Aus Sicht der Regionalforschung liegt die echte Zukunft übrigens gar nicht im Entweder-oder zwischen Millionenstadt und einsamem Dorf. Am attraktivsten entwickeln sich heute lebendige Kleinstädte mit dreißigtausend Einwohnern, schnellem Zuganschluss, eigener Arztpraxis und kurzen Wegen ins Grüne.',
                marks: [
                  ['Am attraktivsten entwickeln sich heute lebendige Kleinstädte mit dreißigtausend Einwohnern, schnellem Zuganschluss, eigener Arztpraxis und kurzen Wegen ins Grüne.', 'answer'],
                ],
              },
              {
                speaker: 'Julia Vogt',
                gender: 'female',
                de: 'Stimmt, von unserem Dorf aus erreichen wir genau so eine Kleinstadt in zehn Minuten – dort gibt es Kino, Wochenmarkt und Bahnhof, und abends kehre ich trotzdem in meine Ruhe zurück.',
                marks: [
                  ['abends kehre ich trotzdem in meine Ruhe zurück', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Martin Brenner)',
                gender: 'male',
                de: 'Vielleicht ist genau diese Mischung das Geheimrezept! Herzlichen Dank an Julia Vogt und Professor Doktor Rainer Scholz für diese spannende Runde. Alle Infos zur Sendung finden Sie in unserer Mediathek.',
                marks: [
                  ['Infos zur Sendung finden Sie in unserer Mediathek', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'In kleinen Dörfern unterstützen sich Nachbarn im Alltag deutlich schneller als in großen Städten.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Persönliche-Erfahrung-Match',
                  en: 'Personal-Experience Match',
                  ne: 'व्यक्तिगत अनुभव पहिचान',
                },
                evidence: 'In einem kleinen Dorf merkt man sofort, dass Nachbarn einander im Alltag ganz selbstverständlich und viel schneller helfen als in einem anonymen Großstadthaus',
                explain: {
                  en: 'Julia Vogt highlights right away that neighbors in a small village naturally help each other much faster than in an anonymous city building.',
                  ne: 'सानो गाउँमा छिमेकीले दैनिक काममा सहरभन्दा धेरै छिटो र सहजै सघाउँछन् भनेर युलिया फोग्टले सुरुमै बताउँछिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Fehlen schnelles Internet und gute Zugverbindungen, ziehen viele junge Berufstätige wieder zurück in die Stadt.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Forschungs-Einwand',
                  en: 'Research-Counterpoint Match',
                  ne: 'अनुसन्धान तर्क पहिचान',
                },
                evidence: 'Wenn schnelles Glasfaser-Internet und verlässliche Bahnverbindungen fehlen, packen viele junge Berufstätige nach zwei oder drei Jahren frustriert wieder die Koffer und kehren in die Stadt zurück.',
                explain: {
                  en: 'Regional researcher Prof. Dr. Rainer Scholz reports from long-term data that without fiber internet and reliable trains, young workers move back after two or three years.',
                  ne: 'छिटो इन्टरनेट र भरपर्दो ट्रेन नभए धेरै युवा दुई-तीन वर्षमै निराश भएर सहर फर्किन्छन् भनेर प्रा. डा. राइनर शोल्त्सले बताउँछन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Beinahe drei Viertel der Bevölkerung in Deutschland wohnen weiterhin in Städten oder deren unmittelbarem Umfeld.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Statistik-Falle',
                  en: 'Host-Statistic Trap',
                  ne: 'सञ्चालकको तथ्याङ्क पहिचान',
                },
                evidence: 'Trotz aller Landlust leben heute immer noch fast drei Viertel der Menschen in Deutschland in Großstädten oder dicht besiedelten stadtnahen Regionen.',
                explain: {
                  en: 'Don’t overlook the host: Moderator Martin Brenner cites this Federal Statistical Office figure ("fast drei Viertel").',
                  ne: 'सञ्चालकलाई नछुटाउनुहोस्: झन्डै तीन चौथाइ जनसङ्ख्या अझै सहर वा सहरछेउमा बस्छ भन्ने तथ्याङ्क मार्टिन ब्रेनरले नै सुनाएका हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wer täglich lange Strecken mit dem Auto pendelt, verliert viele Vorteile des Landlebens wieder.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Pendel-Kritik-Zuordnung',
                  en: 'Commute-Critique Attribution',
                  ne: 'दैनिक यात्राको आलोचना पहिचान',
                },
                evidence: 'Wer weit draußen wohnt und jeden Tag zwei Stunden im Auto auf der Landstraße verbringt, verliert durch Stress und Spritkosten einen großen Teil der gewonnenen Lebensqualität sofort wieder.',
                explain: {
                  en: 'Prof. Dr. Rainer Scholz warns that spending two hours a day driving wipes out much of the quality of life gained by moving out.',
                  ne: 'दैनिक दुई घण्टा कार चलाउँदा तनाव र इन्धन खर्चले गाउँको जीवनस्तरको फाइदा घट्छ भन्ने भनाइ प्रा. डा. राइनर शोल्त्सको हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Auf dem Land bekommt man für die gleiche Miete mehr Platz und schläft ohne Großstadtlärm deutlich ruhiger.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wohnkomfort-Match',
                  en: 'Living-Comfort Attribution',
                  ne: 'बसाइको सहजता पहिचान',
                },
                evidence: 'Für das gleiche Geld wie meine frühere kleine Kölner Wohnung habe ich heute ein eigenes Arbeitszimmer, einen Garten – und ich kann abends ohne Straßenlärm viel besser abschalten und durchschlafen.',
                explain: {
                  en: 'Julia Vogt compares her old small Cologne apartment with her village home: for the same money she has a study, a garden, and peaceful sleep without traffic noise.',
                  ne: 'उही पैसाले कोलोनको सानो फ्ल्याटभन्दा गाउँमा आफ्नै काम गर्ने कोठा, बगैँचा र हल्लाबिना मिठो निद्रा पाइएको कुरा युलिया फोग्टले सुनाउँछिन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Viele Dörfer werben heute mit modernen Arbeitsräumen und kostenlosen Kita-Plätzen um neue Bewohner.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Beispiel-Falle',
                  en: 'Host-Example Trap',
                  ne: 'सञ्चालकको उदाहरण पहिचान',
                },
                evidence: 'Immer mehr kleinere Gemeinden werben inzwischen gezielt mit kostenlosen Kita-Plätzen, modernen Co-Working-Räumen und schnellen Bürgerbussen um neue Einwohnerinnen und Einwohner.',
                explain: {
                  en: 'Moderator Martin Brenner introduces how rural municipalities actively attract newcomers with free daycare spots and coworking spaces; Julia Vogt only agrees afterward.',
                  ne: 'निःशुल्क बालकेन्द्र र को-वर्किङ कोठासहित गाउँपालिकाले नयाँ बासिन्दा आकर्षित गरिरहेका छन् भन्ने कुरा सञ्चालक मार्टिन ब्रेनरले ल्याएका हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Vor dem Kauf eines Hauses auf dem Land sollte man das Dorfleben erst einmal mitten im Winter testen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxisrat-Zuordnung',
                  en: 'Practical-Advice Match',
                  ne: 'व्यावहारिक सुझाव पहिचान',
                },
                evidence: 'Wohnen Sie unbedingt einmal mehrere Wochen im grauen, nassen Winter zur Probe auf dem Dorf – erst dann wissen Sie ehrlich, ob es zu Ihnen passt.',
                explain: {
                  en: 'Julia Vogt warns against buying impulsively in sunny July and urges city dwellers to try living in the village for several weeks in wet, gray winter first.',
                  ne: 'घमाइलो जुलाई हेरेर हतारमा घर नकिन्न र पहिले चिसो हिउँदमा केही हप्ता गाउँमा बसेर जाँच्न युलिया फोग्टले सल्लाह दिन्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Lebendige Kleinstädte mit guter Zuganbindung bieten langfristig den besten Kompromiss zwischen Stadt und Land.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Martin Brenner' },
                  { key: 'b', label: 'b', text: 'Julia Vogt' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Rainer Scholz' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zukunftsmodell-Match',
                  en: 'Future-Model Attribution',
                  ne: 'भविष्यको विकल्प पहिचान',
                },
                evidence: 'Am attraktivsten entwickeln sich heute lebendige Kleinstädte mit dreißigtausend Einwohnern, schnellem Zuganschluss, eigener Arztpraxis und kurzen Wegen ins Grüne.',
                explain: {
                  en: 'Prof. Dr. Rainer Scholz argues that lively small towns of around 30,000 residents with fast rail links, doctors, and green access are the strongest model for the future.',
                  ne: 'राम्रो ट्रेन सेवा, डाक्टर र हरियाली नजिक भएको करिब ३० हजार जनसङ्ख्याको सानो सहर सबैभन्दा राम्रो विकल्प हो भनेर प्रा. डा. राइनर शोल्त्सले निष्कर्ष दिन्छन्।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Blog / Tagebuch (ca. 10 Min. · Aufgaben 1–6 · R/F)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Blog / Tagebuch',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie den folgenden Blogbeitrag über einen ersten Winter auf dem Land. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Maike ist im vergangenen Sommer aus Hamburg in ein Dorf im Harz gezogen.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'dorfwechsel-tagebuch.de/mein-erster-winter-im-harz',
            subhead: 'Von Maike Sommer · 28. Februar · Kategorie: Umzug & Landleben',
            paragraphs: [
              {
                de: 'Liebe Leserinnen und Leser, seit letztem Juli wohne ich nicht mehr in meiner lauten Hamburger Mietwohnung, sondern in einem kleinen Dorf im Harz – und jetzt habe ich meinen allerersten echten Landwinter fast geschafft! Als Mitte Januar über Nacht vierzig Zentimeter Neuschnee fielen, schaute ich erst begeistert wie auf eine Postkarte. Doch meine Freude war morgens um sechs Uhr sofort verflogen, als ich bei minus acht Grad zwanzig Minuten lang die Einfahrt freischaufeln musste und meine Autotür komplett zugefroren war.',
                marks: [
                  ['seit letztem Juli wohne ich nicht mehr in meiner lauten Hamburger Mietwohnung, sondern in einem kleinen Dorf im Harz', 'clue'],
                  ['schaute ich erst begeistert wie auf eine Postkarte', 'trap'],
                  ['Doch meine Freude war morgens um sechs Uhr sofort verflogen, als ich bei minus acht Grad zwanzig Minuten lang die Einfahrt freischaufeln musste und meine Autotür komplett zugefroren war.', 'answer'],
                ],
              },
              {
                de: 'Auch der öffentliche Nahverkehr stellte mich in den kalten Wochen zweimal auf eine echte Probe. Als nach starkem Eisregen der frühe Linienbus zur Kreisstadt komplett ausfiel, stand ich ziemlich ratlos an der Haltestelle. Zum Glück bremste nach fünf Minuten Frau Albrecht aus dem Nachbarhaus neben mir, lud mich spontan ins Auto ein und fuhr mich trotz eines kleinen Umwegs pünktlich bis zum Bahnhof.',
                marks: [
                  ['frühe Linienbus zur Kreisstadt komplett ausfiel', 'clue'],
                  ['bremste nach fünf Minuten Frau Albrecht aus dem Nachbarhaus neben mir, lud mich spontan ins Auto ein und fuhr mich trotz eines kleinen Umwegs pünktlich bis zum Bahnhof.', 'answer'],
                ],
              },
              {
                de: 'Eine kleine Überraschung gab es bei den Nebenkosten. Unsere Kaltmiete für das kleine alte Fachwerkhaus ist zwar deutlich niedriger als in Hamburg, aber im Januar merkte ich schnell, wie viel Wärme durch die alten Holzfenster entweicht. Insgesamt musste ich für Brennholz und Heizöl spürbar mehr ausgeben als früher in meiner gut gedämmten Stadtwohnung – zum Glück hatten mich Freunde vorab gewarnt, etwas Geld zurückzulegen.',
                marks: [
                  ['Kaltmiete für das kleine alte Fachwerkhaus ist zwar deutlich niedriger als in Hamburg', 'trap'],
                  ['Insgesamt musste ich für Brennholz und Heizöl spürbar mehr ausgeben als früher in meiner gut gedämmten Stadtwohnung', 'answer'],
                ],
              },
              {
                de: 'Dafür erlebte ich im tiefsten Winter etwas, was ich in zehn Jahren Großstadt nie gekannt hatte: echte Wärme unter Nachbarn. Ende Januar organisierte die Dorfgemeinschaft ein kleines Winterfeuer am Sportplatz mit heißem Apfelsaft und Stockbrot. Eigentlich wollte ich nur eine halbe Stunde bleiben, aber am Ende redete ich über drei Stunden mit ganz verschiedenen Leuten und wurde sogar gleich in die örtliche Laufgruppe eingeladen.',
                marks: [
                  ['Ende Januar organisierte die Dorfgemeinschaft ein kleines Winterfeuer am Sportplatz', 'clue'],
                  ['redete ich über drei Stunden mit ganz verschiedenen Leuten und wurde sogar gleich in die örtliche Laufgruppe eingeladen.', 'answer'],
                ],
              },
              {
                de: 'Auch meine Einkaufsgewohnheiten haben sich seit dem Winter komplett verändert. Im Herbst fuhr ich aus alter Gewohnheit noch jeden Samstag zwanzig Kilometer zum großen Einkaufszentrum in der Kreisstadt. Seit Dezember kaufe ich jedoch fast alle täglichen Lebensmittel in unserem kleinen genossenschaftlichen Dorfladen und auf dem wöchentlichen Bauernstand direkt am Kirchplatz – das spart Zeit, Benzin und schont meine Nerven bei glatten Straßen.',
                marks: [
                  ['Im Herbst fuhr ich aus alter Gewohnheit noch jeden Samstag zwanzig Kilometer zum großen Einkaufszentrum', 'trap'],
                  ['Seit Dezember kaufe ich jedoch fast alle täglichen Lebensmittel in unserem kleinen genossenschaftlichen Dorfladen und auf dem wöchentlichen Bauernstand direkt am Kirchplatz', 'answer'],
                ],
              },
              {
                de: 'Mein ehrliches Fazit am Ende des Februars? Ein Winter auf dem Land verlangt warme Stiefel, Geduld und manchmal etwas Improvisation. Trotzdem freue ich mich jetzt riesig auf meinen ersten Frühling im eigenen Garten und kann mir überhaupt nicht vorstellen, jemals wieder in den hektischen Großstadttrubel zurückzukehren.',
                marks: [
                  ['verlangt warme Stiefel, Geduld und manchmal etwas Improvisation', 'trap'],
                  ['kann mir überhaupt nicht vorstellen, jemals wieder in den hektischen Großstadttrubel zurückzukehren.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Als im Januar viel Schnee fiel, blieb Maike den ganzen Morgen über begeistert.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Erster-Eindruck-vs.-Doch-Falle',
              en: 'First-Impression vs. Pivot Trap',
              ne: 'सुरुको रमाइलो र पछिको मोडको जाल',
            },
            evidence: 'Doch meine Freude war morgens um sechs Uhr sofort verflogen, als ich bei minus acht Grad zwanzig Minuten lang die Einfahrt freischaufeln musste und meine Autotür komplett zugefroren war.',
            explain: {
              en: 'Her excitement vanished ("war ... sofort verflogen") at 6:00 a.m. when she had to shovel snow for 20 minutes at -8°C and found her car door frozen shut.',
              ne: 'सुरुमा पोस्टकार्डजस्तै लागे पनि बिहान ६ बजे माइनस ८ डिग्रीमा २० मिनेट हिउँ सोहोर्नुपर्दा र कारको ढोका जम्दा उनको खुसी तुरुन्तै हरायो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Als der Bus wegen Glatteis ausfiel, brachte eine Nachbarin Maike mit dem Auto zum Bahnhof.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ereignis-Match',
              en: 'Direct-Event Match',
              ne: 'घटनाको सीधा मिलान',
            },
            evidence: 'bremste nach fünf Minuten Frau Albrecht aus dem Nachbarhaus neben mir, lud mich spontan ins Auto ein und fuhr mich trotz eines kleinen Umwegs pünktlich bis zum Bahnhof.',
            explain: {
              en: 'When the early bus was canceled after freezing rain, her neighbor Frau Albrecht spontaneously drove her to the train station on time.',
              ne: 'हिउँ-पानीले बस रद्द हुँदा छिमेकी फ्राउ अल्ब्रेक्टले आफ्नै कारमा चढाएर समयमै स्टेसन पुर्‍याइदिइन्।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Maike musste im Winter für das Heizen weniger bezahlen als früher in Hamburg.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Miete-vs.-Heizkosten-Falle',
              en: 'Rent vs. Heating-Cost Trap',
              ne: 'भाडा र हिटिङ खर्च साट्ने जाल',
            },
            evidence: 'Insgesamt musste ich für Brennholz und Heizöl spürbar mehr ausgeben als früher in meiner gut gedämmten Stadtwohnung',
            explain: {
              en: 'Only the base rent ("Kaltmiete") is lower; for firewood and heating oil she actually spent noticeably more than in her insulated Hamburg apartment.',
              ne: 'घरभाडा मात्र सस्तो हो; दाउरा र हिटिङ तेलमा भने पहिलेको ह्याम्बर्गको फ्ल्याटभन्दा धेरै खर्च लाग्यो।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Bei einem gemeinsamen Winterfeuer im Dorf knüpfte Maike viele neue Kontakte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Geplant-vs.-Erlebt',
              en: 'Planned vs. Actual Stay',
              ne: 'सोचेको र भएको समय मिलान',
            },
            evidence: 'Ende Januar organisierte die Dorfgemeinschaft ein kleines Winterfeuer am Sportplatz ... redete ich über drei Stunden mit ganz verschiedenen Leuten und wurde sogar gleich in die örtliche Laufgruppe eingeladen.',
            explain: {
              en: 'She planned to stay only 30 minutes at the village bonfire, ended up chatting for over three hours with many locals, and got invited to join the running group.',
              ne: 'आधा घण्टा मात्र बस्ने सोचेकी थिइन्, तर तीन घण्टाभन्दा बढी गाउँलेहरूसँग गफिइन् र दौडने समूहमा समेत निम्तो पाइन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Seit Dezember erledigt Maike ihre Lebensmitteleinkäufe vor allem im Einkaufszentrum der Kreisstadt.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Herbst-vs.-Winter-Wechsel',
              en: 'Autumn vs. Winter Shift Trap',
              ne: 'पहिले र अहिलेको बानी साट्ने जाल',
            },
            evidence: 'Seit Dezember kaufe ich jedoch fast alle täglichen Lebensmittel in unserem kleinen genossenschaftlichen Dorfladen und auf dem wöchentlichen Bauernstand direkt am Kirchplatz',
            explain: {
              en: 'Driving 20 km to the city mall was her old autumn habit; since December she buys almost all daily groceries in the local village shop and farm stand.',
              ne: 'सहरको मल जाने बानी त शरद ऋतुसम्म मात्र थियो; डिसेम्बरदेखि उनी लगभग सबै दैनिक सामान गाउँकै सहकारी पसल र किसान स्टलबाट किन्छिन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Maike möchte trotz des strengen Winters nicht mehr zurück in die Großstadt ziehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Fazit-Übereinstimmung',
              en: 'Final-Conclusion Match',
              ne: 'अन्तिम निष्कर्ष मिलान',
            },
            evidence: 'kann mir überhaupt nicht vorstellen, jemals wieder in den hektischen Großstadttrubel zurückzukehren.',
            explain: {
              en: 'Despite needing warm boots and patience in winter, she looks forward to spring and cannot imagine ever moving back to big-city bustle.',
              ne: 'चिसो हिउँदमा धैर्य चाहिने भए पनि उनी कहिल्यै ठुलो सहरको कोलाहलमा फर्किने कल्पना गर्न नसक्ने बताउँछिन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Zwei Pressetexte (ca. 20 Min. · Aufgaben 7–12 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Zwei Pressetexte',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die beiden kurzen Zeitungsartikel aus der Presse. Lösen Sie zu Text 1 die Aufgaben 7 bis 9 und zu Text 2 die Aufgaben 10 bis 12. Kreuzen Sie jeweils die zutreffende Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie viele Menschen wohnen in dem Schwarzwald-Dorf Waldbrunn?',
          options: [
            { key: 'a', text: 'Knapp zweihundert Einwohner.' },
            { key: 'b', text: 'Rund neunhundert Einwohner.' },
            { key: 'c', text: 'Mehr als dreitausend Einwohner.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Ein Laden gehört dem ganzen Dorf – Wie Genossenschaften das Land retten',
            subhead: 'Süddeutsche Regionalzeitung · Gesellschaft & Landleben',
            paragraphs: [
              {
                de: 'Als vor vier Jahren das letzte kleine Lebensmittelgeschäft in Waldbrunn im Schwarzwald schloss, war der Schock bei den rund neunhundert Einwohnern groß. Weder hatten plötzlich alle Kunden ins Internet gewechselt, noch waren die Ladenmieten im Ortskern gestiegen. Der bisherige Betreiber ging schlicht mit siebenundsechzig Jahren in den Ruhestand und fand trotz langer Suche keinen privaten Nachfolger.',
                marks: [
                  ['rund neunhundert Einwohnern', 'clue'],
                  ['Weder hatten plötzlich alle Kunden ins Internet gewechselt, noch waren die Ladenmieten im Ortskern gestiegen.', 'trap'],
                  ['ging schlicht mit siebenundsechzig Jahren in den Ruhestand und fand trotz langer Suche keinen privaten Nachfolger.', 'answer'],
                ],
              },
              {
                de: 'Besonders für ältere Menschen ohne eigenes Auto bedeutete das Aus des Ladens ein ernstes Alltagsproblem, weil der nächste Supermarkt zwölf Kilometer entfernt liegt. Doch statt zu resignieren, nahmen die Waldbrunner das Problem selbst in die Hand. Weder ein großer Handelskonzern noch eine Steuererhöhung der Gemeinde kam ins Spiel: Über zweihundert Einwohnerinnen und Einwohner gründeten eine eigene Genossenschaft und kauften jeweils Geschäftsanteile für hundertfünfzig Euro.',
                marks: [
                  ['Weder ein großer Handelskonzern noch eine Steuererhöhung der Gemeinde kam ins Spiel', 'trap'],
                  ['Über zweihundert Einwohnerinnen und Einwohner gründeten eine eigene Genossenschaft und kauften jeweils Geschäftsanteile für hundertfünfzig Euro.', 'answer'],
                ],
              },
              {
                de: 'Mit diesem Startkapital renovierten freiwillige Handwerker die alten Räume in nur vier Monaten und stellten zwei fest angestellte Verkäuferinnen aus dem Dorf ein. In den Regalen stehen heute neben alltäglichen Waren wie Milch, Nudeln und Waschmittel auch Honig, Käse und Kartoffeln von Bauernhöfen aus der direkten Nachbarschaft.',
                marks: [
                  ['zwei fest angestellte Verkäuferinnen aus dem Dorf', 'clue'],
                  ['Honig, Käse und Kartoffeln von Bauernhöfen aus der direkten Nachbarschaft', 'clue'],
                ],
              },
              {
                de: 'Besonders gut angenommen wird ein Detail, das anfangs kaum jemand für wichtig hielt: Neben der Brottheke richtete das Team zwei Holztische mit einer Kaffeemaschine ein. Statt nur einzelne Urlaubsgäste anzulocken oder als Büro vermietet zu werden, hat sich diese kleine Ecke rasch zum wichtigsten täglichen Treffpunkt für Senioren und neu zugezogene junge Familien entwickelt – hier erfährt man beim Frühstück sofort, was im Dorf los ist.',
                marks: [
                  ['Statt nur einzelne Urlaubsgäste anzulocken oder als Büro vermietet zu werden', 'trap'],
                  ['hat sich diese kleine Ecke rasch zum wichtigsten täglichen Treffpunkt für Senioren und neu zugezogene junge Familien entwickelt', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Alte Gleise, neuer Takt – Warum stillgelegte Regionalbahnen zurückkehren',
            subhead: 'Mitteldeutsche Allgemeine · Mobilität & Region',
            paragraphs: [
              {
                de: 'Jahrzehntelang wuchsen auf hunderten Kilometern alter Nebenbahnen in deutschen Landkreisen nur noch Büsche und junge Birken. Besonders in den siebziger und achtziger Jahren hatten Verkehrsbehörden viele dieser kleinen Linien eingestellt – meist nicht wegen beschädigter Brücken oder geplanter Autobahnen, sondern weil immer mehr Dorfbewohner auf das eigene Auto umstiegen und die Züge tagsüber fast leer fuhren.',
                marks: [
                  ['meist nicht wegen beschädigter Brücken oder geplanter Autobahnen', 'trap'],
                  ['sondern weil immer mehr Dorfbewohner auf das eigene Auto umstiegen und die Züge tagsüber fast leer fuhren.', 'answer'],
                ],
              },
              {
                de: 'Heute erlebt die Regionalbahn auf dem Land eine bemerkenswerte Rückkehr. Hohe Benzinpreise, Klimaschutzziele und der Wunsch vieler Berufspendler nach einer stressfreien Fahrt ohne Stau verändern den Blick auf die alten Schienen. Wo früher Busse eine ganze Stunde über kurvige Landstraßen brauchten, verbinden moderne, leise Züge ländliche Gemeinden wieder in zwanzig Minuten mit dem nächsten Oberzentrum.',
                marks: [
                  ['moderne, leise Züge ländliche Gemeinden wieder in zwanzig Minuten mit dem nächsten Oberzentrum', 'clue'],
                ],
              },
              {
                de: 'Ein viel beachtetes Beispiel ist die vor zwei Jahren wiedereröffnete „Taubertal-Bahn“. Vor dem Neustart zweifelten manche Skeptiker, ob morgens überhaupt genug Fahrgäste einsteigen würden oder ob nur Rentner am Wochenende damit Ausflüge machten. Tatsächlich übertraf die Nachfrage alle Prognosen: Schon im ersten Betriebsjahr nutzten deutlich mehr Berufstätige und Schüler die stündliche Verbindung als zuvor berechnet.',
                marks: [
                  ['nur Rentner am Wochenende damit Ausflüge machten', 'trap'],
                  ['Schon im ersten Betriebsjahr nutzten deutlich mehr Berufstätige und Schüler die stündliche Verbindung als zuvor berechnet.', 'answer'],
                ],
              },
              {
                de: 'Dennoch geht der Ausbau in vielen Regionen bislang nur langsam voran. Laut dem Verkehrsverband scheitern geplante Reaktivierungen kaum an mangelnder Nachfrage und erst recht nicht an der modernen Technik der neuen Akkuzüge. Die größten Bremsen bleiben langwierige Genehmigungsverfahren sowie fehlende finanzielle Mittel der Länder für die Sanierung alter Gleise und Bahnübergänge.',
                marks: [
                  ['kaum an mangelnder Nachfrage und erst recht nicht an der modernen Technik', 'trap'],
                  ['Die größten Bremsen bleiben langwierige Genehmigungsverfahren sowie fehlende finanzielle Mittel der Länder für die Sanierung alter Gleise und Bahnübergänge.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Warum musste der frühere Dorfladen in Waldbrunn laut Text 1 schließen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die meisten Dorfbewohner ihre Lebensmittel online bestellten.' },
              { key: 'b', label: 'b', text: 'Weil die Miete für die Geschäftsräume zu stark anstieg.' },
              { key: 'c', label: 'c', text: 'Weil der Besitzer in Rente ging und niemand den Laden übernahm.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Exclusion Trap',
              ne: '"weder … noch" अस्वीकार जाल',
            },
            evidence: 'Der bisherige Betreiber ging schlicht mit siebenundsechzig Jahren in den Ruhestand und fand trotz langer Suche keinen privaten Nachfolger.',
            explain: {
              en: 'Online shopping and higher rents are explicitly ruled out with "Weder … noch"; the owner retired at 67 without finding a private successor.',
              ne: 'अनलाइन किनमेल र बढेको भाडा दुवै कारण होइन ("Weder … noch"); साहु ६७ वर्षमा अवकाश हुँदा कोही उत्तराधिकारी नभेटिएर पसल बन्द भएको हो।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Wie wurde das Geld für den neuen Dorfladen aufgebracht?',
            options: [
              { key: 'a', label: 'a', text: 'Über zweihundert Einwohner kauften gemeinsam Anteile an einer Genossenschaft.' },
              { key: 'b', label: 'b', text: 'Ein großer Supermarktkonzern finanzierte die komplette Einrichtung.' },
              { key: 'c', label: 'c', text: 'Die Gemeindeverwaltung führte dafür eine neue Steuer ein.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Finanzierungs-Ausschluss-Falle',
              en: 'Ruled-Out-Funder Trap',
              ne: 'अस्वीकार गरिएको स्रोतको जाल',
            },
            evidence: 'Über zweihundert Einwohnerinnen und Einwohner gründeten eine eigene Genossenschaft und kauften jeweils Geschäftsanteile für hundertfünfzig Euro.',
            explain: {
              en: 'More than 200 residents founded a village cooperative and bought 150 Euro shares each; neither a retail chain nor higher taxes were involved.',
              ne: 'दुई सयभन्दा बढी गाउँलेले सहकारी खोलेर १५० युरोको सेयर किनेर रकम जुटाएका हुन्; न ठुलो चेन न कर वृद्धि संलग्न थियो।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Welche Bedeutung hat die kleine Kaffee-Ecke im neuen Dorfladen heute?',
            options: [
              { key: 'a', label: 'a', text: 'Sie wird hauptsächlich von Urlaubern auf der Durchreise genutzt.' },
              { key: 'b', label: 'b', text: 'Sie dient älteren Einwohnern und Neubürgern als täglicher Treffpunkt.' },
              { key: 'c', label: 'c', text: 'Sie wird vormittags als ruhiges Gemeinschaftsbüro vermietet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Statt-Gegensatz-Falle',
              en: 'Instead-Of Contrast Trap',
              ne: '"Statt" विपरीत अर्थको जाल',
            },
            evidence: 'hat sich diese kleine Ecke rasch zum wichtigsten täglichen Treffpunkt für Senioren und neu zugezogene junge Familien entwickelt',
            explain: {
              en: 'Rather than only drawing tourists or serving as an office, the coffee corner became the main daily meeting spot for seniors and newly arrived families.',
              ne: 'पर्यटक वा अफिसका लागि मात्र नभएर त्यो कफी कुना ज्येष्ठ नागरिक र नयाँ सरेका परिवारको दैनिक भेटघाट थलो बनेको छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Warum wurden in den 1970er- und 1980er-Jahren viele Nebenbahnen stillgelegt?',
            options: [
              { key: 'a', label: 'a', text: 'Weil zahlreiche alte Eisenbahnbrücken nicht mehr sicher waren.' },
              { key: 'b', label: 'b', text: 'Weil viele Menschen lieber Auto fuhren und die Züge zu leer blieben.' },
              { key: 'c', label: 'c', text: 'Weil statt der Schienen überall neue Autobahnen gebaut wurden.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-Sondern-Falle',
              en: 'Not-But Contrast Trap',
              ne: '"nicht … sondern" संरचनाको जाल',
            },
            evidence: 'sondern weil immer mehr Dorfbewohner auf das eigene Auto umstiegen und die Züge tagsüber fast leer fuhren.',
            explain: {
              en: 'The text rules out damaged bridges and highways ("nicht wegen...") and gives the real reason after "sondern": rising car use left trains nearly empty.',
              ne: 'पुल बिग्रेर वा हाइवे बनाउन होइन ("nicht wegen..."), बरु धेरैजसो गाउँले आफ्नै कारमा सरेर ट्रेन खाली चलेकाले बन्द गरिएका थिए।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was zeigte sich im ersten Jahr nach der Wiedereröffnung der „Taubertal-Bahn“?',
            options: [
              { key: 'a', label: 'a', text: 'Es fuhren deutlich mehr Berufspendler und Schüler mit als erwartet.' },
              { key: 'b', label: 'b', text: 'Fast ausschließlich ältere Ausflügler am Wochenende nutzten den Zug.' },
              { key: 'c', label: 'c', text: 'Die stündlichen Verbindungen blieben am frühen Morgen fast leer.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Skeptiker-vs.-Ergebnis-Falle',
              en: 'Skeptic-Doubt vs. Result Trap',
              ne: 'शङ्का र वास्तविक नतिजा साट्ने जाल',
            },
            evidence: 'Schon im ersten Betriebsjahr nutzten deutlich mehr Berufstätige und Schüler die stündliche Verbindung als zuvor berechnet.',
            explain: {
              en: 'Skeptics feared empty trains or only weekend retirees, but in reality far more commuters and students rode the hourly train than forecast.',
              ne: 'सुरुमा शङ्का गर्नेहरूले खाली होला वा अवकाशप्राप्त मात्र चढ्लान् भनेका थिए, तर वास्तवमा अपेक्षाभन्दा धेरै कर्मचारी र विद्यार्थी चढे।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was bremst laut dem Verkehrsverband heute noch viele neue Bahnprojekte auf dem Land?',
            options: [
              { key: 'a', label: 'a', text: 'Zu geringes Interesse der ländlichen Bevölkerung an Zugreisen.' },
              { key: 'b', label: 'b', text: 'Technische Schwächen bei den neuen umweltfreundlichen Akkuzügen.' },
              { key: 'c', label: 'c', text: 'Lange Genehmigungen und fehlendes Geld für die Gleissanierung.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kaum-vs.-Hauptgrund-Falle',
              en: 'Ruled-Out vs. Main-Barrier Trap',
              ne: 'अमुख्य र मुख्य बाधा छुट्याउने जाल',
            },
            evidence: 'Die größten Bremsen bleiben langwierige Genehmigungsverfahren sowie fehlende finanzielle Mittel der Länder für die Sanierung alter Gleise und Bahnübergänge.',
            explain: {
              en: 'Low demand and battery-train tech are explicitly rejected ("kaum an ... erst recht nicht an"); the real bottlenecks are lengthy approval processes and lack of state funding for old tracks.',
              ne: 'मागको कमी वा ब्याट्री ट्रेनको प्रविधि समस्या होइन; मुख्य अवरोध लामो स्वीकृति प्रक्रिया र पुराना लिक मर्मत गर्ने बजेटको अभाव हो।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (ca. 10 Min. · Aufgaben 13–19 · 1× '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie zuerst die Situationen 13 bis 19 und danach die zehn Anzeigen (a bis j). Finden Sie für jede Person die passende Anzeige. Wenn es für eine Situation keine geeignete Anzeige gibt, wählen Sie „0“. Jede Anzeige darf nur einmal verwendet werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Sie haben neu ein Haus mit Garten gemietet und möchten am Wochenende günstig eine Heckenschere und einen Rasenmäher ausleihen.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Wohnen, Umzug & Regionales Leben',
            cards: [
              {
                key: 'a',
                title: 'LandExpress Umzüge – Regionaler Transporter & Packservice',
                de: 'Sie ziehen aus der Stadt aufs Land oder ins Nachbardorf? Wir fahren auch samstags zu fairen Kilometerpreisen! Auf Wunsch übernehmen unsere kräftigen Helfer das komplette Einpacken Ihrer Möbel und liefern stabile Umzugskartons kostenlos zur Ausleihe vorab zu Ihnen.',
                marks: [
                  ['fahren auch samstags', 'answer'],
                  ['komplette Einpacken Ihrer Möbel und liefern stabile Umzugskartons kostenlos zur Ausleihe', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Dorf-Coworking „Alte Scheune“ in Buchholz',
                de: 'Schlechter Empfang zu Hause? Arbeiten Sie entspannt im ländlichen Raum! Wir bieten ruhige Schreibtische, ultraschnelles Glasfaser-WLAN und schalldichte Telefonkabinen für ungestörte Videokonferenzen. Geöffnet Montag bis Freitag (7:30–19:00 Uhr), nur fünf Gehminuten vom Regionalbahnhof Buchholz.',
                marks: [
                  ['ultraschnelles Glasfaser-WLAN und schalldichte Telefonkabinen für ungestörte Videokonferenzen', 'answer'],
                  ['Montag bis Freitag (7:30–19:00 Uhr), nur fünf Gehminuten vom Regionalbahnhof', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Bioland-Hof „Sonnenwiese“ – Regionale Gemüsekiste direkt vors Tor',
                de: 'Frische Ernte ohne Autofahrt! Jeden Mittwoch liefern unsere E-Transporter knackiges Saisongemüse, Obst und Ziegenkäse direkt vor Ihre Haustür in allen Gemeinden im Umkreis von zwanzig Kilometern. Abo jederzeit im Urlaub pausierbar.',
                marks: [
                  ['Saisongemüse, Obst und Ziegenkäse direkt vor Ihre Haustür', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Dorf-Geräteverleih „Grüner Daumen“ am Gemeindehaus',
                de: 'Warum teure Gartengeräte kaufen? Jeden Freitag (16:00–18:00 Uhr) und Samstag (9:00–12:00 Uhr) verleiht unser Nachbarschaftsverein gepflegte Rasenmäher, elektrische Heckenscheren, Leitern und Schubkarren gegen eine kleine Tagesgebühr von drei Euro.',
                marks: [
                  ['Rasenmäher, elektrische Heckenscheren', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Helle 3-Zimmer-Wohnung im renovierten Bauernhof (Mühlental)',
                de: 'Ruhiges Wohnen mitten im Grünen! 85 m², großer Südbalkon, eigener kleiner Gemüsegarten zur freien Nutzung und Autostellplatz inklusive. Kaltmiete 680 Euro monatlich, direkte Busverbindung zur Kreisstadt. Hunde und Katzen sind bei uns ausdrücklich willkommen!',
                marks: [
                  ['eigener kleiner Gemüsegarten', 'answer'],
                  ['Kaltmiete 680 Euro monatlich', 'clue'],
                  ['Hunde und Katzen sind bei uns ausdrücklich willkommen!', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Ferienhaus „Waldblick“ – Auszeit auf dem Land',
                de: 'Erholung pur am Waldrand! Gemütliches Holzhaus für bis zu vier Gäste mit Terrasse und Kaminofen, wochenweise buchbar von Mai bis Oktober. Ideal für Wanderer und Familien – aus Allergiegründen sind leider keine Haustiere erlaubt und keine Dauervermietung möglich.',
                marks: [
                  ['wochenweise buchbar von Mai bis Oktober', 'trap'],
                  ['leider keine Haustiere erlaubt', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Sanierte 2-Zimmer-Wohnung „Altstadt-Perle“ im Zentrum',
                de: 'Mitten im Stadtleben! 52 m² im zweiten Obergeschoss, moderne Einbauküche, zwei Minuten zur Straßenbahn und zu Cafés. Kaltmiete 790 Euro. Hinweis: kein Garten und leider keine Hundehaltung gestattet.',
                marks: [
                  ['Mitten im Stadtleben', 'trap'],
                  ['kein Garten und leider keine Hundehaltung gestattet', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Landfrauen-Werkstatt – Regional backen & einkochen am Samstag',
                de: 'Lust auf traditionelle Dorfküche? Am Samstag (10:00–14:00 Uhr) lernen Sie im Bürgerhaus Schritt für Schritt, wie man im echten Steinofen knuspriges Bauernbrot backt und saisonale Marmeladen herstellt. Alle regionalen Zutaten inklusive, keine Vorkenntnisse nötig.',
                marks: [
                  ['Am Samstag (10:00–14:00 Uhr)', 'answer'],
                  ['im echten Steinofen knuspriges Bauernbrot backt', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Bürgerbus-Verein Neustadt – Freiwillige Fahrerinnen & Fahrer gesucht!',
                de: 'Bleiben Sie aktiv und helfen Sie Ihrer Gemeinde! Wer einen normalen Autoführerschein (Klasse B) besitzt und ein- bis zweimal im Monat halbtags Zeit hat, unterstützt unsere älteren Mitbürger bei Einkaufs- und Arztfahrten. Kostenlose Sicherheitseinweisung inklusive.',
                marks: [
                  ['normalen Autoführerschein (Klasse B)', 'answer'],
                  ['ein- bis zweimal im Monat', 'clue'],
                  ['älteren Mitbürger bei Einkaufs- und Arztfahrten', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Infoabend „Altes Haus auf dem Land kaufen“ – Experten-Check',
                de: 'Traum vom Fachwerkhaus oder teure Kostenfalle? Ein unabhängiger Bausachverständiger erklärt jeden ersten Dienstag im Monat (18:30 Uhr, Rathaus-Saal), wie man Dach, Heizung, Feuchtigkeit und Renovierungskosten vor dem Kauf realistisch einschätzt. Eintritt frei.',
                marks: [
                  ['unabhängiger Bausachverständiger erklärt', 'answer'],
                  ['Dach, Heizung, Feuchtigkeit und Renovierungskosten vor dem Kauf realistisch einschätzt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre Schwester möchte mit ihrem Hund aufs Land ziehen und sucht dort eine bezahlbare Mietwohnung mit eigenem kleinem Garten.',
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
              de: 'Haustier-und-Garten-Match',
              en: 'Pet & Garden Match',
              ne: 'घरपालुवा जनावर र बगैँचा मिलान',
            },
            evidence: 'eigener kleiner Gemüsegarten zur freien Nutzung ... Kaltmiete 680 Euro monatlich ... Hunde und Katzen sind bei uns ausdrücklich willkommen!',
            explain: {
              en: 'Ad e offers an affordable 3-room village apartment (680 Euro cold) with a private vegetable garden and explicitly welcomes dogs. Ad g is in the city center with no garden and no dogs.',
              ne: 'विज्ञापन e मा गाउँमा सस्तो (६८० युरो) फ्ल्याट, आफ्नै सानो तरकारी बारी र कुकुर राख्न पूर्ण अनुमति छ। विज्ञापन g सहरमा छ र कुकुर-बगैँचा दुवै छैनन्।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihr Kollege hat zu Hause im Dorf sehr langsames Internet und sucht werktags in Bahnhofsnähe einen ruhigen Platz für seine Videokonferenzen.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Wir bieten ruhige Schreibtische, ultraschnelles Glasfaser-WLAN und schalldichte Telefonkabinen für ungestörte Videokonferenzen. Geöffnet Montag bis Freitag (7:30–19:00 Uhr), nur fünf Gehminuten vom Regionalbahnhof Buchholz.',
            explain: {
              en: 'Ad b checks every requirement: fiber Wi-Fi, soundproof booths for video calls, open weekdays (Mon–Fri), and 5 minutes on foot from the regional train station.',
              ne: 'विज्ञापन b मा सबै कुरा मिल्छ: छिटो फाइबर वाइफाइ, शान्त भिडियो-कल बुथ, सोमबार-शुक्रबार खुला र क्षेत्रीय रेल स्टेसनबाट ५ मिनेटमै।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ein befreundetes Paar möchte ein älteres Dorfhaus kaufen und sich vorher fachkundig über mögliche Renovierungskosten beraten lassen.',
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
            answer: 'j',
            trapTag: {
              de: 'Experten-Beratungs-Match',
              en: 'Expert-Advice Match',
              ne: 'विज्ञ परामर्श मिलान',
            },
            evidence: 'Ein unabhängiger Bausachverständiger erklärt jeden ersten Dienstag im Monat (18:30 Uhr, Rathaus-Saal), wie man Dach, Heizung, Feuchtigkeit und Renovierungskosten vor dem Kauf realistisch einschätzt.',
            explain: {
              en: 'Ad j offers a free monthly info evening with an independent building expert explaining how to assess roof, heating, damp, and renovation costs before buying an old rural house.',
              ne: 'विज्ञापन j मा स्वतन्त्र भवन विज्ञले पुरानो गाउँको घर किन्नुअघि छानो, हिटिङ र मर्मत खर्च कसरी मूल्याङ्कन गर्ने भनी निःशुल्क जानकारी दिन्छन्।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihre Eltern wollen im November für zwei Wochen ein Ferienhaus auf dem Land mieten und unbedingt ihren Hund mitbringen.',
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
              de: 'Null-Falle (Saison & Haustierverbot)',
              en: 'Zero-Match Trap (Season & No Pets)',
              ne: 'शून्य उत्तरको जाल (मौसम र कुकुर निषेध)',
            },
            evidence: 'wochenweise buchbar von Mai bis Oktober ... leider keine Haustiere erlaubt',
            explain: {
              en: 'This is the mandatory "0" (no match)! Holiday house f fails twice: it is only bookable May to October (not November) AND bans pets ("keine Haustiere erlaubt"). Ad e allows dogs, but is a long-term rental apartment rather than a two-week holiday house.',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन f मेदेखि अक्टोबरसम्म मात्र बुक हुन्छ (नोभेम्बर होइन) र कुकुर पनि निषेध छ। विज्ञापन e मा कुकुर पाइन्छ, तर त्यो दुई हप्ताको होलिडे घर होइन दीर्घकालीन फ्ल्याट हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Sie ziehen am Samstag in ein Nachbardorf um und suchen eine Firma, die beim Einpacken hilft und Umzugskartons verleiht.',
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
              de: 'Service-Dreifach-Match',
              en: 'Three-Service Match',
              ne: 'तीनवटै सेवा मिलान',
            },
            evidence: 'Wir fahren auch samstags zu fairen Kilometerpreisen! Auf Wunsch übernehmen unsere kräftigen Helfer das komplette Einpacken Ihrer Möbel und liefern stabile Umzugskartons kostenlos zur Ausleihe',
            explain: {
              en: 'Ad a operates on Saturdays, includes optional packing help, and lends sturdy moving boxes free of charge.',
              ne: 'विज्ञापन a शनिबार पनि चल्छ, सामान प्याक गर्न सघाउँछ र बलिया कार्टुन निःशुल्क सापटी दिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihre Nachbarin möchte an einem Samstag lernen, wie man traditionelles Bauernbrot in einem Steinofen backt.',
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
              de: 'Tag-und-Inhalt-Match',
              en: 'Day & Activity Match',
              ne: 'दिन र क्रियाकलाप मिलान',
            },
            evidence: 'Am Samstag (10:00–14:00 Uhr) lernen Sie im Bürgerhaus Schritt für Schritt, wie man im echten Steinofen knuspriges Bauernbrot backt',
            explain: {
              en: 'Ad h is a Saturday workshop teaching beginners step by step how to bake traditional farmhouse bread in a real stone oven.',
              ne: 'विज्ञापन h शनिबारको कार्यशाला हो जहाँ ढुङ्गाको भट्टीमा परम्परागत गाउँले पाउरोटी पकाउन सिकाइन्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr pensionierter Onkel hat einen Pkw-Führerschein und möchte ab und zu ehrenamtlich ältere Menschen im Dorf zum Arzt oder Einkaufen fahren.',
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
            answer: 'i',
            trapTag: {
              de: 'Ehrenamt-Match',
              en: 'Volunteer-Role Match',
              ne: 'स्वयंसेवी भूमिका मिलान',
            },
            evidence: 'Wer einen normalen Autoführerschein (Klasse B) besitzt und ein- bis zweimal im Monat halbtags Zeit hat, unterstützt unsere älteren Mitbürger bei Einkaufs- und Arztfahrten.',
            explain: {
              en: 'Ad i seeks volunteer drivers with a standard Class B car license once or twice a month to drive older residents to shopping and doctor visits.',
              ne: 'विज्ञापन i मा सामान्य कार लाइसेन्स (Klasse B) भएकाले महिनामा एक-दुई पटक वृद्ध गाउँलेलाई डाक्टर वा किनमेलमा पुर्‍याउने स्वयंसेवी काम छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (ca. 15 Min. · Aufgaben 20–26 · Ja/Nein)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Regionalzeitung wird die Frage diskutiert: „Sollten Unternehmen mehr Homeoffice ermöglichen, damit Beschäftigte wieder leichter auf dem Land leben können?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Patrick dafür, dass Unternehmen mehr Homeoffice ermöglichen, damit Menschen leichter auf dem Land leben können?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Mehr Homeoffice für das Leben auf dem Land?',
            cards: [
              {
                key: '20',
                title: 'Anke, 38, Landkreis Lüneburg',
                de: 'Seit ich vier Tage pro Woche im Homeoffice arbeite, konnten wir endlich aus der teuren Großstadt in ein kleines Dorf ziehen. Ich spare täglich zwei Stunden im Stau, kaufe mittags beim örtlichen Bäcker ein und habe nachmittags mehr Ruhe für meine Kinder. Mehr Homeoffice belebt unsere Dörfer spürbar – ich bin eindeutig dafür.',
                marks: [
                  ['Mehr Homeoffice belebt unsere Dörfer spürbar', 'clue'],
                  ['ich bin eindeutig dafür.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Bernd, 56, Regensburg',
                de: 'Klingt erst einmal schön, aber in meinem kleinen Metallbetrieb kann niemand eine Drehmaschine mit nach Hause nehmen – genau wie Pflegekräfte, Handwerker oder Verkäuferinnen. Wenn gut bezahlte Büroangestellte wegen Homeoffice aufs Land drängen, steigen bei uns nur die Hauspreise für Einheimische. Deshalb halte ich von diesem Weg überhaupt nichts.',
                marks: [
                  ['Klingt erst einmal schön', 'trap'],
                  ['Deshalb halte ich von diesem Weg überhaupt nichts.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 21, Bamberg',
                de: 'Als ich aus Kathmandu nach Deutschland kam, haben mich die hohen Mieten in den Großstädten richtig erschreckt. Wenn Firmen zwei oder drei Tage Arbeit von zu Hause erlauben, können junge Berufstätige bezahlbar in kleinen Orten im Umland wohnen und trotzdem für wichtige Teamtreffen ins Büro fahren. Diese Möglichkeit unterstütze ich aus voller Überzeugung.',
                marks: [
                  ['können junge Berufstätige bezahlbar in kleinen Orten im Umland wohnen', 'clue'],
                  ['Diese Möglichkeit unterstütze ich aus voller Überzeugung.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Claudia, 47, Kassel',
                de: 'Ich liebe die Natur auf dem Land wirklich sehr und habe zwei Jahre lang fast nur von einem Dorf aus remote gearbeitet. Doch auf Dauer fühlte ich mich schrecklich einsam, jede zweite Videokonferenz brach wegen schlechten Internets ab und der spontane Austausch mit Kollegen fehlte komplett. Gegen noch mehr Homeoffice auf dem Land spreche ich mich klar aus.',
                marks: [
                  ['Ich liebe die Natur auf dem Land wirklich sehr', 'trap'],
                  ['Gegen noch mehr Homeoffice auf dem Land spreche ich mich klar aus.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Rainer, 63, Marburg',
                de: 'Natürlich wünschen sich viele Gemeinden junge Familien als neue Nachbarn. Ich beobachte aber leider, dass viele zugezogene Homeoffice-Kräfte morgens die Tür schließen, alles online bestellen und weder im Sportverein noch bei der Feuerwehr mitmachen. Wenn Dörfer bloß günstige Schreibtisch-Orte für Großstädter werden, lehne ich diesen Trend entschieden ab.',
                marks: [
                  ['Natürlich wünschen sich viele Gemeinden junge Familien', 'trap'],
                  ['lehne ich diesen Trend entschieden ab.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Nadia, 31, Trier',
                de: 'Ohne meine drei Homeoffice-Tage hätten mein Mann und ich unseren Heimatort längst verlassen müssen, um näher an meinem Arbeitgeber zu wohnen. So leben wir direkt neben den Großeltern, unsere Tochter besucht die kleine Dorfschule und wir müssen nicht jeden Tag neunzig Minuten pendeln. Großzügigere Homeoffice-Regeln sind für das Land ein echter Gewinn!',
                marks: [
                  ['Ohne meine drei Homeoffice-Tage hätten mein Mann und ich unseren Heimatort längst verlassen müssen', 'clue'],
                  ['Großzügigere Homeoffice-Regeln sind für das Land ein echter Gewinn!', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Sven, 42, Kiel',
                de: 'Klar muss man das Internet auf dem Land weiter ausbauen, da gibt es noch Lücken. Aber je mehr Betriebe flexibles Arbeiten von zu Hause zulassen, desto weniger Autos verstopfen morgens die Landstraßen und desto leichter bleiben Dorfläden und Grundschulen erhalten. Unternehmen sollten Homeoffice deshalb unbedingt weiter fördern.',
                marks: [
                  ['da gibt es noch Lücken', 'trap'],
                  ['Unternehmen sollten Homeoffice deshalb unbedingt weiter fördern.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Anke dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Direkte-Zustimmung',
              en: 'Clear-Support Signal',
              ne: 'स्पष्ट समर्थन सङ्केत',
            },
            evidence: 'Mehr Homeoffice belebt unsere Dörfer spürbar – ich bin eindeutig dafür.',
            explain: {
              en: 'Anke saved two hours of commuting daily by moving to a village with 4 home-office days and explicitly says "ich bin eindeutig dafür".',
              ne: 'हप्तामा चार दिन घरबाट काम गर्दा दैनिक दुई घण्टा बचत भएको र गाउँमा रौनक बढेको भन्दै आन्केले स्पष्ट समर्थन ("eindeutig dafür") गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Bernd dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Klingt-schön-Aber-Falle',
              en: 'Sounds-Nice-But Trap',
              ne: '"राम्रो लाग्छ तर..." मोडको जाल',
            },
            evidence: 'Deshalb halte ich von diesem Weg überhaupt nichts.',
            explain: {
              en: 'Bernd argues many jobs cannot be done remotely and warns that city office staff push up rural house prices, concluding "halte ich ... überhaupt nichts" (= against).',
              ne: 'धेरै पेसामा घरबाट काम सम्भव नहुने र सहरका कर्मचारी आउँदा गाउँमा घरको मूल्य बढ्ने भन्दै बेर्न्डले यो विचार पूरै अस्वीकार गर्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Wohnraum-Argument',
              en: 'Affordable-Housing Support',
              ne: 'सस्तो आवासको तर्कबाट समर्थन',
            },
            evidence: 'Diese Möglichkeit unterstütze ich aus voller Überzeugung.',
            explain: {
              en: 'Lakshmi fully backs hybrid home office ("unterstütze ich aus voller Überzeugung") so young professionals can afford living in smaller surrounding towns.',
              ne: 'युवाहरूले वरपरका साना ठाउँमा सस्तोमा बस्न पाउने भएकाले लक्ष्मीले यसलाई पूर्ण विश्वासका साथ समर्थन ("aus voller Überzeugung") गर्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Claudia dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Natur-Lob-Falle',
              en: 'Nature-Praise Distractor Trap',
              ne: 'प्रकृतिको तारिफले झुक्क्याउने जाल',
            },
            evidence: 'Gegen noch mehr Homeoffice auf dem Land spreche ich mich klar aus.',
            explain: {
              en: 'Even though Claudia loves nature, she felt isolated with weak rural internet during two remote years and clearly speaks out against it.',
              ne: 'प्रकृति मन परे पनि दुई वर्षको अनुभवमा एक्लोपन र कमजोर इन्टरनेट झेलेकाले क्लाउडियाले यसको स्पष्ट विरोध ("Gegen ... spreche ich mich klar aus") गर्छिन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Rainer dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Natürlich-Aber-Falle',
              en: 'Of-Course-But Trap',
              ne: '"स्वाभाविक हो तर..." मोडको जाल',
            },
            evidence: 'Wenn Dörfer bloß günstige Schreibtisch-Orte für Großstädter werden, lehne ich diesen Trend entschieden ab.',
            explain: {
              en: 'Rainer fears newcomers working remotely won’t join village clubs or volunteer life and firmly rejects the trend ("lehne ich ... entschieden ab").',
              ne: 'बाहिरबाट आएकाहरू गाउँको सामाजिक जीवनमा नजोडिए गाउँ सस्तो अफिस मात्र बन्ने डरले राइनरले यसलाई कडा अस्वीकार गर्छन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Nadia dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Familien-Vorteil-Match',
              en: 'Family-Benefit Support',
              ne: 'परिवारको फाइदाबाट समर्थन',
            },
            evidence: 'Großzügigere Homeoffice-Regeln sind für das Land ein echter Gewinn!',
            explain: {
              en: 'Three home-office days let Nadia’s family stay in their home village near grandparents; she calls more generous home-office rules "ein echter Gewinn" (a real win).',
              ne: 'हप्तामा तीन दिन घरबाट काम गर्न पाएर आफ्नै गाउँमै हजुरबा-हजुरआमा नजिक बस्न पाएको भन्दै नादियाले यसलाई साँच्चिकै लाभ ("ein echter Gewinn") भन्छिन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Sven dafür, dass Unternehmen mehr Homeoffice für das Leben auf dem Land ermöglichen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klar-Aber-Umkehr',
              en: 'Concession-Then-Support',
              ne: 'कमजोरी स्वीकार्दै समर्थन',
            },
            evidence: 'Unternehmen sollten Homeoffice deshalb unbedingt weiter fördern.',
            explain: {
              en: 'Sven admits rural internet still has gaps, but argues home office cuts traffic and keeps village shops and schools alive, urging firms to expand it ("unbedingt weiter fördern").',
              ne: 'गाउँमा इन्टरनेट अझै सुधार्न बाँकी भए पनि यसले ट्राफिक घटाउने र गाउँका पसल-स्कुल बचाउने भन्दै स्वेनले अनिवार्य प्रवर्द्धन गर्नुपर्छ भन्छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Hinweise (ca. 10 Min. · Aufgaben 27–30 · MC3)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Hinweise',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die folgende Haus- und Gartenordnung einer ländlichen Wohnanlage. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Haus- und Gartenordnung · Wohnanlage „Am Dorfbach“',
            subhead: 'Wohnungsgenossenschaft Sonnenberg eG · Gültig für alle Mietparteien ab April',
            paragraphs: [
              {
                de: '1. Ruhezeiten und Gartengeräte: In unserer Wohnanlage gilt die allgemeine Nachtruhe von 22:00 bis 6:00 Uhr. Motorbetriebene oder elektrische Gartengeräte wie Rasenmäher und Heckenscheren dürfen werktags (Montag bis Samstag) zwischen 7:00 und 19:00 Uhr verwendet werden – ausgenommen ist die strikte Mittagsruhe von 13:00 bis 15:00 Uhr. An Sonn- und gesetzlichen Feiertagen bleiben sämtliche lauten Geräte komplett ausgeschaltet; leises Gießen oder Unkrautjäten von Hand ist selbstverständlich erlaubt.',
                marks: [
                  ['werktags (Montag bis Samstag) zwischen 7:00 und 19:00 Uhr verwendet werden – ausgenommen ist die strikte Mittagsruhe von 13:00 bis 15:00 Uhr.', 'answer'],
                  ['An Sonn- und gesetzlichen Feiertagen bleiben sämtliche lauten Geräte komplett ausgeschaltet', 'trap'],
                ],
              },
              {
                de: '2. Gemeinschaftsgarten und Kompost: Jede Mietpartei kann auf Wunsch ein eigenes Gemüsebeet von zehn Quadratmetern kostenlos bewirtschaften; die Verteilung erfolgt jedes Frühjahr über den gewählten Hausbeirat. Pflanzliche Gartenabfälle wie Herbstlaub, Rasenschnitt und kleine unbehandelte Zweige gehören in die hölzernen Kompostboxen hinter dem Geräteschuppen. Gekochte Speisereste, Fleisch, Käse oder Plastik dürfen hingegen keinesfalls auf den Kompost geworfen werden, da sie Ratten anlocken – nutzen Sie dafür bitte die braune Biotonne beziehungsweise den Restmüll.',
                marks: [
                  ['Herbstlaub, Rasenschnitt und kleine unbehandelte Zweige gehören in die hölzernen Kompostboxen', 'trap'],
                  ['Gekochte Speisereste, Fleisch, Käse oder Plastik dürfen hingegen keinesfalls auf den Kompost geworfen werden', 'answer'],
                ],
              },
              {
                de: '3. Grillen und Familienfeiern im Hof: Das Grillen im Gemeinschaftsgarten ist mit Elektro- oder Gasgrills bis spätestens 21:30 Uhr erlaubt; offene Holzkohlegrills sind wegen der Rauchentwicklung in der Nähe unserer alten Holzscheune grundsätzlich verboten. Wer eine größere Familienfeier mit mehr als zehn Gästen im Innenhof veranstalten möchte, kündigt diese mindestens sieben Tage vorher gut sichtbar am schwarzen Brett im Treppenhaus an. Eine Nutzungsgebühr für den Hof fällt für Bewohner nicht an.',
                marks: [
                  ['offene Holzkohlegrills sind wegen der Rauchentwicklung in der Nähe unserer alten Holzscheune grundsätzlich verboten.', 'trap'],
                  ['Wer eine größere Familienfeier mit mehr als zehn Gästen im Innenhof veranstalten möchte, kündigt diese mindestens sieben Tage vorher gut sichtbar am schwarzen Brett im Treppenhaus an.', 'answer'],
                  ['Eine Nutzungsgebühr für den Hof fällt für Bewohner nicht an.', 'trap'],
                ],
              },
              {
                de: '4. Fahrräder, Kinderwagen und Sperrmüll: Fahrräder werden ausschließlich im überdachten Fahrradständer neben dem Hoftor abgestellt. Treppenhäuser und Kellergänge müssen als Fluchtwege jederzeit frei bleiben; lediglich zusammenklappbare Kinderwagen dürfen vorübergehend in der markierten Nische im Erdgeschoss stehen. Sperrmüll darf frühestens am Abend vor dem offiziellen Abholtermin an den Straßenrand gestellt werden.',
                marks: [
                  ['ausschließlich im überdachten Fahrradständer neben dem Hoftor', 'clue'],
                  ['Treppenhäuser und Kellergänge müssen als Fluchtwege jederzeit frei bleiben', 'clue'],
                ],
              },
              {
                de: '5. Winterdienst und Haustiere: Zwischen November und März übernehmen die Mietparteien laut ausgehängtem Plan wöchentlich im Wechsel das Schneeräumen und Streuen des Gehwegs vor dem Haus. Wer während seiner eingeteilten Woche verreist oder krank ist, muss eigenständig eine Vertretung innerhalb der Hausgemeinschaft organisieren – eine Meldung im Rathaus ersetzt diesen Dienst nicht. Kleintiere wie Kaninchen oder Hamster sind frei erlaubt, während für Hunde und Katzen vor dem Einzug eine schriftliche Genehmigung der Genossenschaft notwendig ist.',
                marks: [
                  ['Wer während seiner eingeteilten Woche verreist oder krank ist, muss eigenständig eine Vertretung innerhalb der Hausgemeinschaft organisieren', 'answer'],
                  ['eine Meldung im Rathaus ersetzt diesen Dienst nicht.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann dürfen Bewohner der Wohnanlage einen elektrischen Rasenmäher benutzen?',
            options: [
              { key: 'a', label: 'a', text: 'Werktags durchgehend von 7:00 bis 19:00 Uhr ohne Unterbrechung.' },
              { key: 'b', label: 'b', text: 'Werktags von 7:00 bis 13:00 Uhr und von 15:00 bis 19:00 Uhr.' },
              { key: 'c', label: 'c', text: 'Auch am Sonntagnachmittag nach Ende der Mittagsruhe.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausgenommen-Mittagsruhe-Falle',
              en: 'Midday-Quiet-Hours Trap',
              ne: 'दिउँसोको शान्त समय छुटाउने जाल',
            },
            evidence: 'dürfen werktags (Montag bis Samstag) zwischen 7:00 und 19:00 Uhr verwendet werden – ausgenommen ist die strikte Mittagsruhe von 13:00 bis 15:00 Uhr.',
            explain: {
              en: 'Watch "ausgenommen ist die strikte Mittagsruhe von 13:00 bis 15:00 Uhr": weekday mowing runs 7:00–13:00 and 15:00–19:00, and noisy tools stay off all Sunday.',
              ne: 'दिउँसो १ देखि ३ बजेसम्म शान्त समय ("Mittagsruhe") बाहेक मात्र सोमबार-शनिबार घाँस काट्ने मेसिन चलाउन पाइन्छ; आइतबार पूरै बन्द राख्नुपर्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Welche Abfälle dürfen NICHT in die hölzernen Kompostboxen gelangen?',
            options: [
              { key: 'a', label: 'a', text: 'Herbstlaub und geschnittenes Gras aus dem Garten.' },
              { key: 'b', label: 'b', text: 'Kleine unbehandelte Zweige von Sträuchern.' },
              { key: 'c', label: 'c', text: 'Gekochte Essensreste, Fleisch oder Plastik.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Erlaubt-vs.-Verboten-Falle',
              en: 'Allowed vs. Forbidden Swap Trap',
              ne: 'मिल्ने र नमिल्ने फोहोर साट्ने जाल',
            },
            evidence: 'Gekochte Speisereste, Fleisch, Käse oder Plastik dürfen hingegen keinesfalls auf den Kompost geworfen werden',
            explain: {
              en: 'Leaves, grass clippings, and untreated twigs belong in the compost boxes; cooked food scraps, meat, cheese, and plastic are strictly forbidden ("keinesfalls") because they attract rats.',
              ne: 'पातेपतिङ्गर, घाँस र साना हाँगा कम्पोस्टमा हाल्न मिल्छ; पाकेको खाना, मासु, चिज र प्लास्टिक मुसा आउने डरले कम्पोस्टमा हाल्न कडाइका साथ निषेध ("keinesfalls") छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was muss man beachten, wenn man eine Gartenfeier mit fünfzehn Gästen plant?',
            options: [
              { key: 'a', label: 'a', text: 'Man muss die Feier spätestens sieben Tage vorher am schwarzen Brett ankündigen.' },
              { key: 'b', label: 'b', text: 'Man darf zu diesem Anlass einen Holzkohlegrill neben der Scheune anzünden.' },
              { key: 'c', label: 'c', text: 'Man muss für die Nutzung des Innenhofs eine kleine Gebühr zahlen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Schwellenwert-und-Verbot-Falle',
              en: 'Threshold & Ban Trap',
              ne: 'संख्या सीमा र निषेधको जाल',
            },
            evidence: 'Wer eine größere Familienfeier mit mehr als zehn Gästen im Innenhof veranstalten möchte, kündigt diese mindestens sieben Tage vorher gut sichtbar am schwarzen Brett im Treppenhaus an.',
            explain: {
              en: 'Fifteen guests exceeds ten, so it must be posted on the stairwell noticeboard at least 7 days ahead. Charcoal grills remain banned and there is no fee for residents.',
              ne: '१५ पाहुना १० भन्दा बढी भएकाले कम्तीमा ७ दिनअगाडि सूचना पाटीमा टाँस्नुपर्छ। कोइला ग्रिल सधैँ निषेध छ र आँगनको शुल्क लाग्दैन।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was muss eine Mietpartei tun, wenn sie in ihrer Winterdienst-Woche im Urlaub ist?',
            options: [
              { key: 'a', label: 'a', text: 'Sie meldet ihre Abwesenheit rechtzeitig im Rathaus an.' },
              { key: 'b', label: 'b', text: 'Sie organisiert selbst jemanden im Haus, der den Dienst übernimmt.' },
              { key: 'c', label: 'c', text: 'Sie bittet die Hausverwaltung, eine fremde Firma zu beauftragen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Eigenverantwortungs-Match',
              en: 'Self-Replacement Rule Match',
              ne: 'आफैँ सट्टा व्यवस्था गर्ने नियम मिलान',
            },
            evidence: 'Wer während seiner eingeteilten Woche verreist oder krank ist, muss eigenständig eine Vertretung innerhalb der Hausgemeinschaft organisieren',
            explain: {
              en: 'Anyone traveling or ill during their snow-clearing week must arrange their own replacement within the building; notifying the town hall does not replace this duty.',
              ne: 'आफ्नो पालोको हप्तामा बिदा वा बिरामी परे घरकै अरू छिमेकीसँग आफैँ सट्टा मिलाउनुपर्छ; नगरपालिकामा खबर गरेर यो दायित्व टर्दैन।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (60 Minuten · 3 Aufgaben)
  // ===========================================================================
  schreiben: {
    minutes: 60,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Persönliche E-Mail (~80 Wörter · 40 Punkte · du)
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
          'Sie haben am vergangenen Wochenende Ihren Cousin besucht, der vor Kurzem in ein kleines Dorf in Bayern gezogen ist. Schreiben Sie Ihrer Freundin Miriam eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie das kleine Dorf in Bayern und wie Ihr Besuch bei Ihrem Cousin war.',
            en: 'Describe the small Bavarian village and how your visit to your cousin went.',
            ne: 'बाभेरियाको सानो गाउँ र आफ्नो दाजु/भाइको घरमा भएको भेटघाट कस्तो रह्यो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Erklären Sie, welche Unterschiede zum Leben in der Großstadt Ihnen besonders aufgefallen sind.',
            en: 'Explain which differences compared to city life stood out to you most.',
            ne: 'ठुलो सहरको जीवनभन्दा कुन-कुन फरक कुरा तपाईंलाई विशेष लाग्यो खुलाउनुहोस्।',
          },
          {
            de: 'Laden Sie Miriam ein, Sie im nächsten Monat dorthin zu begleiten, und schlagen Sie einen Termin vor.',
            en: 'Invite Miriam to come visit with you next month and suggest a date.',
            ne: 'अर्को महिना त्यहाँ सँगै घुम्न जान मिरियमलाई निम्तो दिनुहोस् र एउटा मिति प्रस्ताव गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered vividly, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph breaks and natural B1 connectors (obwohl, außerdem, weil, deshalb).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (obwohl, außerdem, weil, deshalb)।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Concrete rural/city vocabulary (Fachwerkhäuser, Dorfladen, Straßenlärm, Nachbarn, frischer Käse) instead of flat A1 words.',
            ne: 'सरल शब्द दोहोर्‍याउनुको सट्टा गाउँ र सहरसम्बन्धी ठोस शब्द (Fachwerkhäuser, Dorfladen, Straßenlärm)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final Nebensätze, clean Perfekt forms, and friendly Konjunktiv II ("Hättest du Lust").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया, शुद्ध भूतकाल र विनम्र Konjunktiv II ("Hättest du Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Liebe Miriam,

ich bin gerade von einem wunderbaren Wochenende bei meinem Cousin in einem kleinen bayerischen Dorf zurückgekommen! Sein Haus liegt mitten im Grünen, umgeben von alten Fachwerkhäusern, Obstgärten und einem gemütlichen Dorfladen.

Der Unterschied zur Großstadt hat mich wirklich beeindruckt: Obwohl abends kein Bus mehr fährt, grüßen sich hier alle Nachbarn auf der Straße und nachts hört man keinen einzigen Straßenlärm. Außerdem haben wir direkt beim Bauern frischen Käse gekauft.

Hättest du Lust, mich am zweiten Samstag im nächsten Monat dorthin zu begleiten? Mein Cousin lädt uns herzlich zum Kuchen ein!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Liebe Miriam,', 'clue'],
            ['Sein Haus liegt mitten im Grünen, umgeben von alten Fachwerkhäusern, Obstgärten und einem gemütlichen Dorfladen.', 'answer'],
            ['Obwohl abends kein Bus mehr fährt, grüßen sich hier alle Nachbarn auf der Straße und nachts hört man keinen einzigen Straßenlärm.', 'answer'],
            ['Hättest du Lust, mich am zweiten Samstag im nächsten Monat dorthin zu begleiten?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 95 words: vividly describes the Bavarian village, contrasts concrete differences to city life using "Obwohl" and "Außerdem", stays in warm du-register, and invites Miriam with an exact day next month ("am zweiten Samstag im nächsten Monat").',
            ne: '९५ शब्दमा पूरा ४०/४० अंक: गाउँको जीवन्त वर्णन, "Obwohl" र "Außerdem" बाट सहरसँगको स्पष्ट तुलना, साथीको आत्मीय शैली र अर्को महिनाको दोस्रो शनिबारको ठोस निम्तो छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Miriam,

wie geht es dir? Am Wochenende war ich bei meinem Cousin in Bayern. Das Dorf ist sehr klein und sehr schön und es war richtig gut dort. Auf dem Land ist alles anders als in der Stadt, weil es gibt viel Natur und wenig Autos.

Willst du vielleicht irgendwann mal mitkommen? Es wird dir sicher gefallen.

Bis bald
Lakshmi`,
          marks: [
            ['sehr klein und sehr schön und es war richtig gut dort.', 'trap'],
            ['weil es gibt viel Natur und wenig Autos.', 'trap'],
            ['vielleicht irgendwann mal mitkommen?', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (61 words): repeats basic A1 adjectives ("sehr klein", "sehr schön", "gut"), breaks verb-final order ("weil es gibt"), gives only a vague city comparison, and leaves the invitation completely open ("irgendwann mal") instead of suggesting a date next month.',
            ne: 'सरल शब्द ("sehr klein / schön / gut") दोहोरिएका छन्, "weil es gibt" मा क्रियाको क्रम गलत छ, सहरसँगको फरक स्पष्ट छैन अनि अर्को महिनाको मिति नदिई "irgendwann mal" मात्र लेखिएको छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag / Meinung (~80 Wörter · 40 Punkte)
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
          'In einem Online-Forum diskutieren Leserinnen und Leser das Thema „Lieber günstig auf dem Land wohnen und pendeln oder teuer mitten in der Stadt?“. Sie lesen folgenden Beitrag von Hendrik: „Ich zahle lieber etwas mehr Miete in der Großstadt und gehe zu Fuß zur Arbeit. Täglich zwei Stunden im Stau oder in verspäteten Regionalzügen zu verbringen, raubt einem doch die ganze Lebenszeit.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Hendriks Beitrag ein.',
            en: 'Briefly react to Hendrik’s post.',
            ne: 'हेन्ड्रिकको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum Wohnen auf dem Land mit Pendeln oder in der Stadt.',
            en: 'Clearly state your own opinion on living in the countryside and commuting vs. living in the city.',
            ne: 'गाउँमा बसेर दैनिक आवतजावत गर्ने कि सहरमै बस्ने भन्नेमा आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie einen konkreten Vorschlag oder ein Beispiel für eine gute Lösung.',
            en: 'Give a concrete suggestion or example of a good solution.',
            ne: 'राम्रो समाधानका लागि एउटा ठोस सुझाव वा उदाहरण दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Directly references Hendrik, gives a clear stance and concrete solution, ~80 words, neutral forum style (no letter greeting).',
            ne: 'हेन्ड्रिकको भनाइमा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस समाधान र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced contrast and clear flow using B1 connectors (zwar … Trotzdem, Meiner Meinung nach, wenn, So).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "wenn" बाट स्पष्ट र सुसंगत प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B1 housing/mobility terms (Pendeln, Stau, hohe Mieten, Homeoffice, direkte Regionalbahn).',
            ne: 'बसाइ र यातायातका उपयुक्त B1 शब्द (Pendeln, Stau, hohe Mieten, Homeoffice, direkte Regionalbahn)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb placement in subordinate clauses ("dass", "wenn") and clean modal verbs.',
            ne: 'सहायक वाक्य ("dass", "wenn") मा शुद्ध क्रिया स्थान र सही मोडल क्रिया।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Hendrik hat zwar recht, dass tägliches stundenlanges Pendeln im Stau oder in verspäteten Zügen enorm viel Kraft und Freizeit kostet. Trotzdem können sich viele Familien die hohen Mieten mitten in der Großstadt heute kaum noch leisten.

Meiner Meinung nach lohnt sich das Wohnen auf dem Land vor allem dann, wenn man nicht jeden einzelnen Tag ins Büro fahren muss.

Eine gute Lösung sind zum Beispiel zwei bis drei Tage Homeoffice pro Woche oder ein Umzug in eine kleine Stadt mit direkter Regionalbahn. So verbindet man bezahlbare Mieten mit einer entspannten Fahrt zur Arbeit.`,
          marks: [
            ['Hendrik hat zwar recht, dass', 'answer'],
            ['Meiner Meinung nach lohnt sich das Wohnen auf dem Land vor allem dann, wenn man nicht jeden einzelnen Tag ins Büro fahren muss.', 'answer'],
            ['zwei bis drei Tage Homeoffice pro Woche oder ein Umzug in eine kleine Stadt mit direkter Regionalbahn.', 'answer'],
            ['bezahlbare Mieten mit einer entspannten Fahrt zur Arbeit.', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 93 words: directly engages Hendrik with "zwar … Trotzdem", gives a clear nuanced opinion with accurate "wenn"-clause word order, proposes concrete workable models (hybrid home office or a small town on a direct regional rail line), and keeps clean forum style.',
            ne: '९३ शब्दमा पूरा ४०/४० अंक: हेन्ड्रिकको कुरामा "zwar … Trotzdem" बाट सीधा प्रतिक्रिया, स्पष्ट विचार, हप्तामा २-३ दिन होमअफिस वा क्षेत्रीय रेल भएको सानो सहरको ठोस सुझाव र शुद्ध फोरम शैली छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo alle zusammen,

ich habe die Frage gelesen und finde das Thema sehr interessant. In der Stadt sind die Wohnungen leider sehr teuer und es ist oft laut. Auf dem Land hat man mehr Ruhe und Natur, aber man muss leider weit fahren. Deshalb weiß ich nicht genau, was besser ist. Jeder Mensch muss eben selbst entscheiden.

Viele Grüße`,
          marks: [
            ['Hallo alle zusammen,', 'trap'],
            ['Deshalb weiß ich nicht genau, was besser ist.', 'trap'],
            ['Jeder Mensch muss eben selbst entscheiden.', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (59 words): ignores Hendrik completely, adds letter greeting/sign-off inappropriate for a forum, avoids taking any clear personal stance ("weiß ich nicht genau"), and omits a concrete suggestion or example.',
            ne: 'हेन्ड्रिकको नाम वा तर्कमा प्रतिक्रिया छैन, फोरममा नचाहिने चिठीको सुरुवात-अन्त्य छ, स्पष्ट आफ्नै मत नदिई "थाहा छैन" भनिएको छ अनि ठोस सुझाव पनि छुटेको छ।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 3 · Formelle E-Mail (~40 Wörter · 20 Punkte · Sie)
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
          'Sie haben heute um 15:00 Uhr einen Termin zur Schlüsselübergabe für Ihre neue Wohnung mit Ihrer Vermieterin Frau Keller. Wegen einer Verspätung Ihrer Regionalbahn kommen Sie 20 Minuten zu spät. Schreiben Sie Frau Keller eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich für Ihre Verspätung.',
            en: 'Apologize politely for being late.',
            ne: 'ढिलो हुने कुराका लागि विनम्र माफी माग्नुहोस्।',
          },
          {
            de: 'Nennen Sie kurz den Grund (Verspätung der Regionalbahn).',
            en: 'Briefly state the reason (regional train delay).',
            ne: 'क्षेत्रीय ट्रेन ढिलो भएको कारण छोटकरीमा बताउनुहोस्।',
          },
          {
            de: 'Teilen Sie Ihre neue Ankunftszeit mit und bitten Sie um Verständnis.',
            en: 'Give your new arrival time and ask for understanding.',
            ne: 'पुग्ने नयाँ समय जानकारी गराउनुहोस् र बुझिदिन अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets clearly met with formal salutation ("Sehr geehrte Frau Keller,"), exact new ETA (15:20), and full-name sign-off.',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात ("Sehr geehrte Frau Keller,"), पुग्ने नयाँ समय (१५:२०) र पूरा नामसहित अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Polite, concise two-paragraph note around 45–60 words.',
            ne: '४५–६० शब्दभित्र छरितो र शिष्ट दुई अनुच्छेद।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Accurate formal expressions (mich vielmals entschuldigen, Schlüsselübergabe, Signalstörung, voraussichtlich, Verständnis).',
            ne: 'सही औपचारिक शब्दहरू (entschuldigen, Schlüsselübergabe, voraussichtlich, Verständnis)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean "dass"-clause with verb at end, proper capitalized "Sie / Ihr", accurate genitive/prepositional phrasing.',
            ne: 'अन्त्यमा क्रिया भएको "dass"-वाक्य र ठूलो अक्षरको "Sie / Ihr"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Keller,

ich möchte mich vielmals dafür entschuldigen, dass ich heute nicht pünktlich zur Schlüsselübergabe um 15:00 Uhr erscheinen kann. Meine Regionalbahn hat wegen einer Signalstörung leider Verspätung.

Voraussichtlich komme ich genau zwanzig Minuten später, also um 15:20 Uhr, an der Wohnung an. Vielen Dank für Ihr Verständnis!

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Keller,', 'clue'],
            ['mich vielmals dafür entschuldigen, dass ich heute nicht pünktlich zur Schlüsselübergabe um 15:00 Uhr erscheinen kann.', 'answer'],
            ['Meine Regionalbahn hat wegen einer Signalstörung leider Verspätung.', 'answer'],
            ['genau zwanzig Minuten später, also um 15:20 Uhr, an der Wohnung an.', 'answer'],
            ['Vielen Dank für Ihr Verständnis!', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Clean 20/20 (55 words): exact formal salutation and full-name sign-off, polite apology with correct "dass"-clause word order, clear regional-train reason, exact new ETA (15:20), and courteous thanks for understanding.',
            ne: '५५ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नाम, शुद्ध "dass"-वाक्यसहित विनम्र माफी, ट्रेन ढिलोको कारण, १५:२० को स्पष्ट समय र धन्यवाद छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Keller,

ich komme heute später zu der Wohnung, weil mein Zug hat leider Verspätung. Ich hoffe es ist kein Problem und Sie können auf mich warten.

Bis gleich
Lakshmi`,
          marks: [
            ['Hallo Frau Keller,', 'trap'],
            ['weil mein Zug hat leider Verspätung.', 'trap'],
            ['Bis gleich', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (31 words): "Hallo" and "Bis gleich" plus first name only break formal Sie-register, omits both a clear apology and the exact new arrival time (15:20), and puts the verb in position 2 after "weil".',
            ne: '"Hallo" र "Bis gleich" औपचारिक शैलीमा मिल्दैन, न स्पष्ट माफी मागेको छ न पुग्ने नयाँ समय (१५:२०) दिएको छ, अनि "weil mein Zug hat" मा क्रियाको क्रम गलत छ।',
          },
        },
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Min. Vorbereitung · 3 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Gemeinsam planen (15 Min. Prep · ~3 Min.)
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
        promptTitle: 'Einen gemeinsamen Wochenendausflug aufs Land zu einem Bio-Bauernhof planen',
        directionsDe:
          'Sie und Ihr Freund / Ihre Freundin möchten am kommenden Wochenende gemeinsam einen Tagesausflug aufs Land zu einem Bio-Bauernhof mit Hofladen und Käserei machen. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & Anreise?',
            prompt: 'An welchem Tag fahren Sie los und welches Verkehrsmittel nutzen Sie?',
            cue: 'Stichwort: Samstag früh mit Regionalbahn + Bürgerbus (kein Stau)',
          },
          {
            head: 'Programm auf dem Hof?',
            prompt: 'Was möchten Sie auf dem Bio-Bauernhof besichtigen und unternehmen?',
            cue: 'Stichwort: Hofführung um 11 Uhr, Käserei anschauen, Spaziergang durch Obstwiesen',
          },
          {
            head: 'Essen & Hofladen?',
            prompt: 'Wo essen Sie zu Mittag und was möchten Sie im Hofladen einkaufen?',
            cue: 'Stichwort: Brotzeit im Hofcafé + frischen Käse, Äpfel und Bauernbrot mitnehmen',
          },
          {
            head: 'Vorbereitung & Aufgaben?',
            prompt: 'Wer reserviert die Führung, besorgt das Zugticket und denkt an Taschen/Proviant?',
            cue: 'Stichwort: klare Aufteilung zwischen beiden Partnern',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon total auf unseren Ausflug zum Bio-Bauernhof am Wochenende. Sollen wir einfach am Sonntagnachmittag gegen vierzehn Uhr mit dem Auto losfahren? Was meinst du?',
            en: 'Hi Lakshmi! I am really looking forward to our trip to the organic farm this weekend. Should we just drive there on Sunday afternoon around 14:00? What do you think?',
            ne: 'हाई लक्ष्मी! यो शनिबार-आइतबार जैविक फार्म घुम्न जान म एकदमै उत्साहित छु। आइतबार दिउँसो २ बजेतिर कार लिएर जाऔँ कि? तिमी के भन्छ्यौ?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Stimmt, Samstagmorgen mit der Regionalbahn und dem Bürgerbus ist viel entspannter! Und was sollen wir auf dem Hof genau machen? Reicht es, wenn wir kurz durch den Hofladen laufen und sofort wieder heimfahren?',
            en: 'True, Saturday morning by regional train and village bus is way more relaxed! And what exactly should we do at the farm? Is it enough to just walk quickly through the farm shop and head right back?',
            ne: 'हो त, शनिबार बिहान क्षेत्रीय ट्रेन र गाउँको बसमा जानु धेरै आरामदायी हुन्छ! अनि फार्ममा के-के गर्ने त? पसल मात्र हेरेर फर्कने हो कि?',
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Die Führung um elf Uhr und ein Spaziergang durch die Obstwiesen klingen super! Wie machen wir das mit dem Mittagessen, und wer kümmert sich vorab um das Ticket und die Anmeldung?',
            en: 'The 11:00 tour and a walk through the orchards sound great! How should we handle lunch, and who will take care of the ticket and booking beforehand?',
            ne: '११ बजेको भ्रमण र फलफूल बगैँचामा डुल्ने योजना गजब छ! दिउँसोको खाना कसरी मिलाउने अनि टिकट र बुकिङको जिम्मा कसले लिने त?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich freue mich schon total auf unseren Ausflug zum Bio-Bauernhof am Wochenende. Sollen wir einfach am Sonntagnachmittag gegen vierzehn Uhr mit dem Auto losfahren? Was meinst du?',
            marks: [
              ['Sonntagnachmittag gegen vierzehn Uhr mit dem Auto losfahren', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Moritz! Am Sonntagnachmittag hat der Hofladen leider schon geschlossen, und auf der Landstraße stehen am Sonntag oft viele Ausflügler im Stau. Wie wäre es, wenn wir lieber am Samstagmorgen um neun Uhr mit der Regionalbahn fahren und vom Bahnhof den kleinen Bürgerbus direkt zum Hof nehmen? Dann haben wir den ganzen Tag Zeit.',
            marks: [
              ['Am Sonntagnachmittag hat der Hofladen leider schon geschlossen', 'clue'],
              ['lieber am Samstagmorgen um neun Uhr mit der Regionalbahn fahren und vom Bahnhof den kleinen Bürgerbus direkt zum Hof nehmen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Das ist ein richtig guter Punkt, Samstag um neun passt mir perfekt! Sollen wir auf dem Hof dann einfach kurz im Hofladen einkaufen und gleich wieder zurückfahren?',
            marks: [
              ['kurz im Hofladen einkaufen und gleich wieder zurückfahren', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Nur kurz einzukaufen wäre doch schade für die schöne Fahrt! Ich habe gesehen, dass es samstags um elf Uhr eine einstündige Hofführung gibt, bei der wir die Käserei und die Tiere sehen können. Danach könnten wir gemütlich durch die Obstwiesen spazieren und im Hofcafé eine regionale Brotzeit mit Käse und Apfelsaft essen.',
            marks: [
              ['samstags um elf Uhr eine einstündige Hofführung gibt', 'answer'],
              ['durch die Obstwiesen spazieren und im Hofcafé eine regionale Brotzeit mit Käse und Apfelsaft essen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Au ja, auf frische Brotzeit und Hofkäse habe ich richtig Lust! Und wer übernimmt jetzt welche Vorbereitung bis Samstag?',
            marks: [
              ['welche Vorbereitung bis Samstag', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich rufe heute Nachmittag direkt auf dem Bio-Hof an, melde uns für die Führung um elf Uhr an und bringe eine große Kühltasche für Käse, Äpfel und Bauernbrot mit. Könntest du dafür das gemeinsame Tagesticket für die Regionalbahn buchen und eine Flasche Wasser für unterwegs einpacken? Dann treffen wir uns am Samstag um acht Uhr fünfundvierzig am Hauptbahnhof!',
            marks: [
              ['melde uns für die Führung um elf Uhr an und bringe eine große Kühltasche', 'answer'],
              ['Könntest du dafür das gemeinsame Tagesticket für die Regionalbahn buchen', 'answer'],
              ['am Samstag um acht Uhr fünfundvierzig am Hauptbahnhof', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Negotiate actively rather than just saying yes: politely reject Sunday afternoon + car with real reasons (closed farm shop, weekend traffic), propose train + Saturday tour, and close with a concrete division of tasks plus exact meeting time.',
          ne: 'सबै प्रस्तावमा यत्तिकै हो नभन्नुहोस्: आइतबार दिउँसो र कारको प्रस्तावलाई कारणसहित (पसल बन्द हुने, जाम हुने) विनम्र अस्वीकार गर्नुहोस्, ट्रेन र शनिबारको भ्रमण सुझाउनुहोस् अनि अन्त्यमा काम र भेट्ने समय स्पष्ट बाँड्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (5 Folien · 15 Min. Prep · ~3 Min.)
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
        promptTitle: 'Leben in der Großstadt oder auf dem Land?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & eigene Erfahrung',
            prompt: 'Stellen Sie das Thema vor und erzählen Sie kurz von Ihren persönlichen Erfahrungen mit Stadt- und Landleben.',
            cue: 'Begrüßung · aufgewachsen in Kathmandu · ruhige Ferien bei den Großeltern auf dem Dorf',
          },
          {
            head: 'Situation in Nepal',
            prompt: 'Wie sieht der Unterschied zwischen Großstadt und Land in Ihrem Heimatland Nepal aus?',
            cue: 'Viele junge Menschen ziehen nach Kathmandu/Pokhara für Studium & Jobs · Dörfer oft ruhig, weniger Busse & Kliniken',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Vergleichen Sie die wichtigsten Vor- und Nachteile von Großstadt und Dorfleben.',
            cue: 'Stadt: Jobs, Nahverkehr, Kultur vs. hohe Mieten & Lärm · Land: Natur, Nachbarschaft vs. Pendeln',
          },
          {
            head: 'Meine eigene Meinung',
            prompt: 'Welche Wohnform finden Sie persönlich am besten und warum?',
            cue: 'Kompromiss: lebendige Kleinstadt oder gut angebundenes Dorf mit Regionalbahn + Homeoffice',
          },
          {
            head: 'Zusammenfassung & Abschluss',
            prompt: 'Fassen Sie Ihr Fazit kurz zusammen, bedanken Sie sich und laden Sie zu Fragen ein.',
            cue: 'Hängt von Lebensphase & Anbindung ab · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen jetzt zu Teil zwei. Bitte halten Sie Ihre Präsentation zum Thema „Leben in der Großstadt oder auf dem Land?“ mithilfe Ihrer Notizen. Sie haben etwa drei Minuten Zeit.',
            en: 'We now move to Part 2. Please give your presentation on "Living in the big city or in the countryside?" using your notes. You have about three minutes.',
            ne: 'अब हामी भाग २ मा पुग्यौँ। कृपया आफ्नो नोट हेरेर "ठुलो सहरमा बस्ने कि गाउँमा?" विषयमा प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Schauen Sie beim Sprechen gern Ihren Partner und uns an. Wenn Sie so weit sind, starten Sie bitte!',
            en: 'Feel free to look at your partner and us while speaking. Whenever you are ready, please begin!',
            ne: 'बोल्दा आफ्नो साथी र हामीतिर हेरेर सहज रूपमा बोल्नुहोस्। तयार हुनुहुन्छ भने सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich spreche heute über das Thema „Leben in der Großstadt oder auf dem Land?“. Zuerst erzähle ich kurz von meinen eigenen Erfahrungen, dann blicke ich auf die Situation in meinem Heimatland Nepal, vergleiche die wichtigsten Vor- und Nachteile und nenne zum Schluss meine eigene Meinung. Ich selbst bin mitten in der lebendigen Großstadt Kathmandu aufgewachsen, habe aber als Kind oft die Sommerferien im kleinen Bergdorf meiner Großeltern verbracht – so kenne ich beide Welten sehr gut.',
            marks: [
              ['Ich spreche heute über das Thema', 'clue'],
              ['in der lebendigen Großstadt Kathmandu aufgewachsen', 'answer'],
              ['Sommerferien im kleinen Bergdorf meiner Großeltern verbracht', 'answer'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'In meinem Heimatland Nepal ist der Unterschied zwischen Stadt und Land sehr stark spürbar. Viele junge Menschen verlassen die kleinen Dörfer in den Bergen und ziehen nach Kathmandu oder Pokhara, weil es dort bessere Hochschulen, Krankenhäuser und Arbeitsplätze gibt. Auf dem Land genießen die Menschen zwar saubere Luft, frisches eigenes Gemüse und eine enge Dorfgemeinschaft, aber besonders in der Regenzeit sind die Straßen oft schwierig und es fahren nur wenige Busse.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['ziehen nach Kathmandu oder Pokhara, weil es dort bessere Hochschulen, Krankenhäuser und Arbeitsplätze gibt.', 'answer'],
              ['saubere Luft, frisches eigenes Gemüse und eine enge Dorfgemeinschaft', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'Betrachtet man die Vor- und Nachteile ganz allgemein, punktet die Großstadt vor allem mit kurzen Wegen, einem guten öffentlichen Nahverkehr, vielen Jobs und kulturellen Angeboten. Andererseits sind die Mieten in den Städten enorm gestiegen, und Lärm sowie Stress belasten viele Menschen. Auf dem Land dagegen bekommt man für weniger Geld eine größere Wohnung mit Garten und freundliche Nachbarschaft, muss aber oft weite Strecken zur Arbeit pendeln und findet abends kaum noch Busse oder Ärzte in der Nähe.',
            marks: [
              ['punktet die Großstadt vor allem mit kurzen Wegen, einem guten öffentlichen Nahverkehr', 'answer'],
              ['Andererseits sind die Mieten in den Städten enorm gestiegen', 'clue'],
              ['Auf dem Land dagegen bekommt man für weniger Geld eine größere Wohnung mit Garten', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Meiner eigenen Meinung nach muss man sich heute gar nicht mehr extrem zwischen Millionenstadt und einsamem Dorf entscheiden. Für mich persönlich wäre eine lebendige Kleinstadt oder ein Dorf mit direkter Regionalbahn ideal. Wenn Arbeitgeber zusätzlich zwei oder drei Tage Homeoffice pro Woche erlauben, kann man ruhig und bezahlbar im Grünen wohnen und erreicht die Großstadt trotzdem in zwanzig Minuten ohne eigenes Auto.',
            marks: [
              ['Meiner eigenen Meinung nach', 'clue'],
              ['eine lebendige Kleinstadt oder ein Dorf mit direkter Regionalbahn ideal.', 'answer'],
              ['zwei oder drei Tage Homeoffice pro Woche erlauben', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Zusammenfassend lässt sich sagen, dass die beste Wohnform stark von der jeweiligen Lebensphase und von einer guten Verkehrsanbindung abhängt. Wer gute Bahnverbindungen und schnelle Internetleitungen auf dem Land ausbaut, macht Dörfer auch für junge Generationen wieder attraktiv. Damit bin ich am Ende meiner Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
            marks: [
              ['Zusammenfassend lässt sich sagen,', 'clue'],
              ['gute Bahnverbindungen und schnelle Internetleitungen auf dem Land ausbaut', 'answer'],
              ['Vielen Dank fürs Zuhören! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Pace each of the 5 slides at around 30–35 seconds so you cover personal experience, Nepal context, pros/cons, clear opinion, and polite closing cleanly within 3 minutes using smooth signpost phrases.',
          ne: 'पाँचवटै स्लाइडमा करिब ३०–३५ सेकेन्डको सन्तुलन राखेर व्यक्तिगत अनुभव, नेपालको अवस्था, फाइदा-बेफाइदा, स्पष्ट विचार र विनम्र समापन ३ मिनेटभित्र सहज जोड्ने वाक्यसहित प्रस्तुत गर्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2 Min.)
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
        promptTitle: 'Feedback geben, nachfragen und spontan antworten',
        directionsDe:
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Öffentlicher Nahverkehr auf dem Land – wie bleiben Dörfer auch ohne eigenes Auto mobil?“) und stellen eine interessierte Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Beantworten Sie die Fragen Ihres Partners und der Prüferin direkt und mit einer klaren Begründung.',
            cue: '„Vielen Dank für deine Frage! Für mich wäre vor allem wichtig, dass …“',
          },
          {
            head: '2. Konkretes Lob & Frage an Moritz',
            prompt: 'Loben Sie ein konkretes Detail aus Moritz’ Vortrag über den Nahverkehr auf dem Land und stellen Sie eine offene Frage.',
            cue: '„Besonders spannend fand ich dein Beispiel mit dem Bürgerbus … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Vielen Dank für deine tolle Präsentation, Lakshmi! Deinen Vergleich zwischen Kathmandu und den Bergdörfern in Nepal fand ich richtig spannend. Könntest du dir persönlich vorstellen, später einmal ganz ohne Auto auf dem Land zu leben?',
            en: 'Thanks for your great presentation, Lakshmi! I found your comparison between Kathmandu and the mountain villages in Nepal really fascinating. Could you personally imagine living in the countryside later completely without a car?',
            ne: 'तिम्रो राम्रो प्रस्तुतिको लागि धन्यवाद लक्ष्मी! काठमाडौँ र नेपालका पहाडी गाउँको तुलना मलाई एकदमै रोचक लाग्यो। के तिमी पछि कारबिनै गाउँमा बस्ने कल्पना गर्न सक्छ्यौ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Herzlichen Dank, Frau Shrestha! Was müsste Ihrer Meinung nach in kleinen Dörfern zuerst verbessert werden, damit mehr junge Familien dorthin ziehen?',
            en: 'Thank you very much, Ms. Shrestha! In your opinion, what should be improved first in small villages so that more young families move there?',
            ne: 'धन्यवाद, श्रेष्ठ जी! तपाईंको विचारमा धेरै युवा परिवार गाउँमा सर्नका लागि साना गाउँमा सबैभन्दा पहिले के सुधार गर्नुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Moritz)',
            gender: 'male',
            de: 'Vielen Dank für deine tolle Präsentation, Lakshmi! Deinen Vergleich zwischen Kathmandu und den Bergdörfern in Nepal fand ich richtig spannend. Könntest du dir persönlich vorstellen, später einmal ganz ohne Auto auf dem Land zu leben?',
            marks: [
              ['später einmal ganz ohne Auto auf dem Land zu leben', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein freundliches Feedback, Moritz! Ganz ohne eigenes Auto könnte ich es mir nur dann vorstellen, wenn das Dorf einen direkten Regionalbahnhof, einen kleinen Dorfladen und vielleicht einen Bürgerbus hat. Wenn der letzte Bus aber schon um achtzehn Uhr fährt, wird der Alltag ohne Auto leider schnell sehr umständlich.',
            marks: [
              ['Danke für dein freundliches Feedback', 'clue'],
              ['nur dann vorstellen, wenn das Dorf einen direkten Regionalbahnhof, einen kleinen Dorfladen und vielleicht einen Bürgerbus hat.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Meiner Meinung nach sollten Gemeinden zuerst eine zuverlässige Kinderbetreuung, schnelles Glasfaser-Internet und gute Zugverbindungen im Stundentakt sichern. Erst wenn Beruf, Schule und Einkaufen ohne stundenlanges Pendeln klappen, entscheiden sich junge Familien dauerhaft für ein Dorf.',
            marks: [
              ['zuverlässige Kinderbetreuung, schnelles Glasfaser-Internet und gute Zugverbindungen im Stundentakt', 'answer'],
              ['ohne stundenlanges Pendeln klappen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Moritz, dein Vortrag über den öffentlichen Nahverkehr auf dem Land hat mir übrigens sehr gut gefallen! Besonders interessant fand ich dein Beispiel, wie ehrenamtliche Bürgerbusse und wiedereröffnete Regionalbahnen ältere Menschen ohne Auto wieder mobil machen. Mich würde noch interessieren: Glaubst du, dass ein günstiges Deutschlandticket allein ausreicht, oder braucht das Land vor allem häufigere Bus- und Zugverbindungen am Abend?',
            marks: [
              ['Besonders interessant fand ich dein Beispiel, wie ehrenamtliche Bürgerbusse und wiedereröffnete Regionalbahnen ältere Menschen ohne Auto wieder mobil machen.', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['ein günstiges Deutschlandticket allein ausreicht, oder braucht das Land vor allem häufigere Bus- und Zugverbindungen am Abend?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Give tailored feedback that proves you listened to Moritz’s talk on rural public transport ("ehrenamtliche Bürgerbusse und wiedereröffnete Regionalbahnen"), then ask a thoughtful follow-up question he can expand on.',
          ne: 'मोरिट्जको ग्रामीण सार्वजनिक यातायातसम्बन्धी प्रस्तुति ध्यान दिएर सुनेको देखिने गरी एउटा ठोस उदाहरणको प्रशंसा गर्नुहोस्, अनि उनले खुलेर जवाफ दिन मिल्ने प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_19
