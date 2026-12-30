// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 27
// Theme: Recht, Verbraucherschutz & Alltag (Versteckte Abo-Fallen, Nachbarschaftsrecht & Ruhezeiten, Smart-Home-Datenschutz, Fake-Bewertungen im Onlinehandel, Widerrufs- und Garantiebedingungen)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_27 = {
  id: 'b2-27',
  level: 'b2',
  title: 'Übungssatz 27 · Recht, Verbraucherschutz & Alltag',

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
            prompt: 'Die telefonische Erstberatung der Verbraucherzentrale steht ausschließlich Vereinsmitgliedern offen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Welche Unterlagen sollte man zu einem Beratungstermin wegen eines defekten Geräts mitbringen?',
            options: [
              { key: 'a', label: 'a', text: 'Die Originalverpackung und alle Werbeprospekte.' },
              { key: 'b', label: 'b', text: 'Den Kaufbeleg und den bisherigen Schriftverkehr.' },
              { key: 'c', label: 'c', text: 'Eine unterschriebene Bestätigung des Paketdienstes.' },
            ],
            answer: 'b',
          },
        ],
        clips: [
          // --- TEXT 1 (Aufgaben 1–2) ---
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Lakshmi, kannst du dir das vorstellen? Ich habe vor fünf Wochen eine Ernährungs-App mit kostenlosem Testmonat ausprobiert, und plötzlich kam gestern eine Rechnung über neunundachtzig Euro für ein komplettes Jahresabo. Erst wollte ich das Geld aus Schreck einfach überweisen, doch nach einem Blick auf die Verbraucher-Hinweise habe ich die Zahlung gestoppt und erst einmal schriftlich Widerspruch eingelegt.',
                marks: [
                  ['Erst wollte ich das Geld aus Schreck einfach überweisen', 'trap'],
                  ['doch nach einem Blick auf die Verbraucher-Hinweise habe ich die Zahlung gestoppt und erst einmal schriftlich Widerspruch eingelegt', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Genau richtig gehandelt, Moritz! Mir ist letztes Jahr mit einem digitalen Lernportal beinahe dasselbe passiert. Ich hatte damals kurz überlegt, mir einen Anwalt zu nehmen oder sogar direkt bei der Firmenzentrale in München vorzusprechen.',
                marks: [
                  ['mir einen Anwalt zu nehmen', 'trap'],
                  ['direkt bei der Firmenzentrale in München vorzusprechen', 'trap'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Am Ende war beides gar nicht nötig: Ich habe das kostenlose Musterschreiben der Verbraucherzentrale heruntergeladen und darauf hingewiesen, dass der Bestellknopf keinen eindeutigen Zahlungshinweis enthielt. Drei Tage später kam die Stornierung ohne jede Diskussion.',
                marks: [
                  ['das kostenlose Musterschreiben der Verbraucherzentrale heruntergeladen', 'answer'],
                  ['dass der Bestellknopf keinen eindeutigen Zahlungshinweis enthielt', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Moritz möchte die strittige Jahresrechnung der App zunächst vollständig bezahlen, um Ärger zu vermeiden.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Erster-Impuls-vs.-Handlung-Falle',
                  en: 'Initial-impulse vs. action trap',
                  ne: 'सुरुको सोच र वास्तविक कदम बीचको जाल',
                },
                evidence: 'doch nach einem Blick auf die Verbraucher-Hinweise habe ich die Zahlung gestoppt und erst einmal schriftlich Widerspruch eingelegt.',
                explain: {
                  en: 'Paying out of panic was only his first impulse (“Erst wollte ich …”). Instead, he stopped payment and filed a written objection.',
                  ne: 'डराएर पैसा तिर्ने त उनको सुरुको सोच मात्र थियो (“Erst wollte ich …”)। पछि उनले भुक्तानी रोकेर लिखित आपत्ति दर्ता गरे।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Welcher Schritt hat Lakshmi im vergangenen Jahr bei einer ähnlichen Abo-Falle geholfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie hat einen Fachanwalt mit einem Brief beauftragt.' },
                  { key: 'b', label: 'b', text: 'Sie hat ein kostenloses Musterschreiben der Verbraucherzentrale genutzt.' },
                  { key: 'c', label: 'c', text: 'Sie hat das Problem persönlich in der Münchner Firmenzentrale geklärt.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Verworfene-Ideen-Falle',
                  en: 'Discarded-ideas trap',
                  ne: 'त्यागिएका विकल्पको जाल',
                },
                evidence: 'Ich habe das kostenlose Musterschreiben der Verbraucherzentrale heruntergeladen und darauf hingewiesen, dass der Bestellknopf keinen eindeutigen Zahlungshinweis enthielt.',
                explain: {
                  en: 'Lakshmi only briefly considered hiring a lawyer or visiting the Munich office (“war beides gar nicht nötig”). Downloading the consumer center’s free template letter solved it.',
                  ne: 'वकिल राख्ने र म्युनिखको अफिस जाने दुवै आवश्यक परेन। उपभोक्ता केन्द्रको नि:शुल्क नमुना पत्र (Musterschreiben) ले तीन दिनमै समस्या हल भयो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Guten Tag, Herr Demir. Ich wollte als Mieterin kurz nachfragen, was unsere Hausordnung eigentlich zu Lärm sagt. Der neue Nachbar über mir spielt fast jeden Abend um halb acht Klavier, und am letzten Sonntagnachmittag hat im dritten Stock jemand eine Stunde lang mit der Schlagbohrmaschine gearbeitet.',
                marks: [
                  ['jeden Abend um halb acht Klavier', 'clue'],
                  ['am letzten Sonntagnachmittag hat im dritten Stock jemand eine Stunde lang mit der Schlagbohrmaschine gearbeitet', 'clue'],
                ],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Da müssen wir zwei ganz unterschiedliche Fälle trennen, Frau Lindner. Solange Ihr Nachbar nicht über zwanzig Uhr hinaus spielt und die Mittagsruhe zwischen dreizehn und fünfzehn Uhr einhält, ist das Musizieren um halb acht tatsächlich zulässig – Gerichte erlauben dafür ein gewisses Maß an Übungszeit.',
                marks: [
                  ['Solange Ihr Nachbar nicht über zwanzig Uhr hinaus spielt', 'clue'],
                  ['ist das Musizieren um halb acht tatsächlich zulässig', 'answer'],
                ],
              },
              {
                speaker: 'Frau Lindner',
                gender: 'female',
                de: 'Verstehe, dann werde ich ihn wegen des Klaviers nicht ansprechen. Aber beim Bohren am Sonntag ist das doch eindeutig verboten! Soll ich beim nächsten Mal sofort die Polizei rufen oder lieber einen deutlichen anonymen Zettel ins Treppenhaus hängen?',
                marks: [
                  ['sofort die Polizei rufen', 'trap'],
                  ['einen deutlichen anonymen Zettel ins Treppenhaus hängen', 'trap'],
                ],
              },
              {
                speaker: 'Herr Demir',
                gender: 'male',
                de: 'Am Sonntag ist Bohren natürlich nicht erlaubt. Trotzdem rate ich sowohl von anonymen Aushängen als auch von vorschnellen Polizeianrufen ab, weil das das Hausklima sofort vergiftet. Suchen Sie am besten erst ein ruhiges persönliches Gespräch, und falls sich die Störungen wiederholen, notieren Sie Datum und Uhrzeit für uns als Hausverwaltung.',
                marks: [
                  ['rate ich sowohl von anonymen Aushängen als auch von vorschnellen Polizeianrufen ab', 'trap'],
                  ['Suchen Sie am besten erst ein ruhiges persönliches Gespräch, und falls sich die Störungen wiederholen, notieren Sie Datum und Uhrzeit für uns als Hausverwaltung', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Laut dem Hausverwalter ist das Klavierspielen um halb acht abends im Haus grundsätzlich erlaubt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zwei-Fälle-Trennung',
                  en: 'Two-cases separation check',
                  ne: 'दुई फरक घटना छुट्याउने प्रश्न',
                },
                evidence: 'Solange Ihr Nachbar nicht über zwanzig Uhr hinaus spielt und die Mittagsruhe zwischen dreizehn und fünfzehn Uhr einhält, ist das Musizieren um halb acht tatsächlich zulässig',
                explain: {
                  en: 'Herr Demir separates piano playing from Sunday drilling: playing at 7:30 p.m. is allowed as long as it stops by 8 p.m. and respects midday quiet hours.',
                  ne: 'Herr Demir ले दुई घटना छुट्याउँछन्: आइतबार ड्रिल गर्न मनाही भए पनि बेलुका साढे सात बजे (८ बजेअघि) पियानो बजाउन कानुनी रूपमा पाइन्छ।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was rät Herr Demir Frau Lindner wegen der lauten Bohrarbeiten am Sonntag?',
                options: [
                  { key: 'a', label: 'a', text: 'Beim nächsten Vorfall sofort die Polizei zu verständigen.' },
                  { key: 'b', label: 'b', text: 'Einen anonymen Hinweis an der Haustür anzubringen.' },
                  { key: 'c', label: 'c', text: 'Zuerst das direkte Gespräch zu suchen und Wiederholungen zu dokumentieren.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Eskalation-Falle',
                  en: 'Rejected-escalation trap',
                  ne: 'अस्वीकार गरिएका कडा कदमको जाल',
                },
                evidence: 'Suchen Sie am besten erst ein ruhiges persönliches Gespräch, und falls sich die Störungen wiederholen, notieren Sie Datum und Uhrzeit für uns als Hausverwaltung.',
                explain: {
                  en: 'He advises against both anonymous notes and hasty police calls, recommending a calm face-to-face talk first and logging dates and times if it continues.',
                  ne: 'उनले बेनामी सूचना र हतारमा प्रहरी बोलाउने दुवै तरिका गलत भन्दै पहिले शान्त भएर प्रत्यक्ष कुरा गर्न र दोहोरिएमा समय टिपेर व्यवस्थापनलाई दिन सुझाउँछन्।',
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
                de: 'Vernetzte Heizungen und digitale Türschlösser versprechen mehr Komfort, lösen bei Mietern aber oft Misstrauen aus. Unser Reporter Tobias Braun hat eine Berliner Wohnungsgenossenschaft besucht, die einen datensparsamen Weg testet.',
                marks: [
                  ['einen datensparsamen Weg testet', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Anfangs befürchteten viele Hausbewohner, die Vermieterin könne über smarte Thermostate genau nachvollziehen, wann jemand zu Hause ist. Deshalb hat die Genossenschaft das System so eingerichtet, dass sämtliche Messdaten lokal in der Wohnung gespeichert bleiben und niemals in eine externe Cloud wandern. Und wer kein digitales Türschloss möchte, behält einfach ohne Aufpreis seinen alten Metallschlüssel.',
                marks: [
                  ['Anfangs befürchteten viele Hausbewohner', 'trap'],
                  ['dass sämtliche Messdaten lokal in der Wohnung gespeichert bleiben und niemals in eine externe Cloud wandern', 'answer'],
                  ['behält einfach ohne Aufpreis seinen alten Metallschlüssel', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Dass der Heizverbrauch um rund zwölf Prozent sank, hatten die Techniker bereits erwartet. Wirklich überrascht hat die begleitenden Verbraucherschützer dagegen eine andere Entwicklung: Gerade die älteren Bewohnerinnen und Bewohner nahmen die einfache Wandsteuerung ohne Sprachmikrofon unerwartet rasch an, sobald sie die klaren Datenschutzeinstellungen selbst prüfen konnten.',
                marks: [
                  ['Dass der Heizverbrauch um rund zwölf Prozent sank, hatten die Techniker bereits erwartet', 'trap'],
                  ['Wirklich überrascht hat die begleitenden Verbraucherschützer', 'clue'],
                  ['Gerade die älteren Bewohnerinnen und Bewohner nahmen die einfache Wandsteuerung ohne Sprachmikrofon unerwartet rasch an', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Die Messdaten der neuen Thermostate bleiben lokal in der Wohnung und werden nicht in eine externe Cloud übertragen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Befürchtung-vs.-Lösung-Check',
                  en: 'Fear-vs.-solution check',
                  ne: 'सुरुको डर र वास्तविक समाधान जाँच',
                },
                evidence: 'dass sämtliche Messdaten lokal in der Wohnung gespeichert bleiben und niemals in eine externe Cloud wandern.',
                explain: {
                  en: 'Tenants initially feared tracking, so the cooperative configured the thermostats to store all sensor data locally inside the apartment rather than sending it to an external cloud.',
                  ne: 'सुरुमा निगरानीको डर थियो, तर सहकारीले सबै डाटा बाहिरी क्लाउडमा नपठाई घरभित्रै सुरक्षित राख्ने व्यवस्था गरेको छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Verbraucherschützer an dem Berliner Pilotprojekt besonders überrascht?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass ältere Hausbewohner die schlichte Steuerung rasch akzeptiert haben.' },
                  { key: 'b', label: 'b', text: 'Dass die Heizkosten überraschend stark angestiegen sind.' },
                  { key: 'c', label: 'c', text: 'Dass alle Bewohner gezwungen waren, ihren Metallschlüssel abzugeben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Erwartet-vs.-Überraschend-Falle',
                  en: 'Expected-vs.-surprising trap',
                  ne: 'अपेक्षित र अचम्मको नतिजा छुट्याउने जाल',
                },
                evidence: 'Gerade die älteren Bewohnerinnen und Bewohner nahmen die einfache Wandsteuerung ohne Sprachmikrofon unerwartet rasch an, sobald sie die klaren Datenschutzeinstellungen selbst prüfen konnten.',
                explain: {
                  en: 'Heating costs dropped as expected (ruling out b) and metal keys remain optional (ruling out c). What surprised advocates was how quickly older residents adopted the microphone-free wall panel.',
                  ne: 'तातो बनाउने खर्च घटेको त पहिले नै अपेक्षित थियो र पुरानो साँचो राख्न पाइन्छ। उपभोक्ताकर्मीलाई अचम्म पारेको कुरा चाहिँ वृद्ध बासिन्दाले सजिलै यो प्रणाली अपनाउनु हो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Katja',
                gender: 'female',
                de: 'Na, Jonas, wie war gestern das neue Pasta-Lokal in der Innenstadt? Bei vier Komma neun Sternen und dreihundert begeisterten Einträgen im Internet muss es ja ein Traum gewesen sein.',
                marks: [
                  ['vier Komma neun Sternen und dreihundert begeisterten Einträgen', 'trap'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Von wegen ein Traum, Katja – ich war selten so enttäuscht! Die Nudeln kamen lauwarm an den Tisch, der Service war völlig überfordert, und auf der Rechnung stand plötzlich ein unerwähnter Zuschlag für Brot, das wir gar nicht bestellt hatten.',
                marks: [
                  ['ich war selten so enttäuscht! Die Nudeln kamen lauwarm an den Tisch', 'answer'],
                  ['ein unerwähnter Zuschlag für Brot, das wir gar nicht bestellt hatten', 'clue'],
                ],
              },
              {
                speaker: 'Jonas',
                gender: 'male',
                de: 'Zu Hause habe ich mir die Bewertungen dann einmal genauer angeschaut. Auf den wenigen echten Fotos sah der Laden sogar ganz nett aus, und auf kritische Kommentare hatte der Betreiber überhaupt nicht geantwortet. Aber mir fiel sofort auf, dass fast alle Fünf-Sterne-Lobeshymnen innerhalb von nur vier Tagen mit beinahe identischem Wortlaut von Profilen ohne jede weitere Bewertung veröffentlicht worden waren.',
                marks: [
                  ['Auf den wenigen echten Fotos sah der Laden sogar ganz nett aus', 'trap'],
                  ['auf kritische Kommentare hatte der Betreiber überhaupt nicht geantwortet', 'trap'],
                  ['dass fast alle Fünf-Sterne-Lobeshymnen innerhalb von nur vier Tagen mit beinahe identischem Wortlaut von Profilen ohne jede weitere Bewertung veröffentlicht worden waren', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Jonas war nach seinem Besuch in dem hoch bewerteten Restaurant sehr enttäuscht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Hohe-Note-vs.-Erlebnis-Kontrast',
                  en: 'High-rating vs. real-experience contrast',
                  ne: 'उच्च रेटिङ र वास्तविक अनुभवको विपरीतता',
                },
                evidence: 'Von wegen ein Traum, Katja – ich war selten so enttäuscht! Die Nudeln kamen lauwarm an den Tisch',
                explain: {
                  en: 'Despite the 4.9-star rating Katja mentions, Jonas says he was rarely so disappointed: lukewarm pasta, overwhelmed service, and an unannounced bread charge.',
                  ne: '४.९ स्टार भए पनि पास्ता सेलाएको, सर्भिस कमजोर र नमागिएको रोटीको पैसा जोडिएकोले Jonas धेरै निराश भए।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Woran hat Jonas im Nachhinein erkannt, dass die Bewertungen vermutlich manipuliert waren?',
                options: [
                  { key: 'a', label: 'a', text: 'Die Fotos im Netz zeigten ein völlig leeres und ungepflegtes Lokal.' },
                  { key: 'b', label: 'b', text: 'Fast alle Spitzenbewertungen erschienen binnen weniger Tage mit sehr ähnlichen Texten.' },
                  { key: 'c', label: 'c', text: 'Der Betreiber hatte unter jeder Kritik unhöfliche Antworten hinterlassen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Detail-Umkehr-Falle',
                  en: 'Detail-inversion trap',
                  ne: 'विवरण उल्ट्याउने जाल',
                },
                evidence: 'dass fast alle Fünf-Sterne-Lobeshymnen innerhalb von nur vier Tagen mit beinahe identischem Wortlaut von Profilen ohne jede weitere Bewertung veröffentlicht worden waren.',
                explain: {
                  en: 'The photos actually looked nice and the owner didn’t reply to criticism at all. The red flag was a four-day burst of nearly identically worded five-star posts from one-off accounts.',
                  ne: 'फोटो राम्रै देखिन्थ्यो र सञ्चालकले आलोचनामा जवाफ नै दिएका थिएनन्। चार दिनभित्रै उस्तै शब्दमा लेखिएका पाँच-तारे रिभ्यु नै नक्कली हुने मुख्य संकेत थियो।',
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
                de: 'In unserer Reihe „Recht im Alltag“ klären wir heute einen hartnäckigen Irrtum beim Einkaufen. Frau Doktor Schäfer, stimmt es, dass jedes Geschäft gekaufte Ware innerhalb von vierzehn Tagen gegen Bargeld zurücknehmen muss?',
                marks: [
                  ['innerhalb von vierzehn Tagen gegen Bargeld zurücknehmen muss', 'trap'],
                ],
              },
              {
                speaker: 'Frau Dr. Schäfer',
                gender: 'female',
                de: 'Nein, genau das verwechseln überraschend viele Kundinnen und Kunden. Ein gesetzliches Widerrufsrecht von vierzehn Tagen gilt ausschließlich beim Online- und Versandhandel, weil man die Ware dort vor dem Kauf nicht prüfen kann. Im Ladengeschäft vor Ort ist die Rücknahme einer fehlerfreien Jacke oder Kaffeemaschine dagegen reine freiwillige Kulanz des Händlers.',
                marks: [
                  ['Ein gesetzliches Widerrufsrecht von vierzehn Tagen gilt ausschließlich beim Online- und Versandhandel', 'answer'],
                  ['Im Ladengeschäft vor Ort ist die Rücknahme einer fehlerfreien Jacke oder Kaffeemaschine dagegen reine freiwillige Kulanz des Händlers', 'clue'],
                ],
              },
              {
                speaker: 'Frau Dr. Schäfer',
                gender: 'female',
                de: 'Ganz anders sieht es natürlich aus, wenn ein neues Gerät tatsächlich einen Mangel hat. In diesem Fall lassen sich viele Käufer im Laden leider abwimmeln, eine kostenpflichtige Zusatzgarantie zu kaufen oder das defekte Gerät auf eigene Faust an den Hersteller zu schicken. Bestehen Sie stattdessen ruhig auf der gesetzlichen Gewährleistung: Ihr Vertragspartner ist der Händler selbst, und er muss das defekte Produkt kostenlos reparieren oder ersetzen.',
                marks: [
                  ['eine kostenpflichtige Zusatzgarantie zu kaufen', 'trap'],
                  ['das defekte Gerät auf eigene Faust an den Hersteller zu schicken', 'trap'],
                  ['Ihr Vertragspartner ist der Händler selbst, und er muss das defekte Produkt kostenlos reparieren oder ersetzen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Wer im örtlichen Geschäft ein fehlerfreies Produkt kauft, hat ein gesetzliches Recht auf vierzehntägige Rückgabe gegen Bargeld.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Online-vs.-Laden-Verwechslung',
                  en: 'Online vs. in-store law trap',
                  ne: 'अनलाइन र पसलको कानुन छुट्याउने जाल',
                },
                evidence: 'Ein gesetzliches Widerrufsrecht von vierzehn Tagen gilt ausschließlich beim Online- und Versandhandel ... Im Ladengeschäft vor Ort ist die Rücknahme einer fehlerfreien Jacke oder Kaffeemaschine dagegen reine freiwillige Kulanz des Händlers.',
                explain: {
                  en: 'Dr. Schäfer directly debunks this myth: the statutory 14-day return right only applies to online/mail orders. In a physical store, returning an undamaged item is purely voluntary goodwill.',
                  ne: '१४ दिनभित्र फिर्ता गर्ने कानुनी अधिकार अनलाइन किनमेलमा मात्र लागु हुन्छ; पसलमा सामान ठीक भए फिर्ता लिनु पसलेको स्वेच्छा (Kulanz) मात्र हो।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Worauf sollten Käufer laut Frau Dr. Schäfer bestehen, wenn ein neues Gerät kaputtgeht?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie sollten das Gerät sofort selbst beim Hersteller einschicken.' },
                  { key: 'b', label: 'b', text: 'Sie sollten vorsorglich eine bezahlte Garantieverlängerung abschließen.' },
                  { key: 'c', label: 'c', text: 'Sie sollten kostenlose Reparatur oder Ersatz direkt vom Händler verlangen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abwimmel-Trick-Falle',
                  en: 'Fob-off distractor trap',
                  ne: 'पसलेले पन्छाउने चालको जाल',
                },
                evidence: 'Ihr Vertragspartner ist der Händler selbst, und er muss das defekte Produkt kostenlos reparieren oder ersetzen.',
                explain: {
                  en: 'She warns against getting brushed off onto the manufacturer or buying paid extended warranties: legally, the retailer is your contract partner and must repair or replace a faulty item free of charge.',
                  ne: 'निर्माताकहाँ पठाउने वा अतिरिक्त वारेन्टी किनाउने कुरामा नफसी बिक्रेता आफैँले नि:शुल्क मर्मत वा साटफेर गर्नुपर्ने कानुनी अधिकारमा अडिनुपर्छ।',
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
          'Sie hören im Radio ein Interview mit dem Verbraucherrechtsanwalt Dr. Philipp Kramer über versteckte Abo-Fallen, den Kündigungsbutton und neue Vertragsrechte im Alltag. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Seit wann müssen Online-Anbieter in Deutschland einen gut sichtbaren Kündigungsbutton bereitstellen?',
          options: [
            { key: 'a', label: 'a', text: 'Seit fünfzehn Jahren.' },
            { key: 'b', label: 'b', text: 'Seit Juli zweitausendzweiundzwanzig.' },
            { key: 'c', label: 'c', text: 'Erst seit vergangenem Monat.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Herzlich willkommen bei „Verbraucher aktuell“. Mein Gast ist Doktor Philipp Kramer, Fachanwalt für Verbraucherrecht. Seit Juli zweitausendzweiundzwanzig gilt in Deutschland die Pflicht zum Kündigungsbutton auf Webseiten. Herr Doktor Kramer, weshalb melden sich heute dennoch die meisten Ratsuchenden bei Ihrer Beratungsstelle – sind es immer noch Mobilfunk- und Fitnessstudioverträge?',
                marks: [
                  ['Seit Juli zweitausendzweiundzwanzig', 'clue'],
                  ['Mobilfunk- und Fitnessstudioverträge', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Tatsächlich haben Beschwerden über klassische Mobilfunkverträge und Fitnessstudios seit der Gesetzesreform spürbar abgenommen. Unser Postfach füllt sich inzwischen vor allem mit Fällen rund um Streaming-Dienste, Cloud-Speicher und Gesundheits-Apps: Viele Menschen schließen einen vermeintlich unverbindlichen Testzeitraum ab und merken erst Monate später auf dem Kontoauszug, dass daraus ein teures Jahresabo geworden ist.',
                marks: [
                  ['Beschwerden über klassische Mobilfunkverträge und Fitnessstudios seit der Gesetzesreform spürbar abgenommen', 'trap'],
                  ['Unser Postfach füllt sich inzwischen vor allem mit Fällen rund um Streaming-Dienste, Cloud-Speicher und Gesundheits-Apps', 'answer'],
                  ['merken erst Monate später auf dem Kontoauszug, dass daraus ein teures Jahresabo geworden ist', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Gerade diese stillschweigenden Verlängerungen wollte der Gesetzgeber doch eindämmen. Was gilt seit der Reform ganz konkret, wenn die vereinbarte Erstlaufzeit abgelaufen ist?',
                marks: [
                  ['wenn die vereinbarte Erstlaufzeit abgelaufen ist', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Früher reichte ein einziges verpasstes Datum, und der Vertrag kettete Verbraucher automatisch für volle zwölf weitere Monate an denselben Anbieter. Bei neuen Verbraucherverträgen ist das nicht mehr zulässig: Nach Ablauf der ersten festen Laufzeit darf sich der Vertrag nur noch auf unbestimmte Zeit verlängern und muss jederzeit mit einer Frist von höchstens einem Monat kündbar sein.',
                marks: [
                  ['Früher reichte ein einziges verpasstes Datum, und der Vertrag kettete Verbraucher automatisch für volle zwölf weitere Monate', 'trap'],
                  ['Nach Ablauf der ersten festen Laufzeit darf sich der Vertrag nur noch auf unbestimmte Zeit verlängern und muss jederzeit mit einer Frist von höchstens einem Monat kündbar sein', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Das klingt eindeutig. Warum scheitern trotzdem so viele Kundinnen und Kunden beim Kündigen im Internet? Entfernen unseriöse Anbieter den vorgeschriebenen Knopf einfach komplett?',
                marks: [
                  ['Entfernen unseriöse Anbieter den vorgeschriebenen Knopf einfach komplett', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Ein vollständiges Weglassen riskieren nur noch wenige Firmen, weil sie sonst schnell Abmahnungen erhalten. Viel häufiger stoßen wir auf raffinierte Gestaltungs-Tricks: Der Kündigungslink steckt winzig klein und blassgrau ganz unten in der Fußzeile, und wer ihn findet, muss sich durch fünf verwirrende Rückfragen klicken, bei denen der bunte Knopf nur eine Vertragspause auslöst statt der eigentlichen Kündigung.',
                marks: [
                  ['Ein vollständiges Weglassen riskieren nur noch wenige Firmen', 'trap'],
                  ['Der Kündigungslink steckt winzig klein und blassgrau ganz unten in der Fußzeile, und wer ihn findet, muss sich durch fünf verwirrende Rückfragen klicken', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wenn es dann zum Streit kommt, flattert oft rasch ein strenger Brief von einem Inkassobüro ins Haus. Raten Sie dazu, unberechtigte Mahnungen einfach im Papierkorb verschwinden zu lassen?',
                marks: [
                  ['unberechtigte Mahnungen einfach im Papierkorb verschwinden zu lassen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Keinesfalls sollte man aus Angst sofort zahlen, aber blindes Wegwerfen ist genauso gefährlich. Einmal schriftlich und nachweisbar widersprechen reicht bei einfachen Mahnschreiben oft aus. Sobald jedoch ein amtlicher gerichtlicher Mahnbescheid im gelben Umschlag im Briefkasten liegt, muss man zwingend binnen zwei Wochen Widerspruch beim Gericht einlegen – sonst wird selbst eine fragwürdige Forderung rechtskräftig.',
                marks: [
                  ['Keinesfalls sollte man aus Angst sofort zahlen', 'trap'],
                  ['Sobald jedoch ein amtlicher gerichtlicher Mahnbescheid im gelben Umschlag im Briefkasten liegt, muss man zwingend binnen zwei Wochen Widerspruch beim Gericht einlegen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie können sich ganz normale Verbraucherinnen und Verbraucher schon vorab schützen, wenn sie ein verlockendes Probeabo testen wollen?',
                marks: [
                  ['schon vorab schützen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Mein wichtigster Alltagstipp kostet keine zwei Minuten: Machen Sie vor dem letzten Klick ein Bildschirmfoto von der Preisübersicht und dem Bestellbutton mit sichtbarem Datum, und tragen Sie sich sofort eine Erinnerung drei Tage vor Ende der Testphase in den Kalender ein. So behalten Sie sowohl den Überblick als auch einen festen Beweis in der Hand.',
                marks: [
                  ['Machen Sie vor dem letzten Klick ein Bildschirmfoto von der Preisübersicht und dem Bestellbutton mit sichtbarem Datum, und tragen Sie sich sofort eine Erinnerung drei Tage vor Ende der Testphase in den Kalender ein', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Zum Schluss ein Blick nach vorn: Welchen nächsten Schritt erwarten Sie von der Politik, um digitale Verträge noch fairer zu machen?',
                marks: [
                  ['Welchen nächsten Schritt erwarten Sie von der Politik', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Kramer',
                gender: 'male',
                de: 'Abos pauschal zu verbieten oder Verträge wieder nur auf Papier abzuschließen, wäre völlig unrealistisch – viele Menschen schätzen ja flexible digitale Angebote. Was wir jedoch dringend brauchen, sind deutlich empfindlichere Bußgelder gegen irreführende Bestellmasken sowie eine übersichtliche zentrale Vertragsliste direkt in der Banking-App, damit laufende Abbuchungen sofort ins Auge springen.',
                marks: [
                  ['Abos pauschal zu verbieten oder Verträge wieder nur auf Papier abzuschließen, wäre völlig unrealistisch', 'trap'],
                  ['deutlich empfindlichere Bußgelder gegen irreführende Bestellmasken sowie eine übersichtliche zentrale Vertragsliste direkt in der Banking-App', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Wegen welcher Verträge wenden sich aktuell besonders viele Menschen an Dr. Kramers Beratungsstelle?',
                options: [
                  { key: 'a', label: 'a', text: 'Wegen langfristiger Verträge mit klassischen Fitnessstudios.' },
                  { key: 'b', label: 'b', text: 'Wegen überhöhter Rechnungen von Mobilfunkanbietern.' },
                  { key: 'c', label: 'c', text: 'Wegen unklarer Testphasen bei Streaming-Diensten, Cloud-Speichern und Apps.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abnahme-vs.-Zunahme-Falle',
                  en: 'Declining vs. rising cases trap',
                  ne: 'घटेका र बढेका मुद्दा छुट्याउने जाल',
                },
                evidence: 'Unser Postfach füllt sich inzwischen vor allem mit Fällen rund um Streaming-Dienste, Cloud-Speicher und Gesundheits-Apps: Viele Menschen schließen einen vermeintlich unverbindlichen Testzeitraum ab und merken erst Monate später auf dem Kontoauszug, dass daraus ein teures Jahresabo geworden ist.',
                explain: {
                  en: 'Mobile and gym complaints have noticeably declined; most inquiries now involve streaming, cloud, and health apps whose free trials quietly turn into annual subscriptions.',
                  ne: 'मोबाइल र जिमका उजुरी घटेका छन्। अहिले सबैभन्दा धेरै मुद्दा स्ट्रिमिङ, क्लाउड र एपका ट्रायल पछि थाहा नपाई वार्षिक सब्स्क्रिप्सन बनेका छन्।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Welche Regelung gilt bei neuen Verbraucherverträgen nach dem Ende der Erstlaufzeit?',
                options: [
                  { key: 'a', label: 'a', text: 'Der Vertrag muss jederzeit mit höchstens einem Monat Frist kündbar sein.' },
                  { key: 'b', label: 'b', text: 'Der Vertrag verlängert sich automatisch um zwölf weitere Monate.' },
                  { key: 'c', label: 'c', text: 'Der Vertrag endet ohne Ausnahme automatisch am letzten Tag der Erstlaufzeit.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Früher-vs.-Heute-Rechtsfalle',
                  en: 'Old-law vs. new-law trap',
                  ne: 'पुरानो र नयाँ कानुनको जाल',
                },
                evidence: 'Nach Ablauf der ersten festen Laufzeit darf sich der Vertrag nur noch auf unbestimmte Zeit verlängern und muss jederzeit mit einer Frist von höchstens einem Monat kündbar sein.',
                explain: {
                  en: 'Automatic 12-month lock-ins were the old rule (“Früher”). Under the reform, contracts run indefinitely after the initial period and can be cancelled at any time with at most one month’s notice.',
                  ne: 'पहिले (“Früher”) पूरै १२ महिना थपिन्थ्यो; नयाँ नियमअनुसार सुरुको अवधि सकिएपछि बढीमा एक महिनाको सूचनामा जहिले पनि रद्द गर्न पाइन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Methode nutzen manche Online-Anbieter, um Kündigungen trotz Pflicht-Button zu erschweren?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie entfernen den Kündigungsbutton meistens vollständig von ihrer Webseite.' },
                  { key: 'b', label: 'b', text: 'Sie verstecken den Link unauffällig und bauen verwirrende Zwischenschritte ein.' },
                  { key: 'c', label: 'c', text: 'Sie akzeptieren Kündigungen ausschließlich über ein kostenpflichtiges Telefonat.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausnahme-vs.-Häufigkeit-Falle',
                  en: 'Rare-vs.-common trick trap',
                  ne: 'विरलै हुने र सामान्य चाल छुट्याउने जाल',
                },
                evidence: 'Der Kündigungslink steckt winzig klein und blassgrau ganz unten in der Fußzeile, und wer ihn findet, muss sich durch fünf verwirrende Rückfragen klicken',
                explain: {
                  en: 'Few companies dare omit the button entirely; instead they hide a tiny pale-grey link in the footer and route users through five confusing screens where the bright button only pauses the plan.',
                  ne: 'बटन पूरै हटाउने कम्पनी कम छन्; धेरैले त सानो फिका लिङ्क तल लुकाउँछन् र पाँचवटा झुक्याउने स्क्रिन राखेर रद्द गर्न गाह्रो बनाउँछन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum warnt Dr. Kramer davor, Briefe zu strittigen Forderungen komplett zu ignorieren?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil jedes Inkassobüro sofort ein Bankkonto sperren darf.' },
                  { key: 'b', label: 'b', text: 'Weil man unberechtigte Rechnungen am besten zuerst bezahlt und später zurückfordert.' },
                  { key: 'c', label: 'c', text: 'Weil bei einem gerichtlichen Mahnbescheid eine zweiwöchige Widerspruchsfrist läuft.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Mahnschreiben-vs.-Mahnbescheid-Falle',
                  en: 'Private-letter vs. court-order trap',
                  ne: 'सामान्य चिठी र अदालतको आदेश छुट्याउने जाल',
                },
                evidence: 'Sobald jedoch ein amtlicher gerichtlicher Mahnbescheid im gelben Umschlag im Briefkasten liegt, muss man zwingend binnen zwei Wochen Widerspruch beim Gericht einlegen – sonst wird selbst eine fragwürdige Forderung rechtskräftig.',
                explain: {
                  en: 'He warns against paying out of fear, but explains that ignoring an official yellow-envelope court payment order (gerichtlicher Mahnbescheid) past the two-week deadline makes even a dubious claim binding.',
                  ne: 'डराएर पैसा तिर्नु पर्दैन, तर पहेँलो खाममा अदालतको आधिकारिक पत्र (Mahnbescheid) आए दुई हप्ताभित्रै आपत्ति जनाउनुपर्छ, नत्र गलत दाबी पनि कानुनी रूपमा बाध्यकारी बन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Was empfiehlt der Anwalt konkret vor dem Abschluss eines Probeabos?',
                options: [
                  { key: 'a', label: 'a', text: 'Vor jeder Anmeldung eine schriftliche Auskunft bei der Bank einzuholen.' },
                  { key: 'b', label: 'b', text: 'Einen Screenshot der Preisangaben zu speichern und eine Kalendererinnerung einzutragen.' },
                  { key: 'c', label: 'c', text: 'Testzeiträume grundsätzlich nur unter falschem Namen abzuschließen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Konkreter-Alltagstipp-Check',
                  en: 'Concrete-tip precision check',
                  ne: 'ठोस व्यावहारिक सुझाव जाँच',
                },
                evidence: 'Machen Sie vor dem letzten Klick ein Bildschirmfoto von der Preisübersicht und dem Bestellbutton mit sichtbarem Datum, und tragen Sie sich sofort eine Erinnerung drei Tage vor Ende der Testphase in den Kalender ein.',
                explain: {
                  en: 'His two-minute routine is taking a dated screenshot of the price screen and order button, plus setting a calendar alert three days before the trial ends.',
                  ne: 'अन्तिम क्लिकअघि मितिसहितको मूल्य स्क्रिनसट राख्ने र ट्रायल सकिनु ३ दिनअघि क्यालेन्डरमा रिमाइन्डर सेट गर्ने उनको सल्लाह हो।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Welche politische Maßnahme befürwortet Dr. Kramer für die Zukunft?',
                options: [
                  { key: 'a', label: 'a', text: 'Höhere Strafen für Täuschungs-Designs und eine zentrale Vertragsübersicht beim Banking.' },
                  { key: 'b', label: 'b', text: 'Ein generelles Verbot digitaler Abonnement-Modelle.' },
                  { key: 'c', label: 'c', text: 'Die Pflicht, alle Abonnements wieder auf Papier zu unterschreiben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Unrealistische-Extreme-Falle',
                  en: 'Dismissed-extremes trap',
                  ne: 'अव्यावहारिक अतिवादको जाल',
                },
                evidence: 'deutlich empfindlichere Bußgelder gegen irreführende Bestellmasken sowie eine übersichtliche zentrale Vertragsliste direkt in der Banking-App',
                explain: {
                  en: 'He calls banning subscriptions or going back to paper contracts completely unrealistic, calling instead for stiffer fines against deceptive forms and a central contract list inside banking apps.',
                  ne: 'सब्स्क्रिप्सन प्रतिबन्ध वा कागजी सम्झौता अव्यावहारिक भएको बताउँदै उनले झुक्याउने डिजाइनमा कडा जरिवाना र बैंकिङ एपमै सबै करारको सूची राख्न सुझाउँछन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Smart Home zwischen Komfort und Datenschutz“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin Frau Winter (a), der Datenschutzbeauftragte Ingo Falk (b) oder die Verbraucherforscherin Dr. Meike Hartmann (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer stellt die beiden Gäste zu Beginn der Sendung vor?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
            { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
            { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Gesprächsrunde',
            turns: [
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Guten Abend zu „Alltag digital“. Bei mir im Studio begrüße ich den Datenschutzbeauftragten Ingo Falk und die Verbraucherforscherin Doktor Meike Hartmann. Immer mehr Haushalte steuern Licht, Heizung und Musik per Sprache oder App. Herr Falk, übertreiben Datenschützer da nicht manchmal ein wenig?',
                marks: [
                  ['begrüße ich den Datenschutzbeauftragten Ingo Falk und die Verbraucherforscherin Doktor Meike Hartmann', 'clue'],
                ],
              },
              {
                speaker: 'Ingo Falk (Datenschutzbeauftragter)',
                gender: 'male',
                de: 'Überhaupt nicht, Frau Winter – es geht um ganz konkrete Alltagsrisiken. Viele Menschen bedenken zum Beispiel nicht, dass ein aktiver Sprachassistent im Wohnzimmer bei versehentlicher Auslösung nicht nur ihre eigenen Befehle, sondern auch vertrauliche Gespräche von Freunden oder Nachbarn aufzeichnet, die zu Besuch sind und der Datenübertragung nie zugestimmt haben.',
                marks: [
                  ['dass ein aktiver Sprachassistent im Wohnzimmer bei versehentlicher Auslösung nicht nur ihre eigenen Befehle, sondern auch vertrauliche Gespräche von Freunden oder Nachbarn aufzeichnet', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Meike Hartmann (Verbraucherforscherin)',
                gender: 'female',
                de: 'Dieses Risiko nehme ich absolut ernst, Herr Falk. Trotzdem dürfen wir bei der Debatte nicht nur an Technik-Spielereien denken. In unseren Feldstudien sehen wir, wie wertvoll vernetzte Sensoren gerade für ältere Menschen sind: Automatische Herdsicherungen und unauffällige Sturzerkennung ermöglichen es vielen Seniorinnen und Senioren, deutlich länger selbstständig in ihrer vertrauten Wohnung zu leben.',
                marks: [
                  ['Dieses Risiko nehme ich absolut ernst', 'trap'],
                  ['ermöglichen es vielen Seniorinnen und Senioren, deutlich länger selbstständig in ihrer vertrauten Wohnung zu leben', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Das ist wirklich ein starkes Argument für den Nutzen. Mich persönlich hat beim Smart Home allerdings ein ganz anderes Problem verärgert: Ich hatte mir vor vier Jahren eine teure vernetzte Überwachungskamera für den Balkon gekauft, und als der Hersteller plötzlich seine Server abschaltete, ließ sich das eigentlich intakte Gerät über Nacht nicht mehr bedienen.',
                marks: [
                  ['Ich hatte mir vor vier Jahren eine teure vernetzte Überwachungskamera für den Balkon gekauft, und als der Hersteller plötzlich seine Server abschaltete, ließ sich das eigentlich intakte Gerät über Nacht nicht mehr bedienen', 'answer'],
                ],
              },
              {
                speaker: 'Ingo Falk (Datenschutzbeauftragter)',
                gender: 'male',
                de: 'Genau solche Fälle erlebe ich jede Woche in der Praxis! Deshalb fordere ich schon lange ein gesetzlich verbindliches Sicherheits- und Datenschutz-Siegel direkt auf der Verkaufsverpackung, auf dem klipp und klar steht, wie viele Jahre der Hersteller Sicherheits-Updates garantiert und ob das Gerät auch ohne fremde Cloud läuft.',
                marks: [
                  ['Deshalb fordere ich schon lange ein gesetzlich verbindliches Sicherheits- und Datenschutz-Siegel direkt auf der Verkaufsverpackung, auf dem klipp und klar steht, wie viele Jahre der Hersteller Sicherheits-Updates garantiert', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Meike Hartmann (Verbraucherforscherin)',
                gender: 'female',
                de: 'Eine knappe Kennzeichnung auf dem Karton wäre tatsächlich ein riesiger Fortschritt gegenüber dem heutigen Zustand. Denn seien wir ehrlich: Wenn beim Einrichten einer smarten Lampe eine fünfzigseitige Datenschutzerklärung auf dem kleinen Handybildschirm aufpoppt, liest das im Alltag fast niemand durch – die Leute tippen genervt auf „Alle akzeptieren“, weil sie einfach Licht im Flur haben wollen.',
                marks: [
                  ['Eine knappe Kennzeichnung auf dem Karton wäre tatsächlich ein riesiger Fortschritt', 'trap'],
                  ['Wenn beim Einrichten einer smarten Lampe eine fünfzigseitige Datenschutzerklärung auf dem kleinen Handybildschirm aufpoppt, liest das im Alltag fast niemand durch', 'answer'],
                ],
              },
              {
                speaker: 'Ingo Falk (Datenschutzbeauftragter)',
                gender: 'male',
                de: 'Stimmt, diese Textwüsten sind für normale Käuferinnen und Käufer völlig unzumutbar. Datenschutz muss ab Werk voreingestellt sein, statt hinter zehn Untermenüs versteckt zu werden.',
                marks: [
                  ['Datenschutz muss ab Werk voreingestellt sein', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Winter)',
                gender: 'female',
                de: 'Bis neue Regeln greifen, helfen sich viele Haushalte übrigens bereits selbst. In unserer Redaktionsumfrage haben erstaunlich viele Hörerinnen und Hörer berichtet, dass sie an ihrem Router einfach ein separates Gast-WLAN allein für smarte Steckdosen, Saugroboter und Lampen einrichten, damit diese Geräte völlig getrennt von Laptop und Online-Banking laufen.',
                marks: [
                  ['dass sie an ihrem Router einfach ein separates Gast-WLAN allein für smarte Steckdosen, Saugroboter und Lampen einrichten, damit diese Geräte völlig getrennt von Laptop und Online-Banking laufen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Meike Hartmann (Verbraucherforscherin)',
                gender: 'female',
                de: 'Das ist ein prima Trick, solange er leicht verständlich erklärt wird. Entscheidend bleibt aber, dass sichere Technik nicht nur etwas für IT-Profis sein darf.',
                marks: [
                  ['Das ist ein prima Trick', 'trap'],
                ],
              },
              {
                speaker: 'Ingo Falk (Datenschutzbeauftragter)',
                gender: 'male',
                de: 'Da sind wir uns am Ende völlig einig: Komfort und Privatsphäre schließen sich nicht aus, wenn Hersteller endlich Verantwortung übernehmen.',
                marks: [
                  ['Komfort und Privatsphäre schließen sich nicht aus', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer warnt davor, dass Sprachassistenten im Wohnzimmer unbemerkt auch Gespräche von Gästen aufzeichnen können?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmungs-Verwechslung',
                  en: 'Agreement-echo trap',
                  ne: 'सहमति र मुख्य विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'dass ein aktiver Sprachassistent im Wohnzimmer bei versehentlicher Auslösung nicht nur ihre eigenen Befehle, sondern auch vertrauliche Gespräche von Freunden oder Nachbarn aufzeichnet',
                explain: {
                  en: 'Data protection officer Ingo Falk raises the risk that smart speakers accidentally record private conversations of visiting friends or neighbors.',
                  ne: 'बैठककोठामा रहेको स्मार्ट स्पिकरले पाहुनाको गोप्य कुराकानी पनि रेकर्ड गर्न सक्ने चेतावनी डाटा सुरक्षा अधिकारी Ingo Falk ले दिन्छन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer betont, dass vernetzte Sensoren älteren Menschen ein längeres selbstständiges Wohnen ermöglichen?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nutzen-vs.-Risiko-Zuordnung',
                  en: 'Benefit-stance attribution',
                  ne: 'फाइदा बताउने व्यक्ति पहिचान',
                },
                evidence: 'Automatische Herdsicherungen und unauffällige Sturzerkennung ermöglichen es vielen Seniorinnen und Senioren, deutlich länger selbstständig in ihrer vertrauten Wohnung zu leben.',
                explain: {
                  en: 'Consumer researcher Dr. Meike Hartmann points to field studies on stove shut-offs and fall sensors helping seniors live independently longer.',
                  ne: 'चुलो सुरक्षा र लडेको थाहा पाउने सेन्सरले वृद्धवृद्धालाई लामो समय आफ्नै घरमा स्वतन्त्र बस्न सघाउँछ भन्ने तर्क Dr. Meike Hartmann को हो।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer berichtet aus eigener Erfahrung von einem vernetzten Gerät, das nach dem Abschalten der Hersteller-Server unbrauchbar wurde?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatorin-Eigenerfahrung',
                  en: 'Unexpected-host personal story',
                  ne: 'प्रस्तोताको आफ्नै अनुभव जाल',
                },
                evidence: 'Ich hatte mir vor vier Jahren eine teure vernetzte Überwachungskamera für den Balkon gekauft, und als der Hersteller plötzlich seine Server abschaltete, ließ sich das eigentlich intakte Gerät über Nacht nicht mehr bedienen.',
                explain: {
                  en: 'Host Frau Winter shares her own frustrating story about an expensive balcony camera that stopped working overnight when the maker shut down its servers.',
                  ne: 'प्रस्तोता Frau Winter आफैँले किनेको महँगो क्यामेरा कम्पनीको सर्भर बन्द भएपछि रातारात बेकाम भएको अनुभव सुनाउँछिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer verlangt ein verpflichtendes Prüfsiegel auf der Verpackung mit klaren Angaben zur Update-Dauer?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Urheber-vs.-Unterstützer-Falle',
                  en: 'Proposer vs. supporter trap',
                  ne: 'प्रस्ताव राख्ने र समर्थन गर्ने छुट्याउने जाल',
                },
                evidence: 'Deshalb fordere ich schon lange ein gesetzlich verbindliches Sicherheits- und Datenschutz-Siegel direkt auf der Verkaufsverpackung, auf dem klipp und klar steht, wie viele Jahre der Hersteller Sicherheits-Updates garantiert',
                explain: {
                  en: 'Dr. Hartmann calls it progress afterward, but it is Ingo Falk who demands a mandatory packaging seal specifying how many years of security updates are guaranteed.',
                  ne: 'Dr. Hartmann ले समर्थन त जनाउँछिन्, तर प्याकेटमै अपडेट अवधि लेखिएको अनिवार्य सिल चाहिन्छ भन्ने मूल माग Ingo Falk को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer kritisiert, dass lange Datenschutzerklärungen auf Smartphones im Alltag kaum gelesen werden?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Rollen-Erwartungs-Falle',
                  en: 'Role-stereotype swap trap',
                  ne: 'पेशा हेरेर गलत अन्दाज गर्ने जाल',
                },
                evidence: 'Wenn beim Einrichten einer smarten Lampe eine fünfzigseitige Datenschutzerklärung auf dem kleinen Handybildschirm aufpoppt, liest das im Alltag fast niemand durch',
                explain: {
                  en: 'You might guess the data protection officer, yet Dr. Meike Hartmann brings up the 50-page phone privacy policies that frustrated buyers blindly click through.',
                  ne: 'डाटा सुरक्षा अधिकारीले भनेजस्तो लाग्न सक्छ, तर मोबाइलमा आउने ५० पानाको गोपनीयता नीति कसैले नपढी स्वीकार गर्छन् भन्ने कुरा Dr. Meike Hartmann ले उठाउँछिन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer erwähnt ein separates Gast-WLAN als praktische Schutzmaßnahme vieler Haushalte?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Winter)' },
                  { key: 'b', label: 'b', text: 'Ingo Falk (Datenschutzbeauftragter)' },
                  { key: 'c', label: 'c', text: 'Dr. Meike Hartmann (Verbraucherforscherin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Späte-Einbringung-Falle',
                  en: 'Late-turn host attribution',
                  ne: 'अन्तिमतिर प्रस्तोताले ल्याएको उदाहरण',
                },
                evidence: 'dass sie an ihrem Router einfach ein separates Gast-WLAN allein für smarte Steckdosen, Saugroboter und Lampen einrichten, damit diese Geräte völlig getrennt von Laptop und Online-Banking laufen.',
                explain: {
                  en: 'Near the end, Frau Winter introduces listener survey feedback showing many households put smart plugs and robot vacuums on a separate guest Wi-Fi network.',
                  ne: 'अन्त्यतिर प्रस्तोता Frau Winter ले श्रोता सर्वेक्षणको नतिजा सुनाउँदै धेरै परिवारले स्मार्ट डिभाइसका लागि छुट्टै गेस्ट वाइफाइ राख्ने गरेको बताउँछिन्।',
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
          'Sie hören einen Vortrag der Verbraucher- und Medienrechtlerin Prof. Dr. Katrin Bergmann über Fake-Bewertungen und verlässliche Orientierung im Onlinehandel. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Bergmann ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Fachmesse für Werbeagenturen.' },
            { key: 'b', label: 'b', text: 'Auf einem Verbraucherforum für digitalen Handel.' },
            { key: 'c', label: 'c', text: 'Bei einer Anhörung vor einem Amtsgericht.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf diesem Verbraucherforum für digitalen Handel zu Ihnen zu sprechen. Wer im Netz ein Küchengerät, ein Hotel oder eine Werkstatt sucht, blickt fast automatisch zuerst auf die goldenen Sterne. Mehr als achtzig Prozent der Käuferinnen und Käufer orientieren sich an solchen Urteilen – dass Bewertungen an Bedeutung verloren hätten, stimmt also überhaupt nicht.',
                marks: [
                  ['Verbraucherforum für digitalen Handel', 'clue'],
                  ['dass Bewertungen an Bedeutung verloren hätten, stimmt also überhaupt nicht', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Irreführend ist jedoch die verbreitete Annahme, ein Schnitt von vier Komma acht Sternen garantiere automatisch hohe Produktqualität. Gerade bei unbekannten Marken im niedrigen und mittleren Preissegment zeigt unsere Marktbeobachtung, dass Spitzenwerte erschreckend häufig künstlich in die Höhe getrieben werden.',
                marks: [
                  ['Irreführend ist jedoch die verbreitete Annahme, ein Schnitt von vier Komma acht Sternen garantiere automatisch hohe Produktqualität', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Wie entsteht dieses Geschäft hinter den Kulissen? Längst sind es nicht mehr bloß einzelne Geschäftsinhaber, die Freunde um einen Gefallen bitten. Professionelle Vermittlungsagenturen werben in geschlossenen Chatgruppen tausende ganz normale Kundinnen und Kunden an: Diese bestellen ein Produkt regulär, schreiben nach der Lieferung ein begeistertes Fünf-Sterne-Lob und bekommen den Kaufpreis anschließend still über einen Bezahldienst erstattet.',
                marks: [
                  ['nicht mehr bloß einzelne Geschäftsinhaber, die Freunde um einen Gefallen bitten', 'trap'],
                  ['Professionelle Vermittlungsagenturen werben in geschlossenen Chatgruppen tausende ganz normale Kundinnen und Kunden an: Diese bestellen ein Produkt regulär, schreiben nach der Lieferung ein begeistertes Fünf-Sterne-Lob und bekommen den Kaufpreis anschließend still über einen Bezahldienst erstattet', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Große Handelsplattformen verweisen gern auf ihre automatisierten Prüfprogramme, die jedes Jahr Millionen verdächtige Einträge aussortieren. Diese Filter erkennen zwar plumpe Wellen identischer Computertexte, geraten jedoch an ihre Grenzen, sobald echte Menschen mit glaubwürdigen Kundenkonten sachlich formulierte, bezahlte Bewertungen verfassen.',
                marks: [
                  ['erkennen zwar plumpe Wellen identischer Computertexte', 'trap'],
                  ['geraten jedoch an ihre Grenzen, sobald echte Menschen mit glaubwürdigen Kundenkonten sachlich formulierte, bezahlte Bewertungen verfassen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Genau diese Schwachstelle belegte eine europäische Verbraucherstudie aus dem Jahr zweitausendvierundzwanzig eindrucksvoll. Rund drei Viertel der Befragten verließen sich blind auf den Hinweis „Verifizierter Kauf“. Die Untersuchung zeigte aber, dass auch bezahlte Produkttester genau dieses Siegel erhalten, weil sie die Ware ja tatsächlich über die Plattform bestellt und geliefert bekommen haben.',
                marks: [
                  ['verließen sich blind auf den Hinweis „Verifizierter Kauf“', 'clue'],
                  ['dass auch bezahlte Produkttester genau dieses Siegel erhalten, weil sie die Ware ja tatsächlich über die Plattform bestellt und geliefert bekommen haben', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Immerhin hat das europäische Verbraucherrecht auf diese Missstände reagiert. Seit zweitausendzweiundzwanzig müssen Online-Shops zwar keine ungeprüften Bewertungen pauschal verbieten und kritische Texte selbstverständlich nicht löschen. Sie sind jedoch gesetzlich verpflichtet, klar und offen zu erklären, ob und mit welchen Verfahren sie sicherstellen, dass Bewertungen von tatsächlichen Käufern stammen.',
                marks: [
                  ['keine ungeprüften Bewertungen pauschal verbieten', 'trap'],
                  ['gesetzlich verpflichtet, klar und offen zu erklären, ob und mit welchen Verfahren sie sicherstellen, dass Bewertungen von tatsächlichen Käufern stammen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Wann lohnt sich also der Blick auf klassische Testinstitute, und wann helfen Kundenmeinungen? Unabhängige Prüforganisationen testen Sicherheit, Schadstoffe und Energieverbrauch unter genormten Laborbedingungen – das kann kein Laie ersetzen. Echte Erfahrungsberichte liefern dennoch einen wichtigen Zusatznutzen, weil sie oft erst nach sechs oder zwölf Monaten zeigen, ob ein Reißverschluss oder ein Akku im harten Alltag durchhält.',
                marks: [
                  ['testen Sicherheit, Schadstoffe und Energieverbrauch unter genormten Laborbedingungen', 'clue'],
                  ['weil sie oft erst nach sechs oder zwölf Monaten zeigen, ob ein Reißverschluss oder ein Akku im harten Alltag durchhält', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Für den täglichen Einkauf empfehle ich daher eine einfache Prüfroutine: Überspringen Sie zunächst die reinen Fünf-Sterne-Texte und lesen Sie gezielt die Bewertungen mit drei oder vier Sternen, denn dort schildern Käufer konkrete Schwächen besonders ausgewogen. Achten Sie außerdem auf das Datum: Häufen sich begeisterte Urteile plötzlich an ein oder zwei Tagen, ist gesunde Skepsis angebracht.',
                marks: [
                  ['lesen Sie gezielt die Bewertungen mit drei oder vier Sternen, denn dort schildern Käufer konkrete Schwächen besonders ausgewogen', 'answer'],
                  ['Häufen sich begeisterte Urteile plötzlich an ein oder zwei Tagen, ist gesunde Skepsis angebracht', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Bergmann',
                gender: 'female',
                de: 'Ein vollständiger Verzicht auf Kundenbewertungen wäre meiner Ansicht nach der falsche Weg, denn offenes Feedback zwingt Anbieter auch zu besserem Service. Verlässlich bleibt dieser digitale Kompass jedoch nur, wenn wir konsequente Strafen gegen professionelle Bewertungs-Händler mit einem wachsamen, kritischen Blick der Verbraucherinnen und Verbraucher verbinden. Vielen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Ein vollständiger Verzicht auf Kundenbewertungen wäre meiner Ansicht nach der falsche Weg', 'trap'],
                  ['wenn wir konsequente Strafen gegen professionelle Bewertungs-Händler mit einem wachsamen, kritischen Blick der Verbraucherinnen und Verbraucher verbinden', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Welche Annahme stellt Prof. Dr. Bergmann zu Beginn ihres Vortrags infrage?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass Online-Käufer heute kaum noch auf Sternebewertungen achten.' },
                  { key: 'b', label: 'b', text: 'Dass ein sehr hoher Sterneschnitt zuverlässig für gute Qualität bürgt.' },
                  { key: 'c', label: 'c', text: 'Dass bekannte Luxusmarken im Internet überhaupt bewertet werden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Kontrast-Wende-Falle',
                  en: 'Contrast-pivot trap',
                  ne: 'मोड चिन्ने जाल',
                },
                evidence: 'Irreführend ist jedoch die verbreitete Annahme, ein Schnitt von vier Komma acht Sternen garantiere automatisch hohe Produktqualität.',
                explain: {
                  en: 'Over 80% still rely on ratings (ruling out a); what she challenges is the assumption that a 4.8-star average guarantees real quality.',
                  ne: '८०% भन्दा बढी ग्राहकले अझै स्टार हेर्छन्; तर ४.८ स्टार भएपछि गुणस्तर पक्का राम्रो हुन्छ भन्ने धारणा भ्रामक छ भनी उनले खण्डन गर्छिन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Wie organisieren professionelle Agenturen laut Vortrag gekaufte Bewertungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Normale Käufer bestellen regulär und erhalten das Geld nach einem positiven Urteil zurück.' },
                  { key: 'b', label: 'b', text: 'Ladeninhaber bitten vor allem Verwandte um kurze Kommentare ohne Bestellung.' },
                  { key: 'c', label: 'c', text: 'Agenturen verschicken kostenlose Musterpakete über offizielle Verbraucherschutzportale.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Veraltetes-Bild-Falle',
                  en: 'Outdated-picture trap',
                  ne: 'पुरानो तरिकामा झुक्किने जाल',
                },
                evidence: 'Diese bestellen ein Produkt regulär, schreiben nach der Lieferung ein begeistertes Fünf-Sterne-Lob und bekommen den Kaufpreis anschließend still über einen Bezahldienst erstattet.',
                explain: {
                  en: 'Friends doing favors is no longer the main issue; agencies recruit everyday buyers in closed chat groups who place normal orders and get quietly refunded after posting five-star praise.',
                  ne: 'साथीभाइलाई लेखाउने पुरानो कुरा भयो; अहिले एजेन्सीहरूले च्याट ग्रुपमार्फत आम ग्राहकलाई सामान अर्डर गर्न लगाई पाँच स्टार लेखेपछि पैसा फिर्ता दिन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Welche Grenze sieht die Referentin bei den automatischen Prüffiltern großer Plattformen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie löschen überhaupt keine verdächtigen Einträge mehr.' },
                  { key: 'b', label: 'b', text: 'Sie können identische Massenkommentare von Computern nicht erkennen.' },
                  { key: 'c', label: 'c', text: 'Sie erkennen sachlich geschriebene bezahlte Bewertungen echter Nutzerkonten kaum.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwar-jedoch-Falle',
                  en: 'Concession-contrast trap',
                  ne: '“zwar … jedoch” मोडको जाल',
                },
                evidence: 'geraten jedoch an ihre Grenzen, sobald echte Menschen mit glaubwürdigen Kundenkonten sachlich formulierte, bezahlte Bewertungen verfassen.',
                explain: {
                  en: 'Filters do remove millions of crude bot copies (“zwar”), but fail when real people with real accounts write sober-sounding paid reviews.',
                  ne: 'फिल्टरले उस्तै कम्प्युटर टेक्स्ट त समात्छ, तर वास्तविक खाताबाट सामान्य शैलीमा लेखिएका किनिएका रिभ्यु छुट्याउन सक्दैन।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Was zeigte die europäische Verbraucherstudie von 2024 über das Siegel „Verifizierter Kauf“?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur ein Viertel der Käufer schenkte dem Hinweis überhaupt Beachtung.' },
                  { key: 'b', label: 'b', text: 'Auch heimlich bezahlte Produkttester tragen dieses Siegel durch echte Bestellungen.' },
                  { key: 'c', label: 'c', text: 'Das Siegel schließt finanzielle Gegenleistungen technisch vollständig aus.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zahlen-Umkehr-Falle',
                  en: 'Percentage-flip trap',
                  ne: 'संख्या उल्ट्याउने जाल',
                },
                evidence: 'dass auch bezahlte Produkttester genau dieses Siegel erhalten, weil sie die Ware ja tatsächlich über die Plattform bestellt und geliefert bekommen haben.',
                explain: {
                  en: 'Three-quarters trusted the badge blindly (killing a), yet paid testers still get the “Verified Purchase” stamp because they actually ordered and received the item.',
                  ne: 'तीन चौथाइ ग्राहकले आँखा चिम्लेर विश्वास गरे पनि, पैसा फिर्ता पाउने टेस्टरले साँच्चै अर्डर गर्ने भएकाले उनीहरूले पनि यही ट्याग पाउँछन्।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Wozu verpflichtet das europäische Verbraucherrecht Online-Shops seit 2022?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen kritische Kundenkommentare nach einem Jahr entfernen.' },
                  { key: 'b', label: 'b', text: 'Sie müssen sämtliche Bewertungen ohne Kaufnachweis vollständig verbieten.' },
                  { key: 'c', label: 'c', text: 'Sie müssen offenlegen, ob und wie sie die Echtheit von Bewertungen überprüfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Pflicht-vs.-Verbot-Falle',
                  en: 'Transparency vs. ban trap',
                  ne: 'पारदर्शिता र प्रतिबन्ध छुट्याउने जाल',
                },
                evidence: 'Sie sind jedoch gesetzlich verpflichtet, klar und offen zu erklären, ob und mit welchen Verfahren sie sicherstellen, dass Bewertungen von tatsächlichen Käufern stammen.',
                explain: {
                  en: 'Shops do not have to ban unverified reviews or erase criticism; they must clearly explain whether and how they verify that reviews come from real buyers.',
                  ne: 'अप्रमाणित रिभ्यु प्रतिबन्ध गर्नुपर्दैन, तर रिभ्यु वास्तविक ग्राहककै हो भनेर जाँचिन्छ कि जाँचिँदैन भन्ने प्रक्रिया स्पष्ट खुलाउनुपर्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Worin liegt laut Prof. Dr. Bergmann der besondere Mehrwert echter Kundenbewertungen gegenüber Labortests?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie zeigen nach vielen Monaten, wie gut ein Produkt im Alltag durchhält.' },
                  { key: 'b', label: 'b', text: 'Sie ersetzen unabhängige Prüfinstitute bei teuren Geräten vollständig.' },
                  { key: 'c', label: 'c', text: 'Sie prüfen Schadstoffe und elektrische Sicherheit genauer als Fachlabore.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Rollen-Vertauschung-Falle',
                  en: 'Role-swap trap',
                  ne: 'भूमिका साटिने जाल',
                },
                evidence: 'Echte Erfahrungsberichte liefern dennoch einen wichtigen Zusatznutzen, weil sie oft erst nach sechs oder zwölf Monaten zeigen, ob ein Reißverschluss oder ein Akku im harten Alltag durchhält.',
                explain: {
                  en: 'Safety and toxins belong to testing labs, whereas genuine customer reviews add value by revealing long-term everyday wear (zippers, batteries) after 6–12 months.',
                  ne: 'सुरक्षा र रसायन जाँच प्रयोगशालाले गर्छ; वास्तविक ग्राहक रिभ्युको फाइदा ६–१२ महिनापछि ब्याट्री वा चेन कति टिक्छ भन्ने देखाउनु हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche Prüfroutine empfiehlt die Referentin Verbraucherinnen und Verbrauchern beim Einkauf?',
                options: [
                  { key: 'a', label: 'a', text: 'Zuerst ausschließlich die neuesten Fünf-Sterne-Bewertungen zu lesen.' },
                  { key: 'b', label: 'b', text: 'Gezielt Drei- und Vier-Sterne-Urteile anzusehen und auf verdächtige Häufungen zu achten.' },
                  { key: 'c', label: 'c', text: 'Produkte mit weniger als eintausend Bewertungen grundsätzlich zu meiden.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Strategie-Verzerrung-Falle',
                  en: 'Strategy-distortion trap',
                  ne: 'उपाय बङ्ग्याउने जाल',
                },
                evidence: 'Überspringen Sie zunächst die reinen Fünf-Sterne-Texte und lesen Sie gezielt die Bewertungen mit drei oder vier Sternen ... Häufen sich begeisterte Urteile plötzlich an ein oder zwei Tagen, ist gesunde Skepsis angebracht.',
                explain: {
                  en: 'She advises skipping five-star praise at first to read balanced three- and four-star reviews and checking dates for sudden clusters of praise.',
                  ne: 'पहिले पाँच-तारे प्रशंसा छाडेर सन्तुलित ३ र ४ स्टारका रिभ्यु पढ्ने अनि एकै मितिमा ह्वात्तै थुप्रिएका रिभ्युमा शंका गर्ने उनको सुझाव हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Welches Fazit zieht Prof. Dr. Bergmann am Ende ihres Vortrags?',
                options: [
                  { key: 'a', label: 'a', text: 'Strenge Strafen gegen Bewertungs-Händler müssen durch kritisches Lesen der Käufer ergänzt werden.' },
                  { key: 'b', label: 'b', text: 'Online-Plattformen sollten Kundenbewertungen am besten vollständig abschaffen.' },
                  { key: 'c', label: 'c', text: 'Gesetzliche Eingriffe sind unnötig, da Verbraucher Fälschungen allein erkennen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Einseitiges-Fazit-Falle',
                  en: 'One-sided conclusion trap',
                  ne: 'एकपक्षीय निष्कर्षको जाल',
                },
                evidence: 'Verlässlich bleibt dieser digitale Kompass jedoch nur, wenn wir konsequente Strafen gegen professionelle Bewertungs-Händler mit einem wachsamen, kritischen Blick der Verbraucherinnen und Verbraucher verbinden.',
                explain: {
                  en: 'She rejects abolishing reviews altogether and argues that reliable guidance requires combining strict penalties on review brokers with alert, critical consumers.',
                  ne: 'रिभ्यु नै हटाउनु गलत हो; व्यावसायिक नक्कली रिभ्यु व्यापारीलाई कडा सजाय र ग्राहकको सचेत पढाइ दुवैको संयोजन चाहिन्छ भन्ने उनको निष्कर्ष हो।',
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
          'Sie lesen in einem Wohn- und Rechtsblog vier Beiträge zum Thema „Nachbarschaftsrecht und Ruhezeiten im Mietshaus: Mehr Regeln oder mehr Gesprächsbereitschaft?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person übt aus beruflichen Gründen regelmäßig ein Musikinstrument in der eigenen Wohnung?',
          options: [
            { key: 'a', label: 'a', text: 'Sabine' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Wolfgang' },
            { key: 'd', label: 'd', text: 'Farid' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Ruhezeiten und Rücksichtnahme im Mietshaus',
            cards: [
              {
                key: 'a',
                title: 'Sabine (41, Pflegefachkraft im Schichtdienst)',
                meta: 'Nachbarschaftsblog · vor 4 Stunden',
                de: 'Wenn ich nach einer zwölfstündigen Nachtschicht im Krankenhaus morgens um acht erschöpft ins Bett falle, sind verbindliche Ruhezeiten für mich kein Luxus, sondern reine Gesundheitspflege. Natürlich weiß ich, dass tagsüber niemand auf Zehenspitzen laufen muss, aber stundenlanges Möbelrücken und zufallende Wohnungstüren rauben mir regelmäßig den letzten Nerv. Umso dankbarer bin ich meinem Nachbarn von gegenüber: Bevor er letzte Woche Regale anbohrte, hängte er zwei Tage vorher einen freundlichen Zettel mit Uhrzeit in den Hausflur. Mit so viel Rücksicht lässt sich sogar Baulärm problemlos aushalten.',
                marks: [
                  ['nach einer zwölfstündigen Nachtschicht im Krankenhaus', 'clue'],
                  ['sind verbindliche Ruhezeiten für mich kein Luxus, sondern reine Gesundheitspflege', 'answer'],
                  ['hängte er zwei Tage vorher einen freundlichen Zettel mit Uhrzeit in den Hausflur', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Musikpädagogin und Masterstudentin)',
                meta: 'Nachbarschaftsblog · gestern',
                de: 'Als angehende Geigenlehrerin muss ich jeden Tag üben, um für Konzerte und meinen Unterricht fit zu bleiben. Kurz nach meinem Einzug beschwerte sich der Mieter unter mir tatsächlich über die Töne am späten Nachmittag. Statt zu streiten, haben wir gemeinsam ein festes Zeitfenster zwischen sechzehn Uhr und halb sechs vereinbart, und ich habe zusätzlich einen dicken schalldämpfenden Teppich ausgelegt – seitdem verstehen wir uns blendend. Problematisch finde ich dagegen übertrieben strenge Hausordnungen, die selbst völlig normale Lebensgeräusche wie spätes Duschen nach der Arbeit verbieten wollen.',
                marks: [
                  ['Als angehende Geigenlehrerin muss ich jeden Tag üben', 'clue'],
                  ['haben wir gemeinsam ein festes Zeitfenster zwischen sechzehn Uhr und halb sechs vereinbart, und ich habe zusätzlich einen dicken schalldämpfenden Teppich ausgelegt', 'answer'],
                  ['übertrieben strenge Hausordnungen, die selbst völlig normale Lebensgeräusche wie spätes Duschen nach der Arbeit verbieten wollen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Wolfgang (67, Rentner und ehemaliger Hausbeirat)',
                meta: 'Nachbarschaftsblog · vor 2 Tagen',
                de: 'Ich wohne seit fünfunddreißig Jahren in einem Haus mit dreißig Parteien und beobachte eine deutliche Veränderung: Früher kannte man beim Namen, wer über einem wohnt, während heute manche Wohnungen fast jedes Jahr neu vermietet werden und kaum noch jemand grüßt. Genau diese Anonymität lässt aus jeder Kleinigkeit sofort einen großen Streit entstehen. Statt wegen eines lauten Abends gleich dem Vermieter oder einem Anwalt zu schreiben, sollten mehr Häuser ein jährliches Hoffest pflegen und bei ernsteren Konflikten eine kostenlose städtische Schlichtungsstelle einschalten.',
                marks: [
                  ['während heute manche Wohnungen fast jedes Jahr neu vermietet werden und kaum noch jemand grüßt. Genau diese Anonymität lässt aus jeder Kleinigkeit sofort einen großen Streit entstehen', 'answer'],
                  ['Statt wegen eines lauten Abends gleich dem Vermieter oder einem Anwalt zu schreiben', 'answer'],
                  ['eine kostenlose städtische Schlichtungsstelle einschalten', 'clue'],
                ],
              },
              {
                key: 'd',
                title: 'Farid (34, Softwareentwickler im Homeoffice und Vater von zwei Kleinkindern)',
                meta: 'Nachbarschaftsblog · vor 3 Tagen',
                de: 'Ich kenne das Lärmthema jeden Tag aus zwei völlig verschiedenen Blickwinkeln: Nachmittags brauche ich absolute Ruhe für wichtige Kundengespräche am Bildschirm, doch eine Stunde später toben meine beiden Kleinkinder durch den Flur. Vor Kurzem lag trotzdem ein anonymer Drohbrief wegen angeblichen Kinderlärms in unserem Briefkasten, obwohl Gerichte normales Spielen und Lachen ausdrücklich schützen. Statt Mieter gegeneinander auszuspielen, sollten Vermieter bei Renovierungen endlich vernünftig in modernen Trittschallschutz investieren – in unserem hellhörigen Altbau hört man sogar das Klingeln des Nachbarweckers.',
                marks: [
                  ['kenne das Lärmthema jeden Tag aus zwei völlig verschiedenen Blickwinkeln', 'answer'],
                  ['lag trotzdem ein anonymer Drohbrief wegen angeblichen Kinderlärms in unserem Briefkasten, obwohl Gerichte normales Spielen und Lachen ausdrücklich schützen', 'answer'],
                  ['sollten Vermieter bei Renovierungen endlich vernünftig in modernen Trittschallschutz investieren', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer führt häufigere Hauskonflikte darauf zurück, dass Bewohner durch ständige Mieterwechsel einander kaum noch kennen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung (Anonymität)',
              en: 'Paraphrase recognition (anonymity)',
              ne: 'अर्थ-परिवर्तन चिन्ने (अपरिचितता)',
            },
            evidence: 'während heute manche Wohnungen fast jedes Jahr neu vermietet werden und kaum noch jemand grüßt. Genau diese Anonymität lässt aus jeder Kleinigkeit sofort einen großen Streit entstehen.',
            explain: {
              en: 'Wolfgang blames frequent tenant turnover and resulting anonymity for turning minor issues into major disputes.',
              ne: 'हरेक वर्ष भाडावाल फेरिने र एकअर्कालाई नचिन्ने अवस्था (अपरिचितता) ले सानो कुरामा पनि झगडा बढेको Wolfgang ले लेखेका छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer fordert von Vermietern größere Investitionen in die bauliche Schalldämmung?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Schallschutz-Verwechslung (b vs. d)',
              en: 'Soundproofing split (carpet vs. landlord)',
              ne: 'आफ्नै कार्पेट र घरबेटीको लगानी छुट्याउने जाल',
            },
            evidence: 'Statt Mieter gegeneinander auszuspielen, sollten Vermieter bei Renovierungen endlich vernünftig in modernen Trittschallschutz investieren',
            explain: {
              en: 'Lakshmi bought a thick rug herself, whereas Farid calls on landlords to invest in structural impact-sound insulation during renovations.',
              ne: 'लक्ष्मीले आफैँ बाक्लो कार्पेट बिछ्याइन्, तर मर्मत गर्दा घरबेटीले भवनकै साउन्डप्रुफिङमा लगानी गर्नुपर्छ भन्ने माग Farid को हो।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Für wen sind klare Ruhezeiten wegen unregelmäßiger Arbeitszeiten gesundheitlich besonders wichtig?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Berufslärm-Verwechslung (a vs. d)',
              en: 'Work-noise split (night shift vs. home office)',
              ne: 'रात्रि ड्युटी र होम-अफिस छुट्याउने जाल',
            },
            evidence: 'Wenn ich nach einer zwölfstündigen Nachtschicht im Krankenhaus morgens um acht erschöpft ins Bett falle, sind verbindliche Ruhezeiten für mich kein Luxus, sondern reine Gesundheitspflege.',
            explain: {
              en: 'Farid needs afternoon quiet for calls, but Sabine works 12-hour hospital night shifts and calls binding quiet hours essential for her health.',
              ne: 'Farid लाई दिउँसो मिटिङका लागि शान्ति चाहिन्छ, तर १२ घण्टे रात्रि ड्युटीपछि सुत्न अनिवार्य शान्त समय स्वास्थ्यका लागि आवश्यक छ भन्ने Sabine हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer konnte eine Beschwerde im Haus durch feste Zeitabsprachen und eine praktische Veränderung in der Wohnung lösen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Konfliktlösung-Zuordnung',
              en: 'Conflict-resolution match',
              ne: 'विवाद समाधान पहिचान',
            },
            evidence: 'haben wir gemeinsam ein festes Zeitfenster zwischen sechzehn Uhr und halb sechs vereinbart, und ich habe zusätzlich einen dicken schalldämpfenden Teppich ausgelegt',
            explain: {
              en: 'Lakshmi resolved her downstairs neighbor’s complaint peacefully by agreeing on a 4:00–5:30 p.m. practice slot and laying down a thick sound-absorbing carpet.',
              ne: 'लक्ष्मी श्रेष्ठले तल्लो तलाको छिमेकीसँग ४ देखि साढे ५ बजेको निश्चित समय तोकेर र बाक्लो कार्पेट बिछ्याएर गुनासो मिलाइन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer erhielt wegen alltäglicher Kindergeräusche eine anonyme Beschwerde, obwohl das Recht auf seiner Seite ist?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Zettel-Stichwort-Falle (a vs. d)',
              en: 'Note-keyword trap (friendly note vs. threat)',
              ne: 'चिठी शब्दमा झुक्किने जाल',
            },
            evidence: 'Vor Kurzem lag trotzdem ein anonymer Drohbrief wegen angeblichen Kinderlärms in unserem Briefkasten, obwohl Gerichte normales Spielen und Lachen ausdrücklich schützen.',
            explain: {
              en: 'Sabine praises a friendly advance note from her neighbor, while Farid received an anonymous threatening letter about normal children’s noise protected by courts.',
              ne: 'Sabine ले छिमेकीको राम्रो सूचनाको तारिफ गर्छिन्; बच्चाको आवाज कानुनी रूपमा सुरक्षित हुँदाहुँदै बेनामी धम्कीपत्र पाउने Farid हुन्।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer warnt vor sofortigen Briefen an Vermieter oder Anwälte und rät bei Streit zu einer Schlichtungsstelle?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Rechtsweg-Abgrenzung',
              en: 'Mediation vs. legal escalation',
              ne: 'मेलमिलाप र कानुनी कारबाही छुट्याउने',
            },
            evidence: 'Statt wegen eines lauten Abends gleich dem Vermieter oder einem Anwalt zu schreiben, sollten mehr Häuser ein jährliches Hoffest pflegen und bei ernsteren Konflikten eine kostenlose städtische Schlichtungsstelle einschalten.',
            explain: {
              en: 'Wolfgang argues against immediately contacting landlords or lawyers over a noisy evening, advocating a free municipal mediation office instead.',
              ne: 'एक रातको हल्लामै घरबेटी वा वकिललाई चिठी लेख्नुको सट्टा सहरको नि:शुल्क मेलमिलाप केन्द्र (Schlichtungsstelle) जानुपर्छ भन्ने Wolfgang हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer findet laute Handwerksarbeiten deutlich erträglicher, wenn sie rechtzeitig vorher angekündigt werden?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ausnahme-Anerkennung',
              en: 'Positive-exception match',
              ne: 'सकारात्मक अपवाद पहिचान',
            },
            evidence: 'Bevor er letzte Woche Regale anbohrte, hängte er zwei Tage vorher einen freundlichen Zettel mit Uhrzeit in den Hausflur. Mit so viel Rücksicht lässt sich sogar Baulärm problemlos aushalten.',
            explain: {
              en: 'Sabine highlights how her neighbor posted a polite notice two days before drilling shelves, making even renovation noise easy to bear.',
              ne: 'ड्रिल गर्नु दुई दिनअघि नै समय लेखेर सूचना टाँस्ने छिमेकीको व्यवहारले निर्माणको आवाज पनि सहन सजिलो भएको Sabine ले लेखेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer kritisiert strenge Hausordnungen, die selbst gewöhnliche Alltagsgeräusche am späten Abend verbieten wollen?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Regel-Befürworter-vs.-Kritiker-Falle',
              en: 'Rule-supporter vs. critic trap',
              ne: 'नियम समर्थक र आलोचक छुट्याउने जाल',
            },
            evidence: 'Problematisch finde ich dagegen übertrieben strenge Hausordnungen, die selbst völlig normale Lebensgeräusche wie spätes Duschen nach der Arbeit verbieten wollen.',
            explain: {
              en: 'Sabine favors clear quiet rules, while Lakshmi criticizes overly strict house rules trying to ban normal living sounds like showering late after work.',
              ne: 'Sabine ले कडा शान्त समय चाहिन्छ भन्छिन्, तर कामबाट फर्केर राति नुहाउनेजस्तो सामान्य आवाजसमेत रोक्ने कठोर नियम गलत हो भन्ने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer erlebt das Problem häuslichen Lärms im eigenen Alltag aus zwei gegensätzlichen Rollen gleichzeitig?',
            options: [
              { key: 'a', label: 'a', text: 'Sabine' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Wolfgang' },
              { key: 'd', label: 'd', text: 'Farid' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Doppelrolle-Erkennung',
              en: 'Dual-role recognition',
              ne: 'दोहोरो भूमिका चिन्ने प्रश्न',
            },
            evidence: 'Ich kenne das Lärmthema jeden Tag aus zwei völlig verschiedenen Blickwinkeln: Nachmittags brauche ich absolute Ruhe für wichtige Kundengespräche am Bildschirm, doch eine Stunde später toben meine beiden Kleinkinder durch den Flur.',
            explain: {
              en: 'Farid explicitly describes experiencing noise from two opposite angles daily: needing quiet for client calls while also raising two noisy toddlers.',
              ne: 'दिउँसो ग्राहकसँगको मिटिङका लागि शान्ति चाहिने र एक घण्टापछि आफ्नै दुई बच्चा हल्ला गर्दै खेल्ने दोहोरो अनुभव Farid को हो।',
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
          'Sie lesen in einem Verbrauchermagazin einen Artikel über Garantie, Gewährleistung und Umtauschrechte. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Wenn ein neues Notebook kurz nach dem Kauf den Geist aufgibt, ist der Ärger meist groß.“ → passt vor „Doch viele Kundinnen und Kunden kennen ihre starken gesetzlichen Ansprüche gar nicht genau.“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Garantie oder Gewährleistung? Was beim Umtausch wirklich zählt',
            subhead: 'Warum viele Kundinnen und Kunden im Laden unnötig auf ihre gesetzlichen Rechte verzichten – und wie man Mängel richtig anmeldet',
            paragraphs: [
              {
                de: 'Wenn ein neues Notebook kurz nach dem Kauf den Geist aufgibt, ist der Ärger meist groß. Doch viele Kundinnen und Kunden kennen ihre starken gesetzlichen Ansprüche gar nicht genau und werfen zwei völlig unterschiedliche Begriffe durcheinander. [10] Während die zweijährige Gewährleistung im Gesetz fest verankert ist und den Händler bindet, bleibt die Garantie eine rein freiwillige Zusatzleistung des Herstellers mit eigenen Bedingungen.',
                marks: [
                  ['werfen zwei völlig unterschiedliche Begriffe durcheinander', 'clue'],
                  ['Während die zweijährige Gewährleistung im Gesetz fest verankert ist', 'answer'],
                ],
              },
              {
                de: 'Besonders gestärkt wurden Käuferinnen und Käufer durch eine wichtige Gesetzesänderung zur sogenannten Beweislastumkehr. Früher mussten Kundinnen schon nach sechs Monaten beweisen, dass ein Defekt bereits beim Kauf im Gerät angelegt war – im Alltag eine kaum lösbare Hürde. [11] Erst im zweiten Jahr dreht sich diese Pflicht wieder um, sodass der Käufer den ursprünglichen Mangel nachweisen muss.',
                marks: [
                  ['Früher mussten Kundinnen schon nach sechs Monaten beweisen', 'clue'],
                  ['Erst im zweiten Jahr dreht sich diese Pflicht wieder um', 'answer'],
                ],
              },
              {
                de: 'Liegt tatsächlich ein Sachmangel vor, dürfen Kundinnen grundsätzlich selbst wählen, ob sie eine kostenlose Reparatur oder eine mangelfreie Ersatzlieferung wünschen. Sämtliche Versand-, Material- und Arbeitskosten muss dabei der Verkäufer tragen. [12] Auf diesen Verweis sollte man sich jedoch nicht einlassen, weil man dadurch oft wochenlang auf sein Gerät wartet und die gesetzlichen Ansprüche gegen den Laden verschenkt.',
                marks: [
                  ['muss dabei der Verkäufer tragen', 'clue'],
                  ['Auf diesen Verweis sollte man sich jedoch nicht einlassen', 'answer'],
                ],
              },
              {
                de: 'Ganz anders verhält sich die Rechtslage, wenn das gekaufte Produkt einwandfrei funktioniert, aber schlicht nicht gefällt oder die falsche Farbe hat. Bei Online-Bestellungen schützt das vierzehntägige Widerrufsrecht Verbraucher davor, die Katze im Sack kaufen zu müssen. [13] Wer also im örtlichen Fachgeschäft unsicher ist, sollte noch vor dem Bezahlen kurz nachfragen und sich ein freiwilliges Umtauschrecht auf dem Kassenbon vermerken lassen.',
                marks: [
                  ['schützt das vierzehntägige Widerrufsrecht Verbraucher', 'clue'],
                  ['Wer also im örtlichen Fachgeschäft unsicher ist', 'answer'],
                ],
              },
              {
                de: 'Zunehmend wichtig wird im modernen Konsumalltag außerdem eine Vorschrift, die viele Käufer noch gar nicht kennen: die gesetzliche Update-Pflicht für vernetzte Geräte und Software. Wer eine Smartwatch, einen smarten Fernseher oder ein Smartphone kauft, erwirbt längst nicht mehr nur Metall und Glas. [14] Bleiben notwendige Sicherheits-Aktualisierungen aus, gilt das Gerät rechtlich ebenso als mangelhaft wie ein kaputter Bildschirm.',
                marks: [
                  ['die gesetzliche Update-Pflicht für vernetzte Geräte und Software', 'clue'],
                  ['Bleiben notwendige Sicherheits-Aktualisierungen aus, gilt das Gerät rechtlich ebenso als mangelhaft', 'answer'],
                ],
              },
              {
                de: 'Um im Streitfall nicht mit leeren Händen dazustehen, helfen ein paar schlichte Gewohnheiten im Alltag. Fotografieren Sie wichtige Kassenbons direkt nach dem Kauf, dokumentieren Sie auftretende Fehler per Handyvideo und setzen Sie dem Händler bei einer Reklamation schriftlich eine klare Frist von vierzehn Tagen. [15] Denn wer seine Rechte sachlich und präzise benennt, kommt fast immer deutlich schneller zu einer fairen Lösung als mit lautem Streit an der Kasse.',
                marks: [
                  ['setzen Sie dem Händler bei einer Reklamation schriftlich eine klare Frist von vierzehn Tagen', 'clue'],
                  ['Denn wer seine Rechte sachlich und präzise benennt', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Dennoch versuchen manche Verkäufer an der Servicetheke zunächst, enttäuschte Kunden pauschal an den Kundendienst des Herstellers weiterzuleiten.',
              },
              {
                key: 'b',
                de: 'Bereits in mittelalterlichen Handwerkszünften versahen Meister ihre Werkstücke mit festen Zeichen zur Herkunftskontrolle.',
              },
              {
                key: 'c',
                de: 'Deshalb müssen Verkäufer sicherstellen, dass auch die dazugehörigen Programme über einen angemessenen Zeitraum funktionsfähig und sicher bleiben.',
              },
              {
                key: 'd',
                de: 'Im täglichen Sprachgebrauch werden Garantie und Gewährleistung zwar oft synonym verwendet, juristisch trennen sie jedoch Welten.',
              },
              {
                key: 'e',
                de: 'Zugleich beklagen viele Einzelhändler in deutschen Innenstädten, dass die Gewerbemieten für große Ladenflächen weiter gestiegen sind.',
              },
              {
                key: 'f',
                de: 'Im stationären Handel hingegen gibt es keinen gesetzlichen Anspruch auf Rückgabe fehlerfreier Ware, sondern lediglich freiwillige Kulanz.',
              },
              {
                key: 'g',
                de: 'Inzwischen gilt eine deutlich kundenfreundlichere Frist von zwölf Monaten, in denen das Gesetz automatisch von einem anfänglichen Fehler ausgeht.',
              },
              {
                key: 'h',
                de: 'In den allermeisten Fällen lenken Unternehmen bereits nach einem solchen ruhigen Schreiben ein, ohne dass ein Anwalt nötig wird.',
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
              de: 'Begriffspaar-Brücke',
              en: 'Term-pair bridge check',
              ne: 'दुई शब्द जोड्ने पुल जाँच',
            },
            evidence: 'werfen zwei völlig unterschiedliche Begriffe durcheinander. [10] Während die zweijährige Gewährleistung im Gesetz fest verankert ist',
            explain: {
              en: 'Sentence d explicitly names the two confused terms (“Garantie und Gewährleistung”) before the next sentence explains each one.',
              ne: 'वाक्य d ले अलमलिने दुई शब्द (Garantie र Gewährleistung) को नाम खोल्छ, जसलाई लगत्तैको वाक्यले विस्तारमा बुझाउँछ।',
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
            answer: 'g',
            trapTag: {
              de: 'Zeitkontrast („Früher → Inzwischen → Erst im zweiten Jahr“)',
              en: 'Timeline chain check',
              ne: 'समय-क्रम शृंखला जाँच',
            },
            evidence: 'Früher mussten Kundinnen schon nach sechs Monaten beweisen ... [11] Erst im zweiten Jahr dreht sich diese Pflicht wieder um',
            explain: {
              en: 'Sentence g (“Inzwischen … zwölf Monaten”) bridges “Früher … sechs Monaten” and “Erst im zweiten Jahr”.',
              ne: 'वाक्य g (“Inzwischen … १२ महिना”) ले पहिलेको ६ महिना र लगत्तै आउने दोस्रो वर्षलाई ठ्याक्कै जोड्छ।',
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
            answer: 'a',
            trapTag: {
              de: 'Referenz-Anker („Auf diesen Verweis“)',
              en: 'Pronoun-anchor lock',
              ne: '“diesen Verweis” संकेत मिलान',
            },
            evidence: 'muss dabei der Verkäufer tragen. [12] Auf diesen Verweis sollte man sich jedoch nicht einlassen',
            explain: {
              en: 'Sentence a describes clerks redirecting customers to the manufacturer (“weiterzuleiten”), which directly unlocks “Auf diesen Verweis” right after [12].',
              ne: 'वाक्य a मा पसलेले ग्राहकलाई निर्माताकहाँ पठाउने कुरा छ, जुन लगत्तै आउने “Auf diesen Verweis” सँग ठ्याक्कै मिल्छ।',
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
            answer: 'f',
            trapTag: {
              de: 'Gegensatz-Kette (Online → hingegen stationär → also im Fachgeschäft)',
              en: 'Contrast-chain check',
              ne: 'विपरीत शृंखला जाँच',
            },
            evidence: 'Bei Online-Bestellungen schützt das vierzehntägige Widerrufsrecht ... [13] Wer also im örtlichen Fachgeschäft unsicher ist',
            explain: {
              en: 'Sentence f (“Im stationären Handel hingegen … freiwillige Kulanz”) contrasts online orders with physical shops and leads into “Wer also im örtlichen Fachgeschäft unsicher ist”.',
              ne: 'वाक्य f ले अनलाइन र पसलको फरक देखाउँदै “स्वेच्छिक Kulanz” को कुरा गर्छ, जसले लगत्तैको पसलमा सोध्ने सुझावलाई जोड्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Logische-Folge-Brücke (nicht mehr nur Metall → Deshalb Programme)',
              en: 'Logical-link check (hardware to software)',
              ne: 'हार्डवेयर र सफ्टवेयर जडान जाँच',
            },
            evidence: 'erwirbt längst nicht mehr nur Metall und Glas. [14] Bleiben notwendige Sicherheits-Aktualisierungen aus',
            explain: {
              en: 'Sentence c (“Deshalb … die dazugehörigen Programme … sicher bleiben”) connects hardware (“Metall und Glas”) to the next sentence about missing security updates.',
              ne: 'वाक्य c ले सामान मात्र नभई त्यसको सफ्टवेयर पनि सुरक्षित रहनुपर्छ भन्दै लगत्तैको सुरक्षा अपडेटको वाक्यसँग जोड्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Ablenker-Ausschluss (b & e)',
              en: 'Off-topic distractor check',
              ne: 'अप्रासंगिक वाक्य (b र e) हटाउने जाँच',
            },
            evidence: 'schriftlich eine klare Frist von vierzehn Tagen. [15] Denn wer seine Rechte sachlich und präzise benennt',
            explain: {
              en: 'Sentence h (“nach einem solchen ruhigen Schreiben”) picks up the written 14-day deadline and explains why calm precision works without a lawyer. Sentences b (medieval guilds) and e (store rents) are distractors.',
              ne: 'वाक्य h को “einem solchen ruhigen Schreiben” ले लिखित १४ दिने म्यादलाई समात्छ र किन वकिल चाहिँदैन भन्ने बताउँछ। वाक्य b र e प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über manipulative Gestaltungsmuster („Dark Patterns“) im Onlinehandel. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Unsichtbare Fallen im Warenkorb: Wie „Dark Patterns“ Kaufentscheidungen lenken',
            subhead: 'Blinkende Countdown-Uhren, versteckte Kündigungslinks und vorangekreuzte Zusatzpakete beschäftigen zunehmend Verbraucherschützer und Gerichte',
            paragraphs: [
              {
                de: 'Wer heute ein Bahnticket, ein Hotelzimmer oder ein Streaming-Abo im Internet bucht, bewegt sich selten auf neutralem Boden. Hinter dem englischen Fachbegriff „Dark Patterns“ verbergen sich keineswegs zufällige Programmierfehler oder ungeschicktes Webdesign älterer Seiten. Gemeint sind vielmehr bewusst entwickelte Oberflächentricks, die Nutzerinnen und Nutzer subtil zu teureren Käufen, ungewollten Abonnements oder einer weitreichenden Datenfreigabe drängen sollen.',
                marks: [
                  ['keineswegs zufällige Programmierfehler oder ungeschicktes Webdesign', 'trap'],
                  ['bewusst entwickelte Oberflächentricks, die Nutzerinnen und Nutzer subtil zu teureren Käufen, ungewollten Abonnements oder einer weitreichenden Datenfreigabe drängen sollen', 'answer'],
                ],
              },
              {
                de: 'Zu den wirkungsvollsten Mustern gehören künstliche Verknappungshinweise wie „Nur noch ein Zimmer verfügbar“ oder rot tickende Countdown-Uhren, die beim Neuladen der Seite oft einfach wieder von vorn beginnen. Die Konsumpsychologin Dr. Sonja Meißner erklärt, warum selbst erfahrene Online-Käufer auf solche Signale hereinfallen: Nicht mangelnde Intelligenz sei das Problem, sondern gezielt erzeugter Zeitdruck, der das Gehirn davon abhält, in Ruhe Preise zu vergleichen oder das Kleingedruckte zu prüfen.',
                marks: [
                  ['Nicht mangelnde Intelligenz sei das Problem', 'trap'],
                  ['sondern gezielt erzeugter Zeitdruck, der das Gehirn davon abhält, in Ruhe Preise zu vergleichen oder das Kleingedruckte zu prüfen', 'answer'],
                ],
              },
              {
                de: 'Wie alltäglich diese Methoden sind, zeigte im Jahr 2024 eine gemeinsame Prüfung von sechzig europäischen Buchungs- und Einkaufsportalen. Während die Zustimmung zu Werbe-Cookies oder der Abschluss eines kostenpflichtigen Premium-Abos fast immer über eine leuchtend farbige Taste mit einem einzigen Klick gelang, mussten Testpersonen für die Ablehnung oder Kündigung häufig durch vier oder fünf verschachtelte Untermenüs navigieren und doppelte Verneinungen entschlüsseln.',
                marks: [
                  ['über eine leuchtend farbige Taste mit einem einzigen Klick gelang', 'clue'],
                  ['für die Ablehnung oder Kündigung häufig durch vier oder fünf verschachtelte Untermenüs navigieren und doppelte Verneinungen entschlüsseln', 'answer'],
                ],
              },
              {
                de: 'Allerdings mahnen einige mittelständische Online-Händler in der Debatte zur Differenzierung. Seriöse Anbieter bestreiten gar nicht, dass irreführende Fallen das Vertrauen in den gesamten Internethandel beschädigen. Sie betonen jedoch den Unterschied zwischen bewusster Täuschung und echten Lagerhinweisen: Wenn ein beliebtes Fahrradmodell tatsächlich nur noch zweimal vorrätig ist, helfe eine sachliche Anzeige den Kundinnen dabei, eine realistische Entscheidung zu treffen.',
                marks: [
                  ['bestreiten gar nicht, dass irreführende Fallen das Vertrauen in den gesamten Internethandel beschädigen', 'trap'],
                  ['den Unterschied zwischen bewusster Täuschung und echten Lagerhinweisen', 'answer'],
                ],
              },
              {
                de: 'Rechtlich ist der Druck auf manipulative Plattformen zuletzt deutlich gewachsen. Mit dem europäischen Gesetz über digitale Dienste sowie mehreren klaren Gerichtsurteilen gegen vorangekreuzte Zusatzversicherungen und versteckte Kündigungswege stehen Behörden nun schärfere Verbote und empfindliche Bußgelder zur Verfügung. In der Praxis bleibt die Durchsetzung dennoch mühsam, weil Verbraucherzentralen personell gar nicht in der Lage sind, täglich tausende kleinere Shops gleichzeitig zu überprüfen.',
                marks: [
                  ['schärfere Verbote und empfindliche Bußgelder zur Verfügung', 'answer'],
                  ['weil Verbraucherzentralen personell gar nicht in der Lage sind, täglich tausende kleinere Shops gleichzeitig zu überprüfen', 'answer'],
                ],
              },
              {
                de: 'Langfristig dürfte sich Transparenz jedoch auch wirtschaftlich auszahlen. Wer seine Kundschaft mit hektischen Täuschungsmanövern überrumpelt, erzielt vielleicht einen schnellen Einzelverkauf, verliert aber nachhaltig jede Glaubwürdigkeit. Erst wenn klare gesetzliche Kontrollen greifen und ehrliche Unternehmen verständliche, faire Bestellwege als echtes Qualitätsmerkmal begreifen, wird aus dem digitalen Warenkorb wieder ein vertrauenswürdiger Raum.',
                marks: [
                  ['erzielt vielleicht einen schnellen Einzelverkauf, verliert aber nachhaltig jede Glaubwürdigkeit', 'clue'],
                  ['klare gesetzliche Kontrollen greifen und ehrliche Unternehmen verständliche, faire Bestellwege als echtes Qualitätsmerkmal begreifen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was versteht der Artikel laut dem ersten Absatz unter „Dark Patterns“?',
            options: [
              { key: 'a', label: 'a', text: 'Unbeabsichtigte Programmierfehler auf veralteten Internetseiten.' },
              { key: 'b', label: 'b', text: 'Gezielt gestaltete Oberflächentricks, die Nutzer zu ungünstigen Entscheidungen lenken.' },
              { key: 'c', label: 'c', text: 'Sicherheitsprogramme, die Online-Shops vor unbefugtem Zugriff schützen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Keineswegs-vs.-Vielmehr-Falle',
              en: '“Not X, rather Y” trap',
              ne: '“यो होइन, बरु त्यो” छुट्याउने जाल',
            },
            evidence: 'Gemeint sind vielmehr bewusst entwickelte Oberflächentricks, die Nutzerinnen und Nutzer subtil zu teureren Käufen, ungewollten Abonnements oder einer weitreichenden Datenfreigabe drängen sollen.',
            explain: {
              en: 'The opening paragraph explicitly rules out accidental bugs or clumsy layouts (“keineswegs”), defining Dark Patterns as intentional interface tricks nudging users against their interests.',
              ne: 'पहिलो अनुच्छेदले प्राविधिक गल्ती होइन (“keineswegs”) भन्दै ग्राहकलाई अनिच्छित खरिद वा डाटा दिन उक्साउने नियोजित डिजाइन चाल नै Dark Patterns हो भनेको छ।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Warum wirken künstliche Countdown-Uhren laut Dr. Sonja Meißner selbst auf erfahrene Käufer?',
            options: [
              { key: 'a', label: 'a', text: 'Weil künstlicher Zeitdruck gründliches Vergleichen und Nachlesen unterdrückt.' },
              { key: 'b', label: 'b', text: 'Weil erfahrene Käufer die angezeigten Preise grundsätzlich nicht verstehen.' },
              { key: 'c', label: 'c', text: 'Weil Online-Shops nach Ablauf der Uhr ihre Webseite komplett abschalten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Ursachen-Korrektur-Falle',
              en: 'Cause-correction check',
              ne: 'सही कारण पहिचान',
            },
            evidence: 'Nicht mangelnde Intelligenz sei das Problem, sondern gezielt erzeugter Zeitdruck, der das Gehirn davon abhält, in Ruhe Preise zu vergleichen oder das Kleingedruckte zu prüfen.',
            explain: {
              en: 'Dr. Meißner rules out lack of intelligence: manufactured urgency stops the brain from comparing prices or reading fine print calmly.',
              ne: 'बुद्धिको कमी होइन, बरु जानाजानी सिर्जना गरिएको समयको चापले गर्दा मान्छेले मूल्य तुलना गर्न र साना सर्त पढ्न भ्याउँदैनन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welches Ungleichgewicht deckte der europäische Portaltest von 2024 auf?',
            options: [
              { key: 'a', label: 'a', text: 'Die Anmeldung zu kostenpflichtigen Abos dauerte länger als deren Kündigung.' },
              { key: 'b', label: 'b', text: 'Sechzig Prozent der Portale boten überhaupt keine Werbe-Cookies mehr an.' },
              { key: 'c', label: 'c', text: 'Zustimmen gelang mit einem Klick, während Ablehnen oder Kündigen über viele Menüs versteckt war.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Richtungs-Umkehr-Falle',
              en: 'Direction-reversal trap',
              ne: 'दिशा उल्ट्याउने जाल',
            },
            evidence: 'Während die Zustimmung zu Werbe-Cookies oder der Abschluss eines kostenpflichtigen Premium-Abos fast immer über eine leuchtend farbige Taste mit einem einzigen Klick gelang, mussten Testpersonen für die Ablehnung oder Kündigung häufig durch vier oder fünf verschachtelte Untermenüs navigieren',
            explain: {
              en: 'Consenting or subscribing took one bright click, whereas rejecting tracking or cancelling was buried behind four or five nested menus.',
              ne: 'स्वीकार गर्न वा किन्न एउटै चम्किलो क्लिकले पुग्थ्यो, तर अस्वीकार वा रद्द गर्न ४–५ वटा भित्री मेनु चहार्नुपर्थ्यो।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Worauf weisen seriöse mittelständische Online-Händler in der Diskussion hin?',
            options: [
              { key: 'a', label: 'a', text: 'Dass irreführende Verkaufstricks das Kundenvertrauen kaum beeinträchtigen.' },
              { key: 'b', label: 'b', text: 'Dass sachliche Angaben zu real knappen Lagerbeständen keine Täuschung sind.' },
              { key: 'c', label: 'c', text: 'Dass kleine Händler auf gesetzliche Vorgaben verzichten dürfen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Bestreiten-gar-nicht-Falle',
              en: '“Do not deny” trap',
              ne: 'अस्वीकार नगरेको कुरामा झुक्किने जाल',
            },
            evidence: 'Sie betonen jedoch den Unterschied zwischen bewusster Täuschung und echten Lagerhinweisen: Wenn ein beliebtes Fahrradmodell tatsächlich nur noch zweimal vorrätig ist, helfe eine sachliche Anzeige den Kundinnen',
            explain: {
              en: 'Honest merchants agree that deceptive tricks hurt trust, but distinguish manipulation from truthful stock notices when only two items really remain.',
              ne: 'झुक्याउने चालले विश्वास घटाउँछ भन्ने उनीहरू मान्छन्, तर स्टकमा साँच्चै २ वटा मात्र बाँकी हुँदा सही जानकारी दिनु ठगी होइन भन्छन्।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Wie bewertet der fünfte Absatz die aktuelle Rechtslage gegen manipulative Designs?',
            options: [
              { key: 'a', label: 'a', text: 'Verbraucherzentralen kontrollieren inzwischen alle kleinen Online-Shops täglich automatisch.' },
              { key: 'b', label: 'b', text: 'In Europa bestehen bislang keinerlei gesetzliche Verbote gegen vorangekreuzte Zusatzpakete.' },
              { key: 'c', label: 'c', text: 'Es gibt zwar schärfere Gesetze und Strafen, doch fehlt Personal für flächendeckende Kontrollen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Gesetz-vs.-Praxis-Spannung',
              en: 'Law-vs.-enforcement tension',
              ne: 'कानुन र कार्यान्वयन बीचको अन्तर',
            },
            evidence: 'stehen Behörden nun schärfere Verbote und empfindliche Bußgelder zur Verfügung. In der Praxis bleibt die Durchsetzung dennoch mühsam, weil Verbraucherzentralen personell gar nicht in der Lage sind, täglich tausende kleinere Shops gleichzeitig zu überprüfen.',
            explain: {
              en: 'Tougher bans and fines now exist under the EU DSA and court rulings, but enforcement remains hard because consumer agencies lack staff to audit thousands of small shops daily.',
              ne: 'कडा कानुन र जरिवानाको व्यवस्था त आयो, तर दैनिक हजारौँ साना पसल जाँच्न उपभोक्ता संस्थासँग पर्याप्त जनशक्ति नपुगेकोले कार्यान्वयन गाह्रो छ।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welche Überzeugung vertritt der Autor bzw. die Autorin im Schlussabsatz?',
            options: [
              { key: 'a', label: 'a', text: 'Konsequente Kontrollen und faire, transparente Bestellwege stärken das Vertrauen dauerhaft.' },
              { key: 'b', label: 'b', text: 'Kundinnen und Kunden sollten Einkäufe im Internet möglichst vermeiden.' },
              { key: 'c', label: 'c', text: 'Hektische Kauftricks lohnen sich für Unternehmen auf Dauer am meisten.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kurzfristig-vs.-Langfristig-Falle',
              en: 'Short-term vs. long-term trap',
              ne: 'अल्पकालीन र दीर्घकालीन असरको जाल',
            },
            evidence: 'Erst wenn klare gesetzliche Kontrollen greifen und ehrliche Unternehmen verständliche, faire Bestellwege als echtes Qualitätsmerkmal begreifen, wird aus dem digitalen Warenkorb wieder ein vertrauenswürdiger Raum.',
            explain: {
              en: 'Tricks only yield a quick one-off sale while destroying credibility; lasting trust needs firm legal oversight plus companies treating transparent checkout flows as a mark of quality.',
              ne: 'झुक्याउने चालले एक पटक मात्र बिक्री बढाउँछ तर विश्वसनीयता गुमाउँछ; कडा अनुगमन र स्पष्ट, निष्पक्ष अर्डर प्रक्रियाले नै दीर्घकालीन विश्वास जोगाउँछ।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollten vernetzte Smart-Home-Geräte stärker gesetzlich reguliert werden?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag b).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand befürchtet, dass strengere Vorschriften innovative Unternehmen ausbremsen und Produkte verteuern.',
          options: [],
          answer: 'b (Henning, 52)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Smart-Home-Geräte und Datenschutz im Wohnalltag',
            cards: [
              {
                key: 'a',
                title: 'Miriam (33)',
                meta: 'Kommentar a',
                de: 'Mich hat vor allem das Thema Haltbarkeit überzeugt, dass wir schärfere Gesetze brauchen. Mein teurer vernetzter Heizungsregler funktionierte mechanisch noch einwandfrei, doch nach genau drei Jahren stellte der Hersteller die App-Updates ein. Wenn der Gesetzgeber nicht mindestens sieben Jahre Sicherheits- und Funktionsupdates vorschreibt, produzieren wir sinnlos Berge von Elektroschrott.',
                marks: [
                  ['nach genau drei Jahren stellte der Hersteller die App-Updates ein', 'clue'],
                  ['mindestens sieben Jahre Sicherheits- und Funktionsupdates vorschreibt, produzieren wir sinnlos Berge von Elektroschrott', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Henning (52)',
                meta: 'Kommentar b · Beispiel (0)',
                de: 'Ich halte nichts von immer neuen Verboten und Prüfpflichten. Wenn jeder kleine europäische Hersteller erst monatelange Zertifizierungen bezahlen muss, würgen wir junge Technikfirmen ab und zahlen im Laden am Ende deutlich höhere Preise.',
                marks: [
                  ['würgen wir junge Technikfirmen ab und zahlen im Laden am Ende deutlich höhere Preise', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Tarek (28)',
                meta: 'Kommentar c',
                de: 'Warum muss eigentlich meine Wohnzimmerlampe erst eine Meldung an einen Server in Übersee schicken, bevor sie angeht? Für mich sollte ein klares Gesetz vorschreiben, dass Grundfunktionen jedes Smart-Home-Geräts auch lokal ohne Internetverbindung, ohne Hersteller-Cloud und ohne zwangsweise Registrierung eines Benutzerkontos laufen müssen.',
                marks: [
                  ['Grundfunktionen jedes Smart-Home-Geräts auch lokal ohne Internetverbindung, ohne Hersteller-Cloud und ohne zwangsweise Registrierung eines Benutzerkontos laufen müssen', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Brigitte (64)',
                meta: 'Kommentar d',
                de: 'In dieser Debatte kommen die praktischen Vorteile viel zu kurz. Seit ich programmierbare Heizventile und einen dezenten Bewegungssensor im Flur nutze, spare ich im Winter spürbar Heizkosten, und meine Kinder in einer anderen Stadt wissen beruhigt, dass im Notfall sofort eine Meldung eingeht. Übertriebene Angst vor Daten sollte solche Hilfen im Alter nicht ausbremsen.',
                marks: [
                  ['spare ich im Winter spürbar Heizkosten', 'answer'],
                  ['im Notfall sofort eine Meldung eingeht. Übertriebene Angst vor Daten sollte solche Hilfen im Alter nicht ausbremsen', 'answer'],
                ],
              },
              {
                key: 'e',
                title: 'Oliver (39)',
                meta: 'Kommentar e',
                de: 'Mein größtes Ärgernis rund ums Wohnen sind derzeit gar nicht die Geräte, sondern die undurchsichtigen Stromtarife. Jeden Herbst vergleiche ich stundenlang Grundgebühren und Preisgarantien, weil mein bisheriger Anbieter nach dem ersten Vertragsjahr plötzlich dreißig Prozent mehr verlangt.',
                marks: [
                  ['die undurchsichtigen Stromtarife', 'trap'],
                  ['vergleiche ich stundenlang Grundgebühren und Preisgarantien', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Svenja (24)',
                meta: 'Kommentar f',
                de: 'Wer ein eigenes Haus besitzt, kann selbst entscheiden, welche Technik er anschafft. In unserem frisch sanierten Mietshaus hingegen hat die Verwaltung digitale Türschlösser und Funkzähler eingebaut, für die man zwingend eine Smartphone-App installieren soll. Genau dort bräuchte es klare Mieterschutzregeln, damit eine analoge Nutzung ohne App immer möglich bleibt.',
                marks: [
                  ['digitale Türschlösser und Funkzähler eingebaut, für die man zwingend eine Smartphone-App installieren soll', 'clue'],
                  ['klare Mieterschutzregeln, damit eine analoge Nutzung ohne App immer möglich bleibt', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Matthias (47)',
                meta: 'Kommentar g',
                de: 'Strenge Gesetze auf dem Papier sind schön und gut, lösen das Problem aber nicht im Alleingang. Solange Käuferinnen und Käufer bei ihrer WLAN-Kamera das werksseitige Standardpasswort nie ändern und jeder unbekannten App blind alle Berechtigungen erteilen, bleiben selbst gut geprüfte Geräte ein offenes Scheunentor.',
                marks: [
                  ['Strenge Gesetze auf dem Papier sind schön und gut, lösen das Problem aber nicht im Alleingang', 'answer'],
                  ['das werksseitige Standardpasswort nie ändern und jeder unbekannten App blind alle Berechtigungen erteilen', 'clue'],
                ],
              },
              {
                key: 'h',
                title: 'Petra (58)',
                meta: 'Kommentar h',
                de: 'Ich möchte vor dem Regal im Elektronikmarkt nicht erst juristische Studien betreiben müssen. Sinnvoll wäre eine einheitliche, leicht lesbare Datenschutz-Ampel direkt auf jedem Karton: Grün für lokale Speicherung ohne Werbeweitergabe, Gelb für eingeschränkte Cloud-Nutzung und Rot für Datenkraken. Dann können Kunden in fünf Sekunden selbst entscheiden.',
                marks: [
                  ['eine einheitliche, leicht lesbare Datenschutz-Ampel direkt auf jedem Karton', 'answer'],
                  ['können Kunden in fünf Sekunden selbst entscheiden', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer verlangt, dass vernetzte Haushaltsgeräte auch ohne ständige Cloud-Verbindung und Benutzerkonto funktionieren müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Cloud-Stichwort-Falle (c vs. h)',
              en: 'Cloud-keyword split',
              ne: '“Cloud” शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'dass Grundfunktionen jedes Smart-Home-Geräts auch lokal ohne Internetverbindung, ohne Hersteller-Cloud und ohne zwangsweise Registrierung eines Benutzerkontos laufen müssen.',
            explain: {
              en: 'Petra mentions cloud use on a traffic-light label, whereas Tarek (c) demands a law requiring basic functions to work locally without cloud servers or mandatory accounts.',
              ne: 'Petra ले लेबलमा क्लाउड उल्लेख गर्ने मात्र भन्छिन्; तर क्लाउड र खाता दर्ताबिना नै उपकरण चल्ने कानुन चाहिन्छ भन्ने Tarek (c) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer fordert für Mieterinnen und Mieter das Recht, moderne Haustechnik auch ohne verpflichtende App nutzen zu können?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'f',
            trapTag: {
              de: 'App-Stichwort-Falle (a vs. f vs. g)',
              en: 'App-keyword split',
              ne: '“App” शब्दमा झुक्किने जाल',
            },
            evidence: 'In unserem frisch sanierten Mietshaus hingegen hat die Verwaltung digitale Türschlösser und Funkzähler eingebaut, für die man zwingend eine Smartphone-App installieren soll. Genau dort bräuchte es klare Mieterschutzregeln, damit eine analoge Nutzung ohne App immer möglich bleibt.',
            explain: {
              en: 'Svenja (f) argues that tenants should be protected by rules ensuring an analog, app-free option for smart locks and meters.',
              ne: 'भाडामा बस्नेलाई एपबिना नै ढोका र मिटर प्रयोग गर्न पाउने विकल्प सुरक्षित गर्ने कानुन चाहिन्छ भन्ने Svenja (f) हुन्।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer plädiert für längere gesetzliche Update-Pflichten, damit funktionierende Geräte nicht vorzeitig zu Elektroschrott werden?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Heizung-Stichwort-Falle (a vs. d)',
              en: 'Heating-keyword split',
              ne: 'हिटर प्रसंग छुट्याउने जाल',
            },
            evidence: 'Wenn der Gesetzgeber nicht mindestens sieben Jahre Sicherheits- und Funktionsupdates vorschreibt, produzieren wir sinnlos Berge von Elektroschrott.',
            explain: {
              en: 'Both Miriam and Brigitte mention smart heating, but Miriam (a) demands at least seven years of mandatory updates to stop working devices becoming e-waste.',
              ne: 'Miriam र Brigitte दुवैले हिटरको कुरा गरे पनि कम्तीमा ७ वर्षको अपडेट अनिवार्य नगरे इलेक्ट्रोनिक फोहोर बढ्छ भन्ने Miriam (a) हुन्।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer schlägt eine farbige, leicht verständliche Kennzeichnung nach dem Ampelprinzip direkt auf der Verpackung vor?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Laden-Stichwort-Falle (b vs. h)',
              en: 'Store-keyword split',
              ne: 'पसल प्रसंग छुट्याउने जाल',
            },
            evidence: 'Sinnvoll wäre eine einheitliche, leicht lesbare Datenschutz-Ampel direkt auf jedem Karton: Grün für lokale Speicherung ohne Werbeweitergabe, Gelb für eingeschränkte Cloud-Nutzung und Rot für Datenkraken.',
            explain: {
              en: 'Petra (h) proposes a green/yellow/red privacy traffic-light label on every box so shoppers can decide in five seconds.',
              ne: 'हरेक बाकसमा हरियो-पहेँलो-रातो गोपनीयता ट्राफिक लाइट लेबल राख्नुपर्छ भन्ने प्रस्ताव Petra (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer hebt hervor, dass vernetzte Wohnungsgeräte beim Energiesparen helfen und älteren Menschen mehr Sicherheit geben?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Energie-Stichwort-Falle (d vs. e)',
              en: 'Energy-keyword split (heating vs. electricity tariff)',
              ne: 'ऊर्जा शब्दमा झुक्किने जाल',
            },
            evidence: 'Seit ich programmierbare Heizventile und einen dezenten Bewegungssensor im Flur nutze, spare ich im Winter spürbar Heizkosten, und meine Kinder in einer anderen Stadt wissen beruhigt, dass im Notfall sofort eine Meldung eingeht.',
            explain: {
              en: 'Oliver (e) is the unused distractor complaining about electricity tariffs, whereas Brigitte (d) praises her smart radiator valves and hallway safety sensor.',
              ne: 'Oliver (e) बिजुलीको ट्यारिफबारे भएकाले बाँकी रहने जाल हो; स्मार्ट भल्भ र सेन्सरले खर्च बचत र वृद्ध सुरक्षामा सघाएको बताउने Brigitte (d) हुन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer ist überzeugt, dass neue Gesetze allein wenig bewirken, wenn Nutzende grundlegende Sicherheitsregeln vernachlässigen?',
            options: [
              { key: 'a', label: 'a', text: 'Miriam' },
              { key: 'b', label: 'b', text: 'Henning' },
              { key: 'c', label: 'c', text: 'Tarek' },
              { key: 'd', label: 'd', text: 'Brigitte' },
              { key: 'e', label: 'e', text: 'Oliver' },
              { key: 'f', label: 'f', text: 'Svenja' },
              { key: 'g', label: 'g', text: 'Matthias' },
              { key: 'h', label: 'h', text: 'Petra' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Gesetzes-Grenzen-Abgrenzung (b vs. g)',
              en: 'Anti-law vs. user-responsibility split',
              ne: 'कानुन विरोध र प्रयोगकर्ताको जिम्मेवारी छुट्याउने',
            },
            evidence: 'Strenge Gesetze auf dem Papier sind schön und gut, lösen das Problem aber nicht im Alleingang. Solange Käuferinnen und Käufer bei ihrer WLAN-Kamera das werksseitige Standardpasswort nie ändern',
            explain: {
              en: 'Henning (b) opposes laws on cost grounds, whereas Matthias (g) says laws alone aren’t enough if buyers keep default passwords and grant every app permission blindly.',
              ne: 'Henning (b) मूल्य बढ्छ भनेर कानुनको विरोध गर्छन्; तर प्रयोगकर्ताले डिफल्ट पासवर्ड नफेरेसम्म कानुन एक्लैले पुग्दैन भन्ने Matthias (g) हुन्।',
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
          'Sie lesen Auszüge aus den Allgemeinen Geschäfts- und Widerrufsbedingungen des Online-Kaufhauses „Nordlicht“. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Allgemeine Geschäfts- und Widerrufsbedingungen des Online-Kaufhauses „Nordlicht“ (Auszug)',
            subhead: 'Verbindliche Verbraucherinformationen zu Rückgabe, Mängelhaftung und Abonnement-Verträgen',
            paragraphs: [
              {
                de: '(28) · Regulär bestellte Waren können Verbraucherinnen und Verbraucher binnen vierzehn Tagen nach Erhalt ohne Angabe von Gründen widerrufen. Ausdrücklich ausgeschlossen von diesem gesetzlichen Widerrufsrecht sind jedoch Artikel, die nach individuellen Kundenvorgaben angefertigt wurden – etwa gravierter Schmuck oder auf Maß zugeschnittene Vorhänge –, schnell verderbliche Lebensmittel sowie versiegelte Hygiene- und Pflegeprodukte, sobald deren Schutzsiegel nach der Lieferung entfernt wurde.',
                marks: [
                  ['Ausdrücklich ausgeschlossen von diesem gesetzlichen Widerrufsrecht sind jedoch Artikel', 'answer'],
                  ['nach individuellen Kundenvorgaben angefertigt wurden', 'answer'],
                  ['versiegelte Hygiene- und Pflegeprodukte, sobald deren Schutzsiegel nach der Lieferung entfernt wurde', 'clue'],
                ],
              },
              {
                de: '(29) · Sollte ein bestellter Artikel bereits beschädigt eintreffen oder innerhalb der zweijährigen gesetzlichen Gewährleistungsfrist einen technischen Mangel aufweisen, melden Kundinnen und Kunden dies bitte unter Angabe der Bestellnummer im Online-Portal oder per E-Mail an unseren Kundenservice. Nach Bestätigung des Mangels stellt Nordlicht ein kostenfreies Rücksendeetikett bereit; die Kundschaft kann grundsätzlich zwischen unentgeltlicher Reparatur und einer mangelfreien Ersatzlieferung wählen.',
                marks: [
                  ['bereits beschädigt eintreffen oder innerhalb der zweijährigen gesetzlichen Gewährleistungsfrist einen technischen Mangel aufweisen', 'answer'],
                  ['ein kostenfreies Rücksendeetikett bereit', 'clue'],
                  ['zwischen unentgeltlicher Reparatur und einer mangelfreien Ersatzlieferung wählen', 'answer'],
                ],
              },
              {
                de: '(30) · Unsere monatlichen Spar-Abonnements für wiederkehrende Haushaltsartikel unterliegen nach dem ersten Liefermonat keiner Mindestvertragslaufzeit mehr. Die Beendigung des Abonnements ist jederzeit mit einer Frist von sieben Tagen vor der nächsten geplanten Lieferung möglich; dafür steht am unteren Rand unserer Webseite eine deutlich gekennzeichnete Schaltfläche „Vertrag hier kündigen“ bereit, die auch ohne vorherige Anmeldung im Kundenkonto genutzt werden kann und umgehend eine Bestätigung per E-Mail versendet.',
                marks: [
                  ['monatlichen Spar-Abonnements', 'answer'],
                  ['keiner Mindestvertragslaufzeit mehr', 'answer'],
                  ['eine deutlich gekennzeichnete Schaltfläche „Vertrag hier kündigen“ bereit, die auch ohne vorherige Anmeldung im Kundenkonto genutzt werden kann', 'answer'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Laufzeit und vereinfachte Kündigung von Spar-Abonnements' },
              { key: 'b', de: 'Kostenfreie Rücksendung und Gutschriften bei Sonderaktionen' },
              { key: 'c', de: 'Vorgehen bei Transportschäden und fehlerhafter Lieferung' },
              { key: 'd', de: 'Datenschutz bei der Nutzung von Kundenkonten und Newslettern' },
              { key: 'e', de: 'Ausnahmen vom gesetzlichen Widerrufsrecht bei bestimmten Waren' },
              { key: 'f', de: 'Nachträgliche Preiserhöhungen bei langfristigen Jahresverträgen' },
              { key: 'g', de: 'Haftungsausschluss des Händlers bei verspäteter Paketzustellung' },
              { key: 'h', de: 'Zahlungsarten, Ratenzahlung und Mahngebühren bei Zahlungsverzug' },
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
              de: 'Erster-Satz-Falle',
              en: 'Opening-sentence trap',
              ne: 'पहिलो वाक्यमा मात्र अल्झिने जाल',
            },
            evidence: 'Ausdrücklich ausgeschlossen von diesem gesetzlichen Widerrufsrecht sind jedoch Artikel, die nach individuellen Kundenvorgaben angefertigt wurden ... schnell verderbliche Lebensmittel sowie versiegelte Hygiene- und Pflegeprodukte',
            explain: {
              en: 'While sentence 1 mentions the general 14-day revocation rule, the core of paragraph (28) lists specific categories excluded from revocation (custom items, perishables, unsealed hygiene products), matching heading e.',
              ne: 'पहिलो वाक्यमा सामान्य १४ दिने नियम उल्लेख भए पनि अनुच्छेद (28) को मुख्य विषय फिर्ता गर्न नपाइने अपवाद वस्तुहरू (निजीकृत, चाँडै बिग्रने र सिल खोलिएका सामान) हो, जुन शीर्षक e सँग मिल्छ।',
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
            answer: 'c',
            trapTag: {
              de: 'Einzelwort-Falle („kostenfreies Rücksendeetikett“)',
              en: 'Single-word trap (free return label)',
              ne: 'एउटा शब्दमा झुक्किने जाल (नि:शुल्क फिर्ता लेबल)',
            },
            evidence: 'Sollte ein bestellter Artikel bereits beschädigt eintreffen oder innerhalb der zweijährigen gesetzlichen Gewährleistungsfrist einen technischen Mangel aufweisen, melden Kundinnen und Kunden dies bitte ... unentgeltlicher Reparatur und einer mangelfreien Ersatzlieferung wählen.',
            explain: {
              en: 'Paragraph (29) specifies how to report damaged arrivals or technical defects and choose repair or replacement (heading c). Heading b invents special-sale credits, and g invents a late-delivery disclaimer.',
              ne: 'अनुच्छेद (29) ले बिग्रिएको वा टुटफुट भएको सामान रिपोर्ट गर्ने र मर्मत वा साटफेर छान्ने प्रक्रिया बताउँछ (शीर्षक c)। शीर्षक b र g मा पाठमा नभएका कुरा छन्।',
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
            answer: 'a',
            trapTag: {
              de: 'Nebendetail-Falle („Kundenkonto“)',
              en: 'Side-detail trap (customer account)',
              ne: 'सानो शब्द (Kundenkonto) मा झुक्किने जाल',
            },
            evidence: 'Unsere monatlichen Spar-Abonnements ... unterliegen nach dem ersten Liefermonat keiner Mindestvertragslaufzeit mehr ... Schaltfläche „Vertrag hier kündigen“ bereit, die auch ohne vorherige Anmeldung im Kundenkonto genutzt werden kann',
            explain: {
              en: 'Paragraph (30) covers the duration and easy one-button cancellation of savings subscriptions (heading a). Heading d latches onto “Kundenkonto” and invents newsletter privacy rules.',
              ne: 'अनुच्छेद (30) ले बचत सब्स्क्रिप्सनको अवधि र एकै बटनबाट सजिलै रद्द गर्ने नियम समेट्छ (शीर्षक a)। शीर्षक d “Kundenkonto” शब्द मात्र देखेर झुक्याउने जाल हो।',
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
          'Sie schreiben einen Forumsbeitrag für ein Verbraucherportal zum Thema „Online-Bewertungen von Produkten und Restaurants – verlässliche Orientierung oder Manipulation?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung zu Online-Bewertungen von Produkten und Restaurants.',
            en: 'State your own opinion on online reviews of products and restaurants.',
            ne: 'सामान र रेस्टुरेन्टका अनलाइन रिभ्युबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum Online-Bewertungen heute so häufig als Entscheidungshilfe genutzt werden.',
            en: 'Give reasons why online reviews are used so widely as a decision aid today.',
            ne: 'आजभोलि निर्णय लिन अनलाइन रिभ्यु यति धेरै किन प्रयोग गरिन्छ भन्ने कारण दिनुहोस्।',
          },
          {
            de: 'Nennen Sie andere Möglichkeiten, sich vor einem Kauf oder Restaurantbesuch zuverlässig zu informieren.',
            en: 'Name other ways to get reliable information before buying a product or visiting a restaurant.',
            ne: 'किनमेल वा रेस्टुरेन्ट जानुअघि भरपर्दो जानकारी पाउने अरू उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile dieser anderen Möglichkeiten.',
            en: 'Explain the advantages of those other sources of information.',
            ne: 'ती अरू उपायका फाइदाहरू स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed evenly with realistic examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित बराबर रूपमा लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Clear 4-paragraph forum post with smooth B2 connectors (“Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Zwar … dennoch”, “Einerseits … andererseits”, “Darüber hinaus”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Reliable verb-final order in subordinate clauses (“weil”, “obwohl”, “sodass”), accurate case endings, and clean infinitive or passive clauses.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र सही वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Varied B2 consumer-protection wording (“Kaufentscheidung”, “gekaufte Gefälligkeitsurteile”, “unabhängige Testinstitute”, “Fachberatung”) instead of repeating “gut / schlecht / Leute”.',
            ne: '“gut / schlecht / Leute” नदोहोर्‍याई “Kaufentscheidung”, “gekaufte Gefälligkeitsurteile”, “unabhängige Testinstitute” जस्ता विविध B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In der aktuellen Diskussion über Online-Bewertungen bin ich der Ansicht, dass Sterne und Kundenkommentare zwar einen ersten Eindruck vermitteln können, man ihnen jedoch keineswegs blind vertrauen sollte. Da immer häufiger gekaufte Gefälligkeitsurteile und automatisierte Texte im Umlauf sind, darf man sich bei wichtigen Ausgaben nicht allein auf einen hohen Punkteschnitt verlassen.

Dass Verbraucherinnen und Verbraucher trotzdem so oft zu Online-Bewertungen greifen, liegt vor allem an deren Schnelligkeit und großer Vielfalt. Einerseits lassen sich innerhalb weniger Sekunden hunderte Alltagserfahrungen zu einem Produkt oder Restaurant vergleichen; andererseits schafft das Lesen fremder Berichte in einem unübersichtlichen Angebot ein Gefühl von Sicherheit vor Fehlkäufen.

Neben anonymen Internetbewertungen gibt es jedoch deutlich verlässlichere Informationsquellen. Vor größeren Anschaffungen bieten sich beispielsweise unabhängige Testberichte von Verbraucherschutzorganisationen wie der Stiftung Warentest an. Darüber hinaus helfen persönliche Empfehlungen aus dem Freundeskreis sowie eine sachkundige Beratung im örtlichen Fachgeschäft weiter.

Der entscheidende Vorteil dieser Alternativen besteht in ihrer Nachvollziehbarkeit und Objektivität. Unabhängige Labore prüfen Sicherheit und Langlebigkeit nach klaren, werbefreien Kriterien, während Bekannte den eigenen Geschmack genau kennen. Zusammenfassend sollten Online-Bewertungen nur kritisch geprüft und stets mit vertrauenswürdigen Quellen kombiniert werden.`,
          marks: [
            ['bin ich der Ansicht, dass Sterne und Kundenkommentare zwar einen ersten Eindruck vermitteln können, man ihnen jedoch keineswegs blind vertrauen sollte', 'answer'],
            ['Da immer häufiger gekaufte Gefälligkeitsurteile', 'clue'],
            ['Einerseits lassen sich innerhalb weniger Sekunden hunderte Alltagserfahrungen zu einem Produkt oder Restaurant vergleichen', 'answer'],
            ['andererseits schafft das Lesen fremder Berichte in einem unübersichtlichen Angebot ein Gefühl von Sicherheit vor Fehlkäufen', 'answer'],
            ['unabhängige Testberichte von Verbraucherschutzorganisationen wie der Stiftung Warentest', 'answer'],
            ['persönliche Empfehlungen aus dem Freundeskreis sowie eine sachkundige Beratung im örtlichen Fachgeschäft', 'answer'],
            ['Der entscheidende Vorteil dieser Alternativen besteht in ihrer Nachvollziehbarkeit und Objektivität', 'answer'],
            ['Zusammenfassend sollten Online-Bewertungen nur kritisch geprüft und stets mit vertrauenswürdigen Quellen kombiniert werden', 'clue'],
          ],
          why: {
            en: '181 words. Dedicates one balanced paragraph to each bullet, weaves in precise B2 consumer vocabulary (“gekaufte Gefälligkeitsurteile”, “Fehlkäufen”, “Nachvollziehbarkeit”, “Stiftung Warentest”), and connects every paragraph smoothly with B2 linkers.',
            ne: '१८१ शब्द। चारै बुँदालाई एक-एक सन्तुलित अनुच्छेद दिइएको छ, सटीक B2 उपभोक्ता शब्दावली (“gekaufte Gefälligkeitsurteile”, “Fehlkäufen”, “Nachvollziehbarkeit”) र “Einerseits … andererseits” तथा “Zusammenfassend” जस्ता संयोजकले लेखलाई उत्कृष्ट बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde Online-Bewertungen manchmal gut, aber manchmal auch schlecht, weil viele Kommentare im Internet nicht echt sind. Man weiß nie sicher, ob das Restaurant wirklich gutes Essen hat oder ob die Sterne gekauft wurden.

Viele Leute lesen heute Bewertungen, weil jeder ein Handy hat und es sehr schnell geht. Niemand möchte Geld verlieren oder schlechte Sachen kaufen.

Man kann aber auch Freunde fragen oder selbst in ein Geschäft gehen. Das ist besser, weil Freunde ehrlich sind und nicht lügen. Also sollte man nicht immer alles glauben, was im Internet steht.`,
          marks: [
            ['manchmal gut, aber manchmal auch schlecht', 'trap'],
            ['weil jeder ein Handy hat und es sehr schnell geht', 'clue'],
            ['schlechte Sachen kaufen', 'trap'],
            ['Das ist besser, weil Freunde ehrlich sind und nicht lügen', 'trap'],
          ],
          why: {
            en: 'Only 90 words (well below the 150-word B2 requirement), relies on basic A2/B1 vocabulary (“gut”, “schlecht”, “Leute”, “Sachen”), covers bullets 3 and 4 in two thin sentences, and repeats “weil” without B2 discourse markers.',
            ne: 'जम्मा ९० शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “gut / schlecht / Leute / Sachen” दोहोरिएको छ, बुँदा ३ र ४ अत्यन्तै छोटो छन्, र B2 स्तरका संयोजकहरू प्रयोग भएका छैनन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Budget 45w per bullet', ne: '१. प्रत्येक बुँदामा ~४५ शब्द राख्नुहोस्' },
            en: 'Give each of the 4 points its own clear paragraph so you naturally land between 165 and 185 words with zero missing content.',
            ne: 'चारै बुँदालाई छुट्टाछुट्टै अनुच्छेद दिनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Use nuanced stance', ne: '२. सन्तुलित तर्क प्रस्तुत गर्नुहोस्' },
            en: 'Open with a balanced B2 thesis (“zwar …, jedoch …”) instead of flat “Ich finde es gut/schlecht”.',
            ne: 'सीधा “gut/schlecht” को सट्टा “zwar …, jedoch …” प्रयोग गरेर सन्तुलित B2 धारणा सुरु गर्नुहोस्।',
          },
          {
            label: { en: '3. Audit grammar & count', ne: '३. व्याकरण र शब्दसंख्या जाँच्नुहोस्' },
            en: 'Reserve 5 minutes at the end to verify word count (>150), verb-final subordinate clauses, and noun capitalization.',
            ne: 'अन्तिम ५ मिनेटमा शब्द संख्या (>१५०), सहायक वाक्यको अन्तिम क्रिया र नामको ठूलो अक्षर जाँच्नुहोस्।',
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
          'Sie hatten beim Streaming-Anbieter „KlangWelt Media“ (Vertragsnummer KW-482910) ein Zwölfmonats-Abonnement abgeschlossen. Nach Ablauf des ersten Jahres wurde Ihr Vertrag letzte Woche automatisch um ein weiteres volles Jahr verlängert, und es wurden 119,88 Euro von Ihrem Konto abgebucht – obwohl Sie den Vertrag kündigen wollten und Verbraucherverträge nach der Erstlaufzeit monatlich kündbar sein müssen. Schreiben Sie eine formelle Nachricht an den Kundenservice von KlangWelt Media. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Fordern Sie eine schriftliche Bestätigung der Kündigung sowie die Rückerstattung des abgebuchten Betrags innerhalb einer konkreten Frist.',
            en: 'Demand written confirmation of cancellation and a refund of the debited amount within a specific deadline. (Scrambled — put this 3rd!)',
            ne: 'रद्द भएको लिखित पुष्टि र काटिएको रकम निश्चित म्यादभित्र फिर्ता गर्न माग गर्नुहोस्। (क्रम नमिलेको कार्ड — तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Bedanken Sie sich im Voraus für eine schnelle Klärung und weisen Sie höflich auf weitere Schritte (z. B. Verbraucherzentrale) bei ausbleibender Antwort hin.',
            en: 'Thank them in advance for prompt resolution and politely mention next steps (e.g. consumer center) if no reply arrives. (Put this 4th, before signing off!)',
            ne: 'छिटो समाधानको लागि अग्रिम धन्यवाद दिँदै जवाफ नआएमा उपभोक्ता केन्द्रमा जाने कुरा शिष्टतापूर्वक जनाउनुहोस्। (अन्त्यमा चौथोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (ungewollte automatische Vertragsverlängerung und Abbuchung von 119,88 Euro).',
            en: 'State the reason for your message (unwanted automatic renewal and 119.88 euro debit). (Put this 1st right after the greeting!)',
            ne: 'सन्देश लेख्नुको मुख्य कारण (अनिच्छित स्वत: नवीकरण र ११९.८८ युरो काटिएको कुरा) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Berufen Sie sich auf das gesetzliche Kündigungsrecht nach Ablauf der Erstlaufzeit (monatliche Kündbarkeit statt automatischer Jahresverlängerung).',
            en: 'Cite your statutory cancellation right after the initial term (monthly cancellation instead of automatic annual renewal). (Put this 2nd, right after the occasion!)',
            ne: 'सुरुको अवधि सकिएपछि वार्षिक नवीकरण नभई मासिक रूपमा रद्द गर्न पाउने कानुनी अधिकार उल्लेख गर्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled prompt cards clearly covered with contract number, exact euro amount, legal basis, and concrete refund deadline. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कानुनी आधार, म्यादसहित फिर्ता माग, शिष्ट चेतावनी) स्पष्ट समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Rechtsgrundlage → Forderung & Frist → Schlussformel) in a firm, factual business tone.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा (Betreff → विषय → कानुनी आधार → माग र म्याद → शिष्ट अन्त्य) मिलाई तथ्यपरक शैलीमा लेख्ने।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, lowercase first word after the greeting comma, and accurate legal-complaint phrasing.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, सम्बोधनपछिको अल्पविराम र सानो अक्षर नियमको पालना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal consumer-complaint phrases (“hiermit widerspreche ich”, “Erstlaufzeit”, “unzulässig”, “Rückerstattung”, “innerhalb von vierzehn Tagen”).',
            ne: 'औपचारिक उजुरी शब्दावली (“hiermit widerspreche ich”, “Erstlaufzeit”, “unzulässig”, “Rückerstattung”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Widerspruch gegen automatische Vertragsverlängerung – Vertragsnummer KW-482910

Sehr geehrte Damen und Herren,

hiermit widerspreche ich ausdrücklich der ungewollten automatischen Verlängerung meines Abonnements mit der Vertragsnummer KW-482910 sowie der Abbuchung von 119,88 Euro aus der vergangenen Woche.

Nach dem geltenden Gesetz für faire Verbraucherverträge ist eine erneute automatische Bindung um zwölf Monate nach Ablauf der Erstlaufzeit unzulässig. Da mein Vertrag nach dem ersten Jahr jederzeit mit einer Frist von einem Monat kündbar sein muss, kündige ich das Abonnement hiermit zum nächstmöglichen Zeitpunkt.

Ich bitte Sie daher, mir die Kündigung schriftlich zu bestätigen und den zu viel abgebuchten Betrag innerhalb von vierzehn Tagen auf mein Konto zurückzuerstatten.

Für eine zügige Bearbeitung danke ich Ihnen im Voraus. Sollte bis zum Ablauf dieser Frist keine Rückmeldung erfolgen, sehe ich mich leider gezwungen, die Verbraucherzentrale einzuschalten.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Widerspruch gegen automatische Vertragsverlängerung – Vertragsnummer KW-482910', 'clue'],
            ['hiermit widerspreche ich ausdrücklich der ungewollten automatischen Verlängerung meines Abonnements', 'answer'],
            ['Nach dem geltenden Gesetz für faire Verbraucherverträge ist eine erneute automatische Bindung um zwölf Monate nach Ablauf der Erstlaufzeit unzulässig', 'answer'],
            ['mir die Kündigung schriftlich zu bestätigen und den zu viel abgebuchten Betrag innerhalb von vierzehn Tagen auf mein Konto zurückzuerstatten', 'answer'],
            ['Für eine zügige Bearbeitung danke ich Ihnen im Voraus', 'clue'],
            ['sehe ich mich leider gezwungen, die Verbraucherzentrale einzuschalten', 'answer'],
          ],
          why: {
            en: '137 words. Cleanly unscrambles all 4 cards (Card 3 → Card 4 → Card 1 → Card 2), opens with an unambiguous Betreff including contract ID KW-482910, maintains a firm yet polite formal business tone (“hiermit widerspreche ich”, “sehe ich mich leider gezwungen”), and sets a clear 14-day refund deadline.',
            ne: '१३७ शब्द। छरिएका ४ कार्डलाई तर्कसंगत औपचारिक क्रममा (३ → ४ → १ → २) मिलाइएको छ, करार नम्बरसहित स्पष्ट Betreff छ, कडा तर शिष्ट औपचारिक भाषा र १४ दिनको ठोस फिर्ता म्याद तोकिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo KlangWelt,

schicken Sie mir bitte mein Geld zurück und bestätigen Sie alles! Vielen Dank, sonst gehe ich bald zu einer Stelle für Verbraucher. Sie haben nämlich einfach 119,88 Euro abgebucht und mein Abo verlängert, obwohl ich das gar nicht wollte. Nach einem Jahr darf man eigentlich jeden Monat kündigen, das ist eine Frechheit.

Viele Grüße
Lakshmi`,
          marks: [
            ['Hallo KlangWelt', 'trap'],
            ['schicken Sie mir bitte mein Geld zurück', 'trap'],
            ['sonst gehe ich bald zu einer Stelle für Verbraucher', 'trap'],
            ['Sie haben nämlich einfach 119,88 Euro abgebucht', 'clue'],
            ['das ist eine Frechheit', 'trap'],
            ['Viele Grüße', 'trap'],
          ],
          why: {
            en: 'Only 57 words (dangerously close to the 50-word zero-point cutoff!). Copies the scrambled card order (demanding a refund and thanking them before explaining what happened), omits the Betreff, contract number, and refund deadline, uses casual greetings (“Hallo / Viele Grüße”), and sounds emotional (“eine Frechheit”) instead of factually formal.',
            ne: 'जम्मा ५७ शब्द (५० को शून्य-अंक सीमाको एकदम नजिक!)। छरिएकै क्रममा लेख्दा के भयो नबताई पैसा मागिएको छ, Betreff, करार नम्बर र म्याद छुटेको छ, र औपचारिक शैलीको सट्टा “Hallo / eine Frechheit / Viele Grüße” चलाइएको छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble logically', ne: '१. कार्डको क्रम पहिला मिलाउनुहोस्' },
            en: 'Number the 4 cards before writing: 1 Occasion & objection → 2 Legal basis → 3 Refund + concrete deadline → 4 Polite closing + next step.',
            ne: 'लेख्नुअघि क्रम मिलाउनुहोस्: १ विषय र आपत्ति → २ कानुनी आधार → ३ फिर्ता माग र म्याद → ४ शिष्ट अन्त्य।',
          },
          {
            label: { en: '2. Stay firm, never rude', ne: '२. दृढ तर शिष्ट भाषा राख्नुहोस्' },
            en: 'Avoid emotional outbursts like “Frechheit” — use calm B2 business phrasing (“hiermit widerspreche ich”, “sehe ich mich gezwungen”).',
            ne: '“Frechheit” जस्ता आक्रोशपूर्ण शब्द नलेख्नुहोस् — शान्त औपचारिक B2 भाषा (“hiermit widerspreche ich”, “sehe ich mich gezwungen”) प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Include key numbers', ne: '३. मुख्य विवरण नछुटाउनुहोस्' },
            en: 'Always write the contract number, exact euro sum, and a concrete deadline (e.g. 14 days), ending with “Mit freundlichen Grüßen” + full name.',
            ne: 'करार नम्बर, ठ्याक्कै रकम र १४ दिनको स्पष्ट म्याद अनिवार्य लेखेर अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम राख्नुहोस्।',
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
        promptTitle: 'Thema: Sicher im Internet einkaufen – unabhängige Testberichte, seriöse Prüfsiegel, lokale Beratung oder bewusster Vergleich?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Möglichkeiten, Fehlkäufe und Betrug beim Online-Einkauf zu vermeiden.',
            cue: 'Unabhängige Testberichte · seriöse Prüfsiegel · lokale Fachberatung · bewusster Preis- und Vertragsvergleich',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Kosten, Nutzen im Alltag).',
            cue: 'Fokus: zum Beispiel unabhängige Testberichte von Verbraucherorganisationen',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Vorteile und Grenzen dieser gewählten Möglichkeit sachlich gegeneinander ab.',
            cue: 'Einerseits (werbefreie Laborprüfungen, hohe Sicherheit) … andererseits (teils kostenpflichtig, nicht für jedes neue Nischenprodukt)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen informativen Vortrag! Wie überprüfst du eigentlich bei einem unbekannten Online-Shop, ob der Anbieter selbst seriös ist, bevor du dort deine Kontodaten eingibst?',
            en: 'Thanks for your informative talk! When you find an unfamiliar online shop, how do you actually check whether the store itself is trustworthy before entering your bank details?',
            ne: 'तपाईंको जानकारीमूलक प्रस्तुतिको लागि धन्यवाद! कुनै नचिनेको अनलाइन पसलमा बैंक विवरण हाल्नुअघि त्यो पसल भरपर्दो छ कि छैन कसरी जाँच्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Sollten Ihrer Meinung nach vor allem die Verbraucherinnen und Verbraucher vorsichtiger sein, oder muss der Staat Online-Plattformen deutlich strenger regulieren?',
            en: 'In your view, should consumers primarily be more careful themselves, or does the state need to regulate online platforms much more strictly?',
            ne: 'तपाईंको विचारमा मुख्यतया उपभोक्ता आफैँ बढी सचेत हुनुपर्छ कि सरकारले अनलाइन प्लेटफर्ममा अझ कडा नियम लगाउनुपर्छ?',
          },
          {
            speaker: 'Prüfer (Herr Seifert)',
            gender: 'male',
            de: 'Wie unterscheidet sich das Einkaufen im Internet hier in Deutschland von Ihren Erfahrungen aus dem Alltag in Nepal?',
            en: 'How does shopping online here in Germany differ from your everyday shopping experience in Nepal?',
            ne: 'यहाँ जर्मनीमा अनलाइन किनमेल गर्ने अनुभव नेपालको दैनिक किनमेल अनुभवभन्दा कसरी फरक छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute das Thema „Sicher im Internet einkaufen“ beleuchten. Da Online-Bestellungen längst zu unserem Alltag gehören, gibt es glücklicherweise verschiedene Strategien, um sich vor Fehlkäufen, versteckten Kosten oder Fake-Shops zu schützen. Man kann sich vorab in unabhängigen Testberichten informieren, auf bekannte und geprüfte Gütesiegel achten, vor größeren Anschaffungen eine persönliche Fachberatung im örtlichen Geschäft nutzen oder Angebote und Vertragsbedingungen ganz bewusst auf mehreren Portalen miteinander vergleichen.',
            marks: [
              ['In meinem Vortrag möchte ich heute das Thema „Sicher im Internet einkaufen“ beleuchten', 'clue'],
              ['in unabhängigen Testberichten informieren, auf bekannte und geprüfte Gütesiegel achten, vor größeren Anschaffungen eine persönliche Fachberatung im örtlichen Geschäft nutzen oder Angebote und Vertragsbedingungen ganz bewusst auf mehreren Portalen miteinander vergleichen', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die Nutzung unabhängiger Testberichte von Verbraucherorganisationen, wie zum Beispiel der Stiftung Warentest. Dabei kaufen geschulte Fachleute Produkte ganz anonym im regulären Handel und prüfen sie im Labor auf Sicherheit, Schadstoffe, Energieverbrauch und Haltbarkeit. Für einen kleinen Betrag von wenigen Euro oder sogar kostenlos über die öffentliche Stadtbibliothek kann man die Ergebnisse vor dem Kauf einsehen und so gezielt ein geprüftes Modell auswählen.',
            marks: [
              ['Genauer vorstellen möchte ich die Nutzung unabhängiger Testberichte von Verbraucherorganisationen', 'clue'],
              ['kaufen geschulte Fachleute Produkte ganz anonym im regulären Handel und prüfen sie im Labor auf Sicherheit, Schadstoffe, Energieverbrauch und Haltbarkeit', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit. Ein großer Vorteil besteht darin, dass diese Prüfungen frei von bezahlter Werbung sind und objektiv vergleichbare Fakten liefern – gerade bei Elektrogeräten oder Kindersitzen schützt das sogar die Gesundheit. Auf der anderen Seite haben Testberichte auch klare Grenzen: Viele ausführliche Artikel sind im Netz kostenpflichtig, und sehr neue oder seltene Nischenprodukte werden oft erst spät oder gar nicht getestet. Zusammenfassend bieten unabhängige Tests eine hervorragende Grundlage, die man ideal mit einem kritischen Preis- und Händlervergleich kombiniert. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Möglichkeit', 'clue'],
              ['dass diese Prüfungen frei von bezahlter Werbung sind und objektiv vergleichbare Fakten liefern', 'answer'],
              ['Auf der anderen Seite haben Testberichte auch klare Grenzen: Viele ausführliche Artikel sind im Netz kostenpflichtig', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Danke für deinen informativen Vortrag! Wie überprüfst du eigentlich bei einem unbekannten Online-Shop, ob der Anbieter selbst seriös ist, bevor du dort deine Kontodaten eingibst?',
            marks: [
              ['ob der Anbieter selbst seriös ist', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr wichtige Frage! Zuerst schaue ich immer ins Impressum, ob eine vollständige Postadresse und eine Handelsregisternummer angegeben sind. Wenn ein Shop nur Vorkasse per Überweisung anbietet und plötzlich viel billiger ist als alle anderen Anbieter, breche ich den Kauf sofort ab. Außerdem prüfe ich fremde Adressen manchmal kurz mit dem kostenlosen Fake-Shop-Finder der Verbraucherzentrale.',
            marks: [
              ['Das ist eine sehr wichtige Frage', 'clue'],
              ['schaue ich immer ins Impressum, ob eine vollständige Postadresse und eine Handelsregisternummer angegeben sind', 'answer'],
              ['mit dem kostenlosen Fake-Shop-Finder der Verbraucherzentrale', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Sollten Ihrer Meinung nach vor allem die Verbraucherinnen und Verbraucher vorsichtiger sein, oder muss der Staat Online-Plattformen deutlich strenger regulieren?',
            marks: [
              ['der Staat Online-Plattformen deutlich strenger regulieren', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Meiner Ansicht nach greifen beide Ebenen ineinander, aber Eigenverantwortung allein reicht heute nicht mehr aus. Professionelle Betrüger gestalten gefälschte Webseiten mittlerweile so täuschend echt, dass selbst aufmerksame Käufer kaum eine Chance haben. Deshalb braucht es klare gesetzliche Vorgaben für große Plattformen, Händler vorab streng zu prüfen, verbunden mit praktischer Verbraucherbildung bereits in der Schule.',
            marks: [
              ['Eigenverantwortung allein reicht heute nicht mehr aus', 'answer'],
              ['klare gesetzliche Vorgaben für große Plattformen, Händler vorab streng zu prüfen, verbunden mit praktischer Verbraucherbildung bereits in der Schule', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Prepare short keywords rather than full sentences during your 15-minute prep. Announce every structural section aloud (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer BOTH partner and examiner questions with 2–3 concrete sentences.',
          ne: '१५ मिनेटको तयारीमा पूरै वाक्य होइन मुख्य शब्द मात्र टिप्नुहोस्। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी तथा परीक्षक दुवैका प्रश्नमा २–३ ठोस वाक्यमा जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split 15m prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for your talk and keep 7 minutes ready for Teil 2 debate arguments.',
            ne: 'भाग १ का ४ बुँदाका मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहसका लागि राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost each step', ne: '२. हरेक चरण स्पष्ट संकेत गर्नुहोस्' },
            en: 'Use crisp spoken signposts so examiners immediately tick off alternatives, deep-dive, pros/cons, and conclusion.',
            ne: 'विकल्प, विस्तृत व्याख्या, फाइदा-बेफाइदा र निष्कर्ष छुट्याउन स्पष्ट संकेत वाक्य बोल्नुहोस्।',
          },
          {
            label: { en: '3. Give concrete Q&A', ne: '३. प्रश्नोत्तरमा ठोस उदाहरण दिनुहोस्' },
            en: 'Back up follow-up answers with real consumer steps like checking the Impressum, payment options, or platform verification.',
            ne: 'Impressum जाँच्ने, भुक्तानी तरिका हेर्नेजस्ता ठोस व्यावहारिक उदाहरणसहित प्रश्नोत्तर सम्हाल्नुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten Online-Plattformen gesetzlich verpflichtet werden, nur noch nachweislich geprüfte Käuferbewertungen anzuzeigen?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn deutlich Stellung, ob eine strenge Nachweispflicht für sämtliche Online-Bewertungen sinnvoll ist.',
            cue: 'Ich spreche mich grundsätzlich dafür aus … / Eine ausnahmslose Pflicht sehe ich skeptisch …',
          },
          {
            head: '2. Verbraucherschutz & Fairness (Pro)',
            prompt: 'Eindämmung gekaufter Fake-Bewertungen · Schutz kleiner ehrlicher Betriebe vor Rufschädigung durch Konkurrenten · verlässlichere Kaufentscheidungen.',
            cue: 'Echtheit & fairer Wettbewerb',
          },
          {
            head: '3. Datenschutz & Grenzen (Kontra)',
            prompt: 'Geschenke, Barzahlungen im Restaurant oder Beratungsgespräche ohne Kauf schwer nachweisbar · zusätzliche Datenspeicherung bei Quittungsprüfung · Scheinkäufe bleiben möglich.',
            cue: 'Praktische Lücken & Datenschutz',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf eine praktikable Lösung.',
            cue: 'Könnten wir uns auf folgenden Mittelweg einigen …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Aber denk doch mal an Restaurants, Werkstätten oder Geschenke! Wenn ich im Café bar bezahle oder ein geschenktes Buch bewerte, habe ich gar keinen digitalen Kaufnachweis bei der Plattform.',
            en: 'But think about restaurants, repair shops, or gifts! If I pay cash at a café or review a gifted book, I don’t even have a digital purchase record on the platform.',
            ne: 'तर रेस्टुरेन्ट, वर्कसप वा उपहारको कुरा सोच्नुहोस् न! क्याफेमा नगद तिर्दा वा उपहार पाएको किताबको रिभ्यु लेख्दा प्लेटफर्ममा डिजिटल खरिद प्रमाण हुँदैन नि।',
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Außerdem mache ich mir Sorgen um den Datenschutz: Wenn ich für jede kurze Bewertung erst meine Rechnung oder Bankdaten hochladen muss, sammeln Plattformen noch genauere Profile über meinen Alltag.',
            en: 'I’m also worried about privacy: if I have to upload my receipt or bank data for every short review, platforms will build even more detailed profiles of my daily life.',
            ne: 'मलाई गोपनीयताको पनि चिन्ता छ: सानो रिभ्यु लेख्न हरेक पटक बिल वा बैंक विवरण अपलोड गर्नुपरे प्लेटफर्मले मेरो दैनिकीको झन् विस्तृत प्रोफाइल बनाउँछन्।',
          },
          {
            speaker: 'Prüferin (Frau Hoffmann)',
            gender: 'female',
            de: 'Was entgegnen Sie dem Einwand, dass professionelle Fälscher auch bei einer Nachweispflicht einfach echte Scheinkäufe tätigen könnten?',
            en: 'How do you respond to the objection that professional fakers could simply make real sham purchases even under a verification mandate?',
            ne: 'प्रमाण अनिवार्य बनाए पनि व्यावसायिक नक्कली रिभ्यु बनाउनेले देखावटी खरिद गरेर छल्न सक्छन् भन्ने तर्कलाई तपाईं के जवाफ दिनुहुन्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage beginnen. Ich befürworte grundsätzlich eine gesetzliche Pflicht, dass Online-Plattformen Bewertungen viel strenger prüfen und vorrangig nachweisliche Käufe anzeigen. Heute schaden gefälschte Lobeshymnen nicht nur den Verbraucherinnen und Verbrauchern, sondern auch ehrlichen kleinen Betrieben, die von Konkurrenten mit falschen Ein-Stern-Kommentaren gezielt schlechtgemacht werden.',
            marks: [
              ['Ich befürworte grundsätzlich eine gesetzliche Pflicht, dass Online-Plattformen Bewertungen viel strenger prüfen', 'answer'],
              ['auch ehrlichen kleinen Betrieben, die von Konkurrenten mit falschen Ein-Stern-Kommentaren gezielt schlechtgemacht werden', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Das Problem mit Rufschädigung und Fake-Lob sehe ich genauso, aber ein komplettes Verbot ungeprüfter Bewertungen geht mir zu weit. Überleg doch einmal: Wenn ich im Restaurant bar bezahle, ein Geburtstagsgeschenk bewerte oder in einer Werkstatt schlecht beraten werde und deshalb gar nichts kaufe, besitze ich überhaupt keinen Online-Kaufbeleg.',
            marks: [
              ['Das Problem mit Rufschädigung und Fake-Lob sehe ich genauso, aber', 'clue'],
              ['besitze ich überhaupt keinen Online-Kaufbeleg', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da bringst du einen wirklich realistischen Einwand ein – gerade bei Restaurants oder abgebrochenen Beratungen fehlt ein Online-Konto. Trotzdem ließe sich ein Besuch heute erstaunlich einfach nachweisen, etwa über einen anonymen Einmal-Code auf dem Kassenbon, der nichts über die Person verrät, aber klar belegt, dass man tatsächlich Gast war.',
            marks: [
              ['Da bringst du einen wirklich realistischen Einwand ein', 'clue'],
              ['über einen anonymen Einmal-Code auf dem Kassenbon, der nichts über die Person verrät, aber klar belegt, dass man tatsächlich Gast war', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Ein anonymer Code klingt datenschutzfreundlicher als das Hochladen ganzer Rechnungen, das stimmt. Aber mal ehrlich: Gegen organisierte Fake-Agenturen hilft selbst die strengste Kaufprüfung nur begrenzt, denn die lassen ihre Tester einfach regulär bestellen und erstatten das Geld heimlich zurück. Am Ende würden wir viel Bürokratie schaffen, ohne alle Betrüger zu stoppen.',
            marks: [
              ['Ein anonymer Code klingt datenschutzfreundlicher', 'clue'],
              ['lassen ihre Tester einfach regulär bestellen und erstatten das Geld heimlich zurück', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da hast du völlig recht – hundertprozentige Sicherheit gibt es durch Technik allein nicht. Wie wäre daher folgender Kompromiss: Auf großen Verkaufsportalen fließen ausschließlich nachweislich geprüfte Käufe in die sichtbare Gesamtnote ein, während ungeprüfte Erfahrungsberichte klar getrennt darunter lesbar bleiben. Gleichzeitig werden anonyme Bon-Codes für lokale Betriebe eingeführt und kommerzielle Bewertungs-Agenturen gesetzlich empfindlich bestraft.',
            marks: [
              ['Da hast du völlig recht', 'clue'],
              ['Wie wäre daher folgender Kompromiss', 'clue'],
              ['fließen ausschließlich nachweislich geprüfte Käufe in die sichtbare Gesamtnote ein, während ungeprüfte Erfahrungsberichte klar getrennt darunter lesbar bleiben', 'answer'],
              ['kommerzielle Bewertungs-Agenturen gesetzlich empfindlich bestraft', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Daniel)',
            gender: 'male',
            de: 'Diesem Mittelweg kann ich voll zustimmen! So bleibt der Sterneschnitt deutlich verlässlicher, ehrliche Erfahrungen ohne Kaufbeleg gehen nicht verloren, und die Datensparsamkeit bleibt gewahrt. Halten wir das genau so als gemeinsames Ergebnis fest.',
            marks: [
              ['Diesem Mittelweg kann ich voll zustimmen', 'clue'],
              ['Halten wir das genau so als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top Interaction scores go to candidates who explicitly address their partner’s latest objection (“Da bringst du einen wirklich realistischen Einwand ein …”, “Da hast du völlig recht …”) before proposing a realistic middle ground in the final minute.',
          ne: 'साथीको भर्खरैको आपत्ति समातेर (“Da bringst du einen wirklich realistischen Einwand ein …”, “Da hast du völlig recht …”) जवाफ फर्काए र अन्त्यमा व्यावहारिक सम्झौता निकाले B2 Interaction मा पूरा अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both sides', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong reasons for your position, 2 likely partner objections (cash visits, privacy, paid sham orders), and 1 balanced compromise.',
            ne: 'आफ्नो पक्षका २ बलिया तर्क, साथीले उठाउन सक्ने २ आपत्ति र १ सन्तुलित समाधान तयार राख्नुहोस्।',
          },
          {
            label: { en: '2. React every turn', ne: '२. हरेक पालोमा प्रत्यक्ष प्रतिक्रिया दिनुहोस्' },
            en: 'Keep turns concise (30–40 seconds): acknowledge your partner’s point first, then counter or refine it.',
            ne: 'एक पालो ३०–४० सेकेन्डमै सीमित राख्नुहोस्: पहिले साथीको कुरा स्वीकारेर अनि आफ्नो तर्क जोड्नुहोस्।',
          },
          {
            label: { en: '3. Seal a clear compromise', ne: '३. स्पष्ट सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, invite agreement with “Wie wäre daher folgender Kompromiss …” so both sides end constructively.',
            ne: 'चौथो मिनेटतिर “Wie wäre daher folgender Kompromiss …” भन्दै स्पष्ट साझा निष्कर्षमा बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_27
