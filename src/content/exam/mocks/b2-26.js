// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 26
// Theme: Freizeit, Gaming & Aufmerksamkeitsökonomie (Streaming-Müdigkeit, Brettspiel-Renaissance, Gaming-Prävention, Vereinskultur im Wandel, Jugendzentrum-Nutzungsordnung)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_26 = {
  id: 'b2-26',
  level: 'b2',
  title: 'Übungssatz 26 · Freizeit, Gaming & Aufmerksamkeitsökonomie',

  // ===========================================================================
  // MODUL 1 · HÖREN (40 Minuten + 5 Minuten Übertragungszeit · 30 Aufgaben)
  // ===========================================================================
  hoeren: {
    minutes: 40,
    transferMin: 5,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Gespräche (1× EINMAL · 5 Clips · Aufgaben 1–10)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Gespräche',
        plays: 1,
        preReadSec: 15,
        directionsDe:
          'Sie hören nun fünf kurze Texte. Sie hören jeden Text nur EINMAL. Zu jedem Text lösen Sie zwei Aufgaben. Entscheiden Sie zuerst, ob die Aussage richtig oder falsch ist, und wählen Sie bei der zweiten Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: [
          {
            num: '0a',
            format: 'rf',
            prompt: 'Im neuen Stadtteil-Spielecafé muss man eigene Gesellschaftsspiele von zu Hause mitbringen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wofür zahlt man im Spielecafé eine kleine Pauschale?',
            options: [
              { key: 'a', label: 'a', text: 'Für das Ausleihen von Würfeln und Spielkarten.' },
              { key: 'b', label: 'b', text: 'Für das Mitnehmen von Spielen über das Wochenende.' },
              { key: 'c', label: 'c', text: 'Für die unbegrenzte Nutzung der Spielesammlung am Tisch.' },
            ],
            answer: 'c',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Sag mal, Miriam, du wolltest doch letztens deine ganzen Streaming-Abos loswerden, um abends wieder mehr Bücher zu lesen. Hast du wirklich komplett den Stecker gezogen?',
                marks: [
                  ['deine ganzen Streaming-Abos loswerden', 'trap'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ganz so radikal war ich dann doch nicht. Ich hatte zwischendurch tatsächlich vier verschiedene Dienste parallel laufen und habe kaum noch den Überblick behalten. Drei davon habe ich jetzt gekündigt, aber meinen kleinen Dokumentationskanal behalte ich auf jeden Fall, weil ich dort am Sonntagabend richtig gut abschalten kann.',
                marks: [
                  ['Drei davon habe ich jetzt gekündigt', 'clue'],
                  ['aber meinen kleinen Dokumentationskanal behalte ich auf jeden Fall', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das klingt ziemlich vernünftig. Bei mir ist es ähnlich: Über die Bildqualität auf meinem älteren Fernseher kann ich mich gar nicht beklagen, und für werbefreie Tarife zahle ich notfalls ein paar Euro mehr. Was mir den Feierabend wirklich verdirbt, ist diese endlose Suche: Ich scrolle oft vierzig Minuten lang durch hunderte Vorschaubilder und schalte am Ende genervt ab, ohne überhaupt etwas geschaut zu haben.',
                marks: [
                  ['Über die Bildqualität auf meinem älteren Fernseher kann ich mich gar nicht beklagen', 'trap'],
                  ['für werbefreie Tarife zahle ich notfalls ein paar Euro mehr', 'trap'],
                  ['Ich scrolle oft vierzig Minuten lang durch hunderte Vorschaubilder und schalte am Ende genervt ab', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Miriam hat sämtliche Streaming-Abonnements gekündigt, um wieder häufiger zu lesen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Teilweise-vs.-Komplett-Falle',
                  en: 'Partial-vs.-total trap',
                  ne: 'आंशिक र पूर्ण बीचको जाल',
                },
                evidence: 'Drei davon habe ich jetzt gekündigt, aber meinen kleinen Dokumentationskanal behalte ich auf jeden Fall',
                explain: {
                  en: 'Miriam cancelled three of her four subscriptions, not all of them — she definitely keeps her documentary channel.',
                  ne: 'Miriam ले चारमध्ये तीनवटा सब्सक्रिप्सन मात्र रद्द गरेकी हुन्, सबै होइनन् — उनले डकुमेन्ट्री च्यानल राखेकी नै छन्।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was verdirbt Stefan bei Streaming-Plattformen am meisten die Lust?',
                options: [
                  { key: 'a', label: 'a', text: 'Die schwache Bildschärfe auf älteren Fernsehgeräten.' },
                  { key: 'b', label: 'b', text: 'Das ermüdende Suchen in einer riesigen, unübersichtlichen Auswahl.' },
                  { key: 'c', label: 'c', text: 'Die häufigen Werbepausen mitten in spannenden Filmen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Punkte-Falle',
                  en: 'Ruled-out complaints trap',
                  ne: 'नकारिएका गुनासाको जाल',
                },
                evidence: 'Was mir den Feierabend wirklich verdirbt, ist diese endlose Suche: Ich scrolle oft vierzig Minuten lang durch hunderte Vorschaubilder und schalte am Ende genervt ab',
                explain: {
                  en: 'Stefan has no issue with picture quality and pays for ad-free plans; what spoils his evening is scrolling for forty minutes without picking anything.',
                  ne: 'Stefan लाई पिक्चर क्वालिटी वा विज्ञापनको समस्या छैन; सयौँ विकल्पमा ४० मिनेट स्क्रोल गरेर दिक्क लाग्नु उनको मुख्य समस्या हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Guten Tag! Ich habe draußen am Eingang das Plakat für Ihren monatlichen Brettspielabend gesehen. Braucht man dafür eigentlich einen gültigen Bibliotheksausweis?',
                marks: [
                  ['einen gültigen Bibliotheksausweis', 'clue'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Hallo und willkommen! Einen Ausweis benötigen Sie bei uns nur, wenn Sie Gesellschaftsspiele mit nach Hause ausleihen möchten. Für den offenen Brettspielabend hier im Lesecafé gilt freier Eintritt für alle – man kann einfach vorbeikommen und sich an einen der Tische setzen, ganz ohne Mitgliedschaft.',
                marks: [
                  ['Einen Ausweis benötigen Sie bei uns nur, wenn Sie Gesellschaftsspiele mit nach Hause ausleihen möchten', 'trap'],
                  ['Für den offenen Brettspielabend hier im Lesecafé gilt freier Eintritt für alle', 'answer'],
                  ['ganz ohne Mitgliedschaft', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Das ist ja klasse! Mein elfjähriger Neffe besucht mich nächstes Wochenende und liebt Strategiespiele. Wäre der Freitagabend etwas für ihn, oder soll ich ihm lieber eine große Kennerspiel-Box mit nach Hause nehmen?',
                marks: [
                  ['der Freitagabend', 'trap'],
                  ['eine große Kennerspiel-Box mit nach Hause nehmen', 'trap'],
                ],
              },
              {
                speaker: 'Frau Seifert',
                gender: 'female',
                de: 'Am späten Freitagabend treffen sich überwiegend Erwachsene für mehrstündige Partien ab sechzehn Jahren, und manche Kennerspiele überfordern Einsteiger mit dreißigseitigen Regelheften. Ich lege Ihnen stattdessen unseren begleiteten Familien-Nachmittag am Samstag ans Herz: Dort erklären zwei Freiwillige die Regeln Schritt für Schritt und es sind viele Kinder in seinem Alter dabei.',
                marks: [
                  ['überwiegend Erwachsene für mehrstündige Partien ab sechzehn Jahren', 'trap'],
                  ['überfordern Einsteiger mit dreißigseitigen Regelheften', 'trap'],
                  ['Ich lege Ihnen stattdessen unseren begleiteten Familien-Nachmittag am Samstag ans Herz', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Am offenen Brettspielabend der Bibliothek kann man auch ohne eigenen Bibliotheksausweis teilnehmen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bedingungs-Trennung (Ausleihe vs. Abend)',
                  en: 'Rule-scope split (borrowing vs. event)',
                  ne: 'नियमको दायरा छुट्याउने प्रश्न',
                },
                evidence: 'Für den offenen Brettspielabend hier im Lesecafé gilt freier Eintritt für alle – man kann einfach vorbeikommen und sich an einen der Tische setzen, ganz ohne Mitgliedschaft.',
                explain: {
                  en: 'A library card is only needed to borrow games for home use; anyone can drop into the open board-game evening without membership.',
                  ne: 'घरमा खेल लैजान मात्र लाइब्रेरी कार्ड चाहिन्छ; पुस्तकालयमै हुने खुला बोर्डगेम साँझमा सदस्यताबिना नै सहभागी हुन पाइन्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welches Angebot empfiehlt Frau Seifert für Herrn Kowalskis elfjährigen Neffen?',
                options: [
                  { key: 'a', label: 'a', text: 'Die lange Strategiespiel-Runde am Freitagabend.' },
                  { key: 'b', label: 'b', text: 'Das Ausleihen einer umfangreichen Kennerspiel-Box.' },
                  { key: 'c', label: 'c', text: 'Den betreuten Spielnachmittag für Familien am Samstag.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Vorschläge-Falle',
                  en: 'Rejected-options trap',
                  ne: 'अस्वीकार गरिएका विकल्पको जाल',
                },
                evidence: 'Ich lege Ihnen stattdessen unseren begleiteten Familien-Nachmittag am Samstag ans Herz: Dort erklären zwei Freiwillige die Regeln Schritt für Schritt',
                explain: {
                  en: 'Friday night is for 16+ adults and complex boxes have 30-page manuals, so she recommends Saturday afternoon with volunteers explaining the rules.',
                  ne: 'शुक्रबार रातिको खेल १६ वर्षमाथिका लागि हो र ठूला खेलका नियम गाह्रा हुन्छन्, त्यसैले उनले शनिबार दिउँसोको गाइडेड पारिवारिक कार्यक्रम सुझाउँछिन्।',
                },
              },
            ],
          },

          // --- TEXT 3 (Aufgaben 5–6) ---
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Ein über hundert Jahre alter Turn- und Sportverein in Hannover sorgt derzeit für Gesprächsstoff: Neben Handball und Leichtathletik gibt es dort seit zwei Jahren eine eigene E-Sport-Abteilung. Unser Reporter Tobias Brandt hat ein Training besucht.',
                marks: [
                  ['eine eigene E-Sport-Abteilung', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Als der Verein das Projekt ankündigte, spotteten viele Skeptiker, die Jugendlichen würden künftig nur noch stundenlang regungslos auf Bildschirme starren. Wer heute in die Halle schaut, erlebt das Gegenteil: Vor jeder digitalen Spielrunde stehen fünfundvierzig Minuten gezieltes Aufwärmen, Koordinationsübungen und Haltungstraining auf dem Pflichtprogramm – erst danach gehen die Rechner an.',
                marks: [
                  ['würden künftig nur noch stundenlang regungslos auf Bildschirme starren', 'trap'],
                  ['Vor jeder digitalen Spielrunde stehen fünfundvierzig Minuten gezieltes Aufwärmen, Koordinationsübungen und Haltungstraining auf dem Pflichtprogramm', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Die regulären Beiträge blieben unverändert, und auch die klassischen Ballgruppen laufen stabil weiter. Am meisten verblüfft hat den Vorstand jedoch etwas anderes: Zahlreiche junge Spielerinnen und Spieler helfen inzwischen freiwillig beim jährlichen Sommerfest, pflegen die Vereinswebseite und haben sogar zwei lange unbesetzte Posten im Jugendausschuss übernommen.',
                marks: [
                  ['Die regulären Beiträge blieben unverändert', 'trap'],
                  ['die klassischen Ballgruppen laufen stabil weiter', 'trap'],
                  ['Am meisten verblüfft hat den Vorstand jedoch etwas anderes: Zahlreiche junge Spielerinnen und Spieler helfen inzwischen freiwillig beim jährlichen Sommerfest', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'In der E-Sport-Abteilung des Vereins verbringen die Jugendlichen die gesamte Trainingszeit vor dem Computer.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Vorurteil-Widerlegung-Falle',
                  en: 'Debunked-stereotype trap',
                  ne: 'गलत अनुमान खण्डनको जाल',
                },
                evidence: 'Vor jeder digitalen Spielrunde stehen fünfundvierzig Minuten gezieltes Aufwärmen, Koordinationsübungen und Haltungstraining auf dem Pflichtprogramm – erst danach gehen die Rechner an.',
                explain: {
                  en: 'Sitting motionless at screens was only what skeptics feared. In reality, 45 minutes of physical warm-up and posture training are mandatory before computers are turned on.',
                  ne: 'कम्प्युटरमै मात्र बस्छन् भन्ने कुरा आलोचकको अनुमान मात्र थियो; वास्तवमा हरेक खेलअघि ४५ मिनेट अनिवार्य शारीरिक व्यायाम हुन्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Welcher Nebeneffekt hat den Vereinsvorstand besonders überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Viele junge Mitglieder aus der Gaming-Gruppe engagieren sich nun ehrenamtlich im Verein.' },
                  { key: 'b', label: 'b', text: 'Die monatlichen Mitgliedsbeiträge konnten durch die neue Sparte gesenkt werden.' },
                  { key: 'c', label: 'c', text: 'Traditionelle Sportarten wie Handball haben stark an Mitgliedern verloren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Unverändert-Falle',
                  en: 'Unchanged-detail trap',
                  ne: 'परिवर्तन नभएको तथ्यको जाल',
                },
                evidence: 'Am meisten verblüfft hat den Vorstand jedoch etwas anderes: Zahlreiche junge Spielerinnen und Spieler helfen inzwischen freiwillig beim jährlichen Sommerfest, pflegen die Vereinswebseite und haben sogar zwei lange unbesetzte Posten im Jugendausschuss übernommen.',
                explain: {
                  en: 'Membership fees stayed unchanged and ball sports remained stable. The big surprise is young gamers volunteering for festivals, the website, and youth committees.',
                  ne: 'शुल्क फेरिएन र पुराना खेल पनि यथावत् छन्। मुख्य अचम्मको कुरा के हो भने युवा गेमरहरू क्लबको उत्सव र समितिमा स्वयंसेवी भएर खटिन थाले।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Jannis',
                gender: 'male',
                de: 'Hey Lakshmi, stimmt es wirklich, dass du dein Smartphone am Wochenende komplett ausschaltest und in die Schublade legst? Ich könnte das irgendwie nie durchhalten.',
                marks: [
                  ['am Wochenende komplett ausschaltest und in die Schublade legst', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Ganz ausschalten kann ich es gar nicht, Jannis, weil mich meine Eltern aus Kathmandu oft am Sonntagmorgen anrufen. Aber ich schalte den Bildschirm am Freitagabend auf Schwarz-Weiß und habe sämtliche Kurzvideo-Apps gelöscht. Ohne bunte Benachrichtigungen greife ich fast automatisch seltener zum Gerät. Aber was hast du da eigentlich um den Hals hängen – eine alte Filmkamera?',
                marks: [
                  ['Ganz ausschalten kann ich es gar nicht', 'answer'],
                  ['ich schalte den Bildschirm am Freitagabend auf Schwarz-Weiß und habe sämtliche Kurzvideo-Apps gelöscht', 'clue'],
                ],
              },
              {
                speaker: 'Jannis',
                gender: 'male',
                de: 'Ja, mein digitales Modell funktioniert zwar tadellos, und an Ausstellungen oder den Verkauf von Abzügen denke ich überhaupt nicht. Mir wurde nur irgendwann klar, dass ich im Urlaub tausend Handyfotos knipse und keines davon je wieder anschaue. Mit einem Film von sechsunddreißig Bildern muss ich vorher kurz innehalten, das Licht prüfen und genieße den Spaziergang plötzlich viel bewusster.',
                marks: [
                  ['mein digitales Modell funktioniert zwar tadellos', 'trap'],
                  ['an Ausstellungen oder den Verkauf von Abzügen denke ich überhaupt nicht', 'trap'],
                  ['Mit einem Film von sechsunddreißig Bildern muss ich vorher kurz innehalten, das Licht prüfen und genieße den Spaziergang plötzlich viel bewusster', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Lakshmi schaltet ihr Smartphone an Wochenenden grundsätzlich vollständig aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Absolutheits-Falle („vollständig aus“)',
                  en: 'All-or-nothing trap',
                  ne: 'पूर्ण प्रतिबन्धको जाल',
                },
                evidence: 'Ganz ausschalten kann ich es gar nicht, Jannis, weil mich meine Eltern aus Kathmandu oft am Sonntagmorgen anrufen.',
                explain: {
                  en: 'Lakshmi keeps her phone on so her parents in Kathmandu can call on Sunday mornings; she only switches to greyscale and removes short-video apps.',
                  ne: 'काठमाडौंबाट आमाबुबाको फोन आउने भएकाले लक्ष्मी फोन पूरै बन्द गर्दिनन्; उनी स्क्रिन कालो-सेतो बनाउँछिन् र छोटा भिडियो एप मात्र हटाउँछिन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Warum fotografiert Jannis in seiner Freizeit wieder mit einer analogen Kamera?',
                options: [
                  { key: 'a', label: 'a', text: 'Seine digitale Kamera ist vor Kurzem unbrauchbar geworden.' },
                  { key: 'b', label: 'b', text: 'Die begrenzte Bilderzahl hilft ihm, Momente ruhiger und bewusster zu erleben.' },
                  { key: 'c', label: 'c', text: 'Er plant den Verkauf seiner Fotos in einer kleinen Stadtteilgalerie.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verneinte-Gründe-Falle',
                  en: 'Negated-motives trap',
                  ne: 'नकारिएका कारणको जाल',
                },
                evidence: 'Mit einem Film von sechsunddreißig Bildern muss ich vorher kurz innehalten, das Licht prüfen und genieße den Spaziergang plötzlich viel bewusster.',
                explain: {
                  en: 'His digital camera works fine and he has no plans to sell prints; having only 36 frames slows him down so he enjoys walks more mindfully.',
                  ne: 'उनको डिजिटल क्यामेरा ठीकै छ र फोटो बेच्ने सोच पनि छैन; एउटा रिलमा ३६ वटा मात्र फोटो खिच्न मिल्ने हुँदा बिस्तारै सोचविचार गरेर रमाउन पाइन्छ।',
                },
              },
            ],
          },

          // --- TEXT 5 (Aufgaben 9–10) ---
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein Tipp für alle, die am kommenden Sonntag einmal etwas mit den Händen gestalten wollen: Das Nachbarschaftshaus lädt wieder zur Kreativwerkstatt „Analog statt Algorithmus“ ein. Projektleiterin Petra Novak verrät uns die Details.',
                marks: [
                  ['Kreativwerkstatt „Analog statt Algorithmus“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Novak',
                gender: 'female',
                de: 'Der Eintritt ist wie immer komplett kostenlos, allerdings stehen uns an den Werkbänken nur sechzehn Plätze zur Verfügung. Deshalb bitten wir alle Interessierten unbedingt darum, sich spätestens sieben Tage vor dem jeweiligen Termin online oder telefonisch verbindlich anzumelden – spontan vorbeikommen klappt leider nicht.',
                marks: [
                  ['Der Eintritt ist wie immer komplett kostenlos', 'trap'],
                  ['sich spätestens sieben Tage vor dem jeweiligen Termin online oder telefonisch verbindlich anzumelden', 'answer'],
                ],
              },
              {
                speaker: 'Frau Novak',
                gender: 'female',
                de: 'Nachdem wir im letzten Herbst defekte Spielkonsolen repariert haben und für das kommende Frühjahr ein Kurs zum Programmieren kleiner Lernspiele geplant ist, dreht sich an diesem Sonntag alles um nachhaltiges Spieldesign: Gemeinsam entwerfen und basteln wir eigene Brettspiele komplett aus altem Karton, Holzresten und Kronkorken.',
                marks: [
                  ['im letzten Herbst defekte Spielkonsolen repariert haben', 'trap'],
                  ['für das kommende Frühjahr ein Kurs zum Programmieren kleiner Lernspiele geplant ist', 'trap'],
                  ['Gemeinsam entwerfen und basteln wir eigene Brettspiele komplett aus altem Karton, Holzresten und Kronkorken', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für die Teilnahme an der Kreativwerkstatt ist eine rechtzeitige vorherige Anmeldung erforderlich.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Kostenlos-vs.-Anmeldepflicht-Falle',
                  en: 'Free-entry vs. registration trap',
                  ne: 'नि:शुल्क भए पनि दर्ता अनिवार्य हुने जाल',
                },
                evidence: 'Deshalb bitten wir alle Interessierten unbedingt darum, sich spätestens sieben Tage vor dem jeweiligen Termin online oder telefonisch verbindlich anzumelden',
                explain: {
                  en: 'Even though entry is free, only 16 workbench seats exist, so participants must register at least seven days ahead.',
                  ne: 'प्रवेश नि:शुल्क भए पनि १६ सिट मात्र भएकाले कम्तीमा सात दिनअघि नै अनलाइन वा फोनबाट नाम टिपाउन अनिवार्य छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was steht bei der Kreativwerkstatt am kommenden Sonntag auf dem Programm?',
                options: [
                  { key: 'a', label: 'a', text: 'Das gemeinsame Reparieren kaputter Spielkonsolen.' },
                  { key: 'b', label: 'b', text: 'Das Programmieren einfacher Lernspiele am Computer.' },
                  { key: 'c', label: 'c', text: 'Das Entwickeln eigener Brettspiele aus wiederverwerteten Materialien.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zeitfenster-Verwechslung (Herbst / Frühjahr / Sonntag)',
                  en: 'Timeline mix-up (past / future / now)',
                  ne: 'समय फरक पारेर झुक्याउने जाल',
                },
                evidence: 'dreht sich an diesem Sonntag alles um nachhaltiges Spieldesign: Gemeinsam entwerfen und basteln wir eigene Brettspiele komplett aus altem Karton, Holzresten und Kronkorken.',
                explain: {
                  en: 'Console repair was last autumn and programming is planned for next spring; this Sunday focuses on building original board games from recycled cardboard and wood.',
                  ne: 'कन्सोल मर्मत पोहोर शरदमा भयो र प्रोग्रामिङ आउने वसन्तमा छ; यसपालिको आइतबार पुराना कार्डबोर्ड र काठबाट आफ्नै बोर्डगेम बनाइन्छ।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Radiointerview (2× ZWEIMAL · 1 Clip · Aufgaben 11–16)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Radiointerview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören im Radio ein Interview mit der Medienpsychologin Dr. Katja Lindner über Gaming-Prävention und einen gesunden Umgang mit Computerspielen. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange leitet Dr. Katja Lindner bereits die Beratungsstelle für digitale Spielkultur?',
          options: [
            { key: 'a', label: 'a', text: 'Seit sechs Jahren.' },
            { key: 'b', label: 'b', text: 'Seit zwei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit zehn Jahren.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Herzlich willkommen bei unserer Sendung „Alltag digital“. Mein Gast im Studio ist die Medienpsychologin Doktor Katja Lindner, die seit genau sechs Jahren eine Beratungsstelle für digitale Spielkultur leitet. Frau Doktor Lindner, viele Eltern erschrecken sofort, wenn ihr Kind in den Schulferien vier Stunden täglich spielt. Ab wann sprechen Fachleute eigentlich wirklich von problematischem Spielverhalten?',
                marks: [
                  ['seit genau sechs Jahren', 'clue'],
                  ['vier Stunden täglich spielt', 'trap'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'Die reine Stundenzahl allein ist ein völlig unzuverlässiger Maßstab – jemand kann in den Ferien begeistert an einem Turnier teilnehmen und trotzdem völlig gesund leben. Ernst wird es nach medizinischen Kriterien erst dann, wenn das Spielen über Monate hinweg systematisch Schlaf, Schule, Arbeit und reale Freundschaften verdrängt und Betroffene trotz klarer negativer Folgen die Kontrolle über das Aufhören verlieren.',
                marks: [
                  ['Die reine Stundenzahl allein ist ein völlig unzuverlässiger Maßstab', 'trap'],
                  ['wenn das Spielen über Monate hinweg systematisch Schlaf, Schule, Arbeit und reale Freundschaften verdrängt und Betroffene trotz klarer negativer Folgen die Kontrolle über das Aufhören verlieren', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'In der Forschung wird heute stark über bestimmte Spielmechaniken diskutiert, etwa tägliche Anmelde-Belohnungen oder kostenpflichtige Zufallskisten. Machen solche Elemente moderne Spiele einfach nur abwechslungsreicher?',
                marks: [
                  ['einfach nur abwechslungsreicher', 'trap'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'Leider geht es dabei selten um kreatives Spieldesign oder bessere Geschichten. Tägliche Pflichtaufgaben erzeugen gezielt die Angst, etwas zu verpassen, wenn man nur einen einzigen Tag pausiert. Und kostenpflichtige Zufallskisten nutzen psychologisch genau jene unvorhersehbaren Gewinnreize aus, die wir sonst aus dem Glücksspiel kennen – das bindet gerade Jugendliche künstlich ans Spiel.',
                marks: [
                  ['selten um kreatives Spieldesign oder bessere Geschichten', 'trap'],
                  ['erzeugen gezielt die Angst, etwas zu verpassen', 'clue'],
                  ['nutzen psychologisch genau jene unvorhersehbaren Gewinnreize aus, die wir sonst aus dem Glücksspiel kennen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn Konflikte am Esstisch eskalieren, greifen viele Eltern als letzte Lösung zu einem strengen Komplettverbot für Konsole und Rechner. Führt das erfahrungsgemäß zum Erfolg?',
                marks: [
                  ['strengen Komplettverbot', 'clue'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'In der Beratung erleben wir fast immer das Gegenteil. Ein pauschales Verbot löst weder Leistungsdruck noch Einsamkeit – also die eigentlichen Gründe für die Flucht ins Spiel. Häufig weichen Jugendliche dann heimlich auf das Smartphone im Bett oder auf Geräte bei Freunden aus, und zugleich zerbricht das Vertrauen, das man für ehrliche Gespräche dringend braucht.',
                marks: [
                  ['erleben wir fast immer das Gegenteil', 'clue'],
                  ['weichen Jugendliche dann heimlich auf das Smartphone im Bett oder auf Geräte bei Freunden aus, und zugleich zerbricht das Vertrauen', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Was funktioniert im Familienalltag denn deutlich besser als bloße Kontrolle oder technische Sperrprogramme?',
                marks: [
                  ['bloße Kontrolle oder technische Sperrprogramme', 'trap'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'Echtes Interesse ohne erhobenen Zeigefinger! Ich rate Eltern immer, sich einmal pro Woche dazuzusetzen, sich das Lieblingsspiel vom eigenen Kind erklären zu lassen und selbst eine Runde mitzuspielen. Wer versteht, warum ein Spiel fasziniert und wann eine Runde logisch endet, kann viel leichter faire, verbindliche Wochenabsprachen treffen, die beide Seiten respektieren.',
                marks: [
                  ['sich einmal pro Woche dazuzusetzen, sich das Lieblingsspiel vom eigenen Kind erklären zu lassen und selbst eine Runde mitzuspielen', 'answer'],
                  ['faire, verbindliche Wochenabsprachen treffen', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Bei all den Warnungen gerät oft aus dem Blick, warum Millionen Menschen weltweit so gern spielen. Gibt es aus psychologischer Sicht auch klare Stärken digitaler Mehrspieler-Spiele?',
                marks: [
                  ['klare Stärken digitaler Mehrspieler-Spiele', 'clue'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'Unbedingt, und man sollte das Hobby keinesfalls verteufeln! Gut gemachte kooperative Online-Spiele trainieren unter Zeitdruck Kommunikation, strategisches Problemlösen und echte Teamfähigkeit. Gerade zurückhaltende Jugendliche oder Studierende, die weit weg von ihrer Heimat leben, pflegen über gemeinsame Spielabende oft verlässliche Freundschaften über tausende Kilometer hinweg.',
                marks: [
                  ['kooperative Online-Spiele trainieren unter Zeitdruck Kommunikation, strategisches Problemlösen und echte Teamfähigkeit', 'answer'],
                  ['pflegen über gemeinsame Spielabende oft verlässliche Freundschaften', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Abschluss: Was müsste sich aus Ihrer Sicht auf politischer Ebene als Nächstes ändern, um Kinder und Jugendliche wirksamer zu schützen?',
                marks: [
                  ['auf politischer Ebene', 'clue'],
                ],
              },
              {
                speaker: 'Doktor Lindner',
                gender: 'female',
                de: 'Ein pauschales Spielverbot für Minderjährige wäre ebenso unrealistisch wie der bloße Appell an überforderte Eltern. Viel wirksamer wäre eine klare gesetzliche Regelung, die kostenpflichtige Zufallskisten, künstliche Zeitdruck-Angebote und versteckte In-App-Käufe in allen Spielen mit Jugendfreigabe konsequent untersagt. Der Markt regelt diese Schutzgrenzen nämlich nachweislich nicht von selbst.',
                marks: [
                  ['Ein pauschales Spielverbot für Minderjährige wäre ebenso unrealistisch', 'trap'],
                  ['der bloße Appell an überforderte Eltern', 'trap'],
                  ['eine klare gesetzliche Regelung, die kostenpflichtige Zufallskisten, künstliche Zeitdruck-Angebote und versteckte In-App-Käufe in allen Spielen mit Jugendfreigabe konsequent untersagt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Woran erkennt man laut Dr. Katja Lindner tatsächlich problematisches Spielverhalten?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Spielen verdrängt dauerhaft Schlaf, Pflichten und Kontakte bei gleichzeitigem Kontrollverlust.' },
                  { key: 'b', label: 'b', text: 'Ein Jugendlicher spielt in den Schulferien mehr als vier Stunden pro Tag.' },
                  { key: 'c', label: 'c', text: 'Eine Person nimmt regelmäßig an organisierten Online-Turnieren teil.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Stundenzahl-Falle',
                  en: 'Hours-threshold trap',
                  ne: 'घण्टा गनेर झुक्किने जाल',
                },
                evidence: 'wenn das Spielen über Monate hinweg systematisch Schlaf, Schule, Arbeit und reale Freundschaften verdrängt und Betroffene trotz klarer negativer Folgen die Kontrolle über das Aufhören verlieren.',
                explain: {
                  en: 'She calls sheer daily hours unreliable and says holiday tournaments can be healthy; real addiction involves months of crowding out sleep, duties, and relationships plus losing control.',
                  ne: 'घण्टा मात्र हेरेर हुँदैन र बिदामा प्रतियोगिता खेल्नु सामान्य हुन सक्छ; महिनौँसम्म निद्रा, पढाइ र सम्बन्ध बिगार्दै रोक्नै नसक्ने अवस्था मात्र गम्भीर हो।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie bewertet die Psychologin tägliche Anmelde-Boni und kostenpflichtige Zufallskisten?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie verbessern vor allem die erzählerische Qualität moderner Spiele.' },
                  { key: 'b', label: 'b', text: 'Sie helfen Jugendlichen dabei, feste Pausen im Alltag einzuhalten.' },
                  { key: 'c', label: 'c', text: 'Sie binden Spielende durch Verlustangst und glücksspielähnliche Reize künstlich an das Spiel.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Widerlegte-Behauptung-Falle',
                  en: 'Refuted-claim trap',
                  ne: 'खण्डन गरिएको दाबीको जाल',
                },
                evidence: 'erzeugen gezielt die Angst, etwas zu verpassen ... nutzen psychologisch genau jene unvorhersehbaren Gewinnreize aus, die wir sonst aus dem Glücksspiel kennen – das bindet gerade Jugendliche künstlich ans Spiel.',
                explain: {
                  en: 'She rejects the idea that these features improve storytelling; instead they create fear of missing out and use gambling-like reward loops.',
                  ne: 'यस्ता फिचरले कथा राम्रो बनाउँदैनन्; बरु छुट्ने डर र जुवाजस्तै अनिश्चित इनामको लत लगाएर युवालाई बाँधेर राख्छन्।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Warum hält Dr. Lindner strikte Spielverbote durch Eltern für problematisch?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil Jugendliche dadurch das Interesse an jeglicher Freizeitgestaltung verlieren.' },
                  { key: 'b', label: 'b', text: 'Weil sie oft zu heimlichem Spielen führen und das gegenseitige Vertrauen beschädigen.' },
                  { key: 'c', label: 'c', text: 'Weil Eltern solche Verbote rechtlich gar nicht durchsetzen dürfen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Folgen-Genauigkeit',
                  en: 'Stated-consequence check',
                  ne: 'सही परिणाम चिन्ने प्रश्न',
                },
                evidence: 'Häufig weichen Jugendliche dann heimlich auf das Smartphone im Bett oder auf Geräte bei Freunden aus, und zugleich zerbricht das Vertrauen, das man für ehrliche Gespräche dringend braucht.',
                explain: {
                  en: 'Blanket bans do not fix underlying stress or loneliness; teens end up gaming secretly on phones or at friends’ houses while trust breaks down.',
                  ne: 'पूर्ण प्रतिबन्धले भित्री कारण हटाउँदैन; बरु किशोरकिशोरी राति लुकेर वा साथीकोमा खेल्न थाल्छन् र आमाबाबुसँगको विश्वास टुट्छ।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Was empfiehlt die Expertin Eltern im konkreten Umgang mit dem Hobby ihrer Kinder?',
                options: [
                  { key: 'a', label: 'a', text: 'Regelmäßig selbst mitzuspielen und gemeinsam klare Wochenregeln auszuhandeln.' },
                  { key: 'b', label: 'b', text: 'Möglichst strenge technische Sperrprogramme auf allen Geräten zu installieren.' },
                  { key: 'c', label: 'c', text: 'Sich vollständig aus den digitalen Freizeitinteressen der Kinder herauszuhalten.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Kontrolle-vs.-Dialog-Falle',
                  en: 'Control vs. dialogue trap',
                  ne: 'नियन्त्रण र संवाद बीचको जाल',
                },
                evidence: 'sich einmal pro Woche dazuzusetzen, sich das Lieblingsspiel vom eigenen Kind erklären zu lassen und selbst eine Runde mitzuspielen. ... faire, verbindliche Wochenabsprachen treffen',
                explain: {
                  en: 'Instead of relying on technical blockers, she advises sitting down once a week to learn and play the game together, making fair weekly agreements much easier.',
                  ne: 'प्राविधिक ब्लकर मात्र राख्नुको सट्टा हप्तामा एक पटक बच्चासँगै बसेर खेल बुझ्ने, सँगै खेल्ने र आपसी सहमतिमा साप्ताहिक नियम बनाउने सुझाव दिन्छिन्।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welchen Vorteil kooperativer Mehrspieler-Spiele betont Dr. Lindner?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie ersetzen körperliche Bewegung in Sportvereinen problemlos.' },
                  { key: 'b', label: 'b', text: 'Sie sorgen automatisch für bessere Noten in naturwissenschaftlichen Fächern.' },
                  { key: 'c', label: 'c', text: 'Sie fördern Teamarbeit, Problemlösung und Freundschaften auch über große Distanzen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Unstated-benefit trap',
                  ne: 'पाठमै नभएको फाइदाको जाल',
                },
                evidence: 'Gut gemachte kooperative Online-Spiele trainieren unter Zeitdruck Kommunikation, strategisches Problemlösen und echte Teamfähigkeit. ... pflegen über gemeinsame Spielabende oft verlässliche Freundschaften über tausende Kilometer hinweg.',
                explain: {
                  en: 'She highlights teamwork, communication, strategic problem-solving, and keeping close friendships alive across long distances.',
                  ne: 'सहकार्यमूलक अनलाइन खेलले टिमवर्क, समस्या समाधान र टाढा रहेका साथीहरूसँगको सम्बन्ध बलियो बनाउन सघाउँछ भन्ने उनको भनाइ छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche politische Maßnahme fordert die Medienpsychologin vorrangig?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein generelles Verbot von Online-Spielen für alle Personen unter achtzehn Jahren.' },
                  { key: 'b', label: 'b', text: 'Ein gesetzliches Verbot bezahlter Zufallskisten und manipulativer Kaufanreize in Jugendspielen.' },
                  { key: 'c', label: 'c', text: 'Eine rein freiwillige Selbstverpflichtung der Spielehersteller ohne staatliche Gesetze.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Abgelehnte-Extreme-Falle',
                  en: 'Rejected-extremes trap',
                  ne: 'अस्वीकार गरिएका अतिवादी विकल्पको जाल',
                },
                evidence: 'eine klare gesetzliche Regelung, die kostenpflichtige Zufallskisten, künstliche Zeitdruck-Angebote und versteckte In-App-Käufe in allen Spielen mit Jugendfreigabe konsequent untersagt.',
                explain: {
                  en: 'She rejects both a blanket youth gaming ban and relying on market self-regulation, demanding laws banning paid loot boxes and manipulative purchase traps in youth-rated games.',
                  ne: 'उनी पूरै प्रतिबन्ध र कम्पनीकै भर पर्नु दुवै अस्वीकार गर्दै युवाका खेलमा पैसा लाग्ने लुटबक्स र झुक्याउने खरिद नियम कानुनबाटै रोक्न माग गर्छिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Gesprächsrunde (1× EINMAL · 3 Sprecher · Aufgaben 17–22)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Gesprächsrunde',
        plays: 1,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Vereinskultur im Wandel: Wie verändert sich das Ehrenamt?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Bernd Hartmann (b) oder Sina Albers (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer begrüßt die Gäste zur Sendung über den Wandel der Vereinskultur?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
            { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Guten Abend und herzlich willkommen zu unserer Gesprächsrunde über die Zukunft der Vereinskultur. Bei mir sitzen Bernd Hartmann, langjähriger Vorsitzender eines Sport- und Kulturvereins, sowie die Soziologin Sina Albers, die zum freiwilligen Engagement forscht. Herr Hartmann, überall liest man von Vereinen, die händeringend Vorstände suchen. Fehlt den Menschen heute einfach die Lust am Gemeinwohl?',
                marks: [
                  ['Fehlt den Menschen heute einfach die Lust am Gemeinwohl', 'trap'],
                ],
              },
              {
                speaker: 'Bernd Hartmann (Vereinsvorsitzender)',
                gender: 'male',
                de: 'Am fehlenden guten Willen liegt es aus meiner Sicht am allerwenigsten. Was hilfsbereite Mitglieder wirklich abschreckt, ist der gewaltige Berg an Bürokratie: Strenge Datenschutzformulare, komplizierte Steuererklärungen und die persönliche Haftung für Vereinsvorstände sorgen dafür, dass viele nach einem Blick in die Akten dankend abwinken.',
                marks: [
                  ['Am fehlenden guten Willen liegt es aus meiner Sicht am allerwenigsten', 'clue'],
                  ['Was hilfsbereite Mitglieder wirklich abschreckt, ist der gewaltige Berg an Bürokratie: Strenge Datenschutzformulare, komplizierte Steuererklärungen und die persönliche Haftung', 'answer'],
                ],
              },
              {
                speaker: 'Sina Albers (Soziologin)',
                gender: 'female',
                de: 'Das deckt sich eins zu eins mit unseren bundesweiten Befragungen. Die beliebte Klage, junge Menschen seien heute egoistischer und weniger hilfsbereit als frühere Generationen, lässt sich durch Zahlen überhaupt nicht belegen. Die Bereitschaft zu helfen ist stabil hoch – nur wollen sich Berufseinsteiger wegen häufiger Jobwechsel nicht mehr für zehn Jahre an ein einziges Amt binden, sondern lieber zeitlich begrenzte Projekte anpacken.',
                marks: [
                  ['Die beliebte Klage, junge Menschen seien heute egoistischer und weniger hilfsbereit als frühere Generationen, lässt sich durch Zahlen überhaupt nicht belegen', 'answer'],
                  ['lieber zeitlich begrenzte Projekte anpacken', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Das kommt mir sehr vertraut vor! Als ich vor fünf Jahren beruflich nach Hamburg zog, kannte ich zunächst niemanden. In einen klassischen Verein mit Jahresbeitrag wollte ich noch nicht eintreten, aber bei einem dreimonatigen Nachbarschaftsprojekt zum Anlegen eines Gemeinschaftsgartens habe ich sofort mitgemacht – und genau dort meine engsten Freunde in der Stadt gefunden.',
                marks: [
                  ['Als ich vor fünf Jahren beruflich nach Hamburg zog', 'clue'],
                  ['bei einem dreimonatigen Nachbarschaftsprojekt zum Anlegen eines Gemeinschaftsgartens habe ich sofort mitgemacht – und genau dort meine engsten Freunde in der Stadt gefunden', 'answer'],
                ],
              },
              {
                speaker: 'Bernd Hartmann (Vereinsvorsitzender)',
                gender: 'male',
                de: 'Genau aus solchen Rückmeldungen haben wir bei uns im Verein endlich gelernt. Früher lag fast die gesamte Organisation von Veranstaltungen und Finanzen bei zwei völlig erschöpften Personen. Letztes Jahr haben wir diese großen Posten radikal in kleine, überschaubare Mikro-Aufgaben von zwei Stunden pro Monat aufgeteilt – plötzlich haben sich binnen drei Wochen sechs neue Freiwillige gemeldet.',
                marks: [
                  ['haben wir diese großen Posten radikal in kleine, überschaubare Mikro-Aufgaben von zwei Stunden pro Monat aufgeteilt – plötzlich haben sich binnen drei Wochen sechs neue Freiwillige gemeldet', 'answer'],
                ],
              },
              {
                speaker: 'Sina Albers (Soziologin)',
                gender: 'female',
                de: 'Das ist ein Musterbeispiel für moderne Vereinsarbeit! Allerdings dürfen Kommunen und Politik die Vereine damit nicht allein lassen. Statt einmal im Jahr feierlich Urkunden zu überreichen, bräuchten wir in jeder Stadt übersichtliche digitale Engagement-Börsen sowie ein unbürokratisches Recht auf zwei bezahlte Freistellungstage pro Jahr für zivilgesellschaftliche Arbeit.',
                marks: [
                  ['Statt einmal im Jahr feierlich Urkunden zu überreichen', 'trap'],
                  ['bräuchten wir in jeder Stadt übersichtliche digitale Engagement-Börsen sowie ein unbürokratisches Recht auf zwei bezahlte Freistellungstage pro Jahr', 'answer'],
                ],
              },
              {
                speaker: 'Bernd Hartmann (Vereinsvorsitzender)',
                gender: 'male',
                de: 'Solche Freistellungstage wären gerade für unsere Jugendtrainerinnen eine riesige Entlastung, wenn am Wochenende Turniere organisiert werden müssen.',
                marks: [
                  ['eine riesige Entlastung', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Spannend finde ich übrigens auch eine Zahl aus dem aktuellen Freizeitbericht, den ich vor der Sendung gelesen habe: Während einige Traditionsvereine schrumpfen, wachsen informelle Laufgruppen, offene Brettspiel-Treffs und Fahrradselbsthilfewerkstätten ohne feste Satzung gerade rasant – offenbar suchen Menschen Gemeinschaft heute einfach auf neuen Wegen.',
                marks: [
                  ['wachsen informelle Laufgruppen, offene Brettspiel-Treffs und Fahrradselbsthilfewerkstätten ohne feste Satzung gerade rasant', 'answer'],
                ],
              },
              {
                speaker: 'Sina Albers (Soziologin)',
                gender: 'female',
                de: 'Ganz genau – die Sehnsucht nach echten Begegnungen abseits der Bildschirme ist ungebrochen. Wenn Traditionsvereine und junge Initiativen künftig öfter Räume teilen, profitieren am Ende beide Seiten.',
                marks: [
                  ['die Sehnsucht nach echten Begegnungen abseits der Bildschirme ist ungebrochen', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Das ist ein wunderbares Schlusswort. Herzlichen Dank Ihnen beiden für diesen lebendigen Austausch.',
                marks: [
                  ['Herzlichen Dank Ihnen beiden', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer macht vor allem komplizierte Vorschriften und Haftungsrisiken für den Mangel an Vorständen verantwortlich?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Bestätigung-vs.-Urheber-Falle',
                  en: 'Endorser vs. originator trap',
                  ne: 'समर्थन गर्ने र मूल तर्क राख्ने छुट्याउने जाल',
                },
                evidence: 'Was hilfsbereite Mitglieder wirklich abschreckt, ist der gewaltige Berg an Bürokratie: Strenge Datenschutzformulare, komplizierte Steuererklärungen und die persönliche Haftung',
                explain: {
                  en: 'Sina Albers briefly confirms his point afterward, but club chairman Bernd Hartmann is the one who identifies bureaucracy, tax rules, and liability as the main deterrent.',
                  ne: 'Sina ले पछि समर्थन त गर्छिन्, तर कागजी प्रक्रिया, कर र व्यक्तिगत जोखिम मुख्य बाधक हुन् भनेर उठाउने क्लब अध्यक्ष Bernd Hartmann हुन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer weist das Vorurteil zurück, dass jüngere Generationen weniger hilfsbereit seien?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Studien-Aussage-Zuordnung',
                  en: 'Survey-evidence attribution',
                  ne: 'अनुसन्धानको तथ्य चिन्ने प्रश्न',
                },
                evidence: 'Die beliebte Klage, junge Menschen seien heute egoistischer und weniger hilfsbereit als frühere Generationen, lässt sich durch Zahlen überhaupt nicht belegen.',
                explain: {
                  en: 'Sociologist Sina Albers cites nationwide survey data showing willingness to help remains high, just focused on shorter projects.',
                  ne: 'समाजशास्त्री Sina Albers ले तथ्यांक देखाउँदै युवा पुस्ता कम सहयोगी भयो भन्ने आरोप गलत रहेको स्पष्ट पार्छिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer erzählt, nach einem Umzug über ein zeitlich begrenztes Projekt neue Freundschaften geknüpft zu haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Überraschung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Als ich vor fünf Jahren beruflich nach Hamburg zog ... bei einem dreimonatigen Nachbarschaftsprojekt zum Anlegen eines Gemeinschaftsgartens habe ich sofort mitgemacht – und genau dort meine engsten Freunde in der Stadt gefunden.',
                explain: {
                  en: 'The host (Frau Richter) shares her own personal experience of making close friends in Hamburg through a three-month community garden project.',
                  ne: 'प्रस्तोता Frau Richter आफैँले ह्याम्बर्ग सर्दा तीन महिने सामुदायिक बगैँचा प्रोजेक्टबाट नजिकका साथी बनाएको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer berichtet von schnellem Erfolg nach der Aufteilung großer Ämter in kleine Aufgabenpakete?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Praxis-vs.-Theorie-Falle',
                  en: 'Practice vs. theory attribution',
                  ne: 'व्यावहारिक अनुभव र सिद्धान्त छुट्याउने जाल',
                },
                evidence: 'Letztes Jahr haben wir diese großen Posten radikal in kleine, überschaubare Mikro-Aufgaben von zwei Stunden pro Monat aufgeteilt – plötzlich haben sich binnen drei Wochen sechs neue Freiwillige gemeldet.',
                explain: {
                  en: 'Bernd Hartmann describes how splitting two exhausting roles into two-hour monthly micro-tasks brought in six new volunteers within three weeks.',
                  ne: 'ठूला पदलाई महिनामा दुई घण्टाको सानो काममा बाँड्दा तीन हप्तामै छ जना नयाँ स्वयंसेवी भेटिएको अनुभव Bernd Hartmann को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer fordert lokale Online-Plattformen und bezahlte freie Tage für freiwilliges Engagement?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zustimmungs-Falle',
                  en: 'Short-agreement trap',
                  ne: 'छोटो सहमतिमा झुक्किने जाल',
                },
                evidence: 'bräuchten wir in jeder Stadt übersichtliche digitale Engagement-Börsen sowie ein unbürokratisches Recht auf zwei bezahlte Freistellungstage pro Jahr für zivilgesellschaftliche Arbeit.',
                explain: {
                  en: 'Hartmann welcomes the idea afterward, but Sina Albers is the speaker who proposes municipal digital matching portals and two paid volunteer days per year.',
                  ne: 'Hartmann ले पछि समर्थन गर्छन्, तर हरेक सहरमा डिजिटल प्लेटफर्म र वर्षमा दुई दिन तलबसहित स्वयंसेवा बिदा माग गर्ने Sina Albers हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer zitiert einen Bericht, laut dem informelle Freizeitgruppen ohne feste Satzung starken Zulauf haben?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Bernd Hartmann (Vereinsvorsitzender)' },
                  { key: 'c', label: 'c', text: 'Sina Albers (Soziologin für Engagementforschung)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Expertenrolle-Tausch-Falle',
                  en: 'Expected-researcher swap trap',
                  ne: 'अनुसन्धानकर्ता ठानेर झुक्किने जाल',
                },
                evidence: 'eine Zahl aus dem aktuellen Freizeitbericht, den ich vor der Sendung gelesen habe: ... wachsen informelle Laufgruppen, offene Brettspiel-Treffs und Fahrradselbsthilfewerkstätten ohne feste Satzung gerade rasant',
                explain: {
                  en: 'You might guess the sociologist, but it is actually the host (Frau Richter) who cites the latest leisure report near the end of the talk.',
                  ne: 'समाजशास्त्रीले भनिन् जस्तो लाग्न सक्छ, तर अनौपचारिक समूह तीव्र रूपमा बढेको तथ्यांक अन्त्यतिर प्रस्तोता Frau Richter ले सुनाउँछिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 4 · Vortrag (2× ZWEIMAL · 1 Clip · Aufgaben 23–30)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vortrag',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören einen Vortrag des Verhaltensökonomen Dr. Philipp Brenner über die Aufmerksamkeitsökonomie und den Schutz erholsamer Freizeit. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Im Rahmen welcher Veranstaltung hält Dr. Philipp Brenner seinen Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer internationalen Messe für Spielehersteller.' },
            { key: 'b', label: 'b', text: 'Bei einer Elternversammlung an einem Gymnasium.' },
            { key: 'c', label: 'c', text: 'Bei einer öffentlichen Vortragsreihe über Alltag und Digitalisierung.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Guten Abend, meine Damen und Herren! Ich freue mich sehr, heute im Rahmen dieser öffentlichen Vortragsreihe über Alltag und Digitalisierung zu Ihnen zu sprechen. Unser Thema klingt zunächst abstrakt, betrifft aber fast jede freie Minute nach Feierabend: die sogenannte Aufmerksamkeitsökonomie.',
                marks: [
                  ['öffentlichen Vortragsreihe über Alltag und Digitalisierung', 'clue'],
                  ['Aufmerksamkeitsökonomie', 'clue'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Beginnen wir mit einem hartnäckigen Missverständnis: Viele Nutzerinnen und Nutzer glauben, soziale Netzwerke und Videoplattformen seien kostenlos, weil keine monatliche Rechnung eintrifft. Ökonomisch betrachtet stimmt das keineswegs. Die Währung, mit der wir zahlen, ist unsere knappe wache Freizeit – jede Minute Verweildauer wird gemessen und möglichst gewinnbringend an Werbekunden weiterverkauft.',
                marks: [
                  ['glauben, soziale Netzwerke und Videoplattformen seien kostenlos', 'trap'],
                  ['Die Währung, mit der wir zahlen, ist unsere knappe wache Freizeit – jede Minute Verweildauer wird gemessen und möglichst gewinnbringend an Werbekunden weiterverkauft', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Um diese Verweildauer zu maximieren, arbeiten Plattformen gezielt mit unvorhersehbaren Belohnungsschleifen. Das einfache Herunterziehen einer Seite zum Aktualisieren ahmt psychologisch exakt den Hebel eines Spielautomaten nach: Weil man nie weiß, ob beim nächsten Laden eine spannende Nachricht oder Belangloses erscheint, schaut das Gehirn viel häufiger nach, als es echtem Interesse entspräche.',
                marks: [
                  ['arbeiten Plattformen gezielt mit unvorhersehbaren Belohnungsschleifen', 'clue'],
                  ['Weil man nie weiß, ob beim nächsten Laden eine spannende Nachricht oder Belangloses erscheint, schaut das Gehirn viel häufiger nach, als es echtem Interesse entspräche', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Besonders tückisch für unsere Erholung ist ein Phänomen, das die Kognitionsforschung „Aufmerksamkeitsrest“ nennt. Wer abends eigentlich entspannt ein Buch liest oder musiziert und nur für zehn Sekunden eine eingehende Gruppenchat-Meldung prüft, bezahlt einen hohen Preis: Ein Teil des Gehirns bleibt noch fünfzehn bis zwanzig Minuten lang mit der unterbrochenen Nachricht beschäftigt, sodass tiefe Regeneration kaum noch gelingt.',
                marks: [
                  ['nur für zehn Sekunden eine eingehende Gruppenchat-Meldung prüft', 'clue'],
                  ['Ein Teil des Gehirns bleibt noch fünfzehn bis zwanzig Minuten lang mit der unterbrochenen Nachricht beschäftigt, sodass tiefe Regeneration kaum noch gelingt', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Wie stark allein die bloße Sichtbarkeit eines Geräts wirkt, zeigte unsere Freiburger Feldstudie im vergangenen Jahr. Zweihundert Berufstätige verbrachten ihre Abende zwei Wochen lang entweder mit dem Smartphone im Nebenraum oder lautlos und umgedreht auf dem Wohnzimmertisch. Obwohl die zweite Gruppe ihre Geräte kaum berührte, berichtete die erste Gruppe von deutlich intensiveren Gesprächen und spürbar erholterem Schlaf am nächsten Morgen.',
                marks: [
                  ['Obwohl die zweite Gruppe ihre Geräte kaum berührte', 'trap'],
                  ['berichtete die erste Gruppe von deutlich intensiveren Gesprächen und spürbar erholterem Schlaf am nächsten Morgen', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Angesichts solcher Befunde raten manche Ratgeber schlicht zu mehr persönlicher Disziplin und digitaler Askese. Diese Sichtweise greift jedoch viel zu kurz. Auf der einen Seite steht ein einzelner müder Mensch nach einem achtstündigen Arbeitstag, auf der anderen Seite optimieren ganze Abteilungen von Spezialisten rund um die Uhr Farben, Töne und automatisches Weiterabspielen – ein fairer Wettkampf auf Augenhöhe ist das sicher nicht.',
                marks: [
                  ['raten manche Ratgeber schlicht zu mehr persönlicher Disziplin und digitaler Askese', 'trap'],
                  ['optimieren ganze Abteilungen von Spezialisten rund um die Uhr Farben, Töne und automatisches Weiterabspielen – ein fairer Wettkampf auf Augenhöhe ist das sicher nicht', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Gleichzeitig beobachten wir eine faszinierende Gegenbewegung mitten im Kulturbetrieb. Von handwerklichen Töpferkursen über offene Brettspiel-Treffs bis hin zu Konzerten, bei denen Handys am Eingang in verschließbare Beutel wandern, boomen Angebote für ungestörte Präsenz. Offenbar wächst bei vielen Menschen sogar die Bereitschaft, gezielt Geld für echte Stille und ungeteilte Aufmerksamkeit auszugeben.',
                marks: [
                  ['boomen Angebote für ungestörte Präsenz', 'clue'],
                  ['wächst bei vielen Menschen sogar die Bereitschaft, gezielt Geld für echte Stille und ungeteilte Aufmerksamkeit auszugeben', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Was können Sie schon heute Abend praktisch umsetzen, ohne auf reine Willenskraft zu vertrauen? Ich empfehle einfaches Umgebungsdesign: Richten Sie eine feste Ladestation im Flur ein, schaffen Sie sich wieder einen simplen analogen Wecker fürs Schlafzimmer an und verbannen Sie Bildschirme aus der letzten Stunde vor dem Einschlafen. Kleine bauliche Hürden wirken im Alltag erstaunlich viel zuverlässiger als gute Vorsätze.',
                marks: [
                  ['ohne auf reine Willenskraft zu vertrauen', 'trap'],
                  ['Richten Sie eine feste Ladestation im Flur ein, schaffen Sie sich wieder einen simplen analogen Wecker fürs Schlafzimmer an', 'answer'],
                ],
              },
              {
                speaker: 'Doktor Brenner',
                gender: 'male',
                de: 'Verstehen Sie mich nicht falsch: Technikfeindlichkeit oder eine nostalgische Rückkehr in die analoge Steinzeit helfen niemandem weiter. Was wir brauchen, sind transparente gesetzliche Schutzregeln gegen manipulative App-Gestaltung und ein neues gesellschaftliches Bewusstsein dafür, dass unverplante, ungestörte Freizeit ein kostbares Gut ist. Ich danke Ihnen herzlich für Ihre ungeteilte Aufmerksamkeit!',
                marks: [
                  ['Technikfeindlichkeit oder eine nostalgische Rückkehr in die analoge Steinzeit helfen niemandem weiter', 'trap'],
                  ['transparente gesetzliche Schutzregeln gegen manipulative App-Gestaltung und ein neues gesellschaftliches Bewusstsein dafür, dass unverplante, ungestörte Freizeit ein kostbares Gut ist', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welches Missverständnis korrigiert Dr. Brenner zu Beginn seines Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die meisten Videoplattformen heimlich hohe monatliche Abogebühren abbuchen.' },
                  { key: 'b', label: 'b', text: 'Dass Jugendliche deutlich mehr Geld für digitale Medien ausgeben als Erwachsene.' },
                  { key: 'c', label: 'c', text: 'Dass werbefinanzierte Apps ohne direkte Rechnung tatsächlich gratis seien.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Scheinbare-Kostenfreiheit-Falle',
                  en: 'Hidden-currency precision',
                  ne: 'नि:शुल्कजस्तो देखिने भ्रम चिन्ने प्रश्न',
                },
                evidence: 'Viele Nutzerinnen und Nutzer glauben, soziale Netzwerke und Videoplattformen seien kostenlos, weil keine monatliche Rechnung eintrifft. ... Die Währung, mit der wir zahlen, ist unsere knappe wache Freizeit',
                explain: {
                  en: 'Even with no monthly bill, apps are not truly free — users pay with scarce leisure minutes that are measured and sold to advertisers.',
                  ne: 'मासिक बिल नआए पनि ती एप साँच्चै नि:शुल्क होइनन् — हामीले आफ्नो बहुमूल्य फुर्सदको समय खर्च गरेर विज्ञापनदातालाई बेचिन दिइरहेका हुन्छौँ।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum vergleicht der Referent das Aktualisieren von Feeds mit einem Spielautomaten?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil unvorhersehbare Reize das Gehirn zu ständigem Nachsehen verleiten.' },
                  { key: 'b', label: 'b', text: 'Weil Nutzerinnen dabei regelmäßig echte Geldpreise gewinnen können.' },
                  { key: 'c', label: 'c', text: 'Weil die Apps ausschließlich Inhalte anzeigen, für die echtes Interesse besteht.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ursachen-Verdrehung-Falle',
                  en: 'Mechanism-flip trap',
                  ne: 'कार्यप्रणाली उल्ट्याउने जाल',
                },
                evidence: 'Weil man nie weiß, ob beim nächsten Laden eine spannende Nachricht oder Belangloses erscheint, schaut das Gehirn viel häufiger nach, als es echtem Interesse entspräche.',
                explain: {
                  en: 'Because users never know if the next refresh brings something exciting or trivial, unpredictable rewards trigger far more checking than genuine curiosity.',
                  ne: 'अर्को पटक रिफ्रेस गर्दा के आउला भन्ने अनिश्चितताले वास्तविक रुचि नभए पनि मस्तिष्कलाई बारम्बार हेर्न उक्साउँछ।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was beschreibt der Fachbegriff „Aufmerksamkeitsrest“ im Vortrag?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Fähigkeit, zwei anspruchsvolle Hobbys gleichzeitig auszuüben.' },
                  { key: 'b', label: 'b', text: 'Die anhaltende geistige Ablenkung noch lange nach einer kurzen Handy-Unterbrechung.' },
                  { key: 'c', label: 'c', text: 'Die verbliebene Konzentrationskraft am Ende einer normalen Arbeitswoche.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Fachbegriff-Verwechslung',
                  en: 'Term-definition trap',
                  ne: 'प्राविधिक शब्दको अर्थ छुट्याउने जाल',
                },
                evidence: 'Ein Teil des Gehirns bleibt noch fünfzehn bis zwanzig Minuten lang mit der unterbrochenen Nachricht beschäftigt, sodass tiefe Regeneration kaum noch gelingt.',
                explain: {
                  en: 'Even a ten-second glance at a chat leaves part of the brain preoccupied for 15–20 minutes afterward, blocking deep relaxation.',
                  ne: 'दस सेकेन्ड म्यासेज हेरे पनि त्यसपछिका १५–२० मिनेटसम्म दिमाग अलमलमै रहन्छ र गहिरो विश्राम मिल्दैन।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Zu welchem Ergebnis kam die Freiburger Feldstudie?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein umgedrehtes, lautloses Smartphone auf dem Tisch stört die Erholung überhaupt nicht.' },
                  { key: 'b', label: 'b', text: 'Die meisten Teilnehmenden brachen das Experiment nach wenigen Tagen ab.' },
                  { key: 'c', label: 'c', text: 'Wer das Handy in einem anderen Raum ließ, führte tiefere Gespräche und schlief erholsamer.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Obwohl-Kontrast-Falle',
                  en: 'Although-contrast trap',
                  ne: '“Obwohl” विपरीत मोडको जाल',
                },
                evidence: 'Obwohl die zweite Gruppe ihre Geräte kaum berührte, berichtete die erste Gruppe von deutlich intensiveren Gesprächen und spürbar erholterem Schlaf am nächsten Morgen.',
                explain: {
                  en: 'Even though the table-phone group barely touched their phones, the group that kept phones in another room enjoyed deeper conversations and noticeably better sleep.',
                  ne: 'टेबलमा फोन घोप्टो पारेर राख्ने समूहले फोन खासै नछोए पनि अर्को कोठामा फोन राख्ने समूहको कुराकानी गहिरो भयो र निद्रा धेरै राम्रो लाग्यो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Warum hält Dr. Brenner reine Appelle an die persönliche Selbstdisziplin für unzureichend?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil müde Einzelpersonen gegen professionelle Designteams kaum Chancengleichheit haben.' },
                  { key: 'b', label: 'b', text: 'Weil die meisten Menschen gar keinen Wunsch nach mehr Ruhe im Alltag verspüren.' },
                  { key: 'c', label: 'c', text: 'Weil Ratgeberbücher zum Thema Digitalisierung meistens zu teuer sind.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Nicht-gesagt-Falle',
                  en: 'Plausible-invention trap',
                  ne: 'पाठमै नभएको तर्कको जाल',
                },
                evidence: 'Auf der einen Seite steht ein einzelner müder Mensch nach einem achtstündigen Arbeitstag, auf der anderen Seite optimieren ganze Abteilungen von Spezialisten rund um die Uhr Farben, Töne und automatisches Weiterabspielen – ein fairer Wettkampf auf Augenhöhe ist das sicher nicht.',
                explain: {
                  en: 'Expecting tired individuals after an eight-hour workday to resist entire teams of specialists optimizing app hooks is not a fair match.',
                  ne: 'आठ घण्टा काम गरेर थाकेको एक्लो मान्छेले २४ सै घण्टा एप डिजाइन गर्ने विज्ञहरूको टिमसँग आत्मसंयमले मात्र जित्न सक्दैन।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen aktuellen Trend im Kultur- und Freizeitbereich hebt der Referent positiv hervor?',
                options: [
                  { key: 'a', label: 'a', text: 'Immer mehr Konzerte werden vollständig live ins Internet übertragen.' },
                  { key: 'b', label: 'b', text: 'Viele Menschen suchen gezielt nach handyfreien, analogen Erlebnissen und zahlen sogar dafür.' },
                  { key: 'c', label: 'c', text: 'Traditionelle Handwerkskurse werden fast nur noch von älteren Personen besucht.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-trend trap',
                  ne: 'उल्टो प्रवृत्तिको जाल',
                },
                evidence: 'boomen Angebote für ungestörte Präsenz. Offenbar wächst bei vielen Menschen sogar die Bereitschaft, gezielt Geld für echte Stille und ungeteilte Aufmerksamkeit auszugeben.',
                explain: {
                  en: 'Pottery classes, board-game meetups, and phone-free concerts are booming, showing people are willing to pay for real calm and undivided focus.',
                  ne: 'माटोका भाँडा बनाउने कोर्स, बोर्डगेम भेटघाट र फोन-मुक्त कन्सर्ट बढ्दै गएका छन् — मान्छे शान्ति र एकाग्रताका लागि पैसा तिर्नसमेत तयार छन्।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche praktische Alltagslösung empfiehlt Dr. Brenner am Ende für zu Hause?',
                options: [
                  { key: 'a', label: 'a', text: 'Sich täglich streng vorzunehmen, abends keine Nachrichten zu lesen.' },
                  { key: 'b', label: 'b', text: 'Das eigene Smartphone abends komplett auszuschalten und abzuschaffen.' },
                  { key: 'c', label: 'c', text: 'Kleine räumliche Hürden wie eine Ladestation im Flur und einen analogen Wecker zu schaffen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Willenskraft-vs.-Umgebung-Falle',
                  en: 'Willpower vs. environment trap',
                  ne: 'इच्छाशक्ति र वातावरण परिवर्तन छुट्याउने जाल',
                },
                evidence: 'Richten Sie eine feste Ladestation im Flur ein, schaffen Sie sich wieder einen simplen analogen Wecker fürs Schlafzimmer an ... Kleine bauliche Hürden wirken im Alltag erstaunlich viel zuverlässiger als gute Vorsätze.',
                explain: {
                  en: 'Rather than relying on willpower or good intentions, he recommends simple environment design: charging the phone in the hallway and using a physical bedroom alarm clock.',
                  ne: 'मनको अठोटमा मात्र भर पर्नुको सट्टा कोरिडोरमा चार्जिङ स्टेसन र सुत्ने कोठामा साधारण घडी राख्ने व्यावहारिक उपाय सुझाउँछन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was ist das zentrale Fazit von Dr. Brenners Vortrag zur Aufmerksamkeitsökonomie?',
                options: [
                  { key: 'a', label: 'a', text: 'Wir brauchen klare Regeln gegen manipulative Apps und ein neues Bewusstsein für ungestörte Freizeit.' },
                  { key: 'b', label: 'b', text: 'Digitale Medien sollten im privaten Freizeitbereich vollständig verboten werden.' },
                  { key: 'c', label: 'c', text: 'Die Aufmerksamkeitsökonomie lässt sich durch neue Gesetze ohnehin nicht beeinflussen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-Fazit-Falle',
                  en: 'Extreme-conclusion trap',
                  ne: 'अतिवादी निष्कर्षको जाल',
                },
                evidence: 'Was wir brauchen, sind transparente gesetzliche Schutzregeln gegen manipulative App-Gestaltung und ein neues gesellschaftliches Bewusstsein dafür, dass unverplante, ungestörte Freizeit ein kostbares Gut ist.',
                explain: {
                  en: 'He rejects technophobia and returning to the Stone Age, calling instead for clear legal rules against manipulative app design plus cultural respect for quiet free time.',
                  ne: 'प्रविधिविरोधी बन्नु समाधान होइन; बरु झुक्याउने एप डिजाइनविरुद्ध स्पष्ट कानुन र शान्त फुर्सदको महत्त्व बुझ्ने सामाजिक चेतना आवश्यक छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 2 · LESEN (65 Minuten · 5 Teile · 30 Aufgaben)
  // ===========================================================================
  lesen: {
    minutes: 65,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Vier Standpunkte (4 Blogbeiträge a–d · Aufgaben 1–9)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vier Standpunkte',
        suggestedMin: 18,
        directionsDe:
          'Sie lesen in einem Freizeit-Blog vier Beiträge zum Thema „Streaming-Müdigkeit und Freizeitstress: Wie erholen wir uns nach Feierabend wirklich?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person hat nach dem Umzug bewusst auf ein eigenes Fernsehgerät verzichtet?',
          options: [
            { key: 'a', label: 'a', text: 'Timo' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Uwe Berger' },
            { key: 'd', label: 'd', text: 'Samira Özkan' },
          ],
          answer: 'a',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Streaming-Müdigkeit & echte Erholung',
            cards: [
              {
                key: 'a',
                title: 'Timo (28, Softwareentwickler)',
                meta: 'Freizeitblog · vor 4 Stunden',
                de: 'Als ich letztes Jahr in eine kleinere Wohnung gezogen bin, habe ich bewusst keinen Fernseher mehr angeschafft. Nach neun Stunden Programmieren vor dem Monitor machte mich das endlose Stöbern in Filmkatalogen abends nicht erholter, sondern noch erschöpfter als vorher. Heute gehe ich zweimal pro Woche zum Bouldern und koche danach ganz ohne Kopfhörer. Ehrlicherweise vermisse ich trotzdem manchmal gesellige Filmabende im Freundeskreis – ab und zu treffen wir uns daher bewusst auf eine einzelne Folge am Laptop.',
                marks: [
                  ['bewusst keinen Fernseher mehr angeschafft', 'clue'],
                  ['machte mich das endlose Stöbern in Filmkatalogen abends nicht erholter, sondern noch erschöpfter als vorher', 'answer'],
                  ['Ehrlicherweise vermisse ich trotzdem manchmal gesellige Filmabende im Freundeskreis', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (25, Masterstudentin und Werkstudentin)',
                meta: 'Freizeitblog · gestern',
                de: 'Mir ist irgendwann aufgefallen, dass sich selbst meine Freizeit wie eine endlose Aufgabenliste anfühlte: Schritte zählen, gelesene Bücher bewerten, Backrezepte perfekt fotografieren. Durch soziale Netzwerke werden entspannende Hobbys leider viel zu schnell zu einem stillen Leistungsvergleich. Wirklich zur Ruhe komme ich erst wieder, seit ich sonntags einfach für mich skizziere, ohne ein einziges Bild hochzuladen. Großartig finde ich übrigens die kostenlosen Wochenend-Workshops unserer Stadtbibliothek – solche werbefreien Räume bräuchten wir in jedem Viertel.',
                marks: [
                  ['Durch soziale Netzwerke werden entspannende Hobbys leider viel zu schnell zu einem stillen Leistungsvergleich', 'answer'],
                  ['Wirklich zur Ruhe komme ich erst wieder, seit ich sonntags einfach für mich skizziere, ohne ein einziges Bild hochzuladen', 'answer'],
                  ['die kostenlosen Wochenend-Workshops unserer Stadtbibliothek – solche werbefreien Räume bräuchten wir in jedem Viertel', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Uwe Berger (56, Werkstattleiter)',
                meta: 'Freizeitblog · vor 2 Tagen',
                de: 'Ich verstehe den Ärger vieler Leute über ständiges Scrollen, halte pauschale Kritik an Streamingdiensten aber für übertrieben. Wer den ganzen Tag körperlich in einer lauten Montagehalle steht, genießt es abends durchaus, ohne starre Sendezeiten und laute Werbeblöcke eine gute Naturdokumentation abzurufen. Was mich dagegen gewaltig stört, ist die Zersplitterung des Marktes: Für Filme, Sport und Dokus bräuchte man inzwischen fünf verschiedene kostenpflichtige Abos. Strenge Verzichtsregeln erzeugen bei mir jedenfalls eher schlechtes Gewissen als Erholung.',
                marks: [
                  ['Wer den ganzen Tag körperlich in einer lauten Montagehalle steht, genießt es abends durchaus, ohne starre Sendezeiten und laute Werbeblöcke eine gute Naturdokumentation abzurufen', 'answer'],
                  ['die Zersplitterung des Marktes: Für Filme, Sport und Dokus bräuchte man inzwischen fünf verschiedene kostenpflichtige Abos', 'answer'],
                  ['Strenge Verzichtsregeln erzeugen bei mir jedenfalls eher schlechtes Gewissen', 'trap'],
                ],
              },
              {
                key: 'd',
                title: 'Samira Özkan (33, Grundschullehrerin)',
                meta: 'Freizeitblog · vor 3 Tagen',
                de: 'Im vergangenen Winter haben wir zu Hause ein halbes Jahr lang sämtliche Streaming-Konten pausiert. Anfangs wirkten die langen Abende ungewohnt still, doch schon nach zwei Wochen spielten wir regelmäßig Karten und unterhielten uns weitaus intensiver. Überrascht hat mich allerdings, wie stark aktuelle Hitserien den Pausengesprächsstoff im Lehrerzimmer bestimmen – monatelang konnte ich dort kaum noch mitreden. Inzwischen nutzen wir eine pragmatische Lösung: Wir buchen immer nur einen einzelnen Dienst pro Monat und wechseln erst, wenn unsere Merkliste leer ist.',
                marks: [
                  ['ein halbes Jahr lang sämtliche Streaming-Konten pausiert', 'clue'],
                  ['wie stark aktuelle Hitserien den Pausengesprächsstoff im Lehrerzimmer bestimmen – monatelang konnte ich dort kaum noch mitreden', 'answer'],
                  ['Wir buchen immer nur einen einzelnen Dienst pro Monat und wechseln erst, wenn unsere Merkliste leer ist', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer nimmt Abruf-Plattformen als willkommene Entspannung nach schwerer körperlicher Arbeit in Schutz?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Arbeitsalltag-Kontrast (Büro vs. Werkstatt)',
              en: 'Workday-context split',
              ne: 'कामको प्रकृति छुट्याउने जाल',
            },
            evidence: 'Wer den ganzen Tag körperlich in einer lauten Montagehalle steht, genießt es abends durchaus, ohne starre Sendezeiten und laute Werbeblöcke eine gute Naturdokumentation abzurufen.',
            explain: {
              en: 'Timo does desk work and avoids catalogs; Uwe Berger works physically in a loud workshop and defends streaming documentaries on demand.',
              ne: 'Timo अफिसमा कम्प्युटरमा काम गर्छन्; दिनभरि वर्कसपमा शारीरिक श्रम गरेपछि डकुमेन्ट्री हेर्नु राम्रो विश्राम हो भनेर बचाउ गर्ने Uwe Berger हुन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer kritisiert, dass soziale Medien eigentlich erholsame Freizeitbeschäftigungen in einen Wettbewerb verwandeln?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Paraphrase-Erkennung („Leistungsvergleich“)',
              en: 'Paraphrase match (competition)',
              ne: 'अर्थ-परिवर्तन चिन्ने प्रश्न',
            },
            evidence: 'Durch soziale Netzwerke werden entspannende Hobbys leider viel zu schnell zu einem stillen Leistungsvergleich.',
            explain: {
              en: 'Lakshmi points out that tracking steps, rating books, and posting photos on social networks turn relaxing hobbies into a quiet performance contest.',
              ne: 'सामाजिक सञ्जालले गर्दा रमाइलो सोख पनि अरूसँगको प्रतिस्पर्धाजस्तो बन्न थालेको गुनासो लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer hat während einer Streaming-Pause gemerkt, wie sehr beliebte Serien Gespräche im Kollegium prägen?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Freundeskreis-vs.-Kollegium-Falle',
              en: 'Friends vs. coworkers trap',
              ne: 'साथीभाइ र सहकर्मी छुट्याउने जाल',
            },
            evidence: 'Überrascht hat mich allerdings, wie stark aktuelle Hitserien den Pausengesprächsstoff im Lehrerzimmer bestimmen – monatelang konnte ich dort kaum noch mitreden.',
            explain: {
              en: 'Timo misses movie nights with friends, whereas Samira paused streaming for six months and felt left out of series talk in the teachers’ lounge.',
              ne: 'Timo ले साथीसँगको फिल्म साँझ मिस गर्छन्, तर छ महिना स्ट्रिमिङ रोक्दा टिचर्स रुमको गफमा छुटिएको अनुभव Samira Özkan को हो।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wen hat das lange Durchsuchen von Filmlisten nach der Bildschirmarbeit zusätzlich ermüdet?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Stichwort-Überlappung („Scrollen“)',
              en: 'Keyword-overlap trap',
              ne: 'उस्तै शब्दमा झुक्किने जाल',
            },
            evidence: 'Nach neun Stunden Programmieren vor dem Monitor machte mich das endlose Stöbern in Filmkatalogen abends nicht erholter, sondern noch erschöpfter als vorher.',
            explain: {
              en: 'Uwe only mentions other people’s annoyance with scrolling; Timo personally felt even more drained browsing movie catalogs after nine hours of coding.',
              ne: 'Uwe ले अरूको रिस मात्र उल्लेख गरेका छन्; नौ घण्टा कोडिङपछि फिल्म खोज्दा झन् थाकेको आफ्नै अनुभव Timo को हो।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer beklagt, dass man heute zahlreiche getrennte Abonnements bezahlen muss, um alle Wunschprogramme zu sehen?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Abo-Strategie-vs.-Ärger-Falle',
              en: 'Subscription-rotation vs. complaint trap',
              ne: 'गुनासो र समाधान छुट्याउने जाल',
            },
            evidence: 'Was mich dagegen gewaltig stört, ist die Zersplitterung des Marktes: Für Filme, Sport und Dokus bräuchte man inzwischen fünf verschiedene kostenpflichtige Abos.',
            explain: {
              en: 'Samira shares her monthly rotation trick, whereas Uwe explicitly complains about market fragmentation requiring five separate paid subscriptions.',
              ne: 'Samira ले एउटा-एउटा फेर्ने उपाय बताउँछिन्; फिल्म, खेल र डकुमेन्ट्रीका लागि पाँचवटा छुट्टाछुट्टै पैसा तिर्नुपर्ने गुनासो Uwe को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer hebt kostenfreie Freizeitkurse öffentlicher Einrichtungen als wertvolles Gegenmodell hervor?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Lokalangebot-Suche',
              en: 'Public-space detail match',
              ne: 'सार्वजनिक सेवाको विवरण चिन्ने प्रश्न',
            },
            evidence: 'Großartig finde ich übrigens die kostenlosen Wochenend-Workshops unserer Stadtbibliothek – solche werbefreien Räume bräuchten wir in jedem Viertel.',
            explain: {
              en: 'Lakshmi praises her public library’s free weekend workshops and calls for more ad-free spaces like that in every neighborhood.',
              ne: 'नगर पुस्तकालयको नि:शुल्क वर्कसपको तारिफ गर्दै हरेक टोलमा यस्ता विज्ञापन-मुक्त ठाउँ चाहिन्छ भन्ने धारणा लक्ष्मी श्रेष्ठको हो।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer nutzt inzwischen immer nur einen einzelnen Streaming-Anbieter zur selben Zeit?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Praxis-Lösung-Zuordnung',
              en: 'Practical-compromise match',
              ne: 'व्यावहारिक समाधान पहिचान',
            },
            evidence: 'Wir buchen immer nur einen einzelnen Dienst pro Monat und wechseln erst, wenn unsere Merkliste leer ist.',
            explain: {
              en: 'Samira describes subscribing to only one streaming service per month and switching only after finishing her watchlist.',
              ne: 'महिनामा एउटा मात्र सेवा लिने र लिस्ट सकिएपछि अर्कोमा सर्ने बानी Samira Özkan ले बताएकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer sehnt sich gelegentlich nach gemeinsamen Filmabenden mit anderen, obwohl kein Fernseher vorhanden ist?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Einschränkungs-Wort-Falle („Ehrlicherweise“)',
              en: 'Honest-admission cue check',
              ne: 'स्वीकारोक्ति शब्द जाँच',
            },
            evidence: 'Ehrlicherweise vermisse ich trotzdem manchmal gesellige Filmabende im Freundeskreis – ab und zu treffen wir uns daher bewusst auf eine einzelne Folge am Laptop.',
            explain: {
              en: 'Despite giving up a TV, Timo honestly admits he sometimes misses cozy movie nights with friends and occasionally watches an episode together on a laptop.',
              ne: 'टिभी नराखे पनि कहिलेकाहीँ साथीहरूसँग बसेर फिल्म हेर्ने रमाइलो सम्झना आउने कुरा Timo ले खुलेर स्वीकार गरेका छन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer erlebt wieder echte Entspannung, seit eigene kreative Werke nicht mehr im Netz veröffentlicht werden?',
            options: [
              { key: 'a', label: 'a', text: 'Timo' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Uwe Berger' },
              { key: 'd', label: 'd', text: 'Samira Özkan' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kreativität-ohne-Publikum-Detail',
              en: 'Private-creativity detail match',
              ne: 'निजी सिर्जनशीलताको विवरण पहिचान',
            },
            evidence: 'Wirklich zur Ruhe komme ich erst wieder, seit ich sonntags einfach für mich skizziere, ohne ein einziges Bild hochzuladen.',
            explain: {
              en: 'Lakshmi found genuine calm again by sketching on Sundays purely for herself without uploading a single picture online.',
              ne: 'एउटा पनि तस्बिर अनलाइन नराखी आइतबार आफ्नै लागि मात्र चित्र कोर्न थालेपछि साँच्चै शान्ति मिलेको लक्ष्मी श्रेष्ठले लेखेकी छन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Sätze einfügen (Artikel mit Lücken [10]–[15] · a–h)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Sätze einfügen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer Kultur- und Freizeitzeitschrift einen Artikel über den neuen Boom analoger Brettspiele. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Lange galten Gesellschaftsspiele als staubiger Zeitvertreib für verregnete Familiennachmittage.“ → bereitet den Kontrast „Heute sieht das Bild völlig anders aus …“ vor.',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Würfel, Pappe, echte Blicke: Die neue Renaissance der Brettspiele',
            subhead: 'Trotz fotorealistischer Videospiele erleben analoge Spieleabende, Spielecafés und komplexe Neuerscheinungen einen historischen Aufschwung',
            paragraphs: [
              {
                de: 'Lange galten Gesellschaftsspiele als staubiger Zeitvertreib für verregnete Familiennachmittage. Heute sieht das Bild völlig anders aus: Die jährliche Fachmesse in Essen bricht regelmäßig Besucherrekorde, und in vielen Städten eröffnen spezialisierte Spielecafés. [10] Vor allem junge Erwachsene zwischen zwanzig und fünfunddreißig Jahren greifen wieder zu Spielfiguren aus Holz und liebevoll illustrierten Spielplänen.',
                marks: [
                  ['bricht regelmäßig Besucherrekorde, und in vielen Städten eröffnen spezialisierte Spielecafés', 'clue'],
                  ['Vor allem junge Erwachsene zwischen zwanzig und fünfunddreißig Jahren', 'clue'],
                ],
              },
              {
                de: 'Freizeitforscher führen diese überraschende Rückkehr nicht bloß auf nostalgische Kindheitserinnerungen zurück. Wer tagsüber acht Stunden lang auf blinkende Bildschirme blickt und Benachrichtigungen beantwortet, sehnt sich abends nach einer greifbaren Gegenwelt. [11] Genau dieses spürbare Miteinander am realen Tisch lässt sich selbst durch die beste Videokonferenz kaum ersetzen.',
                marks: [
                  ['sehnt sich abends nach einer greifbaren Gegenwelt', 'clue'],
                  ['Genau dieses spürbare Miteinander am realen Tisch', 'answer'],
                ],
              },
              {
                de: 'Auch inhaltlich haben moderne Autorenspiele wenig mit den reinen Glücksspielen vergangener Jahrzehnte gemeinsam. Während früher oft ein einziger schlechter Würfelwurf über Sieg oder Niederlage entschied, verlangen heutige Entwürfe kluge Planung und gemeinsames Abwägen. [12] Gerade kooperative Titel, bei denen alle am Tisch gemeinsam gegen das Spielsystem antreten, erfreuen sich deshalb einer riesigen Anhängerschaft.',
                marks: [
                  ['verlangen heutige Entwürfe kluge Planung und gemeinsames Abwägen', 'clue'],
                  ['Gerade kooperative Titel, bei denen alle am Tisch gemeinsam gegen das Spielsystem antreten', 'answer'],
                ],
              },
              {
                de: 'Der wirtschaftliche Aufschwung hat zugleich die Art verändert, wie neue Spielideen überhaupt auf den Markt gelangen. Kleine Entwicklerstudios mit ungewöhnlichen Konzepten fanden früher nur selten einen großen Verlag, der das finanzielle Risiko einer ersten Auflage trug. [13] Auf diese Weise sind in den letzten Jahren tausende kreative Nischentitel entstanden, die es über klassische Vertriebswege niemals in die Läden geschafft hätten.',
                marks: [
                  ['fanden früher nur selten einen großen Verlag', 'clue'],
                  ['Auf diese Weise sind in den letzten Jahren tausende kreative Nischentitel entstanden', 'answer'],
                ],
              },
              {
                de: 'Überraschenderweise stehen analoge und digitale Spielwelten dabei keineswegs in unversöhnlicher Feindschaft zueinander. Viele leidenschaftliche Brettspielfans nutzen abends ganz selbstverständlich Online-Plattformen, um neue Regeln vorab auszuprobieren oder Partien mit weit entfernt wohnenden Freunden fortzusetzen. [14] Beide Formate befruchten sich also gegenseitig, statt einander zu verdrängen.',
                marks: [
                  ['keineswegs in unversöhnlicher Feindschaft zueinander', 'clue'],
                  ['Beide Formate befruchten sich also gegenseitig, statt einander zu verdrängen', 'answer'],
                ],
              },
              {
                de: 'Nicht zuletzt entdecken auch Bibliotheken, Sprachschulen und Stadtteilzentren das soziale Potenzial moderner Gesellschaftsspiele. Wo feste Spielregeln den Rahmen vorgeben, kommen Nachbarn verschiedener Altersgruppen und Herkunftsländer erstaunlich leicht ins Gespräch. [15] So beweist das einfache Stück bedruckter Pappe mitten im digitalen Zeitalter, wie kostbar zwei ungestörte Stunden echter Aufmerksamkeit sein können.',
                marks: [
                  ['kommen Nachbarn verschiedener Altersgruppen und Herkunftsländer erstaunlich leicht ins Gespräch', 'clue'],
                  ['wie kostbar zwei ungestörte Stunden echter Aufmerksamkeit sein können', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Beim Mischen von Karten, beim Lachen über missglückte Züge und beim direkten Blickkontakt entsteht eine unmittelbare Nähe.',
              },
              {
                key: 'b',
                de: 'Allerdings steigen derzeit die Transportkosten für Containerschiffe aus Übersee weiter an.',
              },
              {
                key: 'c',
                de: 'Heute finanzieren sie ihre Produktion häufig direkt über Online-Sammelaktionen, bei denen begeisterte Fans das Projekt vorab unterstützen.',
              },
              {
                key: 'd',
                de: 'Hinter diesem Wachstum steht keineswegs nur ein kurzfristiger Trend bei Familien mit kleinen Kindern.',
              },
              {
                key: 'e',
                de: 'Selbst sprachliche Unsicherheiten rücken dabei rasch in den Hintergrund, weil Gestik, Symbole und gemeinsames Lachen Brücken bauen.',
              },
              {
                key: 'f',
                de: 'Bereits im alten Ägypten wurden kostbare Spielbretter aus Elfenbein als Grabbeigaben für Herrscher angefertigt.',
              },
              {
                key: 'g',
                de: 'Zudem scheidet heute kaum noch jemand vorzeitig aus und muss gelangweilt zuschauen, während die übrige Runde weiterspielt.',
              },
              {
                key: 'h',
                de: 'Umgekehrt inspirieren komplexe PC-Strategiespiele immer häufiger analoge Brettspielautoren zu raffinierten neuen Spielmechaniken.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 10,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [10]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zielgruppen-Brücke („nicht nur Familien → Vor allem junge Erwachsene“)',
              en: 'Audience-bridge cohesion check',
              ne: 'लक्षित समूह जोड्ने वाक्य पुल जाँच',
            },
            evidence: 'in vielen Städten eröffnen spezialisierte Spielecafés. [10] Vor allem junge Erwachsene zwischen zwanzig und fünfunddreißig Jahren',
            explain: {
              en: 'Sentence d (“Hinter diesem Wachstum … nicht nur … Familien mit kleinen Kindern”) refers back to the record boom and sets up the next sentence focusing on 20-to-35-year-olds.',
              ne: 'वाक्य d ले यो वृद्धि साना बच्चाका परिवारमा मात्र सीमित नभएको बताउँदै लगत्तै आउने २० देखि ३५ वर्षका युवाको वाक्यसँग सिधा जोड्छ।',
            },
          },
          {
            num: 11,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [11]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Referenz-Anker („dieses spürbare Miteinander“)',
              en: 'Demonstrative-anchor check',
              ne: 'सर्वनाम-संकेत मिलान जाँच',
            },
            evidence: 'sehnt sich abends nach einer greifbaren Gegenwelt. [11] Genau dieses spürbare Miteinander am realen Tisch',
            explain: {
              en: 'Sentence a describes shuffling cards, laughing, and eye contact creating direct closeness, which is picked up directly by “Genau dieses spürbare Miteinander”.',
              ne: 'वाक्य a मा तास फिट्ने, हाँस्ने र आँखामा आँखा जुधाउँदा मिल्ने नजिकपनको कुरा छ, जसलाई लगत्तैको “dieses spürbare Miteinander” ले समात्छ।',
            },
          },
          {
            num: 12,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [12]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Spieldesign-Erweiterung („Zudem … deshalb“)',
              en: 'Design-feature continuation check',
              ne: 'खेल-नियम निरन्तरता जाँच',
            },
            evidence: 'verlangen heutige Entwürfe kluge Planung und gemeinsames Abwägen. [12] Gerade kooperative Titel, bei denen alle am Tisch gemeinsam gegen das Spielsystem antreten',
            explain: {
              en: 'Sentence g (“Zudem scheidet heute kaum noch jemand vorzeitig aus …”) adds a second modern design improvement that naturally leads to cooperative games where everyone stays involved.',
              ne: 'वाक्य g ले आजभोलि कोही पनि बीचैमा खेलबाट बाहिरिएर अल्छी मानेर बस्नु नपर्ने आधुनिक विशेषता थप्छ, जसले लगत्तैको सहकार्यमूलक खेलको प्रसंग खोल्छ।',
            },
          },
          {
            num: 13,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [13]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zeitkontrast („früher … Heute … Auf diese Weise“)',
              en: 'Past-to-present bridge check',
              ne: 'पहिले र अहिले जोड्ने पुल जाँच',
            },
            evidence: 'fanden früher nur selten einen großen Verlag ... [13] Auf diese Weise sind in den letzten Jahren tausende kreative Nischentitel entstanden',
            explain: {
              en: 'Sentence c (“Heute finanzieren sie … über Online-Sammelaktionen”) refers to “Kleine Entwicklerstudios” (“sie”) and supplies the exact method behind “Auf diese Weise”.',
              ne: 'वाक्य c को “Heute finanzieren sie” ले साना स्टुडियोले अनलाइन क्राउडफन्डिङबाट लगानी जुटाउने तरिका बताउँछ, जसलाई लगत्तैको “Auf diese Weise” ले जोड्छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [14]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Wechselwirkungs-Kette („Umgekehrt → gegenseitig“)',
              en: 'Two-way link check',
              ne: 'दोहोरो प्रभाव जोड्ने जाँच',
            },
            evidence: 'um neue Regeln vorab auszuprobieren ... [14] Beide Formate befruchten sich also gegenseitig',
            explain: {
              en: 'After showing how board gamers use online tools, sentence h (“Umgekehrt …”) gives the reverse direction — PC strategy games inspiring board-game designers — explaining “befruchten sich gegenseitig”.',
              ne: 'पहिले बोर्डगेम प्रेमीले अनलाइन टुल चलाउने कुरा आएपछि वाक्य h (“Umgekehrt”) ले उल्टो प्रभाव देखाउँछ, जसले “gegenseitig” को अर्थ पूरा गर्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Welcher Satz passt in Lücke [15]?',
            options: [
              { key: 'a', label: 'a', text: 'Satz a' },
              { key: 'b', label: 'b', text: 'Satz b' },
              { key: 'c', label: 'c', text: 'Satz c' },
              { key: 'd', label: 'd', text: 'Satz d' },
              { key: 'e', label: 'e', text: 'Satz e' },
              { key: 'f', label: 'f', text: 'Satz f' },
              { key: 'g', label: 'g', text: 'Satz g' },
              { key: 'h', label: 'h', text: 'Satz h' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & f)',
              en: 'Off-track distractor check',
              ne: 'प्रसंगबाहिरका वाक्य हटाउने जाँच',
            },
            evidence: 'Sprachschulen und Stadtteilzentren ... kommen Nachbarn verschiedener Altersgruppen und Herkunftsländer erstaunlich leicht ins Gespräch. [15] So beweist das einfache Stück bedruckter Pappe',
            explain: {
              en: 'Sentence e (“Selbst sprachliche Unsicherheiten …”) directly extends the point about language schools and diverse neighbors. Sentences b (shipping costs) and f (ancient Egypt) do not fit.',
              ne: 'वाक्य e ले भाषा स्कुल र फरक देशका छिमेकीबीच भाषिक हिचकिचाहट हट्ने कुरा जोड्छ। वाक्य b (ढुवानी खर्च) र f (प्राचीन इजिप्ट) प्रसंगबाहिरका जाल हुन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Presseartikel (Analytischer Artikel · Aufgaben 16–21)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Presseartikel',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen in einer überregionalen Zeitung einen Artikel über den Umbruch in deutschen Freizeit- und Sportvereinen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Zwischen Satzung und Spontaneität: Wie sich die Vereinskultur neu erfindet',
            subhead: 'Weniger feste Vorstandsämter, offene Schnuppertage und neue Freizeitformate helfen Vereinen gegen den Mitgliederschwund',
            paragraphs: [
              {
                de: 'In zahllosen deutschen Städten und Gemeinden bildeten Sport-, Musik- und Freizeitvereine über Generationen hinweg das Rückgrat des gesellschaftlichen Lebens. Lange bevor die Lebenshaltungskosten spürbar stiegen oder soziale Netzwerke die Abendgestaltung veränderten, verzeichneten viele Traditionsvereine jedoch sinkende Eintrittszahlen bei Menschen unter dreißig. Interne Vereinsbefragungen zeigten rasch die eigentliche Ursache: Starre Jahresbindungen, feste Trainingstage und die unausgesprochene Erwartung, bald ein zeitintensives Amt zu übernehmen, passten kaum noch zu flexiblen Arbeitszeiten und häufigen Ortswechseln.',
                marks: [
                  ['Lange bevor die Lebenshaltungskosten spürbar stiegen oder soziale Netzwerke die Abendgestaltung veränderten', 'trap'],
                  ['Starre Jahresbindungen, feste Trainingstage und die unausgesprochene Erwartung, bald ein zeitintensives Amt zu übernehmen, passten kaum noch zu flexiblen Arbeitszeiten und häufigen Ortswechseln', 'answer'],
                ],
              },
              {
                de: 'Als Antwort darauf setzen immer mehr Verbände auf sogenanntes Projekt-Ehrenamt: Statt mehrjähriger Vorstandsverpflichtungen helfen Interessierte gezielt bei einem einzigen Stadtlauf, einem Kulturwochenende oder der Gestaltung eines Spielabends. Die Engagementforscherin Dr. Marlies Funke beurteilt diesen Kurs differenziert. Solche niederschwelligen Einstiege seien ein hervorragendes Mittel, um neue Gesichter zu gewinnen; sobald jedoch niemand mehr dauerhafte Verantwortung für Kassenprüfung, Versicherungen und Hallenpläne trage, gerate die gesamte Vereinsstruktur ins Wanken.',
                marks: [
                  ['beurteilt diesen Kurs differenziert', 'clue'],
                  ['ein hervorragendes Mittel, um neue Gesichter zu gewinnen; sobald jedoch niemand mehr dauerhafte Verantwortung für Kassenprüfung, Versicherungen und Hallenpläne trage, gerate die gesamte Vereinsstruktur ins Wanken', 'answer'],
                ],
              },
              {
                de: 'Erstaunlich pragmatisch wirkt dagegen ein Modellversuch in Münster: Dort schlossen sich achtzehn lokale Vereine für eine gemeinsame „Offene Freizeit-Karte“ zusammen. Gegen einen kleinen Pauschalbetrag konnten Neuzugezogene drei Monate lang ohne feste Mitgliedschaft Chöre, Tischtennisgruppen und Spieleabende ausprobieren. Zwar blieben die Einnahmen der Vereinsgaststätten dadurch unverändert, doch über vierzig Prozent der Teilnehmenden traten anschließend dauerhaft einem der beteiligten Vereine bei – darunter auffallend viele junge Berufstätige.',
                marks: [
                  ['blieben die Einnahmen der Vereinsgaststätten dadurch unverändert', 'trap'],
                  ['über vierzig Prozent der Teilnehmenden traten anschließend dauerhaft einem der beteiligten Vereine bei', 'answer'],
                ],
              },
              {
                de: 'Gleichzeitig wächst bei vielen ehrenamtlichen Vereinsvorsitzenden die Sorge vor ungleichen Wettbewerbsbedingungen. Ihr Unmut richtet sich dabei weniger gegen den veränderten Freizeitgeschmack jüngerer Generationen als vielmehr gegen schrumpfende kommunale Zuschüsse. Während gewinnorientierte Fitnessketten und kommerzielle Freizeitparks großflächig werben, erwarten Städte oft stillschweigend, dass gemeinnützige Vereine nebenbei Sprachförderung, Jugendarbeit und Integration schultern – bei gleichzeitig steigenden Gebühren für kommunale Sporthallen.',
                marks: [
                  ['weniger gegen den veränderten Freizeitgeschmack jüngerer Generationen', 'trap'],
                  ['schrumpfende kommunale Zuschüsse', 'clue'],
                  ['erwarten Städte oft stillschweigend, dass gemeinnützige Vereine nebenbei Sprachförderung, Jugendarbeit und Integration schultern – bei gleichzeitig steigenden Gebühren für kommunale Sporthallen', 'answer'],
                ],
              },
              {
                de: 'Wie sich gewachsene Strukturen und frische Ideen produktiv verbinden lassen, zeigt seit drei Jahren die „Zukunftswerkstatt“ eines traditionsreichen Freizeitvereins in Bremen. Ein zwölfköpfiger Jugendbeirat aus Mitgliedern zwischen sechzehn und sechsundzwanzig Jahren entwickelt dort eigenständig neue Formate – von offenen Brettspiel-Turnieren bis zu handyfreien Leseabenden – und verfügt über ein eigenes Kleinbudget. Die rechtliche Gesamtverantwortung verbleibt zwar beim erfahrenen Hauptvorstand, doch dessen Sitzungen profitieren spürbar von den unmittelbaren Ideen der Jüngeren.',
                marks: [
                  ['Ein zwölfköpfiger Jugendbeirat aus Mitgliedern zwischen sechzehn und sechsundzwanzig Jahren entwickelt dort eigenständig neue Formate', 'answer'],
                  ['Die rechtliche Gesamtverantwortung verbleibt zwar beim erfahrenen Hauptvorstand', 'trap'],
                ],
              },
              {
                de: 'Die Erfahrungen der letzten Jahre widerlegen jedenfalls das düstere Bild vom unvermeidlichen Ende der Vereinskultur. Vereine müssen weder zu kommerziellen Eventagenturen werden noch starr an Gewohnheiten aus den siebziger Jahren festhalten. Gelingt es ihnen, Einstiegshürden mutig zu senken und dennoch verlässliche Orte persönlicher Zugehörigkeit zu bleiben, behalten sie gerade in einer zunehmend digitalen Freizeitwelt ihren unverzichtbaren Wert.',
                marks: [
                  ['weder zu kommerziellen Eventagenturen werden noch starr an Gewohnheiten aus den siebziger Jahren festhalten', 'clue'],
                  ['Einstiegshürden mutig zu senken und dennoch verlässliche Orte persönlicher Zugehörigkeit zu bleiben', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Warum gewannen viele Traditionsvereine laut dem ersten Absatz immer seltener junge Mitglieder?',
            options: [
              { key: 'a', label: 'a', text: 'Weil stark steigende Lebenshaltungskosten Vereinsbeiträge unbezahlbar machten.' },
              { key: 'b', label: 'b', text: 'Weil feste Bindungen und Amtserwartungen schlecht zu flexiblen Lebensentwürfen passten.' },
              { key: 'c', label: 'c', text: 'Weil soziale Netzwerke bereits vor Jahrzehnten alle Freizeitkontakte ersetzten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Zeitvorgriff-Falle („Lange bevor …“)',
              en: 'Before-that timeline trap',
              ne: '“Lange bevor” समय-जाल',
            },
            evidence: 'Starre Jahresbindungen, feste Trainingstage und die unausgesprochene Erwartung, bald ein zeitintensives Amt zu übernehmen, passten kaum noch zu flexiblen Arbeitszeiten und häufigen Ortswechseln.',
            explain: {
              en: 'Rising living costs and social media came later (“Lange bevor”). Surveys showed rigid annual commitments and expectations to take heavy volunteer posts clashed with mobile lives.',
              ne: 'बढ्दो महँगी र सामाजिक सञ्जाल धेरै पछि आएका हुन्। कठोर वार्षिक बन्धन र पद सम्हाल्नुपर्ने दबाब लचिलो कामको तालिकासँग नमिल्नु मुख्य कारण थियो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wie bewertet die Forscherin Dr. Marlies Funke kurzfristiges Projekt-Ehrenamt?',
            options: [
              { key: 'a', label: 'a', text: 'Es erleichtert den Einstieg, ersetzt aber keine verlässlichen Daueraufgaben im Kern.' },
              { key: 'b', label: 'b', text: 'Es sollte klassische Vorstandsämter künftig vollständig ablösen.' },
              { key: 'c', label: 'c', text: 'Es schadet den Vereinen, weil kaum jemand zu einzelnen Projekten erscheint.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Sowohl-als-auch-Bedingung',
              en: 'Balanced-stance check',
              ne: 'सन्तुलित धारणा जाँच',
            },
            evidence: 'Solche niederschwelligen Einstiege seien ein hervorragendes Mittel, um neue Gesichter zu gewinnen; sobald jedoch niemand mehr dauerhafte Verantwortung für Kassenprüfung, Versicherungen und Hallenpläne trage, gerate die gesamte Vereinsstruktur ins Wanken.',
            explain: {
              en: 'Funke values project roles for attracting newcomers, but warns clubs wobble if nobody covers ongoing core duties like accounting, insurance, and hall scheduling.',
              ne: 'नयाँ मान्छे तान्न प्रोजेक्ट स्वयंसेवा राम्रो भए पनि हिसाबकिताब, बिमा र हल व्यवस्थापनजस्ता स्थायी काम जिम्मा लिने कोही नभए क्लब डगमगाउँछ भन्ने उनको धारणा छ।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches Ergebnis brachte die „Offene Freizeit-Karte“ in Münster?',
            options: [
              { key: 'a', label: 'a', text: 'Die Umsätze in den angeschlossenen Vereinsgaststätten verdoppelten sich.' },
              { key: 'b', label: 'b', text: 'Die meisten Teilnehmenden wechselten nach drei Monaten zu kommerziellen Studios.' },
              { key: 'c', label: 'c', text: 'Ein großer Anteil der Schnuppergäste entschied sich später für eine feste Mitgliedschaft.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Unverändert-Detail-Falle',
              en: 'Unchanged-metric trap',
              ne: 'परिवर्तन नभएको पक्षको जाल',
            },
            evidence: 'über vierzig Prozent der Teilnehmenden traten anschließend dauerhaft einem der beteiligten Vereine bei – darunter auffallend viele junge Berufstätige.',
            explain: {
              en: 'Club restaurant revenue stayed unchanged, while over 40% of trial-pass users joined one of the participating clubs permanently.',
              ne: 'क्लबको रेस्टुरेन्ट आम्दानीमा फरक परेन, तर ट्रायल कार्ड लिएका ४०% भन्दा बढी मान्छे पछि स्थायी सदस्य बने।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Worüber ärgern sich viele ehrenamtliche Vereinsvorsitzende besonders?',
            options: [
              { key: 'a', label: 'a', text: 'Dass junge Leute heute ganz andere Freizeitinteressen haben als früher.' },
              { key: 'b', label: 'b', text: 'Dass Städte soziale Aufgaben erwarten, zugleich aber Zuschüsse kürzen und Hallen verteuern.' },
              { key: 'c', label: 'c', text: 'Dass kommerzielle Fitnessketten kostenlose Sprachkurse für Jugendliche anbieten.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Weniger-gegen-vs.-Vielmehr-Falle',
              en: '“Less about X than Y” trap',
              ne: 'मुख्य असन्तुष्टि छुट्याउने जाल',
            },
            evidence: 'schrumpfende kommunale Zuschüsse ... erwarten Städte oft stillschweigend, dass gemeinnützige Vereine nebenbei Sprachförderung, Jugendarbeit und Integration schultern – bei gleichzeitig steigenden Gebühren für kommunale Sporthallen.',
            explain: {
              en: 'Their frustration is aimed not at youth tastes (“weniger gegen …”), but at shrinking municipal grants and rising hall fees despite high social expectations.',
              ne: 'उनीहरूको असन्तुष्टि युवाको रुचिप्रति होइन, बरु नगरपालिकाले सामाजिक कामको अपेक्षा राखेर पनि अनुदान घटाएको र हल भाडा बढाएकोप्रति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was kennzeichnet die „Zukunftswerkstatt“ des Bremer Freizeitvereins?',
            options: [
              { key: 'a', label: 'a', text: 'Ein Jugendbeirat gestaltet mit eigenem Budget neue Angebote, während der Hauptvorstand rechtlich verantwortlich bleibt.' },
              { key: 'b', label: 'b', text: 'Junge Mitglieder unter sechsundzwanzig übernehmen die gesamte juristische Haftung des Vereins.' },
              { key: 'c', label: 'c', text: 'Der Verein hat alle klassischen Sportangebote zugunsten von Leseabenden gestrichen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Haftungs-Umkehr-Falle',
              en: 'Responsibility-flip trap',
              ne: 'जिम्मेवारी उल्ट्याउने जाल',
            },
            evidence: 'Ein zwölfköpfiger Jugendbeirat aus Mitgliedern zwischen sechzehn und sechsundzwanzig Jahren entwickelt dort eigenständig neue Formate ... verfügt über ein eigenes Kleinbudget. Die rechtliche Gesamtverantwortung verbleibt zwar beim erfahrenen Hauptvorstand',
            explain: {
              en: 'The 12-person youth board designs fresh formats with a small budget, while legal liability remains with the experienced main board.',
              ne: '१२ जनाको युवा सल्लाहकार समूहले आफ्नै सानो बजेटमा नयाँ कार्यक्रम बनाउँछ, जबकि कानुनी जिम्मेवारी अनुभवी मुख्य समितिमै रहन्छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Haltung zur Zukunft der Vereinskultur vertritt der Artikel im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Traditionelle Freizeitvereine lassen sich im digitalen Zeitalter kaum noch retten.' },
              { key: 'b', label: 'b', text: 'Vereine sollten sich konsequent in gewinnorientierte Eventagenturen verwandeln.' },
              { key: 'c', label: 'c', text: 'Vereine bleiben wertvoll, wenn sie offener für Neueinsteiger werden und Gemeinschaft bewahren.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Balance',
              en: 'Neither-nor balanced conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Gelingt es ihnen, Einstiegshürden mutig zu senken und dennoch verlässliche Orte persönlicher Zugehörigkeit zu bleiben, behalten sie gerade in einer zunehmend digitalen Freizeitwelt ihren unverzichtbaren Wert.',
            explain: {
              en: 'The author rejects doom predictions, commercial event agencies, and outdated rigidity, arguing clubs stay vital by lowering entry barriers while preserving genuine belonging.',
              ne: 'लेखक दुवै अतिवाद अस्वीकार गर्दै नयाँ मान्छेका लागि सहज प्रवेश र आत्मीय समुदाय जोगाइराख्न सके क्लबको महत्त्व सधैँ रहने बताउँछन्।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Acht Meinungen (Leserkommentare a–h · Aufgaben 22–27)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Acht Meinungen',
        suggestedMin: 12,
        directionsDe:
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte E-Sport staatlich genauso als gemeinnütziger Sport anerkannt und gefördert werden wie klassische Sportarten?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag c).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand betont, dass echter Sport zwingend eine intensive Bewegung des gesamten Körpers voraussetzt.',
          options: [],
          answer: 'c (Martin, 52)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Staatliche Förderung für E-Sport?',
            cards: [
              {
                key: 'a',
                title: 'Fabian (21)',
                meta: 'Kommentar a',
                de: 'Wer nie in einer organisierten Hochschulliga gespielt hat, unterschätzt das Training enorm. Bei uns üben wir konzentrierte Kommunikation, Reaktionsschnelligkeit und Stresskontrolle unter ausgebildeten Trainern. Eine offizielle Anerkennung als Vereinssport wäre zudem das beste Mittel, um durch verbindliche Fair-Play-Regeln endlich gegen Beleidigungen und toxisches Verhalten im Netz vorzugehen.',
                marks: [
                  ['konzentrierte Kommunikation, Reaktionsschnelligkeit und Stresskontrolle', 'clue'],
                  ['durch verbindliche Fair-Play-Regeln endlich gegen Beleidigungen und toxisches Verhalten im Netz vorzugehen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Gisela (64)',
                meta: 'Kommentar b',
                de: 'Als pensionierte Leichtathletiktrainerin sehe ich jeden Tag, wie marode unsere kommunalen Turnhallen und Schwimmbäder inzwischen sind. Die öffentlichen Sporttöpfe sind schon jetzt viel zu knapp bemessen. Wenn nun auch noch Gaming-Vereine aus denselben Fördertöpfen bedient werden, fehlt am Ende dringend benötigtes Geld für verlässliche Bewegungsangebote für Kinder.',
                marks: [
                  ['Die öffentlichen Sporttöpfe sind schon jetzt viel zu knapp bemessen', 'clue'],
                  ['fehlt am Ende dringend benötigtes Geld für verlässliche Bewegungsangebote für Kinder', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Martin (52)',
                meta: 'Kommentar c · Beispiel (0)',
                de: 'Sport hat im Kern nun einmal etwas mit körperlicher Anstrengung, Ausdauer und Bewegung an der frischen Luft oder in der Halle zu tun. Stundenlanges Klicken vor dem Monitor mag ein geschicktes Hobby sein, erfüllt aber diesen Grundgedanken schlicht nicht.',
                marks: [
                  ['mit körperlicher Anstrengung, Ausdauer und Bewegung', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Yusuf (29)',
                meta: 'Kommentar d',
                de: 'In unserem Jugendzentrum haben wir letztes Jahr einfach mal begleitete E-Sport-Nachmittage angeboten – und das Ergebnis hat selbst Skeptiker überzeugt. Über die Konsolen fanden etliche zurückgezogene Jugendliche erstmals überhaupt den Weg in unser Haus, fassten Vertrauen zu den Betreuern und machen heute ganz selbstverständlich auch beim Basketballturnier und bei Bewerbungstrainings mit.',
                marks: [
                  ['Über die Konsolen fanden etliche zurückgezogene Jugendliche erstmals überhaupt den Weg in unser Haus', 'answer'],
                  ['machen heute ganz selbstverständlich auch beim Basketballturnier und bei Bewerbungstrainings mit', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Bettina (43)',
                meta: 'Kommentar e',
                de: 'Mir machen vor allem die versteckten Haushaltskosten Sorgen, über die selten gesprochen wird. Ein leistungsstarker Spielerechner verbraucht im Winter täglich enorm viel Strom, und ohne teure Glasfaserleitung beschweren sich Jugendliche sofort über Verbindungsabbrüche – diese laufenden Ausgaben belasten Familienbudgets erheblich.',
                marks: [
                  ['verbraucht im Winter täglich enorm viel Strom', 'trap'],
                  ['belasten Familienbudgets erheblich', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Klara (34)',
                meta: 'Kommentar f',
                de: 'Als Vereinsjuristin stört mich ein entscheidender Unterschied, der in der Debatte kaum vorkommt: Niemand besitzt die Rechte am Fußball oder am Schwimmen. Beliebte Videospiele gehören dagegen gewinnorientierten Weltkonzernen, die jederzeit Regeln oder Lizenzgebühren ändern können. Staatliche Fördermittel dürfen nicht indirekt das Geschäftsmodell privater Softwarefirmen subventionieren.',
                marks: [
                  ['Beliebte Videospiele gehören dagegen gewinnorientierten Weltkonzernen', 'answer'],
                  ['Staatliche Fördermittel dürfen nicht indirekt das Geschäftsmodell privater Softwarefirmen subventionieren', 'clue'],
                ],
              },
              {
                key: 'g',
                title: 'Henrik (48)',
                meta: 'Kommentar g',
                de: 'Ich leite seit zwanzig Jahren einen Schachverein und schüttle über den Streit den Kopf. Auch bei uns sitzen alle stundenlang still am Tisch, dennoch ist Schach völlig zu Recht als anspruchsvoller Denksport gemeinnützig anerkannt. Statt endloser Grundsatzdebatten sollte der Gesetzgeber einfach eine eigene Kategorie für digitalen Denksport schaffen.',
                marks: [
                  ['dennoch ist Schach völlig zu Recht als anspruchsvoller Denksport gemeinnützig anerkannt', 'clue'],
                  ['eine eigene Kategorie für digitalen Denksport schaffen', 'answer'],
                ],
              },
              {
                key: 'h',
                title: 'Leonie (18)',
                meta: 'Kommentar h',
                de: 'Für eine pauschale Förderung sämtlicher Computerspiele bin ich überhaupt nicht, denn gewaltbetonte Schießspiele haben im Jugendschutz nichts verloren. Wenn staatliche Zuschüsse jedoch streng auf gewaltfreie Strategie- oder Sportsimulationen beschränkt bleiben und verpflichtende Fitnesspausen dazugehören, finde ich eine gezielte Anerkennung sehr sinnvoll.',
                marks: [
                  ['gewaltbetonte Schießspiele haben im Jugendschutz nichts verloren', 'clue'],
                  ['streng auf gewaltfreie Strategie- oder Sportsimulationen beschränkt bleiben und verpflichtende Fitnesspausen dazugehören', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet, dass durch E-Sport-Förderung dringend benötigte Gelder für bestehende Sportstätten fehlen?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Geld-Stichwort-Falle (b vs. e vs. f)',
              en: 'Money-angle split',
              ne: 'पैसाको फरक प्रसंग छुट्याउने जाल',
            },
            evidence: 'wie marode unsere kommunalen Turnhallen und Schwimmbäder inzwischen sind. ... fehlt am Ende dringend benötigtes Geld für verlässliche Bewegungsangebote für Kinder.',
            explain: {
              en: 'Bettina worries about private electricity bills and Klara about corporate profits; Gisela (b) fears scarce public sports budgets will run short for gyms, pools, and children’s movement programs.',
              ne: 'Bettina घरको बिजुली बिल र Klara कम्पनीको नाफाबारे बोल्छन्; जिम हल र पौडी पोखरीको सरकारी बजेट घट्ने चिन्ता Gisela (b) को हो।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer warnt davor, dass öffentliche Mittel indirekt kommerzielle Rechteinhaber unterstützen könnten?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Rechts- & Konzernperspektive',
              en: 'Ownership-angle precision',
              ne: 'स्वामित्व र कानुनी तर्क पहिचान',
            },
            evidence: 'Beliebte Videospiele gehören dagegen gewinnorientierten Weltkonzernen ... Staatliche Fördermittel dürfen nicht indirekt das Geschäftsmodell privater Softwarefirmen subventionieren.',
            explain: {
              en: 'Association lawyer Klara (f) stresses that unlike football, video games are owned by global profit-driven corporations, which public subsidies should not indirectly fund.',
              ne: 'फुटबलजस्तो होइन, भिडियो गेमको स्वामित्व निजी नाफामूलक कम्पनीसँग भएकाले सरकारी अनुदान त्यहाँ जानुहुँदैन भन्ने कानुनी तर्क Klara (f) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer sieht in festen Vereinsstrukturen eine Chance, unfairem Umgangston beim Online-Spielen entgegenzuwirken?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Pro-Argument-Trennung (a vs. d)',
              en: 'Pro-reason split',
              ne: 'समर्थनको फरक कारण छुट्याउने',
            },
            evidence: 'Eine offizielle Anerkennung als Vereinssport wäre zudem das beste Mittel, um durch verbindliche Fair-Play-Regeln endlich gegen Beleidigungen und toxisches Verhalten im Netz vorzugehen.',
            explain: {
              en: 'Fabian (a) argues that official club recognition would introduce binding fair-play rules to fight online insults and toxic behavior.',
              ne: 'आधिकारिक क्लब मान्यता र फेयर-प्ले नियमले अनलाइन गालीगलौज र गलत व्यवहार रोक्न सघाउँछ भन्ने तर्क Fabian (a) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer zieht einen Vergleich zu einer anerkannten ruhigen Sportart und schlägt eine eigene Rechtskategorie vor?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Schach-Analogie-Suche',
              en: 'Chess-analogy match',
              ne: 'चेससँगको तुलना पहिचान',
            },
            evidence: 'dennoch ist Schach völlig zu Recht als anspruchsvoller Denksport gemeinnützig anerkannt. Statt endloser Grundsatzdebatten sollte der Gesetzgeber einfach eine eigene Kategorie für digitalen Denksport schaffen.',
            explain: {
              en: 'Chess club chair Henrik (g) compares E-Sport to seated chess and recommends a dedicated legal category for digital mind sports.',
              ne: 'चेस क्लबका अध्यक्ष Henrik (g) ले बसेर खेलिने चेससँग तुलना गर्दै “डिजिटल बौद्धिक खेल” को छुट्टै वर्ग बनाउन सुझाएका छन्।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hat praktisch erlebt, dass betreute Gaming-Angebote isolierte Jugendliche für analoge Aktivitäten öffnen?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Praxis-Erfahrung-Zuordnung',
              en: 'Youth-center anecdote match',
              ne: 'व्यावहारिक अनुभव पहिचान',
            },
            evidence: 'Über die Konsolen fanden etliche zurückgezogene Jugendliche erstmals überhaupt den Weg in unser Haus ... und machen heute ganz selbstverständlich auch beim Basketballturnier und bei Bewerbungstrainings mit.',
            explain: {
              en: 'Yusuf (d) reports that supervised E-Sport afternoons brought withdrawn teens into his youth center, leading them to join basketball and job-application workshops.',
              ne: 'युवा केन्द्रमा गाइडेड गेम सत्र राखेपछि एकान्तमा बस्ने किशोरहरू भित्र आएर बास्केटबल र तालिममा समेत जोडिएको अनुभव Yusuf (d) को हो।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer befürwortet Zuschüsse nur unter strengen inhaltlichen Auflagen und bei gleichzeitiger Bewegung?',
            options: [
              { key: 'a', label: 'a', text: 'Fabian' },
              { key: 'b', label: 'b', text: 'Gisela' },
              { key: 'c', label: 'c', text: 'Martin' },
              { key: 'd', label: 'd', text: 'Yusuf' },
              { key: 'e', label: 'e', text: 'Bettina' },
              { key: 'f', label: 'f', text: 'Klara' },
              { key: 'g', label: 'g', text: 'Henrik' },
              { key: 'h', label: 'h', text: 'Leonie' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Ausschluss (Bettina e)',
              en: 'Off-topic distractor check (e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'Wenn staatliche Zuschüsse jedoch streng auf gewaltfreie Strategie- oder Sportsimulationen beschränkt bleiben und verpflichtende Fitnesspausen dazugehören, finde ich eine gezielte Anerkennung sehr sinnvoll.',
            explain: {
              en: 'Leonie (h) opposes funding violent shooters, backing grants only for non-violent strategy/sports titles paired with mandatory fitness breaks. (Bettina e is the unused distractor about household electricity costs.)',
              ne: 'Leonie (h) ले हिंसात्मक खेललाई होइन, अहिंसात्मक रणनीति खेल र अनिवार्य फिटनेस ब्रेक भए मात्र अनुदान दिनुपर्छ भन्छिन्। (Bettina e बिजुली बिलबारे बाँकी रहने जाल हो।)',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 5 · Regeln & Überschriften (3 Paragrafen · a–h · 28–30)
      // -----------------------------------------------------------------------
      {
        teil: 5,
        title: 'Regeln & Überschriften',
        suggestedMin: 11,
        directionsDe:
          'Sie lesen Auszüge aus der Nutzungsordnung eines städtischen Jugend- und Medienzentrums. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Nutzungsordnung des Städtischen Jugend- und Medienzentrums „Freiraum“ (Auszug)',
            subhead: 'Verbindliche Bestimmungen für offene Freizeitangebote, Medienräume und Spielverleih',
            paragraphs: [
              {
                de: '(28) · Spielkonsolen, Rechner und Virtual-Reality-Brillen im Medienraum dürfen ausschließlich nach Vorlage des Jugendausweises unter strikter Beachtung der gesetzlichen Altersfreigaben genutzt werden. Pro Person und Tag gilt eine maximale Spielzeit von neunzig Minuten; zwischen zwei Runden ist eine verpflichtende Bildschirmpause von mindestens fünfzehn Minuten einzuhalten. Das Installieren privater Programme sowie das Speichern persönlicher Zugangsdaten auf den Gemeinschaftsgeräten sind untersagt.',
                marks: [
                  ['unter strikter Beachtung der gesetzlichen Altersfreigaben genutzt werden', 'answer'],
                  ['maximale Spielzeit von neunzig Minuten', 'answer'],
                  ['Das Installieren privater Programme sowie das Speichern persönlicher Zugangsdaten auf den Gemeinschaftsgeräten sind untersagt', 'answer'],
                ],
              },
              {
                de: '(29) · Gesellschaftsspiele, Musikinstrumente und Kleinsportgeräte aus dem Bestand der Theke können von registrierten Jugendlichen bis zu vierzehn Tage lang kostenlos ausgeliehen werden. Bei der Rückgabe überprüft das Fachpersonal gemeinsam mit den Ausleihenden die Vollständigkeit sämtlicher Spielfiguren, Karten und Kabel. Fehlende Kleinteile sind unverzüglich zu melden; eine Erstattungspflicht besteht jedoch ausschließlich bei vorsätzlicher Beschädigung oder vollständigem Verlust.',
                marks: [
                  ['Gesellschaftsspiele, Musikinstrumente und Kleinsportgeräte', 'clue'],
                  ['bis zu vierzehn Tage lang kostenlos ausgeliehen werden', 'answer'],
                  ['überprüft das Fachpersonal gemeinsam mit den Ausleihenden die Vollständigkeit', 'answer'],
                  ['Erstattungspflicht besteht jedoch ausschließlich bei vorsätzlicher Beschädigung oder vollständigem Verlust', 'clue'],
                ],
              },
              {
                de: '(30) · Die vier schallisolierten Gruppen- und Proberäume im Untergeschoss stehen angemeldeten Teams ab mindestens drei Jugendlichen im Alter von vierzehn bis fünfundzwanzig Jahren offen und lassen sich bis zu zwei Wochen im Voraus reservieren. Mit Rücksicht auf die umliegende Nachbarschaft endet jede Nutzung zwingend um einundzwanzig Uhr; die Räume sind besenrein und mit abgeschalteten Verstärkern zu verlassen. Wer zweimal unentschuldigt fehlt, ohne mindestens vierundzwanzig Stunden vorher abzusagen, wird für vier Wochen von weiteren Buchungen ausgeschlossen.',
                marks: [
                  ['Die vier schallisolierten Gruppen- und Proberäume', 'answer'],
                  ['Mit Rücksicht auf die umliegende Nachbarschaft endet jede Nutzung zwingend um einundzwanzig Uhr', 'answer'],
                  ['ohne mindestens vierundzwanzig Stunden vorher abzusagen, wird für vier Wochen von weiteren Buchungen ausgeschlossen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Mietpreise für private Familienfeiern und kommerzielle Kurse' },
              { key: 'b', de: 'Bedingungen für den kostenlosen Verleih von Spielen und Geräten' },
              { key: 'c', de: 'Speiseplan und Öffnungszeiten des angeschlossenen Jugendcafés' },
              { key: 'd', de: 'Haftung des Trägers für verlorene Jacken und Wertsachen im Eingangsbereich' },
              { key: 'e', de: 'Altersgrenzen, Zeitlimits und Technikregeln im Medienraum' },
              { key: 'f', de: 'Ausbildung und Vergütung freiwilliger Jugendgruppenleiter' },
              { key: 'g', de: 'Buchung, Rücksichtnahme und Stornierung bei Gruppen- und Proberäumen' },
              { key: 'h', de: 'Anmeldefristen für städtische Ferienfahrten ins europäische Ausland' },
            ],
          },
        ],
        questions: [
          {
            num: 28,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (28)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'e',
            trapTag: {
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै अनुच्छेद समेट्ने शीर्षक',
            },
            evidence: 'strikter Beachtung der gesetzlichen Altersfreigaben ... maximale Spielzeit von neunzig Minuten ... Das Installieren privater Programme ... sind untersagt.',
            explain: {
              en: 'Paragraph (28) covers all three pieces of heading e: statutory age ratings, the 90-minute daily limit plus breaks, and technical rules against installing private software.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का तीनै बुँदा समेट्छ: कानुनी उमेर सीमा, ९० मिनेटको समय सीमा र निजी सफ्टवेयर नराख्ने प्राविधिक नियम।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (29)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verlust-Stichwort-Falle (b vs. d)',
              en: 'Keyword-overlap trap (loss)',
              ne: '“हराएको” शब्दमा झुक्किने जाल',
            },
            evidence: 'Gesellschaftsspiele, Musikinstrumente und Kleinsportgeräte ... bis zu vierzehn Tage lang kostenlos ausgeliehen werden. ... Vollständigkeit sämtlicher Spielfiguren',
            explain: {
              en: 'Paragraph (29) defines conditions for borrowing games, instruments, and sports gear free for 14 days (heading b). Heading d is a trap latching onto “Verlust” but talking about coats at the entrance.',
              ne: 'अनुच्छेद (29) ले १४ दिनसम्म नि:शुल्क खेल र उपकरण लैजाने सर्त (शीर्षक b) बताउँछ। शीर्षक d मा ज्याकेट हराउने कुरा राखेर झुक्याइएको छ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Welche Überschrift (a–h) passt zu Abschnitt (30)?',
            options: [
              { key: 'a', label: 'a', text: 'Titel a' },
              { key: 'b', label: 'b', text: 'Titel b' },
              { key: 'c', label: 'c', text: 'Titel c' },
              { key: 'd', label: 'd', text: 'Titel d' },
              { key: 'e', label: 'e', text: 'Titel e' },
              { key: 'f', label: 'f', text: 'Titel f' },
              { key: 'g', label: 'g', text: 'Titel g' },
              { key: 'h', label: 'h', text: 'Titel h' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Raumnutzung-Falle (a vs. g)',
              en: 'Commercial-rental vs. youth-room trap',
              ne: 'व्यापारिक भाडा र युवा कोठा छुट्याउने जाल',
            },
            evidence: 'Die vier schallisolierten Gruppen- und Proberäume ... bis zu zwei Wochen im Voraus reservieren. Mit Rücksicht auf die umliegende Nachbarschaft ... ohne mindestens vierundzwanzig Stunden vorher abzusagen',
            explain: {
              en: 'Paragraph (30) regulates booking group/rehearsal rooms, neighbor quiet hours (9 p.m.), and cancellation penalties — matching heading g directly, not commercial rentals (a).',
              ne: 'अनुच्छेद (30) ले समूह र अभ्यास कोठाको बुकिङ, छिमेकीको शान्तिको ख्याल र २४ घण्टाअघि रद्द गर्ने नियम (शीर्षक g) बताउँछ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 3 · SCHREIBEN (75 Minuten · 2 Aufgaben · 100 Punkte)
  // ===========================================================================
  schreiben: {
    minutes: 75,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Forumsbeitrag (Erörterung) · ~150 Wörter · 60 Punkte
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'forum',
        title: 'Forumsbeitrag (Erörterung)',
        suggestedMin: 45,
        targetWords: 150,
        minWordsKillSwitch: 75,
        pointsLabel: '60 Punkte',
        register: 'neutral',
        directionsDe:
          'Sie schreiben einen Forumsbeitrag für ein Gesellschaftsportal zum Thema „Wenn Hobbys zum Nebenverdienst werden – verliert unsere Freizeit ihren Erholungswert?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, ob man sein Hobby zu einem Nebenverdienst machen sollte.',
            en: 'State your opinion on whether people should turn their hobby into a side income.',
            ne: 'आफ्नो सोखलाई अतिरिक्त आम्दानीको माध्यम बनाउनु ठीक हो कि होइन भन्नेबारे स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum immer mehr Menschen ihre Freizeitaktivitäten vermarkten.',
            en: 'Give reasons why more and more people try to monetize their leisure activities.',
            ne: 'अहिले झन् धेरै मान्छेले आफ्नो फुर्सदको सीपबाट किन पैसा कमाउन खोज्छन् भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie andere Möglichkeiten, eigene Talente ohne finanziellen Druck einzubringen.',
            en: 'Name other ways to share personal talents without financial pressure.',
            ne: 'पैसाको दबाबबिना नै आफ्नो प्रतिभा र सीप प्रयोग गर्ने अरू तरिकाहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser nichtkommerziellen Möglichkeiten.',
            en: 'Explain the advantages of these non-commercial options.',
            ne: 'पैसा नजोडिएका यस्ता उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 prompt points developed with clear reasoning and realistic examples. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा स्पष्ट तर्क र व्यावहारिक उदाहरणसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph essay structure with smooth B2 connectors (“Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final order in subordinate clauses (“weil”, “obwohl”, “sobald”), clean case endings, and reliable passive/infinitive forms.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सन्तुलित वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Precise B2 leisure vocabulary (“Erholungswert”, “Leistungsdruck”, “Vermarktung”, “ehrenamtliches Engagement”) instead of repeating “gut / Geld / Spaß”.',
            ne: '“gut / Geld / Spaß” नदोहोर्‍याई “Erholungswert”, “Leistungsdruck”, “Vermarktung” जस्ता सटीक B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der Diskussion über die Vermarktung privater Hobbys stehe ich dem Trend, jede Leidenschaft in einen Nebenverdienst zu verwandeln, eher skeptisch gegenüber. Sobald aus entspanntem Zeichnen, Backen oder Gaming feste Abgabefristen und Kundenerwartungen entstehen, geht der eigentliche Erholungswert der Freizeit rasch verloren.

Dass dennoch immer mehr Menschen ihre Freizeitaktivitäten zu Geld machen möchten, hat nachvollziehbare Ursachen. Einerseits zwingen steigende Mieten und Lebenshaltungskosten viele Studierende und Berufstätige dazu, zusätzliche Einnahmequellen zu erschließen; andererseits suggerieren soziale Plattformen täglich, dass echte Kreativität nur dann zähle, wenn sie Reichweite und Einnahmen erziele.

Darüber hinaus gibt es jedoch hervorragende Wege, persönliche Talente völlig ohne finanziellen Druck einzubringen. Man kann beispielsweise ehrenamtlich Workshops im Stadtteilzentrum leiten, Nachbarschaftsfeste musikalisch begleiten oder handgemachte Stücke in lokalen Tauschbörsen weitergeben.

Der größte Vorteil dieser nichtkommerziellen Alternativen liegt darin, dass die Freude am gemeinsamen Tun im Mittelpunkt bleibt und echte menschliche Begegnungen ganz ohne Konkurrenz entstehen. Wer nicht ständig für Algorithmen, Klickzahlen oder Verkaufsquoten produziert, darf unbefangen Fehler machen und nach Feierabend wirklich abschalten. Zusammenfassend verdient unsere Freizeit einen geschützten Raum abseits ständiger wirtschaftlicher Verwertbarkeit.`,
          marks: [
            ['stehe ich dem Trend, jede Leidenschaft in einen Nebenverdienst zu verwandeln, eher skeptisch gegenüber', 'answer'],
            ['geht der eigentliche Erholungswert der Freizeit rasch verloren', 'clue'],
            ['Einerseits zwingen steigende Mieten und Lebenshaltungskosten viele Studierende und Berufstätige dazu', 'answer'],
            ['andererseits suggerieren soziale Plattformen täglich', 'answer'],
            ['Darüber hinaus gibt es jedoch hervorragende Wege, persönliche Talente völlig ohne finanziellen Druck einzubringen', 'clue'],
            ['ehrenamtlich Workshops im Stadtteilzentrum leiten, Nachbarschaftsfeste musikalisch begleiten oder handgemachte Stücke in lokalen Tauschbörsen weitergeben', 'answer'],
            ['Der größte Vorteil dieser nichtkommerziellen Alternativen liegt darin, dass die Freude am gemeinsamen Tun im Mittelpunkt bleibt', 'answer'],
            ['Zusammenfassend verdient unsere Freizeit einen geschützten Raum abseits ständiger wirtschaftlicher Verwertbarkeit', 'clue'],
          ],
          why: {
            en: '174 words. Gives each of the 4 bullets a crisp, well-reasoned paragraph, links ideas smoothly (“Sobald …”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”), and uses rich B2 vocabulary (“Erholungswert”, “Einnahmequellen”, “nichtkommerziell”, “Verwertbarkeit”).',
            ne: '१७४ शब्द। चारै बुँदालाई सन्तुलित अनुच्छेद दिइएको छ, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” जस्ता B2 संयोजक र सटीक शब्दावलीले लेखलाई उच्च स्तरको बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich denke, es ist nicht immer gut, wenn ein Hobby Arbeit wird. Freizeit soll eigentlich ruhig sein und Spaß machen, aber mit Geld bekommt man oft viel Stress.

Heute machen viele Leute ihr Hobby im Internet zu Geld, weil alles teurer ist und sie mehr Euro brauchen. Außerdem sehen sie viele Influencer und wollen das auch probieren.

Man kann aber auch andere Dinge machen. Zum Beispiel kann man für Freunde kochen oder im Verein spielen. Das ist sehr gut, weil man dann keine Probleme hat und zusammen lachen kann. Deshalb soll ein Hobby lieber privat bleiben.`,
          marks: [
            ['es ist nicht immer gut', 'trap'],
            ['weil alles teurer ist und sie mehr Euro brauchen', 'clue'],
            ['Man kann aber auch andere Dinge machen', 'trap'],
            ['Das ist sehr gut, weil man dann keine Probleme hat', 'trap'],
          ],
          why: {
            en: 'Only 96 words (well below the 150-word B2 target), repeats basic A2/B1 words (“gut”, “Leute”, “Dinge”, “Spaß”), treats bullets 3 and 4 very superficially, and relies on repetitive “weil”-clauses instead of B2 connectors.',
            ne: 'जम्मा ९६ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / Leute / Dinge” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ सतही छन्, र वाक्य संरचना B1 तहभन्दा माथि उठेको छैन।',
          },
        },
        protocol: [
          {
            label: { en: '1. Map 4 balanced blocks', ne: '१. ४ सन्तुलित अनुच्छेद बाँड्नुहोस्' },
            en: 'Aim for ~42–45 words per bullet so you naturally land around 170–185 words with zero skipped points.',
            ne: 'प्रत्येक बुँदालाई ~४२–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १७०–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Upgrade linking phrases', ne: '२. B2 संयोजक चलाउनुहोस्' },
            en: 'Replace plain “und / aber / weil” strings with “Sobald …”, “Einerseits … andererseits”, “Darüber hinaus”, and “Zusammenfassend”.',
            ne: 'साधारण “und / aber / weil” को सट्टा “Sobald …”, “Einerseits … andererseits”, “Darüber hinaus” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Final 5-minute check', ne: '३. अन्तिम ५ मिनेट जाँच गर्नुहोस्' },
            en: 'Verify word count (>150), subordinate verb-final endings, and precise topic nouns before handing in.',
            ne: 'बुझाउनुअघि शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Formelle Nachricht (Scrambled Cards) · ~100w · 40 Pts
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'scrambled-cards',
        title: 'Formelle Nachricht',
        suggestedMin: 30,
        targetWords: 100,
        minWordsKillSwitch: 50,
        pointsLabel: '40 Punkte',
        register: 'Sie',
        directionsDe:
          'Sie wohnen seit einem Jahr in einem lebendigen Stadtviertel und besuchen regelmäßig den Stadtteil-Kulturtreff „Lindenhof“, der von Frau Sabine Bergmann geleitet wird. Viele Nachbarinnen und Nachbarn – Studierende, junge Familien und Seniorinnen – wünschen sich ein unkompliziertes Angebot, um abends ohne Bildschirm ins Gespräch zu kommen. Sie möchten Frau Bergmann vorschlagen, einmal im Monat einen kostenlosen offenen Brettspielabend im Gemeinschaftsraum einzurichten. Schreiben Sie eine formelle E-Mail an Frau Bergmann. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Erklären Sie, wie Sie selbst die Organisation und Durchführung unterstützen können.',
            en: 'Explain how you personally can help organize and run the event. (Scrambled — place this 3rd, after explaining the benefits!)',
            ne: 'तपाईं आफैँले आयोजना र सञ्चालनमा कसरी सघाउन सक्नुहुन्छ लेख्नुहोस्। (क्रम नमिलेको कार्ड — फाइदा बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Bitten Sie höflich um eine Rückmeldung oder ein kurzes persönliches Gespräch.',
            en: 'Politely ask for feedback or a brief in-person meeting. (Put this 4th, right before signing off!)',
            ne: 'शिष्टतापूर्वक जवाफ वा छोटो व्यक्तिगत भेटघाटको अनुरोध गर्नुहोस्। (इमेलको अन्त्यमा चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Begründen Sie, welchen Nutzen ein solcher Abend für die Nachbarschaft im Viertel hätte.',
            en: 'Explain how such an evening would benefit people in the neighborhood. (Put this 2nd, right after introducing your idea!)',
            ne: 'यस्तो साँझले टोलका बासिन्दालाई के फाइदा पुर्‍याउँछ कारण दिनुहोस्। (प्रस्ताव राखेपछि दोस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht und stellen Sie Ihren Vorschlag kurz vor.',
            en: 'State why you are writing and briefly introduce your idea. (Put this 1st, right after the greeting!)',
            ne: 'इमेल लेख्नुको कारण खुलाउँदै आफ्नो प्रस्ताव छोटकरीमा राख्नुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled note cards addressed concretely and constructively. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (प्रस्ताव, फाइदा, आफ्नै सहयोग, भेटघाट अनुरोध) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered into logical formal email flow (Betreff → Anrede → Anlass/Idee → Nutzen → eigene Hilfe → Bitte um Gespräch → Grußformel) with diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → प्रस्ताव → फाइदा → सहयोग → भेटघाट → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and clean sentence structure.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Natural civic-cultural register (“Gemeinschaftsraum”, “generationsübergreifend”, “ehrenamtlich übernehmen”, “für ein kurzes Gespräch zur Verfügung stehen”).',
            ne: 'औपचारिक सामुदायिक शब्दावली (“Gemeinschaftsraum”, “generationsübergreifend”, “ehrenamtlich übernehmen”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Vorschlag für einen monatlichen offenen Brettspielabend im Kulturtreff „Lindenhof“

Sehr geehrte Frau Bergmann,

als begeisterte Besucherin Ihres Stadtteil-Kulturtreffs wende ich mich heute mit einer Idee an Sie: Ich möchte vorschlagen, einmal im Monat – etwa am ersten Freitagabend – einen kostenlosen offenen Brettspielabend in Ihrem Gemeinschaftsraum anzubieten.

Ein solches Format wäre ein großer Gewinn für unser Viertel, da Studierende, Familien und ältere Nachbarinnen abseits von Bildschirmen unkompliziert ins Gespräch kämen und neue Kontakte knüpfen könnten.

Bei der Umsetzung würde ich Sie sehr gerne ehrenamtlich unterstützen: Ich könnte rund fünfzehn leicht verständliche Gesellschaftsspiele mitbringen, die Anmeldung koordinieren und am Abend die Spielregeln erklären.

Über Ihre Rückmeldung oder ein kurzes persönliches Gespräch im Kulturtreff würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Vorschlag für einen monatlichen offenen Brettspielabend im Kulturtreff „Lindenhof“', 'clue'],
            ['Ich möchte vorschlagen, einmal im Monat – etwa am ersten Freitagabend – einen kostenlosen offenen Brettspielabend in Ihrem Gemeinschaftsraum anzubieten', 'answer'],
            ['Ein solches Format wäre ein großer Gewinn für unser Viertel, da Studierende, Familien und ältere Nachbarinnen abseits von Bildschirmen unkompliziert ins Gespräch kämen', 'answer'],
            ['Bei der Umsetzung würde ich Sie sehr gerne ehrenamtlich unterstützen: Ich könnte rund fünfzehn leicht verständliche Gesellschaftsspiele mitbringen', 'answer'],
            ['Über Ihre Rückmeldung oder ein kurzes persönliches Gespräch im Kulturtreff würde ich mich sehr freuen', 'answer'],
          ],
          why: {
            en: '123 words. Logically unscrambles all 4 cards (Card 4 → Card 3 → Card 1 → Card 2), opens with a clear Betreff and proper formal greeting, uses warm Konjunktiv II (“wäre”, “würde”, “könnte”), and backs up the proposal with concrete volunteer help.',
            ne: '१२३ शब्द। चारै छरिएका कार्ड सही औपचारिक क्रममा (४ → ३ → १ → २) मिलाइएको छ, स्पष्ट Betreff र सम्बोधन छ, शिष्ट Konjunktiv II र ठोस स्वयंसेवी सहयोग प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Bergmann,

ich kann beim Aufräumen helfen und ein paar Spiele mitbringen. Bitte schreiben Sie mir bald zurück. Im Viertel sitzen viele Leute abends allein vor dem Fernseher und kennen sich kaum. Ich schreibe Ihnen, weil wir im Kulturtreff unbedingt einen Spielabend machen müssen. Das macht bestimmt allen viel Spaß.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Bergmann', 'trap'],
            ['ich kann beim Aufräumen helfen und ein paar Spiele mitbringen', 'trap'],
            ['Bitte schreiben Sie mir bald zurück', 'trap'],
            ['weil wir im Kulturtreff unbedingt einen Spielabend machen müssen', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 54 words (dangerously close to the 50-word zero-point cutoff!). Copies the scrambled card order blindly (offering help before explaining what the event even is), omits the Betreff, uses informal “Hallo / Liebe Grüße”, and sounds pushy (“machen müssen”).',
            ne: 'जम्मा ५४ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा के कार्यक्रम हो नबताउँदै सहयोग र जवाफ मागिएको छ, Betreff छैन, “Hallo / Liebe Grüße” अनौपचारिक छ, र “machen müssen” आदेशात्मक सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Sort cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards logically (1 Proposal → 2 Benefit → 3 Your help → 4 Polite follow-up) before drafting.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डको क्रम मिलाउनुहोस् (१ प्रस्ताव → २ फाइदा → ३ आफ्नै सहयोग → ४ शिष्ट अन्त्य)।',
          },
          {
            label: { en: '2. Keep formal polish', ne: '२. औपचारिक ढाँचा राख्नुहोस्' },
            en: 'Include “Betreff:”, “Sehr geehrte Frau …,”, lowercase first word after the comma, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, “Sehr geehrte Frau …,”, अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
          },
          {
            label: { en: '3. Sound diplomatic', ne: '३. शिष्ट भाषा चलाउनुहोस्' },
            en: 'Avoid bossy “müssen” — frame proposals with polite Konjunktiv II (“Ich möchte vorschlagen …”, “Gerne würde ich …”).',
            ne: 'आदेशात्मक “müssen” नचलाई शिष्ट Konjunktiv II (“Ich möchte vorschlagen …”, “Gerne würde ich …”) प्रयोग गर्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL 4 · SPRECHEN (15 Minuten Vorbereitung · 2 Teile)
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag halten (15 min prep · ~4 min talk + Q&A)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag halten',
        cardType: 'prompt',
        prepMin: 15,
        speakMin: 4,
        modeLabel: {
          en: '4-min structured talk',
          ne: '४-मिनेट प्रस्तुति',
        },
        directionsDe:
          'Halten Sie einen klar gegliederten Kurzvortrag (ca. 4 Minuten) zum gewählten Thema. Beschreiben Sie verschiedene Möglichkeiten, stellen Sie eine Option genauer dar, wägen Sie Vor- und Nachteile ab und beantworten Sie anschließend Rückfragen Ihres Gesprächspartners sowie der Prüfenden.',
        promptTitle: 'Thema: Freizeit sinnvoll gestalten – analoge Spieleabende, Vereinsaktivitäten, digitales Gaming oder kreative Workshops?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, die Freizeit nach Arbeit oder Studium sinnvoll zu gestalten.',
            cue: 'Analoge Spieleabende · Vereinsaktivitäten · Digitales Gaming · Kreative Workshops',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Kosten, sozialer Effekt und Alltagstauglichkeit).',
            cue: 'Fokus: zum Beispiel analoge Spieleabende im Freundes- oder Nachbarschaftskreis',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Freizeitform sachlich gegeneinander ab.',
            cue: 'Einerseits (echte Gespräche, geringe Kosten) … andererseits (Terminplanung, lange Regeln)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen interessanten Vortrag! Wie schaffst du es eigentlich, erschöpfte Freunde nach einem langen Arbeitstag für einen Spieleabend zu motivieren, wenn sie am liebsten nur auf dem Sofa liegen wollen?',
            en: 'Thanks for your interesting talk! How do you actually motivate exhausted friends after a long workday to come to a game night when they just want to lie on the sofa?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद! दिनभरिको कामले थाकेर सोफामा आराम गर्न मन गर्ने साथीहरूलाई गेम नाइटमा आउन कसरी मनाउनुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Schneider)',
            gender: 'female',
            de: 'Sie haben analoge Spieleabende besonders hervorgehoben. Kann digitales Gaming aus Ihrer Sicht denn überhaupt eine sinnvolle Freizeitgestaltung sein?',
            en: 'You highlighted analog game nights in particular. In your view, can digital gaming be a meaningful way to spend free time at all?',
            ne: 'तपाईंले एनालग गेम साँझलाई विशेष जोड दिनुभयो। तपाईंको विचारमा डिजिटल गेमिङ पनि फुर्सदको अर्थपूर्ण सदुपयोग हुन सक्छ त?',
          },
          {
            speaker: 'Prüfer (Herr Baumann)',
            gender: 'male',
            de: 'Was könnten Städte oder Hochschulen tun, damit kreative Workshops und Vereine auch für Menschen mit kleinem Geldbeutel leicht zugänglich sind?',
            en: 'What could cities or universities do so creative workshops and clubs stay easily accessible for people on a tight budget?',
            ne: 'कम आम्दानी भएका मान्छेले पनि सिर्जनात्मक वर्कसप र क्लबमा सजिलै भाग लिन सकून् भनेर सहर वा कलेजले के गर्न सक्छन्?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Freizeit sinnvoll gestalten“ vorstellen. Nach langen Tagen vor Bildschirmen in Studium oder Beruf stehen uns ganz unterschiedliche Wege zur Erholung offen: Man kann regelmäßige analoge Spieleabende organisieren, sich in einem Sport- oder Kulturverein engagieren, abends digital mit Freunden gamen oder in kreativen Workshops wie Töpfern und Fotografie Neues ausprobieren.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema', 'clue'],
              ['regelmäßige analoge Spieleabende organisieren, sich in einem Sport- oder Kulturverein engagieren, abends digital mit Freunden gamen oder in kreativen Workshops', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die analogen Spieleabende, weil ich damit in meinem Freundeskreis sehr gute Erfahrungen gesammelt habe. Dabei treffen sich vier bis sechs Personen einmal im Monat abwechselnd zu Hause oder in einem offenen Stadtteilcafé. Jemand bringt ein kurzes Einsteigerspiel oder ein kooperatives Strategiespiel mit, alle legen ihre Smartphones bewusst beiseite, und man verbringt bei Tee und kleinen Snacks rund drei ungestörte Stunden miteinander.',
            marks: [
              ['Genauer vorstellen möchte ich die analogen Spieleabende', 'clue'],
              ['alle legen ihre Smartphones bewusst beiseite, und man verbringt bei Tee und kleinen Snacks rund drei ungestörte Stunden miteinander', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Freizeitform. Ein großer Vorteil besteht darin, dass analoge Spieleabende kaum Geld kosten, echte Gespräche fördern und selbst Sprachlernenden spielerisch helfen, Hemmungen abzubauen. Auf der anderen Seite erfordert die Terminplanung mit mehreren Berufstätigen manchmal Geduld, und komplexe Regelhefte können Neulinge anfangs abschrecken. Zusammenfassend bieten Spieleabende aber einen wunderbar entschleunigten Ausgleich zum digitalen Alltag. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Freizeitform', 'clue'],
              ['dass analoge Spieleabende kaum Geld kosten, echte Gespräche fördern', 'answer'],
              ['Auf der anderen Seite erfordert die Terminplanung mit mehreren Berufstätigen manchmal Geduld', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Danke für deinen interessanten Vortrag! Wie schaffst du es eigentlich, erschöpfte Freunde nach einem langen Arbeitstag für einen Spieleabend zu motivieren, wenn sie am liebsten nur auf dem Sofa liegen wollen?',
            marks: [
              ['erschöpfte Freunde nach einem langen Arbeitstag für einen Spieleabend zu motivieren', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr berechtigte Frage, denn genau diese Müdigkeit kenne ich selbst gut! Unter der Woche wählen wir deshalb bewusst leichte Spiele mit einer Dauer von höchstens dreißig Minuten statt komplizierter Regelwerke. Außerdem rotieren wir bei der Gastgeberrolle und vereinbaren eine klare Endzeit – so fühlt sich der Abend erholsam an und nicht wie eine zusätzliche Verpflichtung.',
            marks: [
              ['Das ist eine sehr berechtigte Frage', 'clue'],
              ['bewusst leichte Spiele mit einer Dauer von höchstens dreißig Minuten', 'answer'],
              ['vereinbaren eine klare Endzeit', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Schneider)',
            gender: 'female',
            de: 'Sie haben analoge Spieleabende besonders hervorgehoben. Kann digitales Gaming aus Ihrer Sicht denn überhaupt eine sinnvolle Freizeitgestaltung sein?',
            marks: [
              ['Kann digitales Gaming aus Ihrer Sicht denn überhaupt eine sinnvolle Freizeitgestaltung sein', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Auf jeden Fall, da möchte ich ein differenziertes Bild zeichnen. Kooperative Online-Spiele können durchaus bereichernd sein – ich spiele zum Beispiel ab und zu am Wochenende eine Stunde online mit meinem jüngeren Bruder in Nepal, um trotz der Entfernung in engem Kontakt zu bleiben. Entscheidend ist für mich nicht das Medium, sondern das richtige Maß, damit Schlaf, Bewegung und reale Begegnungen nicht zu kurz kommen.',
            marks: [
              ['da möchte ich ein differenziertes Bild zeichnen', 'clue'],
              ['um trotz der Entfernung in engem Kontakt zu bleiben', 'answer'],
              ['Entscheidend ist für mich nicht das Medium, sondern das richtige Maß', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Jot only short keywords during your 15-minute prep so you sound natural and never read off the page. Signpost every section aloud (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner questions with concrete, nuanced examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् ताकि कागज नहेरी स्वाभाविक बोल्न सकियोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैको प्रश्नमा ठोस र सन्तुलित उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep smartly', ne: '१. १५ मिनेट तयारी स्मार्ट रूपमा बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 bullet keyword clusters for Teil 1 and keep 7 minutes to outline your Teil 2 Pro/Contra debate points.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every transition', ne: '२. हरेक मोड स्पष्ट जनाउनुहोस्' },
            en: 'Announce your intro, focus option, pros/cons, and conclusion explicitly so examiners track your structure effortlessly.',
            ne: 'परिचय, मुख्य विकल्प, फाइदा-बेफाइदा र निष्कर्ष स्पष्ट संकेत शब्दले जोड्नुहोस् ताकि परीक्षकले सजिलै मूल्यांकन गर्न सकून्।',
          },
          {
            label: { en: '3. Give nuanced Q&A replies', ne: '३. सन्तुलित प्रश्नोत्तर दिनुहोस्' },
            en: 'Acknowledge each question warmly (“Das ist eine sehr berechtigte Frage …”) and answer in 2–3 concrete sentences with a real-life example.',
            ne: '“Das ist eine sehr berechtigte Frage …” बाट सुरु गरेर वास्तविक उदाहरणसहित २–३ स्पष्ट वाक्यमा जवाफ दिनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Diskussion (Pro & Kontra · 15m prep · ~5 min debate)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Diskussion (Pro & Kontra)',
        cardType: 'debate',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Pro/Contra pair debate',
          ne: 'पक्ष–विपक्ष बहस',
        },
        directionsDe:
          'Diskutieren Sie etwa 5 Minuten mit Ihrem Gesprächspartner über die Streitfrage. Vertreten Sie Ihren Standpunkt mit überzeugenden Argumenten, gehen Sie direkt auf die Einwände Ihres Partners ein und versuchen Sie am Ende, einen tragfähigen Kompromiss zu finden.',
        promptTitle: 'Streitfrage: Sollten Videoplattformen und Apps gesetzlich verpflichtet werden, endloses automatisches Weiterabspielen (Autoplay) abzuschalten?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob das automatische Weiterabspielen gesetzlich abgeschaltet werden sollte.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer gesetzlichen Pflicht skeptisch gegenüber …',
          },
          {
            head: '2. Schutz der Aufmerksamkeit (Pro)',
            prompt: 'Autoplay nutzt Müdigkeit und fehlende Stoppsignale gezielt aus · Schlafmangel bei Jugendlichen · Verlust bewusster Zeiteinteilung.',
            cue: 'Verbraucherschutz & Jugendschutz',
          },
          {
            head: '3. Freiheit & Komfort (Kontra)',
            prompt: 'Eigenverantwortung mündiger Erwachsener · praktische Nutzung bei Musik- oder Lern-Playlists · Gefahr übermäßiger staatlicher Regulierung.',
            cue: 'Selbstbestimmung & Alltagskomfort',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Also ich weiß nicht – müssen wir wirklich alles per Gesetz verbieten? Jeder erwachsene Mensch kann das automatische Weiterabspielen doch einfach selbst in den Einstellungen deaktivieren!',
            en: 'I don’t know — do we really need to ban everything by law? Any adult can just switch off autoplay themselves in the settings!',
            ne: 'मलाई त शंका छ — के सबै कुरा कानुन लगाएरै रोक्नुपर्छ र? वयस्क मान्छेले त सेटिङमै गएर आफैँ अटोप्ले बन्द गर्न सक्छन् नि!',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Außerdem ist diese Funktion im Alltag oft richtig praktisch: Wenn ich koche oder Vokabel-Videos höre, möchte ich nicht alle drei Minuten mit nassen Händen auf den Bildschirm tippen.',
            en: 'Besides, that feature is really handy in daily life: when I’m cooking or listening to vocabulary videos, I don’t want to tap the screen with wet hands every three minutes.',
            ne: 'अनि दैनिक जीवनमा यो फिचर धेरै उपयोगी पनि छ: खाना पकाउँदा वा भाषा सिक्ने भिडियो सुन्दा हरेक तीन मिनेटमा भिजेको हातले स्क्रिन छुन मन लाग्दैन नि।',
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Und glaubst du nicht, dass internationale Konzerne solche nationalen Regeln leicht umgehen und am Ende vor allem kleinere europäische Anbieter darunter leiden?',
            en: 'And don’t you think international corporations easily bypass national rules, leaving smaller European platforms to suffer most?',
            ne: 'अनि ठूला अन्तर्राष्ट्रिय कम्पनीले यस्ता राष्ट्रिय नियम सजिलै छल्छन् र अन्त्यमा साना युरोपेली प्लेटफर्म मात्र मारमा पर्छन् जस्तो लाग्दैन?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich bin klar dafür, dass Videoplattformen und Apps gesetzlich verpflichtet werden, endloses automatisches Weiterabspielen standardmäßig abzuschalten. Diese Funktion ist kein harmloser Zufall, sondern wurde gezielt entwickelt, um natürliche Stoppsignale auszuschalten – gerade abends verliert man dadurch ungewollt Stunden und schläft deutlich schlechter.',
            marks: [
              ['Ich bin klar dafür, dass Videoplattformen und Apps gesetzlich verpflichtet werden, endloses automatisches Weiterabspielen standardmäßig abzuschalten', 'answer'],
              ['um natürliche Stoppsignale auszuschalten', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Dass man manchmal länger kleben bleibt als geplant, kenne ich natürlich auch. Trotzdem bin ich bei einem gesetzlichen Verbot skeptisch. Schließlich sind wir erwachsene Nutzerinnen und Nutzer mit Eigenverantwortung – wer das automatische Weiterabspielen nicht mag, kann es doch jederzeit selbst in den App-Einstellungen ausschalten.',
            marks: [
              ['bin ich bei einem gesetzlichen Verbot skeptisch', 'clue'],
              ['kann es doch jederzeit selbst in den App-Einstellungen ausschalten', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen wichtigen Punkt an, denn Bevormundung möchte niemand. Das Problem ist aber, dass diese Schalter oft tief in unübersichtlichen Menüs versteckt sind und nach Updates manchmal wieder aktiv werden. Außerdem nutzen Millionen Kinder und Jugendliche diese Apps – von ihnen kann man schlicht nicht erwarten, allein gegen ausgeklügelte Verhaltenspsychologie anzukämpfen.',
            marks: [
              ['Da sprichst du einen wichtigen Punkt an', 'clue'],
              ['dass diese Schalter oft tief in unübersichtlichen Menüs versteckt sind', 'answer'],
              ['von ihnen kann man schlicht nicht erwarten, allein gegen ausgeklügelte Verhaltenspsychologie anzukämpfen', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Beim Jugendschutz hast du absolut recht, da sind strengere Schutzgrenzen wirklich sinnvoll. Auf der anderen Seite finde ich die Funktion in bestimmten Situationen extrem praktisch – zum Beispiel wenn ich beim Kochen eine Musik-Playlist oder eine Reihe kurzer Lernvideos laufen lasse und meine Hände gar nicht frei habe.',
            marks: [
              ['Beim Jugendschutz hast du absolut recht', 'clue'],
              ['wenn ich beim Kochen eine Musik-Playlist oder eine Reihe kurzer Lernvideos laufen lasse', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das leuchtet mir vollkommen ein – sinnvolle Playlists sollen selbstverständlich nicht verboten werden. Wie wäre folgender realistischer Kompromiss: Auf europäischer Ebene gilt das Prinzip „Standardmäßig aus“. Für alle Konten unter achtzehn Jahren bleibt endloses Weiterabspielen dauerhaft gesperrt, während Erwachsene es für eigene Musik- oder Lern-Playlists mit einem einzigen deutlichen Klick bewusst einschalten können – ergänzt um eine kurze Pausen-Erinnerung nach fünfundvierzig Minuten.',
            marks: [
              ['Das leuchtet mir vollkommen ein', 'clue'],
              ['Wie wäre folgender realistischer Kompromiss', 'clue'],
              ['Für alle Konten unter achtzehn Jahren bleibt endloses Weiterabspielen dauerhaft gesperrt, während Erwachsene es für eigene Musik- oder Lern-Playlists mit einem einzigen deutlichen Klick bewusst einschalten können', 'answer'],
              ['ergänzt um eine kurze Pausen-Erinnerung nach fünfundvierzig Minuten', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Lukas)',
            gender: 'male',
            de: 'Mit diesem Mittelweg kann ich sehr gut leben! So schützen wir Jugendliche und verhindern unbewusstes Endlos-Scrollen, ohne Erwachsenen beim Kochen oder Lernen praktische Funktionen wegzunehmen. Halten wir das genau so als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Mittelweg kann ich sehr gut leben', 'clue'],
              ['Halten wir das genau so als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from directly picking up your partner’s last objection (“Da sprichst du einen wichtigen Punkt an …”, “Das leuchtet mir vollkommen ein …”) before offering your counterpoint and steering the last minute toward a workable compromise.',
          ne: 'साथीको भर्खरैको तर्क समातेर (“Da sprichst du einen wichtigen Punkt an …”, “Das leuchtet mir vollkommen ein …”) जवाफ फर्काउने र अन्तिम मिनेटमा व्यावहारिक सम्झौतामा पुर्‍याउने गरे B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Write down 2 solid points for your side, 2 likely partner objections, and 1 realistic middle ground during the 15-minute prep.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ व्यावहारिक बीचको बाटो टिप्नुहोस्।',
          },
          {
            label: { en: '2. React on every turn', ne: '२. हरेक पालो जोडेर फर्काउनुहोस्' },
            en: 'Keep turns around 30–40 seconds: validate one piece of your partner’s point first, then introduce your counter-argument.',
            ne: 'हरेक पालो ३०–४० सेकेन्ड मात्र राख्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि आफ्नो तर्क थप्नुहोस्।',
          },
          {
            label: { en: '3. Land a joint solution', ne: '३. साझा निष्कर्षमा टुंग्याउनुहोस्' },
            en: 'Around minute 4, offer a concrete compromise (“Wie wäre folgender realistischer Kompromiss …”) so both speakers close decisively.',
            ne: 'चौथो मिनेटतिर “Wie wäre folgender realistischer Kompromiss …” भनेर स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_26
