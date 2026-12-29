// Goethe-Zertifikat B1 — Vollständiger Übungssatz 03: Medien & Konsum
// Offizielle Prüfungsstruktur: 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen

export const MOCK_B1_03 = {
  id: 'b1-03',
  level: 'b1',
  title: 'Übungssatz 03 · Medien & Konsum',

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
          'Zu fünf kurzen Alltagstexten lösen Sie jeweils zwei Aufgaben. Jeder Text wird zweimal abgespielt. Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie danach bei der zweiten Aufgabe a, b oder c.',
        beispiel: [
          {
            num: '0',
            format: 'rf',
            prompt: 'Das reparierte Tablet kostet mehr als ursprünglich vereinbart.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wann schließt die Werkstatt am Freitag?',
            options: [
              { key: 'a', label: 'a', text: 'Um 16:00 Uhr.' },
              { key: 'b', label: 'b', text: 'Um 17:30 Uhr.' },
              { key: 'c', label: 'c', text: 'Um 18:30 Uhr.' },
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
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Guten Tag, Frau Berger, hier spricht Sandra Blum vom Online-Shop Klangwelt. Ihre bestellten Kopfhörer und das Podcast-Mikrofon sollten ja eigentlich heute Vormittag direkt an Ihre Wohnungstür geliefert werden.',
                marks: [
                  ['sollten ja eigentlich', 'clue'],
                  ['direkt an Ihre Wohnungstür geliefert', 'trap'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Leider konnte der Fahrer bei Ihnen nicht klingeln, weil die Sprechanlage wohl defekt war. Deshalb liegt Ihr Paket jetzt im Paketshop am Marktplatz, nur zwei Minuten von Ihrer Straße entfernt.',
                marks: [
                  ['Leider konnte der Fahrer', 'clue'],
                  ['liegt Ihr Paket jetzt im Paketshop am Marktplatz', 'answer'],
                ],
              },
              {
                speaker: 'Mitarbeiterin',
                gender: 'female',
                de: 'Sie können die Sendung dort bis Samstag um achtzehn Uhr abholen. Bezahlen müssen Sie nichts mehr, denn der Betrag wurde schon abgebucht. Bringen Sie bitte nur Ihren Personalausweis und den sechsstelligen Abholcode aus unserer E-Mail mit.',
                marks: [
                  ['Bezahlen müssen Sie nichts mehr', 'trap'],
                  ['Personalausweis und den sechsstelligen Abholcode', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Frau Berger erhält ihr Paket heute noch direkt an der Wohnungstür.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Plan-vs.-Realität-Falle',
                  en: 'Original Plan vs. Actual Outcome',
                  ne: 'पहिलेको योजना र वास्तविक अवस्थाको जाल',
                },
                evidence: 'Deshalb liegt Ihr Paket jetzt im Paketshop am Marktplatz',
                explain: {
                  en: 'Door delivery was only the original plan ("sollten ja eigentlich"). Because the intercom did not work, the parcel is now waiting at the parcel shop.',
                  ne: 'घरको ढोकामै पुर्‍याउने त पहिलेको योजना मात्र थियो ("sollten ja eigentlich")। घण्टी नचलेकाले प्याकेट अहिले मार्केटप्लात्सको पार्सल पसलमा राखिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was muss Frau Berger bei der Abholung vorzeigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die ausgedruckte Rechnung und Bargeld.' },
                  { key: 'b', label: 'b', text: 'Ihren Ausweis zusammen mit einem Code.' },
                  { key: 'c', label: 'c', text: 'Die Bestellnummer und ihre Bankkarte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinungs-Falle',
                  en: 'Negation & Detail Trap',
                  ne: 'नकारात्मक वाक्यको जाल',
                },
                evidence: 'Bringen Sie bitte nur Ihren Personalausweis und den sechsstelligen Abholcode aus unserer E-Mail mit',
                explain: {
                  en: 'She explicitly says there is nothing left to pay ("Bezahlen müssen Sie nichts mehr"), ruling out (a) and (c). Only ID plus the 6-digit pickup code from the email are needed.',
                  ne: 'तिर्न केही बाँकी छैन ("Bezahlen müssen Sie nichts mehr") भनिएकोले a र c गलत हुन्छन्। इमेलमा आएको कोड र परिचयपत्र मात्र देखाउनुपर्छ।',
                },
              },
            ],
          },

          // Text 2 (Aufgaben 3–4)
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Und jetzt unser Verbrauchertipp am Dienstag: Viele Hörerinnen und Hörer haben noch alte Streaming-Abos, die sie kaum noch nutzen. Früher musste man oft einen unterschriebenen Brief per Post schicken, um so einen Vertrag zu beenden.',
                marks: [
                  ['Früher musste man', 'trap'],
                  ['unterschriebenen Brief per Post', 'trap'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Das ist zum Glück vorbei! Heute muss jeder Anbieter auf seiner Webseite eine deutlich sichtbare Schaltfläche haben, über die man das Abo mit wenigen Klicks direkt online kündigen kann.',
                marks: [
                  ['Heute muss jeder Anbieter', 'clue'],
                  ['direkt online kündigen kann', 'answer'],
                ],
              },
              {
                speaker: 'Radiomoderatorin',
                gender: 'female',
                de: 'Einen kleinen Haken gibt es allerdings bei günstigen Jahresabos: Wer vorzeitig in einen kleineren Tarif wechselt oder pausiert, verliert meistens den versprochenen Preisnachlass und zahlt rückwirkend den normalen Monatspreis.',
                marks: [
                  ['kleinen Haken', 'clue'],
                  ['verliert meistens den versprochenen Preisnachlass', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Ein Streaming-Abo lässt sich heute direkt über die Internetseite beenden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Past vs. Present Trap',
                  ne: 'पहिले र अहिलेको फरक चिन्ने जाल',
                },
                evidence: 'über die man das Abo mit wenigen Klicks direkt online kündigen kann',
                explain: {
                  en: 'Sending a paper letter was only required in the past ("Früher"). Now every provider must let users cancel directly on their website.',
                  ne: 'हुलाकबाट चिठी पठाउने नियम पहिले ("Früher") मात्र थियो। अहिले वेबसाइटबाटै केही क्लिकमा सदस्यता रद्द गर्न मिल्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Worauf sollte man bei preiswerten Jahresabos achten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie lassen sich nur schriftlich per Post kündigen.' },
                  { key: 'b', label: 'b', text: 'Bei einem frühen Tarifwechsel fällt oft der Rabatt weg.' },
                  { key: 'c', label: 'c', text: 'Sie verlängern sich automatisch um zwei weitere Jahre.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Synonym-Falle',
                  en: 'Synonym Match (Preisnachlass = Rabatt)',
                  ne: 'उस्तै अर्थको शब्द (Preisnachlass = Rabatt)',
                },
                evidence: 'verliert meistens den versprochenen Preisnachlass und zahlt rückwirkend den normalen Monatspreis',
                explain: {
                  en: '"Preisnachlass" in the audio means the exact same thing as "Rabatt" in option (b). Paper letters (a) are outdated, and two-year renewals (c) are never mentioned.',
                  ne: 'अडियोको "Preisnachlass" र विकल्प b को "Rabatt" को अर्थ एउटै हो — समयअगावै प्लान फेरे छुट हराउँछ।',
                },
              },
            ],
          },

          // Text 3 (Aufgaben 5–6)
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Sag mal, Jan, gehst du am Samstag auch wieder zum Secondhand-Markt in der alten Markthalle? Ich habe meinen Kleiderschrank aussortiert und wollte dort endlich meine Winterjacke und alte Schallplatten verkaufen.',
                marks: [
                  ['wollte dort endlich', 'clue'],
                  ['Winterjacke und alte Schallplatten verkaufen', 'clue'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Klar gehe ich hin! Aber hast du dich überhaupt schon angemeldet? Ich habe gestern auf der Webseite gesehen, dass alle Verkaufstische seit letzter Woche komplett ausgebucht sind.',
                marks: [
                  ['alle Verkaufstische seit letzter Woche komplett ausgebucht', 'answer'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Oh nein, im Ernst? Ich dachte, man kommt einfach gegen fünfzehn Uhr vorbei und mietet spontan einen Platz. Mist, dann muss ich wohl alles auf einer Kleinanzeigen-App hochladen.',
                marks: [
                  ['Ich dachte, man kommt einfach', 'trap'],
                  ['auf einer Kleinanzeigen-App hochladen', 'trap'],
                ],
              },
              {
                speaker: 'Jan',
                gender: 'male',
                de: 'Warte mal, kein Stress! Mein Tisch ist drei Meter breit und ich verkaufe diesmal bloß ein paar Bücher und eine Lampe. Gib mir einfach zehn Euro dazu, dann stellen wir deine Sachen mit auf meinen Stand.',
                marks: [
                  ['Gib mir einfach zehn Euro dazu', 'clue'],
                  ['stellen wir deine Sachen mit auf meinen Stand', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Nora hat für Samstag bereits einen eigenen Verkaufstisch gebucht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Annahme-Falle',
                  en: 'Wrong Assumption Trap',
                  ne: 'गलत अनुमानको जाल',
                },
                evidence: 'Ich dachte, man kommt einfach gegen fünfzehn Uhr vorbei und mietet spontan einen Platz',
                explain: {
                  en: 'Nora never registered in advance because she assumed she could rent a spot on the day, and all tables are already sold out.',
                  ne: 'नोराले पहिल्यै टेबुल बुक गरेकी थिइनन् — त्यही दिन गएर भाडामा पाइन्छ भन्ने सोचेकी थिइन्, तर सबै टेबुल भरिसकेका छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wie löst Jan Noras Problem?',
                options: [
                  { key: 'a', label: 'a', text: 'Er teilt seinen reservierten Stand mit ihr.' },
                  { key: 'b', label: 'b', text: 'Er fotografiert ihre Jacke für eine App.' },
                  { key: 'c', label: 'c', text: 'Er reserviert ihr einen Tisch für nächste Woche.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ablenkungs-Idee',
                  en: 'Rejected Idea Distractor',
                  ne: 'छोडेको विकल्पको जाल',
                },
                evidence: 'Gib mir einfach zehn Euro dazu, dann stellen wir deine Sachen mit auf meinen Stand',
                explain: {
                  en: 'Nora briefly mentions a classifieds app (b), but Jan immediately stops her and offers to share his 3-meter table for 10 euros.',
                  ne: 'नोराले एपमा राख्ने कुरा गरे पनि यानले रोकेर आफ्नै ३ मिटरको टेबुल सँगै बाँड्न प्रस्ताव गर्छन्।',
                },
              },
            ],
          },

          // Text 4 (Aufgaben 7–8)
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Liebe Kundinnen und Kunden, herzlich willkommen im Technikmarkt Zentrum! Noch bis zum Ende dieser Woche läuft unsere Eintausch-Aktion für gebrauchte Smartphones.',
                marks: [
                  ['Eintausch-Aktion für gebrauchte Smartphones', 'clue'],
                ],
              },
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Wenn Sie ein funktionierendes Altgerät mitbringen, prüft unser Team den Zustand direkt am Serviceschalter im zweiten Obergeschoss – bitte geben Sie die Geräte nicht an den Kassen im Erdgeschoss ab.',
                marks: [
                  ['am Serviceschalter im zweiten Obergeschoss', 'clue'],
                  ['nicht an den Kassen im Erdgeschoss', 'trap'],
                ],
              },
              {
                speaker: 'Durchsage',
                gender: 'male',
                de: 'Bargeld zahlen wir zwar nicht aus, aber Sie erhalten sofort einen Einkaufsgutschein im Wert von bis zu zweihundert Euro. Falls wir Ihre Kontakte kostenlos auf ein neues Handy übertragen sollen, denken Sie bitte daran, Ihre Fotos bereits zu Hause zu sichern.',
                marks: [
                  ['Bargeld zahlen wir zwar nicht aus', 'trap'],
                  ['erhalten sofort einen Einkaufsgutschein', 'answer'],
                  ['Ihre Fotos bereits zu Hause zu sichern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Für ein funktionierendes altes Smartphone bekommt man einen Gutschein.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwar-aber-Falle',
                  en: 'Contrast Pivot (zwar … aber)',
                  ne: '"zwar … aber" को मोड',
                },
                evidence: 'Bargeld zahlen wir zwar nicht aus, aber Sie erhalten sofort einen Einkaufsgutschein',
                explain: {
                  en: 'They do not pay cash ("Bargeld zwar nicht"), which might sound negative at first, but right after "aber" they confirm you immediately get a shopping voucher.',
                  ne: 'नगद दिइँदैन ("Bargeld zwar nicht") सुनेर झट्ट गलत लाग्न सक्छ, तर लगत्तै "aber" पछि तुरुन्तै किनमेल भौचर पाइन्छ भनिएको छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was sollen Kundinnen und Kunden vor der Datenübertragung selbst tun?',
                options: [
                  { key: 'a', label: 'a', text: 'Das alte Gerät im Erdgeschoss abgeben.' },
                  { key: 'b', label: 'b', text: 'Eine Sicherheitskopie ihrer Fotos erstellen.' },
                  { key: 'c', label: 'c', text: 'Alle gespeicherten Kontakte vorher löschen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Verwechslung',
                  en: 'Mixed-Detail Trap',
                  ne: 'विवरण मिसमास पार्ने जाल',
                },
                evidence: 'denken Sie bitte daran, Ihre Fotos bereits zu Hause zu sichern',
                explain: {
                  en: 'Staff transfer contacts for free, but customers must back up their photos at home beforehand ("Fotos bereits zu Hause zu sichern"). Option (a) is explicitly forbidden.',
                  ne: 'कन्ट्याक्ट नम्बर पसलले नै सित्तैमा सारिदिन्छ, तर फोटोचाहिँ ग्राहकले आफैँ घरमै सुरक्षित (ब्याकअप) गरेर ल्याउनुपर्छ।',
                },
              },
            ],
          },

          // Text 5 (Aufgaben 9–10)
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Podcast-Host Jonas',
                gender: 'male',
                de: 'Hallo und willkommen zu einer neuen Folge von „Digitaler Alltag“! Schön, dass ihr wieder zuhört. Eigentlich wollten wir heute mit dem App-Entwickler Marco Klein über moderne Lernspiele sprechen.',
                marks: [
                  ['Eigentlich wollten wir heute', 'clue'],
                  ['App-Entwickler Marco Klein', 'trap'],
                ],
              },
              {
                speaker: 'Podcast-Host Jonas',
                gender: 'male',
                de: 'Marco liegt allerdings seit gestern mit einer starken Erkältung im Bett – gute Besserung an dieser Stelle! Zum Glück ist die Schlafforscherin Dr. Lena Vogt ganz kurzfristig eingesprungen.',
                marks: [
                  ['allerdings seit gestern mit einer starken Erkältung', 'clue'],
                  ['Schlafforscherin Dr. Lena Vogt ganz kurzfristig eingesprungen', 'answer'],
                ],
              },
              {
                speaker: 'Podcast-Host Jonas',
                gender: 'male',
                de: 'Mit ihr rede ich gleich darüber, warum wir abends so schwer das Smartphone weglegen können. Und am Ende der Sendung verlose ich unter allen Kommentaren drei Bücher zum Thema Medienfasten – den Link findet ihr in der Folgenbeschreibung.',
                marks: [
                  ['warum wir abends so schwer das Smartphone weglegen', 'clue'],
                  ['verlose ich unter allen Kommentaren drei Bücher', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'In dieser Podcast-Folge ist der App-Entwickler Marco Klein zu Gast.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kurzfristige-Änderung-Falle',
                  en: 'Last-Minute Cancellation Trap',
                  ne: 'अन्तिम समयको परिवर्तनको जाल',
                },
                evidence: 'Marco liegt allerdings seit gestern mit einer starken Erkältung im Bett … Zum Glück ist die Schlafforscherin Dr. Lena Vogt ganz kurzfristig eingesprungen',
                explain: {
                  en: 'Marco was originally planned ("Eigentlich wollten wir"), but he caught a bad cold. Sleep researcher Dr. Lena Vogt stepped in at short notice.',
                  ne: 'मार्कोलाई बोलाउने पहिलेको योजना थियो, तर उनी रुघाखोकीले बिरामी परेपछि निद्रासम्बन्धी अनुसन्धानकर्ता डा. लेना भोग्ट आएकी छिन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was können die Hörerinnen und Hörer am Schluss gewinnen?',
                options: [
                  { key: 'a', label: 'a', text: 'Kostenlose Lernspiele fürs Handy.' },
                  { key: 'b', label: 'b', text: 'Einen Besuch im Podcast-Studio.' },
                  { key: 'c', label: 'c', text: 'Bücher über bewusste Medienpausen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Synonym-Falle',
                  en: 'Paraphrase Match (Medienfasten = Medienpausen)',
                  ne: 'समानार्थी शब्द मिलान',
                },
                evidence: 'verlose ich unter allen Kommentaren drei Bücher zum Thema Medienfasten',
                explain: {
                  en: '"verlose ich … drei Bücher zum Thema Medienfasten" matches option (c): winning books about taking intentional media breaks.',
                  ne: '"Medienfasten" भनेको मोबाइल र मिडियाबाट सचेत रूपमा विश्राम लिनु हो — त्यही विषयका तीनवटा किताब लक्की ड्रबाट जित्न सकिन्छ।',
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
          'Sie nehmen an einem Tag der offenen Tür in einem Radio- und Podcast-Studio teil und hören eine Begrüßung mit wichtigen Hinweisen. Dieser Text wird nur EINMAL abgespielt. Wählen Sie bei den Aufgaben 11 bis 15 jeweils a, b oder c.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange dauert die Führung durch das Funkhaus insgesamt?',
          options: [
            { key: 'a', label: 'a', text: 'Etwa 45 Minuten.' },
            { key: 'b', label: 'b', text: 'Etwa 75 Minuten.' },
            { key: 'c', label: 'c', text: 'Etwa zwei Stunden.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Hallo und herzlich willkommen beim Stadtradio Nord! Ich bin Stefan Kramer und begleite Sie heute bei unserem Rundgang durch das Funkhaus. Die Führung dauert ungefähr fünfundsiebzig Minuten. Ihre dicken Jacken und offenen Kaffeebecher geben Sie bitte kurz hier an der Garderobe ab – verschließbare Wasserflaschen dürfen Sie aber gern mitnehmen.',
                marks: [
                  ['ungefähr fünfundsiebzig Minuten', 'clue'],
                  ['verschließbare Wasserflaschen dürfen Sie aber gern mitnehmen', 'clue'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Normalerweise starten wir im großen Live-Sendestudio und schauen der Nachrichtenredaktion bei der Mittagsausgabe zu. Da dort diese Woche neue Mischpulte eingebaut werden, besuchen wir heute stattdessen gleich das Podcast-Studio zwei und erleben live, wie eine neue Folge aufgenommen wird.',
                marks: [
                  ['Normalerweise starten wir im großen Live-Sendestudio', 'trap'],
                  ['neue Mischpulte eingebaut werden', 'clue'],
                  ['besuchen wir heute stattdessen gleich das Podcast-Studio zwei', 'answer'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Bevor wir die Aufnahmeräume betreten, habe ich eine ganz wichtige Bitte zu Ihren Smartphones. Sie müssen die Handys nicht am Empfang einschließen, aber schalten Sie den Ton bitte komplett aus – auch den Vibrationsalarm! Selbst ein leises Brummen auf dem Tisch stört unsere empfindlichen Studiomikrofone enorm.',
                marks: [
                  ['nicht am Empfang einschließen', 'trap'],
                  ['auch den Vibrationsalarm', 'answer'],
                  ['stört unsere empfindlichen Studiomikrofone', 'answer'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Nach dem Rundgang können alle, die Lust haben, im dritten Stock selbst ans Mikrofon. Dort findet jede halbe Stunde ein kostenloser zwanzigminütiger Mini-Workshop statt, bei dem Sie eine eigene kurze Anmoderation aufnehmen. Weil pro Runde nur zwölf Plätze frei sind, holen Sie sich am besten direkt im Anschluss an unsere Tour eine farbige Platzkarte am Infostand.',
                marks: [
                  ['kostenloser zwanzigminütiger Mini-Workshop', 'clue'],
                  ['nur zwölf Plätze frei', 'clue'],
                  ['eine farbige Platzkarte am Infostand', 'answer'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Und schauen Sie unbedingt auch draußen im Innenhof vorbei! Dort hat heute die Verbraucherzentrale einen Beratungsstand aufgebaut. Verkauft wird dort nichts, aber zwei Fachleute erklären Ihnen kostenlos, wie man unseriöse Online-Shops erkennt und welche Rechte man bei defekten Lieferungen hat.',
                marks: [
                  ['Verkauft wird dort nichts', 'trap'],
                  ['erklären Ihnen kostenlos, wie man unseriöse Online-Shops erkennt', 'answer'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Noch ein Hinweis für den kleinen Hunger: In unserer Kantine im Erdgeschoss galt das kostenlose Frühstücksangebot ja eigentlich nur für Fördermitglieder. Heute bekommt aber jeder Gast unserer Führung eine frische Brezel gratis dazu – lediglich Kaffee und Säfte müssen normal bezahlt werden.',
                marks: [
                  ['eigentlich nur für Fördermitglieder', 'trap'],
                  ['jeder Gast unserer Führung eine frische Brezel gratis', 'answer'],
                  ['Kaffee und Säfte müssen normal bezahlt werden', 'trap'],
                ],
              },
              {
                speaker: 'Studioleiter Stefan Kramer',
                gender: 'male',
                de: 'Unser kleiner Radioladen mit Tassen und Stofftaschen schließt übrigens schon um halb sechs, also planen Sie das gern ein. Wenn jetzt alle bereit sind, folgen Sie mir bitte die Treppe hinauf in den ersten Stock!',
                marks: [
                  ['schließt übrigens schon um halb sechs', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was ist bei dem Rundgang heute anders als sonst?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Gruppe schaut den Nachrichten im Live-Studio zu.' },
                  { key: 'b', label: 'b', text: 'Die Besucher erleben stattdessen eine Podcast-Aufnahme.' },
                  { key: 'c', label: 'c', text: 'Die Führung fällt wegen neuer Technik kürzer aus.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stattdessen-Falle',
                  en: 'Normal Routine vs. Today’s Change',
                  ne: 'सधैँको नियम र आजको बदलावको जाल',
                },
                evidence: 'besuchen wir heute stattdessen gleich das Podcast-Studio zwei und erleben live, wie eine neue Folge aufgenommen wird',
                explain: {
                  en: 'The live news studio (a) is where tours normally start, but today new mixing desks are being installed there, so they visit Podcast Studio 2 instead.',
                  ne: 'लाइभ स्टुडियोमा सधैँ सुरु हुन्थ्यो, तर आज नयाँ उपकरण जडान भइरहेकाले त्यसको सट्टा पोडकास्ट स्टुडियो २ मा रेकर्डिङ हेरिन्छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Warum sollen die Besucher auch die Vibration am Handy ausschalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil selbst leise Geräusche die Mikrofone stören.' },
                  { key: 'b', label: 'b', text: 'Weil Handys im Gebäude generell verboten sind.' },
                  { key: 'c', label: 'c', text: 'Weil es sonst keinen Empfang im Studio gibt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Begründungs-Detail',
                  en: 'Exact Reason Check',
                  ne: 'ठ्याक्कै कारण चिन्ने प्रश्न',
                },
                evidence: 'Selbst ein leises Brummen auf dem Tisch stört unsere empfindlichen Studiomikrofone enorm',
                explain: {
                  en: 'Phones are allowed inside (no need to lock them at reception), so (b) is wrong. Even quiet buzzing interferes with the sensitive studio microphones.',
                  ne: 'मोबाइल भित्र लैजान मनाही छैन, तर हल्का भाइब्रेसनको आवाजले पनि संवेदनशील स्टुडियो माइकमा बाधा पुर्‍याउँछ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie kann man am Mikrofon-Workshop im dritten Stock teilnehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Man zahlt eine kleine Gebühr im Radioladen.' },
                  { key: 'b', label: 'b', text: 'Man meldet sich bereits eine Woche vorher online an.' },
                  { key: 'c', label: 'c', text: 'Man holt sich nach der Führung eine Platzkarte am Infostand.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ablauf-Detail',
                  en: 'Procedure & Free-Entry Check',
                  ne: 'प्रक्रिया र निःशुल्क प्रवेश जाँच',
                },
                evidence: 'holen Sie sich am besten direkt im Anschluss an unsere Tour eine farbige Platzkarte am Infostand',
                explain: {
                  en: 'The mini-workshop is free (ruling out a) and has 12 seats per round; guests simply grab a colored seat ticket at the info desk right after the tour.',
                  ne: 'यो मिनी-वर्कसप सित्तैमा हो र टुर सकिनेबित्तिकै इन्फो स्ट्यान्डबाट रङ्गीन सिट कार्ड लिनुपर्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was wird heute im Innenhof angeboten?',
                options: [
                  { key: 'a', label: 'a', text: 'Günstige Secondhand-Geräte zum Ausprobieren.' },
                  { key: 'b', label: 'b', text: 'Kostenlose Tipps zu sicheren Online-Einkäufen.' },
                  { key: 'c', label: 'c', text: 'Tassen und Stofftaschen mit dem Radiologo.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Orts-Verwechslung',
                  en: 'Location-Swap Trap',
                  ne: 'ठाउँ साटेर झुक्याउने जाल',
                },
                evidence: 'erklären Ihnen kostenlos, wie man unseriöse Online-Shops erkennt und welche Rechte man bei defekten Lieferungen hat',
                explain: {
                  en: 'He clearly states nothing is sold in the courtyard (ruling out a). Mugs and tote bags (c) are in the radio shop, while the courtyard hosts free consumer-rights advice.',
                  ne: 'आँगनमा केही बिक्री हुँदैन; कप र झोला रेडियो पसलमा छन्। आँगनमा उपभोक्ता संस्थाका विज्ञहरूले सुरक्षित अनलाइन किनमेलबारे निःशुल्क सल्लाह दिन्छन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was bekommen die Teilnehmenden der Führung heute in der Kantine umsonst?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine Brezel.' },
                  { key: 'b', label: 'b', text: 'Einen Kaffee oder Saft.' },
                  { key: 'c', label: 'c', text: 'Ein komplettes Frühstück.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einschränkungs-Falle',
                  en: 'Scope-Limit Trap',
                  ne: 'सीमित सुविधाको जाल',
                },
                evidence: 'Heute bekommt aber jeder Gast unserer Führung eine frische Brezel gratis dazu – lediglich Kaffee und Säfte müssen normal bezahlt werden',
                explain: {
                  en: 'Full free breakfast was only for supporting members, and coffee/juice cost extra. Every tour visitor gets one fresh pretzel free.',
                  ne: 'पूरै निःशुल्क खाजा सदस्यहरूका लागि मात्र थियो र कफी-जुसको पैसा लाग्छ। आज भ्रमणमा आउने सबैले एउटा ताजा ब्रेट्जेल सित्तैमा पाउँछन्।',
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
          'Sie sitzen im Café und hören zufällig ein Gespräch zwischen zwei Bekannten über Online-Einkäufe, Streaming und Smartphone-Gewohnheiten. Sie hören das Gespräch nur EINMAL. Entscheiden Sie bei den Aufgaben 16 bis 22, ob die Aussagen richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Miriam und Tobias treffen sich nach der Arbeit in einem Café.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Schön, dass es nach Feierabend noch mit unserem Kaffee geklappt hat, Tobias! Sag mal, du siehst heute irgendwie erleichtert aus. Hat sich die Geschichte mit deinem Tablet endlich geklärt?',
                marks: [
                  ['nach Feierabend noch mit unserem Kaffee', 'clue'],
                  ['Geschichte mit deinem Tablet', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Ja, zum Glück! Ein fabrikneues Gerät war mir ja viel zu teuer, deshalb hatte ich letzten Monat bei einem Online-Händler ein generalüberholtes Tablet aus zweiter Hand bestellt. Optisch sah es super aus, aber der Akku war nach einer halben Stunde komplett leer.',
                marks: [
                  ['fabrikneues Gerät war mir ja viel zu teuer', 'trap'],
                  ['generalüberholtes Tablet aus zweiter Hand bestellt', 'answer'],
                  ['Akku war nach einer halben Stunde komplett leer', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Oh je, wie ärgerlich! Und haben die das sofort umgetauscht?',
                marks: [
                  ['sofort umgetauscht', 'trap'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Von wegen! Erst hat mir deren Kundenservice eine Standard-Mail geschickt und behauptet, bei gebrauchten Geräten gäbe es auf den Akku überhaupt keine Garantie. Ich war kurz davor aufzugeben.',
                marks: [
                  ['Von wegen!', 'clue'],
                  ['behauptet, bei gebrauchten Geräten gäbe es auf den Akku überhaupt keine Garantie', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Und was hast du dann gemacht?',
                marks: [
                  ['was hast du dann gemacht', 'clue'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Ich habe kurz auf der Seite vom Verbraucherschutz nachgeschaut. Auch bei gewerblichen Secondhand-Händlern hat man mindestens ein Jahr gesetzliche Gewährleistung! Nachdem ich das freundlich geschrieben habe, kam gestern direkt das kostenlose Rücksendeetikett.',
                marks: [
                  ['mindestens ein Jahr gesetzliche Gewährleistung', 'clue'],
                  ['gestern direkt das kostenlose Rücksendeetikett', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Gut, dass du drangeblieben bist! Ich kaufe online inzwischen viel seltener ein als früher. Vor zwei Jahren habe ich fast jede Woche Kleidung über große Mode-Apps bestellt und dann die Hälfte wieder zurückgeschickt. Heute gehe ich lieber in den kleinen Secondhand-Laden bei mir um die Ecke – da kann ich alles anprobieren.',
                marks: [
                  ['Vor zwei Jahren habe ich fast jede Woche Kleidung über große Mode-Apps bestellt', 'trap'],
                  ['Heute gehe ich lieber in den kleinen Secondhand-Laden', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Das spart echt Nerven und Verpackungsmüll. Bei mir war es ähnlich mit den Streamingdiensten. Ich hatte monatelang drei Abos gleichzeitig laufen und habe am Ende doch kaum Filme geguckt. Wie machst du das?',
                marks: [
                  ['Ich hatte monatelang drei Abos gleichzeitig', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Genau dasselbe Problem hatte ich auch! Letzten Winter habe ich zwei davon gekündigt. Jetzt zahle ich nur noch für einen einzigen Anbieter und schaue sonst kostenlos Dokus in den Mediatheken vom Fernsehen.',
                marks: [
                  ['Letzten Winter habe ich zwei davon gekündigt', 'clue'],
                  ['zahle ich nur noch für einen einzigen Anbieter', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Kluge Entscheidung. Ich schaue unter der Woche sowieso kaum noch Serien. Dafür höre ich jeden Morgen und Abend in der S-Bahn auf dem Weg zur Arbeit Podcasts – meistens über Wissenschaft oder Alltagsthemen. Das entspannt mich viel mehr, als ständig Nachrichten am Handy zu lesen.',
                marks: [
                  ['jeden Morgen und Abend in der S-Bahn auf dem Weg zur Arbeit Podcasts', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Stimmt, dieses endlose Scrollen am Smartphone macht mich abends auch richtig unruhig. Deshalb habe ich mir vor einem Monat einen ganz einfachen Wecker gekauft. Seitdem bleibt mein Handy über Nacht zum Laden im Wohnzimmer liegen, und ich schlafe deutlich besser.',
                marks: [
                  ['einen ganz einfachen Wecker gekauft', 'clue'],
                  ['bleibt mein Handy über Nacht zum Laden im Wohnzimmer liegen', 'answer'],
                ],
              },
              {
                speaker: 'Tobias',
                gender: 'male',
                de: 'Das sollte ich auch mal probieren! Ach übrigens, am Samstagvormittag ist in der alten Güterhalle wieder ein großer Markt für gebrauchte Technik und Vinylplatten. Hast du Lust mitzukommen?',
                marks: [
                  ['am Samstagvormittag', 'clue'],
                  ['Markt für gebrauchte Technik und Vinylplatten', 'answer'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Total gern! Ich habe zwar bis zehn Uhr noch meinen Yogakurs, aber gegen elf kann ich direkt an der Halle sein. Vielleicht finde ich dort ja endlich einen kleinen CD-Spieler für die Küche.',
                marks: [
                  ['Total gern!', 'answer'],
                  ['gegen elf kann ich direkt an der Halle sein', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Tobias hat sich letzten Monat ein brandneues Tablet im Internet gekauft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Kontrast-Wort-Falle',
                  en: 'Rejected Option Word-Echo',
                  ne: 'अस्वीकार गरेको शब्दको जाल',
                },
                evidence: 'Ein fabrikneues Gerät war mir ja viel zu teuer, deshalb hatte ich … ein generalüberholtes Tablet aus zweiter Hand bestellt',
                explain: {
                  en: 'A brand-new device ("fabrikneues Gerät") was too expensive for him, so he ordered a refurbished second-hand tablet instead.',
                  ne: 'नयाँ ट्याब्लेट धेरै महँगो भएकाले तोबियासले सेकेन्डह्यान्ड (मर्मत गरिएको) ट्याब्लेट अर्डर गरेका थिए।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Der Händler wollte die Reklamation am Anfang nicht akzeptieren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitverlauf-Falle',
                  en: 'First vs. Final Outcome',
                  ne: 'सुरुको र अन्तिम नतिजाको फरक',
                },
                evidence: 'Erst hat mir deren Kundenservice eine Standard-Mail geschickt und behauptet, bei gebrauchten Geräten gäbe es auf den Akku überhaupt keine Garantie',
                explain: {
                  en: 'Although he eventually got a free return label, the shop initially rejected his claim ("Erst … überhaupt keine Garantie"). Note "am Anfang" in the prompt.',
                  ne: 'पछि निःशुल्क फिर्ता पठाउने टिकट आए पनि सुरुमा ("Erst") पसलले ब्याट्रीमा ग्यारेन्टी नहुने भन्दै अस्वीकार गरेको थियो।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Miriam bestellt ihre Kleidung heute meistens über große Mode-Apps.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Past Habit vs. Current Habit',
                  ne: 'पुरानो र अहिलेको बानीको जाल',
                },
                evidence: 'Vor zwei Jahren habe ich fast jede Woche Kleidung über große Mode-Apps bestellt … Heute gehe ich lieber in den kleinen Secondhand-Laden',
                explain: {
                  en: 'She used fashion apps two years ago ("Vor zwei Jahren"), not today. Now she prefers the small second-hand shop around her corner.',
                  ne: 'ठूला फेसन एपबाट लुगा मगाउने बानी दुई वर्षअघि थियो; अहिले उनी टोलकै सानो सेकेन्डह्यान्ड पसल जान्छिन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Miriam bezahlt zurzeit für drei verschiedene Streamingdienste.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Personen- & Zeit-Falle',
                  en: 'Speaker-Swap & Past-Tense Trap',
                  ne: 'व्यक्ति र समय मिसाउने जाल',
                },
                evidence: 'Letzten Winter habe ich zwei davon gekündigt. Jetzt zahle ich nur noch für einen einzigen Anbieter',
                explain: {
                  en: 'She canceled two subscriptions last winter and currently pays for only ONE streaming provider (plus free public TV libraries).',
                  ne: 'उनले गत हिउँदमा दुइटा सदस्यता बन्द गरिन् — अहिले एउटालाई मात्र पैसा तिर्छिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Tobias hört auf dem Weg zur Arbeit regelmäßig Podcasts.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Paraphrase-Erkennung',
                  en: 'Exact Meaning Paraphrase',
                  ne: 'उस्तै अर्थ पहिचान',
                },
                evidence: 'Dafür höre ich jeden Morgen und Abend in der S-Bahn auf dem Weg zur Arbeit Podcasts',
                explain: {
                  en: '"jeden Morgen und Abend in der S-Bahn auf dem Weg zur Arbeit" directly matches "auf dem Weg zur Arbeit regelmäßig".',
                  ne: 'हरेक बिहान-बेलुका काममा जाँदा-आउँदा एस-बानमा पोडकास्ट सुन्छु भन्नु नै नियमित ("regelmäßig") सुन्ने कुराको प्रमाण हो।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Miriam legt ihr Smartphone nachts nicht neben ihr Bett.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Indirekte-Aussage-Falle',
                  en: 'Indirect Location Match',
                  ne: 'अप्रत्यक्ष ठाउँको जानकारी',
                },
                evidence: 'Seitdem bleibt mein Handy über Nacht zum Laden im Wohnzimmer liegen',
                explain: {
                  en: 'She bought a simple alarm clock so her phone stays in the living room ("im Wohnzimmer") overnight — meaning it is NOT next to her bed.',
                  ne: 'साधारण घडी किनेर उनले रातभरि मोबाइल बैठक कोठा (Wohnzimmer) मै चार्जमा छोड्छिन्, ओछ्यानछेउ राख्दिनन्।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Miriam möchte Tobias am Samstag auf den Technik-Markt begleiten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwar-aber-Zusage',
                  en: 'Conditional Yes (zwar … aber)',
                  ne: 'शर्तसहितको सहमति',
                },
                evidence: 'Total gern! Ich habe zwar bis zehn Uhr noch meinen Yogakurs, aber gegen elf kann ich direkt an der Halle sein',
                explain: {
                  en: 'Mentioning her yoga class until 10:00 might sound like an excuse, but she says "Total gern!" and confirms she will join him around 11:00.',
                  ne: '१० बजेसम्म योगा कक्षा भए पनि उनले "Total gern!" भन्दै ११ बजेतिर बजारमै भेट्ने पक्का गर्छिन्।',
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
          'Sie hören im Radio eine Diskussionssendung zum Thema „Immer online – brauchen wir digitale Pausen?“. Die Sendung wird zweimal abgespielt. Ordnen Sie bei den Aufgaben 23 bis 30 jede Aussage der richtigen Person zu: a (Moderatorin Katja Weber), b (Dr. Martin Hoffmann) oder c (Svenja Richter).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt das Thema der heutigen Sendung vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
            { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann (Medienpädagoge)' },
            { key: 'c', label: 'c', text: 'Svenja Richter (App-Gründerin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderatorin Katja Weber',
                gender: 'female',
                de: 'Herzlich willkommen bei „Klartext am Nachmittag“! Mein Name ist Katja Weber, und heute fragen wir uns: Immer erreichbar, immer online – brauchen wir feste digitale Pausen im Alltag? Im Studio begrüße ich den Medienpädagogen Dr. Martin Hoffmann und Svenja Richter, die eine beliebte Secondhand-App aufgebaut hat.',
                marks: [
                  ['heute fragen wir uns: Immer erreichbar, immer online', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Martin Hoffmann',
                gender: 'male',
                de: 'Hallo Frau Weber, danke für die Einladung! Wenn man in der Bahn sitzt, starren fast alle auf kleine Bildschirme. Viele Leute schimpfen dabei reflexartig über Jugendliche, aber unsere Studien zeigen klar: Ältere Erwachsene über fünfzig schauen heute oft genauso häufig aufs Smartphone wie junge Menschen.',
                marks: [
                  ['schimpfen dabei reflexartig über Jugendliche', 'trap'],
                  ['Ältere Erwachsene über fünfzig schauen heute oft genauso häufig aufs Smartphone', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Richter',
                gender: 'female',
                de: 'Da muss ich Ihnen recht geben, Herr Hoffmann. Trotzdem warne ich davor, digitale Geräte pauschal schlechtzureden. Durch gute Apps sparen wir enorm viel Zeit, kaufen nachhaltiger aus zweiter Hand und organisieren unseren Alltag viel entspannter als vor zwanzig Jahren.',
                marks: [
                  ['warne ich davor, digitale Geräte pauschal schlechtzureden', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Katja Weber',
                gender: 'female',
                de: 'Das stimmt natürlich, Frau Richter. Ich merke aber an mir selbst, wie schwer das Abschalten fällt: Letzten Sommer im Urlaub an der Ostsee wollte ich das Handy eigentlich im Koffer lassen, und trotzdem habe ich jeden Morgen vor dem Frühstück meine beruflichen Nachrichten geprüft.',
                marks: [
                  ['im Urlaub an der Ostsee', 'clue'],
                  ['trotzdem habe ich jeden Morgen vor dem Frühstück meine beruflichen Nachrichten geprüft', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Hoffmann',
                gender: 'male',
                de: 'Genau das ist kein Zufall, Frau Weber. Gerade kostenlose Video- und Streaming-Plattformen sind ganz bewusst so gestaltet, dass man kaum aufhören kann. Automatisch startende Clips und endlose Neuigkeiten halten unsere Aufmerksamkeit künstlich fest.',
                marks: [
                  ['kostenlose Video- und Streaming-Plattformen sind ganz bewusst so gestaltet, dass man kaum aufhören kann', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Richter',
                gender: 'female',
                de: 'Als Entwicklerin kenne ich diese Tricks natürlich auch. Ich schalte mein Telefon zwar nicht das ganze Wochenende aus, weil ich für meine Eltern erreichbar sein will, aber ab zwanzig Uhr sind bei mir alle Benachrichtigungen konsequent stummgeschaltet. So kann ich abends wirklich abschalten.',
                marks: [
                  ['nicht das ganze Wochenende aus', 'trap'],
                  ['ab zwanzig Uhr sind bei mir alle Benachrichtigungen konsequent stummgeschaltet', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin Katja Weber',
                gender: 'female',
                de: 'Und was machen Sie tagsüber, wenn Sie merken, dass Sie zu lange in sozialen Netzwerken hängen bleiben, Frau Richter?',
                marks: [
                  ['was machen Sie tagsüber', 'clue'],
                ],
              },
              {
                speaker: 'Svenja Richter',
                gender: 'female',
                de: 'Da hilft mir Technik gegen Technik! Ich benutze seit einem halben Jahr eine kleine Zeit-App, die meine tägliche Nutzung für soziale Medien nach dreißig Minuten automatisch sperrt. Seitdem lese ich abends wieder echte Bücher.',
                marks: [
                  ['eine kleine Zeit-App, die meine tägliche Nutzung für soziale Medien nach dreißig Minuten automatisch sperrt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Hoffmann',
                gender: 'male',
                de: 'Das finde ich einen prima Weg für Erwachsene. In Familien empfehle ich außerdem ganz einfache gemeinsame Abmachungen: Zum Beispiel feste handyfreie Zeiten beim Abendessen, bei denen alle Geräte – auch die der Eltern – in einem kleinen Korb im Flur liegen bleiben.',
                marks: [
                  ['In Familien empfehle ich', 'clue'],
                  ['feste handyfreie Zeiten beim Abendessen', 'answer'],
                ],
              },
              {
                speaker: 'Svenja Richter',
                gender: 'female',
                de: 'Ja, das Vorbild der Eltern ist entscheidend! Wenn Kinder sehen, dass Mama und Papa beim Essen ständig tippen, wirken Verbote völlig unglaubwürdig.',
                marks: [
                  ['Vorbild der Eltern', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin Katja Weber',
                gender: 'female',
                de: 'Wir haben noch zwei Minuten bis zu den Nachrichten. Bevor wir schließen, möchte ich von Ihnen beiden noch einen ganz konkreten Tipp wissen: Welche kleine Regel können unsere Hörerinnen und Hörer schon ab morgen ohne großen Aufwand ausprobieren?',
                marks: [
                  ['Welche kleine Regel können unsere Hörerinnen und Hörer schon ab morgen ohne großen Aufwand ausprobieren?', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Martin Hoffmann',
                gender: 'male',
                de: 'Ganz simpel: Die erste halbe Stunde nach dem Aufwachen gehört dem Frühstück und nicht dem Bildschirm. Wer morgens erst nach dem Kaffee aufs Handy schaut, startet spürbar ruhiger in den Tag.',
                marks: [
                  ['Die erste halbe Stunde nach dem Aufwachen', 'clue'],
                ],
              },
              {
                speaker: 'Svenja Richter',
                gender: 'female',
                de: 'Und mein Tipp: Räumen Sie heute Abend den Startbildschirm auf! Alle Apps, die nur Zeit fressen, schiebt man einfach in einen Ordner ganz hinten – dann öffnet man sie viel seltener aus Gewohnheit.',
                marks: [
                  ['Räumen Sie heute Abend den Startbildschirm auf', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin Katja Weber',
                gender: 'female',
                de: 'Zwei wunderbare Ideen, die ich sofort selbst testen werde! Vielen Dank an Dr. Martin Hoffmann und Svenja Richter für das offene Gespräch.',
                marks: [
                  ['Vielen Dank an Dr. Martin Hoffmann und Svenja Richter', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wer stellt abends alle Handy-Meldungen auf lautlos, um zur Ruhe zu kommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Sprecher-Zuordnung',
                  en: 'Exact Speaker Attribution',
                  ne: 'सही बोल्ने व्यक्ति पहिचान',
                },
                evidence: 'ab zwanzig Uhr sind bei mir alle Benachrichtigungen konsequent stummgeschaltet. So kann ich abends wirklich abschalten',
                explain: {
                  en: 'Svenja Richter (c) keeps her phone on for her parents, but mutes all push notifications every evening from 20:00 onwards.',
                  ne: 'स्वेन्या रिख्टर (c) आमाबुवाको फोन आउन सक्छ भनेर मोबाइल पूरै बन्द गर्दिनन्, तर बेलुका ८ बजेपछि सबै नोटिफिकेसन साइलेन्ट राख्छिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wer betont, dass ältere Menschen ähnlich oft am Smartphone sind wie Jugendliche?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmungs-Falle',
                  en: 'Original Speaker vs. Agreer',
                  ne: 'सुरुमा बोल्ने र सहमति जनाउनेबीचको फरक',
                },
                evidence: 'Ältere Erwachsene über fünfzig schauen heute oft genauso häufig aufs Smartphone wie junge Menschen',
                explain: {
                  en: 'Dr. Martin Hoffmann (b) makes this point based on his studies. Svenja only agrees briefly afterward ("Da muss ich Ihnen recht geben").',
                  ne: 'यो तथ्य डा. मार्टिन होफमान (b) ले अध्ययनको आधारमा भन्छन्; स्वेन्याले पछि सहमति मात्र जनाउँछिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Wer erzählt, selbst im Urlaub nicht auf Arbeitsnachrichten verzichtet zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Beitrag',
                  en: 'Host Personal-Story Check',
                  ne: 'सञ्चालिकाको आफ्नै अनुभव',
                },
                evidence: 'Letzten Sommer im Urlaub an der Ostsee … trotzdem habe ich jeden Morgen vor dem Frühstück meine beruflichen Nachrichten geprüft',
                explain: {
                  en: 'Many test-takers forget the host can be the answer! Here Katja Weber (a) openly shares her own Baltic Sea holiday story.',
                  ne: 'परीक्षार्थीहरू प्रायः सञ्चालिका पनि उत्तर हुन सक्छिन् भनेर बिर्सन्छन् — यहाँ कात्या वेबर (a) ले आफ्नै छुट्टीको अनुभव सुनाएकी छिन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Wer findet, man sollte digitale Technik nicht grundsätzlich verurteilen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Synonym-Falle',
                  en: 'Paraphrase (schlechtreden = verurteilen)',
                  ne: 'समानार्थी शब्द (schlechtreden = verurteilen)',
                },
                evidence: 'Trotzdem warne ich davor, digitale Geräte pauschal schlechtzureden',
                explain: {
                  en: 'Svenja Richter (c) warns against painting all digital devices as bad ("pauschal schlechtzureden"), praising useful second-hand and everyday apps.',
                  ne: 'स्वेन्या रिख्टर (c) डिजिटल उपकरणलाई एकमुस्ट नराम्रो नभन्न ("pauschal schlechtzureden") सचेत गराउँछिन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wer rät Familien dazu, beim Essen ganz ohne Smartphones auszukommen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kommentar-Falle',
                  en: 'Who Proposed vs. Who Commented',
                  ne: 'सुझाव दिने र टिप्पणी गर्नेबीचको फरक',
                },
                evidence: 'In Familien empfehle ich … feste handyfreie Zeiten beim Abendessen, bei denen alle Geräte … in einem kleinen Korb im Flur liegen bleiben',
                explain: {
                  en: 'Dr. Martin Hoffmann (b) proposes the phone-free dinner basket rule. Svenja merely adds a follow-up comment about parents setting an example.',
                  ne: 'खाना खाँदा मोबाइल टोकरीमा राख्ने नियमको सुझाव डा. मार्टिन होफमान (b) ले दिन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wer erklärt, dass kostenlose Plattformen absichtlich zum Weiterschauen verleiten?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Rollen-Klischee-Falle',
                  en: 'Role-Stereotype Trap',
                  ne: 'पेशा हेरेर गलत अनुमान गर्ने जाल',
                },
                evidence: 'Gerade kostenlose Video- und Streaming-Plattformen sind ganz bewusst so gestaltet, dass man kaum aufhören kann',
                explain: {
                  en: 'Even though Svenja is an app founder, it is media educator Dr. Martin Hoffmann (b) who explains autoplay and endless feeds.',
                  ne: 'स्वेन्या एप निर्माता भए पनि अटोप्ले र कहिल्यै नसकिने फिडको डिजाइनबारे डा. मार्टिन होफमान (b) ले व्याख्या गर्छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Wer begrenzt die eigene Zeit in sozialen Netzwerken mithilfe einer App?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Detail-Zuordnung',
                  en: 'Direct Personal Habit Match',
                  ne: 'व्यक्तिगत उपाय पहिचान',
                },
                evidence: 'Ich benutze seit einem halben Jahr eine kleine Zeit-App, die meine tägliche Nutzung für soziale Medien nach dreißig Minuten automatisch sperrt',
                explain: {
                  en: 'Svenja Richter (c) uses a timer app that automatically locks her social media apps after 30 minutes each day.',
                  ne: 'स्वेन्या रिख्टर (c) दैनिक ३० मिनेटपछि सामाजिक सञ्जाल आफैँ लक हुने समय-एप चलाउँछिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Wer fragt gegen Ende nach einem einfachen Alltagstipp für die Zuhörenden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin Katja Weber' },
                  { key: 'b', label: 'b', text: 'Dr. Martin Hoffmann' },
                  { key: 'c', label: 'c', text: 'Svenja Richter' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Who Asked vs. Who Answered',
                  ne: 'प्रश्न सोध्ने र उत्तर दिनेबीचको फरक',
                },
                evidence: 'Welche kleine Regel können unsere Hörerinnen und Hörer schon ab morgen ohne großen Aufwand ausprobieren?',
                explain: {
                  en: 'The prompt asks who ASKS for a tip ("fragt … nach einem einfachen Alltagstipp") — that is Moderatorin Katja Weber (a), while both guests answer her.',
                  ne: 'प्रश्नमा कसले सुझाव "सोध्छ" ("fragt") भनिएको छ — सञ्चालिका कात्या वेबर (a) ले सोध्छिन् र दुवै पाहुनाले जवाफ दिन्छन्।',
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
          'Lesen Sie den folgenden Blogbeitrag. Entscheiden Sie danach bei den Aufgaben 1 bis 6, ob die Aussagen laut Text richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Clara hat dreißig Tage lang auf Online-Bestellungen und kostenpflichtiges Streaming verzichtet.',
          options: [
            { key: 'Richtig', label: 'Richtig', text: '' },
            { key: 'Falsch', label: 'Falsch', text: '' },
          ],
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'www.claras-alltagsnotizen.de/konsumpause',
            subhead: 'Veröffentlicht am 14. November · von Clara Weber',
            paragraphs: [
              {
                de: 'Hallo ihr Lieben! Letzten Monat habe ich ein kleines Experiment gewagt: dreißig Tage lang kein einziges Paket online bestellen und alle bezahlten Streamingdienste pausieren. Auslöser war übrigens kein kaputtes WLAN und auch kein leerer Geldbeutel, sondern ein ganz normaler Freitagabend. Als ich im Flur vierzehn leere Kartons zusammenfaltete, wurde mir klar, dass ich abends beim Serienschauen oft aus reiner Langeweile auf „Jetzt kaufen“ geklickt hatte.',
                marks: [
                  ['kein kaputtes WLAN', 'trap'],
                  ['vierzehn leere Kartons', 'clue'],
                  ['aus reiner Langeweile auf „Jetzt kaufen“ geklickt', 'answer'],
                ],
              },
              {
                de: 'Natürlich habe ich mir realistische Regeln überlegt. Mein Smartphone komplett abzuschalten, wäre im Alltag gar nicht gegangen, weil ich unterwegs Karten, Online-Banking und die Kurznachrichten für meine Arbeit brauche. Stattdessen habe ich am ersten Tag alle Shopping- und Video-Apps vom Startbildschirm verbannt und mir vorgenommen, abends wieder offline zu bleiben.',
                marks: [
                  ['Smartphone komplett abzuschalten, wäre im Alltag gar nicht gegangen', 'clue'],
                  ['die Kurznachrichten für meine Arbeit brauche', 'answer'],
                ],
              },
              {
                de: 'Ganz ehrlich: Die erste Woche war härter als gedacht! Meine Wohnung kam mir abends plötzlich unheimlich still vor, und ich vermisste meine Lieblings-Krimiserie sehr. An einem verregneten Dienstagabend saß ich sogar schon mit einem warmen Wollpullover im digitalen Warenkorb vor dem Laptop. Zum Glück fiel mir mein Versprechen noch rechtzeitig ein, und ich klappte den Rechner einfach zu, ohne auf Bestellen zu drücken.',
                marks: [
                  ['mit einem warmen Wollpullover im digitalen Warenkorb', 'trap'],
                  ['klappte den Rechner einfach zu, ohne auf Bestellen zu drücken', 'answer'],
                ],
              },
              {
                de: 'Ab der zweiten Woche änderte sich meine Stimmung spürbar. Weil mir abends langweilig war, kramte ich meinen alten Ausweis der Stadtbibliothek hervor. Dort konnte ich völlig kostenlos spannende Hörbücher, Zeitschriften und sogar Spielfilme auf DVD ausleihen. Am Wochenende bummelte ich außerdem durch zwei kleine Secondhand-Läden in meinem Viertel und traf auf einem Flohmarkt zufällig eine alte Schulfreundin wieder.',
                marks: [
                  ['Ab der zweiten Woche', 'clue'],
                  ['meinen alten Ausweis der Stadtbibliothek hervor', 'answer'],
                  ['völlig kostenlos spannende Hörbücher, Zeitschriften und sogar Spielfilme auf DVD ausleihen', 'answer'],
                ],
              },
              {
                de: 'Viele Freunde fragten mich am Ende, ob ich durch die Pause ein kleines Vermögen gespart hätte. Tja, über fünfhundert Euro waren es bei Weitem nicht – am Monatsende lagen rund hundertsechzig Euro mehr auf meinem Konto. Das lag auch daran, dass ich das Geld lieber für gutes Essen vom Wochenmarkt und ein gemeinsames Konzertticket ausgegeben habe. Trotzdem sah meine Wohnung noch nie so ordentlich aus, weil sich nirgendwo mehr Verpackungsmüll stapelte.',
                marks: [
                  ['über fünfhundert Euro waren es bei Weitem nicht', 'trap'],
                  ['rund hundertsechzig Euro mehr auf meinem Konto', 'answer'],
                ],
              },
              {
                de: 'Mein Fazit nach dreißig Tagen? Komplett ohne Internet möchte ich natürlich nicht leben. Einen einzigen Streaming-Anbieter habe ich für gemütliche Dokumentationen am Sonntag wieder aktiviert. Alle Einkaufs-Apps bleiben allerdings dauerhaft von meinem Handy gelöscht – wenn ich künftig wirklich etwas online bestellen will, setze ich mich erst nach zwei Tagen Bedenkzeit an den Computer.',
                marks: [
                  ['Einen einzigen Streaming-Anbieter habe ich für gemütliche Dokumentationen am Sonntag wieder aktiviert', 'clue'],
                  ['Alle Einkaufs-Apps bleiben allerdings dauerhaft von meinem Handy gelöscht', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Clara begann das Experiment, weil ihr Internet zu Hause nicht funktionierte.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Verneinungs-Falle',
              en: 'Explicit Negation Trap',
              ne: 'नकारात्मक शब्दको जाल',
            },
            evidence: 'Auslöser war übrigens kein kaputtes WLAN … sondern … dass ich abends beim Serienschauen oft aus reiner Langeweile auf „Jetzt kaufen“ geklickt hatte',
            explain: {
              en: 'She explicitly rules out broken Wi-Fi ("kein kaputtes WLAN"). Counting 14 empty parcel boxes made her realize she was shopping out of boredom.',
              ne: 'वाइफाइ बिग्रिएर होइन ("kein kaputtes WLAN") भनिएको छ — १४ वटा खाली कार्टुन देखेर बोर हुँदा अनलाइन किनमेल गर्ने बानी थाहा पाएकी थिइन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Während des Monats nutzte Clara ihr Handy weiterhin für die Arbeit.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ausnahme-Detail',
              en: 'Allowed-Exception Check',
              ne: 'छुट दिइएको नियम जाँच',
            },
            evidence: 'weil ich unterwegs Karten, Online-Banking und die Kurznachrichten für meine Arbeit brauche',
            explain: {
              en: 'She did not switch off her phone completely because she still needed maps, banking, and work messages ("Kurznachrichten für meine Arbeit").',
              ne: 'उनले मोबाइल पूरै बन्द गरिनन्; नक्सा, बैंकिङ र कामका म्यासेजका लागि फोन चलाइ नै राखिन्।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'In der ersten Woche brach Clara ihre Regel und bestellte einen Pullover.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Beinahe-Falle',
              en: 'Almost-Did-It Trap',
              ne: '"झन्डै गरेको" जाल',
            },
            evidence: 'ich klappte den Rechner einfach zu, ohne auf Bestellen zu drücken',
            explain: {
              en: 'The sweater was already in her digital cart, which acts as bait — but she closed her laptop without pressing Order ("ohne auf Bestellen zu drücken").',
              ne: 'स्विटर कार्टमा त राखेकी थिइन्, तर अर्डर नगरी ("ohne auf Bestellen zu drücken") ल्यापटप बन्द गरिन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Ab der zweiten Woche lieh sich Clara kostenlos Medien in der Bibliothek aus.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Oberbegriff-Paraphrase',
              en: 'Category Summary (Medien = Hörbücher, Zeitschriften, Filme)',
              ne: 'समूहवाचक शब्द (Medien)',
            },
            evidence: 'Ab der zweiten Woche … konnte ich völlig kostenlos spannende Hörbücher, Zeitschriften und sogar Spielfilme auf DVD ausleihen',
            explain: {
              en: 'Audiobooks, magazines, and DVDs are summarized as "Medien", and she borrowed them completely free with her old library card starting in week 2.',
              ne: 'अडियोबुक, पत्रिका र डीभीडीलाई "Medien" भनिएको हो — दोस्रो हप्तादेखि पुस्तकालयबाट सित्तैमा ल्याइन्।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Durch die Konsumpause blieben ihr am Monatsende mehr als 500 Euro übrig.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Zahlen-Falle',
              en: 'Number-Negation Trap',
              ne: 'संख्या उल्ट्याउने जाल',
            },
            evidence: 'über fünfhundert Euro waren es bei Weitem nicht – am Monatsende lagen rund hundertsechzig Euro mehr auf meinem Konto',
            explain: {
              en: 'The text mentions "fünfhundert Euro" only to deny it ("bei Weitem nicht"). She actually saved around 160 euros.',
              ne: 'पाँच सय युरो त हुँदै होइन ("bei Weitem nicht") भनिएको छ — वास्तविक बचत करिब १६० युरो मात्र थियो।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Clara möchte künftig ohne Shopping-Apps auf ihrem Smartphone auskommen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Teil-Rückkehr-Falle',
              en: 'Partial-Return Distinction',
              ne: 'आंशिक फिर्ती छुट्याउने प्रश्न',
            },
            evidence: 'Alle Einkaufs-Apps bleiben allerdings dauerhaft von meinem Handy gelöscht',
            explain: {
              en: 'She turned one streaming service back on, yet keeps ALL shopping apps ("Einkaufs-Apps") permanently deleted from her phone.',
              ne: 'एउटा स्ट्रिमिङ एप फेरि चलाए पनि सबै किनमेल एप ("Einkaufs-Apps") मोबाइलबाट सधैँका लागि हटाइरहेकी छिन्।',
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
          'Lesen Sie die beiden kurzen Zeitungsartikel. Wählen Sie zu jedem Text die passende Antwort (a, b oder c) für die Aufgaben 7 bis 12.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Was war beim Online-Einkauf jahrelang fast überall üblich?',
          options: [
            { key: 'a', label: 'a', text: 'Kostenlose Rücksendungen von bestellter Ware.' },
            { key: 'b', label: 'b', text: 'Dass man Kleidung nur in einer einzigen Größe bestellen durfte.' },
            { key: 'c', label: 'c', text: 'Dass Pakete innerhalb von zwei Stunden ankamen.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Retouren im Onlinehandel – warum Rücksendungen seltener gratis sind',
            subhead: 'Wirtschaft & Verbraucher · Tagesblatt Regional',
            paragraphs: [
              {
                de: 'Jahrelang gehörte die kostenlose Rücksendung beim Online-Einkauf fast schon zum Standard. Viele Kundinnen und Kunden bestellten ein Paar Schuhe oder eine Jacke gleich in drei Größen und schickten zwei Pakete am nächsten Tag zurück. Für Versandhändler wird dieser Service jedoch immer teurer, denn jedes zurückgesendete Stück muss geprüft, neu verpackt und teilweise gereinigt werden.',
                marks: [
                  ['Für Versandhändler wird dieser Service jedoch immer teurer', 'answer'],
                  ['geprüft, neu verpackt und teilweise gereinigt', 'clue'],
                ],
              },
              {
                de: 'Immer mehr Mode- und Technikshops verlangen daher inzwischen zwei bis fünf Euro für den Rückversand. Wichtig für Verbraucher zu wissen: Das gesetzliche Widerrufsrecht bleibt davon unberührt. Wer im Internet bestellt, darf die Ware in Deutschland weiterhin innerhalb von vierzehn Tagen nach der Lieferung ohne Begründung zurückgeben – der Händler darf lediglich die reinen Rücksendekosten auf die Käufer umlegen, wenn er vor dem Kauf klar darauf hinweist.',
                marks: [
                  ['Das gesetzliche Widerrufsrecht bleibt davon unberührt', 'clue'],
                  ['innerhalb von vierzehn Tagen nach der Lieferung ohne Begründung zurückgeben', 'answer'],
                  ['reinen Rücksendekosten auf die Käufer umlegen', 'trap'],
                ],
              },
              {
                de: 'Gleichzeitig versuchen viele Unternehmen, die Zahl der Retouren ganz ohne zusätzliche Gebühren zu senken. Sie bieten genauere Maßtabellen, kurze Videos der Kleidungsstücke in Bewegung und digitale Größenberater an, die frühere Bestellungen berücksichtigen. Erste Auswertungen zeigen, dass Kundinnen und Kunden dadurch deutlich seltener falsch bestellen.',
                marks: [
                  ['ganz ohne zusätzliche Gebühren zu senken', 'clue'],
                  ['genauere Maßtabellen, kurze Videos der Kleidungsstücke in Bewegung und digitale Größenberater', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Einfach auf die Ohren – warum Podcasts weiter wachsen',
            subhead: 'Medien & Kultur · Wochenspiegel',
            paragraphs: [
              {
                de: 'Ob beim Kochen, beim Joggen oder in der vollen Straßenbahn: Immer mehr Menschen in Deutschland hören regelmäßig Podcasts. Anders als bei Videos oder Streaming-Serien müssen die Augen dabei nicht auf einen Bildschirm gerichtet sein. Genau diese Freiheit im Alltag gilt unter Medienforschern als Hauptgrund dafür, dass Audio-Formate seit Jahren stabil wachsen.',
                marks: [
                  ['Ob beim Kochen, beim Joggen oder in der vollen Straßenbahn', 'answer'],
                  ['müssen die Augen dabei nicht auf einen Bildschirm gerichtet sein', 'answer'],
                ],
              },
              {
                de: 'Auffällig ist dabei nicht nur der Erfolg bekannter Nachrichtensendungen, sondern vor allem die Vielfalt kleiner, lokaler Projekte. In vielen Städten gründen engagierte Bürgerinnen und Bürger in ihrer Freizeit eigene Stadtteil-Podcasts über Nachbarschaftsgeschichte, lokale Musik oder Wochenmärkte. Mit einem guten Mikrofon und einfacher Schnittsoftware lässt sich heute schon vom eigenen Schreibtisch aus senden.',
                marks: [
                  ['bekannter Nachrichtensendungen', 'trap'],
                  ['gründen engagierte Bürgerinnen und Bürger in ihrer Freizeit eigene Stadtteil-Podcasts', 'answer'],
                ],
              },
              {
                de: 'Doch wie finanzieren unabhängige Macherinnen und Macher ihre Arbeit, wenn das Hören meistens gratis bleibt? Statt jede einzelne Folge hinter einer Bezahlschranke zu verstecken, setzen viele auf kurze, selbst eingesprochene Werbehinweise oder bieten freiwillige Mitgliedschaften an, bei denen treue Fans ein paar Euro pro Monat zahlen und dafür gelegentlich Bonusfolgen erhalten.',
                marks: [
                  ['Statt jede einzelne Folge hinter einer Bezahlschranke zu verstecken', 'trap'],
                  ['kurze, selbst eingesprochene Werbehinweise oder bieten freiwillige Mitgliedschaften an', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Worum geht es in Text 1 vor allem?',
            options: [
              { key: 'a', label: 'a', text: 'Um neue Regeln für Pakete aus dem Ausland.' },
              { key: 'b', label: 'b', text: 'Um den sinkenden Verkauf von Mode im Internet.' },
              { key: 'c', label: 'c', text: 'Um steigende Kosten und neue Wege bei Online-Rücksendungen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Globalverstehen',
              en: 'Main-Idea Synthesis',
              ne: 'मुख्य विषय पहिचान',
            },
            evidence: 'Für Versandhändler wird dieser Service jedoch immer teurer … versuchen viele Unternehmen, die Zahl der Retouren … zu senken',
            explain: {
              en: 'Text 1 covers why returns cost shops so much, why some now charge small fees, and how better size tools reduce returns. Foreign parcels (a) and falling sales (b) are never claimed.',
              ne: 'पहिलो लेख फिर्ता पठाउने खर्च बढेको र अनलाइन पसलहरूले यसलाई कम गर्न चालेका नयाँ उपायबारे केन्द्रित छ।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was steht in Text 1 über das gesetzliche Widerrufsrecht?',
            options: [
              { key: 'a', label: 'a', text: 'Käufer können Online-Ware zwei Wochen lang ohne Angabe von Gründen zurückschicken.' },
              { key: 'b', label: 'b', text: 'Händler sind gesetzlich verpflichtet, das Rückporto immer selbst zu tragen.' },
              { key: 'c', label: 'c', text: 'Bei Gebühren für den Rückversand verfällt das Rückgaberecht sofort.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Zeitangabe-Paraphrase',
              en: 'Time Synonym (vierzehn Tage = zwei Wochen)',
              ne: 'समयको समानार्थी (१४ दिन = २ हप्ता)',
            },
            evidence: 'darf die Ware in Deutschland weiterhin innerhalb von vierzehn Tagen nach der Lieferung ohne Begründung zurückgeben',
            explain: {
              en: '"innerhalb von vierzehn Tagen" equals "zwei Wochen lang". Shops ARE allowed to charge return postage if announced upfront, ruling out (b) and (c).',
              ne: '१४ दिन ("vierzehn Tagen") भन्नु नै दुई हप्ता हो; कारण नखुलाई सामान फिर्ता गर्न पाइने कानुनी अधिकार कायमै रहन्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Wie wollen manche Online-Händler Retouren vermeiden, ohne Gebühren zu verlangen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie schicken pro Bestellung höchstens noch zwei Artikel.' },
              { key: 'b', label: 'b', text: 'Sie verbessern ihre Größenberatung und Produktvideos.' },
              { key: 'c', label: 'c', text: 'Sie liefern Kleidung nur noch an Geschäfte vor Ort.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Detail-Zuordnung',
              en: 'Concrete Solution Match',
              ne: 'व्यावहारिक उपाय मिलान',
            },
            evidence: 'Sie bieten genauere Maßtabellen, kurze Videos der Kleidungsstücke in Bewegung und digitale Größenberater an',
            explain: {
              en: 'Paragraph 3 explains that better measurement charts, videos of clothing in motion, and digital size advisors cut down wrong-size orders without charging fees.',
              ne: 'तेस्रो अनुच्छेदअनुसार सही नाप तालिका, भिडियो र डिजिटल साइज सल्लाहकारले अतिरिक्त शुल्कबिनै फिर्ता हुने सामान घटाउँछन्।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Warum sind Podcasts laut Text 2 besonders beliebt?',
            options: [
              { key: 'a', label: 'a', text: 'Weil man sie problemlos neben anderen Alltagstätigkeiten hören kann.' },
              { key: 'b', label: 'b', text: 'Weil sie inzwischen beliebter sind als alle Musik-Apps.' },
              { key: 'c', label: 'c', text: 'Weil jede Folge nur wenige Minuten dauert.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Begründungs-Paraphrase',
              en: 'Main-Reason Paraphrase',
              ne: 'मुख्य कारणको समानार्थी',
            },
            evidence: 'Ob beim Kochen, beim Joggen oder in der vollen Straßenbahn … müssen die Augen dabei nicht auf einen Bildschirm gerichtet sein',
            explain: {
              en: 'Listening while cooking, jogging, or riding the tram without staring at a screen is called the main reason ("Hauptgrund") for podcast growth.',
              ne: 'खाना पकाउँदा, दौडिँदा वा रेलमा स्क्रिन नहेरी सुन्न मिल्ने भएकाले नै पोडकास्ट लोकप्रिय भएको मुख्य कारण बताइएको छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was erfährt man in Text 2 über kleine, lokale Podcasts?',
            options: [
              { key: 'a', label: 'a', text: 'Sie benötigen heute zwingend ein teures professionelles Tonstudio.' },
              { key: 'b', label: 'b', text: 'Sie werden fast ausschließlich von großen Radiosendern betrieben.' },
              { key: 'c', label: 'c', text: 'Sie entstehen häufig als Freizeitprojekt engagierter Bürgerinnen und Bürger.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gegensatz-Falle',
              en: 'Opposite-Detail Trap',
              ne: 'विपरीत अर्थको जाल',
            },
            evidence: 'In vielen Städten gründen engagierte Bürgerinnen und Bürger in ihrer Freizeit eigene Stadtteil-Podcasts',
            explain: {
              en: 'Paragraph 2 highlights amateur neighborhood podcasts made in people’s free time right from a home desk (directly contradicting a and b).',
              ne: 'साधारण स्थानीय बासिन्दाले फुर्सदको समयमा आफ्नै घरको डेस्कबाट टोलका पोडकास्ट चलाउने कुरा दोस्रो अनुच्छेदमा छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Wie finanzieren sich viele unabhängige Podcast-Produktionen?',
            options: [
              { key: 'a', label: 'a', text: 'Jede einzelne Folge muss vor dem Anhören bezahlt werden.' },
              { key: 'b', label: 'b', text: 'Durch kurze Werbespots oder freiwillige Beiträge von Fans.' },
              { key: 'c', label: 'c', text: 'Durch den Verkauf von Mikrofonen und Schnittprogrammen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Statt-Falle',
              en: 'Rejected-Method ("Statt …") Trap',
              ne: '"Statt" (सट्टा) बाट खारेज गरिएको जाल',
            },
            evidence: 'Statt jede einzelne Folge hinter einer Bezahlschranke zu verstecken, setzen viele auf kurze, selbst eingesprochene Werbehinweise oder bieten freiwillige Mitgliedschaften an',
            explain: {
              en: 'Paywalling every single episode (a) is explicitly rejected after "Statt". Instead, creators use short ad reads or voluntary fan memberships.',
              ne: 'हरेक भागमा पैसा असुल्ने (a) उपायको सट्टा ("Statt") छोटो विज्ञापन वा फ्यानहरूको स्वैच्छिक सदस्यताबाट खर्च उठाइन्छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Anzeigen zuordnen (Aufgaben 13–19 · exakt EINE Lösung '0')
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Anzeigen zuordnen',
        suggestedMin: 10,
        directionsDe:
          'Lesen Sie die Situationen 13 bis 19 und die zehn Anzeigen a bis j. Welche Anzeige passt zu welcher Situation? Achtung: Für genau eine Situation gibt es keine passende Anzeige – wählen Sie dann „0“.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Ihr 15-jähriger Neffe möchte in den Ferien lernen, wie man einen eigenen Podcast produziert.',
          answer: 'c',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Medien, Technik & Konsum in der Stadt',
            cards: [
              {
                key: 'a',
                title: 'Reparatur-Café „Lötkolben & Co.“',
                meta: '1. & 3. Samstag im Monat · 14–18 Uhr · Bürgerhaus West',
                de: 'Toaster kaputt oder Kopfhörerkabel locker? Unsere ehrenamtlichen Helfer reparieren gemeinsam mit Ihnen kleine Haushalts- und Audiogeräte gegen eine freiwillige Spende. Bitte beachten: Keine Reparatur von Smartphones oder Tablets!',
                marks: [
                  ['Keine Reparatur von Smartphones oder Tablets!', 'trap'],
                ],
              },
              {
                key: 'b',
                title: 'VHS-Kurs: Sicher einkaufen im Netz (60+)',
                meta: 'Dienstags, 10:00–12:00 Uhr · 4 Termine · 28 €',
                de: 'In einer kleinen, entspannten Lerngruppe üben ältere Einsteigerinnen und Einsteiger Schritt für Schritt, wie man seriöse Online-Shops von Betrugsseiten unterscheidet, sicher bezahlt und Pakete problemlos zurückschickt.',
                marks: [
                  ['kleinen, entspannten Lerngruppe', 'answer'],
                  ['seriöse Online-Shops von Betrugsseiten unterscheidet', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Ferien-Werkstatt: Dein eigener Podcast!',
                meta: 'Herbstferien · Mo–Mi · für Jugendliche von 13 bis 17 Jahren',
                de: 'Thema finden, Interviews führen, schneiden und veröffentlichen: In drei spannenden Tagen produzierst du mit anderen Jugendlichen deine erste Podcast-Folge. Alle Mikrofone und Laptops werden gestellt.',
                marks: [
                  ['mit anderen Jugendlichen', 'trap'],
                  ['erste Podcast-Folge', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'WiederNeu – Geprüfte Secondhand-Technik',
                meta: 'Altstadt-Passage 12 · Mo–Sa 10–19 Uhr',
                de: 'Gebrauchte Laptops, Tablets und Bluetooth-Lautsprecher vom Fachmann gereinigt und mit zwölf Monaten Garantie! Wir kaufen auch gut erhaltene Geräte an. Hinweis: Wir bieten keinen Reparaturservice für Fremdgeräte an.',
                marks: [
                  ['keinen Reparaturservice für Fremdgeräte', 'trap'],
                ],
              },
              {
                key: 'e',
                title: 'Unabhängige Verbraucherberatung vor Ort',
                meta: 'Mo–Do 9–17 Uhr · Kurzcheck 10 € · Termin per Telefon',
                de: 'Ärger mit versteckten Streaming-Abos, unverständlichen Handyverträgen oder abgelehnten Reklamationen im Onlinehandel? Unsere Rechtsexpertinnen prüfen Ihre Unterlagen und helfen beim rechtssicheren Widerspruch.',
                marks: [
                  ['versteckten Streaming-Abos', 'answer'],
                  ['helfen beim rechtssicheren Widerspruch', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Tauschrausch – Nachhaltiger Kleidermarkt',
                meta: 'Samstag, 18:00–22:00 Uhr · Kulturfabrik · Eintritt 4 €',
                de: 'Bring bis zu acht saubere, gut erhaltene Herbst- und Winterteile mit und tausche sie ohne Geld gegen neue Lieblingsstücke aus dem Kleiderschrank anderer Besucher! Bitte beachten: Reiner Tauschmarkt, kein Verkauf gegen Bargeld.',
                marks: [
                  ['tausche sie ohne Geld gegen neue Lieblingsstücke', 'answer'],
                  ['kein Verkauf gegen Bargeld', 'trap'],
                ],
              },
              {
                key: 'g',
                title: 'Mietstudio „Tonraum“ für Podcasts & Hörbücher',
                meta: 'Abends & am Wochenende buchbar · 25 € pro Stunde',
                de: 'Du willst endlich deine eigene Podcast-Folge in Top-Qualität aufnehmen? Unser schallisolierter Aufnahmeraum bietet vier Profi-Mikrofone und ein einfach bedienbares Mischpult – perfekt für Einsteiger und Zweierteams.',
                marks: [
                  ['schallisolierter Aufnahmeraum bietet vier Profi-Mikrofone', 'answer'],
                  ['perfekt für Einsteiger und Zweierteams', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Smartphone-Klinik Express',
                meta: 'Bahnhofstraße 4 · Mo–Sa 9–19 Uhr · ohne Termin',
                de: 'Handy-Display gesprungen oder Akku schwach? Wir tauschen zerbrochene Bildschirme und müde Akkus fast aller Marken innerhalb von neunzig Minuten direkt vor Ort aus – inklusive sechs Monaten Garantie auf Ersatzteile.',
                marks: [
                  ['tauschen zerbrochene Bildschirme', 'answer'],
                  ['innerhalb von neunzig Minuten direkt vor Ort aus', 'answer'],
                ],
              },
              {
                key: 'i',
                title: 'Sonntags-Flohmarkt „Kinderkram & Spielzeug“',
                meta: 'Sonntag, 9:00–14:00 Uhr · Stadtpark-Wiese · Stand 12 €',
                de: 'Alles rund ums Kind aus zweiter Hand: Kinderwagen, Babykleidung, Holzspielzeug und Bilderbücher günstig kaufen und verkaufen. Achtung: Erwachsenenkleidung, Technik und Schallplatten sind nicht zugelassen.',
                marks: [
                  ['Alles rund ums Kind aus zweiter Hand', 'trap'],
                  ['Erwachsenenkleidung, Technik und Schallplatten sind nicht zugelassen', 'trap'],
                ],
              },
              {
                key: 'j',
                title: 'Elternabend: Weniger Bildschirmstress zu Hause',
                meta: 'Donnerstag, 19:00 Uhr · Stadtbibliothek · Eintritt frei',
                de: 'Wie viel Smartphone und Gaming passen in den Familienalltag? Eine Medienpädagogin gibt praktische Tipps für klare Absprachen mit Kindern und Jugendlichen. Kostenloser Vortrag mit offener Fragerunde, keine Anmeldung nötig.',
                marks: [
                  ['praktische Tipps für klare Absprachen mit Kindern', 'answer'],
                  ['Kostenloser Vortrag mit offener Fragerunde', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Der Großvater Ihrer Freundin möchte in einer kleinen Gruppe lernen, wie er sicher im Internet bestellt und unseriöse Shops erkennt.',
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
              de: 'Kurs-vs.-Beratung-Falle',
              en: 'Group Course vs. Legal Consultation',
              ne: 'समूह कक्षा र व्यक्तिगत सल्लाहको फरक',
            },
            evidence: 'VHS-Kurs: Sicher einkaufen im Netz (60+) … kleinen, entspannten Lerngruppe … seriöse Online-Shops von Betrugsseiten unterscheidet',
            explain: {
              en: 'Ad (b) matches every point: older beginners (60+), small learning group, safe online ordering, and spotting scam sites. Ad (e) is only legal troubleshooting after a dispute.',
              ne: 'विज्ञापन b मा ६०+ उमेरका लागि सानो समूहमा सुरक्षित अनलाइन किनमेल र ठगी साइट चिन्ने तालिम मिल्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Das Display Ihres Smartphones ist gerade gesprungen und Sie möchten es möglichst schnell noch heute reparieren lassen.',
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
              de: 'Ausschluss-Klausel',
              en: 'Exclusion-Clause Trap',
              ne: 'निषेध शर्तको जाल',
            },
            evidence: 'Smartphone-Klinik Express … ohne Termin … tauschen zerbrochene Bildschirme … innerhalb von neunzig Minuten',
            explain: {
              en: 'Ad (h) fixes cracked screens in 90 minutes without an appointment. Ad (a) explicitly excludes smartphones, and Ad (d) does not repair customer-owned devices.',
              ne: 'विज्ञापन h मा अपोइन्टमेन्टबिनै ९० मिनेटमा फुटेको स्क्रिन फेरिन्छ; a ले स्मार्टफोन मर्मत गर्दैन र d ले बाहिरको सामान बनाउँदैन।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihre Nachbarin hat versehentlich ein teures Streaming-Abo abgeschlossen und braucht rechtliche Hilfe bei der Kündigung.',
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
              de: 'Direkt-Treffer',
              en: 'Exact Need Match',
              ne: 'ठ्याक्कै आवश्यकता मिलान',
            },
            evidence: 'Ärger mit versteckten Streaming-Abos … Rechtsexpertinnen prüfen Ihre Unterlagen und helfen beim rechtssicheren Widerspruch',
            explain: {
              en: 'Ad (e) specifically offers legal experts for hidden streaming subscriptions and formal contract cancellations.',
              ne: 'विज्ञापन e मा लुकेका स्ट्रिमिङ सदस्यता रद्द गर्न कानुनी विज्ञहरूको सहयोग उपलब्ध छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Sie und ein Freund möchten am Wochenende in einem ruhigen Raum mit guten Mikrofonen Ihre erste Podcast-Folge aufnehmen.',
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
            answer: 'g',
            trapTag: {
              de: 'Altersgruppen-Falle',
              en: 'Age-Group Filter Trap',
              ne: 'उमेर सीमाको जाल',
            },
            evidence: 'Mietstudio „Tonraum“ … am Wochenende buchbar … schallisolierter Aufnahmeraum bietet vier Profi-Mikrofone … perfekt für Einsteiger und Zweierteams',
            explain: {
              en: 'Ad (g) provides a soundproof room, 4 pro mics, weekend booking, and suits pairs. Ad (c) is only for teenagers aged 13–17 on weekdays during school holidays.',
              ne: 'विज्ञापन g मा शान्त रेकर्डिङ कोठा, ४ माइक र शनिबार-आइतबार बुकिङ मिल्छ; c चाहिँ १३–१७ वर्षका किशोरकिशोरीका लागि मात्र हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Sie möchten am Sonntag auf einem Flohmarkt Ihre alten Schallplatten und Wintermäntel für Erwachsene gegen Bargeld verkaufen.',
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
              de: 'Null-Lösung (Teiltreffer-Falle)',
              en: 'Zero-Match Trap',
              ne: 'कुनै पनि नमिल्ने ("0") जाल',
            },
            evidence: 'i: Erwachsenenkleidung, Technik und Schallplatten sind nicht zugelassen · f: Samstag … kein Verkauf gegen Bargeld',
            explain: {
              en: 'No ad satisfies all requirements! Ad (i) is a Sunday flea market but explicitly bans adult clothes and vinyl records; Ad (f) is Saturday evening and swap-only (no cash sales). Answer: 0.',
              ne: 'कुनै विज्ञापनले सबै शर्त पूरा गर्दैन! i आइतबारको बजार त हो तर ठूलाका लुगा र रेकर्ड राख्न मनाही छ; f शनिबार साँझको साटासाट मात्र हो, नगद बिक्री हुँदैन। त्यसैले उत्तर "0" हो।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihre Kollegin möchte gut erhaltene Herbstkleidung mitbringen und ohne Geld gegen andere gebrauchte Stücke tauschen.',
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
              de: 'Tausch-vs.-Kauf-Detail',
              en: 'Swap vs. Buy Match',
              ne: 'साटासाट र किनबेचको फरक',
            },
            evidence: 'Bring bis zu acht saubere, gut erhaltene Herbst- und Winterteile mit und tausche sie ohne Geld gegen neue Lieblingsstücke',
            explain: {
              en: 'Ad (f) "Tauschrausch" is literally a clothing swap market where visitors bring clean autumn/winter items and trade without money.',
              ne: 'विज्ञापन f "Tauschrausch" ठ्याक्कै पैसाबिनै राम्रा लुगा साटासाट गर्ने बजार हो।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ein Elternpaar sucht einen kostenlosen Abendvortrag mit praktischen Tipps für sinnvolle Handyregeln in der Familie.',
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
              de: 'Alle-Bedingungen-Treffer',
              en: 'All-Conditions Match',
              ne: 'सबै शर्त पूरा हुने मिलान',
            },
            evidence: 'Donnerstag, 19:00 Uhr … Eintritt frei … praktische Tipps für klare Absprachen mit Kindern … Kostenloser Vortrag',
            explain: {
              en: 'Ad (j) ticks every single box: evening (19:00), free admission ("Eintritt frei"), lecture format, and practical rules for family phone use.',
              ne: 'विज्ञापन j मा साँझ ७ बजे, निःशुल्क प्रवेश र परिवारमा मोबाइल नियमबारे व्यावहारिक सुझाव — सबै शर्त मिल्छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Leserbriefe (Aufgaben 20–26 · Ja / Nein)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Leserbriefe',
        suggestedMin: 15,
        directionsDe:
          'In einer Online-Zeitung wird folgende Frage diskutiert: „Sollten Online-Shops grundsätzlich eine Gebühr für Rücksendungen verlangen?“. Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist die Person FÜR eine solche Gebühr („Ja“) oder DAGEGEN („Nein“)?',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Lukas für eine Gebühr bei Online-Rücksendungen?',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Nein',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: „Sollten Online-Shops grundsätzlich eine Gebühr für Rücksendungen verlangen?“',
            cards: [
              {
                key: '20',
                title: 'Katrin, 29, Leipzig',
                de: 'Ich gebe zu, früher habe ich oft fünf Kleider auf einmal bestellt, weil das Zurückschicken ja nichts kostete. Natürlich tut es erst mal ein bisschen weh, plötzlich drei Euro zu zahlen. Wenn ich aber sehe, wie viele Lieferwagen täglich sinnlos durch unsere Straße fahren, finde ich eine kleine Rücksendegebühr längst überfällig – dann überlegen alle vor dem Klick zweimal.',
                marks: [
                  ['tut es erst mal ein bisschen weh', 'trap'],
                  ['finde ich eine kleine Rücksendegebühr längst überfällig', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Markus, 44, Stuttgart',
                de: 'Weniger Verpackungsmüll und weniger Verkehr klingen auf den ersten Blick natürlich super. Trotzdem halte ich eine generelle Gebühr für den falschen Weg. Auf Produktfotos im Netz sieht man oft gar nicht, wie dünn ein Stoff ist oder ob eine Hose wirklich passt. Warum sollten ehrliche Käufer bestraft werden, wenn die Shops einfach bessere Beschreibungen liefern könnten?',
                marks: [
                  ['klingen auf den ersten Blick natürlich super', 'trap'],
                  ['Trotzdem halte ich eine generelle Gebühr für den falschen Weg', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Hanna, 62, Lübeck',
                de: 'Persönlich kaufe ich fast alles in kleinen Läden in meiner Innenstadt und bestelle kaum im Internet. Viele Bekannte denken deshalb, mir wären hohe Versandkosten egal. Ich denke aber an Menschen auf dem Land, die weit fahren müssten, um ein einziges Schuhgeschäft zu erreichen. Für sie wäre eine Pflichtgebühr bei jeder Rücksendung richtig ungerecht.',
                marks: [
                  ['kaufe ich fast alles in kleinen Läden', 'trap'],
                  ['wäre eine Pflichtgebühr bei jeder Rücksendung richtig ungerecht', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Deniz, 24, Köln',
                de: 'Neben dem Studium jobbe ich zweimal pro Woche in einem großen Paketzentrum. Wenn man jeden Abend sieht, welche Berge an aufgerissenen Retouren dort ankommen, verändert sich der Blick sofort. Viele nutzen Online-Shops wie eine kostenlose Umkleidekabine. Ohne eine spürbare Gebühr wird sich dieses gedankenlose Bestellen nie ändern.',
                marks: [
                  ['wie eine kostenlose Umkleidekabine', 'clue'],
                  ['Ohne eine spürbare Gebühr wird sich dieses gedankenlose Bestellen nie ändern', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Sabine, 38, München',
                de: 'Als Mutter von zwei Kindern muss ich ehrlich gesagt öfter mal Kinderschuhe zurückschicken, wenn sie vorne drücken. Deswegen glauben meine Freundinnen immer, ich sei strikt gegen Rücksendekosten. Tatsächlich zahle ich aber gern zwei oder drei Euro dafür, wenn kleinere, faire Online-Händler dadurch überleben können und nicht von riesigen Konzernen verdrängt werden.',
                marks: [
                  ['glauben meine Freundinnen immer, ich sei strikt gegen Rücksendekosten', 'trap'],
                  ['zahle ich aber gern zwei oder drei Euro dafür', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Fabian, 31, Graz',
                de: 'Umweltschutz beim Einkaufen ist mir wirklich wichtig, da gibt es gar keine Diskussion. Eine feste Gebühr für alle trifft jedoch vor allem Menschen mit kleinem Einkommen, während wohlhabende Besteller über vier Euro nur müde lächeln. Sinnvoller fände ich es, erst dann Geld zu verlangen, wenn jemand extrem häufig fast alles zurückschickt.',
                marks: [
                  ['Umweltschutz beim Einkaufen ist mir wirklich wichtig', 'trap'],
                  ['Eine feste Gebühr für alle trifft jedoch vor allem Menschen mit kleinem Einkommen', 'answer'],
                  ['erst dann Geld zu verlangen, wenn jemand extrem häufig fast alles zurückschickt', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Petra, 51, Bremen',
                de: 'Ich führe seit acht Jahren einen kleinen Online-Laden für handgefertigte Keramik und Wohnaccessoires. Kostenlose Retouren fressen bei kleinen Betrieben schnell den gesamten Gewinn auf. Seit ich offen eine kleine Pauschale von drei Euro verlange, bestellen meine Kundinnen viel bewusster – und fast alle haben Verständnis dafür, dass Transport nun mal Geld kostet.',
                marks: [
                  ['fressen bei kleinen Betrieben schnell den gesamten Gewinn auf', 'clue'],
                  ['Seit ich offen eine kleine Pauschale von drei Euro verlange, bestellen meine Kundinnen viel bewusster', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Katrin für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Einstiegs-Falle',
              en: 'Concession-Before-Vote Trap',
              ne: 'सुरुको स्वीकारोक्तिले झुक्याउने जाल',
            },
            evidence: 'finde ich eine kleine Rücksendegebühr längst überfällig',
            explain: {
              en: 'Even though paying 3 euros stings a bit ("tut … weh"), she calls a small return fee long overdue ("längst überfällig") to curb delivery traffic.',
              ne: 'तीन युरो तिर्न अलि नराम्रो लागे पनि डेलिभरी गाडीको चाप घटाउन सानो शुल्क पहिले नै लाग्नुपर्थ्यो ("längst überfällig") भन्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Markus für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Trotzdem-Pivot',
              en: 'Polite Praise + "Trotzdem" Flip',
              ne: 'सुरुमा तारिफ गरेर "Trotzdem" मा उल्टिने जाल',
            },
            evidence: 'Trotzdem halte ich eine generelle Gebühr für den falschen Weg',
            explain: {
              en: 'Line 1 sounds positive ("klingen … super"), then "Trotzdem" reverses it: he considers a general fee the wrong approach ("den falschen Weg").',
              ne: 'पहिलो वाक्य सकारात्मक सुनिए पनि "Trotzdem" पछि उनी यस्तो शुल्कलाई गलत बाटो ("den falschen Weg") भन्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Hanna für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Verhaltens-vs.-Meinungs-Falle',
              en: 'Personal Habit vs. Opinion Trap',
              ne: 'आफ्नो बानी र विचारबीचको फरक',
            },
            evidence: 'Für sie wäre eine Pflichtgebühr bei jeder Rücksendung richtig ungerecht',
            explain: {
              en: 'Although Hanna personally shops in town, she opposes mandatory return fees because they would be unfair ("richtig ungerecht") to rural shoppers.',
              ne: 'आफू सहरका पसलमै किन्ने भए पनि गाउँका मानिसलाई अन्याय हुने भएकाले उनी अनिवार्य शुल्कको विपक्षमा छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Deniz für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Position',
              en: 'Direct Pro-Fee Argument',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Ohne eine spürbare Gebühr wird sich dieses gedankenlose Bestellen nie ändern',
            explain: {
              en: 'Seeing piles of returns at his parcel-center job convinces Deniz that only a noticeable fee will stop careless ordering.',
              ne: 'पार्सल सेन्टरमा काम गर्दाको अनुभवबाट डेनिज स्पष्ट शुल्कबिना जथाभावी अर्डर नरोकिने पक्षमा छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Sabine für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Fremderwartungs-Falle',
              en: 'Others’ Assumption vs. Real Vote',
              ne: 'अरूको अनुमान र वास्तविक मतको फरक',
            },
            evidence: 'Tatsächlich zahle ich aber gern zwei oder drei Euro dafür, wenn kleinere, faire Online-Händler dadurch überleben können',
            explain: {
              en: 'Her friends assume she is against fees because she returns kids’ shoes — yet "Tatsächlich … aber" flips to a clear Yes to support small fair shops.',
              ne: 'साथीहरूले उनी शुल्कविरोधी होलिन् भन्ने ठान्छन्, तर "Tatsächlich … aber" पछि साना पसल बचाउन खुसीसाथ २–३ युरो तिर्न तयार रहेको बताउँछिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Fabian für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Grundsätzlich-Falle',
              en: 'General Rule vs. Exception Trap',
              ne: 'सबैका लागि नियम र अपवादबीचको फरक',
            },
            evidence: 'Eine feste Gebühr für alle trifft jedoch vor allem Menschen mit kleinem Einkommen … erst dann Geld zu verlangen, wenn jemand extrem häufig fast alles zurückschickt',
            explain: {
              en: 'The debate asks about a GENERAL fee ("grundsätzlich"). Fabian rejects charging everyone ("für alle") and only favors charging extreme repeat returners.',
              ne: 'प्रश्न सबैका लागि ("grundsätzlich") शुल्कबारे हो — फाबियान सबैलाई शुल्क लगाउने विपक्षमा छन्, अति धेरै फिर्ता गर्नेलाई मात्र लगाउनुपर्छ भन्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Petra für eine Gebühr bei Rücksendungen?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Praxis-Bestätigung',
              en: 'Shop-Owner Endorsement',
              ne: 'पसल सञ्चालकको समर्थन',
            },
            evidence: 'Seit ich offen eine kleine Pauschale von drei Euro verlange, bestellen meine Kundinnen viel bewusster',
            explain: {
              en: 'Petra already charges a transparent 3-euro fee in her own shop and sees positive results because customers order more thoughtfully.',
              ne: 'पेट्राले आफ्नै सानो अनलाइन पसलमा ३ युरो शुल्क लागु गरिसकेकी छिन् र यसबाट ग्राहकहरू सचेत भएको बताउँछिन्।',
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
          'Lesen Sie die Nutzungsordnung des städtischen Tausch- und Medientreffs „Tauschwerk“. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung · Städtischer Medientreff „Tauschwerk“',
            subhead: 'Gültig ab 1. Januar · Kulturamt der Stadt',
            paragraphs: [
              {
                de: '§ 1 Öffnungszeiten und Ausweis: Das „Tauschwerk“ ist von Dienstag bis Samstag zwischen 10:00 und 19:00 Uhr geöffnet; montags bleibt der Treff für Sortierarbeiten geschlossen. Alle Besucherinnen und Besucher dürfen frei in den Regalen stöbern. Wer jedoch Bücher, Medien oder Geräte mitnehmen beziehungsweise eintauschen möchte, benötigt zwingend unseren kostenlosen Mitgliedsausweis, der gegen Vorlage eines Lichtbildausweises sofort ausgestellt wird.',
                marks: [
                  ['dürfen frei in den Regalen stöbern', 'trap'],
                  ['mitnehmen beziehungsweise eintauschen möchte, benötigt zwingend unseren kostenlosen Mitgliedsausweis', 'answer'],
                ],
              },
              {
                de: '§ 2 Abgabe von Medien und Kleingeräten: Angenommen werden saubere Bücher, Schallplatten, Original-DVDs, Gesellschaftsspiele sowie voll funktionsfähige Elektro-Kleingeräte. Pro Besuch können maximal zehn Teile abgegeben werden. Kleidung, beschädigte Kabel sowie selbst gebrannte CDs oder Kopien nehmen wir aus Sicherheits- und Rechtsgründen nicht an.',
                marks: [
                  ['voll funktionsfähige Elektro-Kleingeräte', 'answer'],
                  ['Pro Besuch können maximal zehn Teile abgegeben werden', 'answer'],
                  ['Kleidung, beschädigte Kabel sowie selbst gebrannte CDs oder Kopien nehmen wir aus Sicherheits- und Rechtsgründen nicht an', 'trap'],
                ],
              },
              {
                de: '§ 3 Punkte-System und Reservierungen: Im „Tauschwerk“ wird nicht mit Bargeld bezahlt. Für jedes abgegebene Teil erhalten Mitglieder Punkte auf ihrer Karte, die sie gegen andere Fundstücke einlösen können. Neulinge bekommen bei der Anmeldung einmalig drei Startpunkte geschenkt. Telefonisch oder online reservierte Artikel liegen achtundvierzig Stunden bereit; danach gehen sie automatisch zurück ins Regal.',
                marks: [
                  ['wird nicht mit Bargeld bezahlt', 'clue'],
                  ['achtundvierzig Stunden bereit', 'clue'],
                ],
              },
              {
                de: '§ 4 Sicherheitscheck und Haftung: Ehrenamtliche Helfer testen abgegebene Elektrogeräte an der Theke kurz auf grundlegende Sicherheit. Da es sich um private Spenden aus zweiter Hand handelt, übernehmen wir keine gesetzliche Garantie und bieten keine Reparaturen oder Barauszahlungen an. Sollte ein Gerät trotzdem noch am selben Tag ausfallen, schreiben wir die eingesetzten Punkte einmalig wieder auf dem Mitgliedskonto gut.',
                marks: [
                  ['keine gesetzliche Garantie und bieten keine Reparaturen oder Barauszahlungen an', 'trap'],
                  ['schreiben wir die eingesetzten Punkte einmalig wieder auf dem Mitgliedskonto gut', 'answer'],
                ],
              },
              {
                de: '§ 5 Hör-Ecke und Verhalten im Haus: In unserer ruhigen Hör-Ecke können Schallplatten und Hörbücher direkt getestet werden – allerdings ausschließlich mit Kopfhörern. Wer keine eigenen dabei hat, kann an der Theke gegen fünf Euro Pfand ein Paar ausleihen. Bitte stellen Sie Ihr Smartphone im gesamten Haus auf lautlos und genießen Sie mitgebrachte Snacks oder Getränke nur im Eingangscafé, nicht zwischen den Regalen.',
                marks: [
                  ['ausschließlich mit Kopfhörern', 'answer'],
                  ['gegen fünf Euro Pfand ein Paar ausleihen', 'trap'],
                  ['Smartphone im gesamten Haus auf lautlos', 'answer'],
                  ['Snacks oder Getränke nur im Eingangscafé', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wofür braucht man im „Tauschwerk“ unbedingt einen Mitgliedsausweis?',
            options: [
              { key: 'a', label: 'a', text: 'Schon wenn man sich die Regale nur ansehen will.' },
              { key: 'b', label: 'b', text: 'Ausschließlich für die Nutzung des Eingangscafés.' },
              { key: 'c', label: 'c', text: 'Sobald man Medien oder Geräte tauschen oder mitnehmen möchte.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Stöbern-vs.-Mitnehmen-Falle',
              en: 'Browsing vs. Borrowing Rule',
              ne: 'हेर्ने र लैजाने नियमको फरक',
            },
            evidence: 'Wer jedoch Bücher, Medien oder Geräte mitnehmen beziehungsweise eintauschen möchte, benötigt zwingend unseren kostenlosen Mitgliedsausweis',
            explain: {
              en: 'Anyone can browse freely ("frei in den Regalen stöbern"), ruling out (a). A free member card is required strictly to take or swap items.',
              ne: 'सामान हेर्न मात्र त कार्ड चाहिँदैन, तर कुनै पुस्तक, मिडिया वा उपकरण साट्न वा घर लैजान सदस्यता कार्ड अनिवार्य छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was darf man im „Tauschwerk“ abgeben?',
            options: [
              { key: 'a', label: 'a', text: 'Bis zu zehn unbeschädigte Medien oder funktionierende Kleingeräte pro Besuch.' },
              { key: 'b', label: 'b', text: 'Beliebig viele gut erhaltene Jacken und Hosen.' },
              { key: 'c', label: 'c', text: 'Selbst gebrannte Musik-CDs und defekte Ladekabel.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Verbotsliste-Falle',
              en: 'Prohibited-Items List Trap',
              ne: 'निषेधित वस्तुको सूचीको जाल',
            },
            evidence: 'Angenommen werden saubere Bücher, Schallplatten, Original-DVDs … voll funktionsfähige Elektro-Kleingeräte. Pro Besuch können maximal zehn Teile abgegeben werden',
            explain: {
              en: 'Clothes (b), damaged cables, and burned CDs (c) are explicitly rejected in § 2. Only up to 10 working small appliances or clean original media per visit are accepted.',
              ne: 'लुगा (b), बिग्रिएको तार र आफैँ कपी गरेको सीडी (c) लिइँदैन; एक पटकमा बढीमा १० वटा चल्ने साना उपकरण वा सक्कली मिडिया मात्र दिन पाइन्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was geschieht, wenn ein mitgenommenes Elektrogerät noch am selben Tag nicht mehr funktioniert?',
            options: [
              { key: 'a', label: 'a', text: 'Das Team repariert das Gerät kostenlos in der Werkstatt.' },
              { key: 'b', label: 'b', text: 'Die dafür verwendeten Punkte werden einmalig erstattet.' },
              { key: 'c', label: 'c', text: 'Man bekommt den Kaufpreis in bar ausgezahlt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ausschluss-und-Ausnahme-Falle',
              en: 'No-Warranty + One-Time Credit Exception',
              ne: 'ग्यारेन्टी नहुने तर एकपटक पोइन्ट फिर्ता हुने नियम',
            },
            evidence: 'Sollte ein Gerät trotzdem noch am selben Tag ausfallen, schreiben wir die eingesetzten Punkte einmalig wieder auf dem Mitgliedskonto gut',
            explain: {
              en: '§ 4 rules out both repairs (a) and cash refunds (c), but makes one clear goodwill exception: spent points are credited back once if a device fails the very same day.',
              ne: '§ 4 ले मर्मत (a) र नगद फिर्ता (c) दुवै नहुने स्पष्ट पार्छ, तर त्यही दिन बिग्रिए प्रयोग भएका पोइन्ट एकपटक खातामा फिर्ता गरिन्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Welche Regel gilt für die Hör-Ecke?',
            options: [
              { key: 'a', label: 'a', text: 'Eigene Kopfhörer dürfen dort nicht verwendet werden.' },
              { key: 'b', label: 'b', text: 'Kleine Snacks sind beim Hören ausdrücklich erlaubt.' },
              { key: 'c', label: 'c', text: 'Man hört nur mit Kopfhörern und schaltet das Handy auf lautlos.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Kombinierte-Regel-Falle',
              en: 'Combined-Rule Check',
              ne: 'दुइटा नियम जोडेर जाँच्ने प्रश्न',
            },
            evidence: 'ausschließlich mit Kopfhörern … stellen Sie Ihr Smartphone im gesamten Haus auf lautlos',
            explain: {
              en: 'Own headphones ARE allowed (you can borrow a pair if you did not bring your own), and snacks belong only in the entrance café. Listening requires headphones and silent phones.',
              ne: 'आफ्नै हेडफोन चलाउन पाइन्छ (नभए भाडामा पाइन्छ) र खाजा क्याफेमा मात्र खान मिल्छ। त्यहाँ हेडफोन लगाएर मात्र सुन्नुपर्छ र मोबाइल साइलेन्ट राख्नुपर्छ।',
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
          'Am vergangenen Samstag waren Sie auf einem großen Secondhand- und Medienmarkt in Ihrer Stadt und haben dort tolle Schnäppchen gefunden. Ihr Freund Jonas musste leider für eine Prüfung lernen und konnte nicht mitkommen. Schreiben Sie ihm eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie: Wie war der Markt und was haben Sie dort gekauft?',
            en: 'Describe what the market was like and what you bought there.',
            ne: 'बजार कस्तो थियो र तपाईंले त्यहाँ के-के किन्नुभयो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie: Warum kaufen Sie gern gebrauchte Sachen?',
            en: 'Explain why you enjoy buying second-hand items.',
            ne: 'सेकेन्डह्यान्ड सामान किन्न किन मन पर्छ कारण दिनुहोस्।',
          },
          {
            de: 'Schlagen Sie vor, gemeinsam den nächsten Secondhand-Markt zu besuchen.',
            en: 'Suggest visiting the next second-hand market together.',
            ne: 'अर्को सेकेन्डह्यान्ड बजार सँगै जाने प्रस्ताव राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets clearly covered, friendly du-greeting and sign-off, ~80 words (below 40 = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० भन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Natural flow between ideas using B1 links (weil, obwohl, außerdem, deshalb) and clear paragraphs.',
            ne: 'वाक्यहरूबीच "weil, obwohl, außerdem, deshalb" जस्ता जोड्ने शब्द र सफा अनुच्छेद।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Concrete shopping and second-hand phrases (Schnäppchen, fast wie neu, die Umwelt schonen) instead of repeating "gut / schön".',
            ne: '"gut / schön" दोहोर्‍याउनुको सट्टा सान्दर्भिक B1 शब्द (Schnäppchen, fast wie neu, Umwelt schonen)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate Perfekt, verb-final subordinate clauses, and polite Konjunktiv II suggestion (könnten wir).',
            ne: 'सही Perfekt, सहायक वाक्यको अन्त्यमा क्रिया र विनम्र "könnten wir" प्रस्ताव।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Jonas,

schade, dass du am Samstag wegen deiner Prüfung nicht mitkommen konntest! Auf dem Secondhand-Markt war richtig viel los, und es lief gemütliche Musik. Ich habe eine warme Wolljacke gefunden, die fast wie neu aussieht, sowie drei spannende deutsche Hörbücher für nur acht Euro.

Ich kaufe total gern gebrauchte Sachen, weil man viel Geld spart und gleichzeitig die Umwelt schont. Außerdem entdeckt man dort oft besondere Einzelstücke, die es im normalen Laden gar nicht mehr gibt.

In zwei Wochen findet der nächste Markt statt. Hättest du am Sonntagvormittag Lust mitzukommen? Danach könnten wir noch zusammen Kaffee trinken.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Jonas,', 'clue'],
            ['eine warme Wolljacke gefunden, die fast wie neu aussieht, sowie drei spannende deutsche Hörbücher', 'answer'],
            ['weil man viel Geld spart und gleichzeitig die Umwelt schont.', 'answer'],
            ['Hättest du am Sonntagvormittag Lust mitzukommen? Danach könnten wir noch zusammen Kaffee trinken.', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Hits all 3 points warmly in 101 words, stays in natural du-tone, uses clean relative & weil-clauses, and gives a concrete time plus activity for meeting up.',
            ne: '१०१ शब्दमा तीनै बुँदा स्वाभाविक "du" शैलीमा पूरा छन्; सही "weil" वाक्य, स्पष्ट कारण र भेट्ने ठोस दिन-योजना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jonas,

wie geht es dir? Am Samstag war ich auf dem Markt. Es war sehr schön und ich habe Sachen gekauft. Ich kaufe gern Secondhand, weil es ist billig und gut für Natur. Alles war wirklich toll dort.

Nächstes Mal müssen wir zusammen gehen. Schreib mir bald!

Tschüss
Lakshmi`,
          marks: [
            ['ich habe Sachen gekauft.', 'trap'],
            ['weil es ist billig und gut für Natur.', 'trap'],
            ['Alles war wirklich toll dort.', 'trap'],
            ['Nächstes Mal müssen wir zusammen gehen.', 'clue'],
          ],
          why: {
            en: 'Only 50 words, never specifies WHAT was bought ("Sachen"), puts the verb in position 2 after "weil" ("weil es ist"), misses the article ("für die Natur"), and gives no concrete date for the next visit.',
            ne: 'के किन्यो भनेर खुलाइएको छैन ("Sachen"), "weil es ist" मा क्रियाको क्रम गलत छ, शब्द छनोट निकै साधारण छ र अर्को पटक कहिले जाने भन्ने स्पष्ट प्रस्ताव छैन।',
          },
        },
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Forumsbeitrag (Meinung) (~80 Wörter · 40 Punkte)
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
          'Sie haben im Internet einen Artikel zum Thema „Streaming statt Kino“ gelesen. Im Forum schreibt Tanja: „Seit ich zwei Streaming-Abos habe, war ich schon über ein Jahr nicht mehr im Kino. Zu Hause ist es günstiger, ich kann jederzeit pausieren und niemand raschelt mit Popcorn.“ Schreiben Sie nun Ihre Meinung dazu (circa 80 Wörter):',
        bullets: [
          {
            de: 'Beziehen Sie sich kurz auf das Thema oder den Kommentar von Tanja.',
            en: 'Briefly connect your reply to the topic or Tanja’s comment.',
            ne: 'विषय वा तान्याको टिप्पणीसँग छोटो सन्दर्भ जोड्नुहोस्।',
          },
          {
            de: 'Sagen Sie klar, ob Sie lieber zu Hause streamen oder ins Kino gehen.',
            en: 'Clearly state whether you prefer streaming at home or going to the cinema.',
            ne: 'घरमै स्ट्रिमिङ गर्न मन पर्छ कि हलमा फिल्म हेर्न स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Meinung mit einem Beispiel oder eigenen Erfahrungen.',
            en: 'Support your stance with a personal experience or concrete example.',
            ne: 'आफ्नो अनुभव वा ठोस उदाहरणसहित तर्क पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Reacts directly to Tanja, states a clear personal stance, adds a concrete example, ~80 words (no email greeting needed).',
            ne: 'तान्याको कुरामा प्रतिक्रिया, स्पष्ट आफ्नो मत, ठोस उदाहरण र करिब ८० शब्द (इमेलको "Hallo…" चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear contrast & logic using B1 connectors (zwar … trotzdem, dagegen, deshalb, außerdem).',
            ne: '"zwar … trotzdem", "dagegen", "deshalb" बाट तर्कसंगत र सहज वाक्य प्रवाह।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Rich media & cinema words (große Leinwand, Atmosphäre, abgelenkt werden) without copying prompt sentences.',
            ne: 'प्रश्नको वाक्य नक्कल नगरी सान्दर्भिक शब्द (große Leinwand, Atmosphäre, abgelenkt werden) प्रयोग।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean subordinate clauses (dass, weil, wenn), modal verbs, and varied sentence openings.',
            ne: 'सही "dass / weil / wenn" वाक्य र फरक-फरक वाक्य सुरुवात।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Das Thema „Streaming statt Kino“ finde ich sehr spannend. Ich kann Tanja zwar gut verstehen, weil Streaming im Alltag wirklich praktisch und preiswert ist. Trotzdem möchte ich auf echte Kinobesuche nicht verzichten.

Wenn ich zu Hause eine Serie oder einen Film schaue, werde ich oft durch mein Smartphone abgelenkt. Im Kino dagegen konzentriere ich mich voll auf die Geschichte, und auf der großen Leinwand mit tollem Ton entsteht eine ganz besondere Atmosphäre.

Deshalb nutze ich unter der Woche gern Streamingdienste, gehe aber für besondere Filme weiterhin sehr gern mit Freunden ins Kino.`,
          marks: [
            ['Ich kann Tanja zwar gut verstehen, weil', 'answer'],
            ['Trotzdem möchte ich auf echte Kinobesuche nicht verzichten.', 'answer'],
            ['werde ich oft durch mein Smartphone abgelenkt.', 'clue'],
            ['auf der großen Leinwand mit tollem Ton entsteht eine ganz besondere Atmosphäre.', 'answer'],
            ['Deshalb nutze ich unter der Woche gern Streamingdienste,', 'clue'],
          ],
          why: {
            en: 'Clean 92-word forum post: engages Tanja with "zwar … trotzdem", takes a clear stance, contrasts phone distraction at home with cinema atmosphere, and closes smoothly.',
            ne: '९२ शब्दको सन्तुलित फोरम लेख: तान्याको तर्क बुझ्दै "zwar … trotzdem" बाट आफ्नो स्पष्ट मत, घरमा मोबाइलले ध्यान भड्किने उदाहरण र हलको माहोल राम्रोसँग देखाइएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen! Ich habe den Text gelesen. Kino und Streaming sind beide gut. Zu Hause kann man billig Filme sehen und Pause machen. Im Kino sind die Tickets teuer, aber die Leinwand ist groß. Ich schaue oft Filme auf dem Sofa, weil es gemütlich ist. Manchmal gehe ich auch ins Kino mit meine Freunde. Alles hat Vorteile und Nachteile.`,
          marks: [
            ['Hallo zusammen! Ich habe den Text gelesen.', 'trap'],
            ['Kino und Streaming sind beide gut.', 'trap'],
            ['mit meine Freunde.', 'trap'],
            ['Alles hat Vorteile und Nachteile.', 'trap'],
          ],
          why: {
            en: 'Never mentions Tanja, stays wishy-washy ("sind beide gut / Vorteile und Nachteile"), copies prompt phrases ("billig / Pause machen"), and has a case error ("mit meine Freunde" instead of "mit meinen Freunden").',
            ne: 'तान्याको टिप्पणीमा प्रतिक्रिया छैन, आफ्नो स्पष्ट मत देखिँदैन, रटेको निष्कर्ष छ र व्याकरणमा गल्ती ("mit meine Freunde" होइन "mit meinen Freunden") छ।',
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
          'Letzte Woche haben Sie im Online-Shop „KlangPunkt GmbH“ kabellose Kopfhörer bestellt (Bestellnummer 48219). Gestern kam das Paket an, aber auf der linken Seite funktioniert der Ton überhaupt nicht. Schreiben Sie eine kurze formelle E-Mail an den Kundenservice, Herrn König (circa 40 Wörter):',
        bullets: [
          {
            de: 'Erklären Sie kurz das Problem mit Ihrer Bestellung.',
            en: 'Briefly explain the fault with your order.',
            ne: 'आफ्नो अर्डरमा देखिएको समस्या छोटकरीमा खुलाउनुहोस्।',
          },
          {
            de: 'Bitten Sie höflich um einen kostenlosen Umtausch und ein Rücksendeetikett.',
            en: 'Politely ask for a free replacement and a return shipping label.',
            ne: 'निःशुल्क साटफेर र फिर्ता पठाउने टिकट (लेबल) का लागि विनम्र अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Bitten Sie um eine schnelle Rückmeldung.',
            en: 'Ask for a quick reply.',
            ne: 'छिटो जवाफको अपेक्षा राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Order number + defect + polite exchange/label request + quick-reply line, formal greeting & closing (~40–55 words).',
            ne: 'अर्डर नम्बर, समस्या, निःशुल्क साटफेरको अनुरोध र सही औपचारिक सुरुवात-अन्त्य (४०–५५ शब्द)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Tight, logical 2-paragraph complaint email with zero unnecessary filler.',
            ne: 'अनावश्यक गफबिनै २ सफा अनुच्छेदमा स्पष्ट गुनासो र अनुरोध।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Exact consumer-rights vocabulary (Bestellnummer, defekt, kostenloser Umtausch, Rücksendeetikett).',
            ne: 'उपभोक्ता उजुरीमा मिल्ने सही शब्द (Bestellnummer, defekt, kostenloser Umtausch, Rücksendeetikett)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Polite Konjunktiv II ("Könnten Sie…?") and consistently capitalized "Sie / Ihnen / Ihr".',
            ne: 'विनम्र "Könnten Sie…?" र सबै ठाउँमा ठूलो अक्षरको "Sie / Ihnen / Ihr"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr König,

gestern habe ich meine bestellten Kopfhörer (Bestellnummer 48219) erhalten. Leider ist das Gerät defekt, denn auf der linken Seite ist kein Ton zu hören.

Könnten Sie mir bitte ein kostenloses Rücksendeetikett schicken und die Kopfhörer gegen ein neues Paar umtauschen? Über eine kurze Rückmeldung in den nächsten Tagen würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr König,', 'clue'],
            ['Bestellnummer 48219', 'answer'],
            ['Leider ist das Gerät defekt, denn auf der linken Seite ist kein Ton zu hören.', 'answer'],
            ['Könnten Sie mir bitte ein kostenloses Rücksendeetikett schicken und die Kopfhörer gegen ein neues Paar umtauschen?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Polished 20/20 complaint email (62 words): exact formal Sie-frame with full name, clear defect description, polite Konjunktiv II request, and courteous closing.',
            ne: '६२ शब्दको पूर्ण २०/२० औपचारिक इमेल: पूरा नामसहित सही "Sie" ढाँचा, समस्याको स्पष्ट विवरण र विनम्र अनुरोध छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr König,

meine Kopfhörer sind gestern gekommen, aber links geht nicht. Das ist sehr schlecht. Schicken Sie mir sofort neue Kopfhörer und zahlen Sie die Post. Antworten Sie schnell!

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr König,', 'trap'],
            ['links geht nicht.', 'trap'],
            ['Schicken Sie mir sofort', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Breaks formal register ("Hallo", "Viele Grüße", no surname), omits the order number, sounds rude with bare imperatives ("Schicken Sie … sofort", "Antworten Sie schnell!"), and uses vague phrasing ("links geht nicht").',
            ne: '"Hallo" र "Viele Grüße" औपचारिक हुँदैन, अर्डर नम्बर छुटेको छ, र सिधै आदेश दिँदा ("Schicken Sie … sofort") रुखो सुनिन्छ।',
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
      // SPRECHEN TEIL 1 · Gemeinsam planen (15m prep · ~3m)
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
        promptTitle: 'Einen Secondhand-Tauschabend für den Deutschkurs organisieren',
        directionsDe:
          'Viele Teilnehmende in Ihrem Deutschkurs haben zu Hause Bücher, Kleidung oder Medien, die sie nicht mehr brauchen. Sie und Ihr Gesprächspartner / Ihre Gesprächspartnerin möchten gemeinsam einen kleinen Secondhand-Tauschabend für den Kurs planen. Besprechen Sie alle vier Punkte und einigen Sie sich:',
        cards: [
          {
            head: 'Wann & welcher Raum?',
            prompt: 'An welchem Tag und wo soll der Tauschabend stattfinden?',
            cue: 'Stichwort: Freitag nach dem Kurs · Raum 204 anfragen',
          },
          {
            head: 'Was wird getauscht?',
            prompt: 'Welche Sachen sollen mitgebracht werden und gibt es eine Obergrenze?',
            cue: 'Stichwort: Bücher, Kleidung, Spiele · max. 5 saubere Teile',
          },
          {
            head: 'Einladung & Infos?',
            prompt: 'Wie informieren Sie alle Kursteilnehmenden rechtzeitig?',
            cue: 'Stichwort: Nachricht in Kursgruppe + Plakat im Flur',
          },
          {
            head: 'Snacks & übrige Sachen?',
            prompt: 'Was gibt es zu trinken und was passiert mit Dingen, die niemand mitnimmt?',
            cue: 'Stichwort: Tee & Kekse · Reste an Sozialkaufhaus spenden',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich finde die Idee mit dem Tauschabend super. Wann sollen wir ihn machen – vielleicht am Samstagabend in einem Café?',
            en: 'Hi Lakshmi! I think the swap evening idea is great. When should we hold it — maybe Saturday evening in a café?',
            ne: 'हाई लक्ष्मी! साटासाट साँझको आइडिया गजब छ। कहिले राख्ने — शनिबार बेलुका कुनै क्याफेमा राखौँ कि?',
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Stimmt, direkt nach dem Kurs am Freitag ist viel einfacher! Und was dürfen die Leute alles mitbringen? Soll jeder einfach seinen ganzen Schrank ausräumen?',
            en: 'True, right after class on Friday is way easier! And what can people bring? Should everyone empty out their whole closet?',
            ne: 'हो नि, शुक्रबार कक्षा सकिनेबित्तिकै अझ सजिलो हुन्छ! अनि सबैले के-के ल्याउन पाउँछन्? पूरै दराज खाली गरेर ल्याउने हो?',
          },
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Maximal fünf gut erhaltene Sachen klingt fair! Aber was machen wir am Ende mit den Büchern und Jacken, die niemand ausgesucht hat?',
            en: 'Five well-kept items max sounds fair! But what do we do at the end with the books and jackets nobody picks?',
            ne: 'बढीमा पाँचवटा राम्रा सामान ठीक छ! तर कसैले नलगेका किताब र ज्याकेटलाई अन्त्यमा के गर्ने नि?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner',
            gender: 'male',
            de: 'Hallo Lakshmi! Ich finde die Idee mit dem Tauschabend super. Wann sollen wir ihn machen – vielleicht am Samstagabend in einem Café?',
            marks: [
              ['am Samstagabend in einem Café', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hi Tim! In einem Café haben wir wahrscheinlich zu wenig Platz für Kleidung und Bücher, und am Samstag haben viele schon andere Pläne. Wie wäre es stattdessen direkt am Freitag um siebzehn Uhr nach dem Unterricht in unserem Kursraum? Ich könnte im Sekretariat fragen, ob wir Raum zweihundertvier noch zwei Stunden behalten dürfen.',
            marks: [
              ['wahrscheinlich zu wenig Platz', 'clue'],
              ['Wie wäre es stattdessen direkt am Freitag um siebzehn Uhr', 'answer'],
              ['im Sekretariat fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner',
            gender: 'male',
            de: 'Das stimmt, daran habe ich gar nicht gedacht – direkt nach dem Kurs kommen sicher viel mehr Leute! Und was dürfen alle mitbringen? Kleidung, Bücher und vielleicht auch alte Spiele oder Kopfhörer?',
            marks: [
              ['was dürfen alle mitbringen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ja genau, Kleidung, Bücher, Brettspiele und funktionierende kleine Technik finde ich perfekt. Damit es nicht zu voll wird, sollten wir aber eine kleine Regel vereinbaren: Jede Person bringt höchstens fünf saubere und heile Teile mit. Was hältst du davon?',
            marks: [
              ['höchstens fünf saubere und heile Teile mit.', 'answer'],
              ['Was hältst du davon?', 'clue'],
            ],
          },
          {
            speaker: 'Partner',
            gender: 'male',
            de: 'Super Idee, fünf Teile reichen völlig aus! Ich kann gleich heute Abend eine Nachricht in unsere Chatgruppe schreiben und ein buntes Plakat für den Flur ausdrucken. Aber was machen wir mit den Sachen, die am Ende übrig bleiben?',
            marks: [
              ['Nachricht in unsere Chatgruppe schreiben und ein buntes Plakat', 'answer'],
              ['Sachen, die am Ende übrig bleiben', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Für die gemütliche Stimmung bringe ich gern eine Thermoskanne Tee und ein paar Kekse mit. Und wenn am Schluss noch etwas übrig bleibt, könnte entweder jeder seine Sachen wieder einpacken oder wir bringen gemeinsam eine Kiste zum Sozialkaufhaus um die Ecke. Einverstanden?',
            marks: [
              ['eine Thermoskanne Tee und ein paar Kekse mit.', 'answer'],
              ['zum Sozialkaufhaus um die Ecke.', 'answer'],
              ['Einverstanden?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Show real teamwork: push back politely on one idea ("haben wir wahrscheinlich zu wenig Platz — Wie wäre es stattdessen…"), invite your partner back in ("Was hältst du davon?"), and split clear next steps before closing.',
          ne: 'साँच्चिकै सहकार्य देखाउनुहोस्: साथीको कम्तीमा एउटा प्रस्तावमा विनम्रतापूर्वक अर्को उपाय दिनुहोस् ("Wie wäre es stattdessen…"), साथीको राय सोध्नुहोस् र अन्त्यमा काम बाँडेर टुङ्ग्याउनुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Ein Thema präsentieren (15m prep · ~3m · slides5)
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
        promptTitle: 'Podcasts und Hörbücher – sinnvoll für den Alltag?',
        directionsDe:
          'Sie sollen Ihren Zuhörenden ein aktuelles Thema präsentieren. Dazu erhalten Sie fünf Folien als Leitfaden. Notieren Sie während der 15-minütigen Vorbereitung bitte nur Stichwörter und sprechen Sie frei (circa 3 Minuten).',
        cards: [
          {
            head: 'Thema & Aufbau',
            prompt: 'Begrüßen Sie die Zuhörenden, nennen Sie Ihr Thema und erklären Sie kurz die Gliederung.',
            cue: 'Begrüßung · Thema Podcasts/Hörbücher · 4 Schritte',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche Rolle spielen Podcasts oder Hörbücher in Ihrem eigenen Alltag?',
            cue: 'Im Bus Deutsch-Podcasts hören · entspannt beim Kochen',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie nutzen die Menschen in Nepal Podcasts, Audio-Formate oder Radio?',
            cue: 'Kathmandu: junge Leute Podcasts/YouTube-Talks im Stau · Ältere: FM-Radio',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche Vorteile und welche Nachteile sehen Sie bei Podcasts und Hörbüchern?',
            cue: 'Pro: kostenlos, nebenbei lernen · Kontra: Kopfhörer isolieren, Qualität prüfen',
          },
          {
            head: 'Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre persönliche Meinung zusammen, danken Sie und laden Sie zu Fragen ein.',
            cue: 'Tolle Ergänzung zu Büchern · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Wir beginnen jetzt mit Teil zwei. Bitte präsentieren Sie uns Ihr gewähltes Thema. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We will now begin Part 2. Please present your chosen topic to us. You have roughly three minutes.',
            ne: 'अब हामी भाग २ सुरु गर्छौँ। कृपया आफूले रोजेको विषय प्रस्तुत गर्नुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Sprechen Sie gern möglichst frei und blicken Sie dabei auch zu Ihrem Partner. Bitte schön, Sie können anfangen.',
            en: 'Please speak as freely as possible and look at your partner as well. Go ahead whenever you are ready.',
            ne: 'सकेसम्म कागज नहेरी खुलेर बोल्नुहोस् र साथीतिर पनि हेर्नुहोस्। ल, सुरु गर्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Mein Name ist Lakshmi Shrestha und ich möchte heute über das Thema „Podcasts und Hörbücher – sinnvoll für den Alltag?“ sprechen. Zuerst erzähle ich von meinen persönlichen Erfahrungen, danach berichte ich über die Situation in meinem Heimatland Nepal. Anschließend nenne ich wichtige Vor- und Nachteile und komme zum Schluss zu meiner eigenen Meinung.',
            marks: [
              ['über das Thema „Podcasts und Hörbücher – sinnvoll für den Alltag?“ sprechen.', 'clue'],
              ['Zuerst erzähle ich', 'clue'],
              ['danach berichte ich über die Situation in meinem Heimatland Nepal.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine eigenen Erfahrungen betrifft, höre ich fast jeden Tag Podcasts – vor allem morgens im Bus oder abends beim Kochen. Seit ich Deutsch lerne, helfen mir langsame Nachrichten-Podcasts enorm dabei, mein Hörverstehen zu trainieren und neue Wörter im echten Zusammenhang zu hören.',
            marks: [
              ['Was meine eigenen Erfahrungen betrifft,', 'clue'],
              ['morgens im Bus oder abends beim Kochen.', 'answer'],
              ['mein Hörverstehen zu trainieren', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal sind Audio-Formate ebenfalls sehr beliebt, allerdings auf unterschiedliche Weise. In Kathmandu hören viele junge Leute und Studierende auf dem Smartphone nepalesische Podcasts oder lange Gesprächssendungen, besonders wenn sie im dichten Verkehr unterwegs sind. Meine Großeltern und viele Menschen in kleineren Städten schalten dagegen nach wie vor am liebsten klassisches FM-Radio ein.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['In Kathmandu hören viele junge Leute und Studierende auf dem Smartphone nepalesische Podcasts', 'answer'],
              ['am liebsten klassisches FM-Radio ein.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Natürlich gibt es sowohl Vorteile als auch Nachteile. Ein großer Vorteil ist, dass die meisten Podcasts kostenlos sind und man beim Aufräumen oder Spazierengehen einfach nebenbei etwas lernen kann. Andererseits achtet man mit Kopfhörern oft weniger auf seine Umgebung, und nicht jeder private Podcast überprüft seine Fakten so gründlich wie eine seriöse Zeitung.',
            marks: [
              ['sowohl Vorteile als auch Nachteile.', 'clue'],
              ['kostenlos sind und man beim Aufräumen oder Spazierengehen einfach nebenbei etwas lernen kann.', 'answer'],
              ['Andererseits', 'clue'],
              ['nicht jeder private Podcast überprüft seine Fakten so gründlich', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach sind Podcasts und Hörbücher eine wunderbare Ergänzung zu gedruckten Büchern, solange man bewusst auswählt, wem man zuhört, und zwischendurch auch mal Stille genießt. Damit bin ich am Ende meines Vortrags. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach sind Podcasts und Hörbücher eine wunderbare Ergänzung', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Pace yourself to ~30–35 seconds per slide. Use clear signpost openers ("Was meine eigenen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…") and never read full scripted sentences off your note sheet.',
          ne: 'हरेक स्लाइडमा करिब ३०–३५ सेकेन्ड समय मिलाउनुहोस्। स्पष्ट जोड्ने वाक्य ("Was meine eigenen Erfahrungen betrifft…", "Andererseits…") प्रयोग गर्नुहोस् र कागजबाट पूरै वाक्य कहिल्यै नपढ्नुहोस्।',
        },
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 3 · Über ein Thema sprechen (Feedback & Fragen · ~2m)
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
        promptTitle: 'Auf Nachfragen antworten, Feedback geben und nachfragen',
        directionsDe:
          'Nach Ihrer Präsentation reagieren Sie spontan auf Fragen Ihres Partners / Ihrer Partnerin und der Prüfenden. Danach geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Nachfragen beantworten',
            prompt: 'Reagieren Sie freundlich und konkret auf die Rückfragen zu Ihrem Podcast-Vortrag.',
            cue: '„Das ist eine gute Frage! Meistens höre ich …“',
          },
          {
            head: '2. Feedback & Rückfrage',
            prompt: 'Nennen Sie ein konkretes Detail aus dem Vortrag Ihres Partners („Ab wann sollten Kinder ein eigenes Smartphone haben?“) und stellen Sie eine offene Frage.',
            cue: '„Dein Vortrag hat mir gut gefallen, besonders … Mich würde noch interessieren: …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tim)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Mich würde noch interessieren: Hörst du beim Deutschlernen lieber kurze Nachrichten oder lange Geschichten als Hörbuch?',
            en: 'Thanks for your engaging talk, Lakshmi! I’d love to know: when learning German, do you prefer short news clips or long audiobook stories?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! मलाई जान्न मन लाग्यो: जर्मन सिक्दा तिमीलाई छोटो समाचार मन पर्छ कि लामो अडियोबुक कथा?',
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Danke schön! Ihr Partner Tim hat eben über das Thema „Ab wann sollten Kinder ein eigenes Smartphone haben?“ gesprochen. Geben Sie ihm bitte eine kurze Rückmeldung und stellen Sie ihm eine Frage.',
            en: 'Thank you! Your partner Tim just presented on "At what age should children get their own smartphone?". Please give him brief feedback and ask him one question.',
            ne: 'धन्यवाद! तपाईंको साथी टिमले भर्खरै "केटाकेटीलाई कति वर्षमा आफ्नै स्मार्टफोन दिनुपर्छ?" विषयमा बोल्नुभयो। कृपया छोटो प्रतिक्रिया दिएर एउटा प्रश्न सोध्नुहोस्।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi (Antwort)',
            gender: 'female',
            de: 'Danke für die gute Frage, Tim! Unter der Woche höre ich am liebsten kurze Nachrichten-Folgen von etwa zehn Minuten, weil sie genau in meine Busfahrt passen und ich mich gut konzentrieren kann. Am Sonntag nehme ich mir dann aber auch gern Zeit für ein längeres Hörbuch.',
            marks: [
              ['Danke für die gute Frage, Tim!', 'clue'],
              ['kurze Nachrichten-Folgen von etwa zehn Minuten, weil sie genau in meine Busfahrt passen', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer',
            gender: 'male',
            de: 'Noch eine kurze Frage von mir: Glauben Sie, dass klassisches Radio in zehn Jahren komplett durch Podcasts ersetzt wird?',
            marks: [
              ['klassisches Radio in zehn Jahren komplett durch Podcasts ersetzt', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi (Antwort)',
            gender: 'female',
            de: 'Nein, das glaube ich eigentlich nicht. Podcasts sind zwar toll für spezielle Themen, aber beim Live-Radio bekommt man sofort aktuelle Verkehrsmeldungen, Wetter und das Gefühl, gemeinsam mit anderen live dabei zu sein. Ich denke, beide Angebote werden einfach nebeneinander bestehen.',
            marks: [
              ['beim Live-Radio bekommt man sofort aktuelle Verkehrsmeldungen, Wetter', 'answer'],
              ['beide Angebote werden einfach nebeneinander bestehen.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi (Feedback & Frage)',
            gender: 'female',
            de: 'Tim, dein Vortrag zum Thema „Eigenes Smartphone für Kinder“ war wirklich sehr klar aufgebaut und gut verständlich. Besonders interessant fand ich deinen Vorschlag, Kindern zuerst ein einfaches Tastenhandy ohne Internet für den Schulweg zu geben. Mich würde noch interessieren: Wie alt warst du selbst, als du dein allererstes Handy bekommen hast?',
            marks: [
              ['wirklich sehr klar aufgebaut und gut verständlich.', 'clue'],
              ['Besonders interessant fand ich deinen Vorschlag, Kindern zuerst ein einfaches Tastenhandy', 'answer'],
              ['Mich würde noch interessieren: Wie alt warst du selbst,', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid vague praise like "Es war gut." Mention one specific idea from your partner’s talk ("Besonders interessant fand ich deinen Vorschlag…") and ask an open personal question to keep the conversation flowing.',
          ne: '"Es war gut" जस्तो सामान्य प्रशंसा मात्र नदिनुहोस् — साथीले भनेको एउटा खास कुरा उठाएर प्रशंसा गर्नुहोस् र कुराकानी अघि बढ्ने खुला प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_03
