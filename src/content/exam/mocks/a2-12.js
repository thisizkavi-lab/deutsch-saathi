// Goethe-Zertifikat A2 — Full Official-Length Examination (Übungssatz 12)
// Theme: Technik & Service (Smartphone repair shop, home Wi-Fi setup, bicycle service, laptop helpdesk, parcel station & service ads)
// 100% original Goethe-calibrated A2 German (post-1996 Duden ß/ss): 20 Hören · 20 Lesen · 2 Schreiben · 3 Sprechen.

export const MOCK_A2_12 = {
  id: 'a2-12',
  level: 'a2',
  title: 'Übungssatz 12 · Technik & Service',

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
          prompt: 'Wann öffnet die Handy-Werkstatt „Display-Doktor“ am Samstag?',
          options: [
            { key: 'a', label: 'a', text: 'Um 9 Uhr.' },
            { key: 'b', label: 'b', text: 'Um 10 Uhr.' },
            { key: 'c', label: 'c', text: 'Sie ist samstags geschlossen.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Herr Albrecht (Handy-Werkstatt)',
                gender: 'male',
                de: 'Guten Tag, Frau Richter, hier spricht Herr Albrecht von der Handy-Werkstatt „Klick & Fix“. Ich rufe wegen Ihres Smartphones an, das Sie gestern bei uns abgegeben haben.',
                marks: [
                  ['Handy-Werkstatt „Klick & Fix“', 'clue'],
                ],
              },
              {
                speaker: 'Herr Albrecht (Handy-Werkstatt)',
                gender: 'male',
                de: 'Eigentlich wollten wir den neuen Bildschirm schon heute am Dienstag fertig machen, aber das Ersatzteil ist erst vor einer Stunde angekommen. Morgen am Mittwoch ab 14 Uhr können Sie das Handy dann sicher abholen. Am Donnerstag haben wir wegen Inventur leider den ganzen Tag geschlossen.',
                marks: [
                  ['schon heute am Dienstag fertig machen', 'trap'],
                  ['Morgen am Mittwoch ab 14 Uhr können Sie das Handy dann sicher abholen.', 'answer'],
                  ['Am Donnerstag haben wir wegen Inventur leider den ganzen Tag geschlossen.', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'mc3',
                prompt: 'Wann kann Frau Richter ihr repariertes Smartphone abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Heute am Dienstag.' },
                  { key: 'b', label: 'b', text: 'Am Mittwoch ab 14 Uhr.' },
                  { key: 'c', label: 'c', text: 'Am Donnerstag den ganzen Tag.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Plan-vs.-Realität-Falle („eigentlich“)',
                  en: 'Original plan vs. actual pickup trap',
                  ne: 'पहिलेको योजना र वास्तविक समयको जाल',
                },
                evidence: 'Morgen am Mittwoch ab 14 Uhr können Sie das Handy dann sicher abholen.',
                explain: {
                  en: 'Tuesday was only the original plan ("Eigentlich") and the shop is closed all day Thursday for stocktaking. She can pick up her phone on Wednesday from 14:00 (b).',
                  ne: 'मङ्गलबार पहिलेको योजना ("Eigentlich") मात्र थियो र बिहीबार पसल दिनभरि बन्द छ। बुधबार दिउँसो १४ बजेपछि फोन लिन मिल्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Durchsage im Technik-Kaufhaus',
                gender: 'female',
                de: 'Liebe Kundinnen und Kunden, herzlich willkommen im Elektronik-Haus „Technik-Welt“! Ein wichtiger Hinweis für alle, die heute ein Gerät zur Reparatur bringen möchten.',
                marks: [
                  ['Gerät zur Reparatur bringen', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage im Technik-Kaufhaus',
                gender: 'female',
                de: 'Normalerweise finden Sie unseren Kundenservice für Handys und WLAN-Router im zweiten Stock. Dort bauen wir heute aber neue Regale auf. Im ersten Stock verkaufen wir wie immer Laptops und Drucker. Für den Kundenservice fahren Sie heute bitte mit dem Aufzug ins Untergeschoss – direkt neben den Kassen!',
                marks: [
                  ['Normalerweise finden Sie unseren Kundenservice für Handys und WLAN-Router im zweiten Stock.', 'trap'],
                  ['Im ersten Stock verkaufen wir wie immer Laptops und Drucker.', 'trap'],
                  ['Für den Kundenservice fahren Sie heute bitte mit dem Aufzug ins Untergeschoss', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wo ist heute der Kundenservice für Handys und WLAN-Router?',
                options: [
                  { key: 'a', label: 'a', text: 'Im 2. Stock.' },
                  { key: 'b', label: 'b', text: 'Im 1. Stock.' },
                  { key: 'c', label: 'c', text: 'Im Untergeschoss.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Normalort-vs.-Heute-Falle',
                  en: 'Usual floor vs. today’s moved desk trap',
                  ne: 'सधैँको तला र आज सरेको ठाउँको जाल',
                },
                evidence: 'Für den Kundenservice fahren Sie heute bitte mit dem Aufzug ins Untergeschoss',
                explain: {
                  en: 'The 2nd floor is where customer service usually sits ("Normalerweise") and the 1st floor is only for buying laptops and printers. Today customer service is in the basement ("Untergeschoss", c).',
                  ne: 'दोस्रो तला सधैँको ठाउँ ("Normalerweise") हो र पहिलो तलामा ल्यापटप–प्रिन्टर बेच्ने मात्र हो। आज कस्टमर सर्भिस बेस्मेन्ट ("Untergeschoss") मा सारिएको छ (c)।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Frau Krüger (Fahrrad-Service)',
                gender: 'female',
                de: 'Hallo Herr Yilmaz, hier ist Frau Krüger vom Fahrrad-Service „Kettenwerk“. Ihr Fahrrad ist fertig und Sie können es heute bis 18 Uhr bei uns abholen.',
                marks: [
                  ['Fahrrad-Service „Kettenwerk“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Krüger (Fahrrad-Service)',
                gender: 'female',
                de: 'Kurz zur Rechnung: Das Licht war gar nicht kaputt – nur ein Kabel war locker, das haben wir kostenlos festgemacht. Auch die Bremsen sind noch völlig in Ordnung. Aber im Hinterreifen war ein kleines Loch, deshalb mussten wir einen neuen Schlauch einbauen. Das kostet zusammen 24 Euro.',
                marks: [
                  ['Das Licht war gar nicht kaputt', 'trap'],
                  ['Auch die Bremsen sind noch völlig in Ordnung.', 'trap'],
                  ['Aber im Hinterreifen war ein kleines Loch, deshalb mussten wir einen neuen Schlauch einbauen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'mc3',
                prompt: 'Was musste die Werkstatt am Fahrrad von Herrn Yilmaz reparieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Den Hinterreifen.' },
                  { key: 'b', label: 'b', text: 'Die Bremsen.' },
                  { key: 'c', label: 'c', text: 'Das Licht.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausschluss-Falle („gar nicht kaputt“ / „in Ordnung“)',
                  en: 'Elimination trap ("not broken" / "fine")',
                  ne: 'अस्वीकार गर्ने जाल ("बिग्रेको थिएन" / "ठीक छ")',
                },
                evidence: 'Aber im Hinterreifen war ein kleines Loch, deshalb mussten wir einen neuen Schlauch einbauen.',
                explain: {
                  en: 'The light was not broken (just a loose wire fixed for free) and the brakes are completely fine. Only the rear tire ("Hinterreifen") had a hole and needed a new tube (a).',
                  ne: 'बत्ती बिग्रेको थिएन र ब्रेक पनि पूरै ठीक छ। पछाडिको टायर ("Hinterreifen") मा प्वाल परेकाले नयाँ ट्युब हाल्नुपर्‍यो (a)।',
                },
              },
            ],
          },
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Radio-Durchsage',
                gender: 'male',
                de: 'Und jetzt noch eine wichtige Servicemeldung für alle Internetkunden von „NordNetz“ im Stadtteil Bremen-Ost.',
                marks: [
                  ['Servicemeldung für alle Internetkunden', 'clue'],
                ],
              },
              {
                speaker: 'Radio-Durchsage',
                gender: 'male',
                de: 'Am Donnerstagvormittag zwischen 9 und 11 Uhr prüfen Techniker die Leitungen in der Straße, deshalb gibt es dort zwei Stunden lang kein Internet. Ab 11 Uhr läuft das Netz wieder normal. Starten Sie dann bitte einfach Ihren Router einmal kurz neu – bei der Hotline müssen Sie nicht anrufen, und eine neue Anmeldung am Laptop ist auch nicht nötig.',
                marks: [
                  ['Starten Sie dann bitte einfach Ihren Router einmal kurz neu', 'answer'],
                  ['bei der Hotline müssen Sie nicht anrufen', 'trap'],
                  ['eine neue Anmeldung am Laptop ist auch nicht nötig', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was sollen die Kunden am Donnerstag ab 11 Uhr machen?',
                options: [
                  { key: 'a', label: 'a', text: 'Bei der Hotline anrufen.' },
                  { key: 'b', label: 'b', text: 'Den Router kurz neu starten.' },
                  { key: 'c', label: 'c', text: 'Sich am Laptop neu anmelden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Falle („nicht anrufen“ / „nicht nötig“)',
                  en: 'Double-negation distractor trap',
                  ne: 'नकार शब्दको जाल ("फोन गर्नु पर्दैन" / "चाहिँदैन")',
                },
                evidence: 'Starten Sie dann bitte einfach Ihren Router einmal kurz neu',
                explain: {
                  en: 'Calling the hotline is not needed ("nicht anrufen") and logging into the laptop again is also unnecessary ("nicht nötig"). Customers just restart their router briefly (b).',
                  ne: 'हटलाइनमा फोन गर्नु पर्दैन ("nicht anrufen") र ल्यापटपमा फेरि लगइन गर्नु पनि पर्दैन ("nicht nötig")। राउटर एकचोटि रिस्टार्ट मात्र गर्नुपर्छ (b)।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Nachbar Herr Baumann',
                gender: 'male',
                de: 'Hallo Frau Shrestha, hier spricht Ihr Nachbar Herr Baumann aus dem dritten Stock. Ich habe gerade eine kurze Nachricht wegen Ihres Pakets.',
                marks: [
                  ['wegen Ihres Pakets', 'clue'],
                ],
              },
              {
                speaker: 'Nachbar Herr Baumann',
                gender: 'male',
                de: 'Der Paketbote war vorhin da mit Ihrem neuen Laptop-Ladegerät. Leider war die Paketstation vor dem Supermarkt komplett voll, und ich muss gleich bis morgen früh zu meiner Nachtschicht fahren. Deshalb habe ich das Paket für Sie im kleinen Kiosk gegenüber an der Ecke abgegeben – dort können Sie es heute noch bis 20 Uhr mit Ihrem Ausweis abholen.',
                marks: [
                  ['die Paketstation vor dem Supermarkt komplett voll', 'trap'],
                  ['bis morgen früh zu meiner Nachtschicht fahren', 'trap'],
                  ['im kleinen Kiosk gegenüber an der Ecke abgegeben', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'mc3',
                prompt: 'Wo kann Frau Shrestha ihr Paket heute noch abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'An der Paketstation vor dem Supermarkt.' },
                  { key: 'b', label: 'b', text: 'Bei Herrn Baumann im dritten Stock.' },
                  { key: 'c', label: 'c', text: 'Im kleinen Kiosk gegenüber.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausweichort-Falle (Paketstation voll → Kiosk)',
                  en: 'Fallback pickup location trap',
                  ne: 'पार्सल राख्ने वैकल्पिक ठाउँको जाल',
                },
                evidence: 'Deshalb habe ich das Paket für Sie im kleinen Kiosk gegenüber an der Ecke abgegeben',
                explain: {
                  en: 'The parcel station was completely full and Herr Baumann is leaving for his night shift. He dropped the parcel off at the small corner kiosk across the street ("im kleinen Kiosk gegenüber", c).',
                  ne: 'पार्सल स्टेसन पूरै भरिएको थियो र हेर बाउमान नाइट सिफ्टमा जाँदै हुनुहुन्छ। त्यसैले उहाँले बाटो पारिको सानो किओस्क पसल ("im kleinen Kiosk gegenüber") मा राखिदिनुभयो (c)।',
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
          'Sie hören ein Gespräch zwischen Lakshmi und ihrem Mitbewohner Moritz. Sie hören den Text einmal. Was erledigen die Freunde heute rund um Technik und Service? Wählen Sie für die Aufgaben 6 bis 10 die passende Aktivität: a bis g (a Ein Paket an der Paketstation abholen · b Das WLAN-Passwort neu einrichten · c Die Fahrradbremsen einstellen lassen · d Ein neues Handydisplay einbauen lassen · e Am Laptop-Helpdesk ein Programm installieren · f Einen Drucker ins Service-Center bringen · g Ein langes Internetkabel kaufen). Eine Aktivität passt nicht. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Moritz',
          options: [
            { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
            { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
            { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
            { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
            { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
            { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
            { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Hi Lakshmi! Endlich läuft unser neues WLAN in der WG! Ich habe heute Morgen das WLAN-Passwort neu eingerichtet – ich schicke es dir gleich auf dein Handy.',
                marks: [
                  ['habe heute Morgen das WLAN-Passwort neu eingerichtet', 'clue'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Super, danke Moritz! Heute haben ja fast alle in unserer Hausgruppe irgendwas mit Technik zu tun.',
                marks: [
                  ['irgendwas mit Technik zu tun', 'clue'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Stimmt! Und was machst du heute Nachmittag? Gehst du noch in die Werkstatt, um dein Handydisplay tauschen zu lassen?',
                marks: [
                  ['was machst du heute Nachmittag?', 'clue'],
                  ['dein Handydisplay tauschen zu lassen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, mein Smartphone ist zum Glück schon seit gestern wieder ganz. Ich gehe heute zum Laptop-Helpdesk in der Bibliothek und lasse dort ein neues Lernprogramm installieren, weil das allein nicht geklappt hat.',
                marks: [
                  ['schon seit gestern wieder ganz', 'trap'],
                  ['zum Laptop-Helpdesk in der Bibliothek und lasse dort ein neues Lernprogramm installieren', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Gute Idee, die helfen immer schnell! Und weißt du, was Svenja heute vorhat? Sie wollte doch ein Paket an der Paketstation abholen.',
                marks: [
                  ['was Svenja heute vorhat?', 'clue'],
                  ['ein Paket an der Paketstation abholen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Das Paket hat sie schon gestern Abend geholt. Heute schiebt sie ihr Fahrrad in die Werkstatt, weil sie die Fahrradbremsen neu einstellen lassen muss – die quietschen total laut.',
                marks: [
                  ['hat sie schon gestern Abend geholt', 'trap'],
                  ['die Fahrradbremsen neu einstellen lassen muss', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Aha! Und Kenan aus dem zweiten Stock? Er hat mir erzählt, dass sein Drucker streikt – bringt er den heute ins Service-Center?',
                marks: [
                  ['Und Kenan', 'clue'],
                  ['bringt er den heute ins Service-Center', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ach, beim Drucker war nur ein Blatt Papier eingeklemmt, der druckt wieder prima! Aber in Kenans Zimmer ist das WLAN zu schwach, deshalb fährt er heute in den Elektronikladen und kauft ein langes Internetkabel.',
                marks: [
                  ['der druckt wieder prima!', 'trap'],
                  ['fährt er heute in den Elektronikladen und kauft ein langes Internetkabel.', 'answer'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Clever! Bleiben noch Anja und Philipp. Anja wollte ja eigentlich wegen ihres Handydisplays los, oder?',
                marks: [
                  ['Anja', 'clue'],
                  ['wegen ihres Handydisplays', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Ja, aber dafür hat sie erst nächste Woche Zeit. Heute holt Anja nur schnell ihr Paket mit den neuen Kopfhörern an der Paketstation ab. Und bei Philipp ist leider echt Pech passiert: Sein Handy ist heute früh auf die Treppe gefallen, jetzt muss er sofort ein neues Handydisplay einbauen lassen!',
                marks: [
                  ['holt Anja nur schnell ihr Paket mit den neuen Kopfhörern an der Paketstation ab.', 'answer'],
                  ['bei Philipp', 'clue'],
                  ['muss er sofort ein neues Handydisplay einbauen lassen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 6,
                format: 'match',
                prompt: 'Lakshmi',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
                  { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
                  { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
                  { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
                  { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
                  { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
                  { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
                ],
                answer: 'e',
                trapTag: {
                  de: 'Schon-erledigt-Falle (Handy gestern fertig)',
                  en: 'Already-done phone repair trap',
                  ne: 'हिजै सकिएको कामको जाल',
                },
                evidence: 'Ich gehe heute zum Laptop-Helpdesk in der Bibliothek und lasse dort ein neues Lernprogramm installieren, weil das allein nicht geklappt hat.',
                explain: {
                  en: 'Lakshmi’s phone was already fixed yesterday ("seit gestern wieder ganz"). Today she goes to the laptop helpdesk in the library to install a learning program (e).',
                  ne: 'लक्ष्मीको फोन हिजै बनिसक्यो। आज उनी लाइब्रेरीको ल्यापटप हेल्पडेस्कमा गएर नयाँ पढ्ने प्रोग्राम इन्स्टल गराउँछिन् (e)।',
                },
              },
              {
                num: 7,
                format: 'match',
                prompt: 'Svenja',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
                  { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
                  { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
                  { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
                  { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
                  { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
                  { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gestern-vs.-Heute-Falle (Paket vs. Bremsen)',
                  en: 'Yesterday’s errand vs. today’s task trap',
                  ne: 'हिजोको काम र आजको काम छुट्याउने जाल',
                },
                evidence: 'Heute schiebt sie ihr Fahrrad in die Werkstatt, weil sie die Fahrradbremsen neu einstellen lassen muss – die quietschen total laut.',
                explain: {
                  en: 'Svenja picked up her parcel yesterday evening. Today she takes her bike to the shop to get the squeaky brakes adjusted ("Fahrradbremsen neu einstellen lassen", c).',
                  ne: 'स्वेन्याले पार्सल हिजो साँझ नै लिइसकिन्। आज उनी साइकलको ब्रेक मिलाउन वर्कसप जाँदै छिन् (c)।',
                },
              },
              {
                num: 8,
                format: 'match',
                prompt: 'Kenan',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
                  { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
                  { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
                  { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
                  { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
                  { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
                  { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
                ],
                answer: 'g',
                trapTag: {
                  de: 'Gelöstes-Problem-Falle (Drucker geht wieder)',
                  en: 'Already-solved printer trap',
                  ne: 'प्रिन्टर आफैँ ठीक भएको जाल',
                },
                evidence: 'Aber in Kenans Zimmer ist das WLAN zu schwach, deshalb fährt er heute in den Elektronikladen und kauft ein langes Internetkabel.',
                explain: {
                  en: 'Kenan’s printer only had jammed paper and works fine again (f is unused!). Because Wi-Fi is weak in his room, he buys a long internet cable today (g).',
                  ne: 'केनानको प्रिन्टरमा कागज मात्र अड्केको थियो, अहिले ठीक भइसक्यो। कोठामा वाइफाइ कमजोर भएकाले उनी आज लामो इन्टरनेट केबल किन्न जान्छन् (g)।',
                },
              },
              {
                num: 9,
                format: 'match',
                prompt: 'Anja',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
                  { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
                  { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
                  { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
                  { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
                  { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
                  { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verschobener-Termin-Falle (Display → nächste Woche)',
                  en: 'Postponed display repair trap',
                  ne: 'अर्को हप्ता सारिएको मर्मतको जाल',
                },
                evidence: 'Heute holt Anja nur schnell ihr Paket mit den neuen Kopfhörern an der Paketstation ab.',
                explain: {
                  en: 'Anja postponed her phone display repair until next week. Today she only picks up her headphones parcel from the parcel station (a).',
                  ne: 'अन्याले फोनको डिस्प्ले मर्मत अर्को हप्ता सारिन्। आज उनी पार्सल स्टेसनबाट हेडफोनको पार्सल मात्र लिन जान्छिन् (a)।',
                },
              },
              {
                num: 10,
                format: 'match',
                prompt: 'Philipp',
                options: [
                  { key: 'a', label: 'a', text: 'Ein Paket an der Paketstation abholen' },
                  { key: 'b', label: 'b', text: 'Das WLAN-Passwort neu einrichten' },
                  { key: 'c', label: 'c', text: 'Die Fahrradbremsen einstellen lassen' },
                  { key: 'd', label: 'd', text: 'Ein neues Handydisplay einbauen lassen' },
                  { key: 'e', label: 'e', text: 'Am Laptop-Helpdesk ein Programm installieren' },
                  { key: 'f', label: 'f', text: 'Einen Drucker ins Service-Center bringen' },
                  { key: 'g', label: 'g', text: 'Ein langes Internetkabel kaufen' },
                ],
                answer: 'd',
                trapTag: {
                  de: 'Personen-Tausch-Falle (Display gehört zu Philipp)',
                  en: 'Person-swap trap (display belongs to Philipp)',
                  ne: 'व्यक्ति साटिने जाल (डिस्प्ले फिलिपको हो)',
                },
                evidence: 'Sein Handy ist heute früh auf die Treppe gefallen, jetzt muss er sofort ein neues Handydisplay einbauen lassen!',
                explain: {
                  en: 'Although display repair was mentioned for Lakshmi and Anja earlier, Philipp is the one who dropped his phone on the stairs today and has to get a new display put in right away (d).',
                  ne: 'पहिले लक्ष्मी र अन्याको कुरामा डिस्प्लेको नाम आए पनि आज बिहान भर्‍याङमा फोन खसेको फिलिपको हो, त्यसैले उनले तुरुन्तै नयाँ डिस्प्ले हाल्नुपरेको छ (d)।',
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
                speaker: 'Herr Seifert',
                gender: 'male',
                de: 'Guten Tag! Der Akku von meinem Smartphone hält nur noch drei Stunden. Wie viel kostet es, wenn Sie einen neuen Akku einbauen?',
                marks: [
                  ['einen neuen Akku einbauen', 'clue'],
                ],
              },
              {
                speaker: 'Technikerin',
                gender: 'female',
                de: 'Lassen Sie mich kurz nachsehen … Ein neues Display kostet bei diesem Modell 89 Euro, aber Ihr Bildschirm hat ja gar keinen Schaden.',
                marks: [
                  ['neues Display kostet bei diesem Modell 89 Euro', 'trap'],
                ],
              },
              {
                speaker: 'Technikerin',
                gender: 'female',
                de: 'Für einen neuen Akku berechnen wir normalerweise 59 Euro. Aber diese Woche haben wir eine Herbst-Aktion – deshalb bezahlen Sie heute nur 45 Euro inklusive Einbau.',
                marks: [
                  ['normalerweise 59 Euro', 'trap'],
                  ['deshalb bezahlen Sie heute nur 45 Euro inklusive Einbau.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Seifert',
                gender: 'male',
                de: 'Klasse, für 45 Euro mache ich das sofort! Hier ist das Handy.',
                marks: [
                  ['für 45 Euro mache ich das sofort!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wie viel bezahlt Herr Seifert heute für den neuen Handy-Akku?',
                options: [
                  { key: 'a', label: 'a', text: '45 Euro.' },
                  { key: 'b', label: 'b', text: '59 Euro.' },
                  { key: 'c', label: 'c', text: '89 Euro.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Normalpreis-vs.-Aktionspreis-Falle',
                  en: 'Regular price vs. special offer trap',
                  ne: 'सामान्य भाउ र अफर भाउको जाल',
                },
                evidence: 'Aber diese Woche haben wir eine Herbst-Aktion – deshalb bezahlen Sie heute nur 45 Euro inklusive Einbau.',
                explain: {
                  en: '89 euros is for a display (not needed) and 59 euros is the usual price ("normalerweise"). Because of this week’s autumn deal, he pays 45 euros (a).',
                  ne: '८९ युरो डिस्प्लेको हो र ५९ युरो सामान्य भाउ हो। यो हप्ताको अफरले गर्दा आज ४५ युरो मात्र तिर्नुपर्छ (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 2',
            turns: [
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'Tanja, ich habe den neuen WLAN-Router jetzt mal hier im Flur neben die Tür gestellt. Hast du drüben guten Empfang?',
                marks: [
                  ['hier im Flur neben die Tür gestellt', 'trap'],
                ],
              },
              {
                speaker: 'Tanja',
                gender: 'female',
                de: 'Hm, nur einen einzigen Balken, das Video lädt kaum. Sollen wir ihn vielleicht ins Wohnzimmer direkt hinter den Fernseher stellen?',
                marks: [
                  ['nur einen einzigen Balken', 'clue'],
                  ['ins Wohnzimmer direkt hinter den Fernseher', 'trap'],
                ],
              },
              {
                speaker: 'Bastian',
                gender: 'male',
                de: 'In der Anleitung steht, dass große Geräte wie ein Fernseher das Signal stören. Warte – ich stelle ihn mal hoch aufs Regal im Arbeitszimmer. Wie ist es jetzt?',
                marks: [
                  ['große Geräte wie ein Fernseher das Signal stören', 'clue'],
                  ['stelle ihn mal hoch aufs Regal im Arbeitszimmer', 'answer'],
                ],
              },
              {
                speaker: 'Tanja',
                gender: 'female',
                de: 'Wow, jetzt habe ich überall vollen Empfang! Lass den Router unbedingt dort auf dem Regal im Arbeitszimmer stehen.',
                marks: [
                  ['Lass den Router unbedingt dort auf dem Regal im Arbeitszimmer stehen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wo stellen Tanja und Bastian den WLAN-Router am Ende hin?',
                options: [
                  { key: 'a', label: 'a', text: 'In den Flur neben die Tür.' },
                  { key: 'b', label: 'b', text: 'Ins Wohnzimmer hinter den Fernseher.' },
                  { key: 'c', label: 'c', text: 'Ins Arbeitszimmer auf das Regal.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausprobier-Falle (Alle 3 Orte genannt)',
                  en: 'Trial-and-error spot trap (all 3 spoken)',
                  ne: 'तीनवटै ठाउँ प्रयास गरेर अन्तिम छान्ने जाल',
                },
                evidence: 'Lass den Router unbedingt dort auf dem Regal im Arbeitszimmer stehen.',
                explain: {
                  en: 'The hallway gives weak signal and behind the TV blocks the signal. Putting the router high on the study bookshelf gives full reception, so they leave it there (c).',
                  ne: 'प्यासेजमा सिग्नल कमजोर आयो र टिभीपछाडि सिग्नल रोकिन्छ। पढ्ने कोठाको तखता ("Regal im Arbeitszimmer") मा राख्दा पूरा सिग्नल आयो, त्यसैले त्यहीँ राखे (c)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 3',
            turns: [
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Entschuldigung, können Sie mir kurz helfen? Mein Laptop druckt meine Hausarbeit einfach nicht aus!',
                marks: [
                  ['Mein Laptop druckt meine Hausarbeit einfach nicht aus!', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogel (Helpdesk)',
                gender: 'male',
                de: 'Klar, zeigen Sie mal her! Zuerst schauen wir aufs WLAN … Nein, das WLAN ist stabil verbunden. Haben Sie vielleicht ein falsches Passwort eingegeben?',
                marks: [
                  ['das WLAN ist stabil verbunden', 'trap'],
                  ['ein falsches Passwort eingegeben', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi',
                gender: 'female',
                de: 'Nein, ich bin ganz normal mit meinem Namen angemeldet. Aber wenn ich auf „Drucken“ klicke, passiert nichts.',
                marks: [
                  ['ganz normal mit meinem Namen angemeldet', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogel (Helpdesk)',
                gender: 'male',
                de: 'Aha, ich hab’s gefunden! In Ihrem Menü war noch der Drucker im Erdgeschoss ausgewählt, und der ist seit gestern kaputt. Ich wähle jetzt den Drucker im ersten Stock aus – schauen Sie, es druckt schon!',
                marks: [
                  ['In Ihrem Menü war noch der Drucker im Erdgeschoss ausgewählt, und der ist seit gestern kaputt.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'mc3',
                prompt: 'Warum konnte Lakshmi am Anfang nicht drucken?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihr Laptop hatte kein WLAN.' },
                  { key: 'b', label: 'b', text: 'Der falsche, kaputte Drucker war ausgewählt.' },
                  { key: 'c', label: 'c', text: 'Sie hatte das falsche Passwort eingegeben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fehlersuche-Falle (Zuerst geprüfte Gründe stimmen nicht)',
                  en: 'Troubleshooting elimination trap',
                  ne: 'सुरुमा शङ्का गरेका कारण गलत हुने जाल',
                },
                evidence: 'In Ihrem Menü war noch der Drucker im Erdgeschoss ausgewählt, und der ist seit gestern kaputt.',
                explain: {
                  en: 'Wi-Fi was connected fine and her login password worked. The real cause was that the broken ground-floor printer was still selected in her menu (b).',
                  ne: 'वाइफाइ राम्ररी चलेको थियो र पासवर्ड पनि ठीक थियो। खास समस्या त मेनुमा हिजोदेखि बिग्रेको भुइँतलाको प्रिन्टर छानिएको रहेछ (b)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 4',
            turns: [
              {
                speaker: 'Frau Jäger',
                gender: 'female',
                de: 'Guten Tag! Bei meinem Fahrrad springt immer die Kette ab. Bis wann könnten Sie das reparieren?',
                marks: [
                  ['springt immer die Kette ab', 'clue'],
                ],
              },
              {
                speaker: 'Mechaniker',
                gender: 'male',
                de: 'Im Moment haben wir wirklich sehr viel zu tun. Normalerweise wäre Ihr Rad am Montagmorgen fertig.',
                marks: [
                  ['am Montagmorgen fertig', 'trap'],
                ],
              },
              {
                speaker: 'Frau Jäger',
                gender: 'female',
                de: 'Oh je, das ist zu spät! Ich fahre am Sonntag früh mit Freunden eine Tour. Geht es vielleicht bis Freitagabend?',
                marks: [
                  ['das ist zu spät!', 'clue'],
                  ['bis Freitagabend?', 'trap'],
                ],
              },
              {
                speaker: 'Mechaniker',
                gender: 'male',
                de: 'Freitagabend schaffe ich leider nicht, da sind alle Termine voll. Aber wenn Sie das Fahrrad jetzt gleich hier lassen, macht mein Kollege es am Samstagvormittag fertig. Ab 12 Uhr können Sie es abholen.',
                marks: [
                  ['Freitagabend schaffe ich leider nicht', 'trap'],
                  ['macht mein Kollege es am Samstagvormittag fertig. Ab 12 Uhr können Sie es abholen.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Jäger',
                gender: 'female',
                de: 'Super, Samstag um 12 Uhr passt perfekt! Vielen Dank!',
                marks: [
                  ['Samstag um 12 Uhr passt perfekt!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wann kann Frau Jäger ihr Fahrrad wieder abholen?',
                options: [
                  { key: 'a', label: 'a', text: 'Am Samstag ab 12 Uhr.' },
                  { key: 'b', label: 'b', text: 'Am Freitagabend.' },
                  { key: 'c', label: 'c', text: 'Am Montagmorgen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Termin-Verhandlungs-Falle (Mo → Fr → Sa)',
                  en: 'Negotiated pickup-day trap',
                  ne: 'समय मिलाउने कुराकानीको जाल (सोम → शुक्र → शनि)',
                },
                evidence: 'Aber wenn Sie das Fahrrad jetzt gleich hier lassen, macht mein Kollege es am Samstagvormittag fertig. Ab 12 Uhr können Sie es abholen.',
                explain: {
                  en: 'Monday morning is too late for her Sunday trip and Friday evening is fully booked. The mechanic’s colleague finishes it Saturday morning for pickup from 12:00 (a).',
                  ne: 'सोमबार बिहान ढिलो हुन्छ र शुक्रबार साँझ सबै समय भरिएको छ। सहकर्मीले शनिबार बिहान बनाइदिने र १२ बजेपछि लिन मिल्ने पक्का भयो (a)।',
                },
              },
            ],
          },
          {
            label: 'Gespräch 5',
            turns: [
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Hi Hanna, ich stehe gerade vor der Paketstation am Bahnhof und will dein Paket holen. Ich tippe die Bestellnummer aus deiner E-Mail ein, aber das Fach geht nicht auf!',
                marks: [
                  ['die Bestellnummer aus deiner E-Mail', 'trap'],
                ],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Oh, nein, die Bestellnummer funktioniert am Automaten nicht! Warte mal, liegt nicht die gelbe Abholkarte aus dem Briefkasten in deiner Jacke?',
                marks: [
                  ['die Bestellnummer funktioniert am Automaten nicht!', 'clue'],
                  ['die gelbe Abholkarte aus dem Briefkasten', 'trap'],
                ],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Nee, die gelbe Karte war doch für das alte Paket von letzter Woche.',
                marks: [
                  ['für das alte Paket von letzter Woche', 'trap'],
                ],
              },
              {
                speaker: 'Hanna',
                gender: 'female',
                de: 'Stimmt ja! Ich habe dir gerade den sechsstelligen Code per SMS auf dein Handy geschickt – den musst du auf dem Bildschirm eintippen!',
                marks: [
                  ['den sechsstelligen Code per SMS auf dein Handy geschickt', 'answer'],
                ],
              },
              {
                speaker: 'Nils',
                gender: 'male',
                de: 'Ah, die SMS ist da! Moment … klack – super, das Fach ist offen!',
                marks: [
                  ['die SMS ist da!', 'clue'],
                  ['das Fach ist offen!', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 15,
                format: 'mc3',
                prompt: 'Womit öffnet Nils am Ende das Paketfach?',
                options: [
                  { key: 'a', label: 'a', text: 'Mit der Bestellnummer aus der E-Mail.' },
                  { key: 'b', label: 'b', text: 'Mit der gelben Karte aus dem Briefkasten.' },
                  { key: 'c', label: 'c', text: 'Mit dem Code aus einer SMS.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fehlversuch-Falle (E-Mail & Karte klappen nicht)',
                  en: 'Failed-attempts trap (email & old card)',
                  ne: 'असफल प्रयासको जाल (इमेल र पुरानो कार्ड)',
                },
                evidence: 'Ich habe dir gerade den sechsstelligen Code per SMS auf dein Handy geschickt – den musst du auf dem Bildschirm eintippen!',
                explain: {
                  en: 'The email order number does not open the machine, and the yellow card was from last week’s parcel. The 6-digit code sent by SMS opens the locker (c).',
                  ne: 'इमेलको अर्डर नम्बरले मेसिन खुल्दैन र पहेँलो कार्ड अघिल्लो हप्ताको हो। SMS मा आएको ६ अङ्कको कोड हानेपछि मात्र बक्स खुल्यो (c)।',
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
          'Sie hören ein Radiointerview mit Katja Hoffmann über das „Reparatur-Café Weser“. Sie hören den Text zweimal. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 20 richtig oder falsch sind. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Das „Reparatur-Café Weser“ gibt es seit vier Jahren.',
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
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Herzlich willkommen bei Radio Weser! Wenn heute ein Handy, ein Laptop oder ein Fahrrad kaputtgeht, werfen viele es sofort weg. Anders läuft es im „Reparatur-Café Weser“, das es bei uns seit vier Jahren gibt. Frau Hoffmann, Sie organisieren das Projekt. Wie viel bezahlen die Gäste eigentlich pro Stunde für Ihre Techniker?',
                marks: [
                  ['seit vier Jahren gibt', 'clue'],
                  ['Wie viel bezahlen die Gäste eigentlich pro Stunde', 'trap'],
                ],
              },
              {
                speaker: 'Katja Hoffmann',
                gender: 'female',
                de: 'Hallo! Genau das überrascht viele neue Besucher: Die Hilfe unserer freiwilligen Techniker ist komplett kostenlos, wir verlangen keinen Stundenlohn. Nur wenn für die Reparatur ein neues Ersatzteil nötig ist – zum Beispiel ein Kabel oder ein neuer Akku –, bezahlt der Gast das Material selbst.',
                marks: [
                  ['Die Hilfe unserer freiwilligen Techniker ist komplett kostenlos, wir verlangen keinen Stundenlohn.', 'answer'],
                  ['bezahlt der Gast das Material selbst.', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das ist wirklich toll! Und wie läuft ein Besuch bei Ihnen ab? Geben die Leute ihr kaputtes Gerät einfach vorne ab und gehen wieder?',
                marks: [
                  ['Geben die Leute ihr kaputtes Gerät einfach vorne ab und gehen wieder?', 'trap'],
                ],
              },
              {
                speaker: 'Katja Hoffmann',
                gender: 'female',
                de: 'Nein, wir sind keine normale Werkstatt! Bei uns setzen sich die Besucher direkt neben unsere Helfer an den Tisch und reparieren ihr Gerät gemeinsam mit ihnen Schritt für Schritt. So lernen alle, wie man beim nächsten Mal selbst kleine Fehler findet.',
                marks: [
                  ['setzen sich die Besucher direkt neben unsere Helfer an den Tisch und reparieren ihr Gerät gemeinsam mit ihnen Schritt für Schritt.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Was landet denn am häufigsten auf Ihren Arbeitstischen – wahrscheinlich kaputte Fahrräder, weil hier in der Stadt so viele Rad fahren?',
                marks: [
                  ['wahrscheinlich kaputte Fahrräder', 'trap'],
                ],
              },
              {
                speaker: 'Katja Hoffmann',
                gender: 'female',
                de: 'Fahrräder reparieren wir draußen im Hof zwar auch oft, aber auf Platz eins sind sie nicht! Am allermeisten bringen die Menschen Kaffeemaschinen, Laptops und Smartphones vorbei – besonders wenn das Handy nicht mehr richtig lädt oder der Laptop sehr langsam geworden ist.',
                marks: [
                  ['auf Platz eins sind sie nicht!', 'trap'],
                  ['Am allermeisten bringen die Menschen Kaffeemaschinen, Laptops und Smartphones vorbei', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Muss man sich für jeden Besuch vorher anmelden, auch wenn man nur eine kurze Frage zum WLAN oder zu einer App hat?',
                marks: [
                  ['nur eine kurze Frage zum WLAN oder zu einer App', 'clue'],
                ],
              },
              {
                speaker: 'Katja Hoffmann',
                gender: 'female',
                de: 'Für größere Reparaturen bitten wir um eine kurze Anmeldung per E-Mail, damit wir genug Werkzeug da haben. Aber für kurze Technikfragen – zum Beispiel zum Heim-WLAN oder zu Smartphone-Programmen – haben wir einen offenen Helpdesk-Tisch. Dort kann man einfach ohne Termin vorbeikommen.',
                marks: [
                  ['Für größere Reparaturen bitten wir um eine kurze Anmeldung', 'trap'],
                  ['für kurze Technikfragen – zum Beispiel zum Heim-WLAN oder zu Smartphone-Programmen – haben wir einen offenen Helpdesk-Tisch. Dort kann man einfach ohne Termin vorbeikommen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Noch eine letzte Frage zu Ihren Öffnungszeiten: Kann man jeden Samstag bei Ihnen vorbeischauen?',
                marks: [
                  ['jeden Samstag bei Ihnen vorbeischauen?', 'trap'],
                ],
              },
              {
                speaker: 'Katja Hoffmann',
                gender: 'female',
                de: 'Da alle unsere Helferinnen und Helfer unter der Woche ganz normal arbeiten, schaffen wir leider nicht jede Woche. Das Reparatur-Café öffnet immer am ersten und am dritten Samstag im Monat von 10 bis 15 Uhr – Kaffee und Kuchen gibt es natürlich auch!',
                marks: [
                  ['schaffen wir leider nicht jede Woche.', 'trap'],
                  ['immer am ersten und am dritten Samstag im Monat von 10 bis 15 Uhr', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Die Besucher müssen für die Hilfe der Techniker pro Stunde bezahlen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kosten-Falle (Ersatzteil ≠ Stundenlohn)',
                  en: 'Spare parts vs. hourly fee trap',
                  ne: 'सामानको पैसा र घण्टाको शुल्क झुक्किने जाल',
                },
                evidence: 'Die Hilfe unserer freiwilligen Techniker ist komplett kostenlos, wir verlangen keinen Stundenlohn.',
                explain: {
                  en: 'Visitors only pay for spare parts if needed. The technicians’ help itself is completely free with no hourly rate ("keinen Stundenlohn") -> Falsch.',
                  ne: 'नयाँ सामान फेर्नुपरे मात्र सामानको पैसा लाग्छ, टेक्निसियनको सहयोग पूरै नि:शुल्क हो ("keinen Stundenlohn")। त्यसैले उत्तर Falsch हो।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Im Reparatur-Café reparieren die Gäste ihre Geräte zusammen mit den Helfern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Synonym-Paar („gemeinsam“ = „zusammen“)',
                  en: 'Synonym match ("gemeinsam" = "zusammen")',
                  ne: 'समानार्थी मिलान ("gemeinsam" = सँगै)',
                },
                evidence: 'Bei uns setzen sich die Besucher direkt neben unsere Helfer an den Tisch und reparieren ihr Gerät gemeinsam mit ihnen Schritt für Schritt.',
                explain: {
                  en: 'Guests do not just drop off devices; they sit next to the volunteers and fix their devices together step by step ("gemeinsam mit ihnen") -> Richtig.',
                  ne: 'मानिसहरूले सामान छाडेर मात्र जाँदैनन्, स्वयंसेवकसँगै बसेर चरणबद्ध रूपमा आफैँ मिलेर बनाउँछन्। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Am häufigsten bringen die Menschen kaputte Fahrräder ins Reparatur-Café.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Moderatoren-Vermutung widerlegt („auf Platz eins sind sie nicht!“)',
                  en: 'Host guess rejected trap',
                  ne: 'प्रस्तोताको अनुमान खण्डन हुने जाल',
                },
                evidence: 'Fahrräder reparieren wir draußen im Hof zwar auch oft, aber auf Platz eins sind sie nicht! Am allermeisten bringen die Menschen Kaffeemaschinen, Laptops und Smartphones vorbei',
                explain: {
                  en: 'The host guesses bicycles, but Katja says they are not number one — coffee machines, laptops, and smartphones are brought most often -> Falsch.',
                  ne: 'प्रस्तोताले साइकल धेरै आउँछ होला भन्छिन्, तर कात्याले साइकल पहिलो स्थानमा छैन, कफी मेसिन, ल्यापटप र स्मार्टफोन सबैभन्दा धेरै आउँछ भन्छिन्। त्यसैले Falsch हो।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Für eine kurze Frage zum WLAN oder zu einer App braucht man keinen Termin.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwei-Regeln-Trennung (große Reparatur vs. kurze Frage)',
                  en: 'Big repair vs. quick question rule split',
                  ne: 'ठूलो मर्मत र छोटो प्रश्नको फरक नियम',
                },
                evidence: 'Aber für kurze Technikfragen – zum Beispiel zum Heim-WLAN oder zu Smartphone-Programmen – haben wir einen offenen Helpdesk-Tisch. Dort kann man einfach ohne Termin vorbeikommen.',
                explain: {
                  en: 'Registration is only asked for bigger repairs. For short Wi-Fi or app questions, anyone can drop by the helpdesk table without an appointment ("ohne Termin") -> Richtig.',
                  ne: 'ठूलो मर्मतका लागि मात्र इमेलबाट दर्ता गर्नुपर्छ। वाइफाइ वा एपको छोटो प्रश्नका लागि बिना अपोइन्टमेन्ट ("ohne Termin") सिधै आउन मिल्छ। त्यसैले Richtig सही छ।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Das Reparatur-Café hat an jedem Samstag im Monat geöffnet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Falle („jeden Samstag“ vs. „1. und 3. Samstag“)',
                  en: 'Frequency trap (every Saturday vs. 1st & 3rd)',
                  ne: 'दोहोरिने समयको जाल (हरेक शनिबार ≠ पहिलो र तेस्रो शनिबार)',
                },
                evidence: 'Das Reparatur-Café öffnet immer am ersten und am dritten Samstag im Monat von 10 bis 15 Uhr',
                explain: {
                  en: 'Because the volunteers have regular weekday jobs, they cannot open every week — only on the 1st and 3rd Saturday of each month -> Falsch.',
                  ne: 'स्वयंसेवकहरू नियमित काममा जाने भएकाले हरेक हप्ता खुल्दैन; महिनाको पहिलो र तेस्रो शनिबार मात्र खुल्छ। त्यसैले उत्तर Falsch हो।',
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
          prompt: 'Wo hat Lakshmi am Samstagmorgen den neuen Router abgeholt?',
          options: [
            { key: 'a', label: 'a', text: 'Im großen Elektronik-Kaufhaus.' },
            { key: 'b', label: 'b', text: 'An der Paketstation um die Ecke.' },
            { key: 'c', label: 'c', text: 'Bei ihrer Nachbarin im Erdgeschoss.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Mein Samstag ohne Internet – wie ich endlich Technik-Profi wurde',
            subhead: 'Technik-Blog „Einfach digital“ · von Lakshmi Shrestha · 19. Oktober',
            paragraphs: [
              {
                de: 'Ich bin Lakshmi, 20 Jahre alt, komme aus Kathmandu und wohne seit neun Monaten in einer Dreier-WG in Bremen. Letzten Monat haben wir einen neuen Internetvertrag abgeschlossen, damit unser WLAN endlich schnell genug für Online-Kurse und Videoanrufe nach Nepal ist. Am Samstagmorgen kam die Nachricht auf mein Handy, dass der neue Router geliefert wurde. Schon vor neun Uhr habe ich das Paket an der Paketstation um die Ecke abgeholt.',
                marks: [
                  ['neuen Internetvertrag', 'clue'],
                  ['an der Paketstation um die Ecke abgeholt', 'clue'],
                ],
              },
              {
                de: 'Zurück in der Wohnung stand ich erst mal ratlos vor den vielen Kabeln, denn meine beiden Mitbewohner waren das ganze Wochenende verreist. Zuerst habe ich die kostenlose Kunden-Hotline angerufen, aber nach zwanzig Minuten in der Warteschleife habe ich aufgelegt. Dann habe ich auf der Rückseite vom Router-Karton einen kleinen QR-Code entdeckt. Ich habe ihn mit dem Handy gescannt und ein drei Minuten langes Anleitungsvideo in einfachem Deutsch angeschaut – zehn Minuten später leuchtete die grüne Lampe und das WLAN lief perfekt!',
                marks: [
                  ['meine beiden Mitbewohner waren das ganze Wochenende verreist', 'trap'],
                  ['nach zwanzig Minuten in der Warteschleife habe ich aufgelegt', 'trap'],
                  ['einen kleinen QR-Code entdeckt. Ich habe ihn mit dem Handy gescannt und ein drei Minuten langes Anleitungsvideo in einfachem Deutsch angeschaut', 'answer'],
                ],
              },
              {
                de: 'Am Nachmittag wollte ich meinen Erfolg feiern und mit dem Fahrrad ins Café fahren. Auf dem Hof ist mir plötzlich mein Smartphone aus der Jackentasche auf das harte Pflaster gefallen! Das Glas hatte einen langen Riss, aber das Gerät ließ sich noch einschalten. Ich hatte Angst, dass ich für 300 Euro ein neues Handy kaufen muss, und bin sofort zur kleinen Werkstatt „Handy-Retter“ geradelt. Der Techniker prüfte es kurz und beruhigte mich: Nur das äußere Displayglas muss für 65 Euro getauscht werden, und alle meine Fotos und Nachrichten bleiben komplett erhalten.',
                marks: [
                  ['für 300 Euro ein neues Handy kaufen muss', 'trap'],
                  ['Nur das äußere Displayglas muss für 65 Euro getauscht werden, und alle meine Fotos und Nachrichten bleiben komplett erhalten.', 'answer'],
                ],
              },
              {
                de: 'Weil die Handy-Reparatur ungefähr zwei Stunden dauerte, wollte ich nicht einfach im Laden herumsitzen. Direkt nebenan in der Bibliothek gibt es nämlich den Laptop-Helpdesk für Studierende, der auch am Samstagnachmittag geöffnet ist. Ich hatte meinen alten Laptop im Rucksack, weil sein Lüfter seit Wochen sehr laut brummte. Ein freundlicher Informatik-Student hat den Staub im Gerät entfernt und mein Schutzprogramm aktualisiert – als Studentin habe ich dafür keinen einzigen Cent bezahlt!',
                marks: [
                  ['nicht einfach im Laden herumsitzen', 'trap'],
                  ['gibt es nämlich den Laptop-Helpdesk für Studierende', 'answer'],
                  ['als Studentin habe ich dafür keinen einzigen Cent bezahlt!', 'clue'],
                ],
              },
              {
                de: 'Auf dem Rückweg sprang mir zu allem Überfluss genau vor der Fahrradwerkstatt in unserer Straße die Kette ab. Es war schon Viertel nach vier und der Laden schließt samstags eigentlich um 16 Uhr. Trotzdem war der Mechaniker noch draußen beim Fegen. Er legte die Kette in einer Minute wieder richtig auf und wollte dafür kein Geld – er sagte lächelnd, das gehöre zur guten Nachbarschaft. Seit diesem Samstag weiß ich: Wenn Technik streikt, muss man keine Panik bekommen, denn mit ruhigem Kopf findet man fast immer schnell gute Hilfe.',
                marks: [
                  ['schließt samstags eigentlich um 16 Uhr', 'clue'],
                  ['wollte dafür kein Geld – er sagte lächelnd, das gehöre zur guten Nachbarschaft.', 'answer'],
                  ['Wenn Technik streikt, muss man keine Panik bekommen, denn mit ruhigem Kopf findet man fast immer schnell gute Hilfe.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc3',
            prompt: 'Wie hat Lakshmi das neue WLAN eingerichtet?',
            options: [
              { key: 'a', label: 'a', text: 'Mit Hilfe der Telefon-Hotline.' },
              { key: 'b', label: 'b', text: 'Mit einem kurzen Video über einen QR-Code.' },
              { key: 'c', label: 'c', text: 'Ihre Mitbewohner haben ihr geholfen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Abgebrochener-Versuch-Falle (Hotline aufgelegt)',
              en: 'Dropped-call & absent-flatmate trap',
              ne: 'फोन काटेको र साथीहरू नभएको जाल',
            },
            evidence: 'Dann habe ich auf der Rückseite vom Router-Karton einen kleinen QR-Code entdeckt. Ich habe ihn mit dem Handy gescannt und ein drei Minuten langes Anleitungsvideo in einfachem Deutsch angeschaut',
            explain: {
              en: 'Her flatmates were away and she hung up on the hotline after waiting 20 minutes. She scanned a QR code on the box and followed a 3-minute video guide (b).',
              ne: 'कोठाका साथीहरू बाहिर गएका थिए र २० मिनेट कुरेर उनले हटलाइन फोन काटिन्। बक्समा भएको QR कोड स्क्यान गरेर ३ मिनेटको भिडियो हेर्दै वाइफाइ मिलाइन् (b)।',
            },
          },
          {
            num: 2,
            format: 'mc3',
            prompt: 'Was sagte der Techniker über Lakshmis kaputtes Smartphone?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Fotos auf dem Handy sind leider verloren.' },
              { key: 'b', label: 'b', text: 'Sie muss für 300 Euro ein neues Handy kaufen.' },
              { key: 'c', label: 'c', text: 'Das Glas lässt sich für 65 Euro tauschen und die Fotos bleiben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Angst-vs.-Ergebnis-Falle (300 € Angst vs. 65 € Reparatur)',
              en: 'Feared cost vs. technician diagnosis trap',
              ne: 'आफ्नो डर (३०० युरो) र टेक्निसियनको जाँच (६५ युरो) को जाल',
            },
            evidence: 'Nur das äußere Displayglas muss für 65 Euro getauscht werden, und alle meine Fotos und Nachrichten bleiben komplett erhalten.',
            explain: {
              en: '300 euros for a new phone was only her own worry ("Ich hatte Angst"). The technician only changed the outer screen glass for 65 euros and kept all her photos safe (c).',
              ne: '३०० युरोको नयाँ फोन किन्नुपर्ला भन्ने उनको डर मात्र थियो। टेक्निसियनले ६५ युरोमा बाहिरी सिसा मात्र फेर्न मिल्छ र सबै फोटो सुरक्षित रहन्छन् भने (c)।',
            },
          },
          {
            num: 3,
            format: 'mc3',
            prompt: 'Was hat Lakshmi gemacht, während ihr Smartphone repariert wurde?',
            options: [
              { key: 'a', label: 'a', text: 'Sie ließ ihren Laptop kostenlos beim Studenten-Helpdesk prüfen.' },
              { key: 'b', label: 'b', text: 'Sie wartete zwei Stunden lang im Reparatur-Laden.' },
              { key: 'c', label: 'c', text: 'Sie bereitete sich in der Bibliothek auf eine Prüfung vor.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Orts-Verknüpfungs-Falle (Bibliothek = Helpdesk, nicht Prüfung)',
              en: 'Library-location distractor trap',
              ne: 'लाइब्रेरी शब्दले झुक्काउने जाल',
            },
            evidence: 'Direkt nebenan in der Bibliothek gibt es nämlich den Laptop-Helpdesk für Studierende, der auch am Samstagnachmittag geöffnet ist.',
            explain: {
              en: 'She did not sit in the shop ("nicht einfach im Laden herumsitzen") or study for an exam. She went next door to the student laptop helpdesk in the library, where cleaning and updating were free (a).',
              ne: 'उनी पसलमा कुरेर बसिनन् र परीक्षाको तयारी पनि गरिनन्। सँगैको लाइब्रेरीमा रहेको विद्यार्थी ल्यापटप हेल्पडेस्कमा गएर नि:शुल्क सफा र अपडेट गराइन् (a)।',
            },
          },
          {
            num: 4,
            format: 'mc3',
            prompt: 'Warum verlangte der Mechaniker in der Fahrradwerkstatt kein Geld für die Kette?',
            options: [
              { key: 'a', label: 'a', text: 'Weil Lakshmi ihr Fahrrad in seinem Laden gekauft hat.' },
              { key: 'b', label: 'b', text: 'Weil er es als freundliche Nachbarschaftshilfe gemacht hat.' },
              { key: 'c', label: 'c', text: 'Weil die Werkstatt samstags alle Reparaturen gratis anbietet.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Begründungs-Check („gehöre zur guten Nachbarschaft“)',
              en: 'Exact stated reason check',
              ne: 'स्पष्ट कारण चिन्ने जाँच',
            },
            evidence: 'Er legte die Kette in einer Minute wieder richtig auf und wollte dafür kein Geld – er sagte lächelnd, das gehöre zur guten Nachbarschaft.',
            explain: {
              en: 'He put the chain back on after closing time in one minute and refused payment, smiling that it was part of being good neighbors ("gehöre zur guten Nachbarschaft", b).',
              ne: 'उनले एकै मिनेटमा चेन मिलाइदिए र असल छिमेकीपनको नाताले पैसा लिन मानेनन् ("gehöre zur guten Nachbarschaft", b)।',
            },
          },
          {
            num: 5,
            format: 'mc3',
            prompt: 'Was hat Lakshmi aus diesem Samstag gelernt?',
            options: [
              { key: 'a', label: 'a', text: 'Man sollte am Samstag niemals das Internet wechseln.' },
              { key: 'b', label: 'b', text: 'Alte Geräte sollte man lieber gleich neu kaufen.' },
              { key: 'c', label: 'c', text: 'Wenn Technik nicht klappt, bleibt man ruhig und findet meistens gute Hilfe.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schlussfolgerung im letzten Satz',
              en: 'Final-sentence takeaway check',
              ne: 'अन्तिम वाक्यको निष्कर्ष जाँच',
            },
            evidence: 'Wenn Technik streikt, muss man keine Panik bekommen, denn mit ruhigem Kopf findet man fast immer schnell gute Hilfe.',
            explain: {
              en: 'Her closing lesson is clear: do not panic when tech breaks — stay calm and you will almost always find good help quickly (c).',
              ne: 'अन्त्यमा उनले सिकेको कुरा स्पष्ट छ: उपकरण बिग्रँदा आत्तिनु पर्दैन, शान्त दिमागले खोजे छिट्टै राम्रो सहयोग पाइन्छ (c)।',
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
          'Lesen Sie die Informationstafel im „Technik-Haus Nord“ und die Aufgaben 6 bis 10. Wählen Sie für jede Aufgabe die richtige Lösung: a, b oder c. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Sie möchten alte Kabel und leere Batterien abgeben. Wohin gehen Sie?',
          options: [
            { key: 'a', label: 'a', text: 'Ins Untergeschoss.' },
            { key: 'b', label: 'b', text: 'Ins Erdgeschoss.' },
            { key: 'c', label: 'c', text: 'In den 2. Stock.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'rules',
            header: 'Technik-Haus Nord · Service-Center & Wegweiser',
            subhead: 'Öffnungszeiten: Mo–Fr 9:30–19:30 Uhr · Sa 9:30–18:00 Uhr · Sonntag geschlossen',
            paragraphs: [
              {
                de: 'Untergeschoss (UG): Abhol-Station für Online-Bestellungen (Paketfächer rund um die Uhr zugänglich, auch sonntags mit Abholcode), Recycling-Box für alte Batterien, Handys und Kabel (kostenlos), Fahrrad-Stellplätze mit kostenloser Luftpumpe am Südeingang.',
                marks: [
                  ['Abhol-Station für Online-Bestellungen (Paketfächer rund um die Uhr zugänglich, auch sonntags mit Abholcode)', 'answer'],
                  ['Recycling-Box für alte Batterien, Handys und Kabel', 'clue'],
                ],
              },
              {
                de: 'Erdgeschoss (EG): Info-Theke, Smartphone-Sofortreparatur „Schnell-Fix“ (Display- und Akkutausch in 60 Minuten ohne Termin, Mo–Sa bis 17:30 Uhr; Wasserschäden dauern 2–3 Tage), Handyhüllen und Ladegeräte.',
                marks: [
                  ['Display- und Akkutausch in 60 Minuten ohne Termin', 'trap'],
                  ['Wasserschäden dauern 2–3 Tage', 'answer'],
                ],
              },
              {
                de: '1. Stock: Computer- und Laptop-Abteilung, Drucker und Zubehör, Laptop-Helpdesk (Hilfe bei Software-Updates, WLAN-Problemen und Datensicherung – Beratung bis 15 Minuten gratis, größere Installationen ab 19 Euro; Mo–Fr 10:00–18:00 Uhr, samstags kein Helpdesk!).',
                marks: [
                  ['Beratung bis 15 Minuten gratis, größere Installationen ab 19 Euro', 'trap'],
                  ['Mo–Fr 10:00–18:00 Uhr, samstags kein Helpdesk!', 'answer'],
                ],
              },
              {
                de: '2. Stock: Heimnetzwerk und Smart-Home (WLAN-Router, Netzwerkkabel, Signal-Verstärker), Fernseher und Kopfhörer, Buchung für den Heim-Installationsservice (Techniker kommt ab 35 Euro direkt in Ihre Wohnung, im Stadtgebiet ohne Fahrtkosten).',
                marks: [
                  ['Heim-Installationsservice', 'clue'],
                  ['im Stadtgebiet ohne Fahrtkosten', 'clue'],
                ],
              },
              {
                de: '3. Stock: E-Bike- und Fahrrad-Service „Rad-Tech“ (Inspektionen, Reifen- und Bremsenwechsel, E-Bike-Akkus testen – Zugang mit dem großen Lastenaufzug an der Westseite; Achtung: Reparaturen nur mit vorherigem Termin über unsere Website!).',
                marks: [
                  ['E-Bike- und Fahrrad-Service „Rad-Tech“', 'clue'],
                  ['Reparaturen nur mit vorherigem Termin über unsere Website!', 'answer'],
                ],
              },
              {
                de: 'Service-Regeln & Leihgeräte: Umtausch originalverpackter Waren innerhalb von 30 Tagen mit Kassenbon. Während längerer Reparaturen erhalten Sie ein kostenloses Leihgerät (einfaches Smartphone oder Laptop) gegen 50 Euro Pfand in bar oder per Karte.',
                marks: [
                  ['erhalten Sie ein kostenloses Leihgerät (einfaches Smartphone oder Laptop) gegen 50 Euro Pfand', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 6,
            format: 'mc3',
            prompt: 'Ihr Smartphone ist ins Wasser gefallen und Sie brauchen es schon in einer Stunde zurück. Was stimmt?',
            options: [
              { key: 'a', label: 'a', text: 'Im Erdgeschoss repariert „Schnell-Fix“ Wasserschäden in 60 Minuten.' },
              { key: 'b', label: 'b', text: 'Bei Wasserschäden dauert die Reparatur zwei bis drei Tage.' },
              { key: 'c', label: 'c', text: '„Schnell-Fix“ nimmt gar keine Handys mit Wasserschäden an.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausnahme in Klammern (60 Min. ≠ Wasserschäden)',
              en: 'Bracket exception trap (60 min vs. water damage)',
              ne: 'कोष्ठकभित्रको अपवाद जाल (६० मिनेट ≠ पानी पसेको फोन)',
            },
            evidence: 'Display- und Akkutausch in 60 Minuten ohne Termin, Mo–Sa bis 17:30 Uhr; Wasserschäden dauern 2–3 Tage',
            explain: {
              en: 'The 60-minute express service only covers displays and batteries. Water damage ("Wasserschäden") takes 2 to 3 days (b).',
              ne: '६० मिनेटको छिटो सेवा डिस्प्ले र ब्याट्रीका लागि मात्र हो। पानी पसेको फोन ("Wasserschäden") बन्न २ देखि ३ दिन लाग्छ (b)।',
            },
          },
          {
            num: 7,
            format: 'mc3',
            prompt: 'Sie möchten am Samstagvormittag am Laptop-Helpdesk Hilfe bei einem Software-Update bekommen. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Der Laptop-Helpdesk hat samstags geschlossen.' },
              { key: 'b', label: 'b', text: 'Am Samstag hilft der Helpdesk ab 10 Uhr kostenlos.' },
              { key: 'c', label: 'c', text: 'Am Samstag kostet die Hilfe am Helpdesk 19 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sonder-Öffnungszeit-Falle (Haus offen, Helpdesk zu)',
              en: 'Store-open vs. desk-closed Saturday trap',
              ne: 'पसल खुल्ने तर हेल्पडेस्क बन्द हुने शनिबारको जाल',
            },
            evidence: 'Mo–Fr 10:00–18:00 Uhr, samstags kein Helpdesk!',
            explain: {
              en: 'Even though the building is open on Saturdays, the 1st-floor laptop helpdesk only runs Monday to Friday ("samstags kein Helpdesk!", a).',
              ne: 'भवन शनिबार खुले पनि पहिलो तलाको ल्यापटप हेल्पडेस्क सोमबारदेखि शुक्रबारसम्म मात्र चल्छ ("samstags kein Helpdesk!", a)।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Sie haben online ein Kabel bestellt und möchten Ihr Paket am Sonntag abholen. Ist das möglich?',
            options: [
              { key: 'a', label: 'a', text: 'Nein, am Sonntag sind auch alle Paketfächer geschlossen.' },
              { key: 'b', label: 'b', text: 'Ja, an der Info-Theke im Erdgeschoss.' },
              { key: 'c', label: 'c', text: 'Ja, im Untergeschoss an der Abhol-Station mit Abholcode.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kopfzeilen-vs.-Detail-Falle („Sonntag geschlossen“ vs. „auch sonntags“)',
              en: 'Header closed-Sunday vs. 24/7 locker trap',
              ne: 'शीर्षकको "आइतबार बन्द" र २४ घण्टे लकरको जाल',
            },
            evidence: 'Untergeschoss (UG): Abhol-Station für Online-Bestellungen (Paketfächer rund um die Uhr zugänglich, auch sonntags mit Abholcode)',
            explain: {
              en: 'The store floors close on Sunday, but the basement pickup lockers stay open 24/7 — including Sundays with a pickup code (c).',
              ne: 'अरू तला आइतबार बन्द भए पनि बेस्मेन्टको पार्सल लकर कोड प्रयोग गरेर आइतबार पनि चौबीसै घण्टा खोल्न मिल्छ (c)।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Sie möchten Ihr normales Stadtrad bei „Rad-Tech“ im 3. Stock reparieren lassen. Worauf müssen Sie achten?',
            options: [
              { key: 'a', label: 'a', text: 'Sie müssen vorher online auf der Website einen Termin buchen.' },
              { key: 'b', label: 'b', text: 'Sie geben das Fahrrad ohne Termin direkt am Südeingang ab.' },
              { key: 'c', label: 'c', text: '„Rad-Tech“ repariert nur E-Bikes, keine normalen Fahrräder.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Achtung-Hinweis-Falle („nur mit vorherigem Termin“)',
              en: 'Mandatory booking-online warning trap',
              ne: 'अनलाइन अपोइन्टमेन्ट अनिवार्य हुने चेतावनी जाल',
            },
            evidence: 'Achtung: Reparaturen nur mit vorherigem Termin über unsere Website!',
            explain: {
              en: 'The 3rd-floor workshop services both e-bikes and regular bicycles, and explicitly warns that repairs require booking an appointment on the website first (a).',
              ne: 'तेस्रो तलामा ई-बाइक र सामान्य साइकल दुवै मर्मत हुन्छ, तर वेबसाइटबाट पहिले नै अपोइन्टमेन्ट लिनैपर्छ ("nur mit vorherigem Termin", a)।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Ihr Laptop bleibt mehrere Tage in der Reparatur und Sie brauchen ein Ersatzgerät. Was gilt?',
            options: [
              { key: 'a', label: 'a', text: 'Sie zahlen 50 Euro Miete pro Woche.' },
              { key: 'b', label: 'b', text: 'Sie bekommen gegen 50 Euro Pfand ein kostenloses Leihgerät.' },
              { key: 'c', label: 'c', text: 'Leihgeräte gibt es nur für Smartphones, nicht für Laptops.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wort-Falle („Pfand“ ≠ „Miete“)',
              en: 'Deposit ("Pfand") vs. rental fee trap',
              ne: 'धरौटी ("Pfand") र भाडा छुट्ट्याउने जाल',
            },
            evidence: 'Während längerer Reparaturen erhalten Sie ein kostenloses Leihgerät (einfaches Smartphone oder Laptop) gegen 50 Euro Pfand in bar oder per Karte.',
            explain: {
              en: 'Loaner devices include both simple smartphones and laptops, and are free ("kostenloses Leihgerät") — the 50 euros is only a refundable deposit ("Pfand", b).',
              ne: 'स्मार्टफोन वा ल्यापटप दुवै अस्थायी रूपमा नि:शुल्क पाइन्छ ("kostenloses Leihgerät") र ५० युरो फिर्ता हुने धरौटी ("Pfand") मात्र हो (b)।',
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
          prompt: 'Worum geht es in dieser E-Mail?',
          options: [
            { key: 'a', label: 'a', text: 'Um eine Bestellung von Büromöbeln.' },
            { key: 'b', label: 'b', text: 'Um einen neuen Internetanschluss und den Technikertermin.' },
            { key: 'c', label: 'c', text: 'Um eine kaputte Paketstation im Haus.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'email',
            header: 'Ihr neuer Internetanschluss & WLAN-Router – Infos zum Technikertermin',
            subhead: 'Von: kundenservice@weserfunk-service.de · An: lakshmi.shrestha@postbox.de',
            paragraphs: [
              {
                de: 'Sehr geehrte Frau Shrestha, vielen Dank für Ihre Bestellung unseres Heim-Tarifs „Weser-Netz 100“! Ihr neuer WLAN-Router ist bereits unterwegs und liegt ab morgen, Dienstag, dem 14. November, in der Paketstation „Am Wall 12“ für Sie bereit. Weil das Paket teure Elektronik enthält, darf der Paketbote es nicht einfach im Hausflur abstellen. Bitte holen Sie es innerhalb von sieben Tagen mit dem QR-Code aus unserer Liefer-App ab.',
                marks: [
                  ['Weil das Paket teure Elektronik enthält, darf der Paketbote es nicht einfach im Hausflur abstellen.', 'answer'],
                  ['innerhalb von sieben Tagen mit dem QR-Code', 'clue'],
                ],
              },
              {
                de: 'Unser Techniker Herr Kowalski kommt am Freitag, dem 17. November, zwischen 13:00 und 16:00 Uhr zu Ihnen in die Wohnung, um die Wanddose zu prüfen. Bitte packen Sie den Router vorher schon aus dem Karton aus, schließen Sie aber noch keine Kabel an! Herr Kowalski testet zuerst die Leitung und richtet danach das WLAN gemeinsam mit Ihnen auf Ihrem Handy und Ihrem Laptop ein.',
                marks: [
                  ['packen Sie den Router vorher schon aus dem Karton aus, schließen Sie aber noch keine Kabel an!', 'answer'],
                  ['richtet danach das WLAN gemeinsam mit Ihnen', 'trap'],
                ],
              },
              {
                de: 'Falls Sie am Freitagnachmittag nicht zu Hause sein können, verschieben Sie den Termin bitte kostenlos bis spätestens Mittwoch um 18:00 Uhr in unserem Online-Kundenportal. Bitte schicken Sie für eine Terminänderung keine E-Mail, denn E-Mails können wir nicht so schnell bearbeiten. Wenn am Freitag ohne vorherige Absage niemand die Tür öffnet, müssen wir für einen zweiten Besuch leider eine Servicegebühr von 29 Euro berechnen.',
                marks: [
                  ['verschieben Sie den Termin bitte kostenlos bis spätestens Mittwoch um 18:00 Uhr in unserem Online-Kundenportal.', 'answer'],
                  ['schicken Sie für eine Terminänderung keine E-Mail', 'trap'],
                  ['Servicegebühr von 29 Euro', 'trap'],
                ],
              },
              {
                de: 'Zum Schluss noch zwei gute Nachrichten: Ihr alter Internetanschluss bleibt bis Freitagabend aktiv, sodass Sie unter der Woche ganz normal weiterarbeiten können. Außerdem schenken wir Ihnen als Willkommensbonus den ersten Monat komplett – der reguläre Monatspreis von 24,90 Euro wird erst ab Dezember abgebucht. Bei technischen Fragen nach der Einrichtung hilft Ihnen unser kostenloser Chat-Helpdesk täglich bis 22:00 Uhr. Mit freundlichen Grüßen, Ihr Service-Team von WeserFunk',
                marks: [
                  ['Ihr alter Internetanschluss bleibt bis Freitagabend aktiv', 'answer'],
                  ['der reguläre Monatspreis von 24,90 Euro wird erst ab Dezember abgebucht.', 'answer'],
                  ['kostenloser Chat-Helpdesk täglich bis 22:00 Uhr', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'mc3',
            prompt: 'Warum stellt der Paketbote den neuen Router nicht im Hausflur ab?',
            options: [
              { key: 'a', label: 'a', text: 'Weil teure Elektronik im Paket ist.' },
              { key: 'b', label: 'b', text: 'Weil die Klingel im Haus kaputt ist.' },
              { key: 'c', label: 'c', text: 'Weil Frau Shrestha erst in sieben Tagen zurückkommt.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Direkte Ursache („Weil das Paket teure Elektronik enthält“)',
              en: 'Direct reason clause check',
              ne: 'स्पष्ट कारण चिन्ने जाँच',
            },
            evidence: 'Weil das Paket teure Elektronik enthält, darf der Paketbote es nicht einfach im Hausflur abstellen.',
            explain: {
              en: 'Seven days is only the pickup deadline. The reason the courier cannot leave it in the hallway is that the parcel holds expensive electronics ("teure Elektronik", a).',
              ne: 'सात दिन त पार्सल लिने म्याद मात्र हो। प्याकेजभित्र महँगो इलेक्ट्रोनिक सामान ("teure Elektronik") भएकाले घरको प्यासेजमा राख्न नपाइने हो (a)।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was soll Frau Shrestha machen, bevor Herr Kowalski am Freitag kommt?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Kabel schon an die Wanddose anschließen.' },
              { key: 'b', label: 'b', text: 'Das WLAN allein auf ihrem Laptop einrichten.' },
              { key: 'c', label: 'c', text: 'Den Router auspacken, aber noch keine Kabel anschließen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Halbsatz-Falle („auspacken, aber noch keine Kabel“)',
              en: 'Two-part instruction with negation trap',
              ne: 'दुई भाग भएको निर्देशन ("खोल्नुहोस् तर तार नजोड्नुहोस्")',
            },
            evidence: 'Bitte packen Sie den Router vorher schon aus dem Karton aus, schließen Sie aber noch keine Kabel an!',
            explain: {
              en: 'She should unpack the router from the box beforehand, but NOT plug in any cables yet ("noch keine Kabel an") — the technician will test the line and set up Wi-Fi with her (c).',
              ne: 'उनले पहिले बक्सबाट राउटर निकाल्नुपर्छ तर कुनै तार जोड्न हुँदैन ("noch keine Kabel an") — टेक्निसियन आएर आफैँ जाँच र सेटअप गर्छन् (c)।',
            },
          },
          {
            num: 13,
            format: 'mc3',
            prompt: 'Was muss Frau Shrestha tun, wenn sie am Freitagnachmittag keine Zeit hat?',
            options: [
              { key: 'a', label: 'a', text: 'Bis Mittwoch um 18 Uhr eine E-Mail an den Kundenservice senden.' },
              { key: 'b', label: 'b', text: 'Den Termin bis Mittwoch um 18 Uhr im Online-Kundenportal verschieben.' },
              { key: 'c', label: 'c', text: 'Am Freitagmorgen direkt 29 Euro überweisen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kanal-Verbot („keine E-Mail“ → Online-Kundenportal)',
              en: 'Channel-restriction trap (portal, not email)',
              ne: 'सम्पर्क माध्यमको जाल (इमेल होइन, अनलाइन पोर्टल)',
            },
            evidence: 'Falls Sie am Freitagnachmittag nicht zu Hause sein können, verschieben Sie den Termin bitte kostenlos bis spätestens Mittwoch um 18:00 Uhr in unserem Online-Kundenportal.',
            explain: {
              en: 'The email specifically says NOT to send an email for changes ("keine E-Mail"). She should reschedule free of charge in the online customer portal by Wednesday 18:00 (b).',
              ne: 'समय सार्न इमेल नपठाउन ("keine E-Mail") स्पष्ट भनिएको छ। बुधबार बेलुका १८ बजेभित्र अनलाइन पोर्टलबाट नि:शुल्क समय सार्नुपर्छ (b)।',
            },
          },
          {
            num: 14,
            format: 'mc3',
            prompt: 'Ab wann bezahlt Frau Shrestha den normalen Monatspreis von 24,90 Euro?',
            options: [
              { key: 'a', label: 'a', text: 'Ab Dezember, weil der erste Monat gratis ist.' },
              { key: 'b', label: 'b', text: 'Sofort beim Technikertermin am 17. November.' },
              { key: 'c', label: 'c', text: 'Im ersten Monat zahlt sie 29 Euro.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zahlen-Verwechslung (29 € Gebühr vs. 24,90 € ab Dezember)',
              en: 'Fee-vs.-monthly-price confusion trap',
              ne: 'अङ्क झुक्किने जाल (२९ युरो जरिवाना ≠ २४.९० युरो मासिक शुल्क)',
            },
            evidence: 'Außerdem schenken wir Ihnen als Willkommensbonus den ersten Monat komplett – der reguläre Monatspreis von 24,90 Euro wird erst ab Dezember abgebucht.',
            explain: {
              en: '29 euros is only a penalty if nobody opens the door. The first month is free as a welcome gift, so the 24.90-euro monthly price starts in December (a).',
              ne: '२९ युरो त कोही नभेटिए लाग्ने जरिवाना मात्र हो। पहिलो महिना उपहारस्वरूप नि:शुल्क भएकाले २४.९० युरो डिसेम्बरदेखि मात्र काटिन्छ (a)।',
            },
          },
          {
            num: 15,
            format: 'mc3',
            prompt: 'Was passiert mit dem alten Internetanschluss von Frau Shrestha vor dem Termin?',
            options: [
              { key: 'a', label: 'a', text: 'Er wird schon am Dienstag ausgeschaltet.' },
              { key: 'b', label: 'b', text: 'Er funktioniert nur abends bis 22 Uhr.' },
              { key: 'c', label: 'c', text: 'Er bleibt bis Freitagabend aktiv.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Uhrzeit-Vermischungs-Falle (22 Uhr = Chat-Helpdesk)',
              en: 'Mixed-detail trap (22:00 belongs to chat helpdesk)',
              ne: 'समय मिसिने जाल (२२ बजे च्याट हेल्पडेस्कको समय हो)',
            },
            evidence: 'Ihr alter Internetanschluss bleibt bis Freitagabend aktiv, sodass Sie unter der Woche ganz normal weiterarbeiten können.',
            explain: {
              en: '22:00 is the closing time of the chat helpdesk, and Tuesday is when the router arrives. Her old internet line stays active until Friday evening (c).',
              ne: '२२ बजे त च्याट हेल्पडेस्क बन्द हुने समय हो र मङ्गलबार राउटर आउने दिन हो। पुरानो इन्टरनेट शुक्रबार साँझसम्म निरन्तर चलिरहन्छ (c)।',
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
          prompt: 'Marek braucht heute noch schnell einen neuen Akku für sein Smartphone, weil er morgen früh verreist.',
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
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–f',
            cards: [
              {
                key: 'a',
                title: 'Handy-Sofortdienst „Display-Profi“',
                meta: 'Obernstraße 44 · Mo–Sa 9:00–19:00 Uhr',
                de: 'Display gesprungen oder Akku schwach? Wir reparieren alle gängigen Smartphones noch am selben Tag – oft in nur 45 Minuten, ganz ohne Termin! Festpreis für Akkutausch ab 39 Euro, inklusive 12 Monate Garantie auf alle neuen Teile. Studierende erhalten gegen Ausweis 10 % Rabatt.',
                marks: [
                  ['noch am selben Tag – oft in nur 45 Minuten, ganz ohne Termin!', 'clue'],
                  ['Festpreis für Akkutausch ab 39 Euro', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'WLAN-Heimservice „Funk-Klar“',
                meta: 'Hausbesuche Mo–Fr 10:00–20:00 Uhr · Tel. 0421-88910',
                de: 'Ihr Internet zu Hause ist langsam oder das WLAN reicht nicht bis ins Arbeitszimmer? Unsere Techniker kommen direkt in Ihre Wohnung, richten Ihren neuen Router sicher ein und verbinden Laptop, Drucker und Smartphone. Pauschalpreis 49 Euro – im gesamten Stadtgebiet ohne Anfahrtskosten! Keine Wochenendtermine.',
                marks: [
                  ['kommen direkt in Ihre Wohnung, richten Ihren neuen Router sicher ein und verbinden Laptop, Drucker und Smartphone.', 'answer'],
                  ['Keine Wochenendtermine.', 'trap'],
                ],
              },
              {
                key: 'c',
                title: 'Fahrrad-Werkstatt „Speiche & Gang“',
                meta: 'Am Dobben 19 · Di–Fr 8:00–18:00 Uhr, Sa 9:00–14:00 Uhr',
                de: 'Frühjahrs-Check, platte Reifen, kaputte Bremsen oder Lichtprobleme: Wir machen Ihr Stadtrad oder Trekkingrad wieder fit! Kleine Reparaturen erledigen wir bis zum nächsten Werktag. Während der Reparatur leihen Sie kostenlos ein Ersatzfahrrad. Bitte beachten: Wir reparieren leider keine E-Bike-Motoren.',
                marks: [
                  ['kaputte Bremsen', 'answer'],
                  ['Stadtrad oder Trekkingrad', 'answer'],
                  ['Während der Reparatur leihen Sie kostenlos ein Ersatzfahrrad.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Studenten-Helpdesk „Laptop-Retter“',
                meta: 'Campus-Passage, Raum 12 · Mo–Do 13:00–18:00 Uhr',
                de: 'Ihr Laptop startet zu langsam, ein Programm stürzt ab oder Sie brauchen Hilfe beim Daten-Backup vor der Prüfung? Unser freundliches Team hilft bei allen Software-Problemen auf Windows- und Mac-Notebooks. Beratung und Software-Hilfe kosten nur 12 Euro pro halbe Stunde – bitte beachten: Wir bauen keine neuen Bildschirme oder Tastaturen ein.',
                marks: [
                  ['hilft bei allen Software-Problemen auf Windows- und Mac-Notebooks.', 'answer'],
                  ['nur 12 Euro pro halbe Stunde', 'answer'],
                  ['Wir bauen keine neuen Bildschirme oder Tastaturen ein.', 'trap'],
                ],
              },
              {
                key: 'e',
                title: '24-Stunden-Paketbox „Nachbar-Fach“',
                meta: 'Sielwall 7 · Rund um die Uhr geöffnet',
                de: 'Tagsüber bei der Arbeit und nie zu Hause, wenn der Paketbote klingelt? Registrieren Sie sich einmalig gratis online und lassen Sie alle Pakete bis 20 Kilogramm an unsere sichere Paketbox liefern! Abholung jederzeit rund um die Uhr per Handy-Code – auch spät abends und am Sonntag. Pakete bleiben fünf Tage kostenlos gelagert.',
                marks: [
                  ['Registrieren Sie sich einmalig gratis online', 'answer'],
                  ['Abholung jederzeit rund um die Uhr per Handy-Code – auch spät abends und am Sonntag.', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Profi-IT-Service „Büro-Netz Nord“ (nur für Firmen)',
                meta: 'Gewerbepark West · Mo–Fr 8:00–17:00 Uhr',
                de: 'Schnelle IT-Betreuung für kleine und mittlere Unternehmen! Wir richten Firmen-Server ein, warten Büro-Netzwerke und reparieren defekte Computer-Hardware (Bildschirme, Tastaturen, Festplatten) direkt in Ihrer Firma. Wartungsvertrag ab 140 Euro pro Monat. Bitte beachten: Leider kein Service für Privatpersonen.',
                marks: [
                  ['defekte Computer-Hardware (Bildschirme, Tastaturen, Festplatten)', 'trap'],
                  ['Leider kein Service für Privatpersonen.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'match',
            prompt: 'Herr Sommer fährt jeden Tag mit seinem normalen Stadtrad zur Arbeit. Seine Bremsen funktionieren schlecht und er braucht während der Reparatur unbedingt ein Ersatzrad.',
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
              de: 'Detail-Passung (Stadtrad + Bremsen + Ersatzfahrrad)',
              en: 'City-bike brakes & free loaner match',
              ne: 'सिटी साइकल, ब्रेक र अस्थायी साइकल मिल्ने जाँच',
            },
            evidence: 'Frühjahrs-Check, platte Reifen, kaputte Bremsen oder Lichtprobleme: Wir machen Ihr Stadtrad oder Trekkingrad wieder fit! Kleine Reparaturen erledigen wir bis zum nächsten Werktag. Während der Reparatur leihen Sie kostenlos ein Ersatzfahrrad.',
            explain: {
              en: 'Ad (c) repairs brakes on regular city bikes ("Stadtrad") and offers a free loaner bicycle ("kostenlos ein Ersatzfahrrad") during the repair.',
              ne: 'विज्ञापन (c) ले सामान्य सिटी साइकलको ब्रेक मर्मत गर्छ र मर्मत चल्दा नि:शुल्क अर्को साइकल ("Ersatzfahrrad") चलाउन दिन्छ।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Frau Peters hat einen neuen Router bekommen, kennt sich aber mit Technik nicht gut aus. Sie sucht jemanden, der am Donnerstagnachmittag zu ihr nach Hause kommt und WLAN sowie Drucker einrichtet.',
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
              de: 'Hausbesuch- & Tages-Check (Donnerstag = Mo–Fr)',
              en: 'Home-visit & weekday check',
              ne: 'घरमै आएर मिलाउने र बार मिल्ने जाँच',
            },
            evidence: 'Unsere Techniker kommen direkt in Ihre Wohnung, richten Ihren neuen Router sicher ein und verbinden Laptop, Drucker und Smartphone.',
            explain: {
              en: 'Ad (b) makes home visits Mon–Fri (so Thursday afternoon fits), sets up the new router safely, and connects her printer as well.',
              ne: 'विज्ञापन (b) सोम–शुक्र घरमै आएर सेवा दिन्छ (बिहीबार दिउँसो मिल्छ), नयाँ राउटर सेटअप गर्छ र प्रिन्टर पनि जोडिदिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Lakshmi hat bald eine wichtige Präsentation, aber ein Lernprogramm auf ihrem Laptop stürzt dauernd ab. Sie möchte am Mittwochnachmittag günstig Hilfe bei dem Software-Problem bekommen.',
            options: [
              { key: 'a', label: 'a', text: '' },
              { key: 'b', label: 'b', text: '' },
              { key: 'c', label: 'c', text: '' },
              { key: 'd', label: 'd', text: '' },
              { key: 'e', label: 'e', text: '' },
              { key: 'f', label: 'f', text: '' },
              { key: '0', label: '0', text: '' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Software-vs.-Hardware-Passung (Mittwoch + günstig)',
              en: 'Software help & Wednesday-afternoon match',
              ne: 'सफ्टवेयर समस्या, बुधबार दिउँसो र सस्तो शुल्क मिलान',
            },
            evidence: 'Unser freundliches Team hilft bei allen Software-Problemen auf Windows- und Mac-Notebooks. Beratung und Software-Hilfe kosten nur 12 Euro pro halbe Stunde',
            explain: {
              en: 'Ad (d) is open Mon–Thu 13:00–18:00 (so Wednesday afternoon works) and fixes crashing software affordably for 12 euros per half hour.',
              ne: 'विज्ञापन (d) सोम–बिही १३–१८ बजेसम्म खुल्छ (बुधबार दिउँसो मिल्छ) र आधा घण्टाको १२ युरोमा सफ्टवेयर समस्या समाधान गर्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Tim (Privatkunde) hat gestern aus Versehen Kaffee über seinen Laptop geschüttet. Jetzt funktioniert die Tastatur nicht mehr und er möchte sie privat reparieren lassen.',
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
              de: 'Null-Treffer-Falle (d: keine Tastaturen · f: nur für Firmen)',
              en: 'No-match "0" trap (d = software only, f = businesses only)',
              ne: 'कुनै नमिलेको "0" जाल (d मा हार्डवेयर छैन, f कम्पनीको लागि मात्र)',
            },
            evidence: 'Bitte beachten: Leider kein Service für Privatpersonen.',
            explain: {
              en: 'Watch both laptop ads! Ad (d) explicitly says it does not replace keyboards ("keine neuen Bildschirme oder Tastaturen"), and ad (f) fixes keyboards ONLY for companies ("kein Service für Privatpersonen"). So no ad matches -> 0.',
              ne: 'दुवै ल्यापटप विज्ञापन हेर्नुहोस्! विज्ञापन (d) ले किबोर्ड फेर्दैन, र विज्ञापन (f) ले निजी व्यक्तिलाई सेवा दिँदैन ("kein Service für Privatpersonen")। त्यसैले कुनै विज्ञापन मिल्दैन -> 0।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Jana arbeitet im Schichtdienst und kommt oft erst um 22 Uhr nach Hause. Sie bestellt viele Bücher online und sucht eine kostenlose Lösung, um Pakete auch spät abends oder sonntags abzuholen.',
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
              de: '24/7- & Gratis-Passung (spät abends + sonntags)',
              en: '24/7 free pickup-box match',
              ne: 'चौबीसै घण्टा र नि:शुल्क पार्सल बक्स मिलान',
            },
            evidence: 'Registrieren Sie sich einmalig gratis online und lassen Sie alle Pakete bis 20 Kilogramm an unsere sichere Paketbox liefern! Abholung jederzeit rund um die Uhr per Handy-Code – auch spät abends und am Sonntag.',
            explain: {
              en: 'Ad (e) offers free online sign-up, free 5-day storage, and 24/7 pickup by phone code — even late at night (22:00) and on Sundays.',
              ne: 'विज्ञापन (e) मा नि:शुल्क अनलाइन दर्ता र मोबाइल कोडबाट राति अबेर वा आइतबार पनि चौबीसै घण्टा पार्सल लिन मिल्ने सुविधा छ।',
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
          'Sie wollen heute um 17 Uhr Ihrem Freund Moritz helfen, seinen neuen WLAN-Router zu Hause einzurichten. Sie müssen aber zuerst Ihr Smartphone aus der Reparatur abholen und kommen später. Schreiben Sie eine SMS an Moritz (20–30 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Sagen Sie, warum Sie nicht um 17 Uhr kommen können.',
            en: 'Say why you cannot come at 5 p.m.',
            ne: 'तपाईं किन बेलुका ५ बजे आउन सक्नुहुन्न भनेर कारण लेख्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, wann Sie stattdessen zu ihm kommen.',
            en: 'Write when you will come to his place instead.',
            ne: 'त्यसको सट्टा तपाईं कति बजे आउनुहुन्छ भनेर लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie, ob er schon alle Kabel und das WLAN-Passwort bereitgelegt hat.',
            en: 'Ask whether he has already put all cables and the Wi-Fi password ready.',
            ne: 'उसले सबै केबल र वाइफाइ पासवर्ड तयार राखेको छ कि छैन भनेर सोध्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover all three bullets clearly: phone pickup reason, concrete new clock time, and a direct question about cables and Wi-Fi password.',
            ne: 'तीनै बुँदा स्पष्ट लेख्नुहोस्: फोन लिनुपर्ने कारण, ठ्याक्कै नयाँ समय, र केबल तथा वाइफाइ पासवर्डबारे सीधा प्रश्न।',
          },
          {
            criterion: 'Kommunikative Gestaltung · du-Form',
            en: 'Keep a friendly informal SMS tone for a friend ("Hallo Moritz,", "du", "Bis dann!" + first name).',
            ne: 'साथीलाई मिल्ने अनौपचारिक SMS शैली ("Hallo Moritz,", "du", "Bis dann!" + पहिलो नाम) राख्नुहोस्।',
          },
          {
            criterion: 'Wortschatz & Satzbau · ca. 20–30 Wörter',
            en: 'Put the conjugated verb at the end after "weil", use clear A2 tech words, and stay near 25–35 words.',
            ne: '"weil" पछि क्रिया अन्त्यमा राख्नुहोस्, स्पष्ट A2 प्रविधि शब्द चलाउनुहोस् र करिब २५–३५ शब्द पुर्‍याउनुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Hallo Moritz,\nsorry, um 17 Uhr kann ich nicht, weil ich erst mein Handy aus der Werkstatt abhole. Ich komme um 18:30 Uhr. Liegen alle Kabel und das Passwort schon bereit?\nBis dann!\nLakshmi',
          marks: [
            ['Hallo Moritz,', 'clue'],
            ['weil ich erst mein Handy aus der Werkstatt abhole.', 'answer'],
            ['Ich komme um 18:30 Uhr.', 'answer'],
            ['Liegen alle Kabel und das Passwort schon bereit?', 'answer'],
            ['Bis dann!', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (34 words): Natural informal SMS style, accurate verb-final order after "weil" ("abhole"), exact new time (18:30), clear yes/no question covering both cables and password, and warm sign-off with first name.',
            ne: 'पूरा १०/१० (३४ शब्द): साथीलाई मिल्ने स्वाभाविक SMS शैली, "weil" पछि क्रिया अन्त्यमा ("abhole"), ठ्याक्कै नयाँ समय (१८:३०), केबल र पासवर्ड दुवै सोध्ने सफा प्रश्न र पहिलो नामसहित अन्त्य छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Sehr geehrter Moritz,\nich kann heute nicht um 17 Uhr, weil ich muss mein Handy holen. Ich komme später zu dir.\nMit freundlichen Grüßen',
          marks: [
            ['Sehr geehrter Moritz,', 'trap'],
            ['weil ich muss mein Handy holen.', 'trap'],
            ['später zu dir.', 'trap'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (24 words): Uses overly formal greeting and closing for a friend, puts "muss" in the wrong place after "weil", writes vague "später" instead of a clock time, skips bullet 3 completely, and forgets her name.',
            ne: '६,५/१० मा झर्छ (२४ शब्द): साथीलाई औपचारिक सुरु र अन्त्य लेख्यो, "weil" पछि क्रिया गलत ठाउँमा राख्यो, ठोस समयको सट्टा "später" मात्र लेख्यो, तेस्रो बुँदा पूरै छुटायो र आफ्नो नाम लेखेन।',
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
          'An Ihrem Fahrrad funktionieren die Bremse und das Rücklicht nicht mehr. Sie möchten das Rad in der Fahrrad-Werkstatt „Speiche & Gang“ reparieren lassen und brauchen für diese Zeit ein Leihfahrrad. Schreiben Sie eine E-Mail an Frau Krüger (30–40 Wörter). Schreiben Sie zu allen drei Punkten:',
        bullets: [
          {
            de: 'Beschreiben Sie genau, was an Ihrem Fahrrad kaputt ist.',
            en: 'Describe clearly what is broken on your bicycle.',
            ne: 'तपाईंको साइकलमा ठ्याक्कै के बिग्रेको छ भनेर स्पष्ट लेख्नुहोस्।',
          },
          {
            de: 'Fragen Sie nach einem freien Termin und den ungefähren Kosten.',
            en: 'Ask for an available appointment and the approximate cost.',
            ne: 'खाली समय (अपोइन्टमेन्ट) र अनुमानित खर्चबारे सोध्नुहोस्।',
          },
          {
            de: 'Bitten Sie um ein Leihfahrrad für die Zeit der Reparatur.',
            en: 'Ask for a loaner bicycle while your bike is being repaired.',
            ne: 'मर्मत चल्ने बेलाका लागि अस्थायी साइकल (Leihfahrrad) माग्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung · alle 3 Punkte',
            en: 'Cover every detail: both bike defects (brake + rear light), both appointment and cost questions, plus polite request for a loaner bike.',
            ne: 'सबै विवरण पूरा गर्नुहोस्: साइकलका दुवै समस्या (ब्रेक + पछाडिको बत्ती), अपोइन्टमेन्ट र खर्च दुवै प्रश्न, र अस्थायी साइकलको अनुरोध।',
          },
          {
            criterion: 'Kommunikative Gestaltung · Sie-Form',
            en: 'Use polite semi-formal register consistently: "Sehr geehrte Frau Krüger,", polite modal "könnte", and "Mit freundlichen Grüßen" + full name.',
            ne: 'सुरुदेखि अन्त्यसम्म विनम्र औपचारिक शैली राख्नुहोस्: "Sehr geehrte Frau Krüger,", विनम्र "könnte" र "Mit freundlichen Grüßen" + पूरा नाम।',
          },
          {
            criterion: 'Wortschatz & Korrektheit · ca. 30–40 Wörter',
            en: 'Use accurate A2 repair vocabulary ("hintere Bremse", "Rücklicht", "Leihfahrrad") and clean word order in ~40–45 words.',
            ne: 'सही A2 मर्मत शब्द ("hintere Bremse", "Rücklicht", "Leihfahrrad") र शुद्ध वाक्य संरचनामा करिब ४०–४५ शब्द लेख्नुहोस्।',
          },
        ],
        model100: {
          score: '10 / 10',
          text: 'Sehr geehrte Frau Krüger,\n\nan meinem Fahrrad funktioniert die hintere Bremse nicht mehr richtig und das Rücklicht ist kaputt. Wann könnte ich das Rad vorbeibringen, und wie viel kostet die Reparatur ungefähr? Bekomme ich für diese Zeit ein kostenloses Leihfahrrad?\n\nMit freundlichen Grüßen\nLakshmi Shrestha',
          marks: [
            ['Sehr geehrte Frau Krüger,', 'clue'],
            ['funktioniert die hintere Bremse nicht mehr richtig und das Rücklicht ist kaputt.', 'answer'],
            ['Wann könnte ich das Rad vorbeibringen, und wie viel kostet die Reparatur ungefähr?', 'answer'],
            ['Bekomme ich für diese Zeit ein kostenloses Leihfahrrad?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 10 / 10 (45 words): Consistent semi-formal tone from greeting to full-name closing, names both broken parts clearly, asks politely about both appointment and approximate cost ("ungefähr"), and requests a loaner bike directly.',
            ne: 'पूरा १०/१० (४५ शब्द): सुरुदेखि पूरा नामसहित अन्त्यसम्म सफा विनम्र शैली, बिग्रेका दुवै भागको स्पष्ट विवरण, समय र अनुमानित खर्च ("ungefähr") दुवैको प्रश्न, अनि अस्थायी साइकलको स्पष्ट अनुरोध छ।',
          },
        },
        model65: {
          score: '6,5 / 10',
          text: 'Liebe Frau Krüger,\n\nmein Fahrrad ist seit gestern leider kaputt. Wann hast du diese Woche Zeit für die Reparatur? Ich brauche auch ein anderes Fahrrad.\n\nViele Grüße\nLakshmi',
          marks: [
            ['Liebe Frau Krüger,', 'trap'],
            ['ist seit gestern leider kaputt.', 'trap'],
            ['Wann hast du', 'trap'],
            ['Viele Grüße\nLakshmi', 'trap'],
          ],
          why: {
            en: 'Drops to 6.5 / 10 (28 words, below target): Uses personal "Liebe" and informal "du" for a shop contact, fails to describe what is broken, forgets to ask about the cost, and omits her family name.',
            ne: '६,५/१० मा झर्छ (२८ शब्द, लक्ष्यभन्दा कम): पसलकी कर्मचारीलाई अनौपचारिक "Liebe" र "du" लेख्यो, साइकलमा के बिग्रेको हो स्पष्ट लेखेन, खर्च सोध्न बिर्सियो र थर छुटायो।',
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
          'Sie bekommen vier Karten mit Stichwörtern zum Thema „Technik & Service im Alltag“. Stellen Sie Ihrer Partnerin oder Ihrem Partner vier Fragen und antworten Sie auf ihre oder seine Fragen.',
        promptTitle: 'Vier Wortkarten: Technik & Service',
        cards: [
          {
            head: 'Karte 1 · Smartphone',
            prompt: 'Telefonieren / Apps / Fotos',
            cue: 'Wofür benutzen Sie Ihr Smartphone jeden Tag am meisten?',
          },
          {
            head: 'Karte 2 · Internet & WLAN',
            prompt: 'Zu Hause / Lernen / Videos',
            cue: 'Wie oft nutzen Sie das Internet zu Hause und wofür?',
          },
          {
            head: 'Karte 3 · Reparatur',
            prompt: 'Handy / Fahrrad / Werkstatt',
            cue: 'Was machen Sie, wenn Ihr Handy oder Ihr Fahrrad kaputtgeht?',
          },
          {
            head: 'Karte 4 · Online bestellen',
            prompt: 'Pakete / Paketstation / Geschäft',
            cue: 'Bestellen Sie oft im Internet oder kaufen Sie lieber im Geschäft?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo! Ich fange einfach mit meiner ersten Karte an: Wofür benutzen Sie Ihr Smartphone am meisten?',
            en: 'Hello! I will just start with my first card: What do you use your smartphone for the most?',
            ne: 'नमस्ते! म मेरो पहिलो कार्डबाट सुरु गर्छु: तपाईं आफ्नो स्मार्टफोन सबैभन्दा धेरै केका लागि चलाउनुहुन्छ?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Und was machen Sie, wenn bei Ihnen zu Hause mal ein Gerät oder Ihr Fahrrad kaputtgeht?',
            en: 'And what do you do when a device at home or your bicycle breaks?',
            ne: 'अनि तपाईंको घरको कुनै उपकरण वा साइकल बिग्रँदा के गर्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Guten Tag! Wofür benutzen Sie Ihr Smartphone jeden Tag am meisten?',
            marks: [
              ['Wofür benutzen Sie Ihr Smartphone jeden Tag am meisten?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich benutze mein Smartphone vor allem für meine Deutsch-Lernapp, für die Bus-Fahrpläne und für Videoanrufe mit meiner Familie in Kathmandu. Und wie oft nutzen Sie das Internet zu Hause?',
            marks: [
              ['für meine Deutsch-Lernapp', 'answer'],
              ['für Videoanrufe mit meiner Familie in Kathmandu.', 'answer'],
              ['wie oft nutzen Sie das Internet zu Hause?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Eigentlich jeden Abend für Nachrichten, Musik und zum Kochen nach Rezepten. Was machen Sie eigentlich, wenn Ihr Handy oder Ihr Fahrrad kaputtgeht?',
            marks: [
              ['wenn Ihr Handy oder Ihr Fahrrad kaputtgeht?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich lasse kaputte Sachen lieber reparieren, weil neue Geräte sehr teuer sind. Kleine Probleme am Fahrrad versuche ich selbst zu lösen, und fürs Handy gehe ich in eine Werkstatt. Bestellen Sie oft im Internet oder kaufen Sie lieber im Laden?',
            marks: [
              ['lasse kaputte Sachen lieber reparieren, weil neue Geräte sehr teuer sind.', 'answer'],
              ['Bestellen Sie oft im Internet oder kaufen Sie lieber im Laden?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Technik-Kabel und Bücher bestelle ich oft online und hole sie abends an der Paketstation ab. Kleidung probiere ich aber lieber direkt im Geschäft an.',
            marks: [
              ['hole sie abends an der Paketstation ab.', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Das mache ich ganz ähnlich – die Paketstation ist super praktisch, wenn man tagsüber im Kurs ist!',
            marks: [
              ['die Paketstation ist super praktisch', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Turn every keyword card into a complete question ("Reparatur" → "Was machen Sie, wenn etwas kaputtgeht?"), answer in two full sentences with one "weil"-reason, and keep "Sie" or "du" steady.',
          ne: 'हरेक कार्डको शब्दबाट पूरा प्रश्न बनाउनुहोस् ("Reparatur" → "Was machen Sie, wenn etwas kaputtgeht?"), एउटा "weil" कारणसहित २ पूरा वाक्यमा जवाफ दिनुहोस् र "Sie" वा "du" एकै राख्नुहोस्।',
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
        promptTitle: 'Thema: Welche Rolle spielt Technik in Ihrem Alltag?',
        cards: [
          {
            head: 'Punkt 1 · Meine Geräte',
            prompt: 'Smartphone, Laptop oder Tablet?',
            cue: 'Jeden Tag benutze ich vor allem …',
          },
          {
            head: 'Punkt 2 · Lernen & Kommunikation',
            prompt: 'Deutschkurs, Familie, Freunde',
            cue: 'Mit meinem Laptop und Handy lerne ich …',
          },
          {
            head: 'Punkt 3 · Probleme & Hilfe',
            prompt: 'Wer hilft bei kaputten Geräten?',
            cue: 'Wenn mein Laptop oder WLAN streikt, gehe ich …',
          },
          {
            head: 'Punkt 4 · Pause von der Technik',
            prompt: 'Wann legen Sie das Handy weg?',
            cue: 'Abends beim Kochen oder beim Sport mache ich …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Bitte erzählen Sie uns: Welche Rolle spielt Technik in Ihrem Alltag?',
            en: 'Please tell us: What role does technology play in your everyday life?',
            ne: 'कृपया हामीलाई भन्नुहोस्: तपाईंको दैनिक जीवनमा प्रविधिको कस्तो भूमिका छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha! Noch eine kurze Frage: Reparieren Sie kaputte Geräte lieber, oder kaufen Sie schnell ein neues Gerät?',
            en: 'Thank you, Ms. Shrestha! One quick question: Do you prefer repairing broken devices, or do you quickly buy a new one?',
            ne: 'धन्यवाद, श्रेष्ठ जी! एउटा छोटो प्रश्न: उपकरण बिग्रँदा मर्मत गर्न रुचाउनुहुन्छ कि छिट्टै नयाँ किन्नुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Frau Shrestha, jetzt sind Sie an der Reihe. Erzählen Sie bitte: Welche Rolle spielt Technik in Ihrem Alltag?',
            marks: [
              ['Welche Rolle spielt Technik in Ihrem Alltag?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Mein Thema ist „Welche Rolle Technik in meinem Alltag spielt“. Jeden Tag benutze ich vor allem mein Smartphone und meinen Laptop, weil ich beide Geräte für meinen Deutschkurs brauche. Mit dem Laptop schreibe ich Hausaufgaben und sehe Lernvideos, und mit dem Handy rufe ich abends meine Familie in Kathmandu an. Wenn einmal etwas nicht klappt – zum Beispiel das WLAN oder ein Programm –, frage ich zuerst meinen Mitbewohner oder gehe zum kostenlosen Laptop-Helpdesk. Trotzdem brauche ich auch Pausen von der Technik: Beim Abendessen in der WG und beim Radfahren am Wochenende lege ich mein Handy bewusst in die Tasche.',
            marks: [
              ['Mein Thema ist', 'clue'],
              ['vor allem mein Smartphone und meinen Laptop', 'answer'],
              ['schreibe ich Hausaufgaben und sehe Lernvideos', 'answer'],
              ['gehe zum kostenlosen Laptop-Helpdesk.', 'answer'],
              ['lege ich mein Handy bewusst in die Tasche.', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Vielen Dank! Reparieren Sie kaputte Geräte lieber, oder kaufen Sie schnell ein neues Gerät?',
            marks: [
              ['Reparieren Sie kaputte Geräte lieber, oder kaufen Sie schnell ein neues Gerät?', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ich lasse Geräte immer erst prüfen und reparieren, weil das viel günstiger ist und besser für die Umwelt. Letzten Monat habe ich mein kaputtes Handydisplay für 65 Euro reparieren lassen, statt ein neues Handy zu kaufen.',
            marks: [
              ['immer erst prüfen und reparieren', 'answer'],
              ['weil das viel günstiger ist und besser für die Umwelt.', 'answer'],
              ['für 65 Euro reparieren lassen', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Since there is 0 minutes prep time, open directly with "Mein Thema ist …" and walk through all four mindmap points in order. On the examiner’s follow-up, give a clear choice, a "weil"-reason, and one real example.',
          ne: 'यहाँ तयारी समय शून्य हुने भएकाले सिधै "Mein Thema ist …" बाट सुरु गरी चारै बुँदा क्रमशः बोल्नुहोस्। परीक्षकको थप प्रश्नमा स्पष्ट रोजाइ, "weil" कारण र एउटा वास्तविक उदाहरण दिनुहोस्।',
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
          'Sie und Ihre Partnerin oder Ihr Partner möchten am Samstag gemeinsam ins „Reparatur-Café“ gehen (für Ihren Laptop und das Fahrrad Ihres Partners) und danach noch zusammen Tee trinken. Finden Sie anhand Ihres Kalenders eine gemeinsame Uhrzeit und einen Treffpunkt.',
        promptTitle: 'Ihr Terminkalender: Samstag – Gemeinsam ins Reparatur-Café',
        cards: [
          {
            head: '09:00 – 11:00 Uhr · Belegt',
            prompt: 'Paket an der Paketstation abholen & Wocheneinkauf',
            cue: 'Absagen: Um 10 Uhr geht es leider nicht, weil ich …',
          },
          {
            head: '11:30 – 13:00 Uhr · Belegt',
            prompt: 'Videoanruf mit den Eltern in Kathmandu',
            cue: 'Absagen: Mittags um 12 Uhr kann ich nicht, da telefoniere ich …',
          },
          {
            head: '13:30 – 16:45 Uhr · FREI',
            prompt: 'Zeit für das Reparatur-Café (geöffnet bis 17:00 Uhr)',
            cue: 'Vorschlagen: Wie wäre es ab 13:30 Uhr oder um 14:30 Uhr?',
          },
          {
            head: 'Ab 17:30 Uhr · Belegt',
            prompt: 'Gemeinsames Abendessen mit der WG',
            cue: 'Grenze nennen: Ab halb sechs muss ich wieder in der WG sein.',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Wir wollen doch am Samstag zusammen ins Reparatur-Café gehen! Hast du gleich morgens um 10 Uhr Zeit?',
            en: 'We want to go to the Repair Café together on Saturday! Are you free right at 10 a.m. in the morning?',
            ne: 'हामी शनिबार सँगै रिपेयर क्याफे जाने हो नि! के तिमीलाई बिहान १० बजे नै समय छ?',
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Um 13:30 Uhr esse ich noch mit meiner Schwester, aber um 14:30 Uhr schaffe ich es locker. Passt dir 14:30 Uhr, und wo sollen wir uns treffen?',
            en: 'At 1:30 p.m. I am still eating with my sister, but I can easily make 2:30 p.m. Does 2:30 p.m. work for you, and where should we meet?',
            ne: 'दिउँसो १:३० बजे म बहिनीसँग खाना खाँदै हुन्छु, तर २:३० बजे मज्जाले भ्याउँछु। तिमीलाई २:३० बजे मिल्छ, अनि कहाँ भेट्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wann gehen wir am Samstag am besten ins Reparatur-Café? Passt es dir schon um 10 Uhr?',
            marks: [
              ['schon um 10 Uhr?', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tut mir leid, um 10 Uhr kann ich leider nicht, weil ich mein Paket von der Paketstation hole und einkaufe. Und von halb zwölf bis eins habe ich meinen festen Videoanruf mit meinen Eltern in Kathmandu. Wie wäre es um 13:30 Uhr?',
            marks: [
              ['um 10 Uhr kann ich leider nicht', 'answer'],
              ['weil ich mein Paket von der Paketstation hole und einkaufe.', 'clue'],
              ['Wie wäre es um 13:30 Uhr?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Hm, um 13:30 Uhr esse ich leider noch bei meiner Schwester zu Mittag. Aber um 14:30 Uhr bin ich frei! Geht 14:30 Uhr für dich?',
            marks: [
              ['um 13:30 Uhr esse ich leider noch bei meiner Schwester', 'trap'],
              ['um 14:30 Uhr bin ich frei!', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja, 14:30 Uhr passt super! Das Reparatur-Café hat bis 17 Uhr offen, und ab halb sechs muss ich wieder in meiner WG zum Abendessen sein – zwei Stunden reichen perfekt für deinen Fahrrad-Check und meinen Laptop. Sollen wir uns direkt vor dem Eingang am Marktplatz treffen?',
            marks: [
              ['14:30 Uhr passt super!', 'answer'],
              ['ab halb sechs muss ich wieder in meiner WG zum Abendessen sein', 'clue'],
              ['direkt vor dem Eingang am Marktplatz treffen?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Fabian)',
            gender: 'male',
            de: 'Klasse Idee, da können wir deinen Laptop und mein Fahrrad gleich reinbringen! Also am Samstag um 14:30 Uhr vor dem Eingang am Marktplatz.',
            marks: [
              ['Samstag um 14:30 Uhr vor dem Eingang am Marktplatz.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Genau, abgemacht! Danach trinken wir noch schnell einen Tee zusammen – bis Samstag um halb drei!',
            marks: [
              ['Genau, abgemacht!', 'clue'],
              ['bis Samstag um halb drei!', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Never say yes to a busy slot just to finish fast! Decline busy hours politely with your calendar reason ("weil ..."), suggest your open afternoon slot (13:30–16:45), mention your 17:30 boundary, and confirm BOTH the agreed time and meeting place.',
          ne: 'छिटो सिध्याउन व्यस्त समयमा कहिल्यै "हुन्छ" नभन्नुहोस्! क्यालेन्डरको कारण दिएर ("weil ...") विनम्र अस्वीकार गर्नुहोस्, आफ्नो खाली समय (१३:३०–१६:४५) प्रस्ताव गर्नुहोस्, १७:३० को सीमा बताउनुहोस्, अनि अन्त्यमा समय र भेट्ने ठाउँ दुवै पक्का गर्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_A2_12
