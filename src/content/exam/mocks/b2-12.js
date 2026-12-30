// Goethe-Zertifikat B2 (2025 Format) — Full Official-Length Mock Exam 12
// Theme: Mentale Gesundheit & Lebensrhythmus (Burnout-Prävention, Schlafkultur & Schichtarbeit, Digital Detox, Psychotherapie-Wartezeiten, Betriebliches Gesundheitsprogramm)
// Official counts: Hören 30 (10/6/6/8 · plays 1/2/1/2) · Lesen 30 (9/6/6/6/3) · Schreiben 2 · Sprechen 2

export const MOCK_B2_12 = {
  id: 'b2-12',
  level: 'b2',
  title: 'Übungssatz 12 · Mentale Gesundheit & Lebensrhythmus',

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
            prompt: 'Im neuen Ruheraum des Büros dürfen Beschäftigte auch kurze Telefongespräche führen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
          },
          {
            num: '0b',
            format: 'mc3',
            prompt: 'Wie lange kann man eine Liege im Ruheraum maximal am Stück reservieren?',
            options: [
              { key: 'a', label: 'a', text: 'Fünfzehn Minuten.' },
              { key: 'b', label: 'b', text: 'Eine volle Stunde.' },
              { key: 'c', label: 'c', text: 'Dreißig Minuten.' },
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
                speaker: 'Hannah',
                gender: 'female',
                de: 'Sag mal, Moritz, kommst du heute Abend mit zum neuen Yoga-Kurs von unserem betrieblichen Gesundheitsprogramm? Du hattest dich im Januar doch direkt dafür angemeldet.',
                marks: [
                  ['Du hattest dich im Januar doch direkt dafür angemeldet', 'trap'],
                ],
              },
              {
                speaker: 'Moritz',
                gender: 'male',
                de: 'Stimmt, ich war am Anfang auch zweimal dabei, habe mich dann aber wieder abgemeldet. Der Kurs beginnt erst um halb sieben nach neun Stunden Bildschirmarbeit – da will ich nur noch nach Hause und nicht noch eine Stunde im Konferenzraum auf der Matte liegen. Stattdessen gehe ich jetzt in der Mittagspause zwanzig Minuten flott um den Block.',
                marks: [
                  ['ich war am Anfang auch zweimal dabei, habe mich dann aber wieder abgemeldet', 'answer'],
                  ['gehe ich jetzt in der Mittagspause zwanzig Minuten flott um den Block', 'clue'],
                ],
              },
              {
                speaker: 'Hannah',
                gender: 'female',
                de: 'Das kann ich gut verstehen. Ehrlich gesagt finde ich die neuen Obstkörbe und ergonomischen Stühle zwar nett gemeint, und verpflichtende Atemübungen vor jeder Teamsitzung würden sich eher wie ein weiterer Pflichttermin anfühlen. Wenn unsere Agentur Burnout wirklich vorbeugen will, helfen am meisten realistische Projektfristen und klare Vertretungsregeln, sobald jemand krank ausfällt.',
                marks: [
                  ['die neuen Obstkörbe und ergonomischen Stühle zwar nett gemeint', 'trap'],
                  ['verpflichtende Atemübungen vor jeder Teamsitzung würden sich eher wie ein weiterer Pflichttermin anfühlen', 'trap'],
                  ['helfen am meisten realistische Projektfristen und klare Vertretungsregeln, sobald jemand krank ausfällt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Moritz nimmt regelmäßig am neuen Yoga-Kurs des Arbeitgebers teil.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Anfangs-Anmeldung-vs.-Abbruch-Falle',
                  en: 'Initial-signup vs. quit trap',
                  ne: 'सुरुमा नाम लेखाएर पछि छाडेको जाल',
                },
                evidence: 'ich war am Anfang auch zweimal dabei, habe mich dann aber wieder abgemeldet.',
                explain: {
                  en: 'Moritz signed up in January and went twice, but quit because the 6:30 p.m. slot felt too late after a long workday.',
                  ne: 'Moritz ले जनवरीमा नाम त लेखाएका थिए र दुई पटक गए, तर बेलुका ढिलो हुने भएर उनले कोर्स छाडिसके।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was hält Hannah für die wirksamste Maßnahme gegen Erschöpfung im Team?',
                options: [
                  { key: 'a', label: 'a', text: 'Kostenlose Obstkörbe und bessere Bürostühle im Großraumbüro.' },
                  { key: 'b', label: 'b', text: 'Realistische Projektfristen und klare Vertretungsregeln bei Krankheit.' },
                  { key: 'c', label: 'c', text: 'Verpflichtende Atemübungen vor jeder wöchentlichen Teamsitzung.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Nett-gemeint-vs.-Wirksam-Falle',
                  en: 'Nice-extra vs. real-solution trap',
                  ne: 'सतही सुविधा र मुख्य उपाय छुट्याउने जाल',
                },
                evidence: 'helfen am meisten realistische Projektfristen und klare Vertretungsregeln, sobald jemand krank ausfällt.',
                explain: {
                  en: 'Hannah calls fruit baskets and chairs merely nice extras and rejects mandatory breathing drills; realistic deadlines and clear sick-leave backup matter most.',
                  ne: 'Hannah ले फलफूल र कुर्सीलाई सामान्य मात्र भन्छिन् अनि अनिवार्य श्वास अभ्यासलाई थप झन्झट मान्छिन्। उनको नजरमा व्यावहारिक समयसीमा र बिरामी हुँदा विकल्पको स्पष्ट नियम सबैभन्दा प्रभावकारी हो।',
                },
              },
            ],
          },

          // --- TEXT 2 (Aufgaben 3–4) ---
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Demir',
                gender: 'female',
                de: 'Herr Kowalski, stimmt es eigentlich, dass auf unserer Station ab nächstem Monat der neue Dienstplan getestet wird? Ich habe gehört, die Reihenfolge der Schichten soll komplett umgestellt werden.',
                marks: [
                  ['die Reihenfolge der Schichten soll komplett umgestellt werden', 'clue'],
                ],
              },
              {
                speaker: 'Herr Kowalski',
                gender: 'male',
                de: 'Ganz genau, Frau Demir. Bisher sind wir ja häufig rückwärts rotiert, also von der Nacht- in die Spät- und dann in die Frühschicht. Ab dem ersten April stellen wir verbindlich auf eine vorwärts rotierende Schichtfolge um – erst Früh, dann Spät und danach Nacht. Arbeitsmediziner haben uns bestätigt, dass die innere Uhr diesen Wechsel deutlich besser verkraftet.',
                marks: [
                  ['Bisher sind wir ja häufig rückwärts rotiert', 'trap'],
                  ['Ab dem ersten April stellen wir verbindlich auf eine vorwärts rotierende Schichtfolge um', 'answer'],
                ],
              },
              {
                speaker: 'Frau Demir',
                gender: 'female',
                de: 'Das ist eine riesige Erleichterung! Dass man sich die Arbeitszeiten auf einer Klinikstation nicht völlig frei aussuchen kann, ist mir natürlich klar, und auch die Länge der einzelnen Nachtdienste bleibt ja unverändert. Was für mich den größten Unterschied macht, ist die neue Garantie, nach einem Block aus drei Nachtschichten mindestens zwei volle freie Tage am Stück zur Erholung zu bekommen.',
                marks: [
                  ['die Arbeitszeiten auf einer Klinikstation nicht völlig frei aussuchen kann', 'trap'],
                  ['die Länge der einzelnen Nachtdienste bleibt ja unverändert', 'trap'],
                  ['die neue Garantie, nach einem Block aus drei Nachtschichten mindestens zwei volle freie Tage am Stück zur Erholung zu bekommen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Die Klinik wechselt künftig von einer rückwärts zu einer vorwärts rotierenden Schichtfolge.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Bisher-vs.-Ab-sofort-Genauigkeit',
                  en: 'Old-vs.-new direction check',
                  ne: 'पुरानो र नयाँ प्रणालीको दिशा जाँच',
                },
                evidence: 'Bisher sind wir ja häufig rückwärts rotiert ... Ab dem ersten April stellen wir verbindlich auf eine vorwärts rotierende Schichtfolge um',
                explain: {
                  en: 'Herr Kowalski confirms the ward is moving away from backward rotation to a mandatory forward rotation (early, late, night) from April 1.',
                  ne: 'Herr Kowalski ले पहिलेको उल्टो क्रम छाडेर अप्रिल १ देखि अगाडि बढ्ने सिफ्ट क्रम (बिहान, दिउँसो, रात) लागू हुने पुष्टि गर्छन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Welche Erleichterung schätzt Frau Demir am neuen Dienstplan besonders?',
                options: [
                  { key: 'a', label: 'a', text: 'Nach mehreren Nachtschichten sind mindestens zwei volle freie Tage gesichert.' },
                  { key: 'b', label: 'b', text: 'Die Pflegekräfte dürfen ihre Dienstzeiten künftig völlig frei bestimmen.' },
                  { key: 'c', label: 'c', text: 'Die einzelnen Nachtdienste werden künftig um zwei Stunden verkürzt.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Ausgeschlossene-Vorteile-Falle',
                  en: 'Ruled-out benefits trap',
                  ne: 'नकारिएका सुविधाको जाल',
                },
                evidence: 'die neue Garantie, nach einem Block aus drei Nachtschichten mindestens zwei volle freie Tage am Stück zur Erholung zu bekommen.',
                explain: {
                  en: 'She knows free scheduling is impossible and night shifts stay the same length; what matters most to her is getting at least two consecutive full days off after night shifts.',
                  ne: 'समय आफैँ रोज्न नपाइने र रातिको सिफ्ट उही लम्बाइको रहने उनलाई थाहा छ; तीन रातको ड्युटीपछि लगातार कम्तीमा दुई पूरा दिन बिदा पक्का हुनु उनका लागि सबैभन्दा ठूलो राहत हो।',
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
                de: 'In der Freiburger Altstadt setzt ein kleines Nachbarschaftscafé auf bewusstes Abschalten: Gleich neben dem Eingang stehen hölzerne Handy-Schließfächer. Unser Reporter Fabian Krause hat nachgefragt, wie das Konzept ankommt.',
                marks: [
                  ['hölzerne Handy-Schließfächer', 'clue'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'In der allerersten Eröffnungswoche spendierte Inhaberin Katrin Vogt jedem Gast einen kostenlosen Espresso, der sein Smartphone wegschloss. Mittlerweile gibt es diesen Gratiskaffee zwar nicht mehr, stattdessen erhalten Gäste ohne Telefon am Tisch zehn Prozent Rabatt auf ihre gesamte Rechnung – und natürlich zwingt hier niemand jemanden zur Abgabe.',
                marks: [
                  ['In der allerersten Eröffnungswoche spendierte Inhaberin Katrin Vogt jedem Gast einen kostenlosen Espresso', 'trap'],
                  ['Mittlerweile gibt es diesen Gratiskaffee zwar nicht mehr, stattdessen erhalten Gäste ohne Telefon am Tisch zehn Prozent Rabatt', 'answer'],
                ],
              },
              {
                speaker: 'Reporter',
                gender: 'male',
                de: 'Übrigens laufen auch verregnete Wochenenden finanziell besser als je zuvor, und ältere Stammgäste schätzen die ruhige Atmosphäre ohnehin. Am meisten überrascht hat die Inhaberin jedoch, dass gerade viele junge Erwachsene und Studierende gezielt Tische reservieren, um endlich wieder ungestört miteinander zu sprechen, ohne ständig auf leuchtende Bildschirme zu schauen.',
                marks: [
                  ['laufen auch verregnete Wochenenden finanziell besser als je zuvor', 'trap'],
                  ['ältere Stammgäste schätzen die ruhige Atmosphäre ohnehin', 'trap'],
                  ['dass gerade viele junge Erwachsene und Studierende gezielt Tische reservieren, um endlich wieder ungestört miteinander zu sprechen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Wer im Café sein Smartphone in das Schließfach legt, bekommt den ersten Kaffee noch immer umsonst.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Eröffnungswoche-vs.-Heute-Falle',
                  en: 'Opening-week vs. now trap',
                  ne: 'सुरुवाती हप्ता र अहिलेको फरक जाल',
                },
                evidence: 'Mittlerweile gibt es diesen Gratiskaffee zwar nicht mehr, stattdessen erhalten Gäste ohne Telefon am Tisch zehn Prozent Rabatt',
                explain: {
                  en: 'Free espresso was only offered during the very first opening week. Now guests receive a 10% discount on their bill instead.',
                  ne: 'निःशुल्क कफी त खोलेको पहिलो हप्तामा मात्र थियो। अहिले त्यसको सट्टा बिलमा १० प्रतिशत छुट पाइन्छ।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Was hat die Betreiberin des Cafés am meisten erstaunt?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass ältere Stammgäste die Handy-Schließfächer strikt ablehnen.' },
                  { key: 'b', label: 'b', text: 'Dass der Umsatz an regnerischen Wochenenden stark zurückging.' },
                  { key: 'c', label: 'c', text: 'Dass besonders viele junge Erwachsene gezielt für ruhige Gespräche kommen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Gegenteil-Falle',
                  en: 'Opposite-fact trap',
                  ne: 'उल्टो तथ्यको जाल',
                },
                evidence: 'Am meisten überrascht hat die Inhaberin jedoch, dass gerade viele junge Erwachsene und Studierende gezielt Tische reservieren, um endlich wieder ungestört miteinander zu sprechen',
                explain: {
                  en: 'Rainy weekends do better than ever and older regulars love the quiet, ruling out a and b. Her real surprise is young adults intentionally booking tables for phone-free conversations.',
                  ne: 'पानी परेको शनिबार-आइतबार बिक्री झन् बढेको छ र पाका ग्राहक पनि खुसी छन्। उनलाई सबैभन्दा अचम्म चाहिँ युवा र विद्यार्थीहरू फोनबिना शान्त कुराकानी गर्न टेबल बुक गरेर आउने गरेको देखेर लाग्यो।',
                },
              },
            ],
          },

          // --- TEXT 4 (Aufgaben 7–8) ---
          {
            label: 'Text 4',
            turns: [
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Mensch, Daniel, schön dich mal wieder entspannt zu sehen! Vor ein paar Wochen hast du doch erzählt, dass du monatelang vergeblich nach einem Psychotherapieplatz gesucht hast. Hat sich endlich etwas getan?',
                marks: [
                  ['monatelang vergeblich nach einem Psychotherapieplatz gesucht', 'trap'],
                ],
              },
              {
                speaker: 'Daniel',
                gender: 'male',
                de: 'Für eine reguläre Langzeittherapie stehe ich tatsächlich noch auf zwei Wartelisten. Aber eine Freundin hat mir den Tipp mit der telefonischen Terminservicestelle gegeben, und darüber habe ich innerhalb von drei Wochen zumindest ein erstes psychotherapeutisches Beratungsgespräch bekommen. Allein diese klare Einschätzung hat mir schon enorm den Druck genommen.',
                marks: [
                  ['Für eine reguläre Langzeittherapie stehe ich tatsächlich noch auf zwei Wartelisten', 'clue'],
                  ['mit der telefonischen Terminservicestelle', 'clue'],
                  ['darüber habe ich innerhalb von drei Wochen zumindest ein erstes psychotherapeutisches Beratungsgespräch bekommen', 'answer'],
                ],
              },
              {
                speaker: 'Lakshmi Shrestha',
                gender: 'female',
                de: 'Das freut mich total! Bei mir war es letztes Semester vor meinen Abschlussprüfungen ganz ähnlich. Eine teure Schlaf-App mit täglichen Punkten hat mich eher noch nervöser gemacht, und ein ganzes Urlaubssemester wollte ich nicht nehmen. Am Ende hat mir die offene Gesprächsgruppe unserer psychologischen Studierendenberatung am meisten geholfen – zu merken, dass andere genau dieselben Schlafprobleme kennen, war unglaublich entlastend.',
                marks: [
                  ['Eine teure Schlaf-App mit täglichen Punkten hat mich eher noch nervöser gemacht', 'trap'],
                  ['ein ganzes Urlaubssemester wollte ich nicht nehmen', 'trap'],
                  ['hat mir die offene Gesprächsgruppe unserer psychologischen Studierendenberatung am meisten geholfen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Über die telefonische Terminservicestelle hat Daniel innerhalb weniger Wochen ein erstes Beratungsgespräch erhalten.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Langzeitplatz-vs.-Erstgespräch-Genauigkeit',
                  en: 'Long-term spot vs. initial consultation',
                  ne: 'दीर्घकालीन सिट र पहिलो परामर्श छुट्याउने',
                },
                evidence: 'darüber habe ich innerhalb von drei Wochen zumindest ein erstes psychotherapeutisches Beratungsgespräch bekommen.',
                explain: {
                  en: 'Daniel is still on waiting lists for long-term therapy, but he did get an initial counseling session within three weeks through the phone appointment service.',
                  ne: 'दीर्घकालीन थेरापीको लागि अझै प्रतीक्षा सूचीमा भए पनि फोन सेवामार्फत Daniel ले तीन हप्ताभित्रै पहिलो परामर्श भेट पाए।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Was hat Lakshmi in einer belastenden Prüfungsphase besonders geholfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Eine kostenpflichtige Schlaf-App mit täglicher Auswertung.' },
                  { key: 'b', label: 'b', text: 'Eine offene Gesprächsgruppe der Studierendenberatung.' },
                  { key: 'c', label: 'c', text: 'Ein sofortiges Urlaubssemester ohne Uni-Kontakte.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Ausgeschlossene-Wege-Falle',
                  en: 'Rejected-helpers trap',
                  ne: 'नकारिएका उपायको जाल',
                },
                evidence: 'Am Ende hat mir die offene Gesprächsgruppe unserer psychologischen Studierendenberatung am meisten geholfen',
                explain: {
                  en: 'The paid sleep app made Lakshmi more anxious and she didn’t want a leave semester. The open student-counseling discussion group helped her most.',
                  ne: 'महँगो निद्रा एपले उनलाई झन् तनाव दियो र सेमेस्टर ब्रेक लिन चाहिनन्। विद्यार्थी परामर्श केन्द्रको खुला छलफल समूहले सबैभन्दा धेरै मद्दत गर्‍यो।',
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
                de: 'Zum Schluss ein Veranstaltungshinweis für alle, die nachts oft wach liegen: Am kommenden Donnerstag lädt das Bürgerhaus zum kostenlosen Themenabend „Gesunder Schlaf im Großstadtalltag“ ein. Die Schlafmedizinerin Dr. Eva Albrecht verrät vorab, was die Gäste erwartet.',
                marks: [
                  ['Gesunder Schlaf im Großstadtalltag', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Albrecht',
                gender: 'female',
                de: 'Viele Interessierte fragen vorab per E-Mail, ob sie erst ein ausführliches Schlaftagebuch ausfüllen und einschicken müssen, um teilnehmen zu dürfen. Das ist selbstverständlich nicht nötig – kommen Sie einfach spontan vorbei! Leere Vorlagen teilen wir erst am Ende des Abends für alle aus, die ihren eigenen Rhythmus danach freiwillig beobachten möchten.',
                marks: [
                  ['ob sie erst ein ausführliches Schlaftagebuch ausfüllen und einschicken müssen', 'trap'],
                  ['Das ist selbstverständlich nicht nötig – kommen Sie einfach spontan vorbei', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Albrecht',
                gender: 'female',
                de: 'Und eines vorweg: Wir testen an diesem Abend weder verschiedene Matratzen noch geben wir allgemeine Empfehlungen zur Dosierung von Schlafmitteln aus der Apotheke – Medikamente gehören immer in ein persönliches Arztgespräch. Im praktischen zweiten Teil üben wir stattdessen einfache Abendroutinen und gezielte Atemtechniken, mit denen sich das nächtliche Gedankenkreisen spürbar beruhigen lässt.',
                marks: [
                  ['testen an diesem Abend weder verschiedene Matratzen', 'trap'],
                  ['noch geben wir allgemeine Empfehlungen zur Dosierung von Schlafmitteln aus der Apotheke', 'trap'],
                  ['üben wir stattdessen einfache Abendroutinen und gezielte Atemtechniken, mit denen sich das nächtliche Gedankenkreisen spürbar beruhigen lässt', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Für die Teilnahme am Themenabend muss man vorab ein Schlaftagebuch einreichen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Voraussetzungs-Widerlegung',
                  en: 'Debunked-requirement trap',
                  ne: 'अनावश्यक सर्त खण्डनको जाल',
                },
                evidence: 'Das ist selbstverständlich nicht nötig – kommen Sie einfach spontan vorbei!',
                explain: {
                  en: 'Dr. Albrecht explicitly clears up this misconception: no sleep diary is needed beforehand; blank forms are handed out afterward for optional use.',
                  ne: 'Dr. Albrecht ले पहिले नै निद्राको डायरी पठाउनुपर्दैन, सिधै आउन सकिन्छ भनेर स्पष्ट पारेकी छन्।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Welcher Schwerpunkt steht im praktischen zweiten Teil des Abends im Mittelpunkt?',
                options: [
                  { key: 'a', label: 'a', text: 'Einfache Abendroutinen und Atemtechniken gegen nächtliches Grübeln.' },
                  { key: 'b', label: 'b', text: 'Ein Praxistest verschiedener Matratzenmodelle und Kopfkissen.' },
                  { key: 'c', label: 'c', text: 'Die optimale Dosierung frei verkäuflicher Schlafmittel.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Weder-noch-Ausschluss-Falle',
                  en: 'Neither-nor elimination trap',
                  ne: '“weder … noch” ले काटेका विकल्पको जाल',
                },
                evidence: 'üben wir stattdessen einfache Abendroutinen und gezielte Atemtechniken, mit denen sich das nächtliche Gedankenkreisen spürbar beruhigen lässt.',
                explain: {
                  en: 'She rules out both mattress testing and sleep-medication advice (“weder … noch”) and focuses the practical part on evening routines and breathing techniques against racing thoughts.',
                  ne: 'उनले डस्ना परीक्षण र निद्राको औषधिको मात्रा दुवै अस्वीकार गर्दै राति दिमागमा कुरा खेलिरहने समस्या शान्त पार्ने साँझको बानी र श्वास अभ्यास सिकाउने बताउँछिन्।',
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
          'Sie hören im Radio ein Interview mit der Arbeitspsychologin und Schlafmedizinerin Dr. Katja Brenner über Schlafkultur, innere Uhren und Schichtarbeit. Sie hören den Text ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wie lange erforscht Dr. Katja Brenner bereits das Schlafverhalten von Berufstätigen?',
          options: [
            { key: 'a', label: 'a', text: 'Seit fast fünfzehn Jahren.' },
            { key: 'b', label: 'b', text: 'Seit knapp drei Jahren.' },
            { key: 'c', label: 'c', text: 'Seit rund dreißig Jahren.' },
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
                de: 'Willkommen bei „Wissen am Mittag“. Mein Gast heute ist Dr. Katja Brenner. Sie erforschen seit fast fünfzehn Jahren das Schlafverhalten von Berufstätigen. Wenn Sie heute in Unternehmen beraten: Welches Missverständnis über Schlaf begegnet Ihnen dort noch immer am häufigsten?',
                marks: [
                  ['seit fast fünfzehn Jahren', 'clue'],
                  ['Welches Missverständnis über Schlaf', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Dass ältere Beschäftigte zehn Stunden bräuchten, behauptet zum Glück niemand, und auch der kurze Mittagsschlaf wird heute meist sachlich gesehen. Extrem hartnäckig hält sich hingegen der Irrglaube, dass Menschen, die mit fünf Stunden Schlaf auskommen, besonders ehrgeizig und leistungsstark seien. Medizinisch ist genau das Gegenteil richtig: Chronischer Schlafmangel senkt Urteilsvermögen, Geduld und Fehlerkontrolle drastisch.',
                marks: [
                  ['Dass ältere Beschäftigte zehn Stunden bräuchten, behauptet zum Glück niemand', 'trap'],
                  ['Extrem hartnäckig hält sich hingegen der Irrglaube, dass Menschen, die mit fünf Stunden Schlaf auskommen, besonders ehrgeizig und leistungsstark seien', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Trotzdem starten viele Büros und Werkstätten traditionell um sieben oder acht Uhr morgens. Könnten sich Spättypen mit etwas Disziplin nicht einfach umgewöhnen?',
                marks: [
                  ['mit etwas Disziplin nicht einfach umgewöhnen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Das hören sogenannte Eulen ihr ganzes Leben lang, aber es stimmt schlicht nicht. Ob jemand morgens früh hellwach ist oder erst am späten Vormittag in Fahrt kommt, ist biologisch und genetisch stark in unserer inneren Uhr verankert – das hat mit Faulheit oder mangelnder Disziplin nichts zu tun. Übrigens verschiebt sich dieser Rhythmus bei Jugendlichen sogar vorübergehend nach hinten, während sie weiterhin viel Schlaf brauchen.',
                marks: [
                  ['biologisch und genetisch stark in unserer inneren Uhr verankert – das hat mit Faulheit oder mangelnder Disziplin nichts zu tun', 'answer'],
                  ['während sie weiterhin viel Schlaf brauchen', 'trap'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Lässt sich darauf im Arbeitsalltag überhaupt Rücksicht nehmen? Sie haben dazu kürzlich ein Praxisprojekt in einem mittelständischen Produktionsbetrieb begleitet.',
                marks: [
                  ['Praxisprojekt in einem mittelständischen Produktionsbetrieb', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Ja, und die Skepsis im Vorfeld war riesig – manche befürchteten Streit über angeblich unfaire Arbeitszeiten. Statt neue Nachtschichten einzuführen, durften die Teams ihre Früh- und Spätgruppen stärker nach dem persönlichen Schlaftyp wählen. Nach einem Jahr war die Zustimmung überwältigend: Die krankheitsbedingten Ausfälle gingen um fast ein Viertel zurück, und die Fehlerquote an den Maschinen sank deutlich.',
                marks: [
                  ['manche befürchteten Streit über angeblich unfaire Arbeitszeiten', 'trap'],
                  ['durften die Teams ihre Früh- und Spätgruppen stärker nach dem persönlichen Schlaftyp wählen', 'clue'],
                  ['Die krankheitsbedingten Ausfälle gingen um fast ein Viertel zurück', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Viele Berufstätige versuchen das Schlafdefizit der Arbeitswoche einfach auszugleichen, indem sie am Samstag und Sonntag bis mittags liegen bleiben. Eine clevere Strategie?',
                marks: [
                  ['am Samstag und Sonntag bis mittags liegen bleiben', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Leider nicht so clever, wie es sich anfühlt. Natürlich tut es mal gut, eine Stunde länger zu schlafen, aber wer am Wochenende drei oder vier Stunden später aufsteht als unter der Woche, bringt seine innere Uhr völlig durcheinander. In der Forschung nennen wir das sozialen Jetlag: Am Montagmorgen fühlt sich der Körper an, als wäre man gerade über mehrere Zeitzonen hinweg nach Hause geflogen.',
                marks: [
                  ['bringt seine innere Uhr völlig durcheinander. In der Forschung nennen wir das sozialen Jetlag', 'answer'],
                  ['als wäre man gerade über mehrere Zeitzonen hinweg nach Hause geflogen', 'clue'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Wenn wir über schlechte Nächte sprechen, wird meistens sofort das blaue Licht von Smartphones genannt. Spielt im Schlafzimmer noch etwas anderes eine große Rolle?',
                marks: [
                  ['das blaue Licht von Smartphones', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Unbedingt! Ein kühles Zimmer um achtzehn Grad und ein gemütlicher Abendspaziergang zwei Stunden vor dem Schlafen fördern die Nachtruhe sogar. Was viele aber massiv unterschätzen, ist nicht allein das Displaylicht, sondern die emotionale Aktivierung: Wer um elf Uhr abends noch eine verärgerte Arbeitsmail oder hitzige Kommentare in sozialen Netzwerken liest, schüttet Stresshormone aus und liegt oft stundenlang hellwach.',
                marks: [
                  ['Ein kühles Zimmer um achtzehn Grad und ein gemütlicher Abendspaziergang zwei Stunden vor dem Schlafen fördern die Nachtruhe sogar', 'trap'],
                  ['die emotionale Aktivierung: Wer um elf Uhr abends noch eine verärgerte Arbeitsmail oder hitzige Kommentare in sozialen Netzwerken liest, schüttet Stresshormone aus', 'answer'],
                ],
              },
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Zum Schluss ein Blick nach vorn: Was sollten Arbeitgeber und Politik aus Ihrer Sicht jetzt konkret anpacken?',
                marks: [
                  ['Was sollten Arbeitgeber und Politik', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Brenner',
                gender: 'female',
                de: 'Nachtarbeit in Kliniken, Polizei oder Bahnverkehr lässt sich natürlich nicht verbieten, und verpflichtende Schlafkontrollen per betrieblicher Fitnessuhr lehne ich aus Datenschutzgründen strikt ab. Was wir dringend brauchen, sind gesetzlich geschützte Erholungszeiten nach Nachtdienstblöcken sowie großzügigere Gleitzeitfenster überall dort, wo Präsenz um punkt sieben Uhr morgens gar nicht zwingend nötig ist.',
                marks: [
                  ['lässt sich natürlich nicht verbieten', 'trap'],
                  ['verpflichtende Schlafkontrollen per betrieblicher Fitnessuhr lehne ich aus Datenschutzgründen strikt ab', 'trap'],
                  ['gesetzlich geschützte Erholungszeiten nach Nachtdienstblöcken sowie großzügigere Gleitzeitfenster', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Welches verbreitete Missverständnis über Schlaf beobachtet Dr. Brenner in Unternehmen besonders häufig?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass ältere Beschäftigte grundsätzlich zehn Stunden Schlaf benötigen.' },
                  { key: 'b', label: 'b', text: 'Dass ein kurzer Mittagsschlaf die Konzentration am Nachmittag zerstört.' },
                  { key: 'c', label: 'c', text: 'Dass geringer Schlafbedarf ein Zeichen für besondere Leistungsstärke sei.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Ausgeschlossene-Mythen-Falle',
                  en: 'Ruled-out myths trap',
                  ne: 'खण्डन गरिएका भ्रमको जाल',
                },
                evidence: 'Extrem hartnäckig hält sich hingegen der Irrglaube, dass Menschen, die mit fünf Stunden Schlaf auskommen, besonders ehrgeizig und leistungsstark seien.',
                explain: {
                  en: 'She says nobody claims older workers need ten hours and power naps are viewed sensibly; the stubborn myth is treating 5-hour sleep as proof of ambition and high performance.',
                  ne: 'पाका मान्छेलाई १० घण्टा निद्रा चाहिन्छ भनेर कसैले भन्दैनन्। बरु ५ घण्टा मात्र सुत्नुलाई धेरै मिहिनेती र क्षमतावान् भएको प्रमाण ठान्ने गलत धारणा अझै बलियो छ।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Was stellt die Forscherin über sogenannte „Eulen“ und „Lerchen“ klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Der persönliche Schlafrhythmus ist biologisch stark verankert und keine bloße Gewohnheit.' },
                  { key: 'b', label: 'b', text: 'Mit genügend Selbstdisziplin kann jeder Mensch problemlos zum Frühaufsteher werden.' },
                  { key: 'c', label: 'c', text: 'Jugendliche benötigen biologisch deutlich weniger Schlaf als Erwachsene.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Alltagsurteil-vs.-Forschung-Falle',
                  en: 'Popular-claim vs. science trap',
                  ne: 'सामान्य भनाइ र वैज्ञानिक तथ्यको जाल',
                },
                evidence: 'biologisch und genetisch stark in unserer inneren Uhr verankert – das hat mit Faulheit oder mangelnder Disziplin nichts zu tun.',
                explain: {
                  en: 'Dr. Brenner rejects the discipline claim (“stimmt schlicht nicht”) and notes teens still need plenty of sleep; chronotype is deeply rooted in biology and genetics.',
                  ne: 'अनुशासनले सबै बिहानै उठ्ने बन्न सक्छन् भन्ने कुरा उनले सिधै अस्वीकार गरिन्; सुत्ने-उठ्ने लय जैविक र आनुवंशिक रूपमा भित्री घडीसँग जोडिएको हुन्छ।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Welche Erfahrung machte der Produktionsbetrieb im vorgestellten Praxisprojekt?',
                options: [
                  { key: 'a', label: 'a', text: 'Durch neue Nachtschichten stieg die Zahl der Maschinenfehler stark an.' },
                  { key: 'b', label: 'b', text: 'Nach dem Schlaftyp gewählte Schichten senkten krankheitsbedingte Ausfälle spürbar.' },
                  { key: 'c', label: 'c', text: 'Die Belegschaft lehnte das Modell wegen anhaltender Streitigkeiten ab.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorab-Skepsis-vs.-Ergebnis-Falle',
                  en: 'Initial-fear vs. outcome trap',
                  ne: 'सुरुवाती शंका र वास्तविक नतिजाको जाल',
                },
                evidence: 'durften die Teams ihre Früh- und Spätgruppen stärker nach dem persönlichen Schlaftyp wählen. Nach einem Jahr war die Zustimmung überwältigend: Die krankheitsbedingten Ausfälle gingen um fast ein Viertel zurück',
                explain: {
                  en: 'Disputes were only feared beforehand; no new night shifts were added. Matching early/late groups to chronotype cut sick leave by nearly a quarter and lowered machine errors.',
                  ne: 'विवाद होला भन्ने त पहिलेको डर मात्र थियो। आफ्नो निद्राको प्रकृतिअनुसार बिहान वा दिउँसोको सिफ्ट रोज्न दिँदा बिरामी बिदा झन्डै एक चौथाइले घट्यो।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Wie bewertet Dr. Brenner das lange Ausschlafen am Wochenende?',
                options: [
                  { key: 'a', label: 'a', text: 'Als beste Methode, um das Defizit der Arbeitswoche vollständig auszugleichen.' },
                  { key: 'b', label: 'b', text: 'Als problematisch, weil es die innere Uhr ähnlich wie einen Jetlag verschiebt.' },
                  { key: 'c', label: 'c', text: 'Als unbedenklich, sofern man regelmäßig um mehrere Stunden später aufsteht.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Wohlgefühl-vs.-Wirkung-Falle',
                  en: 'Feels-good vs. real-effect trap',
                  ne: 'आराम महसुस हुनु र वास्तविक असरको जाल',
                },
                evidence: 'wer am Wochenende drei oder vier Stunden später aufsteht als unter der Woche, bringt seine innere Uhr völlig durcheinander. In der Forschung nennen wir das sozialen Jetlag',
                explain: {
                  en: 'Sleeping in three or four hours later throws off the internal clock, creating “social jetlag” that leaves the body exhausted on Monday morning.',
                  ne: 'शनिबार-आइतबार तीन-चार घण्टा ढिलो उठ्दा शरीरको भित्री घडी बिग्रिन्छ र सोमबार बिहान जेटल्यागजस्तै थकान महसुस हुन्छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Welcher Faktor stört die Nachtruhe laut Dr. Brenner neben dem Bildschirmlicht besonders stark?',
                options: [
                  { key: 'a', label: 'a', text: 'Emotionale Aufregung durch späte Arbeitsmails und soziale Medien.' },
                  { key: 'b', label: 'b', text: 'Eine kühle Raumtemperatur von rund achtzehn Grad im Schlafzimmer.' },
                  { key: 'c', label: 'c', text: 'Ein ruhiger Spaziergang zwei Stunden vor dem Schlafengehen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Förderlich-vs.-Störend-Falle',
                  en: 'Helpful vs. harmful flip trap',
                  ne: 'फाइदाजनक र हानिकारक कुरा उल्ट्याउने जाल',
                },
                evidence: 'die emotionale Aktivierung: Wer um elf Uhr abends noch eine verärgerte Arbeitsmail oder hitzige Kommentare in sozialen Netzwerken liest, schüttet Stresshormone aus',
                explain: {
                  en: 'An 18°C room and a gentle evening walk actually help sleep (“fördern die Nachtruhe sogar”). Emotional arousal from angry work emails or heated social feeds triggers stress hormones.',
                  ne: '१८ डिग्रीको शीतल कोठा र साँझको हल्का हिँडाइले त निद्रामा झन् सघाउँछ। राति ११ बजे कामको इमेल वा तातो बहस पढ्दा हुने मानसिक उत्तेजनाले तनावको हर्मोन बढाएर निद्रा बिगार्छ।',
                },
              },
              {
                num: 16,
                format: 'mc3',
                prompt: 'Was fordert Dr. Brenner langfristig von Arbeitgebern und Politik?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein ausnahmsloses Verbot von Nachtarbeit im Gesundheits- und Verkehrsbereich.' },
                  { key: 'b', label: 'b', text: 'Verpflichtende Schlafmessungen über betriebliche Fitnessuhren.' },
                  { key: 'c', label: 'c', text: 'Geschützte Erholungsphasen nach Nachtdiensten sowie flexiblere Gleitzeitfenster.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Abgelehnte-Forderungen-Falle',
                  en: 'Rejected-measures trap',
                  ne: 'अस्वीकार गरिएका कदमको जाल',
                },
                evidence: 'gesetzlich geschützte Erholungszeiten nach Nachtdienstblöcken sowie großzügigere Gleitzeitfenster',
                explain: {
                  en: 'She says essential night work cannot be banned and rejects mandatory fitness trackers on privacy grounds; she calls for protected recovery after night blocks and wider flextime windows.',
                  ne: 'अस्पताल र यातायातमा रात्रिकालीन काम बन्द गर्न नमिल्ने र फिटनेस घडीबाट निगरानी गर्नु गोपनीयताविपरीत हुने भन्दै उनले रातिको ड्युटीपछि पक्का विश्राम र लचिलो समयसीमाको माग गरिन्।',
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
          'Sie hören ein Gespräch zwischen drei Personen über das Thema „Dauerstress und Wartezeiten – wie sichern wir gute psychische Versorgung im Alltag?“. Sie hören den Text nur EINMAL. Entscheiden Sie beim Hören, wer die jeweilige Aussage macht: die Moderatorin (a), Dr. Tobias Lehner (b) oder Anja Mertens (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Wer eröffnet die Gesprächsrunde zum Thema psychische Gesundheit im Alltag?',
          options: [
            { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
            { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
            { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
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
                de: 'Herzlich willkommen zu unserer Gesprächsrunde „Gesundheit im Gespräch“. Heute fragen wir: Wie sichern wir eine gute psychische Versorgung, wenn der Druck im Alltag wächst? Bei mir im Studio sind der Psychotherapeut Dr. Tobias Lehner und die Betriebsrätin Anja Mertens. Herr Dr. Lehner, Hilfesuchende warten oft fünf Monate auf einen Therapieplatz – fehlt es einfach an interessierten jungen Therapeutinnen?',
                marks: [
                  ['Herzlich willkommen zu unserer Gesprächsrunde', 'clue'],
                  ['fehlt es einfach an interessierten jungen Therapeutinnen', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Tobias Lehner (Psychotherapeut)',
                gender: 'male',
                de: 'Überhaupt nicht, Frau Richter – wir haben genügend gut ausgebildete Fachkräfte. Die langen Wartezeiten gehen vor allem darauf zurück, dass die zulässige Zahl der Kassenpraxen noch immer auf veralteten Bedarfszahlen aus den späten Neunzigern beruht. Damals haben sich deutlich weniger Menschen getraut, bei Depressionen oder Burnout überhaupt Hilfe zu suchen.',
                marks: [
                  ['Die langen Wartezeiten gehen vor allem darauf zurück, dass die zulässige Zahl der Kassenpraxen noch immer auf veralteten Bedarfszahlen aus den späten Neunzigern beruht', 'answer'],
                ],
              },
              {
                speaker: 'Anja Mertens (Betriebsrätin)',
                gender: 'female',
                de: 'Das erlebe ich in unserem Betrieb leider Woche für Woche. Ich muss da gar nicht nur über andere sprechen: Vor vier Jahren steckte ich selbst mitten in einer schweren Erschöpfungsphase, habe nachts kaum geschlafen und monatelang so getan, als wäre alles bestens. Erst als ich mir ein Herz gefasst und ganz offen im Kollegium darüber gesprochen habe, haben meine Kolleginnen sofort Aufgaben übernommen und mich vor dem völligen Zusammenbruch bewahrt.',
                marks: [
                  ['Vor vier Jahren steckte ich selbst mitten in einer schweren Erschöpfungsphase', 'answer'],
                  ['Erst als ich mir ein Herz gefasst und ganz offen im Kollegium darüber gesprochen habe', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Vielen Dank für diese Offenheit, Frau Mertens. Ihre Erfahrung deckt sich mit einer aktuellen Auswertung großer Krankenkassen, die mir heute Morgen auf dem Tisch lag: Demnach sind die psychisch bedingten Fehltage gerade bei jungen Berufstätigen unter dreißig in den letzten fünf Jahren um mehr als vierzig Prozent gestiegen.',
                marks: [
                  ['einer aktuellen Auswertung großer Krankenkassen', 'clue'],
                  ['die psychisch bedingten Fehltage gerade bei jungen Berufstätigen unter dreißig in den letzten fünf Jahren um mehr als vierzig Prozent gestiegen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Tobias Lehner (Psychotherapeut)',
                gender: 'male',
                de: 'Diese Zahlen alarmieren uns alle. Deshalb setzen viele Krankenkassen derzeit große Hoffnungen auf zertifizierte Gesundheits-Apps auf Rezept. Als strukturierte Überbrückung während der Wartezeit finde ich solche Programme durchaus hilfreich – allerdings warne ich ausdrücklich davor, sie als vollwertigen Ersatz für ein persönliches therapeutisches Gespräch zu betrachten. Bei tiefen Krisen braucht ein Mensch ein echtes Gegenüber.',
                marks: [
                  ['Als strukturierte Überbrückung während der Wartezeit finde ich solche Programme durchaus hilfreich', 'answer'],
                  ['warne ich ausdrücklich davor, sie als vollwertigen Ersatz für ein persönliches therapeutisches Gespräch zu betrachten', 'answer'],
                ],
              },
              {
                speaker: 'Anja Mertens (Betriebsrätin)',
                gender: 'female',
                de: 'Ganz Ihrer Meinung, Herr Dr. Lehner – eine App ersetzt weder Therapie noch gute Führung. Deshalb kämpfen wir als Betriebsrat gerade dafür, dass alle Abteilungsleitungen verbindlich darin geschult werden, frühe Warnzeichen von Überlastung im Team zu erkennen und rechtzeitig gegenzusteuern, statt erst zu reagieren, wenn jemand monatelang ausfällt.',
                marks: [
                  ['eine App ersetzt weder Therapie noch gute Führung', 'trap'],
                  ['dass alle Abteilungsleitungen verbindlich darin geschult werden, frühe Warnzeichen von Überlastung im Team zu erkennen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Tobias Lehner (Psychotherapeut)',
                gender: 'male',
                de: 'Solche Schulungen für Vorgesetzte begrüße ich sehr, vorausgesetzt, Führungskräfte spielen dabei nicht Hobby-Psychologen, sondern vermitteln diskret an professionelle Beratungsstellen weiter.',
                marks: [
                  ['Solche Schulungen für Vorgesetzte begrüße ich sehr', 'trap'],
                ],
              },
              {
                speaker: 'Moderatorin (Frau Richter)',
                gender: 'female',
                de: 'Wenn wir noch einen Schritt früher ansetzen: Sollten wir wirklich erst warten, bis Menschen im Berufsleben überfordert sind? Meiner Ansicht nach gehört der bewusste Umgang mit Stress und seelischer Belastbarkeit viel früher verankert – nämlich bereits fest im Schulunterricht und in der beruflichen Ausbildung, genau wie Erste Hilfe.',
                marks: [
                  ['Meiner Ansicht nach gehört der bewusste Umgang mit Stress und seelischer Belastbarkeit viel früher verankert – nämlich bereits fest im Schulunterricht und in der beruflichen Ausbildung', 'answer'],
                ],
              },
              {
                speaker: 'Anja Mertens (Betriebsrätin)',
                gender: 'female',
                de: 'Das wäre ein riesiger Fortschritt – wer schon mit sechzehn lernt, rechtzeitig Grenzen zu setzen und um Unterstützung zu bitten, geht später viel gesünder ins Arbeitsleben.',
                marks: [
                  ['Das wäre ein riesiger Fortschritt', 'trap'],
                ],
              },
              {
                speaker: 'Dr. Tobias Lehner (Psychotherapeut)',
                gender: 'male',
                de: 'Dem schließe ich mich uneingeschränkt an: Vorbeugung im Alltag und zeitnahe Hilfe im Krisenfall müssen endlich Hand in Hand gehen.',
                marks: [
                  ['Vorbeugung im Alltag und zeitnahe Hilfe im Krisenfall', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 17,
                format: 'mc3',
                prompt: 'Wer führt die langen Therapie-Wartezeiten vor allem auf veraltete Bedarfszahlen zurück?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Questioner vs. explainer trap',
                  ne: 'प्रश्न सोध्ने र कारण बताउने छुट्याउने जाल',
                },
                evidence: 'Die langen Wartezeiten gehen vor allem darauf zurück, dass die zulässige Zahl der Kassenpraxen noch immer auf veralteten Bedarfszahlen aus den späten Neunzigern beruht.',
                explain: {
                  en: 'The host only guesses a lack of young therapists; Dr. Lehner corrects her and points to outdated late-1990s demand quotas.',
                  ne: 'प्रस्तोताले युवा थेरापिस्ट कम छन् कि भनेर सोध्छिन्; Dr. Lehner ले ९० को दशकको पुरानो कोटा प्रणाली मुख्य कारण भएको बताउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Wer schildert eine eigene Erschöpfungsphase, die durch Offenheit im Kollegium aufgefangen wurde?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Persönliche-Erfahrung-Zuordnung',
                  en: 'Personal-story attribution',
                  ne: 'आफ्नै अनुभव चिन्ने प्रश्न',
                },
                evidence: 'Vor vier Jahren steckte ich selbst mitten in einer schweren Erschöpfungsphase ... Erst als ich mir ein Herz gefasst und ganz offen im Kollegium darüber gesprochen habe',
                explain: {
                  en: 'Works-council member Anja Mertens shares her own severe exhaustion four years ago and how speaking openly to colleagues prevented a breakdown.',
                  ne: 'चार वर्षअघि आफैँ गम्भीर थकानमा परेको र सहकर्मीसँग खुलेर कुरा गरेपछि जोगिएको अनुभव Anja Mertens ले सुनाउँछिन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Wer zitiert eine Krankenkassen-Auswertung über stark gestiegene Fehltage junger Berufstätiger?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderator-Daten-Falle',
                  en: 'Host-cites-data trap',
                  ne: 'प्रस्तोताले तथ्यांक दिने जाल',
                },
                evidence: 'einer aktuellen Auswertung großer Krankenkassen ... die psychisch bedingten Fehltage gerade bei jungen Berufstätigen unter dreißig in den letzten fünf Jahren um mehr als vierzig Prozent gestiegen.',
                explain: {
                  en: 'Although you might expect the therapist to bring statistics, the host (Frau Richter) introduces the health-insurer report showing a 40%+ jump among under-30s.',
                  ne: 'तथ्यांक डाक्टरले दिन्छन् जस्तो लाग्न सक्छ, तर ३० वर्षमुनिका कर्मचारीको मानसिक बिदा ४०% भन्दा धेरै बढेको रिपोर्ट प्रस्तोता (Frau Richter) ले प्रस्तुत गर्छिन्।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Wer hält Gesundheits-Apps für eine sinnvolle Überbrückung, aber nicht für einen vollwertigen Therapieersatz?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zustimmung-vs.-Urheber-Falle',
                  en: 'Agreement vs. originator trap',
                  ne: 'समर्थन र मूल विचार राख्ने छुट्याउने जाल',
                },
                evidence: 'Als strukturierte Überbrückung während der Wartezeit finde ich solche Programme durchaus hilfreich – allerdings warne ich ausdrücklich davor, sie als vollwertigen Ersatz für ein persönliches therapeutisches Gespräch zu betrachten.',
                explain: {
                  en: 'Anja Mertens briefly echoes the warning, but Dr. Lehner is the one who evaluates certified apps as a useful bridge while warning they cannot replace face-to-face therapy.',
                  ne: 'Anja Mertens ले सहमति मात्र जनाउँछिन्; एप प्रतीक्षा समयमा सहयोगी भए पनि प्रत्यक्ष थेरापीको विकल्प होइन भन्ने मुख्य मूल्यांकन Dr. Lehner को हो।',
                },
              },
              {
                num: 21,
                format: 'mc3',
                prompt: 'Wer setzt sich für verbindliche Schulungen von Führungskräften zum Erkennen von Überlastung ein?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Begrüßung-vs.-Initiative-Falle',
                  en: 'Endorsement vs. advocate trap',
                  ne: 'प्रशंसा गर्ने र पहल गर्ने छुट्याउने जाल',
                },
                evidence: 'kämpfen wir als Betriebsrat gerade dafür, dass alle Abteilungsleitungen verbindlich darin geschult werden, frühe Warnzeichen von Überlastung im Team zu erkennen',
                explain: {
                  en: 'Dr. Lehner welcomes the idea with a caveat, but Anja Mertens and her works council are actively pushing for mandatory manager training.',
                  ne: 'Dr. Lehner ले स्वागत मात्र गर्छन्; विभागीय प्रमुखलाई अनिवार्य तालिम दिनुपर्ने अभियान Anja Mertens र कर्मचारी परिषद्ले चलाएका हुन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Wer schlägt vor, den Umgang mit seelischer Belastbarkeit bereits in Schule und Ausbildung zu verankern?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderatorin (Frau Richter)' },
                  { key: 'b', label: 'b', text: 'Dr. Tobias Lehner (Psychotherapeut)' },
                  { key: 'c', label: 'c', text: 'Anja Mertens (Betriebsrätin)' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Später-Moderator-Standpunkt',
                  en: 'Late host-proposal trap',
                  ne: 'अन्तिमतिर प्रस्तोताले राख्ने प्रस्तावको जाल',
                },
                evidence: 'Meiner Ansicht nach gehört der bewusste Umgang mit Stress und seelischer Belastbarkeit viel früher verankert – nämlich bereits fest im Schulunterricht und in der beruflichen Ausbildung',
                explain: {
                  en: 'Near the end, the moderator herself proposes embedding mental resilience early in school lessons and apprenticeships like first aid, and both guests agree.',
                  ne: 'अन्त्यतिर प्रस्तोता आफैँले प्राथमिक उपचारजस्तै स्कुल र तालिममै मानसिक सन्तुलन सिकाउनुपर्ने प्रस्ताव राख्छिन्, जसमा दुवै पाहुना सहमत हुन्छन्।',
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
          'Sie hören einen Vortrag der Gesundheitspsychologin Prof. Dr. Miriam Sauter über Digital Detox und wirksame Erholung im Alltag. Sie hören den Vortrag ZWEIMAL. Wählen Sie bei jeder Aufgabe die richtige Lösung (a, b oder c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Bei welcher Veranstaltung hält Prof. Dr. Sauter ihren Vortrag?',
          options: [
            { key: 'a', label: 'a', text: 'Auf einer Messe für neue Smartphone-Technik.' },
            { key: 'b', label: 'b', text: 'Bei einem Elternabend einer Grundschule.' },
            { key: 'c', label: 'c', text: 'Bei einem Symposium für Prävention und Arbeitsgesundheit.' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Vortrag',
            turns: [
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Sehr geehrte Damen und Herren, ich freue mich sehr, heute auf diesem Symposium für Prävention und Arbeitsgesundheit über ein Schlagwort zu sprechen, das uns fast überall begegnet: Digital Detox. Gleich vorweg möchte ich eine falsche Erwartung dämpfen. Ein einzelnes handyfreies Wochenende in den Bergen fühlt sich zwar angenehm an, sorgt aber noch längst nicht für nachhaltige Entlastung, wenn am Montagmorgen sofort wieder hundert ungelesene Meldungen warten.',
                marks: [
                  ['Symposium für Prävention und Arbeitsgesundheit', 'clue'],
                  ['Ein einzelnes handyfreies Wochenende in den Bergen fühlt sich zwar angenehm an, sorgt aber noch längst nicht für nachhaltige Entlastung', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Warum raubt uns ständige Erreichbarkeit überhaupt so viel Kraft? Die Kognitionsforschung spricht hier vom sogenannten Aufmerksamkeitsrest. Dabei geht es nicht nur um müde Augen durch helle Displays: Schon ein kurzes Aufblinken einer Nachricht am Schreibtisch führt dazu, dass ein Teil unserer geistigen Konzentration noch Minuten später bei der Unterbrechung hängen bleibt, selbst wenn wir die Nachricht gar nicht sofort öffnen.',
                marks: [
                  ['nicht nur um müde Augen durch helle Displays', 'trap'],
                  ['dass ein Teil unserer geistigen Konzentration noch Minuten später bei der Unterbrechung hängen bleibt', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Wie stark feste Regeln wirken, zeigte unsere Kölner Feldstudie von 2024 mit zwei vergleichbaren Büroteams. Ein Team rief E-Mails weiterhin laufend ab, während das zweite feste Zeitfenster dreimal täglich einführte und Push-Benachrichtigungen abschaltete. Entgegen der Befürchtung der Leitung wurde keine einzige dringende Kundenanfrage verpasst, die Produktivität blieb konstant – gleichzeitig sank der gemessene Stresspegel im zweiten Team spürbar.',
                marks: [
                  ['feste Zeitfenster dreimal täglich einführte', 'clue'],
                  ['Entgegen der Befürchtung der Leitung wurde keine einzige dringende Kundenanfrage verpasst', 'trap'],
                  ['die Produktivität blieb konstant – gleichzeitig sank der gemessene Stresspegel im zweiten Team spürbar', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Spannend ist auch der Blick auf unseren Feierabend. Viele erschöpfte Menschen glauben, pures Nichtstun auf dem Sofa mit nebenbei laufendem Video-Stream sei die beste Erholung. Unsere Erholungsforschung belegt jedoch das Gegenteil: Echtes gedankliches Abschalten gelingt dem Gehirn deutlich besser durch aktive, bildschirmfreie Tätigkeiten wie Kochen, Musizieren oder ein Gespräch mit Freunden, weil die Gedanken dann nicht weiter um unerledigte Aufgaben kreisen.',
                marks: [
                  ['pures Nichtstun auf dem Sofa mit nebenbei laufendem Video-Stream', 'trap'],
                  ['Echtes gedankliches Abschalten gelingt dem Gehirn deutlich besser durch aktive, bildschirmfreie Tätigkeiten', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Einen erstaunlich schnellen Effekt beobachten wir zudem bei städtischen Grünflächen. Man muss dafür weder auf dem Land aufgewachsen sein noch zwei Stunden sportlich joggen. Messungen an Berufstätigen mitten in Großstädten zeigen, dass bereits zwanzig Minuten ruhige Bewegung in einem einfachen Stadtpark den Spiegel des Stresshormons Cortisol nachweisbar senken.',
                marks: [
                  ['weder auf dem Land aufgewachsen sein noch zwei Stunden sportlich joggen', 'trap'],
                  ['bereits zwanzig Minuten ruhige Bewegung in einem einfachen Stadtpark den Spiegel des Stresshormons Cortisol nachweisbar senken', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Trotz all dieser Erkenntnisse beobachte ich bei vielen betrieblichen Gesundheitsprogrammen immer wieder denselben Fehler. Manche Unternehmen bieten zwar Achtsamkeits-Apps und Entspannungskurse nach Feierabend an, sparen aber an ausreichendem Personal. Auf diese Weise wird die Verantwortung für Stressbewältigung einseitig auf die einzelnen Beschäftigten abgewälzt, statt die eigentlichen Belastungsquellen im Arbeitsablauf zu prüfen.',
                marks: [
                  ['wird die Verantwortung für Stressbewältigung einseitig auf die einzelnen Beschäftigten abgewälzt, statt die eigentlichen Belastungsquellen im Arbeitsablauf zu prüfen', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Was können wir dennoch sofort im eigenen Alltag umsetzen, ohne gleich alle Messenger zu löschen oder unsere Bildschirmzeit extrem auf fünfzehn Minuten zu begrenzen? Bewährt hat sich eine überraschend einfache Doppelregel: Das Smartphone lädt über Nacht an einem festen Platz außerhalb des Schlafzimmers, und mit Familie oder Mitbewohnenden vereinbart man täglich eine feste bildschirmfreie Stunde am Abend.',
                marks: [
                  ['ohne gleich alle Messenger zu löschen oder unsere Bildschirmzeit extrem auf fünfzehn Minuten zu begrenzen', 'trap'],
                  ['Das Smartphone lädt über Nacht an einem festen Platz außerhalb des Schlafzimmers, und mit Familie oder Mitbewohnenden vereinbart man täglich eine feste bildschirmfreie Stunde am Abend', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Sauter',
                gender: 'female',
                de: 'Ein einmonatiger Rückzug ohne Strom oder eine pauschale Verteufelung moderner Technik löst unsere Probleme also nicht. Echte psychische Erholung gelingt nur dann, wenn persönliche Grenzen im Alltag und verbindliche organisatorische Regeln im Betrieb sinnvoll ineinandergreifen. Herzlichen Dank für Ihre Aufmerksamkeit.',
                marks: [
                  ['Ein einmonatiger Rückzug ohne Strom oder eine pauschale Verteufelung moderner Technik löst unsere Probleme also nicht', 'trap'],
                  ['wenn persönliche Grenzen im Alltag und verbindliche organisatorische Regeln im Betrieb sinnvoll ineinandergreifen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Was stellt Prof. Dr. Sauter zu Beginn über „Digital Detox“ klar?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein einzelnes handyfreies Wochenende reicht allein nicht für dauerhafte Entlastung.' },
                  { key: 'b', label: 'b', text: 'Ein völliger Verzicht auf das Internet lässt sich heute problemlos umsetzen.' },
                  { key: 'c', label: 'c', text: 'Vor allem ältere Berufstätige profitieren von kurzen Medienpausen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zwar-aber-Einschränkung',
                  en: 'Short-relief vs. lasting-effect trap',
                  ne: 'क्षणिक राहत र दिगो समाधानको फरक जाल',
                },
                evidence: 'Ein einzelnes handyfreies Wochenende in den Bergen fühlt sich zwar angenehm an, sorgt aber noch längst nicht für nachhaltige Entlastung',
                explain: {
                  en: 'She dampens expectations right away: one phone-free weekend feels nice, but won’t give lasting relief if 100 unread messages hit on Monday.',
                  ne: 'पहाडमा एक शनिबार-आइतबार फोनबिना बस्दा रमाइलो त लाग्छ, तर सोमबार फेरि सयौँ मेसेज पर्खिरहेका भए दिगो राहत मिल्दैन भनेर उनले सुरुमै स्पष्ट पारेकी छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Was beschreibt die Referentin mit dem Begriff „Aufmerksamkeitsrest“?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass man ohne digitale Erinnerungen leichter Termine vergisst.' },
                  { key: 'b', label: 'b', text: 'Dass helle Bildschirme vor allem die Augenmuskulatur schwächen.' },
                  { key: 'c', label: 'c', text: 'Dass selbst kurze Benachrichtigungen die Konzentration noch minutenlang stören.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Nicht-nur-Falle',
                  en: '“Not only X” distractor trap',
                  ne: '“nicht nur” शब्दमा अल्झिने जाल',
                },
                evidence: 'Schon ein kurzes Aufblinken einer Nachricht am Schreibtisch führt dazu, dass ein Teil unserer geistigen Konzentration noch Minuten später bei der Unterbrechung hängen bleibt',
                explain: {
                  en: 'Tired eyes are brushed aside (“nicht nur”); “attention residue” means even a brief notification ping keeps part of your focus stuck on the interruption for minutes afterward.',
                  ne: 'आँखाको थकान मात्र होइन; मेसेजको सानो नोटिफिकेसन आउँदा नखोले पनि मिनेटौँसम्म दिमागको एकाग्रता त्यहीँ अल्झिरहने अवस्थालाई नै उनले “Aufmerksamkeitsrest” भनेकी छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was ergab die Kölner Feldstudie von 2024 mit zwei Büroteams?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Team ohne Push-Meldungen übersah wichtige Kundenanfragen.' },
                  { key: 'b', label: 'b', text: 'Feste E-Mail-Zeiten senkten den Stress bei unveränderter Arbeitsleistung.' },
                  { key: 'c', label: 'c', text: 'Feste Zeitfenster führten zu spürbar geringerer Produktivität.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Entgegen-der-Befürchtung-Falle',
                  en: 'Disproved-fear trap',
                  ne: 'गलत साबित भएको डरको जाल',
                },
                evidence: 'Entgegen der Befürchtung der Leitung wurde keine einzige dringende Kundenanfrage verpasst, die Produktivität blieb konstant – gleichzeitig sank der gemessene Stresspegel im zweiten Team spürbar.',
                explain: {
                  en: 'Not a single urgent client request was missed and productivity stayed steady, while measured stress dropped noticeably in the team using fixed email windows.',
                  ne: 'व्यवस्थापनको डरविपरीत कुनै जरुरी ग्राहक सन्देश छुटेन र कामको नतिजा पनि उस्तै रह्यो, तर निश्चित समयमा मात्र इमेल हेर्ने टोलीको तनाव स्पष्ट घट्यो।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Warum erholt man sich laut Erholungsforschung beim bloßen Nichtstun auf dem Sofa oft schlecht?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil abendliche Video-Streams grundsätzlich zu frühem Einschlafen führen.' },
                  { key: 'b', label: 'b', text: 'Weil echtes gedankliches Abschalten eher durch aktive, bildschirmfreie Tätigkeiten gelingt.' },
                  { key: 'c', label: 'c', text: 'Weil körperliche Ruhe am Abend den Kreislauf überlastet.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Alltagsmythos-vs.-Beleg-Falle',
                  en: 'Common-belief vs. finding trap',
                  ne: 'सामान्य विश्वास र अनुसन्धानको फरक जाल',
                },
                evidence: 'Echtes gedankliches Abschalten gelingt dem Gehirn deutlich besser durch aktive, bildschirmfreie Tätigkeiten wie Kochen, Musizieren oder ein Gespräch mit Freunden',
                explain: {
                  en: 'Passively slumping on the sofa with a stream still lets work thoughts loop; active screen-free activities like cooking, music, or chatting genuinely switch the brain off.',
                  ne: 'सोफामा भिडियो हेर्दै पल्टिँदा पनि कामकै कुरा दिमागमा घुमिरहन्छ; खाना पकाउने, संगीत बजाउने वा साथीसँग गफ गर्नेजस्ता सक्रिय र स्क्रिनरहित कामले दिमागलाई साँच्चै आराम दिन्छ।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Welche Wirkung haben Aufenthalte in städtischen Parks laut den Messungen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie helfen nur, wenn man mindestens zwei Stunden intensiv joggt.' },
                  { key: 'b', label: 'b', text: 'Sie wirken vor allem bei Menschen mit ländlicher Herkunft.' },
                  { key: 'c', label: 'c', text: 'Schon zwanzig Minuten ruhige Bewegung senken messbar Stresshormone.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-noch-Ausschluss',
                  en: 'Neither-nor elimination check',
                  ne: 'अतिरिक्त सर्त अस्वीकार गर्ने प्रश्न',
                },
                evidence: 'bereits zwanzig Minuten ruhige Bewegung in einem einfachen Stadtpark den Spiegel des Stresshormons Cortisol nachweisbar senken.',
                explain: {
                  en: 'You need neither a rural upbringing nor a two-hour jog (“weder … noch”); just 20 minutes of calm movement in a regular city park measurably lowers cortisol.',
                  ne: 'गाउँमा हुर्केको हुनुपर्दैन न त दुई घण्टा दौडनुपर्छ; सहरकै सामान्य पार्कमा २० मिनेट शान्त हिँडाइले नै तनावको हर्मोन (Cortisol) घटाउँछ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Welchen typischen Fehler kritisiert die Psychologin an vielen betrieblichen Gesundheitsprogrammen?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass die Verantwortung für Stressbewältigung einseitig den Beschäftigten zugeschoben wird.' },
                  { key: 'b', label: 'b', text: 'Dass die Kurse ausschließlich mitten in der Arbeitszeit liegen.' },
                  { key: 'c', label: 'c', text: 'Dass Firmen kaum noch Geld für Achtsamkeits-Apps ausgeben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Verantwortungs-Verschiebung',
                  en: 'Blame-shift identification',
                  ne: 'जिम्मेवारी पन्छाउने प्रवृत्ति पहिचान',
                },
                evidence: 'Auf diese Weise wird die Verantwortung für Stressbewältigung einseitig auf die einzelnen Beschäftigten abgewälzt, statt die eigentlichen Belastungsquellen im Arbeitsablauf zu prüfen.',
                explain: {
                  en: 'Offering apps and after-work classes while understaffing teams shifts stress management unfairly onto individuals instead of fixing structural workload.',
                  ne: 'कर्मचारी संख्या नबढाई खाली एप र साँझको कोर्स मात्र दिँदा तनाव घटाउने जिम्मा एकतर्फी रूपमा कर्मचारीकै काँधमा थुपारिन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche konkrete Alltagsregel empfiehlt Prof. Dr. Sauter für zu Hause?',
                options: [
                  { key: 'a', label: 'a', text: 'Das Handy außerhalb des Schlafzimmers laden und abends eine feste Offline-Stunde vereinbaren.' },
                  { key: 'b', label: 'b', text: 'Alle Messenger-Dienste dauerhaft vom privaten Smartphone entfernen.' },
                  { key: 'c', label: 'c', text: 'Die gesamte tägliche Bildschirmzeit streng auf fünfzehn Minuten beschränken.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Extrem-Verzicht-Falle',
                  en: 'Extreme-cutback trap',
                  ne: 'कठोर प्रतिबन्धको जाल',
                },
                evidence: 'Das Smartphone lädt über Nacht an einem festen Platz außerhalb des Schlafzimmers, und mit Familie oder Mitbewohnenden vereinbart man täglich eine feste bildschirmfreie Stunde am Abend.',
                explain: {
                  en: 'She dismisses deleting all messengers or cutting screen time to 15 minutes; instead she recommends charging the phone outside the bedroom plus one agreed screen-free evening hour.',
                  ne: 'सबै मेसेन्जर हटाउनु वा दिनमा १५ मिनेट मात्र फोन चलाउनु अव्यावहारिक छ; फोन सुत्ने कोठाबाहिर चार्जमा राख्नु र बेलुका एक घण्टा स्क्रिनरहित समय तोक्नु उनको सुझाव हो।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Worauf zielt die zentrale Schlussfolgerung des Vortrags ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Moderne Technik sollte aus dem Berufsalltag weitgehend verbannt werden.' },
                  { key: 'b', label: 'b', text: 'Jeder Berufstätige sollte einmal im Jahr einen Monat ohne Strom verreisen.' },
                  { key: 'c', label: 'c', text: 'Nachhaltige Erholung erfordert persönliche Grenzen ebenso wie verbindliche Betriebsregeln.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Doppel-Lösung-vs.-Extrem-Falle',
                  en: 'Balanced-solution vs. extreme trap',
                  ne: 'सन्तुलित निष्कर्ष र अतिवाद छुट्याउने जाल',
                },
                evidence: 'Echte psychische Erholung gelingt nur dann, wenn persönliche Grenzen im Alltag und verbindliche organisatorische Regeln im Betrieb sinnvoll ineinandergreifen.',
                explain: {
                  en: 'She rejects demonizing technology or off-grid month-long retreats; lasting mental recovery needs personal daily boundaries working together with binding workplace rules.',
                  ne: 'प्रविधिलाई दोष दिएर वा एक महिना बिजुलीबिना बसेर समस्या टर्दैन; व्यक्तिगत सीमा र अफिसको स्पष्ट नियम दुवै मिलेर मात्र दिगो मानसिक विश्राम सम्भव हुन्छ।',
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
          'Sie lesen in einem Gesundheitsblog vier Beiträge zum Thema „Wie schützen wir unsere psychische Gesundheit im Berufs- und Studienalltag?“. Entscheiden Sie bei den Aufgaben 1 bis 9, welche Person (a, b, c oder d) die jeweilige Aussage macht. Jeder Buchstabe kann mehrfach gewählt werden.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Welche Person arbeitet im medizinischen Schichtdienst?',
          options: [
            { key: 'a', label: 'a', text: 'Maren' },
            { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
            { key: 'c', label: 'c', text: 'Samir' },
            { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
          ],
          answer: 'c',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Blogbeiträge (a–d): Mein Weg aus der Dauererschöpfung',
            cards: [
              {
                key: 'a',
                title: 'Maren (34, Projektmanagerin in einer Werbeagentur)',
                meta: 'Gesundheitsforum · vor 4 Stunden',
                de: 'Vor zwei Jahren stand ich kurz vor einem echten Burnout, weil ich abends um zehn noch Kundenmails auf meinem Privathandy beantwortete und selbst im Urlaub ständig in den Projektchat schaute. Nach einer dreiwöchigen ärztlichen Auszeit habe ich radikal umgestellt: Seitdem benutze ich für die Agentur ein getrenntes Diensttelefon, das werktags ab halb sieben abends sowie am Wochenende konsequent in der Schreibtischschublade bleibt. Überrascht hat mich, wie schnell mein Team diese klare Grenze respektiert hat. Ein kleines bisschen vermisse ich höchstens den spontanen Austausch mit Kolleginnen in anderen Zeitzonen, die erst abends online sind.',
                marks: [
                  ['kurz vor einem echten Burnout', 'clue'],
                  ['benutze ich für die Agentur ein getrenntes Diensttelefon, das werktags ab halb sieben abends sowie am Wochenende konsequent in der Schreibtischschublade bleibt', 'answer'],
                  ['vermisse ich höchstens den spontanen Austausch mit Kolleginnen in anderen Zeitzonen', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Lakshmi Shrestha (26, Masterstudentin und Werkstudentin)',
                meta: 'Gesundheitsforum · gestern',
                de: 'Zwischen zwanzig Stunden Werkstudentenjob, anspruchsvollen Prüfungen und dem Gefühl, meiner Familie immer nur Erfolge melden zu müssen, bekam ich im letzten Winter heftige Schlafstörungen. Teure Wellness-Wochenenden kamen finanziell gar nicht infrage. Wirklich geholfen hat mir erst eine einfache feste Alltagsstruktur: Nach vierzehn Uhr trinke ich keinen Kaffee mehr, und jeden Donnerstagabend besuche ich einen kleinen Töpferkurs, bei dem meine Hände beschäftigt sind und das Handy im Spind liegt. Außerdem bin ich unserer Hochschule enorm dankbar für die kostenfreie psychologische Kurzberatung, in der ich gelernt habe, meinen Wochenplan realistisch statt perfektionistisch aufzubauen.',
                marks: [
                  ['Teure Wellness-Wochenenden kamen finanziell gar nicht infrage', 'trap'],
                  ['besuche ich einen kleinen Töpferkurs, bei dem meine Hände beschäftigt sind und das Handy im Spind liegt', 'answer'],
                  ['für die kostenfreie psychologische Kurzberatung, in der ich gelernt habe, meinen Wochenplan realistisch statt perfektionistisch aufzubauen', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Samir (41, Krankenpfleger auf einer Intensivstation)',
                meta: 'Gesundheitsforum · vor 2 Tagen',
                de: 'Seit zwölf Jahren arbeite ich im medizinischen Schichtdienst mit wechselnden Früh-, Spät- und Nachtdiensten. Wenn ich in Ratgebern lese, man solle einfach jeden Abend um punkt zehn Uhr ins Bett gehen, macht mich das manchmal richtig wütend – solche pauschalen Schlaftipps gehen komplett an unserer Realität vorbei. Eine spürbare Verbesserung brachte erst unsere Initiative über den Betriebsrat: Wir haben einen vorwärts rotierenden Dienstplan und einen ruhigen Pausenraum auf der Station durchgesetzt. Trotzdem mache ich mir weiter Sorgen, weil der anhaltende Personalmangel selbst die besten Dienstpläne immer wieder über den Haufen wirft.',
                marks: [
                  ['arbeite ich im medizinischen Schichtdienst', 'clue'],
                  ['solche pauschalen Schlaftipps gehen komplett an unserer Realität vorbei', 'answer'],
                  ['weil der anhaltende Personalmangel selbst die besten Dienstpläne immer wieder über den Haufen wirft', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Prof. Dr. Ulrike Brandt (55, Leiterin einer betrieblichen Beratungsstelle)',
                meta: 'Gesundheitsforum · vor 4 Tagen',
                de: 'Seit über zwanzig Jahren begleite ich mittelständische Betriebe bei der betrieblichen Burnout-Prävention. Sehr skeptisch bin ich immer dann, wenn Firmen einen einzelnen Motivationsvortrag buchen oder bunte Achtsamkeitsposter im Flur aufhängen, während die eigentliche Arbeitsmenge unverändert hoch bleibt. Glaubwürdige Vorsorge beginnt bei der Vorbildrolle der Führungskräfte: Wer selbst am Sonntagabend nicht dringende E-Mails verschickt, signalisiert unterschwellig ständige Rufbereitschaft. Statt schöner Plakate brauchen Betriebe alle sechs Monate kurze, anonyme Befragungen im Team, damit chronische Überlastung frühzeitig auffällt.',
                marks: [
                  ['wenn Firmen einen einzelnen Motivationsvortrag buchen oder bunte Achtsamkeitsposter im Flur aufhängen, während die eigentliche Arbeitsmenge unverändert hoch bleibt', 'answer'],
                  ['beginnt bei der Vorbildrolle der Führungskräfte: Wer selbst am Sonntagabend nicht dringende E-Mails verschickt', 'answer'],
                  ['alle sechs Monate kurze, anonyme Befragungen im Team, damit chronische Überlastung frühzeitig auffällt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'match',
            prompt: 'Wer kritisiert oberflächliche Einzelveranstaltungen, solange die tatsächliche Arbeitsmenge im Betrieb unverändert bleibt?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Einzelmaßnahme-vs.-Struktur-Check',
              en: 'Surface-perk vs. workload check',
              ne: 'सतही कार्यक्रम र वास्तविक कामको चाप छुट्याउने',
            },
            evidence: 'Sehr skeptisch bin ich immer dann, wenn Firmen einen einzelnen Motivationsvortrag buchen oder bunte Achtsamkeitsposter im Flur aufhängen, während die eigentliche Arbeitsmenge unverändert hoch bleibt.',
            explain: {
              en: 'Prof. Dr. Brandt criticizes booking one-off motivational lectures or hanging mindfulness posters while workloads stay just as heavy.',
              ne: 'कामको वास्तविक चाप नघटाई एकदिने प्रेरणादायी भाषण वा पोस्टर टाँस्नुको अर्थ छैन भनेर Prof. Dr. Brandt ले आलोचना गरेकी छन्।',
            },
          },
          {
            num: 2,
            format: 'match',
            prompt: 'Wer hat durch eine handwerkliche Freizeitbeschäftigung einen bildschirmfreien Ausgleich zum Leistungsdruck gefunden?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Handy-Stichwort-Falle (a vs. b)',
              en: 'Phone-keyword split (Maren vs. Lakshmi)',
              ne: 'फोन-सम्बन्धी शब्दमा झुक्किने जाल',
            },
            evidence: 'jeden Donnerstagabend besuche ich einen kleinen Töpferkurs, bei dem meine Hände beschäftigt sind und das Handy im Spind liegt.',
            explain: {
              en: 'Both Maren and Lakshmi put their phones away, but Lakshmi specifically found a screen-free craft outlet in her Thursday pottery class.',
              ne: 'Maren र Lakshmi दुवैले फोन टाढा राख्छन्, तर माटोका भाँडा बनाउने (Töpferkurs) हस्तकला कक्षाबाट स्क्रिनरहित सन्तुलन पाउने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 3,
            format: 'match',
            prompt: 'Wer ärgert sich über allgemeine Schlaftipps, die an der Lebensrealität von Schichtarbeitenden vorbeigehen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schlaf-Stichwort-Falle (b vs. c)',
              en: 'Sleep-keyword split (Lakshmi vs. Samir)',
              ne: 'निद्रा शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Wenn ich in Ratgebern lese, man solle einfach jeden Abend um punkt zehn Uhr ins Bett gehen, macht mich das manchmal richtig wütend – solche pauschalen Schlaftipps gehen komplett an unserer Realität vorbei.',
            explain: {
              en: 'Lakshmi had insomnia, but ICU nurse Samir gets angry at blanket sleep-guide advice (“bed at 10 p.m. every night”) that ignores shift work.',
              ne: 'लक्ष्मीलाई निद्राको समस्या थियो, तर सिफ्टमा काम गर्नेहरूको वास्तविकता नबुझी दिइने सामान्य सुत्ने टिप्स देखेर रिसाउने व्यक्ति Samir हुन्।',
            },
          },
          {
            num: 4,
            format: 'match',
            prompt: 'Wer hat durch die strikte Trennung von Dienst- und Privatgerät wieder klare Grenzen nach Feierabend gezogen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Konkrete-Technikgrenze',
              en: 'Two-device boundary match',
              ne: 'दुईवटा फोन छुट्याउने उपाय पहिचान',
            },
            evidence: 'benutze ich für die Agentur ein getrenntes Diensttelefon, das werktags ab halb sieben abends sowie am Wochenende konsequent in der Schreibtischschublade bleibt.',
            explain: {
              en: 'Maren switched to a separate work phone that stays locked in a drawer from 6:30 p.m. on weekdays and all weekend.',
              ne: 'Maren ले अफिसका लागि छुट्टै फोन राखेर बेलुका ६:३० पछि र शनिबार-आइतबार दराजमै थन्क्याएर स्पष्ट सीमा बनाएकी छन्।',
            },
          },
          {
            num: 5,
            format: 'match',
            prompt: 'Wer fordert, dass Vorgesetzte durch ihr eigenes Verhalten vorleben, wann Arbeitspausen respektiert werden müssen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'E-Mail-Abend-Falle (a vs. d)',
              en: 'Evening-email split (Maren vs. Brandt)',
              ne: 'साँझको इमेल प्रसंग छुट्याउने जाल',
            },
            evidence: 'Glaubwürdige Vorsorge beginnt bei der Vorbildrolle der Führungskräfte: Wer selbst am Sonntagabend nicht dringende E-Mails verschickt, signalisiert unterschwellig ständige Rufbereitschaft.',
            explain: {
              en: 'Maren set her own limit, while Prof. Dr. Brandt stresses managers’ role-model duty not to send non-urgent emails on Sunday nights.',
              ne: 'Maren ले आफ्नो सीमा तोकिन्, तर हाकिमहरूले आफैँ आइतबार राति इमेल नपठाएर उदाहरण बन्नुपर्छ भन्ने तर्क Prof. Dr. Brandt को हो।',
            },
          },
          {
            num: 6,
            format: 'match',
            prompt: 'Wer nutzte eine kostenfreie Beratungsmöglichkeit der Hochschule, um den eigenen Wochenplan realistischer zu strukturieren?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Beratung-Stichwort-Falle (b vs. d)',
              en: 'Counseling-keyword split (Lakshmi vs. Brandt)',
              ne: 'परामर्श शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'bin ich unserer Hochschule enorm dankbar für die kostenfreie psychologische Kurzberatung, in der ich gelernt habe, meinen Wochenplan realistisch statt perfektionistisch aufzubauen.',
            explain: {
              en: 'Prof. Dr. Brandt runs a corporate counseling service, whereas Lakshmi used her university’s free short-term counseling to build a realistic weekly schedule.',
              ne: 'Prof. Dr. Brandt ले कम्पनीमा परामर्श चलाउँछिन्, तर कलेजको निःशुल्क छोटो परामर्श लिएर हप्ताको तालिका व्यावहारिक बनाउने लक्ष्मी श्रेष्ठ हुन्।',
            },
          },
          {
            num: 7,
            format: 'match',
            prompt: 'Wer vermisst trotz der positiven Veränderung gelegentlich den unmittelbaren Austausch mit internationalen Kolleginnen und Kollegen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Kleine-Einschränkung-Suche',
              en: 'Small-downside detail match',
              ne: 'सानो कमजोरी वा गुनासो चिन्ने प्रश्न',
            },
            evidence: 'Ein kleines bisschen vermisse ich höchstens den spontanen Austausch mit Kolleginnen in anderen Zeitzonen, die erst abends online sind.',
            explain: {
              en: 'Despite being glad about locking away her work phone, Maren admits she slightly misses spontaneous evening chats with colleagues in other time zones.',
              ne: 'अफिसको फोन बन्द गर्दा फाइदा भए पनि अरू टाइमजोनका सहकर्मीसँग बेलुका हुने सहज कुराकानी अलिकति छुटेजस्तो लाग्छ भनी Maren ले लेखेकी छन्।',
            },
          },
          {
            num: 8,
            format: 'match',
            prompt: 'Wer befürchtet, dass dauerhafter Personalmangel selbst gut durchdachte Dienstpläne immer wieder zunichtemacht?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Paraphrase-Erkennung („über den Haufen werfen“)',
              en: 'Idiom-paraphrase check',
              ne: 'टुक्काको अर्थ चिन्ने प्रश्न',
            },
            evidence: 'weil der anhaltende Personalmangel selbst die besten Dienstpläne immer wieder über den Haufen wirft.',
            explain: {
              en: 'Samir warns that ongoing understaffing (“anhaltender Personalmangel”) repeatedly disrupts (“über den Haufen wirft”) even well-designed shift rosters.',
              ne: 'निरन्तर कर्मचारी अभावले राम्रा सिफ्ट तालिका पनि बारम्बार भताभुङ्ग पार्छ भन्ने चिन्ता Samir को हो।',
            },
          },
          {
            num: 9,
            format: 'match',
            prompt: 'Wer plädiert für regelmäßige anonyme Befragungen im Unternehmen, um Überlastung frühzeitig sichtbar zu machen?',
            options: [
              { key: 'a', label: 'a', text: 'Maren' },
              { key: 'b', label: 'b', text: 'Lakshmi Shrestha' },
              { key: 'c', label: 'c', text: 'Samir' },
              { key: 'd', label: 'd', text: 'Prof. Dr. Ulrike Brandt' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Vorsorge-Instrument-Zuordnung',
              en: 'Prevention-tool attribution',
              ne: 'रोकथामको उपाय चिन्ने प्रश्न',
            },
            evidence: 'brauchen Betriebe alle sechs Monate kurze, anonyme Befragungen im Team, damit chronische Überlastung frühzeitig auffällt.',
            explain: {
              en: 'Prof. Dr. Brandt recommends short anonymous team surveys every six months so chronic overload is caught early.',
              ne: 'अत्यधिक कामको बोझ समयमै पत्ता लगाउन हरेक ६ महिनामा टोलीभित्र गोप्य सर्वेक्षण गर्नुपर्छ भन्ने सुझाव Prof. Dr. Brandt को हो।',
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
          'Sie lesen in einer Gesundheitszeitschrift einen Artikel über lange Wartezeiten in der Psychotherapie und neue Lösungsansätze. Wählen Sie für die Lücken [10] bis [15] jeweils den passenden Satz aus der Liste (a–h). Zwei Sätze passen nicht.',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel [0] aus der Einleitung: „Über seelische Erschöpfung oder Angststörungen zu sprechen, galt noch vor einer Generation vielen als Tabu.“ → passt vor den Gegensatz „Heute hingegen …“',
          options: [],
          answer: 'Beispiel-Satz 0',
        },
        documents: [
          {
            docType: 'article',
            header: 'Warten auf Hilfe: Warum psychotherapeutische Versorgung neu gedacht wird',
            subhead: 'Steigende Nachfrage, regionale Lücken und neue Übergangsangebote verändern den Zugang zur Psychotherapie im deutschsprachigen Raum',
            paragraphs: [
              {
                de: 'Über seelische Erschöpfung oder Angststörungen zu sprechen, galt noch vor einer Generation vielen als Tabu. Heute hingegen nehmen immer mehr junge wie ältere Menschen seelische Warnsignale ernst und suchen frühzeitig professionelle Unterstützung. [10] Für Betroffene bedeutet das oft, dutzende Praxen telefonisch abzuklappern, bevor überhaupt ein erster freier Platz in Aussicht steht.',
                marks: [
                  ['suchen frühzeitig professionelle Unterstützung', 'clue'],
                  ['dutzende Praxen telefonisch abzuklappern', 'clue'],
                ],
              },
              {
                de: 'Fachverbände machen dafür weniger einen Mangel an ausgebildeten Psychologinnen verantwortlich als vielmehr die starre Bedarfsplanung der Krankenkassen. Diese Berechnung legt fest, wie viele Praxen in einer Region überhaupt mit gesetzlichen Kassen abrechnen dürfen, und stammt in ihren Grundzügen noch aus dem Jahr 1999. [11] Wer abseits der Großstädte lebt, wartet daher nicht selten doppelt so lange wie Patientinnen in Universitätsstädten.',
                marks: [
                  ['stammt in ihren Grundzügen noch aus dem Jahr 1999', 'clue'],
                  ['wartet daher nicht selten doppelt so lange wie Patientinnen in Universitätsstädten', 'answer'],
                ],
              },
              {
                de: 'Um akute Notlagen schneller einzuordnen, wurde vor einigen Jahren die psychotherapeutische Sprechstunde eingeführt. Über landesweite Terminservicestellen erhalten Ratsuchende meist binnen weniger Wochen ein klärendes Erstgespräch. [12] Nach dieser ersten Einschätzung beginnt für viele Menschen nämlich erneut eine geduldszehrende Suche nach einer Praxis mit freier Kapazität für wöchentliche Sitzungen.',
                marks: [
                  ['erhalten Ratsuchende meist binnen weniger Wochen ein klärendes Erstgespräch', 'clue'],
                  ['Nach dieser ersten Einschätzung beginnt für viele Menschen nämlich erneut eine geduldszehrende Suche', 'answer'],
                ],
              },
              {
                de: 'Vor diesem Hintergrund rücken Behandlungsformen stärker in den Fokus, die lange im Schatten der klassischen Einzeltherapie standen. Besonders die ambulante Gruppentherapie wird von vielen Fachleuten inzwischen gezielt ausgebaut. [13] Zugleich berichten Teilnehmende immer wieder, wie heilsam das Gefühl ist, mit Schlafproblemen, Burnout oder Panikattacken eben nicht allein dazustehen.',
                marks: [
                  ['Besonders die ambulante Gruppentherapie wird von vielen Fachleuten inzwischen gezielt ausgebaut', 'clue'],
                  ['Zugleich berichten Teilnehmende immer wieder, wie heilsam das Gefühl ist', 'clue'],
                ],
              },
              {
                de: 'Einen weiteren Baustein bilden geprüfte digitale Gesundheitsanwendungen, die Ärztinnen und Psychotherapeuten seit einigen Jahren auf Rezept verordnen können. Sie enthalten alltagsnahe Übungen zur Stressregulation, Schlafhygiene und Gedankenbeobachtung. [14] Bei schweren depressiven Krisen ersetzen sie den persönlichen Kontakt in einer Praxis zwar keinesfalls, verkürzen aber die oft belastende Leere während der Wartezeit.',
                marks: [
                  ['alltagsnahe Übungen zur Stressregulation, Schlafhygiene und Gedankenbeobachtung', 'clue'],
                  ['verkürzen aber die oft belastende Leere während der Wartezeit', 'answer'],
                ],
              },
              {
                de: 'Trotz solcher Übergangslösungen sind sich Gesundheitsexperten einig, dass bloßes Verwalten des Mangels nicht ausreicht. Neben einer spürbaren Aufstockung regulärer Kassensitze braucht es niedrigschwellige Anlaufstellen direkt im Lebensalltag. [15] Nur wenn Vorbeugung und zügige Behandlung gleichermaßen gestärkt werden, verlieren psychische Krisen dauerhaft ihren Schrecken.',
                marks: [
                  ['niedrigschwellige Anlaufstellen direkt im Lebensalltag', 'clue'],
                  ['Nur wenn Vorbeugung und zügige Behandlung gleichermaßen gestärkt werden', 'clue'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Besonders in dünn besiedelten Landkreisen klafft zwischen dem damaligen Rechenwert und dem heutigen Bedarf eine enorme Lücke.',
              },
              {
                key: 'b',
                de: 'Dazu gehören verlässliche Beratungsangebote an Schulen, Hochschulen und in Betrieben ebenso wie geschulte Hausarztpraxen.',
              },
              {
                key: 'c',
                de: 'Sie ermöglicht es einer einzigen Praxis, in derselben Zeit deutlich mehr Patientinnen fundiert zu begleiten.',
              },
              {
                key: 'd',
                de: 'Bereits um das Jahr 1900 empfing Sigmund Freud seine ersten Patienten in einer berühmten Wiener Privatpraxis.',
              },
              {
                key: 'e',
                de: 'So erfreulich dieser offene Umgang ist, hat er die bestehenden Versorgungskapazitäten vielerorts an ihre Belastungsgrenze gebracht.',
              },
              {
                key: 'f',
                de: 'Gleichzeitig investieren immer mehr Ferienhotels in den Alpen hohe Summen in exklusive Thermalbäder und Luxus-Spas.',
              },
              {
                key: 'g',
                de: 'Damit bieten diese Programme Betroffenen eine sofort verfügbare Orientierung für die ersten schwierigen Wochen.',
              },
              {
                key: 'h',
                de: 'Ein schneller Termin für diese erste Abklärung garantiert allerdings noch längst keinen regulären Anschlussplatz für die eigentliche Therapie.',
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
            answer: 'e',
            trapTag: {
              de: 'Referenz-Brücke („dieser offene Umgang“)',
              en: 'Demonstrative-bridge check',
              ne: 'वाक्य जोड्ने संकेत-पुल जाँच',
            },
            evidence: 'suchen frühzeitig professionelle Unterstützung. [10] Für Betroffene bedeutet das oft, dutzende Praxen telefonisch abzuklappern',
            explain: {
              en: 'Sentence e (“dieser offene Umgang”) picks up the falling stigma and explains why clinics hit capacity, setting up “bedeutet das oft” right after [10].',
              ne: 'वाक्य e को “dieser offene Umgang” ले बढ्दो खुलापनलाई जोडेर क्षमता भरिएको कारण दिन्छ, जसले लगत्तैको “bedeutet das oft” खुलाउँछ।',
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
              de: 'Zeit- & Ortsbezug („damaliger Rechenwert“ → „abseits der Großstädte“)',
              en: 'Time-and-place cohesion lock',
              ne: 'समय र स्थान जोड्ने सन्दर्भ जाँच',
            },
            evidence: 'stammt in ihren Grundzügen noch aus dem Jahr 1999. [11] Wer abseits der Großstädte lebt, wartet daher nicht selten doppelt so lange',
            explain: {
              en: 'Sentence a links “damaligen Rechenwert” (1999) to “dünn besiedelten Landkreisen”, unlocking “Wer abseits der Großstädte lebt … daher” right after [11].',
              ne: 'वाक्य a ले १९९९ को पुरानो हिसाब र ग्रामीण जिल्लाको खाडल जोड्छ, जसले लगत्तै सहरबाहिर बस्नेले दोब्बर कुर्नुपर्ने कारण (“daher”) पुष्टि गर्छ।',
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
            answer: 'h',
            trapTag: {
              de: 'Kontrast-Kette (allerdings → nämlich erneut)',
              en: 'Contrast-then-explanation lock',
              ne: 'विपरीत र व्याख्या शृंखला जाँच',
            },
            evidence: 'erhalten Ratsuchende meist binnen weniger Wochen ein klärendes Erstgespräch. [12] Nach dieser ersten Einschätzung beginnt für viele Menschen nämlich erneut eine geduldszehrende Suche',
            explain: {
              en: 'Sentence h (“diese Diagnose … allerdings noch längst keinen regulären Anschlussplatz”) bridges the fast initial appointment and the renewed search explained with “nämlich”.',
              ne: 'वाक्य h ले छिटो पहिलो भेटले नियमित थेरापी सिट पक्का गर्दैन (“allerdings”) भन्दै लगत्तैको “nämlich erneut” वाक्यसँग ठ्याक्कै जोड्छ।',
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
              de: 'Pronomen- & Zusatz-Kette („Sie“ → „Zugleich“)',
              en: 'Pronoun-plus-addition check',
              ne: 'सर्वनाम र “Zugleich” जोडा जाँच',
            },
            evidence: 'Besonders die ambulante Gruppentherapie wird von vielen Fachleuten inzwischen gezielt ausgebaut. [13] Zugleich berichten Teilnehmende immer wieder, wie heilsam das Gefühl ist',
            explain: {
              en: '“Sie” in sentence c refers to feminine “die ambulante Gruppentherapie”, naming its capacity advantage before “Zugleich” adds the emotional benefit of peer solidarity.',
              ne: 'वाक्य c को “Sie” ले अघिल्लो “Gruppentherapie” लाई जनाउँदै एउटै क्लिनिकले धेरै बिरामी हेर्न सक्ने फाइदा बताउँछ, अनि “Zugleich” ले अर्को भावनात्मक फाइदा थप्छ।',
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
            answer: 'g',
            trapTag: {
              de: 'Plural-Bezug („diese Programme“ → „sie … zwar“)',
              en: 'Plural-reference flow check',
              ne: 'बहुवचन सन्दर्भ प्रवाह जाँच',
            },
            evidence: 'Übungen zur Stressregulation, Schlafhygiene und Gedankenbeobachtung. [14] Bei schweren depressiven Krisen ersetzen sie den persönlichen Kontakt in einer Praxis zwar keinesfalls',
            explain: {
              en: 'Sentence g (“Damit bieten diese Programme …”) sums up what the prescription apps give right away, before the closing sentence qualifies their limits in severe crises.',
              ne: 'वाक्य g ले यी डिजिटल कार्यक्रमले सुरुका कठिन हप्तामा तुरुन्तै मार्गदर्शन दिने बताउँछ, र त्यसपछि अर्को वाक्यले गम्भीर संकटमा यसको सीमा खुलाउँछ।',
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
            answer: 'b',
            trapTag: {
              de: 'Ablenker-Ausschluss (d & f)',
              en: 'Off-topic distractor check',
              ne: 'प्रसंगबाहिरका वाक्य हटाउने जाँच',
            },
            evidence: 'niedrigschwellige Anlaufstellen direkt im Lebensalltag. [15] Nur wenn Vorbeugung und zügige Behandlung gleichermaßen gestärkt werden',
            explain: {
              en: 'Sentence b (“Dazu gehören …”) lists concrete everyday contact points (schools, colleges, workplaces, family doctors). Sentences d (Freud in 1900) and f (Alpine luxury spas) do not fit anywhere.',
              ne: 'वाक्य b को “Dazu gehören” ले दैनिक जीवनका परामर्श केन्द्र (स्कुल, कलेज, अफिस, पारिवारिक डाक्टर) खुलाउँछ। वाक्य d र f प्रसंगबाहिरका जाल हुन्।',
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
          'Sie lesen in einer überregionalen Zeitung einen Artikel über Ruhezeiten, Schlafkultur und veränderte Arbeitsrhythmen. Wählen Sie bei jeder Aufgabe (16 bis 21) die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'article',
            header: 'Vom Luxus zur Pflicht: Wie die Arbeitswelt den menschlichen Lebensrhythmus wiederentdeckt',
            subhead: 'Verkürzte Ruhepausen, Schichtsysteme und späte Nachrichten kosten Gesundheit und Leistungskraft – immer mehr Betriebe testen neue Wege',
            paragraphs: [
              {
                de: 'Wer heute über die Erschöpfung vieler Berufstätiger diskutiert, denkt oft zuerst an klassische Fabrikschichten oder an angeblich längere vertragliche Wochenarbeitszeiten. Doch Nachtschichten gab es schon vor hundert Jahren, und die reguläre Wochenstundenzahl ist auf dem Papier sogar leicht gesunken. Was den biologischen Lebensrhythmus tatsächlich aus dem Takt gebracht hat, ist vielmehr das lautlose Verschwinden der Grenze zwischen Büro und Privatleben: Durch mobile Endgeräte wandern unzählige kurze Arbeitsaufträge bis tief in den Feierabend hinein.',
                marks: [
                  ['Nachtschichten gab es schon vor hundert Jahren, und die reguläre Wochenstundenzahl ist auf dem Papier sogar leicht gesunken', 'trap'],
                  ['das lautlose Verschwinden der Grenze zwischen Büro und Privatleben: Durch mobile Endgeräte wandern unzählige kurze Arbeitsaufträge bis tief in den Feierabend hinein', 'answer'],
                ],
              },
              {
                de: 'Inzwischen greifen erste Arbeitgeber zu ungewöhnlichen Mitteln und richten schallgeschützte Ruheräume für kurze Erholungspausen am Nachmittag ein. Der Münchner Arbeitsmediziner Dr. Lukas Bergmann beurteilt solche Rückzugsorte grundsätzlich positiv, knüpft ihren Erfolg aber an eine entscheidende Bedingung: Nur wenn Vorgesetzte und Kollegium kurze Pausen offen akzeptieren und niemanden schief anschauen, der zwanzig Minuten die Augen schließt, erfüllen diese Räume ihren Zweck. Wo Müdigkeit noch als Schwäche gilt, verstauben teure Ruheliegen ungenutzt.',
                marks: [
                  ['knüpft ihren Erfolg aber an eine entscheidende Bedingung', 'clue'],
                  ['Nur wenn Vorgesetzte und Kollegium kurze Pausen offen akzeptieren und niemanden schief anschauen, der zwanzig Minuten die Augen schließt, erfüllen diese Räume ihren Zweck', 'answer'],
                ],
              },
              {
                de: 'Deutlich direkter setzte ein mittelständisches Logistikunternehmen in Bremen an: Seit anderthalb Jahren stellt der interne Mailserver zwischen neunzehn Uhr abends und sieben Uhr morgens keine internen Nachrichten mehr zu. Obwohl die Geschäftsführung anfangs befürchtete, internationale Auftraggeber könnten sich über verzögerte Antworten beschweren, blieben derartige Beschwerden vollständig aus. Stattdessen meldeten drei Viertel der Beschäftigten besseren Nachtschlaf und deutlich weniger Flüchtigkeitsfehler am nächsten Morgen.',
                marks: [
                  ['Obwohl die Geschäftsführung anfangs befürchtete, internationale Auftraggeber könnten sich über verzögerte Antworten beschweren, blieben derartige Beschwerden vollständig aus', 'trap'],
                  ['meldeten drei Viertel der Beschäftigten besseren Nachtschlaf und deutlich weniger Flüchtigkeitsfehler am nächsten Morgen', 'answer'],
                ],
              },
              {
                de: 'Dennoch melden Wirtschaftsverbände aus dem Handwerk und der Gastronomie deutliche Vorbehalte gegen starre gesetzliche Kommunikationssperren an. Sie wenden sich keineswegs pauschal gegen besseren Gesundheitsschutz am Arbeitsplatz. Ihre Kritik richtet sich vielmehr gegen pauschale Verbote, die weder saisonale Stoßzeiten berücksichtigen noch die Wünsche berufstätiger Eltern, die nachmittags bewusst Zeit mit ihren Kindern verbringen und dafür abends eine halbe Stunde flexibel nacharbeiten möchten.',
                marks: [
                  ['wenden sich keineswegs pauschal gegen besseren Gesundheitsschutz am Arbeitsplatz', 'trap'],
                  ['Ihre Kritik richtet sich vielmehr gegen pauschale Verbote, die weder saisonale Stoßzeiten berücksichtigen noch die Wünsche berufstätiger Eltern', 'answer'],
                ],
              },
              {
                de: 'Wie sich Verlässlichkeit und Flexibilität klug verbinden lassen, zeigt seit einem Jahr die sogenannte Team-Charta bei einem kommunalen Energieversorger in Nürnberg. Dort haben nicht externe Berater, sondern die Abteilungen selbst gemeinsame Antwortzeiten definiert – von der klar bezahlten Notfallnummer bis zur Regel, dass normale E-Mails erst innerhalb von achtundvierzig Stunden beantwortet werden müssen. Die Betriebsleitung behält zwar die rechtliche Verantwortung für den Arbeitsschutz, verzeichnet aber eine spürbar höhere Zufriedenheit als bei früheren starren Anweisungen.',
                marks: [
                  ['die Abteilungen selbst gemeinsame Antwortzeiten definiert', 'answer'],
                  ['Die Betriebsleitung behält zwar die rechtliche Verantwortung für den Arbeitsschutz', 'trap'],
                ],
              },
              {
                de: 'Am Ende verdeutlicht diese Entwicklung, dass schnelle Schwarz-Weiß-Rezepte der heutigen Arbeitswelt nicht gerecht werden. Weder eine Kultur der ständigen Erreichbarkeit noch bürokratische Einheitsverbote ohne Blick auf den einzelnen Betrieb schützen die psychische Gesundheit wirklich nachhaltig. Erst verbindliche, gemeinsam ausgehandelte Spielregeln, die biologische Erholungsphasen respektieren und dennoch Raum für verschiedene Lebensmodelle lassen, machen moderne Arbeit langfristig gesund.',
                marks: [
                  ['Weder eine Kultur der ständigen Erreichbarkeit noch bürokratische Einheitsverbote', 'clue'],
                  ['verbindliche, gemeinsam ausgehandelte Spielregeln, die biologische Erholungsphasen respektieren und dennoch Raum für verschiedene Lebensmodelle lassen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 16,
            format: 'mc3',
            prompt: 'Was hat den menschlichen Lebensrhythmus laut dem ersten Absatz vor allem aus dem Gleichgewicht gebracht?',
            options: [
              { key: 'a', label: 'a', text: 'Die erstmalige Einführung von Fabrikschichten in jüngerer Zeit.' },
              { key: 'b', label: 'b', text: 'Die Auflösung der Grenze zwischen Arbeit und Freizeit durch mobile Geräte.' },
              { key: 'c', label: 'c', text: 'Ein starker Anstieg der vertraglich festgelegten Wochenarbeitszeit.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Erwartungs-Widerlegung („Doch … vielmehr“)',
              en: 'Myth-vs.-real-cause trap',
              ne: 'सामान्य अनुमान र वास्तविक कारणको जाल',
            },
            evidence: 'Was den biologischen Lebensrhythmus tatsächlich aus dem Takt gebracht hat, ist vielmehr das lautlose Verschwinden der Grenze zwischen Büro und Privatleben: Durch mobile Endgeräte wandern unzählige kurze Arbeitsaufträge bis tief in den Feierabend hinein.',
            explain: {
              en: 'Factory shifts are a century old and paper workweeks actually fell slightly; what really disrupted biological rhythms is mobile devices pushing work into the evening.',
              ne: 'कारखानाको सिफ्ट १०० वर्ष पुरानो हो र कागजको कार्यघण्टा घटेको छ; खास समस्या मोबाइल डिभाइसले अफिस र निजी जीवनबीचको सीमा मेटाउनु हो।',
            },
          },
          {
            num: 17,
            format: 'mc3',
            prompt: 'Wovon hängt laut Dr. Lukas Bergmann der Nutzen betrieblicher Ruheräume ab?',
            options: [
              { key: 'a', label: 'a', text: 'Von einer Betriebskultur, in der kurze Erholungspausen ohne Vorurteile akzeptiert werden.' },
              { key: 'b', label: 'b', text: 'Vor allem von möglichst hochwertigen und teuren Ruheliegen im Raum.' },
              { key: 'c', label: 'c', text: 'Davon, dass alle Mitarbeitenden täglich verpflichtend zwanzig Minuten schlafen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Bedingungs-Genauigkeit („Nur wenn …“)',
              en: 'Key-condition accuracy check',
              ne: 'मुख्य सर्त चिन्ने प्रश्न',
            },
            evidence: 'Nur wenn Vorgesetzte und Kollegium kurze Pausen offen akzeptieren und niemanden schief anschauen, der zwanzig Minuten die Augen schließt, erfüllen diese Räume ihren Zweck.',
            explain: {
              en: 'Expensive couches gather dust if tiredness is viewed as weakness; quiet rooms work only when managers and coworkers openly accept short rest breaks.',
              ne: 'थकाइलाई कमजोरी मानिने अफिसमा महँगा आराम कुर्सी धुलो खाएर बस्छन्; हाकिम र सहकर्मीले छोटो विश्रामलाई सहजै स्वीकारे मात्र ती कोठा काम लाग्छन्।',
            },
          },
          {
            num: 18,
            format: 'mc3',
            prompt: 'Welche Folgen hatte die abendliche E-Mail-Sperre beim Bremer Logistikunternehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Internationale Kunden beschwerten sich wiederholt über langsame Reaktionen.' },
              { key: 'b', label: 'b', text: 'Die Maßnahme musste nach wenigen Monaten wegen Fehlern beendet werden.' },
              { key: 'c', label: 'c', text: 'Ein Großteil der Belegschaft schlief besser und machte morgens weniger Fehler.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Unbegründete-Befürchtung-Falle',
              en: 'Unfounded-fear trap',
              ne: 'सुरुवाती डरमा झुक्किने जाल',
            },
            evidence: 'Stattdessen meldeten drei Viertel der Beschäftigten besseren Nachtschlaf und deutlich weniger Flüchtigkeitsfehler am nächsten Morgen.',
            explain: {
              en: 'Client complaints never materialized (“blieben … vollständig aus”), and three-quarters of staff reported better sleep and fewer careless errors the next morning.',
              ne: 'ग्राहकबाट कुनै गुनासो आएन; बरु तीन चौथाइ कर्मचारीले राम्रो निद्रा परेको र भोलिपल्ट बिहान कम गल्ती भएको बताए।',
            },
          },
          {
            num: 19,
            format: 'mc3',
            prompt: 'Wogegen richtet sich die Kritik von Verbänden aus Handwerk und Gastronomie?',
            options: [
              { key: 'a', label: 'a', text: 'Gegen starre Einheitsverbote, die Spitzenzeiten und flexible Familienmodelle ausblenden.' },
              { key: 'b', label: 'b', text: 'Gegen jede Form von gesetzlichem Gesundheitsschutz in kleinen Betrieben.' },
              { key: 'c', label: 'c', text: 'Gegen die Forderung berufstätiger Eltern nach freien Nachmittagen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Keineswegs-vs.-Vielmehr-Falle',
              en: '“Not X, rather Y” precision trap',
              ne: 'मुख्य आपत्ति छुट्याउने जाल',
            },
            evidence: 'Ihre Kritik richtet sich vielmehr gegen pauschale Verbote, die weder saisonale Stoßzeiten berücksichtigen noch die Wünsche berufstätiger Eltern',
            explain: {
              en: 'They do not oppose health protection in general (“keineswegs pauschal”); they criticize rigid blanket bans that ignore seasonal peaks and parents’ flexible schedules.',
              ne: 'उनीहरू स्वास्थ्य सुरक्षाको विरोधी होइनन्; सिजनको व्यस्त समय र आमाबाबुको लचिलो तालिका नबुझ्ने कठोर प्रतिबन्धप्रति उनीहरूको आपत्ति हो।',
            },
          },
          {
            num: 20,
            format: 'mc3',
            prompt: 'Was zeichnet die „Team-Charta“ beim Nürnberger Energieversorger besonders aus?',
            options: [
              { key: 'a', label: 'a', text: 'Externe Berater legten einheitliche Regeln ohne Mitsprache der Teams fest.' },
              { key: 'b', label: 'b', text: 'Die einzelnen Abteilungen haben verbindliche Antwortregeln selbst mitgestaltet.' },
              { key: 'c', label: 'c', text: 'Die Betriebsleitung gab jede rechtliche Verantwortung für den Arbeitsschutz ab.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-sondern- & Verantwortung-Falle',
              en: '“Not A, rather B” trap',
              ne: '“nicht … sondern” उल्ट्याउने जाल',
            },
            evidence: 'Dort haben nicht externe Berater, sondern die Abteilungen selbst gemeinsame Antwortzeiten definiert',
            explain: {
              en: 'External consultants did not impose it and management kept legal responsibility; the departments themselves defined shared response-time rules.',
              ne: 'बाहिरी सल्लाहकारले होइन, विभागका कर्मचारी आफैँले जवाफ दिने समयसीमा तय गरे र कानुनी जिम्मा व्यवस्थापनसँगै रह्यो।',
            },
          },
          {
            num: 21,
            format: 'mc3',
            prompt: 'Welches Fazit zieht der Artikel im Schlussabsatz zur gesunden Gestaltung moderner Arbeit?',
            options: [
              { key: 'a', label: 'a', text: 'Nur einheitliche staatliche Verbote ohne Ausnahmen sichern die Erholung.' },
              { key: 'b', label: 'b', text: 'Ständige Erreichbarkeit bleibt in der modernen Wirtschaft unvermeidbar.' },
              { key: 'c', label: 'c', text: 'Gesunde Arbeit verlangt verbindliche, ausgehandelte Regeln mit Raum für Lebensmodelle.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Weder-noch-Schlussfolgerung',
              en: 'Balanced neither-nor conclusion',
              ne: 'सन्तुलित निष्कर्ष चिन्ने प्रश्न',
            },
            evidence: 'Erst verbindliche, gemeinsam ausgehandelte Spielregeln, die biologische Erholungsphasen respektieren und dennoch Raum für verschiedene Lebensmodelle lassen, machen moderne Arbeit langfristig gesund.',
            explain: {
              en: 'The writer rejects both constant availability and rigid bureaucratic bans, backing clear jointly negotiated rules that respect recovery rhythms and diverse life setups.',
              ne: 'लेखक सधैँ अनलाइन बस्ने संस्कृति र कठोर सरकारी प्रतिबन्ध दुवै अस्वीकार गर्दै विश्राम र फरक जीवनशैली दुवै समेट्ने साझा नियमको पक्षमा छन्।',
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
          'Sie lesen acht Leserkommentare (a–h) zur Frage „Sollte es ein verbindliches gesetzliches Recht auf Nichterreichbarkeit nach Feierabend geben?“. Ordnen Sie den Aussagen 22 bis 27 den passenden Kommentar zu. Ein Kommentar bleibt übrig. Beispiel 0 ist bereits gelöst (Beitrag d).',
        beispiel: {
          num: '0',
          format: 'match',
          prompt: 'Beispiel: Jemand meint, ein klares Gesetz schütze besonders Beschäftigte in schwächeren Positionen vor stillen Erwartungen.',
          options: [],
          answer: 'd (Gerd, 57)',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserkommentare a–h: Gesetzliches Recht auf Nichterreichbarkeit nach Feierabend?',
            cards: [
              {
                key: 'a',
                title: 'Sophia (29)',
                meta: 'Kommentar a',
                de: 'Ich arbeite in der IT-Beratung und habe eine dreijährige Tochter. Weil ich nachmittags gern schon um drei auf dem Spielplatz bin, erledige ich freiwillig abends ab neun noch zwei kurze E-Mails, wenn meine Kleine schläft. Wenn ein starres Gesetz pauschal alle Server ab achtzehn Uhr abschaltet, nimmt das gerade jungen Eltern ein riesiges Stück Lebensqualität.',
                marks: [
                  ['Wenn ein starres Gesetz pauschal alle Server ab achtzehn Uhr abschaltet, nimmt das gerade jungen Eltern ein riesiges Stück Lebensqualität', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Kerstin (44)',
                meta: 'Kommentar b',
                de: 'Ein bloßes Verbot auf dem Papier ändert im Alltag herzlich wenig, solange die Arbeitsmenge pro Kopf unrealistisch hoch bleibt. Überlastete Mitarbeiterinnen schreiben ihre Berichte dann eben offline im Entwurfsordner weiter, weil am nächsten Morgen die Abgabefrist droht. Entscheidend sind realistische Personalpläne und klare Prioritäten, nicht bloß abgeschaltete Postfächer.',
                marks: [
                  ['Ein bloßes Verbot auf dem Papier ändert im Alltag herzlich wenig, solange die Arbeitsmenge pro Kopf unrealistisch hoch bleibt', 'answer'],
                  ['Entscheidend sind realistische Personalpläne und klare Prioritäten', 'clue'],
                ],
              },
              {
                key: 'c',
                title: 'Yusuf (36)',
                meta: 'Kommentar c',
                de: 'In unserer Vertriebsabteilung nutzen wir seit einem halben Jahr eine wunderbar einfache technische Lösung: das zeitversetzte Senden im E-Mail-Programm. Wer abends noch einen Gedanken festhalten möchte, schreibt die Nachricht sofort, stellt aber die Zustellung automatisch auf acht Uhr am nächsten Morgen ein. So bleibt Flexibilität erhalten, ohne bei anderen abends Stress auszulösen.',
                marks: [
                  ['das zeitversetzte Senden im E-Mail-Programm', 'answer'],
                  ['stellt aber die Zustellung automatisch auf acht Uhr am nächsten Morgen ein', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Gerd (57)',
                meta: 'Kommentar d · Beispiel (0)',
                de: 'Freiwillige Absprachen klingen auf dem Papier gut, funktionieren aber oft nur für erfahrene Fachkräfte mit unbefristetem Vertrag. Gerade Berufseinsteiger oder befristet Beschäftigte trauen sich ohne klares Gesetz selten, abends Nein zu sagen, weil sie Nachteile bei der nächsten Vertragsverlängerung fürchten.',
                marks: [
                  ['befristet Beschäftigte trauen sich ohne klares Gesetz selten, abends Nein zu sagen', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Tanja (51)',
                meta: 'Kommentar e',
                de: 'Bei mir liegt das Problem ehrlich gesagt gar nicht beim Arbeitgeber, sondern bei meinen privaten Chatgruppen. Seit ich am Wochenende alle Familien-Chats und Nachrichten-Pushs stumm schalte, komme ich endlich wieder dazu, am Stück ein gutes Buch zu lesen und meine Augen auszuruhen.',
                marks: [
                  ['gar nicht beim Arbeitgeber, sondern bei meinen privaten Chatgruppen', 'trap'],
                  ['alle Familien-Chats und Nachrichten-Pushs stumm schalte', 'trap'],
                ],
              },
              {
                key: 'f',
                title: 'Niklas (23)',
                meta: 'Kommentar f',
                de: 'Seit ich vor einem Jahr meine erste Stelle angetreten habe, ertappe ich mich beim Abendessen ständig beim Blick aufs Diensthandy. Immer wieder schreiben ältere Kollegen noch „nur kurz eine schnelle Frage“ um halb neun. Selbst wenn die Antwort zwei Minuten dauert, kreisen meine Gedanken danach den ganzen Abend weiter um das Büro und ich finde keinen richtigen Schlaf.',
                marks: [
                  ['Immer wieder schreiben ältere Kollegen noch „nur kurz eine schnelle Frage“ um halb neun', 'answer'],
                  ['kreisen meine Gedanken danach den ganzen Abend weiter um das Büro', 'answer'],
                ],
              },
              {
                key: 'g',
                title: 'Dr. Petra Lenz (48)',
                meta: 'Kommentar g',
                de: 'In meiner Hausarztpraxis sehe ich jede Woche Menschen mit Erschöpfungssymptomen. Wer befürchtet, ein gesetzliches Recht auf Abschalten schade der Wirtschaft, sollte einfach nach Frankreich oder Belgien blicken: Dort gelten solche klaren Regeln längst, stärken die Erholung der Beschäftigten und haben der Wettbewerbsfähigkeit keineswegs geschadet.',
                marks: [
                  ['sollte einfach nach Frankreich oder Belgien blicken: Dort gelten solche klaren Regeln längst', 'answer'],
                  ['haben der Wettbewerbsfähigkeit keineswegs geschadet', 'clue'],
                ],
              },
              {
                key: 'h',
                title: 'Holger (61)',
                meta: 'Kommentar h',
                de: 'Als Inhaber eines kleinen Elektrobetriebs muss ich bei dieser Debatte den Kopf schütteln. Wenn im Januar bei einer Familie die Heizung oder der Strom ausfällt, können wir kaum auf ein pauschales Abendverbot verweisen. Statt starrer Verbote brauchen Handwerksbetriebe klar geregelte, fair bezahlte Rufbereitschaft mit verbindlichen freien Ausgleichstagen danach.',
                marks: [
                  ['Wenn im Januar bei einer Familie die Heizung oder der Strom ausfällt', 'clue'],
                  ['Statt starrer Verbote brauchen Handwerksbetriebe klar geregelte, fair bezahlte Rufbereitschaft mit verbindlichen freien Ausgleichstagen danach', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 22,
            format: 'match',
            prompt: 'Wer befürchtet, dass starre technische Sperren am Abend berufstätigen Eltern wichtige Flexibilität nehmen könnten?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Flexibilität-Stichwort-Falle (a vs. c)',
              en: 'Flexibility-keyword split (Sophia vs. Yusuf)',
              ne: 'लचिलोपन शब्द दुई ठाउँमा आउने जाल',
            },
            evidence: 'Wenn ein starres Gesetz pauschal alle Server ab achtzehn Uhr abschaltet, nimmt das gerade jungen Eltern ein riesiges Stück Lebensqualität.',
            explain: {
              en: 'Both Sophia and Yusuf value flexibility, but Sophia (a) explicitly fears that rigid 6 p.m. server shutoffs would hurt working parents who split work around childcare.',
              ne: 'Sophia र Yusuf दुवैले लचिलोपनको कुरा गर्छन्, तर बेलुका ६ बजे सर्भर बन्द गर्ने कठोर नियमले साना बच्चा भएका आमाबाबुलाई मर्का पर्छ भन्ने Sophia (a) हुन्।',
            },
          },
          {
            num: 23,
            format: 'match',
            prompt: 'Wer schildert aus eigener Erfahrung, dass scheinbar harmlose Rückfragen von Kollegen abends echtes Abschalten verhindern?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Berufseinsteiger-Falle (d vs. f)',
              en: 'Junior-worker split (Gerd vs. Niklas)',
              ne: 'नयाँ कर्मचारी प्रसंग छुट्याउने जाल',
            },
            evidence: 'Immer wieder schreiben ältere Kollegen noch „nur kurz eine schnelle Frage“ um halb neun. Selbst wenn die Antwort zwei Minuten dauert, kreisen meine Gedanken danach den ganzen Abend weiter um das Büro',
            explain: {
              en: 'Gerd (example 0) speaks generally about junior workers, whereas Niklas (f) recounts his own experience of brief 8:30 p.m. texts keeping his mind stuck on work all night.',
              ne: 'Gerd (उदाहरण 0) ले सामान्य कुरा गर्छन्, तर बेलुका साढे आठमा आउने सहकर्मीको छोटो प्रश्नले नै पूरै साँझ आराम बिग्रने आफ्नै अनुभव Niklas (f) को हो।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Wer bezweifelt die Wirkung eines bloßen Verbots, solange die Arbeitsmenge pro Person nicht realistisch begrenzt wird?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Verbotskritik-Unterscheidung (b vs. h)',
              en: 'Ban-skeptic split (Kerstin vs. Holger)',
              ne: 'प्रतिबन्धको आलोचना गर्ने दुई तर्क छुट्याउने',
            },
            evidence: 'Ein bloßes Verbot auf dem Papier ändert im Alltag herzlich wenig, solange die Arbeitsmenge pro Kopf unrealistisch hoch bleibt.',
            explain: {
              en: 'Kerstin (b) argues that blocking inboxes fails if workloads stay excessive, because staff will simply draft reports offline to meet tight deadlines.',
              ne: 'प्रतिव्यक्ति कामको बोझ नघटाई कागजमा मात्र प्रतिबन्ध लगाए कर्मचारी अफलाइनमै काम गर्न बाध्य हुन्छन् भन्ने धारणा Kerstin (b) को हो।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Wer verweist auf Notdienste in Handwerksbetrieben und schlägt statt Verboten fair vergütete Bereitschaftsregelungen vor?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'h',
            trapTag: {
              de: 'Branchen-Ausnahme-Zuordnung',
              en: 'Trade-emergency match',
              ne: 'आकस्मिक सेवाको उदाहरण पहिचान',
            },
            evidence: 'Statt starrer Verbote brauchen Handwerksbetriebe klar geregelte, fair bezahlte Rufbereitschaft mit verbindlichen freien Ausgleichstagen danach.',
            explain: {
              en: 'Electrical contractor Holger (h) cites winter heating or power outages and calls for fairly paid on-call shifts with guaranteed recovery days off.',
              ne: 'बिजुली वा हिटर बिग्रने आकस्मिक सेवामा कठोर प्रतिबन्ध नचल्ने भएकाले उचित तलबसहितको ड्युटी र पछि पक्का बिदा दिनुपर्छ भन्ने सुझाव Holger (h) को हो।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Wer empfiehlt eine technische Versandfunktion, mit der späte Nachrichten erst am nächsten Morgen zugestellt werden?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Praxis-Tool-Erkennung',
              en: 'Technical-feature match',
              ne: 'प्राविधिक समाधान चिन्ने प्रश्न',
            },
            evidence: 'das zeitversetzte Senden im E-Mail-Programm. Wer abends noch einen Gedanken festhalten möchte, schreibt die Nachricht sofort, stellt aber die Zustellung automatisch auf acht Uhr am nächsten Morgen ein.',
            explain: {
              en: 'Yusuf (c) recommends scheduled/delayed email delivery so late-written messages only arrive in colleagues’ inboxes at 8 a.m. next morning.',
              ne: 'बेलुका लेखेको इमेल भोलिपल्ट बिहान ८ बजे मात्र पुग्नेगरी समय मिलाएर पठाउने (“zeitversetztes Senden”) तरिका Yusuf (c) ले सुझाएका छन्।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Wer führt positive Erfahrungen aus europäischen Nachbarländern an, um Bedenken gegen ein gesetzliches Recht zu entkräften?',
            options: [
              { key: 'a', label: 'a', text: 'Sophia' },
              { key: 'b', label: 'b', text: 'Kerstin' },
              { key: 'c', label: 'c', text: 'Yusuf' },
              { key: 'd', label: 'd', text: 'Gerd' },
              { key: 'e', label: 'e', text: 'Tanja' },
              { key: 'f', label: 'f', text: 'Niklas' },
              { key: 'g', label: 'g', text: 'Dr. Petra Lenz' },
              { key: 'h', label: 'h', text: 'Holger' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Ablenker-Ausschluss (Tanja e)',
              en: 'Off-topic distractor check (Tanja e)',
              ne: 'प्रसंगबाहिरको कमेन्ट (e) बाट जोगिने',
            },
            evidence: 'sollte einfach nach Frankreich oder Belgien blicken: Dort gelten solche klaren Regeln längst, stärken die Erholung der Beschäftigten und haben der Wettbewerbsfähigkeit keineswegs geschadet.',
            explain: {
              en: 'Dr. Petra Lenz (g) points to France and Belgium to show legal right-to-disconnect rules support recovery without harming competitiveness. (Tanja e is the unused distractor about muting private family chats.)',
              ne: 'Dr. Petra Lenz (g) ले फ्रान्स र बेल्जियमको सफल उदाहरण दिँदै यस्तो कानुनले अर्थतन्त्रलाई नोक्सान नगर्ने बताउँछिन्। (Tanja e निजी पारिवारिक च्याटबारे भएकाले बाँकी रहने जाल हो।)',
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
          'Sie lesen Auszüge aus einer Betriebsvereinbarung zum Gesundheitsprogramm eines Unternehmens. Ordnen Sie den Abschnitten (28), (29) und (30) jeweils die passende Überschrift (a–h) zu. Fünf Überschriften bleiben übrig.',
        documents: [
          {
            docType: 'rules',
            header: 'Betriebsvereinbarung zum Gesundheitsprogramm „Gesund im Rhythmus“ (Auszug)',
            subhead: 'Verbindliche Regelungen für Präventionskurse, psychosoziale Beratung und Ruhezeiten im Unternehmen',
            paragraphs: [
              {
                de: '(28) · Alle unbefristet sowie befristet Beschäftigten erhalten jährlich einen zweckgebundenen Zuschuss von bis zu zweihundertfünfzig Euro für staatlich zertifizierte Präventionskurse in den Bereichen Stressbewältigung, Schlaftraining oder Rückengesundheit. Zusätzlich gewährt der Arbeitgeber für die Kursteilnahme eine bezahlte Zeitgutschrift von bis zu sechs Arbeitsstunden pro Kalenderjahr. Voraussetzung für die Auszahlung ist die Vorlage einer Teilnahmebescheinigung mit mindestens achtzig Prozent Anwesenheit; Kosten für Angehörige werden nicht übernommen.',
                marks: [
                  ['einen zweckgebundenen Zuschuss von bis zu zweihundertfünfzig Euro für staatlich zertifizierte Präventionskurse', 'answer'],
                  ['eine bezahlte Zeitgutschrift von bis zu sechs Arbeitsstunden pro Kalenderjahr', 'answer'],
                  ['Kosten für Angehörige werden nicht übernommen', 'trap'],
                ],
              },
              {
                de: '(29) · Beschäftigte in beruflichen oder persönlichen Belastungssituationen können pro Jahr bis zu sechs kostenfreie Einzelgespräche bei einer unabhängigen externen Beratungsstelle wahrnehmen. Die Terminbuchung erfolgt vollkommen anonym über einen monatlich wechselnden Zugangscode im Intranet. Sämtliche Beraterinnen und Berater unterliegen der strengen gesetzlichen Schweigepflicht: Weder die Personalabteilung noch direkte Vorgesetzte erfahren zu irgendeinem Zeitpunkt, wer das Angebot nutzt oder welche Themen besprochen werden.',
                marks: [
                  ['bis zu sechs kostenfreie Einzelgespräche bei einer unabhängigen externen Beratungsstelle', 'clue'],
                  ['vollkommen anonym über einen monatlich wechselnden Zugangscode im Intranet', 'answer'],
                  ['unterliegen der strengen gesetzlichen Schweigepflicht', 'answer'],
                ],
              },
              {
                de: '(30) · Zwischen dem Ende der täglichen Arbeitszeit und dem Arbeitsbeginn am Folgetag ist zwingend eine ununterbrochene Ruhezeit von mindestens elf Stunden einzuhalten. Zwischen neunzehn Uhr abends und sieben Uhr morgens sowie an Wochenenden und im genehmigten Urlaub besteht ausdrücklich keine Verpflichtung, dienstliche E-Mails zu lesen oder Anrufe entgegenzunehmen. Ausnahmen gelten ausschließlich für schriftlich vereinbarte, gesondert vergütete Rufbereitschaften in technischen Notdiensten.',
                marks: [
                  ['eine ununterbrochene Ruhezeit von mindestens elf Stunden einzuhalten', 'answer'],
                  ['Zwischen neunzehn Uhr abends und sieben Uhr morgens sowie an Wochenenden und im genehmigten Urlaub besteht ausdrücklich keine Verpflichtung, dienstliche E-Mails zu lesen', 'answer'],
                  ['Ausnahmen gelten ausschließlich für schriftlich vereinbarte, gesondert vergütete Rufbereitschaften', 'clue'],
                ],
              },
            ],
            extraTexts: [
              { key: 'a', de: 'Kostenerstattung für ergonomische Büromöbel im Homeoffice' },
              { key: 'b', de: 'Schweigepflicht und anonymer Zugang zur psychosozialen Beratung' },
              { key: 'c', de: 'Verpflichtende Teilnahme an Gesundheitskursen bei langen Fehlzeiten' },
              { key: 'd', de: 'Stornierungsgebühren bei verspäteter Abmeldung von Betriebssportkursen' },
              { key: 'e', de: 'Zuschüsse und Zeitgutschriften für anerkannte Präventionskurse' },
              { key: 'f', de: 'Verpflegungsangebot und Ernährungsberatung in der Betriebskantine' },
              { key: 'g', de: 'Verbindliche Ruhezeiten und Erreichbarkeitsregeln außerhalb der Arbeitszeit' },
              { key: 'h', de: 'Mitnutzung betrieblicher Sportanlagen durch Familienangehörige' },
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
              de: 'Nebensatz-Falle („Angehörige“)',
              en: 'Side-clause trap (family members)',
              ne: 'अन्तिम वाक्यांशमा झुक्किने जाल',
            },
            evidence: 'einen zweckgebundenen Zuschuss von bis zu zweihundertfünfzig Euro für staatlich zertifizierte Präventionskurse ... eine bezahlte Zeitgutschrift von bis zu sechs Arbeitsstunden pro Kalenderjahr.',
            explain: {
              en: 'Paragraph (28) covers both elements of heading e: the €250 subsidy and up to 6 hours of paid time credit for certified prevention courses. Heading h is a trap — family members are explicitly excluded.',
              ne: 'अनुच्छेद (28) ले शीर्षक e का दुवै मुख्य कुरा समेट्छ: प्रमाणित रोकथाम कोर्सका लागि २५० युरो अनुदान र वर्षमा ६ घण्टा तलबसहितको समय सहुलियत। शीर्षक h जाल हो किनकि परिवारका सदस्यको खर्च नबेहोर्ने भनिएको छ।',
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
              de: 'Freiwillig-vs.-Pflicht-Falle (b vs. c)',
              en: 'Voluntary-vs.-mandatory trap',
              ne: 'स्वैच्छिक र अनिवार्य छुट्याउने जाल',
            },
            evidence: 'vollkommen anonym über einen monatlich wechselnden Zugangscode im Intranet. Sämtliche Beraterinnen und Berater unterliegen der strengen gesetzlichen Schweigepflicht',
            explain: {
              en: 'Heading b captures the whole paragraph: anonymous intranet booking and strict legal confidentiality for external psychological counseling (zero disclosure to HR or managers).',
              ne: 'शीर्षक b ले पूरै अनुच्छेद समेट्छ: इन्ट्रानेट कोडमार्फत गोप्य बुकिङ र कानुनी गोपनीयतासहितको मनोवैज्ञानिक परामर्श सेवा।',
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
              de: 'Gesamt-Thema-Abdeckung',
              en: 'Full-section coverage match',
              ne: 'पूरै नियम समेट्ने शीर्षक पहिचान',
            },
            evidence: 'eine ununterbrochene Ruhezeit von mindestens elf Stunden einzuhalten. Zwischen neunzehn Uhr abends und sieben Uhr morgens sowie an Wochenenden und im genehmigten Urlaub besteht ausdrücklich keine Verpflichtung, dienstliche E-Mails zu lesen',
            explain: {
              en: 'Paragraph (30) defines mandatory 11-hour rest periods and clear non-availability rules after 7 p.m., on weekends, and on vacation, matching heading g exactly.',
              ne: 'अनुच्छेद (30) ले ११ घण्टाको अनिवार्य विश्राम अवधि अनि बेलुका ७ पछि र बिदामा अफिस इमेल हेर्न नपर्ने स्पष्ट नियम बताउँछ, जुन शीर्षक g सँग ठ्याक्कै मिल्छ।',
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
          'Sie schreiben einen Forumsbeitrag für ein Gesundheitsportal zum Thema „Ständige Erreichbarkeit und Leistungsdruck – wie schützen wir unsere psychische Gesundheit?“. Gehen Sie auf alle vier Inhaltspunkte ein und achten Sie auf eine klare Gliederung mit passenden Übergängen. Schreiben Sie mindestens 150 Wörter.',
        bullets: [
          {
            de: 'Äußern Sie Ihre Meinung dazu, wie sich ständige Erreichbarkeit und Leistungsdruck auf die psychische Gesundheit auswirken.',
            en: 'State your opinion on how constant availability and performance pressure affect mental health.',
            ne: 'सधैँ सम्पर्कमा रहनुपर्ने बाध्यता र कामको दबाबले मानसिक स्वास्थ्यमा पार्ने असरबारे आफ्नो स्पष्ट धारणा लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Gründe, warum es vielen Menschen schwerfällt, nach Feierabend oder im Studium wirklich abzuschalten.',
            en: 'Give reasons why many people struggle to genuinely switch off after work or study.',
            ne: 'धेरै मान्छेलाई काम वा पढाइपछि साँच्चै आराम गर्न किन गाह्रो हुन्छ भन्ने कारणहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie konkrete Möglichkeiten, wie man im Alltag seine psychische Gesundheit schützen kann.',
            en: 'Name concrete ways to protect mental health in everyday life.',
            ne: 'दैनिक जीवनमा आफ्नो मानसिक स्वास्थ्य जोगाउने ठोस उपायहरू लेख्नुहोस्।',
          },
          {
            de: 'Nennen Sie Vorteile einer dieser Möglichkeiten genauer.',
            en: 'Explain the advantages of one of these approaches in detail.',
            ne: 'तीमध्ये कुनै एक उपायका फाइदाहरू विस्तृत रूपमा स्पष्ट पार्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 bullets developed with specific examples and clear reasoning. Writing under 75 words (<50%) triggers 0 points.',
            ne: 'चारै बुँदा ठोस उदाहरण र तर्कसहित लेखिनुपर्छ। ७५ शब्दभन्दा कम लेखे सिधै ० अंक आउँछ।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Balanced 4-paragraph forum structure with smooth B2 connectors (“Wenn …”, “Einerseits … andererseits”, “Um … zu”, “Zusammenfassend”).',
            ne: 'स्पष्ट ४ अनुच्छेदको बनावट र “Einerseits … andererseits”, “Um … zu”, “Zusammenfassend” जस्ता B2 संयोजकको प्रयोग।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Accurate verb-final word order in subordinate clauses, clean case endings, and varied complex sentence patterns.',
            ne: 'सहायक वाक्यमा क्रिया अन्त्यमा राख्ने नियम, शुद्ध कारक र विविध जटिल वाक्य संरचना।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Rich B2 mental-health vocabulary (“seelische Belastbarkeit”, “bildschirmfreie Abendstunden”, “nachhaltig verbessern”) instead of repeating “Stress / gut / schlecht”.',
            ne: '“Stress / gut / schlecht” नदोहोर्‍याई “seelische Belastbarkeit”, “bildschirmfreie Abendstunden” जस्ता स्तरीय B2 शब्द।',
          },
        ],
        model100: {
          score: '60 / 60',
          text: `In einer zunehmend beschleunigten Arbeits- und Studienwelt halte ich ständige Erreichbarkeit und dauerhaften Leistungsdruck für eine ernsthafte Gefahr für unsere psychische Gesundheit. Wenn das Gehirn weder abends noch am Wochenende echte Ruhephasen erlebt, wachsen Schlafstörungen, Konzentrationsprobleme und das Risiko für einen Burnout spürbar an.

Dass es vielen Menschen dennoch schwerfällt, nach Feierabend abzuschalten, hat mehrere Ursachen. Einerseits entsteht durch mobile Dienstgeräte und schnelle Messenger oft die unausgesprochene Erwartung, sofort zu reagieren; andererseits setzen sich viele aus Angst vor beruflichen Nachteilen oder durch ständige Vergleiche selbst stark unter Druck.

Um die eigene seelische Belastbarkeit im Alltag zu stärken, gibt es jedoch wirksame Wege. Hilfreich sind zum Beispiel feste bildschirmfreie Abendstunden, regelmäßige Spaziergänge im Grünen, einfache Atemübungen oder ein kreatives Hobby wie Kochen oder Zeichnen, bei dem man bewusste Grenzen zur Arbeit zieht.

Der besondere Vorteil fester bildschirmfreier Zeiten liegt darin, dass sie ohne Kosten sofort umsetzbar sind und die Schlafqualität nachhaltig verbessern. Wer das Smartphone abends konsequent beiseitelegt, findet wieder Ruhe für Gespräche und eigene Gedanken. Zusammenfassend braucht psychische Gesundheit klare persönliche Grenzen ebenso wie faire Betriebsregeln.`,
          marks: [
            ['halte ich ständige Erreichbarkeit und dauerhaften Leistungsdruck für eine ernsthafte Gefahr für unsere psychische Gesundheit', 'answer'],
            ['wachsen Schlafstörungen, Konzentrationsprobleme und das Risiko für einen Burnout spürbar an', 'clue'],
            ['Einerseits entsteht durch mobile Dienstgeräte und schnelle Messenger oft die unausgesprochene Erwartung, sofort zu reagieren', 'answer'],
            ['andererseits setzen sich viele aus Angst vor beruflichen Nachteilen oder durch ständige Vergleiche selbst stark unter Druck', 'answer'],
            ['feste bildschirmfreie Abendstunden, regelmäßige Spaziergänge im Grünen, einfache Atemübungen oder ein kreatives Hobby', 'answer'],
            ['Der besondere Vorteil fester bildschirmfreier Zeiten liegt darin, dass sie ohne Kosten sofort umsetzbar sind und die Schlafqualität nachhaltig verbessern', 'answer'],
            ['Zusammenfassend braucht psychische Gesundheit klare persönliche Grenzen ebenso wie faire Betriebsregeln', 'clue'],
          ],
          why: {
            en: '176 words. Covers all 4 bullets in four well-proportioned paragraphs, links ideas smoothly with B2 structures (“weder … noch”, “Einerseits … andererseits”, “Um … zu”, “Zusammenfassend”), and uses precise topic vocabulary (“seelische Belastbarkeit”, “bildschirmfreie Abendstunden”, “Schlafqualität nachhaltig verbessern”).',
            ne: '१७६ शब्द। चारै बुँदालाई चार सन्तुलित अनुच्छेदमा समेटिएको छ, “weder … noch”, “Einerseits … andererseits” र “Zusammenfassend” जस्ता B2 संयोजक अनि सटीक शब्दावलीले लेखलाई प्रभावकारी बनाएको छ।',
          },
        },
        model65: {
          score: '39 / 60',
          text: `Ich finde, dass ständige Erreichbarkeit und Stress sehr schlecht für unsere Gesundheit sind. Heute müssen viele Leute immer schnell antworten und haben deshalb wenig Ruhe.

Viele Menschen können abends nicht abschalten, weil sie immer auf ihr Handy schauen und viele Nachrichten vom Chef bekommen. Auch im Studium gibt es viel Stress vor Prüfungen.

Man kann dagegen Sport machen oder am Wochenende das Handy ausmachen. Das ist gut, weil man dann besser schläft und weniger Stress hat. Ich denke, jeder Mensch sollte mehr auf seine Gesundheit achten und öfter eine Pause machen.`,
          marks: [
            ['sehr schlecht für unsere Gesundheit', 'trap'],
            ['weil sie immer auf ihr Handy schauen und viele Nachrichten vom Chef bekommen', 'clue'],
            ['Man kann dagegen Sport machen oder am Wochenende das Handy ausmachen', 'trap'],
            ['Das ist gut, weil man dann besser schläft und weniger Stress hat', 'trap'],
          ],
          why: {
            en: 'Only 91 words (well below the 150-word B2 expectation), repeats basic A2/B1 words (“Stress”, “Leute”, “gut”, “schlecht”), gives very thin treatment to bullets 3 and 4, and relies heavily on simple “weil”-sentences without B2 transitions.',
            ne: 'जम्मा ९१ शब्द मात्र छ (१५० को लक्ष्यभन्दा धेरै कम), “Stress / Leute / gut / schlecht” बारम्बार दोहोरिएको छ, बुँदा ३ र ४ ज्यादै छोटा छन्, र B2 स्तरका संयोजक संरचना प्रयोग गरिएका छैनन्।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 4 paragraphs', ne: '१. ४ अनुच्छेदको खाका बनाउनुहोस्' },
            en: 'Target ~40–45 words per bullet so you comfortably reach 165–185 words while addressing every content point fully.',
            ne: 'प्रत्येक बुँदालाई ~४०–४५ शब्द छुट्याउनुहोस् ताकि कुनै बुँदा नछुटी १६५–१८५ शब्द सहजै पुगोस्।',
          },
          {
            label: { en: '2. Vary B2 connectors', ne: '२. विविध B2 संयोजक चलाउनुहोस्' },
            en: 'Move beyond repetitive “und / weil” chains by adding “weder … noch”, “Einerseits … andererseits”, “Um … zu”, and “Zusammenfassend”.',
            ne: '“und / weil” मात्र नदोहोर्‍याई “weder … noch”, “Einerseits … andererseits”, “Um … zu” र “Zusammenfassend” प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Proofread grammar', ne: '३. अन्त्यमा व्याकरण जाँच्नुहोस्' },
            en: 'Reserve 5 minutes to check word count (>150), subordinate-clause verb order, noun capitalization, and rich vocabulary.',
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
          'Sie arbeiten seit einem Jahr im Team Kundenservice der Firma Nordlicht GmbH. Seit zwei Monaten sind zwei Stellen in Ihrer Abteilung unbesetzt, sodass das verbliebene Team regelmäßig Überstunden leistet und abends noch dringende Anfragen bearbeitet. Schreiben Sie eine formelle E-Mail an Ihre Abteilungsleiterin, Frau Dr. Claudia Weiß. Achtung: Die vier Notizkarten sind absichtlich nicht in der richtigen Reihenfolge – ordnen Sie sie beim Schreiben logisch! (ca. 100 Wörter)',
        bullets: [
          {
            de: 'Bitten Sie um Verständnis für Ihre offene Rückmeldung und schlagen Sie einen kurzen Gesprächstermin vor.',
            en: 'Ask for understanding for your candid feedback and suggest a brief meeting. (Scrambled — put this 4th, right before signing off!)',
            ne: 'आफ्नो स्पष्ट सुझावप्रति समझदारी माग्नुहोस् र छोटो भेटघाटको समय प्रस्ताव गर्नुहोस्। (क्रम नमिलेको कार्ड — इमेलको अन्त्यमा राख्नुहोस्!)',
          },
          {
            de: 'Machen Sie einen konkreten Vorschlag zur Umverteilung der Aufgaben sowie zu verbindlichen Ruhezeiten am Abend.',
            en: 'Make a concrete proposal to redistribute tasks and establish clear evening rest periods. (Put this 3rd, right after explaining the situation!)',
            ne: 'काम बाँडफाँड र साँझको निश्चित विश्राम समयबारे ठोस प्रस्ताव राख्नुहोस्। (समस्या बताएपछि तेस्रोमा राख्नुहोस्!)',
          },
          {
            de: 'Nennen Sie den Anlass Ihrer Nachricht (dauerhafte Überlastung im Team Kundenservice).',
            en: 'State the reason for writing (ongoing work overload in the customer-service team). (Put this 1st right after the greeting!)',
            ne: 'इमेल लेख्नुको मुख्य विषय (टोलीमा बढेको निरन्तर कामको बोझ) खुलाउनुहोस्। (सम्बोधनपछि पहिलोमा राख्नुहोस्!)',
          },
          {
            de: 'Schildern Sie die Ursachen der Belastung und deren konkrete Folgen für Erholung und Arbeitsqualität.',
            en: 'Describe the causes of the overload and its concrete effects on recovery and work quality. (Put this 2nd, right after stating the occasion!)',
            ne: 'बोझ बढ्नुको कारण र यसले आराम अनि कामको गुणस्तरमा पारेको असर लेख्नुहोस्। (विषयपछि दोस्रोमा राख्नुहोस्!)',
          },
        ],
        rubric: [
          {
            criterion: 'Inhalt (Task Fulfillment)',
            en: 'All 4 scrambled note cards addressed constructively with workplace-specific detail. Under 50 words = 0 points.',
            ne: 'चारै छरिएका कार्ड (विषय, कारण र असर, ठोस प्रस्ताव, समझदारी र भेटघाट) रचनात्मक ढंगले समेटिनुपर्छ। ५० शब्दभन्दा कम भए ० अंक।',
          },
          {
            criterion: 'Kommunikative Gestaltung',
            en: 'Reordered logically (Betreff → Anrede → Anlass → Ursachen/Folgen → Vorschlag → Verständnis & Termin → Grußformel) using diplomatic Konjunktiv II.',
            ne: 'छरिएका कार्डलाई तर्कसंगत औपचारिक क्रममा मिलाउने (Betreff → विषय → कारण/असर → प्रस्ताव → समझदारी र भेटघाट → बिदाइ) र शिष्ट Konjunktiv II।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Consistent formal “Sie / Ihnen / Ihr”, full title “Frau Dr. Weiß”, lowercase first word after the greeting comma, and accurate grammar.',
            ne: 'सुरुदेखि अन्त्यसम्म शुद्ध “Sie / Ihnen / Ihr”, पूरा पदवी “Frau Dr. Weiß”, अल्पविरामपछि सानो अक्षर र शुद्ध व्याकरण।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Constructive formal workplace phrasing (“Arbeitsbelastung”, “priorisieren”, “umzuverteilen”, “verbindliche Ruhezeiten”, “offene Rückmeldung”).',
            ne: 'औपचारिक कार्यस्थल शब्दावली (“Arbeitsbelastung”, “priorisieren”, “umzuverteilen”, “verbindliche Ruhezeiten”)।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Betreff: Bitte um Gespräch – anhaltende Arbeitsbelastung im Team Kundenservice

Sehr geehrte Frau Dr. Weiß,

ich wende mich heute wegen der dauerhaft sehr hohen Arbeitsbelastung in unserem Team Kundenservice an Sie.

Da seit zwei Monaten zwei Stellen unbesetzt sind, leisten meine Kolleginnen, meine Kollegen und ich regelmäßig erhebliche Überstunden und beantworten teils noch spät abends dringende Kundenanfragen. Auf Dauer leiden darunter sowohl unsere Erholung als auch die gewohnte Sorgfalt bei der Bearbeitung.

Ich würde Ihnen daher vorschlagen, weniger zeitkritische Projekte vorübergehend anders zu priorisieren, Aufgaben fairer zwischen den Gruppen umzuverteilen und klare Ruhezeiten ab achtzehn Uhr verbindlich festzulegen.

Für Ihre Zeit und Ihr Verständnis für diese offene Rückmeldung danke ich Ihnen herzlich. Über einen kurzen Gesprächstermin in dieser Woche würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Betreff: Bitte um Gespräch – anhaltende Arbeitsbelastung im Team Kundenservice', 'clue'],
            ['ich wende mich heute wegen der dauerhaft sehr hohen Arbeitsbelastung in unserem Team Kundenservice an Sie', 'answer'],
            ['Da seit zwei Monaten zwei Stellen unbesetzt sind, leisten meine Kolleginnen, meine Kollegen und ich regelmäßig erhebliche Überstunden', 'answer'],
            ['Ich würde Ihnen daher vorschlagen, weniger zeitkritische Projekte vorübergehend anders zu priorisieren, Aufgaben fairer zwischen den Gruppen umzuverteilen und klare Ruhezeiten ab achtzehn Uhr verbindlich festzulegen', 'answer'],
            ['Für Ihre Zeit und Ihr Verständnis für diese offene Rückmeldung danke ich Ihnen herzlich', 'answer'],
            ['Über einen kurzen Gesprächstermin in dieser Woche würde ich mich sehr freuen', 'clue'],
          ],
          why: {
            en: '129 words. Unscrambles the 4 cards into the ideal formal sequence (Card 3 → Card 4 → Card 2 → Card 1), opens with a clear Betreff and full title (“Frau Dr. Weiß”), frames sensitive criticism diplomatically with Konjunktiv II (“würde Ihnen daher vorschlagen”), and proposes concrete task prioritization plus 6 p.m. rest periods.',
            ne: '१२९ शब्द। छरिएका ४ कार्डलाई सही औपचारिक क्रममा (३ → ४ → २ → १) मिलाइएको छ, स्पष्ट Betreff र पूरा पदवी (“Frau Dr. Weiß”) छ, शिष्ट Konjunktiv II मा रचनात्मक ढंगले काम बाँडफाँड र बेलुका ६ बजेपछिको विश्राम समय प्रस्ताव गरिएको छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Frau Weiß,

bitte haben Sie Verständnis und geben Sie mir schnell einen Termin. Wir müssen bald weniger arbeiten und abends keine Mails mehr lesen. Ich schreibe Ihnen wegen unserem Team. Seit Wochen fehlen Kollegen und wir haben viel zu viel Stress. Deshalb müssen Sie jetzt schnell die Arbeit neu verteilen, sonst werden bald alle krank.

Liebe Grüße
Lakshmi`,
          marks: [
            ['Hallo Frau Weiß', 'trap'],
            ['bitte haben Sie Verständnis und geben Sie mir schnell einen Termin', 'trap'],
            ['Wir müssen bald weniger arbeiten', 'trap'],
            ['wegen unserem Team', 'trap'],
            ['müssen Sie jetzt schnell die Arbeit neu verteilen', 'trap'],
            ['Liebe Grüße', 'trap'],
          ],
          why: {
            en: 'Only 59 words (close to the 50-word zero-point cutoff). Copies the scrambled order blindly (demanding understanding and a meeting before explaining the issue), drops “Dr.” with informal “Hallo / Liebe Grüße”, makes a case error (“wegen unserem Team” instead of genitive “unseres Teams”), and sounds confrontational (“müssen Sie jetzt schnell”).',
            ne: 'जम्मा ५९ शब्द (५० को शून्य-अंक सीमाको नजिक)। छरिएकै क्रममा लेख्दा विषय नबताउँदै भेटघाट मागिएको छ, “Dr.” पदवी छुटेको र “Hallo / Liebe Grüße” अनौपचारिक छ, “wegen unserem Team” मा व्याकरण गल्ती छ र स्वर आदेशात्मक सुनिन्छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Unscramble cards first', ne: '१. पहिला कार्डको क्रम मिलाउनुहोस्' },
            en: 'Number the 4 scrambled cards (1 Occasion → 2 Causes & impact → 3 Concrete proposal → 4 Understanding & meeting) before drafting.',
            ne: 'लेख्नुअघि छरिएका ४ कार्डमा क्रम लेख्नुहोस् (१ विषय → २ कारण र असर → ३ ठोस प्रस्ताव → ४ समझदारी र भेटघाट)।',
          },
          {
            label: { en: '2. Stay diplomatic', ne: '२. शिष्ट र रचनात्मक भाषा चलाउनुहोस्' },
            en: 'When addressing a manager about overload, replace demanding “Sie müssen” with polite Konjunktiv II (“Ich würde Ihnen vorschlagen …”).',
            ne: 'हाकिमसँग कामको बोझबारे लेख्दा “Sie müssen” को सट्टा शिष्ट Konjunktiv II (“Ich würde Ihnen vorschlagen …”) प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Check formal frame', ne: '३. औपचारिक ढाँचा जाँच्नुहोस्' },
            en: 'Verify “Betreff:”, full title (“Sehr geehrte Frau Dr. Weiß,”), lowercase word after the greeting comma, and “Mit freundlichen Grüßen” + full name.',
            ne: '“Betreff:”, पूरा पदवी (“Sehr geehrte Frau Dr. Weiß,”), अल्पविरामपछि सानो अक्षर र अन्त्यमा “Mit freundlichen Grüßen” + पूरा नाम जाँच्नुहोस्।',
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
        promptTitle: 'Thema: Wege zur Erholung im stressigen Alltag – Digital Detox, Natur, Achtsamkeitstraining oder kreatives Hobby?',
        cards: [
          {
            head: '1. Alternativen beschreiben',
            prompt: 'Stellen Sie das Thema kurz vor und nennen Sie mehrere Wege, sich neben Studium oder Beruf wirksam zu erholen.',
            cue: 'Digital Detox · Auszeiten in der Natur · Achtsamkeitstraining · kreatives Hobby',
          },
          {
            head: '2. Eine Option genauer darstellen',
            prompt: 'Beschreiben Sie eine dieser Möglichkeiten ausführlicher (Ablauf, Zeitaufwand, Kosten und Alltagstauglichkeit).',
            cue: 'Fokus: z. B. tägliche bildschirmfreie Auszeit in der Natur',
          },
          {
            head: '3. Vor-/Nachteile abwägen',
            prompt: 'Wägen Sie die wichtigsten Stärken und Grenzen dieser gewählten Erholungsmethode sachlich gegeneinander ab.',
            cue: 'Einerseits (kostenlos, Bewegung, klarer Kopf) … andererseits (Wetter, Konsequenz bei Zeitdruck)',
          },
          {
            head: '4. Rückfragen beantworten',
            prompt: 'Ziehen Sie ein kurzes Fazit, laden Sie zu Fragen ein und reagieren Sie spontan auf Rückfragen von Partner und Prüfenden.',
            cue: 'Zusammenfassend … Vielen Dank – welche Fragen haben Sie?',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Wie schaffst du es eigentlich, diese Spaziergänge ohne Handy auch im verregneten November oder mitten in der Prüfungsphase wirklich durchzuhalten?',
            en: 'Thanks for your great talk! How do you actually stick to those phone-free walks during rainy November or right in the middle of exam season?',
            ne: 'तपाईंको राम्रो प्रस्तुतिको लागि धन्यवाद! झरी पर्ने नोभेम्बरमा वा परीक्षाको व्यस्त समयमा पनि फोनबिना हिँड्ने बानी कसरी निरन्तर राख्नुहुन्छ नि?',
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Viele junge Menschen nutzen heute spezielle Achtsamkeits- und Meditations-Apps auf dem Smartphone. Halten Sie solche digitalen Angebote für hilfreich oder eher für widersprüchlich?',
            en: 'Many young people today use special mindfulness and meditation apps on their smartphones. Do you find such digital tools helpful or rather contradictory?',
            ne: 'आजभोलि धेरै युवाहरू मोबाइलमा ध्यान र माइन्डफुलनेस एप चलाउँछन्। तपाईंको विचारमा यस्ता डिजिटल एप सहयोगी छन् कि अलि विरोधाभासी लाग्छन्?',
          },
          {
            speaker: 'Prüfer (Herr Sommer)',
            gender: 'male',
            de: 'Welche Rolle kann aus Ihrer Sicht ein kreatives Hobby wie Malen, Kochen oder Musizieren im Vergleich zu reinem Sport spielen, wenn jemand geistig sehr erschöpft ist?',
            en: 'In your view, what role can a creative hobby like painting, cooking, or playing music play compared to pure physical exercise when someone is mentally exhausted?',
            ne: 'मानसिक रूपमा धेरै थाकेको मान्छेका लागि व्यायामको तुलनामा चित्र कोर्ने, खाना पकाउने वा संगीतजस्ता सिर्जनात्मक रुचिको कस्तो भूमिका हुन सक्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In meinem Vortrag möchte ich heute verschiedene Wege zur Erholung im stressigen Alltag vorstellen. Gerade wenn Studium, Beruf und ständige Nachrichten den Tagesablauf bestimmen, suchen viele Menschen nach einem verlässlichen Ausgleich. Dazu zählen vor allem bewusster Digital Detox mit festen Offline-Phasen, regelmäßige Auszeiten in der Natur, gezieltes Achtsamkeitstraining mit Atem- und Meditationsübungen sowie kreative Hobbys wie Zeichnen, Töpfern oder Kochen.',
            marks: [
              ['In meinem Vortrag möchte ich heute verschiedene Wege zur Erholung im stressigen Alltag vorstellen', 'clue'],
              ['bewusster Digital Detox mit festen Offline-Phasen, regelmäßige Auszeiten in der Natur, gezieltes Achtsamkeitstraining mit Atem- und Meditationsübungen sowie kreative Hobbys', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Genauer vorstellen möchte ich die Kombination aus Natur und kurzem Digital Detox, weil sie sich besonders leicht in volle Tage einbauen lässt. Konkret bedeutet das: Jeden späten Nachmittag gehe ich dreißig Minuten in den nahen Stadtpark oder am Fluss entlang und lasse mein Smartphone dabei bewusst zu Hause oder komplett im Flugmodus in der Jackentasche. Man braucht dafür weder teure Ausrüstung noch eine Vereinsmitgliedschaft, und schon nach wenigen Minuten ruhiger Bewegung im Grünen sinkt die innere Anspannung spürbar.',
            marks: [
              ['Genauer vorstellen möchte ich die Kombination aus Natur und kurzem Digital Detox', 'clue'],
              ['Jeden späten Nachmittag gehe ich dreißig Minuten in den nahen Stadtpark oder am Fluss entlang und lasse mein Smartphone dabei bewusst zu Hause oder komplett im Flugmodus', 'answer'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Kommen wir nun zu den Vor- und Nachteilen dieser Methode. Ein großer Vorteil ist, dass Auszeiten in der Natur kostenlos, jederzeit zugänglich und wissenschaftlich nachweisbar wirksam gegen Stresshormone sind; zugleich tun Bewegung und Tageslicht dem Nachtschlaf gut. Auf der anderen Seite gibt es auch Grenzen: Bei anhaltendem Regen, früher Dunkelheit im Winter oder extremen Prüfungsphasen kostet es spürbar Überwindung, tatsächlich vor die Tür zu gehen, und bei schweren psychischen Belastungen ersetzt ein Spaziergang natürlich keine fachliche Beratung. Zusammenfassend ist eine tägliche handyfreie Naturpause jedoch eine einfache und äußerst verlässliche Basis für innere Balance. Vielen Dank für Ihre Aufmerksamkeit – ich freue mich jetzt auf Ihre Fragen.',
            marks: [
              ['Kommen wir nun zu den Vor- und Nachteilen dieser Methode', 'clue'],
              ['dass Auszeiten in der Natur kostenlos, jederzeit zugänglich und wissenschaftlich nachweisbar wirksam gegen Stresshormone sind', 'answer'],
              ['Auf der anderen Seite gibt es auch Grenzen: Bei anhaltendem Regen, früher Dunkelheit im Winter oder extremen Prüfungsphasen kostet es spürbar Überwindung', 'answer'],
              ['ich freue mich jetzt auf Ihre Fragen', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Danke für deinen tollen Vortrag! Wie schaffst du es eigentlich, diese Spaziergänge ohne Handy auch im verregneten November oder mitten in der Prüfungsphase wirklich durchzuhalten?',
            marks: [
              ['im verregneten November oder mitten in der Prüfungsphase wirklich durchzuhalten', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Das ist eine sehr realistische Frage, denn genau dann sinkt meine Motivation auch am stärksten! Mir helfen zwei kleine Tricks: Erstens senke ich an regnerischen oder sehr vollen Tagen die Hürde bewusst auf fünfzehn Minuten mit Regenjacke – Hauptsache, ich unterbreche die Bildschirmarbeit kurz. Zweitens verabrede ich mich zweimal pro Woche fest mit einer Kommilitonin zum gemeinsamen Gehen, weil man einen festen Termin viel seltener absagt.',
            marks: [
              ['Das ist eine sehr realistische Frage', 'clue'],
              ['senke ich an regnerischen oder sehr vollen Tagen die Hürde bewusst auf fünfzehn Minuten', 'answer'],
              ['verabrede ich mich zweimal pro Woche fest mit einer Kommilitonin zum gemeinsamen Gehen', 'answer'],
            ],
          },
          {
            speaker: 'Prüferin (Frau Dr. Weber)',
            gender: 'female',
            de: 'Viele junge Menschen nutzen heute spezielle Achtsamkeits- und Meditations-Apps auf dem Smartphone. Halten Sie solche digitalen Angebote für hilfreich oder eher für widersprüchlich?',
            marks: [
              ['für hilfreich oder eher für widersprüchlich', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Ich sehe solche Apps tatsächlich zwiespältig. Für den Einstieg können geführte fünfminütige Atemübungen sehr hilfreich sein, weil man ohne große Vorkenntnisse sofort eine klare Anleitung bekommt. Widersprüchlich wird es aus meiner Sicht erst dann, wenn die App tägliche Punkteserien zählt und Push-Erinnerungen schickt – dann verwandelt sich Entspannung schnell in neuen Leistungsdruck. Deshalb nutze ich Technik höchstens zum Lernen einer Übung und praktiziere sie später lieber ganz ohne Bildschirm.',
            marks: [
              ['Ich sehe solche Apps tatsächlich zwiespältig', 'clue'],
              ['Für den Einstieg können geführte fünfminütige Atemübungen sehr hilfreich sein', 'answer'],
              ['wenn die App tägliche Punkteserien zählt und Push-Erinnerungen schickt – dann verwandelt sich Entspannung schnell in neuen Leistungsdruck', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Write only short keywords during your 15-minute prep — reading full scripts hurts fluency immediately. Announce each section clearly (“Genauer vorstellen möchte ich …”, “Kommen wir nun zu den Vor- und Nachteilen …”) and answer both partner and examiner follow-ups with concrete examples.',
          ne: '१५ मिनेटको तयारीमा मुख्य शब्द मात्र टिप्नुहोस् — पूरै वाक्य हेरेर पढे धाराप्रवाह अंक घट्छ। हरेक खण्ड परिवर्तन स्पष्ट बोलेर जनाउनुहोस् र साथी अनि परीक्षक दुवैको प्रश्नमा ठोस उदाहरणसहित जवाफ दिनुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split prep wisely', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Spend 8 minutes mapping 4 keyword blocks for Teil 1 and keep 7 minutes for your Teil 2 debate arguments and compromise.',
            ne: 'भाग १ का ४ खण्डको मुख्य शब्द टिप्न ८ मिनेट लगाउनुहोस् र बाँकी ७ मिनेट भाग २ को बहस र सम्झौताको तयारीमा राख्नुहोस्।',
          },
          {
            label: { en: '2. Signpost every shift', ne: '२. हरेक खण्ड स्पष्ट जोड्नुहोस्' },
            en: 'Use clean verbal signposts so examiners can follow your structure effortlessly from alternatives to deep dive to pros/cons.',
            ne: 'विकल्प, मुख्य छनोट र फाइदा-बेफाइदा बीच स्पष्ट संकेत शब्द बोल्नुहोस् ताकि परीक्षकले संरचना सजिलै पछ्याउन सकून्।',
          },
          {
            label: { en: '3. Answer Q&A in depth', ne: '३. प्रश्नोत्तर विस्तारमा दिनुहोस्' },
            en: 'Acknowledge the question warmly, take a clear nuanced stance, and back it with one concrete everyday habit.',
            ne: 'प्रश्नलाई सहजै स्वागत गरेर सन्तुलित धारणा राख्नुहोस् र दैनिक जीवनको एउटा ठोस उदाहरण जोड्नुहोस्।',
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
        promptTitle: 'Streitfrage: Sollten Arbeitgeber verpflichtet werden, für ihre Beschäftigten kostenlose psychologische Beratung anzubieten?',
        cards: [
          {
            head: '1. Klare Position',
            prompt: 'Beziehen Sie zu Beginn klar Stellung, ob eine gesetzliche Pflicht zu kostenloser psychologischer Beratung im Betrieb sinnvoll ist.',
            cue: 'Meiner Überzeugung nach … / Ich stehe einer allgemeinen Pflicht skeptisch gegenüber …',
          },
          {
            head: '2. Prävention & schneller Zugang (Pro)',
            prompt: 'Schnelle Hilfe trotz langer Therapie-Wartezeiten · weniger Burnout-Ausfälle · starkes Signal gegen Tabuisierung.',
            cue: 'Frühzeitige Entlastung & weniger Fehlzeiten',
          },
          {
            head: '3. Kosten & Datenschutz (Kontra)',
            prompt: 'Finanzielle Belastung für Kleinbetriebe · Misstrauen gegenüber der Personalabteilung · Gefahr von Symptombekämpfung statt besserer Arbeitsbedingungen.',
            cue: 'Kleinbetriebe, Schweigepflicht & Arbeitslast',
          },
          {
            head: '4. Realistischer Kompromiss',
            prompt: 'Greifen Sie die berechtigten Bedenken Ihres Partners auf und einigen Sie sich in der letzten Minute auf ein praktikables Modell.',
            cue: 'Wie wäre folgender Mittelweg …',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Aber denk doch mal an eine kleine Bäckerei oder einen Handwerksbetrieb mit sechs Beschäftigten! Wie sollen solche kleinen Firmen bitte eine eigene psychologische Beratung finanzieren?',
            en: 'But think about a small bakery or craft business with six employees! How on earth are small companies supposed to finance their own psychological counseling?',
            ne: 'तर ६ जना कर्मचारी भएको सानो बेकरी वा वर्कसपबारे पनि सोच्नुहोस् न! त्यस्ता साना कम्पनीले छुट्टै मनोवैज्ञानिक परामर्शको खर्च कसरी बेहोर्न सक्छन्?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Und ehrlich gesagt hätte ich auch große Bedenken beim Datenschutz: Viele Mitarbeitende würden so ein Angebot gar nicht nutzen, aus Angst, die Personalabteilung erfährt von ihren Problemen.',
            en: 'And honestly, I would also have serious privacy concerns: many employees wouldn’t even use such a service for fear HR might find out about their problems.',
            ne: 'अनि साँचो भन्नुपर्दा गोपनीयताको पनि ठूलो चिन्ता छ: HR ले आफ्नो समस्या थाहा पाउला भन्ने डरले धेरै कर्मचारीले त्यो सेवा नै चलाउँदैनन् नि।',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Müssten Arbeitgeber nicht erst einmal übermäßige Überstunden und Personalmangel abbauen, statt mit Beratung nur die Folgen einer schlechten Organisation zu überdecken?',
            en: 'Shouldn’t employers first cut excessive overtime and understaffing instead of using counseling merely to paper over the effects of poor organization?',
            ne: 'अफिसको खराब व्यवस्थापनले ल्याएको ओभरटाइम र कर्मचारी अभाव पहिले सुधार्नुको सट्टा परामर्श दिएर मात्र समस्या ढाकछोप गर्न मिल्छ र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Lass uns direkt mit unserer Streitfrage starten. Ich bin grundsätzlich stark dafür, dass Beschäftigte über ihren Arbeitsplatz Zugang zu kostenloser psychologischer Beratung bekommen. Angesichts monatelanger Wartezeiten auf reguläre Therapieplätze kann eine schnelle, unkomplizierte Erstberatung verhindern, dass aus vorübergehendem Stress ein schwerer Burnout wird – und davon profitieren am Ende beide Seiten durch deutlich weniger lange Fehlzeiten.',
            marks: [
              ['Ich bin grundsätzlich stark dafür, dass Beschäftigte über ihren Arbeitsplatz Zugang zu kostenloser psychologischer Beratung bekommen', 'answer'],
              ['kann eine schnelle, unkomplizierte Erstberatung verhindern, dass aus vorübergehendem Stress ein schwerer Burnout wird', 'clue'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Der vorbeugende Gedanke leuchtet mir durchaus ein, aber eine starre gesetzliche Pflicht für alle Betriebe halte ich für überzogen. Denk nur an kleine Handwerksbetriebe oder Cafés mit fünf oder sechs Angestellten: Die haben weder das Budget noch die Verwaltung, um dauerhaft Psychologinnen zu bezahlen.',
            marks: [
              ['eine starre gesetzliche Pflicht für alle Betriebe halte ich für überzogen', 'clue'],
              ['Die haben weder das Budget noch die Verwaltung, um dauerhaft Psychologinnen zu bezahlen', 'trap'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'Da sprichst du einen absolut berechtigten Punkt an – niemand möchte kleine Familienbetriebe finanziell überfordern. Eine Pflicht bedeutet aber nicht, dass jeder kleine Betrieb eine eigene Psychologin fest anstellen muss. Über gemeinsame regionale Netzwerke oder in Zusammenarbeit mit den gesetzlichen Krankenkassen ließen sich solche Kontingente für kleine Firmen zu sehr überschaubaren Beiträgen finanzieren.',
            marks: [
              ['Da sprichst du einen absolut berechtigten Punkt an', 'clue'],
              ['Über gemeinsame regionale Netzwerke oder in Zusammenarbeit mit den gesetzlichen Krankenkassen ließen sich solche Kontingente für kleine Firmen zu sehr überschaubaren Beiträgen finanzieren', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ein gemeinsamer Verbund klingt schon realistischer. Trotzdem bleiben zwei große Sorgen: Erstens fürchten viele Beschäftigte, dass vertrauliche Probleme irgendwie bei der Personalabteilung landen und ihrer Karriere schaden. Und zweitens darf eine Beratung kein Alibi dafür werden, dass Firmen einfach weiter unrealistische Überstunden verlangen.',
            marks: [
              ['fürchten viele Beschäftigte, dass vertrauliche Probleme irgendwie bei der Personalabteilung landen', 'trap'],
              ['darf eine Beratung kein Alibi dafür werden, dass Firmen einfach weiter unrealistische Überstunden verlangen', 'clue'],
            ],
          },
          {
            speaker: 'Kandidatin (Lakshmi Shrestha)',
            gender: 'female',
            de: 'In beiden Punkten gebe ich dir völlig recht! Deshalb schlage ich folgenden konkreten Kompromiss vor: Ab einer bestimmten Betriebsgröße – etwa ab fünfzig Beschäftigten – wird ein unabhängiges, externes Beratungsangebot mit strikter gesetzlicher Schweigepflicht verbindlich, sodass weder Vorgesetzte noch die Personalabteilung jemals Namen erfahren. Für kleinere Betriebe richten Kammern und Krankenkassen einen kostengünstigen Gemeinschaftspool ein. Gleichzeitig wird das Angebot fest an regelmäßige Prüfungen der Arbeitsbelastung gekoppelt, damit echte Ursachen im Betrieb nicht ignoriert werden.',
            marks: [
              ['In beiden Punkten gebe ich dir völlig recht', 'clue'],
              ['schlage ich folgenden konkreten Kompromiss vor', 'clue'],
              ['ein unabhängiges, externes Beratungsangebot mit strikter gesetzlicher Schweigepflicht', 'answer'],
              ['Für kleinere Betriebe richten Kammern und Krankenkassen einen kostengünstigen Gemeinschaftspool ein', 'answer'],
              ['fest an regelmäßige Prüfungen der Arbeitsbelastung gekoppelt', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Mit diesem Stufenmodell bin ich komplett einverstanden! Es schützt kleine Betriebe vor hohen Kosten, garantiert volle Anonymität und packt gleichzeitig die Arbeitsbedingungen an der Wurzel. Das halten wir gern als gemeinsames Ergebnis fest.',
            marks: [
              ['Mit diesem Stufenmodell bin ich komplett einverstanden', 'clue'],
              ['Das halten wir gern als gemeinsames Ergebnis fest', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Top B2 Interaction scores come from reacting directly to your partner’s objection (“Da sprichst du einen absolut berechtigten Punkt an …”, “In beiden Punkten gebe ich dir völlig recht!”) before proposing a specific, balanced compromise that solves both sides’ concerns.',
          ne: 'साथीको आपत्तिलाई सिधै समातेर (“Da sprichst du einen absolut berechtigten Punkt an …”, “In beiden Punkten gebe ich dir völlig recht!”) प्रतिक्रिया दिई दुवै पक्षको चिन्ता समेट्ने ठोस सम्झौता निकाले B2 Interaction मा उत्कृष्ट अंक आउँछ।',
        },
        protocol: [
          {
            label: { en: '1. Prep both angles', ne: '१. दुवै पक्षको तयारी गर्नुहोस्' },
            en: 'Note 2 strong arguments for your position, 2 likely partner objections (cost, privacy, workload), and 1 concrete middle-ground solution.',
            ne: 'तयारीमै आफ्नो पक्षका २ बलिया तर्क, साथीका २ सम्भावित आपत्ति (खर्च, गोपनीयता, कार्यबोझ) र १ ठोस बीचको बाटो टिप्नुहोस्।',
          },
          {
            label: { en: '2. Connect every turn', ne: '२. हरेक पालो जोडेर बोल्नुहोस्' },
            en: 'Keep turns concise (30–40 seconds), acknowledge your partner’s concern first, and then introduce your counterpoint smoothly.',
            ne: 'एक पालो ३०–४० सेकेन्ड मात्र बोल्नुहोस्: पहिला साथीको कुरा बुझेको जनाउनुहोस् अनि सहज रूपमा आफ्नो तर्क राख्नुहोस्।',
          },
          {
            label: { en: '3. Land a concrete deal', ne: '३. ठोस सम्झौतामा टुंग्याउनुहोस्' },
            en: 'Around minute 4, combine both sides’ priorities into one clear compromise so both speakers close decisively together.',
            ne: 'चौथो मिनेटतिर दुवै पक्षका चासो मिलाएर स्पष्ट सम्झौता प्रस्ताव गरी सँगै बहस टुंग्याउनुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_B2_12
