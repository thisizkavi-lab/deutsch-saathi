// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 18 · Datenschutz, KI & Digitales Leben).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_18 = {
  id: 'b1-18',
  level: 'b1',
  title: 'Übungssatz 18 · Datenschutz, KI & Digitales Leben',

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
            prompt: 'Das WLAN im Lesesaal der Stadtbibliothek bleibt heute den ganzen Tag ausgeschaltet.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wo erhalten Besucherinnen und Besucher das neue Tagespasswort?',
            options: [
              { key: 'a', text: 'Direkt an der Informationstheke im Erdgeschoss.' },
              { key: 'b', text: 'Per automatischer SMS auf das private Handy.' },
              { key: 'c', text: 'An einem Automaten vor dem Haupteingang.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Frau Baumann (IT-Sicherheit)',
                gender: 'female',
                de: 'Guten Tag, hier spricht Susanne Baumann von der zentralen IT-Abteilung der Stadtverwaltung Münster. Nach einer aktuellen Warnung vor betrügerischen E-Mails müssen alle Beschäftigten ihr dienstliches Passwort erneuern. Bitte erledigen Sie diese Umstellung unbedingt bis zu diesem Freitag um sechzehn Uhr.',
                marks: [
                  ['ihr dienstliches Passwort erneuern', 'clue'],
                  ['unbedingt bis zu diesem Freitag um sechzehn Uhr', 'answer'],
                ],
              },
              {
                speaker: 'Frau Baumann (IT-Sicherheit)',
                gender: 'female',
                de: 'Zum Monatsende tauschen wir außerdem schrittweise die alten USB-Sticks in den Büros aus, aber die Passwortänderung hat sofort Vorrang. Bitte klicken Sie dafür auf keinen Fall auf irgendwelche Links in fremden E-Mails und nennen Sie Ihr neues Kennwort auch niemals am Telefon – selbst wenn sich jemand als Mitarbeiter unserer Abteilung ausgibt.',
                marks: [
                  ['Zum Monatsende tauschen wir außerdem schrittweise die alten USB-Sticks', 'trap'],
                  ['auf keinen Fall auf irgendwelche Links in fremden E-Mails', 'trap'],
                  ['nennen Sie Ihr neues Kennwort auch niemals am Telefon', 'trap'],
                ],
              },
              {
                speaker: 'Frau Baumann (IT-Sicherheit)',
                gender: 'female',
                de: 'Melden Sie sich einfach wie gewohnt direkt über unser internes Portal an und bestätigen Sie den neuen Zugang anschließend über die offizielle Bestätigungs-App auf Ihrem Diensthandy. Bei technischen Fragen hilft unser Büro im dritten Stock jederzeit persönlich weiter.',
                marks: [
                  ['bestätigen Sie den neuen Zugang anschließend über die offizielle Bestätigungs-App auf Ihrem Diensthandy', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Die Mitarbeitenden haben bis zum Ende des Monats Zeit, ihr Passwort zu ändern.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frist-Verwechslungs-Falle',
                  en: 'Swapped-Deadline Trap',
                  ne: 'म्याद साट्ने जाल',
                },
                evidence: 'Bitte erledigen Sie diese Umstellung unbedingt bis zu diesem Freitag um sechzehn Uhr.',
                explain: {
                  en: 'The password must be changed by this Friday at 16:00. The end of the month ("Zum Monatsende") only refers to replacing old USB sticks.',
                  ne: 'पासवर्ड यही शुक्रबार दिउँसो ४ बजेभित्रै बदल्नुपर्छ। महिनाको अन्त्यमा त पुराना USB स्टिक मात्र साटिने हो।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Wie sollen die Beschäftigten ihren neuen Zugang bestätigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Über einen direkten Link aus einer erhaltenen E-Mail.' },
                  { key: 'b', label: 'b', text: 'Mit der offiziellen Bestätigungs-App auf dem Diensthandy.' },
                  { key: 'c', label: 'c', text: 'Durch einen kurzen Anruf bei der IT-Abteilung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Sicherheitsverbot-Falle',
                  en: 'Forbidden-Action Trap',
                  ne: 'निषेधित कामबाट झुक्क्याउने जाल',
                },
                evidence: 'bestätigen Sie den neuen Zugang anschließend über die offizielle Bestätigungs-App auf Ihrem Diensthandy',
                explain: {
                  en: 'Staff must confirm the login via the official authentication app on their work phone. Clicking email links and sharing passwords by phone are explicitly forbidden.',
                  ne: 'अफिसको फोनमा रहेको आधिकारिक पुष्टि एपबाट नयाँ लगइन प्रमाणित गर्नुपर्छ। इमेल लिंक थिच्न र फोनमा पासवर्ड भन्न कडा मनाही छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Engel (Schulungszentrum)',
                gender: 'male',
                de: 'Hallo, hier ist Martin Engel vom Schulungszentrum „Digital Sicher“ in Freiburg. Ich rufe alle Teilnehmenden unseres Workshops „Familienfotos sicher in der Cloud speichern“ an, weil wir eine kleine Zeitänderung für kommenden Samstag haben.',
                marks: [
                  ['Familienfotos sicher in der Cloud speichern', 'clue'],
                  ['kleine Zeitänderung für kommenden Samstag', 'clue'],
                ],
              },
              {
                speaker: 'Herr Engel (Schulungszentrum)',
                gender: 'male',
                de: 'Unser Kurs ist komplett ausgebucht und unsere Trainerin Frau Walter ist selbstverständlich gesund und vor Ort. Allerdings installiert der Hausmeister am Samstagvormittag neue Netzwerkrouter im Seminarraum, sodass wir erst nachmittags von vierzehn bis siebzehn Uhr starten können.',
                marks: [
                  ['komplett ausgebucht', 'trap'],
                  ['Trainerin Frau Walter ist selbstverständlich gesund', 'trap'],
                  ['installiert der Hausmeister am Samstagvormittag neue Netzwerkrouter im Seminarraum, sodass wir erst nachmittags von vierzehn bis siebzehn Uhr starten können', 'answer'],
                ],
              },
              {
                speaker: 'Herr Engel (Schulungszentrum)',
                gender: 'male',
                de: 'Noch eine Bitte zur Vorbereitung: Einen schweren Laptop brauchen Sie nicht mitzuschleppen, und Ladekabel liegen bei uns auf jedem Tisch bereit. Bringen Sie aber unbedingt Ihr eigenes Smartphone oder Tablet mit, damit wir die Datensicherung direkt an Ihrem Gerät einrichten können.',
                marks: [
                  ['Einen schweren Laptop brauchen Sie nicht mitzuschleppen', 'trap'],
                  ['Bringen Sie aber unbedingt Ihr eigenes Smartphone oder Tablet mit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Teilnehmenden sollen ihr eigenes Smartphone oder Tablet zum Kurs mitbringen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Geräte-Ausschluss-Check',
                  en: 'Device-Filter Match',
                  ne: 'चाहिने उपकरण पहिचान',
                },
                evidence: 'Bringen Sie aber unbedingt Ihr eigenes Smartphone oder Tablet mit',
                explain: {
                  en: 'Laptops are not needed and chargers are supplied, but everyone must bring their own smartphone or tablet so backups can be set up directly on it.',
                  ne: 'ल्यापटप र चार्जर ल्याउनुपर्दैन, तर आफ्नै उपकरणमा ब्याकअप मिलाउन आफ्नै स्मार्टफोन वा ट्याब्लेट अनिवार्य ल्याउनुपर्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Warum wird der Workshop am Samstag auf den Nachmittag verschoben?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sich bisher zu wenige Personen angemeldet haben.' },
                  { key: 'b', label: 'b', text: 'Weil die Kursleiterin kurzfristig erkrankt ist.' },
                  { key: 'c', label: 'c', text: 'Weil am Vormittag neue Netzwerkgeräte im Raum eingebaut werden.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossener-Grund-Falle',
                  en: 'Ruled-Out-Reason Trap',
                  ne: 'नभएको कारणबाट झुक्क्याउने जाल',
                },
                evidence: 'installiert der Hausmeister am Samstagvormittag neue Netzwerkrouter im Seminarraum, sodass wir erst nachmittags von vierzehn bis siebzehn Uhr starten können',
                explain: {
                  en: 'The janitor is installing new network routers in the seminar room on Saturday morning. The course is fully booked and the trainer is healthy.',
                  ne: 'शनिबार बिहान कक्षाकोठामा नयाँ नेटवर्क राउटर जडान हुँदैछ, त्यसैले दिउँसो सरेको हो। कोर्स पूरै भरिएको छ र प्रशिक्षक पनि स्वस्थ छिन्।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Murat',
                gender: 'male',
                de: 'Hallo Katja! Du kennst dich doch mit Online-Betrug aus. Schau mal, ich habe vorhin eine komische Textnachricht auf mein Handy bekommen: Angeblich liegt mein Paket beim Zoll, und ich soll über einen Link vier Euro fünfzig nachzahlen.',
                marks: [
                  ['Paket beim Zoll', 'clue'],
                  ['über einen Link vier Euro fünfzig nachzahlen', 'clue'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Oh nein, das ist eine klassische Betrugsmasche! Hast du etwa schon auf den Link geklickt und deine Bankdaten eingetippt?',
                marks: [
                  ['auf den Link geklickt und deine Bankdaten eingetippt', 'trap'],
                ],
              },
              {
                speaker: 'Murat',
                gender: 'male',
                de: 'Fast wäre ich darauf reingefallen, weil ich tatsächlich gerade auf neue Kopfhörer warte! Aber zum Glück habe ich vorher direkt auf der echten Internetseite des Paketdienstes meine Sendungsnummer geprüft. Mein Paket kommt ganz normal morgen an, also habe ich die Nachricht sofort gelöscht.',
                marks: [
                  ['Fast wäre ich darauf reingefallen', 'trap'],
                  ['auf der echten Internetseite des Paketdienstes meine Sendungsnummer geprüft', 'clue'],
                  ['also habe ich die Nachricht sofort gelöscht', 'answer'],
                ],
              },
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Super reagiert! Ruf diese fremde Nummer jetzt auf keinen Fall zurück, und dein Bankkonto musst du natürlich auch nicht kündigen. Am besten blockierst du die Absendernummer in deinem Telefon und meldest den Vorfall kurz online als Spam bei der Bundesnetzagentur, damit andere gewarnt werden.',
                marks: [
                  ['Ruf diese fremde Nummer jetzt auf keinen Fall zurück', 'trap'],
                  ['dein Bankkonto musst du natürlich auch nicht kündigen', 'trap'],
                  ['blockierst du die Absendernummer in deinem Telefon und meldest den Vorfall kurz online als Spam bei der Bundesnetzagentur', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Murat hat seine Bankdaten auf der gefälschten Internetseite eingegeben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Fast-passiert-Falle',
                  en: 'Almost-Happened Trap',
                  ne: 'झन्डै भएको कुरालाई साँचो ठान्ने जाल',
                },
                evidence: 'Fast wäre ich darauf reingefallen ... also habe ich die Nachricht sofort gelöscht',
                explain: {
                  en: 'Watch "Fast wäre ich darauf reingefallen" (I almost fell for it): he checked the real courier site first and deleted the scam message without entering any bank details.',
                  ne: '"Fast wäre ich darauf reingefallen" (झन्डै फसेँ) मा ध्यान दिनुहोस्: उनले असली वेबसाइट जाँचेर त्यो मेसेज तुरुन्तै डिलिट गरे, बैंक विवरण हालेनन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was empfiehlt Katja Murat, jetzt noch zu tun?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Nummer sperren und die Nachricht als Spam melden.' },
                  { key: 'b', label: 'b', text: 'Sofort bei der fremden Telefonnummer anrufen und nachfragen.' },
                  { key: 'c', label: 'c', text: 'Zur Sicherheit sein gesamtes Bankkonto kündigen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verneinungs-Kontrast',
                  en: 'Negated-Advice Contrast',
                  ne: 'नगर्न भनिएका कुराबाट झुक्क्याउने जाल',
                },
                evidence: 'blockierst du die Absendernummer in deinem Telefon und meldest den Vorfall kurz online als Spam bei der Bundesnetzagentur',
                explain: {
                  en: 'Katja tells him to block ("blockierst" = sperren) the sender number and report the spam online to the Federal Network Agency, while warning against calling back or closing his account.',
                  ne: 'काट्याले त्यो नम्बर ब्लक गर्न र स्प्यामको रूपमा अनलाइन उजुरी दिन सल्लाह दिन्छिन्; फिर्ता कल नगर्न र खाता बन्द नगर्न भन्छिन्।',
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
                de: 'Und jetzt noch ein Kulturtipp aus Franken: In der Zentralbibliothek Nürnberg öffnet diesen Monat ein neues Lernlabor rund um künstliche Intelligenz. Frau Dr. Brandt von der Bibliotheksleitung, wer darf denn vorbeikommen?',
                marks: [
                  ['neues Lernlabor rund um künstliche Intelligenz', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brandt',
                gender: 'female',
                de: 'Jeder Mensch, der neugierig ist! Nur wenn Sie unsere Virtual-Reality-Brillen mit nach Hause ausleihen möchten, benötigen Sie einen gültigen Bibliotheksausweis. Unsere offene Sprechstunde jeden Donnerstagnachmittag steht dagegen kostenlos allen Bürgerinnen und Bürgern offen – ganz ohne Ausweis und ohne Voranmeldung.',
                marks: [
                  ['Virtual-Reality-Brillen mit nach Hause ausleihen möchten, benötigen Sie einen gültigen Bibliotheksausweis', 'trap'],
                  ['offene Sprechstunde jeden Donnerstagnachmittag steht dagegen kostenlos allen Bürgerinnen und Bürgern offen – ganz ohne Ausweis', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Brandt',
                gender: 'female',
                de: 'Defekte Handys reparieren wir dort zwar nicht, und für Software-Entwickler bieten wir auch keine Profi-Programmierkurse an. Unser Team zeigt stattdessen an praktischen Alltagsbeispielen, wie man Antworten von Sprach-KI kritisch überprüft und künstlich erzeugte Fotos zuverlässig entlarvt.',
                marks: [
                  ['Defekte Handys reparieren wir dort zwar nicht', 'trap'],
                  ['keine Profi-Programmierkurse an', 'trap'],
                  ['wie man Antworten von Sprach-KI kritisch überprüft und künstlich erzeugte Fotos zuverlässig entlarvt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'An der offenen Sprechstunde am Donnerstag kann man auch ohne Bibliotheksausweis teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Ausnahme-Abgrenzung',
                  en: 'Card-Rule Split Check',
                  ne: 'कार्ड चाहिने र नचाहिने सेवा छुट्याउने',
                },
                evidence: 'Unsere offene Sprechstunde jeden Donnerstagnachmittag steht dagegen kostenlos allen Bürgerinnen und Bürgern offen – ganz ohne Ausweis',
                explain: {
                  en: 'A library card is only required to borrow VR headsets; the Thursday afternoon open clinic is free for everyone without a card.',
                  ne: 'VR चस्मा घर लैजान मात्र लाइब्रेरी कार्ड चाहिन्छ; बिहीबार दिउँसोको खुला सत्र सबैका लागि कार्डबिनै निःशुल्क छ।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wobei unterstützt das Team die Besucherinnen und Besucher im Lernlabor?',
                options: [
                  { key: 'a', label: 'a', text: 'Beim Reparieren defekter Smartphones und Displays.' },
                  { key: 'b', label: 'b', text: 'Beim Prüfen von KI-Antworten und Erkennen künstlicher Bilder.' },
                  { key: 'c', label: 'c', text: 'Beim Entwickeln professioneller Apps für Firmen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwar-Stattdessen-Falle',
                  en: 'Not-X-Instead-Y Trap',
                  ne: '"होइन, बरु" संरचनाको जाल',
                },
                evidence: 'wie man Antworten von Sprach-KI kritisch überprüft und künstlich erzeugte Fotos zuverlässig entlarvt',
                explain: {
                  en: 'Option b matches checking AI outputs critically and spotting AI-generated photos. Phone repairs and pro coding courses are both ruled out.',
                  ne: 'टोलीले AI का उत्तर जाँच्न र कृत्रिम फोटो चिन्न सिकाउँछ। फोन मर्मत र प्रो कोडिङ कोर्स दुवै यहाँ हुँदैनन् भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Sprecherin (Verbraucherzentrale)',
                gender: 'female',
                de: 'Liebe Reisende, hier ein kurzer Sicherheitstipp der Verbraucherzentrale Hessen für Ihren Urlaub und Alltag unterwegs: Kostenloses WLAN in Cafés, Hotels oder am Bahnhof ist praktisch, wenn Sie schnell einen Fahrplan nachschauen oder das Wetter prüfen möchten.',
                marks: [
                  ['Kostenloses WLAN in Cafés, Hotels oder am Bahnhof', 'clue'],
                  ['schnell einen Fahrplan nachschauen oder das Wetter prüfen', 'trap'],
                ],
              },
              {
                speaker: 'Sprecherin (Verbraucherzentrale)',
                gender: 'female',
                de: 'Erledigen Sie über solche offenen Funknetze aber niemals sensible Aufgaben wie Online-Banking oder Passworteingaben, denn fremde Personen im selben Netz könnten Ihre Daten mitlesen. Wechseln Sie für Bankgeschäfte unterwegs lieber auf Ihre eigenen mobilen Daten oder nutzen Sie eine verschlüsselte VPN-Verbindung.',
                marks: [
                  ['Erledigen Sie über solche offenen Funknetze aber niemals sensible Aufgaben wie Online-Banking', 'answer'],
                  ['Wechseln Sie für Bankgeschäfte unterwegs lieber auf Ihre eigenen mobilen Daten', 'clue'],
                ],
              },
              {
                speaker: 'Sprecherin (Verbraucherzentrale)',
                gender: 'female',
                de: 'Natürlich müssen Sie vor einer Zugfahrt weder alle Apps löschen noch das Handy ständig im Flugmodus lassen. Ein einziger Klick genügt schon für deutlich mehr Schutz: Schalten Sie in den Einstellungen einfach die automatische WLAN-Verbindung aus, damit sich Ihr Gerät nicht unbemerkt mit unsicheren Netzen verbindet.',
                marks: [
                  ['weder alle Apps löschen noch das Handy ständig im Flugmodus lassen', 'trap'],
                  ['Schalten Sie in den Einstellungen einfach die automatische WLAN-Verbindung aus', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Laut der Durchsage kann man im offenen Bahnhofs-WLAN sicher Online-Banking machen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Niemals-Warnung',
                  en: 'Never-Warning Trap',
                  ne: '"कहिल्यै नगर्नु" चेतावनी जाँच',
                },
                evidence: 'Erledigen Sie über solche offenen Funknetze aber niemals sensible Aufgaben wie Online-Banking',
                explain: {
                  en: 'Open Wi-Fi is fine for timetables or weather, but the consumer advice explicitly warns NEVER to do online banking over public Wi-Fi.',
                  ne: 'सार्वजनिक वाइफाइमा समयतालिका वा मौसम हेर्न मिल्छ, तर अनलाइन बैंकिङ कहिल्यै नगर्न ("niemals") स्पष्ट चेतावनी दिइएको छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welche einfache Maßnahme schützt das Smartphone unterwegs vor unsicheren Funknetzen?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Telefon während der gesamten Reise im Flugmodus lassen.' },
                  { key: 'b', label: 'b', text: 'Vor jeder Zugfahrt alle persönlichen Apps deinstallieren.' },
                  { key: 'c', label: 'c', text: 'Die automatische Verbindung mit WLAN-Netzen ausschalten.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Elimination Trap',
                  ne: '"न त … न त" अस्वीकार जाल',
                },
                evidence: 'Schalten Sie in den Einstellungen einfach die automatische WLAN-Verbindung aus',
                explain: {
                  en: 'Turning off automatic Wi-Fi connection stops the phone from joining unsafe networks unnoticed; both flight mode and deleting apps are ruled out with "weder … noch".',
                  ne: 'सेटिङमा स्वतः वाइफाइ जोडिने विकल्प बन्द गरे पुग्छ; फ्लाइट मोड र एप हटाउने कुरा दुवै "weder … noch" बाट काटिएको छ।',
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
          'Sie hören nun eine Informationsführung in der digitalen Beratungsfiliale einer Bank. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wen findet die heutige Führung bei der Bürgerbank Rhein-Main statt?',
          options: [
            { key: 'a', text: 'Für neue Auszubildende der Bankzentrale.' },
            { key: 'b', text: 'Für Kundinnen und Kunden, die sicher ins Online-Banking einsteigen möchten.' },
            { key: 'c', text: 'Für Software-Entwickler aus der Sicherheitsbranche.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Führung / Online-Banking',
            turns: [
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'Herzlich willkommen in unserer digitalen Beratungsfiliale der Bürgerbank Rhein-Main! Mein Name ist Miriam Seifert, und ich freue mich sehr, Sie alle als Kundinnen und Kunden bei Ihrem sicheren Einstieg ins Online-Banking zu begleiten. Gehen wir direkt zu unserer ersten Station an den Übungsbildschirmen.',
                marks: [
                  ['Bürgerbank Rhein-Main', 'clue'],
                  ['sicheren Einstieg ins Online-Banking', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'Viele von Ihnen haben uns gefragt, warum wir die alte Bestätigung per Textnachricht ab dem kommenden Monat abschalten. Dabei geht es nicht um schlechten Mobilfunkempfang, und wir verlangen dafür auch keine zusätzlichen Gebühren. Der eigentliche Grund ist die Sicherheit: Kriminelle können einfache Kurznachrichten deutlich leichter abfangen als verschlüsselte Freigaben in unserer offiziellen Sicherheits-App.',
                marks: [
                  ['nicht um schlechten Mobilfunkempfang', 'trap'],
                  ['keine zusätzlichen Gebühren', 'trap'],
                  ['Kriminelle können einfache Kurznachrichten deutlich leichter abfangen als verschlüsselte Freigaben in unserer offiziellen Sicherheits-App', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'An der zweiten Station schauen wir uns starke Zugangsdaten an. Ein kurzes Wort jede Woche neu auszutauschen verwirrt nur, und Ihre Geheimzahl sollten Sie niemals offen in den Handy-Notizen abspeichern. Viel besser und leichter zu merken ist ein langer Satz aus vier unabhängigen Alltagswörtern, kombiniert mit einer Zahl und einem Sonderzeichen – den kann fast kein Computerprogramm erraten.',
                marks: [
                  ['kurzes Wort jede Woche neu auszutauschen verwirrt nur', 'trap'],
                  ['niemals offen in den Handy-Notizen abspeichern', 'trap'],
                  ['ein langer Satz aus vier unabhängigen Alltagswörtern, kombiniert mit einer Zahl und einem Sonderzeichen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'Besonders beruhigend für Einsteiger ist unsere automatische Sicherheitsbremse, das sogenannte Tageslimit. Standardmäßig liegt es bei eintausendfünfhundert Euro. Wenn jemand versucht, auf einmal mehr Geld zu überweisen, sperren wir weder sofort das gesamte Konto noch berechnen wir eine Strafgebühr – die Überweisung wird einfach automatisch gestoppt, bis Sie das Limit selbst im Sicherheitsbereich nach einer kurzen Schutzfrist erhöhen.',
                marks: [
                  ['sperren wir weder sofort das gesamte Konto noch berechnen wir eine Strafgebühr', 'trap'],
                  ['die Überweisung wird einfach automatisch gestoppt, bis Sie das Limit selbst im Sicherheitsbereich nach einer kurzen Schutzfrist erhöhen', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'An Station vier warnen wir vor falschen Bankanrufen. Verlassen Sie sich niemals allein auf die angezeigte Rufnummer im Display, denn Betrüger können heute sogar unsere echte Filialnummer täuschend echt fälschen! Ein absolut sicheres Warnsignal ist hingegen der Inhalt: Echte Bankmitarbeitende fragen Sie am Telefon niemals nach Ihrer vollständigen Geheimzahl und fordern Sie niemals auf, in der App eine angebliche Testüberweisung freizugeben.',
                marks: [
                  ['Betrüger können heute sogar unsere echte Filialnummer täuschend echt fälschen', 'trap'],
                  ['Echte Bankmitarbeitende fragen Sie am Telefon niemals nach Ihrer vollständigen Geheimzahl und fordern Sie niemals auf, in der App eine angebliche Testüberweisung freizugeben', 'answer'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'Falls Sie Ihre Banking-App heute gleich einrichten möchten, müssen Sie dafür keinen Termin erst in drei Wochen buchen. Bleiben Sie aber bitte nicht unten im Eingangsbereich bei den Geldautomaten stehen, denn dort fehlt die nötige Privatsphäre für Ihre persönlichen Zugangsdaten.',
                marks: [
                  ['keinen Termin erst in drei Wochen buchen', 'trap'],
                  ['nicht unten im Eingangsbereich bei den Geldautomaten', 'trap'],
                ],
              },
              {
                speaker: 'Frau Seifert (Bürgerbank)',
                gender: 'female',
                de: 'Direkt im Anschluss an unsere Führung stehen vier Kolleginnen und Kollegen für Sie oben im ersten Obergeschoss in der Beratungsecke zwei bereit. Dort richten wir alles Schritt für Schritt in Ruhe gemeinsam mit Ihnen ein. Kommen Sie jetzt gern mit zu den ersten Testgeräten!',
                marks: [
                  ['oben im ersten Obergeschoss in der Beratungsecke zwei bereit', 'answer'],
                  ['Schritt für Schritt in Ruhe gemeinsam mit Ihnen ein', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Warum beendet die Bank die bisherige Freigabe per Kurznachricht?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil der Mobilfunkempfang im Gebäude zu schwach ist.' },
                  { key: 'b', label: 'b', text: 'Weil die Bank dafür eine hohe Gebühr einführen müsste.' },
                  { key: 'c', label: 'c', text: 'Weil einfache Kurznachrichten leichter abgefangen werden können.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Grund-Ausschluss-Falle',
                  en: 'Ruled-Out-Cause Trap',
                  ne: 'नभएको कारण काट्ने जाल',
                },
                evidence: 'Kriminelle können einfache Kurznachrichten deutlich leichter abfangen als verschlüsselte Freigaben in unserer offiziellen Sicherheits-App',
                explain: {
                  en: 'Security is the real reason: criminals can intercept regular SMS messages much more easily than encrypted app approvals. Reception and extra fees are explicitly ruled out.',
                  ne: 'मुख्य कारण सुरक्षा हो: अपराधीले साधारण SMS सजिलै चोर्न सक्छन्, जबकि आधिकारिक एप सुरक्षित हुन्छ। नेटवर्क समस्या र अतिरिक्त शुल्क दुवै होइनन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welches Passwort empfiehlt Frau Seifert für das Online-Banking?',
                options: [
                  { key: 'a', label: 'a', text: 'Einen langen Satz aus mehreren Wörtern mit Zahl und Sonderzeichen.' },
                  { key: 'b', label: 'b', text: 'Ein kurzes Wort, das man jede Woche neu wechselt.' },
                  { key: 'c', label: 'c', text: 'Eine Geheimzahl, die man sicherheitshalber im Handy notiert.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Gewohnheits-Falle',
                  en: 'Bad-Habit Distractor Trap',
                  ne: 'खराब बानीबाट झुक्क्याउने जाल',
                },
                evidence: 'ein langer Satz aus vier unabhängigen Alltagswörtern, kombiniert mit einer Zahl und einem Sonderzeichen',
                explain: {
                  en: 'She advises a long passphrase made of four unrelated everyday words plus a number and special character, rejecting weekly short-word swaps and plain phone notes.',
                  ne: 'चारवटा फरक शब्द, अंक र विशेष चिह्न मिलाएको लामो पासवर्ड वाक्य सबैभन्दा राम्रो र सजिलो हुन्छ भन्छिन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Was passiert, wenn jemand mehr als das eingestellte Tageslimit überweisen möchte?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Bank sperrt das gesamte Konto sofort dauerhaft.' },
                  { key: 'b', label: 'b', text: 'Die Zahlung wird automatisch angehalten, bis das Limit erhöht wird.' },
                  { key: 'c', label: 'c', text: 'Die Kundin oder der Kunde muss eine Strafgebühr bezahlen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Trap',
                  ne: '"न त … न त" विरोधाभास जाल',
                },
                evidence: 'die Überweisung wird einfach automatisch gestoppt, bis Sie das Limit selbst im Sicherheitsbereich nach einer kurzen Schutzfrist erhöhen',
                explain: {
                  en: 'The transfer is simply halted automatically until the user raises the limit in security settings; neither an account lock nor a penalty fee occurs.',
                  ne: 'सीमा नबढाएसम्म पैसा पठाउने प्रक्रिया स्वतः रोकिन्छ; खाता बन्द हुँदैन र जरिवाना पनि लाग्दैन।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Woran erkennt man laut Frau Seifert eindeutig einen betrügerischen Bankanruf?',
                options: [
                  { key: 'a', label: 'a', text: 'Die anrufende Person fragt nach der Geheimzahl oder einer Testüberweisung.' },
                  { key: 'b', label: 'b', text: 'Auf dem Display erscheint nicht die echte Rufnummer der Bankfiliale.' },
                  { key: 'c', label: 'c', text: 'Der Anruf erfolgt außerhalb der regulären Öffnungszeiten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nummer-Täuschungs-Falle',
                  en: 'Spoofed-Number Trap',
                  ne: 'नक्कली फोन नम्बरको जाल',
                },
                evidence: 'Echte Bankmitarbeitende fragen Sie am Telefon niemals nach Ihrer vollständigen Geheimzahl und fordern Sie niemals auf, in der App eine angebliche Testüberweisung freizugeben',
                explain: {
                  en: 'Scammers can even fake the real branch phone number on screen, so the true giveaway is asking for your full PIN or asking you to approve a fake test transfer.',
                  ne: 'ठगले बैंकको असली फोन नम्बर पनि नक्कली देखाउन सक्छन्; तर असली बैंक कर्मचारीले फोनमा कहिल्यै पूरा पिन वा टेस्ट ट्रान्सफर माग्दैनन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo bekommen die Gäste direkt nach der Führung persönliche Hilfe beim Einrichten der App?',
                options: [
                  { key: 'a', label: 'a', text: 'Im Eingangsbereich direkt neben den Geldautomaten.' },
                  { key: 'b', label: 'b', text: 'Erst nach einem fest vereinbarten Termin in drei Wochen.' },
                  { key: 'c', label: 'c', text: 'Im ersten Obergeschoss in der Beratungsecke zwei.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle',
                  en: 'Excluded-Location Trap',
                  ne: 'नभएको स्थानबाट झुक्क्याउने जाल',
                },
                evidence: 'stehen vier Kolleginnen und Kollegen für Sie oben im ersten Obergeschoss in der Beratungsecke zwei bereit',
                explain: {
                  en: 'Four staff members wait right after the tour on the first floor in Beratungsecke 2. The ATM foyer lacks privacy, and no three-week wait is needed.',
                  ne: 'भ्रमणलगत्तै पहिलो तलाको सल्लाह कुना २ (Beratungsecke zwei) मा कर्मचारीले सहयोग गर्छन्। ATM छेउमा गोपनीयता हुँदैन।',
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
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich in einem Café in Bonn treffen und über Sprach-KI im Alltag sprechen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Jonas und Derya unterhalten sich in einem Café über künstliche Intelligenz im Alltag.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Schön, dass es heute mit dem Kaffee klappt, Jonas! Du sagtest am Telefon, ihr probiert bei euch im Büro gerade eine neue Sprach-KI aus. Wie läuft das denn im Arbeitsalltag?',
                marks: [
                  ['neue Sprach-KI aus', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Hallo Derya! Ja, ich bin ehrlich gesagt ziemlich begeistert, solange man das Werkzeug klug einsetzt. Ich arbeite ja in der Kundenbetreuung und nutze die Sprach-KI fast jeden Tag, um aus meinen kurzen Stichpunkten erst einmal einen klaren Entwurf für längere Kunden-E-Mails zu bauen.',
                marks: [
                  ['nutze die Sprach-KI fast jeden Tag, um aus meinen kurzen Stichpunkten erst einmal einen klaren Entwurf für längere Kunden-E-Mails zu bauen', 'answer'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Oh, spart das viel Zeit? Oder gab es damit auch schon mal einen peinlichen Fehler gegenüber Kunden?',
                marks: [
                  ['peinlichen Fehler gegenüber Kunden', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Beinahe! Letzten Monat hat die KI in einer Antwort ganz selbstbewusst eine Liefergarantie erfunden, die es bei uns gar nicht gibt. Zum Glück lese ich jeden Text vor dem Abschicken Zeile für Zeile gegen, sodass ich den Unsinn rechtzeitig bemerkt habe – verloren haben wir also keinen einzigen Kunden.',
                marks: [
                  ['Liefergarantie erfunden, die es bei uns gar nicht gibt', 'clue'],
                  ['rechtzeitig bemerkt habe – verloren haben wir also keinen einzigen Kunden', 'answer'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Das zeigt ja, wie wichtig Kontrolle bleibt! Und was sagt euer Datenschutzbeauftragter dazu? Darfst du da einfach Kundenbriefe hineinkopieren?',
                marks: [
                  ['Datenschutzbeauftragter', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Auf keinen Fall! Unsere Firma hat eine ganz strenge Richtlinie: Echte Namen, Adressen oder Kontonummern von Kundinnen und Kunden dürfen niemals in öffentliche KI-Dienste eingetragen werden. Wir arbeiten nur mit neutralen Platzhaltern und fügen die persönlichen Daten erst ganz am Schluss in unserem eigenen Mailprogramm ein.',
                marks: [
                  ['Echte Namen, Adressen oder Kontonummern von Kundinnen und Kunden dürfen niemals in öffentliche KI-Dienste eingetragen werden', 'answer'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Das klingt sehr vernünftig. Ich war ja lange total skeptisch gegenüber solchen Programmen, und viele denken, ich lehne digitale Technik komplett ab. Inzwischen nutze ich selbst aber fast täglich eine kleine Sprach-KI im Privatleben!',
                marks: [
                  ['viele denken, ich lehne digitale Technik komplett ab', 'trap'],
                  ['Inzwischen nutze ich selbst aber fast täglich eine kleine Sprach-KI im Privatleben', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Ach wirklich? Wofür denn genau?',
                marks: [
                  ['Wofür denn genau', 'clue'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Einmal übe ich damit abends meine spanische Aussprache vor meinem Urlaub. Und noch viel wichtiger: Wenn meine Großmutter komplizierte Arztbriefe auf Deutsch bekommt, sprechen wir die Sätze in eine Übersetzungs-App, die alles in verständliches Türkisch überträgt.',
                marks: [
                  ['spanische Aussprache', 'clue'],
                  ['Übersetzungs-App, die alles in verständliches Türkisch überträgt', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Wie toll! Kommt deine Oma denn auf dem Tablet inzwischen schon allein mit der App klar?',
                marks: [
                  ['inzwischen schon allein mit der App klar', 'trap'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Na ja, sie hört den übersetzten Texten begeistert zu, aber ganz selbstständig bedient sie das Gerät noch nicht. Ich muss bisher immer das Mikrofon starten und die Lautstärke richtig einstellen, weil ihr die kleinen Symbole auf dem Bildschirm zu unübersichtlich sind.',
                marks: [
                  ['ganz selbstständig bedient sie das Gerät noch nicht', 'answer'],
                  ['muss bisher immer das Mikrofon starten und die Lautstärke richtig einstellen', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Und in deiner Nachhilfegruppe für Jugendliche – begegnet dir die KI da auch schon oft?',
                marks: [
                  ['Nachhilfegruppe für Jugendliche', 'clue'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Ständig! Zum Vokabelüben finde ich sie super, aber es bereitet mir echt Sorgen, wenn Schülerinnen und Schüler komplette Aufsätze von einer KI schreiben lassen und sie einfach kopieren. Wer selbst keinen einzigen Gedanken mehr formuliert, merkt in der echten Klassenarbeit plötzlich, dass ihm die Worte fehlen.',
                marks: [
                  ['bereitet mir echt Sorgen, wenn Schülerinnen und Schüler komplette Aufsätze von einer KI schreiben lassen', 'answer'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Da gebe ich dir hundert Prozent recht. Übrigens habe ich neulich eine tolle datenschutzfreundliche Lern-App für Sprachen entdeckt, die deine Daten nur auf dem eigenen Gerät speichert und sogar komplett ohne Internet funktioniert. Wenn du magst, zeige ich sie dir gleich mal auf meinem Handy!',
                marks: [
                  ['tolle datenschutzfreundliche Lern-App für Sprachen entdeckt, die deine Daten nur auf dem eigenen Gerät speichert und sogar komplett ohne Internet funktioniert', 'answer'],
                ],
              },
              {
                speaker: 'Derya',
                gender: 'female',
                de: 'Oh ja, unbedingt! Offline und ohne Datensammeln – genau so etwas suche ich schon seit Monaten.',
                marks: [
                  ['Oh ja, unbedingt!', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Jonas setzt die Sprach-KI im Beruf ein, um erste Entwürfe für Kunden-E-Mails zu erstellen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Anwendungs-Match',
                  en: 'Use-Case Match',
                  ne: 'प्रयोगको सीधा मिलान',
                },
                evidence: 'nutze die Sprach-KI fast jeden Tag, um aus meinen kurzen Stichpunkten erst einmal einen klaren Entwurf für längere Kunden-E-Mails zu bauen',
                explain: {
                  en: 'Jonas uses the AI tool almost daily to turn short bullet notes into a clear first draft ("einen klaren Entwurf") for longer customer emails.',
                  ne: 'योनासले हरेक दिनजसो छोटा बुँदाबाट ग्राहकलाई पठाउने लामो इमेलको पहिलो मस्यौदा बनाउन भाषा-AI प्रयोग गर्छन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Wegen eines Fehlers der KI hat Jonas kürzlich einen wichtigen Kunden verloren.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Beinahe-Falle',
                  en: 'Near-Miss Trap',
                  ne: 'झन्डै भएको गल्तीको जाल',
                },
                evidence: 'sodass ich den Unsinn rechtzeitig bemerkt habe – verloren haben wir also keinen einzigen Kunden',
                explain: {
                  en: 'The AI invented a fake delivery guarantee, but because Jonas checks every line before sending, he caught it in time and lost zero customers.',
                  ne: 'AI ले नभएको नियम थपेको थियो, तर पठाउनुअघि नै योनासले पढेर सच्याए—कुनै पनि ग्राहक गुमेका छैनन्।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'In Jonas’ Unternehmen dürfen keine echten Kundendaten in öffentliche KI-Programme eingegeben werden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Datenschutz-Regel-Match',
                  en: 'Privacy-Policy Match',
                  ne: 'गोपनीयता नियमको सीधा मिलान',
                },
                evidence: 'Echte Namen, Adressen oder Kontonummern von Kundinnen und Kunden dürfen niemals in öffentliche KI-Dienste eingetragen werden',
                explain: {
                  en: 'His company strictly forbids entering real customer names, addresses, or bank account numbers into public AI services.',
                  ne: 'कम्पनीको कडा नियमअनुसार ग्राहकका वास्तविक नाम, ठेगाना वा खाता नम्बर सार्वजनिक AI सेवामा कहिल्यै हाल्न पाइँदैन।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Derya lehnt digitale Werkzeuge und Sprach-KI bis heute grundsätzlich ab.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Früher-vs.-Heute-Falle',
                  en: 'Past Skepticism vs. Now Trap',
                  ne: 'पहिलेको शङ्का र अहिलेको प्रयोगको जाल',
                },
                evidence: 'Inzwischen nutze ich selbst aber fast täglich eine kleine Sprach-KI im Privatleben',
                explain: {
                  en: 'People assume she rejects digital tech because she used to be skeptical, but now ("Inzwischen") she uses AI almost every day for Spanish practice and translations.',
                  ne: 'उनी पहिले शङ्कालु थिइन्, तर अहिले ("Inzwischen") आफैँ निजी जीवनमा हरेक दिनजसो भाषा-AI प्रयोग गर्छिन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Deryas Großmutter kann die Übersetzungs-App auf dem Tablet bereits ganz selbstständig bedienen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Begeisterung-vs.-Bedienung-Falle',
                  en: 'Enjoyment vs. Independence Trap',
                  ne: 'मन पराउनु र आफैँ चलाउनुको जाल',
                },
                evidence: 'ganz selbstständig bedient sie das Gerät noch nicht. Ich muss bisher immer das Mikrofon starten und die Lautstärke richtig einstellen',
                explain: {
                  en: 'Her grandmother loves listening to the translated letters, but she does not operate the tablet on her own yet — Derya still starts the microphone and sets the volume.',
                  ne: 'हजुरआमालाई अनुवाद सुन्न रमाइलो लाग्छ, तर उहाँले अझै आफैँ चलाउन सक्नुहुन्न—माइक र भोल्युम देर्याले नै मिलाइदिनुपर्छ।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Derya sieht es kritisch, wenn Jugendliche ganze Aufsätze von einer KI schreiben lassen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Einstellungs-Match',
                  en: 'Opinion-Match Check',
                  ne: 'विचारको सीधा मिलान',
                },
                evidence: 'bereitet mir echt Sorgen, wenn Schülerinnen und Schüler komplette Aufsätze von einer KI schreiben lassen',
                explain: {
                  en: 'While she likes AI for vocabulary drills, she explicitly says it worries her when students copy complete essays written by AI.',
                  ne: 'शब्द अभ्यासका लागि राम्रो माने पनि विद्यार्थीले पूरै निबन्ध AI बाट कपी गर्दा उनलाई साँच्चै चिन्ता लाग्छ।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Jonas will Derya eine Sprach-App zeigen, die auch ohne Internetverbindung läuft.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'App-Eigenschafts-Match',
                  en: 'Offline-Feature Match',
                  ne: 'अफलाइन सुविधाको मिलान',
                },
                evidence: 'tolle datenschutzfreundliche Lern-App für Sprachen entdeckt, die deine Daten nur auf dem eigenen Gerät speichert und sogar komplett ohne Internet funktioniert',
                explain: {
                  en: 'Jonas offers to show her a privacy-friendly language app that keeps data only on the device and works completely offline.',
                  ne: 'योनासले डेटा फोनमै राख्ने र इन्टरनेटबिनै चल्ने भाषा सिक्ने एप देर्यालाई देखाउन चाहन्छन्।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Bargeldlos bezahlen – bequem und modern oder ein Risiko für Datenschutz und Freiheit?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: der Moderator (a), Frau Hofstetter (b) oder Herr Professor Lindholm (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Immer mehr Menschen in Deutschland bezahlen heute auch kleinere Summen mit Karte oder Smartphone.',
          options: [
            { key: 'a', text: 'Moderator Tobias Brandt' },
            { key: 'b', text: 'Sandra Hofstetter' },
            { key: 'c', text: 'Prof. Dr. Henrik Lindholm' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderator (Tobias Brandt)',
                gender: 'male',
                de: 'Guten Abend bei „Klartext Digital“ im Südwest-Radio! Immer mehr Menschen in Deutschland bezahlen heute auch kleinere Summen mit Karte oder Smartphone. Brauchen wir Münzen und Scheine überhaupt noch? Darüber spreche ich heute mit Sandra Hofstetter, die in Augsburg eine Buchhandlung mit kleinem Café führt, und mit Professor Henrik Lindholm, Wirtschaftsinformatiker und Datenschützer aus Karlsruhe. Herzlich willkommen!',
                marks: [
                  ['Immer mehr Menschen in Deutschland bezahlen heute auch kleinere Summen mit Karte oder Smartphone.', 'clue'],
                  ['Buchhandlung mit kleinem Café', 'clue'],
                ],
              },
              {
                speaker: 'Sandra Hofstetter',
                gender: 'female',
                de: 'Vielen Dank für die Einladung! Ich sehe die Entwicklung im Laden erst einmal sehr pragmatisch: Wenn am Samstagvormittag eine lange Schlange vor der Kasse steht, geht das kontaktlose Bezahlen mit Karte deutlich schneller als das Suchen nach Kleingeld. Und für mein Team entfällt abends nach Ladenschluss das mühsame Münzenzählen und der Weg zur Bank.',
                marks: [
                  ['geht das kontaktlose Bezahlen mit Karte deutlich schneller', 'answer'],
                  ['entfällt abends nach Ladenschluss das mühsame Münzenzählen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Henrik Lindholm',
                gender: 'male',
                de: 'Diese Bequemlichkeit verstehe ich vollkommen, Frau Hofstetter. Als Datenschützer warne ich aber vor der Kehrseite: Jede elektronische Zahlung hinterlässt eine genaue digitale Spur. Über Monate hinweg verraten solche Einkaufsdaten erstaunlich viel über unsere persönlichen Gewohnheiten, unsere Gesundheit oder unsere Aufenthaltsorte.',
                marks: [
                  ['Jede elektronische Zahlung hinterlässt eine genaue digitale Spur.', 'answer'],
                  ['verraten solche Einkaufsdaten erstaunlich viel über unsere persönlichen Gewohnheiten, unsere Gesundheit oder unsere Aufenthaltsorte.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Brandt)',
                gender: 'male',
                de: 'Dabei verschwindet das Bargeld ja gar nicht so schnell, wie manche denken. Laut einer neuen Untersuchung der Bundesbank greift fast die Hälfte der Menschen bei Einkäufen unter zwanzig Euro nach wie vor zu Scheinen und Münzen.',
                marks: [
                  ['Laut einer neuen Untersuchung der Bundesbank greift fast die Hälfte der Menschen bei Einkäufen unter zwanzig Euro nach wie vor zu Scheinen und Münzen.', 'answer'],
                ],
              },
              {
                speaker: 'Sandra Hofstetter',
                gender: 'female',
                de: 'Das deckt sich genau mit meinem Eindruck! Und ehrlich gesagt freut es mich bei ganz kleinen Beträgen auch finanziell: Wenn jemand morgens nur eine einzelne Brezel oder eine Postkarte kauft, fressen die Gebühren der Kartenanbieter bei kleinen Läden manchmal einen spürbaren Teil unseres knappen Gewinns auf.',
                marks: [
                  ['fressen die Gebühren der Kartenanbieter bei kleinen Läden manchmal einen spürbaren Teil unseres knappen Gewinns auf.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Henrik Lindholm',
                gender: 'male',
                de: 'Und vergessen wir nicht die technische Ausfallsicherheit! Wir haben erst im vergangenen Jahr erlebt, was passiert, wenn eine Softwarestörung landesweit tausende Kartenterminals lahmlegt oder irgendwo der Strom ausfällt. Ohne Bargeld in der Kasse steht ein Geschäft in so einem Moment plötzlich komplett still.',
                marks: [
                  ['eine Softwarestörung landesweit tausende Kartenterminals lahmlegt oder irgendwo der Strom ausfällt. Ohne Bargeld in der Kasse steht ein Geschäft in so einem Moment plötzlich komplett still.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Brandt)',
                gender: 'male',
                de: 'Ein weiterer Aspekt begegnet mir oft bei Gesprächen mit jungen Leuten: Wer überall nur kurz das Handy an das Lesegerät hält, verliert deutlich leichter das Gefühl dafür, wie viel Geld in einer Woche wirklich weg ist – ganz anders als bei einem leeren Geldbeutel.',
                marks: [
                  ['Wer überall nur kurz das Handy an das Lesegerät hält, verliert deutlich leichter das Gefühl dafür, wie viel Geld in einer Woche wirklich weg ist', 'answer'],
                ],
              },
              {
                speaker: 'Sandra Hofstetter',
                gender: 'female',
                de: 'Stimmt genau – und mich beschäftigt noch eine soziale Frage: Viele unserer älteren Stammkundinnen und Stammkunden besitzen weder ein modernes Smartphone noch Online-Banking. Wenn immer mehr Bäckereien und Cafés überhaupt keine Münzen und Scheine mehr annehmen, fühlen sich diese Menschen schlicht aus dem normalen Alltag ausgeschlossen.',
                marks: [
                  ['Wenn immer mehr Bäckereien und Cafés überhaupt keine Münzen und Scheine mehr annehmen, fühlen sich diese Menschen schlicht aus dem normalen Alltag ausgeschlossen.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Henrik Lindholm',
                gender: 'male',
                de: 'Genau deshalb sollten wir die Debatte gar nicht als „Entweder-oder“ führen. Die beste und fairste Lösung für unsere ganze Gesellschaft ist echte Wahlfreiheit: Digitale Zahlungsmittel sollten modern und datensparsam werden, aber das Bargeld muss als gleichberechtigtes Zahlungsmittel dauerhaft erhalten bleiben.',
                marks: [
                  ['Die beste und fairste Lösung für unsere ganze Gesellschaft ist echte Wahlfreiheit:', 'answer'],
                  ['das Bargeld muss als gleichberechtigtes Zahlungsmittel dauerhaft erhalten bleiben.', 'answer'],
                ],
              },
              {
                speaker: 'Sandra Hofstetter',
                gender: 'female',
                de: 'Das unterschreibe ich sofort! Bei uns im Laden wird deshalb auch in Zukunft beides willkommen sein – ob jemand das Handy zückt oder passend in Münzen zahlt.',
                marks: [
                  ['auch in Zukunft beides willkommen sein', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Brandt)',
                gender: 'male',
                de: 'Ein versöhnliches Schlusswort! Ganz herzlichen Dank an Sandra Hofstetter und Professor Henrik Lindholm für diese spannende Runde. Alle Studienergebnisse verlinken wir wie immer auf unserer Internetseite.',
                marks: [
                  ['Alle Studienergebnisse verlinken wir', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Kartenzahlungen beschleunigen das Kassieren und sparen dem Personal abends Arbeit.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ladenalltag-Zuordnung',
                  en: 'Shop-Owner Experience Match',
                  ne: 'पसलको अनुभव पहिचान',
                },
                evidence: 'geht das kontaktlose Bezahlen mit Karte deutlich schneller als das Suchen nach Kleingeld. Und für mein Team entfällt abends nach Ladenschluss das mühsame Münzenzählen',
                explain: {
                  en: 'Bookshop owner Sandra Hofstetter explains that contactless card payments move queues faster and spare her staff from counting coins after closing.',
                  ne: 'पुस्तक पसलकी सञ्चालक सान्ड्रा होफस्टेट्टर भन्छिन्, कार्डले बिल तिर्न छिटो हुन्छ र बेलुका सिक्का गन्ने झन्झट पनि हट्छ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Elektronische Zahlungen lassen genaue Rückschlüsse auf das persönliche Leben zu.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Datenschutz-Argument',
                  en: 'Privacy-Expert Attribution',
                  ne: 'गोपनीयता विज्ञको भनाइ पहिचान',
                },
                evidence: 'Jede elektronische Zahlung hinterlässt eine genaue digitale Spur. Über Monate hinweg verraten solche Einkaufsdaten erstaunlich viel über unsere persönlichen Gewohnheiten, unsere Gesundheit oder unsere Aufenthaltsorte.',
                explain: {
                  en: 'Privacy specialist Prof. Dr. Henrik Lindholm warns that electronic payment trails reveal habits, health, and locations over time.',
                  ne: 'डेटा गोपनीयता विज्ञ प्रोफेसर हेनरिक लिन्डहोमले डिजिटल भुक्तानीको रेकर्डले मानिसको बानी, स्वास्थ्य र आवतजावत थाहा हुन्छ भन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Bei Einkäufen unter zwanzig Euro zahlen noch sehr viele Menschen mit Bargeld.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Studien-Falle',
                  en: 'Host-Study Attribution',
                  ne: 'सञ्चालकले उद्धृत गरेको अध्ययन',
                },
                evidence: 'Laut einer neuen Untersuchung der Bundesbank greift fast die Hälfte der Menschen bei Einkäufen unter zwanzig Euro nach wie vor zu Scheinen und Münzen.',
                explain: {
                  en: 'Don’t overlook the host: Moderator Tobias Brandt introduces the Bundesbank study about purchases under 20 Euro.',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्: २० युरोभन्दा कमको किनमेलमा अझै झन्डै आधाले नगद नै चलाउँछन् भन्ने तथ्याङ्क टोबियास ब्रान्टले सुनाएका हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Bei sehr kleinen Einkäufen belasten Kartengebühren die Einnahmen kleiner Geschäfte.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Händler-Kosten-Argument',
                  en: 'Merchant-Fee Attribution',
                  ne: 'व्यापारीको शुल्क तर्क पहिचान',
                },
                evidence: 'Wenn jemand morgens nur eine einzelne Brezel oder eine Postkarte kauft, fressen die Gebühren der Kartenanbieter bei kleinen Läden manchmal einen spürbaren Teil unseres knappen Gewinns auf.',
                explain: {
                  en: 'Sandra Hofstetter points out that card-provider fees noticeably eat into tight profits on tiny items like a single pretzel or postcard.',
                  ne: 'सान्ड्रा होफस्टेट्टरका अनुसार एउटा सानो खानेकुरा वा पोस्टकार्डमा कार्ड सेवाको शुल्कले साना पसलको नाफा घटाइदिन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Bei einem Strom- oder Technikausfall sind rein bargeldlose Läden handlungsunfähig.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausfall-Risiko-Zuordnung',
                  en: 'Outage-Risk Attribution',
                  ne: 'प्रविधि बिग्रने जोखिमको पहिचान',
                },
                evidence: 'wenn eine Softwarestörung landesweit tausende Kartenterminals lahmlegt oder irgendwo der Strom ausfällt. Ohne Bargeld in der Kasse steht ein Geschäft in so einem Moment plötzlich komplett still.',
                explain: {
                  en: 'Prof. Dr. Henrik Lindholm stresses outage resilience: without cash, software or power failures bring a shop to a complete standstill.',
                  ne: 'सफ्टवेयर बिग्रँदा वा बत्ती जाँदा नगदबिना पसल पूरै ठप्प हुन्छ भन्ने कुरा प्रोफेसर लिन्डहोमले उठाउँछन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Beim Bezahlen mit dem Handy verliert man leichter den Überblick über seine Ausgaben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Einwurf-Falle',
                  en: 'Host-Observation Trap',
                  ne: 'सञ्चालकको टिप्पणी पहिचान',
                },
                evidence: 'Wer überall nur kurz das Handy an das Lesegerät hält, verliert deutlich leichter das Gefühl dafür, wie viel Geld in einer Woche wirklich weg ist',
                explain: {
                  en: 'Moderator Tobias Brandt raises this observation from talking with young people; Hofstetter only agrees briefly before moving to older customers.',
                  ne: 'फोन ट्याप गरेर तिर्दा कति खर्च भयो भन्ने हेक्का हराउँछ भन्ने अवलोकन सञ्चालक टोबियास ब्रान्टले राखेका हुन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Ohne Bargeld werden ältere Menschen ohne Smartphone leicht aus dem Alltag ausgeschlossen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Soziales-Argument-Match',
                  en: 'Social-Inclusion Attribution',
                  ne: 'सामाजिक समावेशिताको तर्क',
                },
                evidence: 'Viele unserer älteren Stammkundinnen und Stammkunden besitzen weder ein modernes Smartphone noch Online-Banking. Wenn immer mehr Bäckereien und Cafés überhaupt keine Münzen und Scheine mehr annehmen, fühlen sich diese Menschen schlicht aus dem normalen Alltag ausgeschlossen.',
                explain: {
                  en: 'Sandra Hofstetter raises concern for her older regular customers who have no smartphone or online banking and feel shut out when cash is refused.',
                  ne: 'स्मार्टफोन वा अनलाइन बैंकिङ नभएका पाका नियमित ग्राहक दैनिक जीवनबाट बाहिरिन्छन् भनेर सान्ड्रा होफस्टेट्टर चिन्ता व्यक्त गर्छिन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Beide Zahlungsarten sollten langfristig gleichberechtigt nebeneinander bestehen bleiben.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Brandt' },
                  { key: 'b', label: 'b', text: 'Sandra Hofstetter' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Henrik Lindholm' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Fazit-Sprecher-Falle',
                  en: 'Conclusion-Speaker Check',
                  ne: 'निष्कर्ष राख्ने व्यक्ति पहिचान',
                },
                evidence: 'Die beste und fairste Lösung für unsere ganze Gesellschaft ist echte Wahlfreiheit: Digitale Zahlungsmittel sollten modern und datensparsam werden, aber das Bargeld muss als gleichberechtigtes Zahlungsmittel dauerhaft erhalten bleiben.',
                explain: {
                  en: 'Prof. Dr. Henrik Lindholm formulates the main conclusion about true freedom of choice ("echte Wahlfreiheit") with both methods remaining equal; Hofstetter then endorses it.',
                  ne: 'डिजिटल र नगद दुवै बराबरी रूपमा रहनुपर्छ भन्ने मुख्य निष्कर्ष प्रोफेसर लिन्डहोमले प्रस्तुत गरेका हुन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über einen dreißigtägigen Versuch ohne Smartphone. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Fabian hat dreißig Tage lang auf die Nutzung seines Smartphones verzichtet.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'digitalpause-tagebuch.de/dreissig-tage-ohne-smartphone',
            subhead: 'Von Fabian Mertens · 18. April · Kategorie: Digitales Leben & Selbstversuch',
            paragraphs: [
              {
                de: 'Hallo zusammen! Heute endet mein verrücktestes Alltagsprojekt dieses Jahres: dreißig volle Tage ohne mein Smartphone. Manche Kollegen im Büro vermuteten zunächst, unsere Firma hätte private Handys am Arbeitsplatz verboten. Das stimmt gar nicht – der Auslöser war allein mein eigener Bildschirmzeit-Bericht an einem verregneten Sonntagabend: Fast fünf Stunden täglich starrte ich im Durchschnitt auf den kleinen Bildschirm und griff selbst beim Abendessen mit Freunden automatisch nach dem Gerät.',
                marks: [
                  ['unsere Firma hätte private Handys am Arbeitsplatz verboten. Das stimmt gar nicht', 'answer'],
                  ['mein eigener Bildschirmzeit-Bericht', 'clue'],
                ],
              },
              {
                de: 'Ganz unerreichbar wollte ich natürlich trotzdem nicht sein, schließlich wohnen meine Eltern zwei Stunden entfernt. Deshalb schloss ich mein Smartphone komplett ausgeschaltet in meine Schreibtischschublade ein und steckte meine SIM-Karte in ein schlichtes altes Tastentelefon meiner Mutter. Damit konnte ich jederzeit telefonieren und kurze Textnachrichten empfangen, aber es gab weder Internet noch soziale Netzwerke oder bunte Mitteilungszeichen.',
                marks: [
                  ['schloss ich mein Smartphone komplett ausgeschaltet in meine Schreibtischschublade ein', 'clue'],
                  ['steckte meine SIM-Karte in ein schlichtes altes Tastentelefon meiner Mutter. Damit konnte ich jederzeit telefonieren und kurze Textnachrichten empfangen', 'answer'],
                ],
              },
              {
                de: 'Ehrlich gesagt hatte ich mir den Start viel harmloser vorgestellt. Die ersten fünf Tage fühlten sich erstaunlich zäh an: An der Bushaltestelle im Regen fehlte mir plötzlich die Live-Fahrplan-App, an roten Ampeln griff meine Hand reflexartig in die leere Jackentasche, und abends auf dem Sofa überfiel mich eine komische Unruhe, als würde ich in den Gruppenchats etwas enorm Wichtiges verpassen.',
                marks: [
                  ['hatte ich mir den Start viel harmloser vorgestellt', 'trap'],
                  ['Die ersten fünf Tage fühlten sich erstaunlich zäh an', 'answer'],
                  ['griff meine Hand reflexartig in die leere Jackentasche', 'clue'],
                ],
              },
              {
                de: 'Doch ab der zweiten Woche drehte sich das Gefühl komplett. Weil kein helles Display mehr neben meinem Kopfkissen lag und ich abends nicht noch eine Stunde lang kurze Videos ansah, schlief ich deutlich schneller und tiefer ein. Stattdessen lag plötzlich wieder ein gedruckter Roman auf meinem Nachttisch – in nur drei Wochen habe ich tatsächlich zwei dicke Bücher beendet, die seit einem Jahr ungelesen im Regal standen.',
                marks: [
                  ['ab der zweiten Woche drehte sich das Gefühl komplett.', 'clue'],
                  ['schlief ich deutlich schneller und tiefer ein', 'answer'],
                  ['in nur drei Wochen habe ich tatsächlich zwei dicke Bücher beendet', 'answer'],
                ],
              },
              {
                de: 'Vor dem Experiment hatte ich am meisten Sorge, dass der Verzicht mir im Job echte Probleme bereiten könnte, weil wir für unsere Firmen-Anmeldung eine Bestätigung brauchen. Unser freundlicher IT-Kollege lieh mir dafür aber unkompliziert einen kleinen Sicherheits-Schlüsselanhänger, und E-Mails bearbeite ich ohnehin am Bürocomputer. Am Ende lief mein Arbeitsalltag sogar ruhiger und konzentrierter als sonst.',
                marks: [
                  ['hatte ich am meisten Sorge, dass der Verzicht mir im Job echte Probleme bereiten könnte', 'trap'],
                  ['Am Ende lief mein Arbeitsalltag sogar ruhiger und konzentrierter als sonst.', 'answer'],
                ],
              },
              {
                de: 'Morgen hole ich mein Smartphone natürlich wieder aus der Schublade, denn für Zugtickets, Navigation und Online-Banking bleibt es einfach unschlagbar praktisch. Zurück in meine alten Gewohnheiten will ich aber nicht mehr: Ich habe bereits alle Push-Benachrichtigungen deaktiviert, zwei zeitfressende Video-Apps endgültig gelöscht und mir einen klassischen Wecker gekauft, damit das Telefon nachts dauerhaft im Flur bleibt.',
                marks: [
                  ['hole ich mein Smartphone natürlich wieder aus der Schublade', 'answer'],
                  ['alle Push-Benachrichtigungen deaktiviert, zwei zeitfressende Video-Apps endgültig gelöscht', 'answer'],
                  ['damit das Telefon nachts dauerhaft im Flur bleibt.', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Fabian begann das Experiment, weil sein Arbeitgeber private Smartphones am Arbeitsplatz verboten hat.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Vermutungs-vs.-Grund-Falle',
              en: 'Colleague-Guess vs. Real-Reason Trap',
              ne: 'अरूको अनुमान र वास्तविक कारणको जाल',
            },
            evidence: 'Manche Kollegen im Büro vermuteten zunächst, unsere Firma hätte private Handys am Arbeitsplatz verboten. Das stimmt gar nicht',
            explain: {
              en: 'That was only what colleagues guessed; Fabian explicitly rejects it ("Das stimmt gar nicht") — he started the break after seeing his own 5-hour daily screen-time report.',
              ne: 'त्यो त सहकर्मीहरूको अनुमान मात्र थियो ("Das stimmt gar nicht"); वास्तवमा दिनको करिब ५ घण्टा स्क्रिन हेरेको रिपोर्ट देखेपछि उनले आफैँ यो प्रयोग थालेका हुन्।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Während der dreißig Tage konnte man Fabian über ein einfaches Tastentelefon anrufen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ausweich-Lösung-Match',
              en: 'Fallback-Device Match',
              ne: 'वैकल्पिक फोन मिलान',
            },
            evidence: 'steckte meine SIM-Karte in ein schlichtes altes Tastentelefon meiner Mutter. Damit konnte ich jederzeit telefonieren und kurze Textnachrichten empfangen',
            explain: {
              en: 'He moved his SIM card into his mother’s old button phone so he could still take calls and basic texts at any time.',
              ne: 'उनले आमाको पुरानो किप्याड फोनमा सिम हाले, जसबाट जुनसुकै बेला फोन उठाउन र साधारण मेसेज पाउन सकिन्थ्यो।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'In den ersten Tagen fiel es Fabian sofort leicht, auf sein Smartphone zu verzichten.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Erwartung-vs.-Realität-Falle',
              en: 'Expectation vs. Reality Trap',
              ne: 'सोचाइ र वास्तविकताको जाल',
            },
            evidence: 'Die ersten fünf Tage fühlten sich erstaunlich zäh an',
            explain: {
              en: 'He had expected an easier start, but the first five days felt surprisingly tough ("erstaunlich zäh"), with restlessness and reflexively reaching for his empty pocket.',
              ne: 'उनले सजिलो होला सोचेका थिए, तर सुरुका पाँच दिन निकै कठिन ("erstaunlich zäh") भए र छटपटी लाग्यो।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Ab der zweiten Woche verbesserte sich Fabians Schlaf und er las wieder mehr gedruckte Bücher.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Wendepunkt-Bestätigung',
              en: 'Turning-Point Match',
              ne: 'सकारात्मक परिवर्तनको मिलान',
            },
            evidence: 'schlief ich deutlich schneller und tiefer ein. Stattdessen lag plötzlich wieder ein gedruckter Roman auf meinem Nachttisch – in nur drei Wochen habe ich tatsächlich zwei dicke Bücher beendet',
            explain: {
              en: 'From week two onward he fell asleep faster and deeper without late screen scrolling, and finished two thick print novels in three weeks.',
              ne: 'दोस्रो हप्तादेखि उनलाई छिटो र गहिरो निद्रा लाग्न थाल्यो र तीन हप्तामै दुईवटा मोटा किताब पढिसके।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Ohne Smartphone hatte Fabian im Büro große Schwierigkeiten bei seiner täglichen Arbeit.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Sorge-vs.-Ergebnis-Falle',
              en: 'Worry vs. Outcome Trap',
              ne: 'सुरुको चिन्ता र वास्तविक नतिजाको जाल',
            },
            evidence: 'Am Ende lief mein Arbeitsalltag sogar ruhiger und konzentrierter als sonst.',
            explain: {
              en: 'He worried beforehand about work login, but IT gave him a small hardware key and his workday actually ran calmer and more focused than usual.',
              ne: 'सुरुमा उनलाई चिन्ता मात्र लागेको थियो; IT सहकर्मीले सानो सुरक्षा साँचो दिएपछि अफिसको काम झन् शान्त र एकाग्र भएर चल्यो।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Nach dem Experiment will Fabian das Smartphone wieder benutzen, aber mit klaren Grenzen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Zukunftsplan-Match',
              en: 'New-Rules Match',
              ne: 'नयाँ नियमसहित प्रयोगको मिलान',
            },
            evidence: 'Morgen hole ich mein Smartphone natürlich wieder aus der Schublade ... Ich habe bereits alle Push-Benachrichtigungen deaktiviert, zwei zeitfressende Video-Apps endgültig gelöscht und mir einen klassischen Wecker gekauft, damit das Telefon nachts dauerhaft im Flur bleibt.',
            explain: {
              en: 'He takes his phone back out for tickets, maps, and banking, but sets strict new rules: no push alerts, two video apps deleted, and no phone in the bedroom overnight.',
              ne: 'उनी टिकट र बैंकिङका लागि फोन फेरि चलाउँछन्, तर नोटिफिकेसन बन्द गर्ने, भिडियो एप हटाउने र राति कोठाबाहिर राख्ने कडा नियम बनाएका छन्।',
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
          prompt: 'Worum geht es im ersten Presseartikel vor allem?',
          options: [
            { key: 'a', text: 'Um betrügerische Online-Shops und wie Käufer sie erkennen.' },
            { key: 'b', text: 'Um neue Lieferdrohnen für große Versandhäuser.' },
            { key: 'c', text: 'Um die Schließung kleiner Fachgeschäfte in Innenstädten.' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Schnäppchen mit Haken – Wie Fake-Shops im Internet immer professioneller werden',
            subhead: 'Rheinische Verbraucherschau · Digitaler Handel & Sicherheit',
            paragraphs: [
              {
                de: 'Wer im Internet nach neuen Laufschuhen, Kaffeemaschinen oder Fahrradzubehör sucht, stößt oft auf Angebote, die deutlich günstiger sind als bei bekannten Händlern. Noch vor wenigen Jahren verrieten sich betrügerische Webseiten – sogenannte Fake-Shops – meist sofort durch holprige Übersetzungen und zahlreiche Rechtschreibfehler. Heute nutzen organisierte Betrüger moderne KI-Textprogramme und kopieren Design, Produktfotos und sogar ganze Kundenbewertungen echter Marken-Shops so überzeugend, dass viele Käuferinnen und Käufer den Schwindel kaum noch auf den ersten Blick bemerken.',
                marks: [
                  ['Noch vor wenigen Jahren verrieten sich betrügerische Webseiten – sogenannte Fake-Shops – meist sofort durch holprige Übersetzungen und zahlreiche Rechtschreibfehler.', 'trap'],
                  ['kopieren Design, Produktfotos und sogar ganze Kundenbewertungen echter Marken-Shops so überzeugend, dass viele Käuferinnen und Käufer den Schwindel kaum noch auf den ersten Blick bemerken.', 'answer'],
                ],
              },
              {
                de: 'Ein besonders zuverlässiges Warnsignal zeigt sich jedoch fast immer erst im letzten Schritt an der virtuellen Kasse. Auf der Startseite werben viele Fake-Shops zwar mit bunten Logos für Rechnungskauf, Lastschrift oder bekannte Bezahldienste. Sobald Kundinnen aber tatsächlich bezahlen möchten, funktionieren diese Optionen angeblich wegen einer technischen Störung nicht mehr, und als einziger Weg bleibt die sofortige Vorkasse per Banküberweisung übrig – Geld, das nach dem Absenden kaum noch zurückzuholen ist.',
                marks: [
                  ['werben viele Fake-Shops zwar mit bunten Logos für Rechnungskauf, Lastschrift', 'trap'],
                  ['als einziger Weg bleibt die sofortige Vorkasse per Banküberweisung übrig', 'answer'],
                ],
              },
              {
                de: 'Verbraucherschützer warnen davor, sich durch angebliche Kunden-Hotlines auf der Seite beruhigen zu lassen oder kleine Testbeträge zu überweisen, da auch Telefonnummern und Adressen im Impressum oft frei erfunden oder von harmlosen Firmen gestohlen sind. Stattdessen raten Expertinnen dazu, jede unbekannte Internetadresse vor dem Kauf im kostenlosen „Fake-Shop-Finder“ der Verbraucherzentrale zu prüfen und das Impressum genau zu kontrollieren.',
                marks: [
                  ['warnen davor, sich durch angebliche Kunden-Hotlines auf der Seite beruhigen zu lassen oder kleine Testbeträge zu überweisen', 'trap'],
                  ['jede unbekannte Internetadresse vor dem Kauf im kostenlosen „Fake-Shop-Finder“ der Verbraucherzentrale zu prüfen und das Impressum genau zu kontrollieren.', 'answer'],
                ],
              },
              {
                de: 'Wer dennoch einmal auf einen Fake-Shop hereingefallen ist, sollte nicht aus Scham schweigen, sondern sofort handeln: Screenshots von der Bestellseite sichern, unverzüglich die eigene Bank kontaktieren und bei der Polizei Anzeige erstatten. Nur durch schnelle Meldungen können verdächtige Webseiten rasch gesperrt und weitere Käufer geschützt werden.',
                marks: [
                  ['sofort handeln: Screenshots von der Bestellseite sichern', 'clue'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Tablet und Tafel im Team – Was eine Gesamtschule in Bremen aus drei Jahren digitalem Unterricht gelernt hat',
            subhead: 'Nordsee-Bildungsjournal · Schule & Medienkompetenz',
            paragraphs: [
              {
                de: 'Als die Gesamtschule Weserblick in Bremen vor drei Jahren alle Klassen ab der siebten Jahrgangsstufe mit Leih-Tablets ausstattete, waren die Reaktionen gespalten. Viele Eltern befürchteten, dass klassische Papierhefte komplett verschwinden würden und die Jugendlichen im Unterricht heimlich spielen statt lernen. Andere hofften auf eine schnelle Lösung für jedes Lernproblem.',
                marks: [
                  ['alle Klassen ab der siebten Jahrgangsstufe mit Leih-Tablets ausstattete', 'clue'],
                  ['dass klassische Papierhefte komplett verschwinden würden', 'trap'],
                ],
              },
              {
                de: 'Die Bilanz nach drei Schuljahren fällt differenziert und ermutigend aus. Die Schule hat Papier und Stift keineswegs abgeschafft, sondern verbindet beide Welten gezielt miteinander: Merksätze, Grammatik und längere Notizen schreiben die Schülerinnen und Schüler weiterhin mit der Hand ins Heft, weil sie sich Inhalte so besser einprägen. Das Tablet kommt immer dann zum Einsatz, wenn es echten Mehrwert bietet – etwa bei interaktiven Physik-Simulationen oder persönlichen Sprachaufnahmen im Englisch- und Deutschunterricht.',
                marks: [
                  ['hat Papier und Stift keineswegs abgeschafft, sondern verbindet beide Welten gezielt miteinander:', 'answer'],
                  ['weiterhin mit der Hand ins Heft', 'clue'],
                  ['Das Tablet kommt immer dann zum Einsatz, wenn es echten Mehrwert bietet', 'clue'],
                ],
              },
              {
                de: 'Ein Herzstück des Bremer Konzepts ist zudem eine neue, verpflichtende Wochenstunde „Medienkompetenz“ für alle achten Klassen. Dort basteln Jugendliche weder eigene Social-Media-Kanäle noch reparieren sie kaputte Bildschirme, sondern trainieren Schritt für Schritt, wie man zweifelhafte Online-Nachrichten an Originalquellen überprüft und künstlich erzeugte KI-Bilder entlarvt.',
                marks: [
                  ['weder eigene Social-Media-Kanäle noch reparieren sie kaputte Bildschirme', 'trap'],
                  ['wie man zweifelhafte Online-Nachrichten an Originalquellen überprüft und künstlich erzeugte KI-Bilder entlarvt.', 'answer'],
                ],
              },
              {
                de: 'Schulleiterin Katrin Niemann verschweigt jedoch nicht, was das Kollegium am meisten Kraft gekostet hat: Nicht die Kinder oder die Eltern bereiteten die größten Sorgen, sondern die dauerhafte technische Wartung von hunderten Geräten sowie fehlende Zeit für regelmäßige Fortbildungen der Lehrkräfte. „Gute Geräte zu kaufen dauert einen Tag“, sagt Niemann, „aber sie pädagogisch sinnvoll im Alltag zu begleiten, ist eine Daueraufgabe.“',
                marks: [
                  ['Nicht die Kinder oder die Eltern bereiteten die größten Sorgen', 'trap'],
                  ['sondern die dauerhafte technische Wartung von hunderten Geräten sowie fehlende Zeit für regelmäßige Fortbildungen der Lehrkräfte.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Warum sind Fake-Shops laut Text 1 heute schwerer zu erkennen als früher?',
            options: [
              { key: 'a', label: 'a', text: 'Weil sie heute viel mehr offensichtliche Rechtschreibfehler enthalten.' },
              { key: 'b', label: 'b', text: 'Weil sie echte Händlerseiten, Fotos und Bewertungen täuschend echt kopieren.' },
              { key: 'c', label: 'c', text: 'Weil sie ausschließlich teure Markenprodukte von bekannten Versandhäusern verkaufen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Früher-vs.-Heute-Falle',
              en: 'Past vs. Present Trap',
              ne: 'पहिले र अहिलेको अवस्था साट्ने जाल',
            },
            evidence: 'kopieren Design, Produktfotos und sogar ganze Kundenbewertungen echter Marken-Shops so überzeugend, dass viele Käuferinnen und Käufer den Schwindel kaum noch auf den ersten Blick bemerken.',
            explain: {
              en: 'Spelling errors used to give fake shops away years ago; today scammers use AI text tools and copy layouts, product photos, and reviews convincingly.',
              ne: 'पहिले हिज्जे गल्तीले नै नक्कली पसल चिनिन्थ्यो; आजकाल AI प्रयोग गरेर असली साइटको डिजाइन, फोटो र रिभ्यु जस्ताको तस्तै नक्कल गरिन्छ।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was passiert laut Text 1 häufig im letzten Schritt an der Kasse eines Fake-Shops?',
            options: [
              { key: 'a', label: 'a', text: 'Man darf die Ware ausschließlich auf Rechnung nach Lieferung bezahlen.' },
              { key: 'b', label: 'b', text: 'Die Bestellung wird nur per Nachnahme an der Haustür akzeptiert.' },
              { key: 'c', label: 'c', text: 'Trotz vieler angezeigter Logos funktioniert am Ende nur die Überweisung per Vorkasse.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Startseite-vs.-Kasse-Falle',
              en: 'Homepage-Logos vs. Checkout Trap',
              ne: 'होमपेजको लोगो र अन्तिम भुक्तानीको जाल',
            },
            evidence: 'Auf der Startseite werben viele Fake-Shops zwar mit bunten Logos für Rechnungskauf, Lastschrift oder bekannte Bezahldienste. Sobald Kundinnen aber tatsächlich bezahlen möchten, funktionieren diese Optionen angeblich wegen einer technischen Störung nicht mehr, und als einziger Weg bleibt die sofortige Vorkasse per Banküberweisung übrig',
            explain: {
              en: 'Fake shops display logos for invoice and direct debit on the homepage, yet at checkout only advance bank transfer ("Vorkasse per Banküberweisung") remains.',
              ne: 'होमपेजमा धेरै विकल्पका लोगो देखाइए पनि अन्तिम भुक्तानीमा अग्रिम बैंक ट्रान्सफर ("Vorkasse") मात्र बाँकी रहन्छ।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Was empfehlen Verbraucherschützer vor dem Einkauf bei einem unbekannten Online-Shop?',
            options: [
              { key: 'a', label: 'a', text: 'Die Internetadresse mit einem kostenlosen Prüfwerkzeug und das Impressum zu kontrollieren.' },
              { key: 'b', label: 'b', text: 'Zuerst zur Sicherheit einen kleinen Testbetrag auf das Händlerkonto zu überweisen.' },
              { key: 'c', label: 'c', text: 'Bei der auf der Webseite genannten Telefonnummer anzurufen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Warnung-vs.-Empfehlung-Falle',
              en: 'Warning vs. Advice Trap',
              ne: 'चेतावनी र सुझाव साट्ने जाल',
            },
            evidence: 'jede unbekannte Internetadresse vor dem Kauf im kostenlosen „Fake-Shop-Finder“ der Verbraucherzentrale zu prüfen und das Impressum genau zu kontrollieren.',
            explain: {
              en: 'Experts warn against relying on hotlines or test transfers, and recommend checking the URL in the free "Fake-Shop-Finder" and inspecting the legal notice ("Impressum").',
              ne: 'हटलाइनमा कल नगर्न र सानो रकम टेस्ट नगर्न चेतावनी दिँदै निःशुल्क "Fake-Shop-Finder" र Impressum जाँच्न सल्लाह दिइएको छ।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Wie nutzt die Bremer Gesamtschule Tablets und Papier heute im Unterricht?',
            options: [
              { key: 'a', label: 'a', text: 'Sie hat alle Papierhefte vollständig durch digitale Geräte ersetzt.' },
              { key: 'b', label: 'b', text: 'Sie erlaubt Tablets ausschließlich im Fach Informatik.' },
              { key: 'c', label: 'c', text: 'Sie kombiniert handschriftliche Notizen im Heft gezielt mit digitalen Übungen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Entweder-Oder-Falle',
              en: 'All-or-Nothing Trap',
              ne: 'एउटा मात्र छान्ने भ्रमको जाल',
            },
            evidence: 'Die Schule hat Papier und Stift keineswegs abgeschafft, sondern verbindet beide Welten gezielt miteinander: Merksätze, Grammatik und längere Notizen schreiben die Schülerinnen und Schüler weiterhin mit der Hand ins Heft',
            explain: {
              en: 'Parents feared paper would vanish, yet the school kept handwritten notes for memory while using tablets for physics simulations and language recordings.',
              ne: 'स्कुलले कापी-कलम हटाएको छैन, बरु सम्झिनका लागि हातैले लेख्ने र भौतिकशास्त्र वा भाषा अभ्यासमा ट्याब्लेट चलाउने दुवै तरिका जोडेको छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Was üben die Achtklässler in der verpflichtenden Medienstunde?',
            options: [
              { key: 'a', label: 'a', text: 'Wie man Online-Nachrichten an Quellen überprüft und KI-Bilder erkennt.' },
              { key: 'b', label: 'b', text: 'Wie man einen erfolgreichen eigenen Kanal in sozialen Netzwerken aufbaut.' },
              { key: 'c', label: 'c', text: 'Wie man defekte Tablet-Bildschirme selbstständig repariert.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Weder-Noch-Falle',
              en: 'Neither-Nor Distractor Trap',
              ne: '"न त … न त" बाट काटिएको विकल्प',
            },
            evidence: 'wie man zweifelhafte Online-Nachrichten an Originalquellen überprüft und künstlich erzeugte KI-Bilder entlarvt.',
            explain: {
              en: 'Option a matches checking doubtful online news against original sources and spotting AI-generated images. Social-media channels and screen repair are explicitly ruled out.',
              ne: 'कक्षा ८ का विद्यार्थीले शङ्कास्पद समाचारको मूल स्रोत जाँच्न र AI बाट बनेका फोटो चिन्न सिक्छन्।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Was ist laut der Schulleiterin nach drei Jahren die größte Herausforderung?',
            options: [
              { key: 'a', label: 'a', text: 'Dass sich die Jugendlichen weigern, mit den Leihgeräten zu arbeiten.' },
              { key: 'b', label: 'b', text: 'Die laufende technische Betreuung der Geräte und regelmäßige Fortbildungen fürs Team.' },
              { key: 'c', label: 'c', text: 'Dass Eltern die Kosten für die Anschaffung der ersten Tablets nicht tragen wollen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-Sondern-Falle',
              en: 'Not-X-But-Y Trap',
              ne: '"यो होइन, बरु त्यो" संरचनाको जाल',
            },
            evidence: 'sondern die dauerhafte technische Wartung von hunderten Geräten sowie fehlende Zeit für regelmäßige Fortbildungen der Lehrkräfte.',
            explain: {
              en: 'Principal Katrin Niemann explicitly says students and parents were not the main problem; ongoing technical maintenance of hundreds of devices and teacher training time are.',
              ne: 'प्रधानाध्यापकका अनुसार मुख्य चुनौती विद्यार्थी वा अभिभावक होइन, सयौँ उपकरणको नियमित मर्मत र शिक्षक तालिमको समय अभाव हो।',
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
          prompt: 'Ihr Nachbar sucht am Samstag eine kostenlose Hilfe, um seinen alten Drucker wieder zu reparieren.',
          answer: 'e',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Digitalkurse, Datenschutz & Medienkompetenz',
            cards: [
              {
                key: 'a',
                title: 'Volkshochschule Nord – Passwortschutz & sicheres Online-Banking',
                de: 'Schützen Sie Ihr Konto vor Betrug! An zwei Dienstagabenden (18:30–20:30 Uhr) zeigen wir Schritt für Schritt, wie Passwortmanager funktionieren, wie man Zwei-Faktor-Apps einrichtet und Phishing-E-Mails sofort entlarvt. Kleine Gruppe, 28 Euro.',
                marks: [
                  ['zwei Dienstagabenden (18:30–20:30 Uhr)', 'answer'],
                  ['Passwortmanager funktionieren', 'clue'],
                  ['Phishing-E-Mails sofort entlarvt', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'SeniorenNetz „KlickSicher“ – Smartphone-Grundkurs im ruhigen Tempo',
                de: 'Speziell für Menschen ab 60 Jahren ohne Vorkenntnisse! Mittwochs und freitags vormittags (9:30–11:30 Uhr) üben wir ganz entspannt große Schriftarten, Familiennachrichten, digitale Fahrkarten und Arzttermine. Kaffee und geduldige Einzelhilfe inklusive.',
                marks: [
                  ['Menschen ab 60 Jahren ohne Vorkenntnisse', 'answer'],
                  ['ganz entspannt große Schriftarten, Familiennachrichten, digitale Fahrkarten', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Medienwerkstatt Jugend – Fake News & KI-Bilder durchschauen',
                de: 'Kostenloses Herbstferien-Camp für Jugendliche von 13 bis 17 Jahren (Montag bis Donnerstag, 10:00–14:00 Uhr). Ihr testet selbst, wie KI-Videos entstehen, prüft virale Posts aus sozialen Netzwerken und lernt Tricks der Faktenchecker kennen.',
                marks: [
                  ['Kostenloses Herbstferien-Camp für Jugendliche von 13 bis 17 Jahren', 'answer'],
                  ['wie KI-Videos entstehen, prüft virale Posts aus sozialen Netzwerken', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'IT-Akademie Rhein – KI-Textwerkzeuge im Büro professionell einsetzen',
                de: 'Kompaktes Tagesseminar am Mittwoch (9:00–16:30 Uhr) für Angestellte in Verwaltung und Büro. Strukturierte Protokolle erstellen, Datenschutzregeln (DSGVO) sicher einhalten und Fehler in KI-Texten finden. Offizielles Teilnahmezertifikat.',
                marks: [
                  ['Tagesseminar am Mittwoch (9:00–16:30 Uhr)', 'trap'],
                  ['Angestellte in Verwaltung und Büro', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Repair-Café „Platine & Kabel“ – Kostenlose Technik-Hilfe am Samstag',
                de: 'Wegwerfen war gestern! Jeden Samstag von 11:00 bis 15:00 Uhr reparieren ehrenamtliche Bastler gemeinsam mit Ihnen alte Drucker, Kabel, Radios und Kaffeemaschinen im Stadtteilhaus. Die Hilfe ist kostenlos, kleine Spenden sind willkommen.',
                marks: [
                  ['Jeden Samstag von 11:00 bis 15:00 Uhr reparieren ehrenamtliche Bastler gemeinsam mit Ihnen alte Drucker', 'clue'],
                ],
              },
              {
                key: 'f',
                title: 'Familienzentrum West – Kindersicherung & Bildschirmzeit richtig einstellen',
                de: 'Elternabend mit Praxis-Übung am Donnerstag (19:00–21:00 Uhr) für Eltern von Grundschulkindern (6–10 Jahre). Wir richten gemeinsam Altersfilter, tägliche Zeitlimits auf Tablets und faire Familienregeln ein. Bitte eigenes Gerät mitbringen.',
                marks: [
                  ['Elternabend mit Praxis-Übung am Donnerstag (19:00–21:00 Uhr) für Eltern von Grundschulkindern', 'answer'],
                  ['Altersfilter, tägliche Zeitlimits auf Tablets', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Datenschutz-Büro „KlarText“ – Schnelle Ersthilfe bei Online-Betrug',
                de: 'Bei einem Fake-Shop bestellt, einen verdächtigen Link angeklickt oder das E-Mail-Konto verloren? Jeden Montagnachmittag (14:00–17:00 Uhr) beraten wir Sie kostenlos persönlich oder telefonisch zu Kontosperrung, Beweissicherung und Polizeianzeige.',
                marks: [
                  ['Bei einem Fake-Shop bestellt', 'answer'],
                  ['beraten wir Sie kostenlos persönlich oder telefonisch zu Kontosperrung, Beweissicherung und Polizeianzeige', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'CodeCampus – Python-Programmierung am Wochenende (Fortgeschrittene)',
                de: 'Samstag und Sonntag (10:00–16:00 Uhr): Automatisierung und Datenauswertung für Teilnehmende mit mindestens einem Jahr praktischer Programmiererfahrung. Wichtiger Hinweis: Wir behandeln keine Grundlagen für Einsteiger.',
                marks: [
                  ['Samstag und Sonntag (10:00–16:00 Uhr)', 'trap'],
                  ['mit mindestens einem Jahr praktischer Programmiererfahrung', 'trap'],
                  ['Wir behandeln keine Grundlagen für Einsteiger.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Bürger-Medienzentrum – Familienfotos sicher in europäischer Cloud ordnen',
                de: 'Tausende alte Bilder auf vollen Festplatten und Handys? Am Freitagnachmittag (15:00–18:00 Uhr) lernen Sie, Fotos übersichtlich zu sortieren, automatisch zu sichern und verschlüsselt auf europäischen Servern zu speichern.',
                marks: [
                  ['Tausende alte Bilder auf vollen Festplatten und Handys?', 'clue'],
                  ['verschlüsselt auf europäischen Servern zu speichern.', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Online-Schule „PixelStart“ – Programmieren für absolute Anfänger',
                de: 'Erste eigene Programme schreiben ganz ohne Vorkenntnisse! Vierwöchiger Live-Online-Kurs von Montag bis Freitag jeweils vormittags (9:00–12:00 Uhr) mit persönlicher Betreuung. Keine Abend- oder Wochenendtermine verfügbar.',
                marks: [
                  ['ganz ohne Vorkenntnisse', 'trap'],
                  ['Montag bis Freitag jeweils vormittags (9:00–12:00 Uhr)', 'trap'],
                  ['Keine Abend- oder Wochenendtermine verfügbar.', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Ihre 68-jährige Großmutter hat ihr erstes Smartphone bekommen und möchte in ruhigem Tempo lernen, wie sie Nachrichten schreibt und Fahrkarten bucht.',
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
              de: 'Zielgruppen-Volltreffer',
              en: 'Senior-Course Match',
              ne: 'लक्षित उमेर र विषय मिलान',
            },
            evidence: 'Speziell für Menschen ab 60 Jahren ohne Vorkenntnisse! Mittwochs und freitags vormittags (9:30–11:30 Uhr) üben wir ganz entspannt große Schriftarten, Familiennachrichten, digitale Fahrkarten und Arzttermine.',
            explain: {
              en: 'Ad b is designed specifically for beginners aged 60+ at a calm pace, covering family messages and digital transit tickets.',
              ne: 'विज्ञापन b ६० वर्षमाथिका सुरुवाती प्रयोगकर्ताका लागि आरामदायी गतिमा मेसेज र डिजिटल टिकट सिकाउने कोर्स हो।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihre Schwester hat zwei Grundschulkinder und sucht einen Abendkurs für Eltern, um Altersfilter und Zeitlimits auf dem Familientablet einzurichten.',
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
              de: 'Dreifach-Kriterien-Match',
              en: 'Parent-Controls Match',
              ne: 'अभिभावक कोर्स मिलान',
            },
            evidence: 'Elternabend mit Praxis-Übung am Donnerstag (19:00–21:00 Uhr) für Eltern von Grundschulkindern (6–10 Jahre). Wir richten gemeinsam Altersfilter, tägliche Zeitlimits auf Tablets und faire Familienregeln ein.',
            explain: {
              en: 'Ad f offers a Thursday evening practical workshop for parents of primary-school children on setting age filters and daily tablet limits.',
              ne: 'विज्ञापन f प्राथमिक स्कुलका बालबालिकाका अभिभावकका लागि बिहीबार साँझ ट्याब्लेटमा उमेर फिल्टर र समय सीमा मिलाउने कोर्स हो।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihr Bekannter arbeitet Vollzeit von Montag bis Freitag (8 bis 17 Uhr) und möchte am Wochenende als absoluter Anfänger ohne Vorkenntnisse das Programmieren lernen.',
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
              de: 'Null-Falle (Keine passende Anzeige)',
              en: 'Zero-Match Trap (h & j both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Wir behandeln keine Grundlagen für Einsteiger. ... Keine Abend- oder Wochenendtermine verfügbar.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad h runs on weekends, but requires at least one year of coding experience ("keine Grundlagen für Einsteiger"). Ad j is for absolute beginners, yet runs strictly weekday mornings 9:00–12:00 ("Keine Abend- oder Wochenendtermine verfügbar.").',
              ne: 'यही हो अनिवार्य "0" (कुनै मिल्दैन) प्रश्न! विज्ञापन h शनिबार-आइतबार भए पनि कम्तीमा १ वर्षको अनुभव चाहिन्छ; अनि j सुरुवातीहरूका लागि भए पनि सोमबार–शुक्रबार बिहान मात्र चल्छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihr 15-jähriger Neffe möchte in den Herbstferien kostenlos lernen, wie man gefälschte Nachrichten und KI-Videos in sozialen Netzwerken erkennt.',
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
            answer: 'c',
            trapTag: {
              de: 'Alter-Ferien-Kostenlos-Match',
              en: 'Teen-Camp Match',
              ne: 'उमेर, बिदा र निःशुल्क मिलान',
            },
            evidence: 'Kostenloses Herbstferien-Camp für Jugendliche von 13 bis 17 Jahren (Montag bis Donnerstag, 10:00–14:00 Uhr). Ihr testet selbst, wie KI-Videos entstehen, prüft virale Posts aus sozialen Netzwerken',
            explain: {
              en: 'Ad c matches all four details: 15 fits ages 13–17, autumn holidays, free of charge, and spotting AI videos and viral fake posts.',
              ne: 'विज्ञापन c मा चारवटै शर्त मिल्छन्: १३–१७ वर्ष, शरद बिदा, निःशुल्क र AI भिडियो तथा नक्कली पोस्ट चिन्ने तालिम।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Eine Nachbarin hat versehentlich bei einem betrügerischen Online-Shop bestellt und braucht schnelle, kostenlose Beratung zu den nächsten Schritten.',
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
              de: 'Notfallhilfe-Match',
              en: 'Scam-Help Match',
              ne: 'अनलाइन ठगी सहयोग मिलान',
            },
            evidence: 'Bei einem Fake-Shop bestellt, einen verdächtigen Link angeklickt oder das E-Mail-Konto verloren? Jeden Montagnachmittag (14:00–17:00 Uhr) beraten wir Sie kostenlos persönlich oder telefonisch zu Kontosperrung, Beweissicherung und Polizeianzeige.',
            explain: {
              en: 'Ad g gives free personal or phone advice specifically to victims of fake shops on blocking accounts, saving evidence, and filing a police report.',
              ne: 'विज्ञापन g ले नक्कली पसलमा ठगिएकाहरूलाई खाता रोक्का, प्रमाण संरक्षण र प्रहरी उजुरीबारे निःशुल्क सल्लाह दिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Sie möchten nach der Arbeit abends lernen, wie Sie Passwörter sicher verwalten und Phishing-E-Mails beim Online-Banking erkennen.',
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
              de: 'Abendkurs-und-Thema-Match',
              en: 'Evening-Security Match',
              ne: 'साँझको सुरक्षा कोर्स मिलान',
            },
            evidence: 'An zwei Dienstagabenden (18:30–20:30 Uhr) zeigen wir Schritt für Schritt, wie Passwortmanager funktionieren, wie man Zwei-Faktor-Apps einrichtet und Phishing-E-Mails sofort entlarvt.',
            explain: {
              en: 'Ad a runs on two Tuesday evenings (18:30–20:30) and teaches password managers, 2FA setup, and spotting phishing emails.',
              ne: 'विज्ञापन a दुई मङ्गलबार साँझ (१८:३०–२०:३०) चल्छ र पासवर्ड म्यानेजर तथा फिसिङ इमेल चिन्न सिकाउँछ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Vater hat tausende ungeordnete Familienfotos auf alten Festplatten und möchte lernen, wie er sie sicher in einer verschlüsselten europäischen Cloud speichert.',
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
              de: 'Detail-Treffer',
              en: 'Cloud-Backup Match',
              ne: 'क्लाउड फोटो सुरक्षा मिलान',
            },
            evidence: 'Tausende alte Bilder auf vollen Festplatten und Handys? Am Freitagnachmittag (15:00–18:00 Uhr) lernen Sie, Fotos übersichtlich zu sortieren, automatisch zu sichern und verschlüsselt auf europäischen Servern zu speichern.',
            explain: {
              en: 'Ad i directly addresses organizing thousands of old photos from hard drives and backing them up encrypted on European cloud servers.',
              ne: 'विज्ञापन i मा पुराना हार्ड ड्राइभका हजारौँ फोटो व्यवस्थित गरेर सुरक्षित युरोपेली क्लाउडमा राख्ने तालिम छ।',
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
          'In einer Wochenzeitung wird die Frage diskutiert: „Sollte Bargeld in Deutschland schrittweise komplett abgeschafft werden?“ Lesen Sie die sieben Lesermeinungen (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Kerstin dafür, dass Bargeld in Deutschland schrittweise komplett abgeschafft wird?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Lesermeinungen: Sollte Bargeld schrittweise komplett abgeschafft werden?',
            cards: [
              {
                key: '20',
                title: 'Bernd, 61, Kassel',
                de: 'Natürlich bezahle auch ich beim Tanken oder im Baumarkt manchmal bequem mit der Karte. Wenn man Münzen und Scheine aber vollständig abschafft, hinterlässt selbst jeder einzelne Kaffee eine digitale Spur. Außerdem verlieren viele ältere Menschen ohne Smartphone ihre Selbstständigkeit – eine völlige Abschaffung halte ich für einen großen Fehler.',
                marks: [
                  ['bezahle auch ich beim Tanken oder im Baumarkt manchmal bequem mit der Karte', 'trap'],
                  ['eine völlige Abschaffung halte ich für einen großen Fehler.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Sina, 28, Hamburg',
                de: 'Ich leite ein kleines Café in der Innenstadt und merke jeden Tag, wie viel Zeit und Gebühren uns der Umgang mit Bargeld kostet: Wechselgeld bestellen, Kassen zählen, Sicherheitsfahrten zur Bank. Kontaktloses Bezahlen per Karte oder Handy ist hygienisch, blitzschnell und erschwert zudem Steuerbetrug. Deshalb begrüße ich den kompletten Abschied vom Bargeld ausdrücklich.',
                marks: [
                  ['Kontaktloses Bezahlen per Karte oder Handy ist hygienisch, blitzschnell', 'clue'],
                  ['begrüße ich den kompletten Abschied vom Bargeld ausdrücklich.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 21, Leipzig',
                de: 'Aus meiner Heimat Kathmandu kenne ich digitale Zahlungen per QR-Code bestens – dort zahlt man sogar Gemüse auf dem Markt längst mit dem Handy. Trotzdem habe ich letzten Winter in Leipzig erlebt, dass bei einer langen Netzstörung stundenlang kein Kartengerät funktionierte und nur Bargeld half. Beides sollte bleiben; Bargeld ganz abzuschaffen wäre viel zu riskant.',
                marks: [
                  ['Aus meiner Heimat Kathmandu kenne ich digitale Zahlungen per QR-Code bestens', 'trap'],
                  ['Bargeld ganz abzuschaffen wäre viel zu riskant.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Torsten, 45, Düsseldorf',
                de: 'Ein Blick nach Schweden oder Dänemark beweist längst, wie reibungslos ein nahezu bargeldloser Alltag funktioniert. Das Drucken von Banknoten, die Wartung tausender Geldautomaten und teure Maßnahmen gegen Kassenüberfälle verschlingen jedes Jahr Milliarden. Wenn Deutschland diesen Schritt endlich konsequent geht, gewinnen Verbraucher und Wirtschaft gleichermaßen – ich bin voll dafür.',
                marks: [
                  ['Das Drucken von Banknoten, die Wartung tausender Geldautomaten', 'clue'],
                  ['ich bin voll dafür.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Amira, 34, Stuttgart',
                de: 'Seit fast zwei Jahren habe ich keinen einzigen Geldschein mehr im Portemonnaie gehabt, und ich vermisse ihn keine Sekunde. Meine Banking-App ordnet jede Ausgabe automatisch in Kategorien wie Lebensmittel, Miete oder Freizeit, sodass ich meine Finanzen viel besser im Blick habe als früher. Von mir aus kann das Bargeld gern Schritt für Schritt aus dem Alltag verschwinden.',
                marks: [
                  ['habe ich keinen einzigen Geldschein mehr im Portemonnaie gehabt', 'clue'],
                  ['kann das Bargeld gern Schritt für Schritt aus dem Alltag verschwinden.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Holger, 52, Erfurt',
                de: 'Als Vater von zwei Schulkindern finde ich echtes Bargeld unersetzlich, um Kindern den Wert von Geld beizubringen. Wenn mein Sohn fünf Euro in Münzen in der Hand hält, begreift er sofort, wie schnell der Geldbeutel nach dem Kauf von Süßigkeiten leer ist. Bei unsichtbaren Zahlen auf einem Bildschirm fehlt dieses Gefühl völlig – darum muss Bargeld unbedingt bleiben.',
                marks: [
                  ['finde ich echtes Bargeld unersetzlich', 'clue'],
                  ['darum muss Bargeld unbedingt bleiben.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Maren, 39, Kiel',
                de: 'Im Supermarkt nutze ich selbst meistens meine Bankkarte, weil ich selten genug Kleingeld dabeihabe. Dennoch geht es hier um unsere Privatsphäre: Jeder Bürger sollte das Recht behalten, ein Buch, ein Geschenk oder ein Medikament anonym zu kaufen, ohne dass private Zahlungsfirmen jede Bewegung speichern. Gegen eine Abschaffung des Bargelds spreche ich mich klar aus.',
                marks: [
                  ['Im Supermarkt nutze ich selbst meistens meine Bankkarte', 'trap'],
                  ['Gegen eine Abschaffung des Bargelds spreche ich mich klar aus.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Bernd dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Einräumung-dann-Ablehnung',
              en: 'Concession-Then-Reject Trap',
              ne: 'पहिले सहमति अनि अस्वीकार गर्ने जाल',
            },
            evidence: 'eine völlige Abschaffung halte ich für einen großen Fehler.',
            explain: {
              en: 'Bernd occasionally pays by card himself, but calls completely abolishing cash a big mistake ("einen großen Fehler") due to tracking and older people losing independence.',
              ne: 'बेर्न्ड आफैँले कहिलेकाहीँ कार्ड चलाए पनि नगद पूरै हटाउनु ठूलो गल्ती ("großen Fehler") हो भनेर विरोध गर्छन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Sina dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Support Match',
              ne: 'स्पष्ट समर्थन मिलान',
            },
            evidence: 'Deshalb begrüße ich den kompletten Abschied vom Bargeld ausdrücklich.',
            explain: {
              en: 'As a café manager, Sina finds cash costly and slow, and explicitly welcomes moving completely away from cash ("begrüße ich … ausdrücklich").',
              ne: 'क्याफे सञ्चालक सिनाले नगदको झन्झट र खर्च देखाउँदै नगद पूरै हटाउने कुरालाई स्पष्ट स्वागत ("begrüße ich … ausdrücklich") गर्छिन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Erfahrungs-Kontrast-Falle',
              en: 'Digital-Background Pivot Trap',
              ne: 'डिजिटल अनुभवपछि विरोधको मोड',
            },
            evidence: 'Beides sollte bleiben; Bargeld ganz abzuschaffen wäre viel zu riskant.',
            explain: {
              en: 'Even though Lakshmi knows QR payments well from Kathmandu, a winter network outage in Leipzig showed her that abolishing cash completely is far too risky ("viel zu riskant").',
              ne: 'काठमाडौँमा QR भुक्तानी देखेकी भए पनि लाइपजिगको नेटवर्क समस्याले गर्दा नगद पूरै हटाउनु धेरै जोखिमपूर्ण हुन्छ भनी लक्ष्मीले अस्वीकार गर्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Torsten dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Vorbild-Argument',
              en: 'Nordic-Model Support',
              ne: 'उदाहरणसहित स्पष्ट समर्थन',
            },
            evidence: 'Wenn Deutschland diesen Schritt endlich konsequent geht, gewinnen Verbraucher und Wirtschaft gleichermaßen – ich bin voll dafür.',
            explain: {
              en: 'Torsten cites Sweden and Denmark, notes the high cost of notes and ATMs, and declares himself completely in favor ("ich bin voll dafür").',
              ne: 'टर्स्टेनले स्विडेन र डेनमार्कको उदाहरण दिँदै नगद व्यवस्थापन खर्चिलो हुने भएकाले आफू पूरै पक्षमा ("voll dafür") छु भन्छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Amira dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Alltags-Zustimmung',
              en: 'Lifestyle-Support Match',
              ne: 'दैनिक अनुभवबाट समर्थन',
            },
            evidence: 'Von mir aus kann das Bargeld gern Schritt für Schritt aus dem Alltag verschwinden.',
            explain: {
              en: 'Amira has lived without banknotes for two years, prefers app budgeting, and says cash can gladly disappear step by step ("gern Schritt für Schritt … verschwinden").',
              ne: 'अमिराले दुई वर्षदेखि नगद नबोकेको र एपबाट हिसाब राख्न सजिलो भएको भन्दै नगद बिस्तारै हट्दा राम्रै हुन्छ भनी समर्थन गर्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Holger dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Erziehungs-Einwand',
              en: 'Financial-Education Objection',
              ne: 'बालबालिकालाई पैसाको मूल्य सिकाउने तर्क',
            },
            evidence: 'darum muss Bargeld unbedingt bleiben.',
            explain: {
              en: 'Holger insists cash is essential for teaching children the value of money and concludes cash must definitely remain ("muss Bargeld unbedingt bleiben").',
              ne: 'बच्चाहरूलाई पैसाको महत्त्व बुझाउन वास्तविक नगद अपरिहार्य भएकाले नगद अनिवार्य रहनुपर्छ ("unbedingt bleiben") भनी होल्गर विरोध गर्छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Maren dafür, dass Bargeld schrittweise komplett abgeschafft wird?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Eigenverhalten-vs.-Prinzip-Falle',
              en: 'Personal-Habit vs. Principle Trap',
              ne: 'आफ्नो बानी र सिद्धान्तको फरक जाल',
            },
            evidence: 'Gegen eine Abschaffung des Bargelds spreche ich mich klar aus.',
            explain: {
              en: 'Although Maren mostly uses her bank card at the supermarket, she defends the right to anonymous purchases and clearly opposes abolishing cash ("spreche ich mich klar aus").',
              ne: 'आफूले सुपरमार्केटमा प्रायः कार्ड चलाए पनि गोपनीयताको अधिकार जोगाउन नगद हटाउने प्रस्तावको स्पष्ट विरोध गर्छिन्।',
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
          'Lesen Sie die folgende Nutzungs- und Sicherheitsordnung eines öffentlichen Makerspace. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungs- und Sicherheitsordnung · Offener Makerspace „WerkLabor Digital“',
            subhead: 'Stadtteil-Innovationszentrum „WerkLabor Digital“ · Gültig für alle Mitglieder und Gäste',
            paragraphs: [
              {
                de: '1. Zugang, Mitgliedschaft und Altersgrenzen: Das „WerkLabor Digital“ steht allen Interessierten ab sechzehn Jahren offen. Jugendliche zwischen vierzehn und fünfzehn Jahren dürfen die Werkstatt nur mit einer unterschriebenen Einverständniserklärung ihrer Eltern und in ständiger Begleitung eines volljährigen Mitglieds nutzen. Ein erster Informationsrundgang am Donnerstagabend ist ohne Mitgliedschaft kostenlos möglich; für das eigenständige Arbeiten an den Tischen ist jedoch eine Tages- oder Monatskarte erforderlich.',
                marks: [
                  ['Jugendliche zwischen vierzehn und fünfzehn Jahren dürfen die Werkstatt nur mit einer unterschriebenen Einverständniserklärung ihrer Eltern und in ständiger Begleitung eines volljährigen Mitglieds nutzen.', 'answer'],
                  ['Informationsrundgang am Donnerstagabend', 'trap'],
                  ['Tages- oder Monatskarte', 'trap'],
                ],
              },
              {
                de: '2. Sicherheitseinweisung für Maschinen und 3D-Drucker: Einfache Handwerkzeuge wie Schraubendreher, Zangen oder Lötkolben stehen nach dem Unterschreiben der Hausordnung sofort zur Verfügung. Technische Großgeräte – insbesondere Lasercutter, CNC-Fräse und industrielle 3D-Drucker – dürfen dagegen ausnahmslos erst nach unserer kurzen Sicherheits-Einweisung (Maschinen-Führerschein) bedient werden. Diese Pflicht gilt auch für Gäste, die bereits Erfahrung aus einer anderen Werkstatt oder Universität mitbringen.',
                marks: [
                  ['Einfache Handwerkzeuge', 'trap'],
                  ['dürfen dagegen ausnahmslos erst nach unserer kurzen Sicherheits-Einweisung (Maschinen-Führerschein) bedient werden. Diese Pflicht gilt auch für Gäste, die bereits Erfahrung aus einer anderen Werkstatt oder Universität mitbringen.', 'answer'],
                ],
              },
              {
                de: '3. Datenschutz, Fotos und Werkstatt-Computer: Für eigene Recherchen steht allen Besuchenden kostenloses Gäste-WLAN bereit. Da viele Mitglieder an vertraulichen Prototypen oder privaten Laptops arbeiten, ist das Fotografieren und Filmen anderer Personen sowie ihrer Bildschirme ohne ausdrückliche vorherige Zustimmung streng untersagt. Projektdateien, die auf unseren gemeinsamen Werkstatt-Computern abgelegt werden, löscht das System aus Datenschutzgründen jeden Sonntagabend automatisch – sichern Sie Ihre Daten daher stets auf Ihrem eigenen USB-Stick oder in Ihrer privaten Cloud.',
                marks: [
                  ['Fotografieren und Filmen anderer Personen', 'clue'],
                  ['Projektdateien, die auf unseren gemeinsamen Werkstatt-Computern abgelegt werden, löscht das System aus Datenschutzgründen jeden Sonntagabend automatisch – sichern Sie Ihre Daten daher stets auf Ihrem eigenen USB-Stick oder in Ihrer privaten Cloud.', 'answer'],
                ],
              },
              {
                de: '4. Materialkosten und lange 3D-Druckaufträge: Kleinere Mengen Kunststoff-Filament, Holzreste oder Schrauben aus dem Gemeinschaftsregal werden vor dem Verlassen zum Selbstkostenpreis an der Theke abgerechnet. 3D-Druckaufträge mit einer Laufzeit von mehr als vier Stunden dürfen nicht am Freitagabend gestartet und keinesfalls über Nacht unbeaufsichtigt laufen gelassen werden; dafür steht das betreute Langzeit-Druckfenster am Samstag bereit.',
                marks: [
                  ['zum Selbstkostenpreis an der Theke', 'clue'],
                  ['keinesfalls über Nacht unbeaufsichtigt laufen gelassen werden', 'trap'],
                ],
              },
              {
                de: '5. Verpflegung, Ordnung und Haftung: Fest verschließbare Wasserflaschen dürfen an den Computerplätzen abgestellt werden. Speisen sowie offene Getränke wie Kaffee oder Tee sind aus Sicherheitsgründen ausschließlich in der abgetrennten Küchen-Lounge erlaubt – niemals in der Nähe von Elektronik, Rechnern oder Maschinen. Fünfzehn Minuten vor Schließung müssen alle Arbeitsplätze gesäubert und geliehene Werkzeuge zurückgelegt werden.',
                marks: [
                  ['Fest verschließbare Wasserflaschen dürfen an den Computerplätzen abgestellt werden.', 'trap'],
                  ['Speisen sowie offene Getränke wie Kaffee oder Tee sind aus Sicherheitsgründen ausschließlich in der abgetrennten Küchen-Lounge erlaubt – niemals in der Nähe von Elektronik, Rechnern oder Maschinen.', 'answer'],
                  ['Fünfzehn Minuten vor Schließung', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann dürfen 14- und 15-jährige Jugendliche das „WerkLabor Digital“ nutzen?',
            options: [
              { key: 'a', label: 'a', text: 'Allein, sobald sie am Eingang eine Tageskarte gekauft haben.' },
              { key: 'b', label: 'b', text: 'Nur mit schriftlicher Erlaubnis der Eltern und in Begleitung eines volljährigen Mitglieds.' },
              { key: 'c', label: 'c', text: 'Ausschließlich während des kostenlosen Rundgangs am Donnerstagabend.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Doppelbedingungs-Check',
              en: 'Two-Condition Rule Check',
              ne: 'दुईवटै शर्तको जाँच',
            },
            evidence: 'Jugendliche zwischen vierzehn und fünfzehn Jahren dürfen die Werkstatt nur mit einer unterschriebenen Einverständniserklärung ihrer Eltern und in ständiger Begleitung eines volljährigen Mitglieds nutzen.',
            explain: {
              en: 'Rule 1 sets two strict requirements for 14–15-year-olds: signed parental consent AND continuous accompaniment by an adult member.',
              ne: 'नियम १ अनुसार १४–१५ वर्षकाले अभिभावकको हस्ताक्षरित अनुमतिपत्र र वयस्क सदस्यको निरन्तर साथ भए मात्र प्रयोग गर्न पाउँछन्।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Wer muss vor der Nutzung von Lasercutter und 3D-Drucker eine Sicherheits-Einweisung machen?',
            options: [
              { key: 'a', label: 'a', text: 'Nur Anfängerinnen und Anfänger ohne bisherige Werkstatterfahrung.' },
              { key: 'b', label: 'b', text: 'Alle Gäste, die einfache Handwerkzeuge wie Schraubendreher ausleihen.' },
              { key: 'c', label: 'c', text: 'Alle Personen ausnahmslos, selbst wenn sie die Geräte schon woanders bedient haben.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ausnahmslos-Falle',
              en: 'No-Exception Rule Trap',
              ne: 'कुनै छुट नहुने नियमको जाल',
            },
            evidence: 'dürfen dagegen ausnahmslos erst nach unserer kurzen Sicherheits-Einweisung (Maschinen-Führerschein) bedient werden. Diese Pflicht gilt auch für Gäste, die bereits Erfahrung aus einer anderen Werkstatt oder Universität mitbringen.',
            explain: {
              en: 'Watch "ausnahmslos" and "auch für Gäste, die bereits Erfahrung … mitbringen": everyone must complete the briefing, regardless of prior experience. Simple hand tools do not require it.',
              ne: 'अन्य ठाउँको अनुभव भए पनि ("auch für Gäste, die bereits Erfahrung … mitbringen") सबैले अनिवार्य सुरक्षा तालिम लिनैपर्छ।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Was geschieht mit Projektdateien auf den gemeinsamen Werkstatt-Computern?',
            options: [
              { key: 'a', label: 'a', text: 'Sie werden jeden Sonntagabend automatisch gelöscht und müssen selbst gesichert werden.' },
              { key: 'b', label: 'b', text: 'Das Team verschiebt sie nach einer Woche automatisch in eine städtische Cloud.' },
              { key: 'c', label: 'c', text: 'Sie bleiben dort gespeichert, solange die Monatskarte gültig ist.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Löschregel-Match',
              en: 'Auto-Deletion Match',
              ne: 'स्वतः मेटिने नियमको मिलान',
            },
            evidence: 'Projektdateien, die auf unseren gemeinsamen Werkstatt-Computern abgelegt werden, löscht das System aus Datenschutzgründen jeden Sonntagabend automatisch – sichern Sie Ihre Daten daher stets auf Ihrem eigenen USB-Stick oder in Ihrer privaten Cloud.',
            explain: {
              en: 'For data protection, the system automatically erases all files on shared workshop PCs every Sunday evening, so members must back them up themselves.',
              ne: 'डेटा गोपनीयताका लागि साझा कम्प्युटरका फाइल हरेक आइतबार साँझ स्वतः मेटिन्छन्, त्यसैले आफैँले USB वा निजी क्लाउडमा सुरक्षित गर्नुपर्छ।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Wo sind Speisen und offene Getränke wie Kaffee im Makerspace erlaubt?',
            options: [
              { key: 'a', label: 'a', text: 'Direkt an den Computerplätzen, solange keine Großmaschinen laufen.' },
              { key: 'b', label: 'b', text: 'Ausschließlich in der getrennten Küchen-Lounge, fern von Elektronik und Geräten.' },
              { key: 'c', label: 'c', text: 'Überall in der Werkstatt bis fünfzehn Minuten vor Feierabend.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Wasserflasche-vs.-Kaffee-Falle',
              en: 'Closed-Bottle vs. Open-Drink Trap',
              ne: 'बन्द बोतल र खुला पेय छुट्याउने जाल',
            },
            evidence: 'Speisen sowie offene Getränke wie Kaffee oder Tee sind aus Sicherheitsgründen ausschließlich in der abgetrennten Küchen-Lounge erlaubt – niemals in der Nähe von Elektronik, Rechnern oder Maschinen.',
            explain: {
              en: 'Only tightly closed water bottles are allowed by computers; food and open drinks like coffee or tea are strictly limited to the separate kitchen lounge.',
              ne: 'कम्प्युटर छेउमा बन्द पानीको बोतल मात्र राख्न मिल्छ; खाना र कफी-चियाजस्ता खुला पेय छुट्टै किचन लाउन्जमा मात्र अनुमति छ।',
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
          'Sie haben letzte Woche zum ersten Mal eine einwöchige Pause von allen sozialen Netzwerken ausprobiert. Schreiben Sie Ihrem Freund Matteo eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Erklären Sie, warum Sie diese einwöchige Social-Media-Pause begonnen haben.',
            en: 'Explain why you started this one-week social-media break.',
            ne: 'एक हप्ता सामाजिक सञ्जालबाट विश्राम लिनुको कारण बताउनुहोस्।',
          },
          {
            de: 'Beschreiben Sie, wie sich die Woche angefühlt hat und was sich in Ihrem Alltag verändert hat.',
            en: 'Describe how the week felt and what changed in your everyday life.',
            ne: 'त्यो हप्ता कस्तो अनुभव भयो र दैनिक जीवनमा के परिवर्तन आयो वर्णन गर्नुहोस्।',
          },
          {
            de: 'Schlagen Sie Matteo für kommenden Sonntag eine gemeinsame Wanderung ohne Smartphone vor.',
            en: 'Suggest doing a phone-free Sunday hike together with Matteo.',
            ne: 'आउने आइतबार स्मार्टफोनबिना सँगै हाइकिङ जाने प्रस्ताव माटियोलाई राख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets covered clearly, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph breaks with smooth B1 connectors (weil, obwohl, plötzlich, außerdem).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (weil, obwohl, plötzlich) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Topic-specific everyday words (Social-Media-Pause, befreiend, konzentrierter, Wanderung ohne Smartphone) instead of repeating "gut/schön".',
            ne: '"gut/schön" दोहोर्‍याउनुको सट्टा विषयसँग मिल्ने शब्द (Social-Media-Pause, befreiend, konzentrierter)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct verb-final Nebensätze ("weil ich … habe", "dass ich … schaute", "Obwohl … fehlte") and polite Konjunktiv II ("Hättest du Lust").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया र विनम्र Konjunktiv II ("Hättest du Lust") को सही प्रयोग।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Lieber Matteo,

ich habe letzte Woche eine komplette Social-Media-Pause gemacht und möchte dir kurz davon erzählen! Ich habe damit angefangen, weil ich gemerkt habe, dass ich abends stundenlang sinnlos Videos schaute und danach schlecht schlief.

Obwohl mir in den ersten zwei Tagen etwas fehlte, fühlte sich die Woche überraschend befreiend an. Ich hatte plötzlich viel mehr Ruhe im Kopf, las abends ein Buch und war deutlich konzentrierter.

Hättest du Lust, am kommenden Sonntag gemeinsam eine Wanderung ohne Smartphone zu machen? Wir könnten uns um zehn Uhr am Bahnhof treffen!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Lieber Matteo,', 'clue'],
            ['weil ich gemerkt habe, dass ich abends stundenlang sinnlos Videos schaute und danach schlecht schlief.', 'answer'],
            ['Obwohl mir in den ersten zwei Tagen etwas fehlte, fühlte sich die Woche überraschend befreiend an.', 'answer'],
            ['Hättest du Lust, am kommenden Sonntag gemeinsam eine Wanderung ohne Smartphone zu machen?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 92 words: covers all three bullets with concrete details, keeps a warm du-tone, uses clean nested subordinate clauses ("weil … habe, dass … schaute", "Obwohl … fehlte"), and suggests an exact phone-free Sunday hike with time and meeting point.',
            ne: '९२ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट विवरणसहित पूरा छन्, साथीको शैली मिलेको छ, "weil", "dass" र "Obwohl" को क्रिया क्रम शुद्ध छ अनि आइतबारको समय र भेट्ने ठाउँसहितको प्रस्ताव छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Matteo,

wie geht es dir? Ich habe letzte Woche keine sozialen Medien benutzt und das war wirklich sehr gut. Am Anfang war es ein bisschen schwer, aber dann war es auch sehr schön, weil ich habe plötzlich mehr Zeit gehabt.

Wollen wir uns am Sonntag vielleicht mal treffen und zusammen etwas draußen machen? Ich habe dir viel zu erzählen.

Bis bald
Lakshmi`,
          marks: [
            ['das war wirklich sehr gut.', 'trap'],
            ['weil ich habe plötzlich mehr Zeit gehabt.', 'trap'],
            ['zusammen etwas draußen machen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (63 words): never explains why she started the break (bullet 1 missing), repeats plain A1 adjectives ("sehr gut", "sehr schön"), breaks verb-final order after "weil" ("weil ich habe"), and leaves the Sunday plan vague instead of proposing a phone-free hike.',
            ne: 'विश्राम किन सुरु गरेको भन्ने कारण छुटेको छ, "sehr gut / sehr schön" दोहोरिएको छ, "weil ich habe" मा क्रियाको क्रम गलत छ र स्मार्टफोनबिनाको हाइकिङ स्पष्ट प्रस्ताव गरिएको छैन।',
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
          'In einem Online-Verbraucherforum diskutieren Leserinnen und Leser das Thema „Nur noch mit Karte oder Smartphone bezahlen – braucht man heute noch Bargeld?“. Sie lesen folgenden Beitrag von Paula: „Ich bezahle seit zwei Jahren alles mit dem Smartphone – sogar ein einzelnes Brötchen. Münzen und Scheine sind völlig veraltet, kosten nur Zeit und sollten endlich komplett abgeschafft werden.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Paulas Beitrag ein.',
            en: 'Briefly react to Paula’s post.',
            ne: 'पाउलाको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zur Frage, ob man heute noch Bargeld braucht.',
            en: 'Clearly state your own opinion on whether cash is still needed today.',
            ne: 'आजकल नगद अझै चाहिन्छ कि चाहिँदैन भन्नेबारे आफ्नो स्पष्ट मत राख्नुहोस्।',
          },
          {
            de: 'Begründen Sie Ihre Meinung mit einem konkreten Beispiel aus dem Alltag.',
            en: 'Back up your opinion with a concrete everyday example.',
            ne: 'दैनिक जीवनको ठोस उदाहरण दिएर आफ्नो विचार पुष्टि गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct response to Paula, clear personal stance, concrete example, ~80 words, no email greeting/closing.',
            ne: 'पाउलाको भनाइमा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण र करिब ८० शब्द (चिठीको सुरुवात-अन्त्य चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced contrast and clear flow using B1 connectors (zwar … Trotzdem, Meiner Meinung nach, Außerdem, Deshalb).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "Außerdem" बाट सुसंगत तर्क।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B1 terms (Zahlungswege, Datenschutz, Strom- oder Netzausfall, Wahlfreiheit) instead of generic wording.',
            ne: 'विषयसँग मिल्ने B1 शब्दहरू (Zahlungswege, Datenschutz, Netzausfall, Wahlfreiheit)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate subordinate clauses ("dass", "weil", relative clause "wie ich ihn … erlebt habe") and clean verb placement.',
            ne: 'शुद्ध सहायक वाक्य ("dass", "weil") र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Paula hat zwar recht, dass das Bezahlen mit Karte oder Smartphone im Alltag sehr schnell und praktisch ist. Trotzdem halte ich es für falsch, Bargeld komplett abzuschaffen.

Meiner Meinung nach brauchen wir beide Zahlungswege, weil jede digitale Zahlung Spuren hinterlässt und unser Datenschutz wichtig bleibt. Außerdem haben viele ältere Menschen kein Smartphone, und Kinder lernen mit echten Münzen viel besser den Wert von Geld kennen.

Bei einem Strom- oder Netzausfall, wie ich ihn letzten Winter in einer Bäckerei erlebt habe, funktioniert zudem nur Bargeld. Deshalb sollten wir unbedingt echte Wahlfreiheit behalten.`,
          marks: [
            ['Paula hat zwar recht, dass', 'answer'],
            ['Trotzdem halte ich es für falsch, Bargeld komplett abzuschaffen.', 'answer'],
            ['weil jede digitale Zahlung Spuren hinterlässt und unser Datenschutz wichtig bleibt.', 'clue'],
            ['Bei einem Strom- oder Netzausfall, wie ich ihn letzten Winter in einer Bäckerei erlebt habe, funktioniert zudem nur Bargeld.', 'answer'],
          ],
          why: {
            en: 'Full 40/40 in 91 words: engages directly with Paula using "zwar … Trotzdem", states a clear view backed by privacy, inclusion, and a vivid bakery-outage example, and stays purely in forum register with clean B1 grammar.',
            ne: '९१ शब्दमा पूरा ४०/४० अंक: पाउलाको कुरामा "zwar … Trotzdem" बाट प्रतिक्रिया, गोपनीयता र बेकरीमा नेटवर्क जाँदाको ठोस उदाहरण अनि फोरम सुहाउँदो शुद्ध B1 शैली छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Forum,

das Thema bezahlen mit dem Handy ist heute wirklich sehr aktuell. Ich bezahle auch oft mit Karte im Supermarkt, weil es geht sehr schnell. Aber Bargeld ist manchmal auch gut für manche Menschen. Deshalb finde ich, dass man Bargeld nicht verbieten sollte. Jeder Mensch kann einfach selbst entscheiden, wie er bezahlen möchte.

Viele Grüße`,
          marks: [
            ['Hallo Forum,', 'trap'],
            ['weil es geht sehr schnell.', 'trap'],
            ['Aber Bargeld ist manchmal auch gut für manche Menschen.', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (56 words): never refers to Paula’s post, adds email-style greeting/closing to a forum comment, breaks verb-final order ("weil es geht"), misspells capitalized noun ("Bezahlen"), and gives no concrete everyday example.',
            ne: 'पाउलाको पोस्टबारे उल्लेख छैन, फोरममा अनावश्यक चिठीको सुरुवात-अन्त्य छ, "weil es geht" मा क्रिया क्रम गलत छ र कुनै ठोस दैनिक उदाहरण दिइएको छैन।',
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
          'Sie besuchen an der Volkshochschule Mitte den Abendkurs „IT-Sicherheit im Alltag“ bei Herrn Dr. Lorenz. Wegen eines kurzfristigen Zugausfalls konnten Sie gestern Abend leider nicht zum Kurs kommen. Schreiben Sie Herrn Dr. Lorenz eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich für Ihr Fehlen und nennen Sie den Grund.',
            en: 'Apologize politely for missing the class and explain the reason.',
            ne: 'कक्षामा अनुपस्थित भएकोमा विनम्र माफी माग्दै कारण बताउनुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um die Präsentationsfolien des gestrigen Abends.',
            en: 'Politely ask for the presentation slides from last evening.',
            ne: 'हिजो साँझको प्रस्तुतिको स्लाइड पठाइदिन विनम्र अनुरोध गर्नुहोस्।',
          },
          {
            de: 'Schreiben Sie, dass Sie den Stoff bis zur nächsten Woche nachholen werden.',
            en: 'Mention that you will catch up on the material by next week.',
            ne: 'अर्को हप्तासम्म छुटेको पाठ आफैँ पढेर पूरा गर्ने कुरा लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets addressed cleanly with exact formal title ("Sehr geehrter Herr Dr. Lorenz,") and formal closing + full name.',
            ne: 'तीनै बुँदा पूरा, पदसहितको सही औपचारिक सुरुवात ("Sehr geehrter Herr Dr. Lorenz,") र पूरा नामसहित अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Polite, compact two-paragraph message staying smoothly around 45–60 words.',
            ne: '४५–६० शब्दभित्र छरितो र शिष्ट दुई अनुच्छेदको संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural formal terms (kurzfristig ausgefallen, mein Fehlen entschuldigen, Präsentationsfolien zusenden, nachholen).',
            ne: 'उपयुक्त औपचारिक शब्द (kurzfristig ausgefallen, Präsentationsfolien, nachholen)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Clean "da" and "damit" verb-final clauses, polite Konjunktiv II request ("Könnten Sie mir bitte"), capitalized "Sie / Ihrem".',
            ne: 'शुद्ध "da" र "damit" सहायक वाक्य, विनम्र Konjunktiv II ("Könnten Sie mir bitte") र ठूलो अक्षरको "Sie"।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrter Herr Dr. Lorenz,

leider konnte ich gestern Abend nicht an Ihrem Kurs „IT-Sicherheit im Alltag“ an der Volkshochschule Mitte teilnehmen, da mein Regionalzug kurzfristig ausgefallen ist. Bitte entschuldigen Sie mein Fehlen.

Könnten Sie mir bitte die Präsentationsfolien per E-Mail zusenden, damit ich den Stoff bis nächste Woche nachholen kann?

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrter Herr Dr. Lorenz,', 'clue'],
            ['da mein Regionalzug kurzfristig ausgefallen ist.', 'answer'],
            ['Bitte entschuldigen Sie mein Fehlen.', 'answer'],
            ['Könnten Sie mir bitte die Präsentationsfolien per E-Mail zusenden, damit ich den Stoff bis nächste Woche nachholen kann?', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Full 20/20 (56 words): uses the exact formal title ("Sehr geehrter Herr Dr. Lorenz,"), clearly states the train cancellation with "da", apologizes politely, combines the slide request and catch-up plan in one smooth "Könnten Sie … damit … kann?" sentence, and signs off with full name.',
            ne: '५६ शब्दमा पूरा २०/२० अंक: पदसहित सही औपचारिक सुरुवात, "da" सहित ट्रेन रद्द भएको कारण र माफी, "Könnten Sie … damit" बाट स्लाइड माग्ने तथा पाठ पूरा गर्ने वाक्य र पूरा नामसहित अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Herr Lorenz,

ich konnte gestern nicht in den Kurs kommen, weil mein Zug ist ausgefallen. Schicken Sie mir bitte die Folien von gestern per E-Mail. Ich komme nächste Woche wieder.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo Herr Lorenz,', 'trap'],
            ['weil mein Zug ist ausgefallen.', 'trap'],
            ['Schicken Sie mir bitte die Folien', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (34 words): "Hallo" and "Viele Grüße" break formal Sie-register (also drops "Dr."), omits the apology and catching up on the material, puts the verb in position 2 after "weil", and uses a blunt command ("Schicken Sie") instead of "Könnten Sie".',
            ne: '"Hallo" र "Viele Grüße" औपचारिक शैलीमा मिल्दैन ("Dr." पनि छुटेको छ), माफी र पाठ पूरा गर्ने कुरा छुटेको छ, "weil mein Zug ist" गलत क्रम हो र आदेशजस्तो शैली छ।',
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
        promptTitle: 'Einen kleinen Smartphone-Hilfekurs für ältere Nachbarn organisieren',
        directionsDe:
          'In Ihrem Wohnhaus und in der Nachbarschaft wünschen sich mehrere ältere Menschen praktische Hilfe im Umgang mit ihrem Smartphone. Sie und Ihr Partner / Ihre Partnerin möchten gemeinsam einen kleinen, kostenlosen Smartphone-Hilfekurs organisieren. Planen Sie zusammen alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo?',
            prompt: 'An welchem Tag, zu welcher Uhrzeit und in welchem Raum soll der Kurs stattfinden?',
            cue: 'Stichwort: Samstagvormittag, 10:00–12:00 Uhr im hellen Nachbarschaftstreff',
          },
          {
            head: 'Themen & Übungen?',
            prompt: 'Welche praktischen Alltagsfragen sollen die Nachbarn Schritt für Schritt üben?',
            cue: 'Stichwort: Schriftgröße, Familienfotos senden, Betrugs-SMS erkennen, Passwörter',
          },
          {
            head: 'Einladung & Anmeldung?',
            prompt: 'Wie erfahren die älteren Nachbarn von dem Angebot und wie melden sie sich an?',
            cue: 'Stichwort: gut lesbare Zettel im Hausflur + telefonische Anmeldung (nicht nur per App)',
          },
          {
            head: 'Aufgaben aufteilen?',
            prompt: 'Wer reserviert den Raum, druckt die Infoblätter und kümmert sich um Kaffee & Getränke?',
            cue: 'Stichwort: faire Arbeitsteilung mit klaren Zuständigkeiten',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zusammen den Smartphone-Hilfekurs für unsere älteren Nachbarn organisieren. Ich dachte, wir machen das einfach am Freitagabend von zwanzig bis zweiundzwanzig Uhr bei mir im Wohnzimmer. Passt dir das?',
            en: 'Hi Lakshmi! Great that we are organizing the smartphone help session for our older neighbors together. I thought we could just do it Friday evening from 8 to 10 p.m. in my living room. Does that work for you?',
            ne: 'हाई लक्ष्मी! पाका छिमेकीहरूका लागि स्मार्टफोन सहयोग कक्षा सँगै आयोजना गर्न पाउँदा रमाइलो लाग्यो। शुक्रबार राति ८ देखि १० बजे मेरै बैठक कोठामा राखौँ कि? तिमीलाई मिल्छ?',
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Du hast recht, Samstagvormittag im Nachbarschaftstreff ist viel besser erreichbar! Sollen wir den Kurs dann mit einem neunzigminütigen Vortrag über IT-Sicherheit und Fachbegriffe starten?',
            en: 'You are right, Saturday morning at the community center is much easier to reach! Should we start the course with a ninety-minute lecture on IT security and technical terms?',
            ne: 'तिम्रो कुरा ठीक हो, शनिबार बिहान टोल सामुदायिक भवनमा सबैलाई सजिलो हुन्छ! त्यसो भए सुरुमा ९० मिनेटको IT सुरक्षा र प्राविधिक शब्दको भाषण राखौँ त?',
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Stimmt, kleine praktische Übungen helfen viel mehr! Wie laden wir die Nachbarn ein – reicht ein Beitrag in unserer Haus-Chatgruppe? Und wer übernimmt welche Vorbereitung?',
            en: 'True, small hands-on exercises help much more! How do we invite the neighbors — is a post in our building chat group enough? And who takes care of which prep tasks?',
            ne: 'हो त, साना व्यावहारिक अभ्यासले धेरै मद्दत गर्छ! छिमेकीलाई कसरी बोलाउने—घरको च्याट ग्रुपमा एउटा पोस्ट राखे पुग्छ? अनि कसले कुन तयारी गर्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Hallo Lakshmi! Super, dass wir zusammen den Smartphone-Hilfekurs für unsere älteren Nachbarn organisieren. Ich dachte, wir machen das einfach am Freitagabend von zwanzig bis zweiundzwanzig Uhr bei mir im Wohnzimmer. Passt dir das?',
            marks: [
              ['Freitagabend von zwanzig bis zweiundzwanzig Uhr bei mir im Wohnzimmer', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Tobias! Freitagabend um zwanzig Uhr ist für viele ältere Nachbarn leider ziemlich spät, und im Wohnzimmer wird es mit acht oder zehn Personen schnell zu eng. Wie wäre es stattdessen am Samstagvormittag von zehn bis zwölf Uhr im hellen Nachbarschaftstreff im Erdgeschoss? Dort gibt es große Tische, gutes WLAN und einen stufenlosen Eingang.',
            marks: [
              ['für viele ältere Nachbarn leider ziemlich spät', 'clue'],
              ['Wie wäre es stattdessen am Samstagvormittag von zehn bis zwölf Uhr im hellen Nachbarschaftstreff im Erdgeschoss?', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Du hast völlig recht, das ist viel entspannter und barrierefrei! Sollen wir dann zuerst einen neunzigminütigen Vortrag über IT-Sicherheit und technische Begriffe halten?',
            marks: [
              ['neunzigminütigen Vortrag über IT-Sicherheit und technische Begriffe', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ein so langer Vortrag mit Fachwörtern schreckt Einsteiger eher ab. Ich fände es viel hilfreicher, wenn wir in kleinen Schritten direkt an den eigenen Geräten üben: zuerst größere Schrift einstellen, dann Familienfotos verschicken und am Ende anhand echter Beispiele zeigen, wie man betrügerische Kurznachrichten erkennt und sichere Passwörter merkt.',
            marks: [
              ['Ich fände es viel hilfreicher, wenn', 'clue'],
              ['direkt an den eigenen Geräten üben', 'answer'],
              ['größere Schrift einstellen, dann Familienfotos verschicken', 'answer'],
              ['betrügerische Kurznachrichten erkennt und sichere Passwörter merkt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Klasse Idee, das nimmt allen die Angst vor der Technik! Reicht es für die Einladung, wenn wir kurz in die Haus-Chatgruppe schreiben, und wie teilen wir die Aufgaben auf?',
            marks: [
              ['kurz in die Haus-Chatgruppe schreiben', 'trap'],
              ['wie teilen wir die Aufgaben auf', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Wer Hilfe mit dem Smartphone sucht, nutzt die Chatgruppe oft noch gar nicht! Deshalb sollten wir gut lesbare Einladungen in großer Schrift im Hausflur aufhängen und eine Telefonnummer zur Anmeldung angeben. Ich gestalte und drucke die Zettel sowie einfache Schritt-für-Schritt-Merkblätter und bringe Tee und Gebäck mit. Könntest du den Nachbarschaftstreff für Samstag reservieren und ein paar Ersatz-Ladekabel einpacken? Einverstanden?',
            marks: [
              ['gut lesbare Einladungen in großer Schrift im Hausflur aufhängen und eine Telefonnummer zur Anmeldung angeben', 'answer'],
              ['gestalte und drucke die Zettel sowie einfache Schritt-für-Schritt-Merkblätter', 'answer'],
              ['Könntest du den Nachbarschaftstreff für Samstag reservieren und ein paar Ersatz-Ladekabel einpacken?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Notice how Lakshmi politely rejects all three impractical ideas (8 p.m. living room, 90-minute jargon lecture, chat-only invite) with everyday empathy for seniors, then locks in concrete times, topics, and tasks.',
          ne: 'लक्ष्मीले तीनवटै अव्यावहारिक प्रस्ताव (राति ८ बजे, लामो प्राविधिक भाषण र च्याट मात्र) विनम्र तर्कसहित सुधार गरेर ठोस समय, विषय र कामको बाँडफाँड कसरी गर्छिन् ध्यान दिनुहोस्।',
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
        promptTitle: 'Wie viel Bildschirmzeit im Alltag ist gesund?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Struktur',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die vier Punkte Ihrer Präsentation.',
            cue: 'Begrüßung · Gesunde Bildschirmzeit · Ablauf',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Wie viel Zeit verbringen Sie selbst am Bildschirm und welche Regeln helfen Ihnen?',
            cue: 'Deutsch-Lernapps & Nachrichten · abends ab 22 Uhr kein Handy im Bett',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Welche Rolle spielen Smartphone und Bildschirmzeit heute im Alltag in Nepal?',
            cue: 'Videotelefonate mit Familie im Ausland, QR-Zahlungen & Lernen · Sorge um Schlaf bei Jugendlichen',
          },
          {
            head: 'Pro & Kontra digitaler Bildschirmzeit',
            prompt: 'Welche Vorteile bringt die Nutzung digitaler Geräte und welche Risiken hat zu viel Bildschirmzeit?',
            cue: 'Pro: Wissen, Kontakt, Alltagshilfe · Kontra: müde Augen, Schlafprobleme, weniger Bewegung',
          },
          {
            head: 'Eigene Meinung & Fazit',
            prompt: 'Fassen Sie Ihre Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Bewusste Pausen statt Komplettverbot · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen nun zu Teil zwei der Prüfung. Bitte halten Sie jetzt Ihre kleine Präsentation mithilfe Ihrer fünf Folien. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We now come to Part 2 of the exam. Please give your short presentation using your five slides. You have about three minutes.',
            ne: 'अब हामी परीक्षाको भाग २ मा पुग्यौँ। कृपया आफ्ना पाँच स्लाइडको मद्दतले छोटो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wenden Sie sich beim Sprechen gern an Ihren Partner und an uns beide. Sie können anfangen, sobald Sie bereit sind.',
            en: 'Please feel free to address your partner and both of us while speaking. You may begin whenever you are ready.',
            ne: 'बोल्दा आफ्नो साथी र हामी दुवैतिर हेरेर सहज रूपमा बोल्नुहोस्। तयार हुनुहुन्छ भने सुरु गर्न सक्नुहुन्छ।',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! In meiner Präsentation geht es heute um die Frage: „Wie viel Bildschirmzeit im Alltag ist gesund?“ Zuerst berichte ich kurz von meinen eigenen Erfahrungen. Danach erzähle ich, wie die Situation in meinem Heimatland Nepal aussieht, wäge wichtige Vor- und Nachteile ab und schließe mit meiner persönlichen Meinung und einem kurzen Fazit.',
            marks: [
              ['Wie viel Bildschirmzeit im Alltag ist gesund?', 'clue'],
              ['Zuerst berichte ich kurz von meinen eigenen Erfahrungen.', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['mit meiner persönlichen Meinung und einem kurzen Fazit.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen betrifft, nutze ich Smartphone und Laptop jeden Tag – zum Beispiel für Deutsch-Lernapps, Videogespräche mit meiner Familie und digitale Fahrpläne. Vor einigen Monaten war ich allerdings erschrocken, als mein Handy fast vier Stunden private Nutzung pro Tag anzeigte. Seitdem habe ich eine feste Regel: Nach zweiundzwanzig Uhr bleibt das Telefon im Wohnzimmer, und beim Lernen schalte ich alle Benachrichtigungen stumm.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['fast vier Stunden private Nutzung pro Tag anzeigte', 'answer'],
              ['Nach zweiundzwanzig Uhr bleibt das Telefon im Wohnzimmer', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal ist das Smartphone in den letzten Jahren ebenfalls zu einem festen Teil des Alltags geworden – besonders in Städten wie Kathmandu und Pokhara. Viele Familien bleiben über Videotelefonate täglich mit Verwandten im Ausland in Kontakt, und Jugendliche nutzen Online-Kurse sowie schnelles Bezahlen per QR-Code. Gleichzeitig diskutieren Eltern und Lehrkräfte dort immer häufiger darüber, dass viele Kinder abends zu lange vor kleinen Bildschirmen sitzen und weniger draußen spielen.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['Videotelefonate täglich mit Verwandten im Ausland', 'answer'],
              ['Eltern und Lehrkräfte dort immer häufiger darüber, dass viele Kinder abends zu lange vor kleinen Bildschirmen sitzen', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Wenn man Vor- und Nachteile vergleicht, gibt es klare Argumente auf beiden Seiten. Einerseits erleichtern digitale Geräte das Lernen, den schnellen Kontakt über große Entfernungen und viele tägliche Aufgaben wie Banking oder Navigation. Andererseits führt zu viel unkontrollierte Bildschirmzeit schnell zu trockenen Augen, Nackenschmerzen, schlechterem Schlaf und weniger echter Bewegung – außerdem verliert man beim endlosen Scrollen viel kostbare Freizeit.',
            marks: [
              ['Einerseits erleichtern digitale Geräte das Lernen', 'answer'],
              ['Andererseits führt zu viel unkontrollierte Bildschirmzeit schnell zu trockenen Augen, Nackenschmerzen, schlechterem Schlaf', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach kommt es nicht nur auf eine feste Stundenzahl an, sondern vor allem darauf, wie bewusst wir Bildschirme nutzen. Als Fazit finde ich maximal zwei Stunden Freizeit-Bildschirmzeit pro Tag und regelmäßige Offline-Pausen sehr gesund, damit echte Gespräche und guter Schlaf nicht zu kurz kommen. Damit bin ich am Ende meiner Präsentation. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach kommt es nicht nur auf eine feste Stundenzahl an, sondern vor allem darauf, wie bewusst wir Bildschirme nutzen.', 'answer'],
              ['maximal zwei Stunden Freizeit-Bildschirmzeit pro Tag und regelmäßige Offline-Pausen', 'answer'],
              ['Vielen Dank fürs Zuhören! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'All five slides are evenly balanced (~35 seconds each) with clear signposts ("Was meine persönlichen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Einerseits … Andererseits…", "Als Fazit…") and authentic details instead of memorized clichés.',
          ne: 'पाँचवटै स्लाइडमा करिब बराबर समय, स्पष्ट जोड्ने वाक्य र नेपालको वास्तविक सन्दर्भसहित स्वाभाविक उदाहरण राखिएको छ—रटेको उत्तरजस्तो सुनिनु हुँदैन।',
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
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Online-Shopping oder Einkaufen im Laden vor Ort?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Beantworten Sie Rückfragen zu Ihrer Bildschirmzeit-Präsentation klar und mit einem Beispiel.',
            cue: '„Vielen Dank für deine Frage! Mir hilft besonders, dass …“',
          },
          {
            head: '2. Konkretes Lob & eigene Frage',
            prompt: 'Greifen Sie ein konkretes Detail aus Tobias’ Vortrag über Online-Shopping vs. Läden vor Ort auf und stellen Sie eine offene Frage.',
            cue: '„Besonders interessant fand ich deinen Punkt zu … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders den Vergleich mit Nepal fand ich sehr interessant. Welche konkrete App oder Einstellung hilft dir denn persönlich am meisten, deine Bildschirmzeit im Griff zu behalten?',
            en: 'Thanks for your engaging talk, Lakshmi! I found the comparison with Nepal especially interesting. Which specific app or setting personally helps you most to keep your screen time under control?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! नेपालसँगको तुलना झनै राम्रो लाग्यो। स्क्रिन समय नियन्त्रणमा राख्न तिमीलाई व्यक्तिगत रूपमा कुन एप वा सेटिङले सबैभन्दा धेरै मद्दत गर्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke, Frau Shrestha! Sollten Schulen Ihrer Meinung nach Smartphones auf dem gesamten Schulgelände verbieten, oder halten Sie klare Nutzungsregeln im Unterricht für sinnvoller?',
            en: 'Thank you, Ms. Shrestha! In your opinion, should schools ban smartphones across the entire school grounds, or do you think clear usage rules in class make more sense?',
            ne: 'धन्यवाद, श्रेष्ठ जी! तपाईंको विचारमा स्कुल परिसरमै स्मार्टफोन प्रतिबन्ध लगाउनु ठीक कि कक्षामा स्पष्ट नियम बनाएर चलाउन दिनु राम्रो?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Tobias)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders den Vergleich mit Nepal fand ich sehr interessant. Welche konkrete App oder Einstellung hilft dir denn persönlich am meisten, deine Bildschirmzeit im Griff zu behalten?',
            marks: [
              ['Welche konkrete App oder Einstellung hilft dir denn persönlich am meisten', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein liebes Feedback, Tobias! Mir hilft am allermeisten das eingebaute Tageslimit direkt in den Handy-Einstellungen: Sobald ich dreißig Minuten lang soziale Netzwerke genutzt habe, wird der Bildschirm automatisch grau und die App schließt sich. Dieses kleine Signal erinnert mich sofort daran, das Handy wegzulegen und lieber eine kurze Pause zu machen.',
            marks: [
              ['Danke für dein liebes Feedback', 'clue'],
              ['das eingebaute Tageslimit direkt in den Handy-Einstellungen', 'answer'],
              ['wird der Bildschirm automatisch grau und die App schließt sich', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: In den Pausen oder bei jüngeren Klassen finde ich handyfreie Zonen sehr sinnvoll, damit die Kinder miteinander reden und spielen. Ab der Mittelstufe halte ich aber klare Regeln und gezielte Medienbildung für besser als ein totales Verbot, weil Jugendliche ohnehin lernen müssen, im Alltag selbstständig und kritisch mit dem Smartphone umzugehen.',
            marks: [
              ['bei jüngeren Klassen finde ich handyfreie Zonen sehr sinnvoll', 'answer'],
              ['klare Regeln und gezielte Medienbildung für besser als ein totales Verbot', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Tobias, deine Präsentation über Online-Shopping und Geschäfte vor Ort hat mir übrigens super gefallen! Besonders überzeugend fand ich dein Argument, dass kleine Läden in der Innenstadt persönliche Beratung bieten und viele unnötige Paketrücksendungen vermeiden. Mich würde noch interessieren: Bei welchen Produkten bestellst du selbst trotzdem lieber im Internet, und worauf achtest du dabei beim Datenschutz?',
            marks: [
              ['Besonders überzeugend fand ich dein Argument, dass kleine Läden in der Innenstadt persönliche Beratung bieten und viele unnötige Paketrücksendungen vermeiden.', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['Bei welchen Produkten bestellst du selbst trotzdem lieber im Internet, und worauf achtest du dabei beim Datenschutz?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid hollow feedback like "Super gemacht!" Always cite one specific argument Tobias made (local advice & avoiding parcel returns) and follow up with a genuine open question linking back to the exam theme.',
          ne: '"Super gemacht!" मात्र भनेर नछोड्नुहोस्। टोबियासको प्रस्तुतिबाट एउटा ठोस तर्क उल्लेख गरेर उनलाई खुलस्त उत्तर दिन मिल्ने प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_18
