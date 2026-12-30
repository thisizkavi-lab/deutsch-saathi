// Goethe-Zertifikat B1 — Complete Official-Length Examination (Übungssatz 17 · Ehrenamt, Nachbarschaft & Generationen).
// 30 Hören · 30 Lesen · 3 Schreiben · 3 Sprechen — 100% original exam-calibrated B1 German.

export const MOCK_B1_17 = {
  id: 'b1-17',
  level: 'b1',
  title: 'Übungssatz 17 · Ehrenamt, Nachbarschaft & Generationen',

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
            prompt: 'Der Nachbarschaftstreff am Marktplatz bleibt diese Woche wegen Renovierungsarbeiten geschlossen.',
            answer: 'Falsch',
          },
          {
            num: '0',
            format: 'mc3',
            prompt: 'Wohin können Besucherinnen und Besucher ihre alten Wintermäntel bringen?',
            options: [
              { key: 'a', text: 'Direkt in die Kleiderkammer im Hinterhof.' },
              { key: 'b', text: 'Ins Rathaus neben der Postfiliale.' },
              { key: 'c', text: 'In die Grundschule in der Nordstraße.' },
            ],
            answer: 'a',
          },
        ],
        clips: [
          {
            label: 'Text 1',
            turns: [
              {
                speaker: 'Herr Brandt (Reparatur-Café Lindenhof)',
                gender: 'male',
                de: 'Guten Tag, hier spricht Werner Brandt vom ehrenamtlichen Reparatur-Café im Nachbarschaftshaus Lindenhof. Weil uns heute schon mehrere besorgte Anrufe erreicht haben, eine kurze Entwarnung: Wegen eines Rohrbruchs im Keller fällt unser Reparatur-Café am kommenden Samstag ausdrücklich nicht aus.',
                marks: [
                  ['Reparatur-Café im Nachbarschaftshaus Lindenhof', 'clue'],
                  ['Wegen eines Rohrbruchs im Keller fällt unser Reparatur-Café am kommenden Samstag ausdrücklich nicht aus.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Brandt (Reparatur-Café Lindenhof)',
                gender: 'male',
                de: 'Wir weichen einfach nach oben in den hellen Lichthof im ersten Stock aus und öffnen wie gewohnt von zehn bis vierzehn Uhr. Einen barrierefreien Aufzug erreichen Sie über den Garteneingang.',
                marks: [
                  ['weichen einfach nach oben in den hellen Lichthof im ersten Stock aus', 'clue'],
                  ['wie gewohnt von zehn bis vierzehn Uhr', 'clue'],
                ],
              },
              {
                speaker: 'Herr Brandt (Reparatur-Café Lindenhof)',
                gender: 'male',
                de: 'Noch ein praktischer Hinweis für alle Gäste: Eigenes Werkzeug brauchen Sie nicht einzupacken, und Eintritt verlangen wir selbstverständlich nicht – für Kaffee und Kuchen steht lediglich eine freiwillige Spendendose bereit. Bringen Sie aber bitte unbedingt das passende Stromkabel Ihres kaputten Geräts und nach Möglichkeit die Bedienungsanleitung mit. Bis Samstag!',
                marks: [
                  ['Eigenes Werkzeug brauchen Sie nicht einzupacken', 'trap'],
                  ['Eintritt verlangen wir selbstverständlich nicht', 'trap'],
                  ['Bringen Sie aber bitte unbedingt das passende Stromkabel Ihres kaputten Geräts und nach Möglichkeit die Bedienungsanleitung mit.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'rf',
                prompt: 'Das Reparatur-Café am Samstag fällt wegen eines Wasserschadens aus.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Ausfall-vs.-Raumwechsel-Falle',
                  en: 'Canceled vs. Relocated Trap',
                  ne: 'रद्द भएको र कोठा सरेको बीचको जाल',
                },
                evidence: 'Wegen eines Rohrbruchs im Keller fällt unser Reparatur-Café am kommenden Samstag ausdrücklich nicht aus.',
                explain: {
                  en: 'Despite the pipe leak in the basement, the repair café is explicitly NOT canceled — it simply moves upstairs to the bright courtyard hall on the first floor.',
                  ne: 'बेसमेन्टमा पाइप फुटे पनि शनिबारको मर्मत क्याफे रद्द हुँदैन ("ausdrücklich nicht aus"); पहिलो तलाको कोठामा मात्र सारिएको छ।',
                },
              },
              {
                num: 2,
                format: 'mc3',
                prompt: 'Was sollen die Besucherinnen und Besucher zum Reparatur-Café mitbringen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihr eigenes Werkzeug für kleine Elektrogeräte.' },
                  { key: 'b', label: 'b', text: 'Fünf Euro Eintrittsgeld für Kaffee und Kuchen.' },
                  { key: 'c', label: 'c', text: 'Das Stromkabel des Geräts und möglichst die Anleitung.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Verneinungs-Echo-Falle',
                  en: 'Negated-Item Trap',
                  ne: 'नचाहिने सामानबाट झुक्क्याउने जाल',
                },
                evidence: 'Bringen Sie aber bitte unbedingt das passende Stromkabel Ihres kaputten Geräts und nach Möglichkeit die Bedienungsanleitung mit.',
                explain: {
                  en: 'Visitors do not need their own tools and there is no entry fee; they are asked to bring the device’s power cable and, if possible, the manual.',
                  ne: 'आफ्नै औजार र प्रवेश शुल्क चाहिँदैन; बिग्रेको उपकरणको पावर केबल र सकेसम्म म्यानुअल (Bedienungsanleitung) ल्याउन भनिएको छ।',
                },
              },
            ],
          },
          {
            label: 'Text 2',
            turns: [
              {
                speaker: 'Frau Nowak (Stadtteil-Patenschaften Freiburg)',
                gender: 'female',
                de: 'Hallo, hier ist Katharina Nowak vom Projekt Stadtteil-Patenschaften in Freiburg. Vielen Dank für Ihr Interesse daran, ehrenamtlich als Lesepatin oder Lesepate ein Grundschulkind in Ihrer Nachbarschaft zu begleiten.',
                marks: [
                  ['ehrenamtlich als Lesepatin oder Lesepate', 'clue'],
                ],
              },
              {
                speaker: 'Frau Nowak (Stadtteil-Patenschaften Freiburg)',
                gender: 'female',
                de: 'Unser nächstes Einführungstreffen für alle neuen Freiwilligen bleibt wie angekündigt am kommenden Mittwoch um siebzehn Uhr dreißig in der Stadtteilbibliothek Haslach. Dort stellen wir Ihnen die teilnehmenden Schulen vor und beantworten alle organisatorischen Fragen.',
                marks: [
                  ['Unser nächstes Einführungstreffen für alle neuen Freiwilligen bleibt wie angekündigt am kommenden Mittwoch um siebzehn Uhr dreißig in der Stadtteilbibliothek Haslach.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Nowak (Stadtteil-Patenschaften Freiburg)',
                gender: 'female',
                de: 'Noch eine wichtige Information zu den Voraussetzungen: Ein Lehramtsstudium brauchen Sie dafür nicht, und unser Vorbereitungsabend kostet selbstverständlich keine Gebühr. Bevor Sie allein mit einem Kind lesen dürfen, benötigen wir allerdings ein erweitertes Führungszeugnis. Mit einer Bescheinigung von unserem Büro erhalten Sie dieses Dokument beim Bürgeramt völlig kostenfrei.',
                marks: [
                  ['Ein Lehramtsstudium brauchen Sie dafür nicht', 'trap'],
                  ['kostet selbstverständlich keine Gebühr', 'trap'],
                  ['benötigen wir allerdings ein erweitertes Führungszeugnis.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 3,
                format: 'rf',
                prompt: 'Das Einführungstreffen für neue Lesepaten findet am kommenden Mittwoch in der Stadtteilbibliothek statt.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Termin-und-Ort-Bestätigung',
                  en: 'Date & Venue Match',
                  ne: 'मिति र स्थानको सीधा मिलान',
                },
                evidence: 'Unser nächstes Einführungstreffen für alle neuen Freiwilligen bleibt wie angekündigt am kommenden Mittwoch um siebzehn Uhr dreißig in der Stadtteilbibliothek Haslach.',
                explain: {
                  en: 'Frau Nowak confirms that the introductory session stays on Wednesday at 17:30 at the Haslach district library.',
                  ne: 'फ्राउ नोभाकले नयाँ स्वयंसेवकको परिचय बैठक पहिले भनेझैँ आउने बुधबार बेलुका ५:३० बजे पुस्तकालयमै हुने पुष्टि गर्छिन्।',
                },
              },
              {
                num: 4,
                format: 'mc3',
                prompt: 'Was müssen neue Freiwillige vorlegen, bevor sie allein mit einem Kind lesen dürfen?',
                options: [
                  { key: 'a', label: 'a', text: 'Ein erweitertes Führungszeugnis vom Bürgeramt.' },
                  { key: 'b', label: 'b', text: 'Ein abgeschlossenes Zeugnis aus einem Lehramtsstudium.' },
                  { key: 'c', label: 'c', text: 'Eine Quittung über die bezahlte Kursgebühr.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Voraussetzungs-Filter-Falle',
                  en: 'Requirement-Filter Trap',
                  ne: 'आवश्यक कागजात छान्ने जाल',
                },
                evidence: 'Bevor Sie allein mit einem Kind lesen dürfen, benötigen wir allerdings ein erweitertes Führungszeugnis.',
                explain: {
                  en: 'No teaching degree and no course fee are required; volunteers only need an extended police clearance certificate (free with the office’s confirmation letter).',
                  ne: 'शिक्षण डिग्री र शुल्क दुवै चाहिँदैन; बच्चासँग एक्लै पढ्नुअघि केवल प्रहरी चारित्रिक प्रमाणपत्र (erweitertes Führungszeugnis) बुझाउनुपर्छ।',
                },
              },
            ],
          },
          {
            label: 'Text 3',
            turns: [
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Hey Oskar, du hast ja richtig frische Tomaten und Basilikum im Korb! Stammen die schon aus dem neuen Gemeinschaftsgarten am Südpark? Hast du dir dort ein eigenes Gemüsebeet für dich allein gemietet?',
                marks: [
                  ['Gemeinschaftsgarten am Südpark', 'clue'],
                  ['ein eigenes Gemüsebeet für dich allein gemietet', 'trap'],
                ],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Hallo Miriam! Ja, die sind ganz frisch geerntet. Aber wir haben dort gar keine einzelnen Privatbeete, sondern pflegen alle großen Hochbeete gemeinsam als Gruppe und teilen die Ernte am Ende unter allen Helferinnen und Helfern auf.',
                marks: [
                  ['wir haben dort gar keine einzelnen Privatbeete, sondern pflegen alle großen Hochbeete gemeinsam als Gruppe', 'answer'],
                  ['teilen die Ernte am Ende unter allen Helferinnen und Helfern auf.', 'clue'],
                ],
              },
              {
                speaker: 'Miriam',
                gender: 'female',
                de: 'Ach, das klingt ja richtig sympathisch! Ich hätte große Lust, mal vorbeizuschauen. Wann trefft ihr euch denn regelmäßig zum Arbeiten?',
                marks: [
                  ['regelmäßig zum Arbeiten', 'clue'],
                ],
              },
              {
                speaker: 'Oskar',
                gender: 'male',
                de: 'Bei großer Hitze schaut manchmal jemand kurz morgens zum Gießen vorbei, und am Sonntag nutzen viele Familien die Wiese einfach zum Picknicken. Unser festes wöchentliches Gartentreffen zum Gießen, Jäten und Planen ist immer am Donnerstagabend ab achtzehn Uhr. Komm doch diese Woche einfach dazu!',
                marks: [
                  ['schaut manchmal jemand kurz morgens zum Gießen vorbei', 'trap'],
                  ['am Sonntag nutzen viele Familien die Wiese einfach zum Picknicken', 'trap'],
                  ['Unser festes wöchentliches Gartentreffen zum Gießen, Jäten und Planen ist immer am Donnerstagabend ab achtzehn Uhr.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 5,
                format: 'rf',
                prompt: 'Oskar pflegt im Gemeinschaftsgarten ein eigenes privates Gemüsebeet.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Frage-Annahme-Falle',
                  en: 'Question-Assumption Trap',
                  ne: 'प्रश्नको गलत अनुमानमा फस्ने जाल',
                },
                evidence: 'wir haben dort gar keine einzelnen Privatbeete, sondern pflegen alle großen Hochbeete gemeinsam als Gruppe',
                explain: {
                  en: 'Miriam guesses he rented his own private bed, but Oskar immediately corrects her: there are no individual private beds — everyone tends the large raised beds together.',
                  ne: 'मिरियामले निजी बारी भाडामा लिएको हो भनी सोध्दा ओस्कारले होइन, त्यहाँ निजी बारी छैन र सबै मिलेर साझा बारी स्याहार्छौँ भन्छन्।',
                },
              },
              {
                num: 6,
                format: 'mc3',
                prompt: 'Wann findet das feste wöchentliche Arbeitstreffen im Gemeinschaftsgarten statt?',
                options: [
                  { key: 'a', label: 'a', text: 'Jeden Morgen früh vor der Arbeit.' },
                  { key: 'b', label: 'b', text: 'Immer am Donnerstagabend ab achtzehn Uhr.' },
                  { key: 'c', label: 'c', text: 'Jeden Sonntag nach dem Familienpicknick.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Tageszeit-Misch-Falle',
                  en: 'Day-and-Purpose Mix Trap',
                  ne: 'बार र कामको समय मिसाउने जाल',
                },
                evidence: 'Unser festes wöchentliches Gartentreffen zum Gießen, Jäten und Planen ist immer am Donnerstagabend ab achtzehn Uhr.',
                explain: {
                  en: 'The regular group work session is Thursday evenings from 18:00. Morning visits only happen sporadically in hot weather, and Sundays are for family picnics.',
                  ne: 'नियमित साप्ताहिक काम गर्ने भेट हरेक बिहीबार बेलुका ६ बजेदेखि हुन्छ। बिहान त गर्मीमा कोही एक्लै जाने मात्र हो र आइतबार पिकनिकको लागि हो।',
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
                de: 'Ein herzlicher Tipp für alle Hörerinnen und Hörer in Rostock: Im Mehrgenerationenhaus am Stadthafen läuft ab sofort wieder die beliebte Digital-Sprechstunde unter dem Motto „Jung hilft Alt“. Bei uns am Telefon ist die Organisatorin Sabine Albers.',
                marks: [
                  ['Digital-Sprechstunde unter dem Motto „Jung hilft Alt“', 'clue'],
                ],
              },
              {
                speaker: 'Frau Albers',
                gender: 'female',
                de: 'Guten Morgen! Genau, jeden Freitagnachmittag von fünfzehn bis siebzehn Uhr setzen sich Schülerinnen und Schüler unserer Partnerschule ganz in Ruhe mit älteren Nachbarinnen zusammen und helfen bei Fragen rund um das Smartphone, digitale Bahntickets oder Online-Arzttermine.',
                marks: [
                  ['setzen sich Schülerinnen und Schüler unserer Partnerschule ganz in Ruhe mit älteren Nachbarinnen zusammen und helfen bei Fragen rund um das Smartphone, digitale Bahntickets oder Online-Arzttermine.', 'answer'],
                ],
              },
              {
                speaker: 'Frau Albers',
                gender: 'female',
                de: 'Uns war besonders wichtig, die Hürden so niedrig wie möglich zu halten. Man muss weder ein Online-Formular ausfüllen noch Mitglied in einem Verein werden. Interessierte kommen freitags einfach ohne vorherige Anmeldung mit ihrem Gerät vorbei und trinken erst einmal eine Tasse Tee mit uns.',
                marks: [
                  ['weder ein Online-Formular ausfüllen noch Mitglied in einem Verein werden', 'trap'],
                  ['Interessierte kommen freitags einfach ohne vorherige Anmeldung mit ihrem Gerät vorbei', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'rf',
                prompt: 'Bei der Sprechstunde im Mehrgenerationenhaus unterstützen Jugendliche ältere Menschen im Umgang mit dem Smartphone.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Inhalts-Bestätigung',
                  en: 'Core-Activity Match',
                  ne: 'मुख्य गतिविधि मिलान',
                },
                evidence: 'setzen sich Schülerinnen und Schüler unserer Partnerschule ganz in Ruhe mit älteren Nachbarinnen zusammen und helfen bei Fragen rund um das Smartphone, digitale Bahntickets oder Online-Arzttermine.',
                explain: {
                  en: 'Students from the partner school sit down calmly with older neighbors every Friday afternoon to help with smartphones, train tickets, and online doctor bookings.',
                  ne: 'साझेदार स्कुलका विद्यार्थीले हरेक शुक्रबार दिउँसो ज्येष्ठ छिमेकीलाई स्मार्टफोन, डिजिटल टिकट र अनलाइन अपोइन्टमेन्टमा सघाउँछन्।',
                },
              },
              {
                num: 8,
                format: 'mc3',
                prompt: 'Wie können interessierte Seniorinnen und Senioren an der Digital-Sprechstunde teilnehmen?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie müssen vorher im Internet ein Anmeldeformular ausfüllen.' },
                  { key: 'b', label: 'b', text: 'Sie müssen zuerst Mitglied im Förderverein des Hauses werden.' },
                  { key: 'c', label: 'c', text: 'Sie können freitags einfach ohne Anmeldung vorbeikommen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Weder-Noch-Falle',
                  en: 'Neither-Nor Exclusion Trap',
                  ne: '"weder … noch" बहिष्कार जाल',
                },
                evidence: 'Interessierte kommen freitags einfach ohne vorherige Anmeldung mit ihrem Gerät vorbei',
                explain: {
                  en: 'Frau Albers explicitly rules out both online registration and club membership ("weder … noch"): people simply drop in on Fridays with their device.',
                  ne: 'अनलाइन फारम र सदस्यता दुवै चाहिँदैन ("weder … noch"); इच्छुक व्यक्ति शुक्रबार दर्ताबिनै सीधै आउन सक्छन्।',
                },
              },
            ],
          },
          {
            label: 'Text 5',
            turns: [
              {
                speaker: 'Durchsage (Stadtteilfest)',
                gender: 'female',
                de: 'Liebe Nachbarinnen und Nachbarn, herzlich willkommen auf unserem Stadtteilfest „Gute Nachbarschaft“ hier in Leipzig! Weil das Wetter heute wunderbar sonnig bleibt, nutzen wir den Ausweichsaal im Gemeindehaus nicht: Der Kinderchor unserer Grundschule tritt pünktlich um fünfzehn Uhr draußen auf der offenen Bühne im Innenhof auf.',
                marks: [
                  ['nutzen wir den Ausweichsaal im Gemeindehaus nicht', 'trap'],
                  ['Der Kinderchor unserer Grundschule tritt pünktlich um fünfzehn Uhr draußen auf der offenen Bühne im Innenhof auf.', 'answer'],
                ],
              },
              {
                speaker: 'Durchsage (Stadtteilfest)',
                gender: 'female',
                de: 'Außerdem laden wir Sie ein, das blaue Tauschzelt auf der Nordseite der Wiese zu besuchen. Bitte denken Sie daran, dass dort nichts gegen Geld verkauft wird und Fahrräder stattdessen drüben am Westtor repariert werden.',
                marks: [
                  ['nichts gegen Geld verkauft wird', 'trap'],
                  ['Fahrräder stattdessen drüben am Westtor repariert werden', 'trap'],
                ],
              },
              {
                speaker: 'Durchsage (Stadtteilfest)',
                gender: 'female',
                de: 'Im blauen Tauschzelt können Familien heute bis zu fünf gut erhaltene Kinderbücher oder Gesellschaftsspiele abgeben und dafür kostenlos genauso viele andere Bücher oder Spiele mit nach Hause nehmen. Wir wünschen allen Generationen einen fröhlichen Nachmittag!',
                marks: [
                  ['bis zu fünf gut erhaltene Kinderbücher oder Gesellschaftsspiele abgeben und dafür kostenlos genauso viele andere Bücher oder Spiele mit nach Hause nehmen.', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 9,
                format: 'rf',
                prompt: 'Der Kinderchor tritt heute um fünfzehn Uhr draußen im Innenhof auf.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Wetter-Ausweichraum-Falle',
                  en: 'Backup-Hall Distractor Trap',
                  ne: 'वैकल्पिक हलको भ्रम जाल',
                },
                evidence: 'Der Kinderchor unserer Grundschule tritt pünktlich um fünfzehn Uhr draußen auf der offenen Bühne im Innenhof auf.',
                explain: {
                  en: 'Because the weather is sunny, the backup indoor hall is not needed and the children’s choir sings outdoors in the courtyard at 15:00.',
                  ne: 'घाम लागेकाले भित्रको वैकल्पिक हल चाहिँदैन; बालगायन टोली दिउँसो ३ बजे बाहिरै आँगनको मञ्चमा प्रस्तुत हुन्छ।',
                },
              },
              {
                num: 10,
                format: 'mc3',
                prompt: 'Was kann man heute im blauen Tauschzelt auf der Nordseite machen?',
                options: [
                  { key: 'a', label: 'a', text: 'Gebrauchte Möbel günstig gegen Bargeld kaufen.' },
                  { key: 'b', label: 'b', text: 'Bis zu fünf Kinderbücher oder Spiele kostenlos tauschen.' },
                  { key: 'c', label: 'c', text: 'Kaputte Fahrräder von Ehrenamtlichen reparieren lassen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Stand-Verwechslungs-Falle',
                  en: 'Booth-Swap Trap',
                  ne: 'स्टल र सेवा साट्ने जाल',
                },
                evidence: 'bis zu fünf gut erhaltene Kinderbücher oder Gesellschaftsspiele abgeben und dafür kostenlos genauso viele andere Bücher oder Spiele mit nach Hause nehmen.',
                explain: {
                  en: 'In the blue swap tent, families trade up to five children’s books or board games for free. Nothing is sold for cash, and bike repairs happen over at the west gate.',
                  ne: 'नीलो साटासाट टेन्टमा ५ वटासम्म बालपुस्तक वा बोर्ड गेम निःशुल्क साट्न पाइन्छ। पैसामा बिक्री हुँदैन र साइकल मर्मत त पश्चिम गेटतिर छ।',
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
          'Sie hören nun eine Einführung und Hausführung für neue Freiwillige in einem Mehrgenerationenhaus. Dieser Text wird nur EINMAL abgespielt. Lesen Sie zuerst die Aufgaben 11 bis 15 und kreuzen Sie danach jeweils die richtige Lösung (a, b oder c) an.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Für wen findet der heutige Rundgang im Mehrgenerationenhaus „Sonnenhof“ statt?',
          options: [
            { key: 'a', text: 'Für neue ehrenamtliche Helferinnen und Helfer.' },
            { key: 'b', text: 'Für Architektinnen aus dem Stadtbauamt.' },
            { key: 'c', text: 'Für Touristengruppen aus dem Ausland.' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Führung / Durchsage',
            turns: [
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Schönen guten Nachmittag und herzlich willkommen im Mehrgenerationenhaus Sonnenhof hier in Münster! Mein Name ist Martin Vogel, ich leite dieses Haus und freue mich riesig, heute unsere neuen ehrenamtlichen Helferinnen und Helfer durch die Räume zu führen. Dieses Gebäude war übrigens bis vor sechs Jahren eine alte Postfiliale.',
                marks: [
                  ['Mehrgenerationenhaus Sonnenhof hier in Münster', 'clue'],
                  ['unsere neuen ehrenamtlichen Helferinnen und Helfer', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Wir starten direkt hier im Erdgeschoss in unserem Offenen Treff. Viele Erstbesucher denken, unser Café sei nur für Seniorinnen und Senioren gedacht – aber schauen Sie sich um: Hier sitzen junge Eltern mit Kinderwagen neben Studierenden und Rentnern. Und ganz wichtig für unseren Alltag: Niemand muss hier Essen oder Getränke bestellen, um einfach eine Stunde Zeitung zu lesen oder mit Nachbarn ins Gespräch zu kommen.',
                marks: [
                  ['nur für Seniorinnen und Senioren gedacht', 'trap'],
                  ['Niemand muss hier Essen oder Getränke bestellen, um einfach eine Stunde Zeitung zu lesen oder mit Nachbarn ins Gespräch zu kommen.', 'answer'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Durch die Glastür gelangen wir jetzt in die Reparatur-Werkstatt im Gartenflügel. Ein häufiges Missverständnis erkläre ich Ihnen gleich vorab: Wir nehmen keine defekten Geräte an, um sie allein zu reparieren und nächste Woche abholen zu lassen. Stattdessen sitzen die Besucherinnen und Besucher direkt mit am Tisch und reparieren ihren Toaster oder ihre Lampe Schritt für Schritt gemeinsam mit Ihnen. Ersatzteile besorgen die Eigentümer bei Bedarf selbst.',
                marks: [
                  ['nehmen keine defekten Geräte an, um sie allein zu reparieren', 'trap'],
                  ['sitzen die Besucherinnen und Besucher direkt mit am Tisch und reparieren ihren Toaster oder ihre Lampe Schritt für Schritt gemeinsam mit Ihnen.', 'answer'],
                  ['Ersatzteile besorgen die Eigentümer bei Bedarf selbst', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Gehen wir nun gemeinsam eine Treppe höher zu den Lernräumen für unsere nachmittägliche Hausaufgabenhilfe. Falls Sie sich dafür gemeldet haben, keine Sorge: Sie müssen weder pensionierte Lehrerin noch ausgebildeter Pädagoge sein, und wir arbeiten hier auch nie mit großen Schulklassen von zwölf Kindern. Jede ehrenamtliche Person betreut an einem Tisch höchstens zwei bis drei Kinder gleichzeitig, damit wirklich jedes Kind genug Ruhe und Aufmerksamkeit bekommt.',
                marks: [
                  ['weder pensionierte Lehrerin noch ausgebildeter Pädagoge sein', 'trap'],
                  ['nie mit großen Schulklassen von zwölf Kindern', 'trap'],
                  ['Jede ehrenamtliche Person betreut an einem Tisch höchstens zwei bis drei Kinder gleichzeitig', 'answer'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Eigentlich wollte ich Ihnen oben im Dachgeschoss noch unseren hellen Musik- und Bewegungsraum zeigen, aber den lassen wir heute geschlossen. Unser Nachbarschaftschor probt dort erst morgen Abend, und die neuen Stühle werden erst nächste Woche geliefert – aber heute bringen Handwerker neue Schallschutzplatten an der Decke an, damit es unten in den Lernzimmern beim Üben ruhiger bleibt.',
                marks: [
                  ['Nachbarschaftschor probt dort erst morgen Abend', 'trap'],
                  ['neuen Stühle werden erst nächste Woche geliefert', 'trap'],
                  ['heute bringen Handwerker neue Schallschutzplatten an der Decke an', 'answer'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Bevor wir unseren Rundgang beenden, noch zwei gute Nachrichten für Ihr Engagement: Während Ihrer Einsätze im Haus sind Sie automatisch über die Stadt versichert, und zweimal im Halbjahr bieten wir kostenlose Fortbildungen an, etwa zu Erster Hilfe oder geduldiger Gesprächsführung.',
                marks: [
                  ['automatisch über die Stadt versichert', 'clue'],
                  ['kostenlose Fortbildungen', 'clue'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Und jetzt noch zur Frage, wo Sie Ihren persönlichen Schlüsselchip und den ersten monatlichen Einsatzplan erhalten: An der Café-Theke liegen diese Unterlagen aus Sicherheitsgründen nicht aus, und per Post verschicken wir Chips ebenfalls nicht.',
                marks: [
                  ['An der Café-Theke liegen diese Unterlagen aus Sicherheitsgründen nicht aus', 'trap'],
                  ['per Post verschicken wir Chips ebenfalls nicht', 'trap'],
                ],
              },
              {
                speaker: 'Herr Vogel (Hausleiter)',
                gender: 'male',
                de: 'Kommen Sie gleich im Anschluss einfach mit mir hinüber ins Koordinationsbüro im ersten Stock, Zimmer einhundertvier. Dort begrüßt Sie meine Kollegin Frau Demir, trägt Ihre Wunschzeiten ein und händigt Ihnen sofort Chip und Plan aus. Gehen wir!',
                marks: [
                  ['ins Koordinationsbüro im ersten Stock, Zimmer einhundertvier', 'answer'],
                  ['händigt Ihnen sofort Chip und Plan aus.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 11,
                format: 'mc3',
                prompt: 'Was gilt für den „Offenen Treff“ im Erdgeschoss des Hauses?',
                options: [
                  { key: 'a', label: 'a', text: 'Man darf dort auch verweilen, ohne etwas zu bestellen.' },
                  { key: 'b', label: 'b', text: 'Der Bereich ist ausschließlich für ältere Menschen reserviert.' },
                  { key: 'c', label: 'c', text: 'Jeder Gast muss mindestens ein Getränk und ein Stück Kuchen kaufen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Konsumzwang-Falle',
                  en: 'Purchase-Obligation Trap',
                  ne: 'किन्नैपर्ने शर्तको जाल',
                },
                evidence: 'Niemand muss hier Essen oder Getränke bestellen, um einfach eine Stunde Zeitung zu lesen oder mit Nachbarn ins Gespräch zu kommen.',
                explain: {
                  en: 'The café welcomes all generations and explicitly has no purchase requirement ("Niemand muss hier Essen oder Getränke bestellen").',
                  ne: 'क्याफे सबै उमेरका लागि खुला छ र त्यहाँ बस्न केही किन्नैपर्दैन ("Niemand muss hier Essen oder Getränke bestellen")।',
                },
              },
              {
                num: 12,
                format: 'mc3',
                prompt: 'Wie läuft die Arbeit in der Reparatur-Werkstatt ab?',
                options: [
                  { key: 'a', label: 'a', text: 'Gäste geben ihr Gerät ab und holen es eine Woche später repariert wieder ab.' },
                  { key: 'b', label: 'b', text: 'Die Stadt bezahlt sämtliche neuen Ersatzteile für kaputte Lampen.' },
                  { key: 'c', label: 'c', text: 'Besucherinnen und Helfer reparieren das defekte Gerät gemeinsam am Tisch.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Missverständnis-Korrektur-Falle',
                  en: 'Misconception-Correction Trap',
                  ne: 'भ्रम सच्याउने जाल',
                },
                evidence: 'Stattdessen sitzen die Besucherinnen und Besucher direkt mit am Tisch und reparieren ihren Toaster oder ihre Lampe Schritt für Schritt gemeinsam mit Ihnen.',
                explain: {
                  en: 'Volunteers never repair dropped-off items alone, and owners buy spare parts themselves; the core principle is repairing side by side at the table.',
                  ne: 'सामान छोडेर जाने नियम छैन र पार्टपुर्जा पनि मालिक आफैँले ल्याउँछन्; टेबुलमा सँगै बसेर मर्मत गर्नु नै मुख्य तरिका हो।',
                },
              },
              {
                num: 13,
                format: 'mc3',
                prompt: 'Wie ist die Hausaufgabenhilfe im ersten Stock organisiert?',
                options: [
                  { key: 'a', label: 'a', text: 'Nur pensionierte Lehrerinnen dürfen die Kinder beim Lernen begleiten.' },
                  { key: 'b', label: 'b', text: 'Eine freiwillige Person hilft immer höchstens zwei bis drei Kindern zugleich.' },
                  { key: 'c', label: 'c', text: 'Alle Kinder lernen gemeinsam in einer großen Gruppe von zwölf Schülern.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gruppengrößen-Falle',
                  en: 'Group-Size Swap Trap',
                  ne: 'समूहको सङ्ख्या साट्ने जाल',
                },
                evidence: 'Jede ehrenamtliche Person betreut an einem Tisch höchstens zwei bis drei Kinder gleichzeitig',
                explain: {
                  en: 'No teaching background is needed and large groups of twelve are avoided; each volunteer supports at most two or three children at a table.',
                  ne: 'शिक्षक नै हुनुपर्दैन र १२ जनाको ठूलो कक्षा हुँदैन; एक स्वयंसेवकले एक टेबुलमा बढीमा दुई-तीन बच्चालाई मात्र सघाउँछन्।',
                },
              },
              {
                num: 14,
                format: 'mc3',
                prompt: 'Warum kann die Gruppe den Musik- und Bewegungsraum heute nicht besichtigen?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil dort gerade Schallschutzplatten an der Decke montiert werden.' },
                  { key: 'b', label: 'b', text: 'Weil der Nachbarschaftschor dort gerade eine Probe hat.' },
                  { key: 'c', label: 'c', text: 'Weil heute neue Stühle angeliefert und aufgebaut werden.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Zeitachsen-Falle',
                  en: 'Today vs. Tomorrow/Next-Week Trap',
                  ne: 'आज, भोलि र अर्को हप्ता साट्ने जाल',
                },
                evidence: 'heute bringen Handwerker neue Schallschutzplatten an der Decke an',
                explain: {
                  en: 'The choir rehearses tomorrow evening and new chairs arrive next week; today’s closure is because craftspeople are mounting acoustic ceiling panels.',
                  ne: 'कोयरको अभ्यास भोलि साँझ र नयाँ कुर्सी अर्को हप्ता आउने हो; आज त छतमा ध्वनि रोक्ने पाता (Schallschutzplatten) जडान भइरहेको छ।',
                },
              },
              {
                num: 15,
                format: 'mc3',
                prompt: 'Wo bekommen die neuen Ehrenamtlichen ihren Schlüsselchip und den Einsatzplan?',
                options: [
                  { key: 'a', label: 'a', text: 'Direkt an der Theke im Offenen Treff.' },
                  { key: 'b', label: 'b', text: 'Nächste Woche per Post an ihre Privatadresse.' },
                  { key: 'c', label: 'c', text: 'Nach dem Rundgang im Koordinationsbüro im ersten Stock.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Orts-Ausschluss-Falle',
                  en: 'Ruled-Out-Location Trap',
                  ne: 'नभएको ठाउँबाट झुक्क्याउने जाल',
                },
                evidence: 'Kommen Sie gleich im Anschluss einfach mit mir hinüber ins Koordinationsbüro im ersten Stock, Zimmer einhundertvier. Dort begrüßt Sie meine Kollegin Frau Demir, trägt Ihre Wunschzeiten ein und händigt Ihnen sofort Chip und Plan aus.',
                explain: {
                  en: 'Neither the café counter nor postal mail is used; Frau Demir hands over the chip and schedule right away in Room 104, the coordination office on the first floor.',
                  ne: 'क्याफे काउन्टर र हुलाक दुवै होइनन्; भ्रमणपछि पहिलो तलाको कोठा १०४ को समन्वय कार्यालयमा फ्राउ डेमिरले चिप र तालिका दिन्छिन्।',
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
          'Sie hören ein Gespräch zwischen zwei Bekannten, die sich zufällig auf dem Wochenmarkt in Bremen treffen. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen 16 bis 22 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Nora und Stefan treffen sich zufällig auf dem Wochenmarkt in Bremen.',
          answer: 'Richtig',
        },
        clips: [
          {
            label: 'Gespräch',
            turns: [
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Stefan! Was für eine schöne Überraschung hier am Gemüsestand auf dem Bremer Wochenmarkt! Du trägst ja eine kleine Werkzeugtasche unterm Arm – arbeitest du jetzt samstags etwa in einer Fahrradwerkstatt?',
                marks: [
                  ['Bremer Wochenmarkt', 'clue'],
                  ['in einer Fahrradwerkstatt', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Hallo Nora! Nein, nein, ich komme gerade aus unserem Reparatur-Café im Viertel. Seit April helfe ich dort jeden zweiten Samstag ehrenamtlich mit und schraube vor allem an Kaffeemaschinen, Föhnen und alten Radios.',
                marks: [
                  ['Seit April helfe ich dort jeden zweiten Samstag ehrenamtlich mit', 'answer'],
                  ['an Kaffeemaschinen, Föhnen und alten Radios', 'clue'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Das finde ich richtig klasse! Bekommt ihr denn fast alle kaputten Geräte wieder zum Laufen, die die Nachbarn vorbeibringen?',
                marks: [
                  ['fast alle kaputten Geräte wieder zum Laufen', 'trap'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Wir retten schon eine ganze Menge, besonders wenn nur ein Kabel lose ist. Aber ehrlich gesagt lohnt sich bei ungefähr jedem dritten Gerät der Aufwand leider nicht mehr, weil die Hersteller alles fest verkleben oder es keine Ersatzteile gibt.',
                marks: [
                  ['retten schon eine ganze Menge', 'trap'],
                  ['bei ungefähr jedem dritten Gerät der Aufwand leider nicht mehr, weil die Hersteller alles fest verkleben oder es keine Ersatzteile gibt.', 'answer'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Schade, dass vieles so gebaut wird! Und wie bist du überhaupt in diese ganze Nachbarschaftsszene reingerutscht?',
                marks: [
                  ['Nachbarschaftsszene', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Über unsere Stadtteil-Zeitbank, die komplett ohne Geld funktioniert! Ich sammle dort Stunden für meine kleinen Elektroreparaturen, und dafür übt eine pensionierte Französischlehrerin aus unserer Straße jede Woche eine Stunde mit mir Konversation.',
                marks: [
                  ['Stadtteil-Zeitbank, die komplett ohne Geld funktioniert', 'clue'],
                  ['sammle dort Stunden für meine kleinen Elektroreparaturen, und dafür übt eine pensionierte Französischlehrerin aus unserer Straße jede Woche eine Stunde mit mir Konversation.', 'answer'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Was für ein geniales System! Bei mir hat sich übrigens wohntechnisch auch etwas Tolles ergeben: Ich bin vor zwei Monaten über das Projekt „Wohnen für Hilfe“ bei Frau Lindemann im Viertel eingezogen.',
                marks: [
                  ['Projekt „Wohnen für Hilfe“', 'clue'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Ach, in den schönen Altbauten hinterm Park? Da sind die Mieten doch normalerweise kaum bezahlbar für Studierende, oder?',
                marks: [
                  ['die Mieten doch normalerweise kaum bezahlbar', 'trap'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Normalerweise schon, aber genau das ist der Clou bei diesem Modell: Ich zahle nur die Nebenkosten für Strom, Wasser und Heizung, also überhaupt keine reguläre Miete.',
                marks: [
                  ['Ich zahle nur die Nebenkosten für Strom, Wasser und Heizung, also überhaupt keine reguläre Miete.', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das ist ja fantastisch! Und wie genau gleicht ihr das aus? Was übernimmst du im Alltag für Frau Lindemann?',
                marks: [
                  ['Was übernimmst du im Alltag für Frau Lindemann', 'clue'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Die Regel ist ganz klar: Für jeden Quadratmeter meines Zimmers helfe ich ihr im Monat eine Stunde im Alltag – das sind bei mir sechzehn Stunden. Ich trage schwerere Einkäufe hoch, begleite sie manchmal zum Arzt oder gieße im Sommer den kleinen Garten.',
                marks: [
                  ['helfe ich ihr im Monat eine Stunde im Alltag', 'answer'],
                  ['trage schwerere Einkäufe hoch, begleite sie manchmal zum Arzt oder gieße im Sommer den kleinen Garten.', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Und klappt das Zusammenleben zwischen zwei so verschiedenen Generationen gut? Kocht und esst ihr dann jeden Abend zusammen?',
                marks: [
                  ['jeden Abend zusammen', 'trap'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Es klappt wunderbar, gerade weil beide genug eigenen Freiraum behalten! Unter der Woche kocht jede meistens für sich, weil meine Seminare oft spät enden. Nur am Sonntagabend sitzen wir fast immer zusammen am Küchentisch und plaudern über die Woche.',
                marks: [
                  ['Unter der Woche kocht jede meistens für sich, weil meine Seminare oft spät enden.', 'answer'],
                  ['Nur am Sonntagabend sitzen wir fast immer zusammen am Küchentisch', 'answer'],
                ],
              },
              {
                speaker: 'Stefan',
                gender: 'male',
                de: 'Das klingt total harmonisch! Übrigens, nächsten Samstag feiert unsere Zeitbank ihr kleines Sommerfest im Hof hinter der Bibliothek – hast du Lust, einfach mal mitzukommen und die Leute kennenzulernen?',
                marks: [
                  ['nächsten Samstag feiert unsere Zeitbank ihr kleines Sommerfest im Hof hinter der Bibliothek – hast du Lust, einfach mal mitzukommen', 'answer'],
                ],
              },
              {
                speaker: 'Nora',
                gender: 'female',
                de: 'Oh, sehr gern! Nächsten Samstag um vierzehn Uhr habe ich frei, da komme ich auf jeden Fall mit. Schreib mir einfach, ob ich noch einen Salat mitbringen soll!',
                marks: [
                  ['Oh, sehr gern! Nächsten Samstag um vierzehn Uhr habe ich frei, da komme ich auf jeden Fall mit.', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'rf',
                prompt: 'Stefan engagiert sich seit dem Frühjahr ehrenamtlich im Reparatur-Café seines Stadtteils.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Zeitraum-Paraphrase',
                  en: 'Season-Paraphrase Match (April = Frühjahr)',
                  ne: 'महिना र मौसम मिलान (अप्रिल = वसन्त)',
                },
                evidence: 'Seit April helfe ich dort jeden zweiten Samstag ehrenamtlich mit',
                explain: {
                  en: 'April is spring ("Frühjahr"), and Stefan confirms he has been volunteering at the neighborhood repair café every second Saturday since April.',
                  ne: 'अप्रिल भनेको वसन्त ऋतु ("Frühjahr") हो र स्टेफान अप्रिलदेखि हरेक दोस्रो शनिबार मर्मत क्याफेमा स्वयंसेवा गरिरहेका छन्।',
                },
              },
              {
                num: 17,
                format: 'rf',
                prompt: 'Im Reparatur-Café gelingt es dem Team fast immer, jedes mitgebrachte Gerät wieder funktionstüchtig zu machen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Mengen-Einschränkungs-Falle',
                  en: 'Quantity-Qualification Trap',
                  ne: 'सङ्ख्या र अनुपातको जाल',
                },
                evidence: 'bei ungefähr jedem dritten Gerät der Aufwand leider nicht mehr, weil die Hersteller alles fest verkleben oder es keine Ersatzteile gibt.',
                explain: {
                  en: 'Stefan says roughly one in three devices ("ungefähr jedem dritten Gerät") cannot be fixed because parts are glued shut or unavailable — far from "almost always".',
                  ne: 'स्टेफानका अनुसार करिब हरेक तीनमध्ये एउटा उपकरण मर्मत गर्न मिल्दैन किनकि पार्टपुर्जा पाइँदैनन् वा टाँसिएको हुन्छ; त्यसैले "लगभग सधैँ" गलत हो।',
                },
              },
              {
                num: 18,
                format: 'rf',
                prompt: 'Über die Nachbarschafts-Zeitbank tauscht Stefan handwerkliche Hilfe gegen Sprachunterricht.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Tausch-Bestätigung',
                  en: 'Skill-Swap Match',
                  ne: 'सीप साटासाट मिलान',
                },
                evidence: 'Ich sammle dort Stunden für meine kleinen Elektroreparaturen, und dafür übt eine pensionierte Französischlehrerin aus unserer Straße jede Woche eine Stunde mit mir Konversation.',
                explain: {
                  en: 'He earns time credits doing small electrical repairs and uses them for weekly French conversation practice with a retired teacher on his street.',
                  ne: 'उनी साना विद्युतीय मर्मत गरेर समय जम्मा गर्छन् र त्यसको सट्टा अवकाशप्राप्त शिक्षिकासँग हरेक हप्ता फ्रेन्च भाषा अभ्यास गर्छन्।',
                },
              },
              {
                num: 19,
                format: 'rf',
                prompt: 'Nora bezahlt in ihrer neuen Wohngemeinschaft mit Frau Lindemann die normale ortsübliche Miete.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Nebenkosten-vs.-Miete-Falle',
                  en: 'Utilities vs. Regular Rent Trap',
                  ne: 'बिजुली-पानी खर्च र सामान्य भाडाको जाल',
                },
                evidence: 'Ich zahle nur die Nebenkosten für Strom, Wasser und Heizung, also überhaupt keine reguläre Miete.',
                explain: {
                  en: 'She pays only utilities ("Nebenkosten") for electricity, water, and heating — zero regular rent.',
                  ne: 'उनी बिजुली, पानी र हिटिङको खर्च मात्र तिर्छिन्, नियमित कोठा भाडा ("reguläre Miete") एक पैसा पनि तिर्दिनन्।',
                },
              },
              {
                num: 20,
                format: 'rf',
                prompt: 'Als Gegenleistung für das Zimmer unterstützt Nora ihre Vermieterin regelmäßig bei alltäglichen Aufgaben.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Gegenleistungs-Match',
                  en: 'Exchange-Rule Match',
                  ne: 'साटासाट शर्त मिलान',
                },
                evidence: 'Für jeden Quadratmeter meines Zimmers helfe ich ihr im Monat eine Stunde im Alltag – das sind bei mir sechzehn Stunden. Ich trage schwerere Einkäufe hoch, begleite sie manchmal zum Arzt oder gieße im Sommer den kleinen Garten.',
                explain: {
                  en: 'In return for her 16-square-meter room, Nora helps Frau Lindemann 16 hours per month with groceries, doctor visits, and gardening.',
                  ne: 'कोठाको सट्टा नोराले महिनामा १६ घण्टा किनमेल, डाक्टरकहाँ साथ जाने र बगैँचामा पानी हाल्नेजस्ता दैनिक काममा सघाउँछिन्।',
                },
              },
              {
                num: 21,
                format: 'rf',
                prompt: 'Nora und Frau Lindemann essen jeden Abend gemeinsam zu Abend.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Falsch',
                trapTag: {
                  de: 'Häufigkeits-Falle',
                  en: 'Every-Day vs. Sunday-Only Trap',
                  ne: 'हरेक दिन र आइतबार मात्रको जाल',
                },
                evidence: 'Unter der Woche kocht jede meistens für sich, weil meine Seminare oft spät enden. Nur am Sonntagabend sitzen wir fast immer zusammen am Küchentisch',
                explain: {
                  en: 'During the week each cooks separately due to Nora’s late classes; they only sit down together on Sunday evenings.',
                  ne: 'हप्ताभरि आ-आफैँ पकाएर खान्छन् किनकि नोराको कक्षा ढिलो सकिन्छ; सँगै बस्ने त आइतबार बेलुका मात्र हो।',
                },
              },
              {
                num: 22,
                format: 'rf',
                prompt: 'Stefan möchte am kommenden Samstag mit Nora das Sommerfest der Zeitbank besuchen.',
                options: [
                  { key: 'Richtig', label: 'Richtig', text: '' },
                  { key: 'Falsch', label: 'Falsch', text: '' },
                ],
                answer: 'Richtig',
                trapTag: {
                  de: 'Einladungs-Bestätigung',
                  en: 'Invitation-Agreement Match',
                  ne: 'निम्तो र सहमति मिलान',
                },
                evidence: 'nächsten Samstag feiert unsere Zeitbank ihr kleines Sommerfest im Hof hinter der Bibliothek – hast du Lust, einfach mal mitzukommen',
                explain: {
                  en: 'Stefan invites Nora to come along to the time bank’s summer festival next Saturday behind the library, and she gladly agrees.',
                  ne: 'स्टेफानले अर्को शनिबार टाइम-बैंकको समर फेस्टमा सँगै जान निम्तो दिन्छन् र नोरा पनि खुसीसाथ मान्छिन्।',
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
          'Sie hören nun eine Radiodiskussion zum Thema „Ein verpflichtendes Sozialjahr nach der Schule – Stärkung der Gesellschaft oder unfairer Zwang?“. Sie hören die Sendung zweimal. Entscheiden Sie für jede Aussage (23 bis 30), wer sie äußert: der Moderator (a), Hannah Mertens (b) oder Prof. Dr. Martin Brenner (c).',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'In Deutschland wird wieder intensiv darüber diskutiert, ob alle jungen Menschen nach der Schule ein soziales Jahr leisten sollten.',
          options: [
            { key: 'a', text: 'Moderator Tobias Kern' },
            { key: 'b', text: 'Hannah Mertens' },
            { key: 'c', text: 'Prof. Dr. Martin Brenner' },
          ],
          answer: 'a',
        },
        clips: [
          {
            label: 'Radiodiskussion',
            turns: [
              {
                speaker: 'Moderator (Tobias Kern)',
                gender: 'male',
                de: 'Willkommen bei „Stadtradio im Gespräch“! In Deutschland wird wieder intensiv darüber diskutiert, ob alle jungen Menschen nach der Schule ein soziales Jahr leisten sollten. Darüber spreche ich heute mit Hannah Mertens, die selbst ein Freiwilliges Soziales Jahr in einem Mehrgenerationenhaus gemacht hat und im Jugendrat aktiv ist, sowie mit Professor Doktor Martin Brenner, Soziologe und Vorstandsmitglied einer Bürgerstiftung. Schön, dass Sie da sind!',
                marks: [
                  ['In Deutschland wird wieder intensiv darüber diskutiert, ob alle jungen Menschen nach der Schule ein soziales Jahr leisten sollten.', 'clue'],
                  ['Freiwilliges Soziales Jahr in einem Mehrgenerationenhaus', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Dr. Martin Brenner',
                gender: 'male',
                de: 'Guten Tag! Ich halte ein allgemeines soziales Jahr tatsächlich für eine große Chance. Wenn junge Menschen aus allen sozialen Schichten ein Jahr lang gemeinsam in Pflegeheimen, Kitas oder im Naturschutz anpacken, begegnen sie Lebenswelten und Generationen, die sie im eigenen Umfeld sonst nie kennenlernen würden.',
                marks: [
                  ['Wenn junge Menschen aus allen sozialen Schichten ein Jahr lang gemeinsam in Pflegeheimen, Kitas oder im Naturschutz anpacken, begegnen sie Lebenswelten und Generationen, die sie im eigenen Umfeld sonst nie kennenlernen würden.', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Mertens',
                gender: 'female',
                de: 'Hallo zusammen! Mein eigenes freiwilliges Jahr war zwar eine tolle Erfahrung, aber trotzdem bin ich klar gegen eine Pflicht. Viele Jugendliche stehen schon nach dem Schulabschluss unter enormem Druck und wissen ganz genau, welche Ausbildung sie beginnen möchten – ein staatlicher Zwang wäre aus meiner Sicht schlicht unfair.',
                marks: [
                  ['Mein eigenes freiwilliges Jahr war zwar eine tolle Erfahrung', 'trap'],
                  ['Viele Jugendliche stehen schon nach dem Schulabschluss unter enormem Druck und wissen ganz genau, welche Ausbildung sie beginnen möchten – ein staatlicher Zwang wäre aus meiner Sicht schlicht unfair.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Kern)',
                gender: 'male',
                de: 'Allerdings schlagen viele Einrichtungen Alarm! Laut einer aktuellen Umfrage melden fast zwei Drittel aller gemeinnützigen Vereine und sozialen Träger in Deutschland, dass sie heute kaum noch genügend freiwillige Helferinnen und Helfer finden.',
                marks: [
                  ['Laut einer aktuellen Umfrage melden fast zwei Drittel aller gemeinnützigen Vereine und sozialen Träger in Deutschland, dass sie heute kaum noch genügend freiwillige Helferinnen und Helfer finden.', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Mertens',
                gender: 'female',
                de: 'Das liegt aber nicht daran, dass Jugendliche egoistisch wären! Wer heute ein freiwilliges Jahr macht, bekommt oft nur rund vierhundert Euro Taschengeld im Monat – davon kann niemand ein Zimmer bezahlen. Wenn wir das Taschengeld deutlich erhöhen und freie Fahrt mit Bus und Bahn garantieren, melden sich viel mehr junge Leute ganz ohne Zwang.',
                marks: [
                  ['Wenn wir das Taschengeld deutlich erhöhen und freie Fahrt mit Bus und Bahn garantieren, melden sich viel mehr junge Leute ganz ohne Zwang.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Martin Brenner',
                gender: 'male',
                de: 'Bessere Bezahlung unterstütze ich sofort, Frau Mertens! Doch Geld allein löst das Problem der gesellschaftlichen Spaltung nicht. Gerade in unseren Großstädten leben immer mehr hochbetagte Menschen völlig isoliert. Ein verbindliches Gesellschaftsjahr würde dafür sorgen, dass endlich genug Zeit für Besuche, Vorlesen und gemeinsame Spaziergänge da ist.',
                marks: [
                  ['Gerade in unseren Großstädten leben immer mehr hochbetagte Menschen völlig isoliert. Ein verbindliches Gesellschaftsjahr würde dafür sorgen, dass endlich genug Zeit für Besuche, Vorlesen und gemeinsame Spaziergänge da ist.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Kern)',
                gender: 'male',
                de: 'Frau Mertens, Sie haben selbst eng mit Kindern und Seniorinnen gearbeitet. Würde eine Pflicht denn im Alltag solcher Einrichtungen überhaupt funktionieren?',
                marks: [
                  ['im Alltag solcher Einrichtungen überhaupt funktionieren', 'clue'],
                ],
              },
              {
                speaker: 'Hannah Mertens',
                gender: 'female',
                de: 'Genau da sehe ich das größte Risiko! In einem Kindergarten oder bei älteren Menschen spüren die Bewohner sofort, ob jemand gern dort ist oder nur widerwillig seine Zeit absitzt. Im sozialen Bereich braucht man motivierte Menschen – echte Fürsorge lässt sich nicht per Gesetz befehlen.',
                marks: [
                  ['Im sozialen Bereich braucht man motivierte Menschen – echte Fürsorge lässt sich nicht per Gesetz befehlen.', 'answer'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Kern)',
                gender: 'male',
                de: 'Interessant ist ja auch der Kompromissvorschlag einiger Fachverbände, ein solches Gesellschaftsjahr nicht ausschließlich auf Jugendliche zu beschränken, sondern ausdrücklich auch älteren Erwachsenen rund um den Renteneintritt anzubieten.',
                marks: [
                  ['ein solches Gesellschaftsjahr nicht ausschließlich auf Jugendliche zu beschränken, sondern ausdrücklich auch älteren Erwachsenen rund um den Renteneintritt anzubieten.', 'answer'],
                ],
              },
              {
                speaker: 'Prof. Dr. Martin Brenner',
                gender: 'male',
                de: 'Diesen generationenübergreifenden Ansatz finde ich ausgesprochen klug! Und was die Motivation betrifft, zeigen Studien aus anderen Ländern klar: Selbst junge Leute, die anfangs skeptisch in ein soziales Jahr starten, entdecken dabei oft unerwartete eigene Stärken und wählen danach sogar bewusst einen sozialen Beruf.',
                marks: [
                  ['Selbst junge Leute, die anfangs skeptisch in ein soziales Jahr starten, entdecken dabei oft unerwartete eigene Stärken und wählen danach sogar bewusst einen sozialen Beruf.', 'answer'],
                ],
              },
              {
                speaker: 'Hannah Mertens',
                gender: 'female',
                de: 'Wenn wir gute Rahmenbedingungen schaffen und alle Generationen einladen, bin ich sofort dabei – solange die Entscheidung am Ende freiwillig bleibt.',
                marks: [
                  ['solange die Entscheidung am Ende freiwillig bleibt.', 'clue'],
                ],
              },
              {
                speaker: 'Moderator (Tobias Kern)',
                gender: 'male',
                de: 'Herzlichen Dank an Hannah Mertens und Professor Doktor Martin Brenner für diese lebendige Debatte! Alle Informationen zu Freiwilligendiensten in Ihrer Region finden Sie auf unserer Webseite.',
                marks: [
                  ['Informationen zu Freiwilligendiensten', 'trap'],
                ],
              },
            ],
            questions: [
              {
                num: 23,
                format: 'mc3',
                prompt: 'Ein gemeinsames soziales Jahr bringt junge Leute mit Menschen aus ganz anderen Lebensbereichen zusammen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Standpunkt-Zuordnung',
                  en: 'Opening-Stance Attribution',
                  ne: 'सुरुवाती तर्क पहिचान',
                },
                evidence: 'Wenn junge Menschen aus allen sozialen Schichten ein Jahr lang gemeinsam in Pflegeheimen, Kitas oder im Naturschutz anpacken, begegnen sie Lebenswelten und Generationen, die sie im eigenen Umfeld sonst nie kennenlernen würden.',
                explain: {
                  en: 'Prof. Dr. Martin Brenner opens the debate by stressing that a shared year lets young people meet different social groups and generations they would otherwise never encounter.',
                  ne: 'प्रो. डा. मार्टिन ब्रेनरले साझा सामाजिक वर्षले युवालाई फरक सामाजिक वर्ग र पुस्तासँग भेटाउँछ भनी तर्क गर्छन्।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Nach der Schule stehen viele Jugendliche schon unter Druck, sodass ein gesetzlicher Zwang unfair wäre.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Zwar-Aber-Sprecher-Falle',
                  en: 'Concession-Pivot Attribution',
                  ne: '"zwar … aber" मोड पहिचान',
                },
                evidence: 'Viele Jugendliche stehen schon nach dem Schulabschluss unter enormem Druck und wissen ganz genau, welche Ausbildung sie beginnen möchten – ein staatlicher Zwang wäre aus meiner Sicht schlicht unfair.',
                explain: {
                  en: 'Even though Hannah Mertens enjoyed her own voluntary year, she immediately argues that school-leavers already face pressure and a state mandate would be unfair.',
                  ne: 'आफ्नो स्वयंसेवा वर्ष रमाइलो भए पनि हाना मेर्टेन्सले स्कुलपछि युवामाथि पहिले नै दबाब भएकाले बाध्यकारी कानुन अन्यायपूर्ण हुने बताउँछिन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Fast zwei Drittel der gemeinnützigen Organisationen klagen über einen Mangel an Freiwilligen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Umfrage-Falle',
                  en: 'Host-Statistic Trap',
                  ne: 'सञ्चालकले भनेको तथ्याङ्क पहिचान',
                },
                evidence: 'Laut einer aktuellen Umfrage melden fast zwei Drittel aller gemeinnützigen Vereine und sozialen Träger in Deutschland, dass sie heute kaum noch genügend freiwillige Helferinnen und Helfer finden.',
                explain: {
                  en: 'Do not overlook the moderator! Tobias Kern introduces this survey result ("fast zwei Drittel aller gemeinnützigen Vereine").',
                  ne: 'सञ्चालकलाई नबिर्सनुहोस्! करिब दुई तिहाइ सामाजिक संस्थाले स्वयंसेवक नपाएको तथ्याङ्क तोबियास केर्नले सुनाएका हुन्।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Mit einem höheren Taschengeld und freien Fahrkarten würden sich auch ohne Pflicht viel mehr Jugendliche melden.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Vorschlag-vs.-Zustimmung-Falle',
                  en: 'Proposer vs. Agreer Trap',
                  ne: 'सुझाव दिने र सहमति जनाउने छुट्याउने जाल',
                },
                evidence: 'Wenn wir das Taschengeld deutlich erhöhen und freie Fahrt mit Bus und Bahn garantieren, melden sich viel mehr junge Leute ganz ohne Zwang.',
                explain: {
                  en: 'Hannah Mertens proposes raising the allowance and offering free bus/train passes to boost voluntary sign-ups; Prof. Brenner only agrees with better pay afterward.',
                  ne: 'भत्ता बढाउने र निःशुल्क यातायात दिए बाध्यता नराखी नै धेरै युवा आउँछन् भन्ने प्रस्ताव हाना मेर्टेन्सको हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Ein verpflichtendes Dienstjahr könnte gegen die Einsamkeit alter Menschen in Großstädten helfen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Problem-Lösungs-Zuordnung',
                  en: 'Social-Benefit Attribution',
                  ne: 'सामाजिक फाइदाको तर्क पहिचान',
                },
                evidence: 'Gerade in unseren Großstädten leben immer mehr hochbetagte Menschen völlig isoliert. Ein verbindliches Gesellschaftsjahr würde dafür sorgen, dass endlich genug Zeit für Besuche, Vorlesen und gemeinsame Spaziergänge da ist.',
                explain: {
                  en: 'Prof. Dr. Martin Brenner highlights isolated elderly residents in big cities and says a mandatory year would provide time for visits, reading, and walks.',
                  ne: 'ठूला सहरमा एक्लै बस्ने वृद्धवृद्धालाई भेटघाट र घुमफिरको समय मिलाउन बाध्यकारी वर्षले सघाउँछ भनेर प्रो. डा. मार्टिन ब्रेनर भन्छन्।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'In Kindergärten und Pflegeheimen braucht man engagierte Helfer, keine unmotivierten Pflichtteilnehmer.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Frage-vs.-Antwort-Falle',
                  en: 'Question vs. Argument Trap',
                  ne: 'प्रश्न र उत्तर छुट्याउने जाल',
                },
                evidence: 'Im sozialen Bereich braucht man motivierte Menschen – echte Fürsorge lässt sich nicht per Gesetz befehlen.',
                explain: {
                  en: 'The host only asks if a mandate would work in practice; Hannah Mertens replies that genuine care requires motivated people and cannot be ordered by law.',
                  ne: 'सञ्चालकले व्यावहारिकता मात्र सोधेका हुन्; साँचो हेरचाह कानुनले जबरजस्ती गराउन सकिँदैन र उत्साही मान्छे चाहिन्छ भन्ने तर्क हाना मेर्टेन्सको हो।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Einige Verbände schlagen vor, das Gesellschaftsjahr auch für Menschen im Rentenalter zu öffnen.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Moderatoren-Kompromiss-Falle',
                  en: 'Host-Proposal Trap',
                  ne: 'सञ्चालकले ल्याएको प्रस्ताव पहिचान',
                },
                evidence: 'ein solches Gesellschaftsjahr nicht ausschließlich auf Jugendliche zu beschränken, sondern ausdrücklich auch älteren Erwachsenen rund um den Renteneintritt anzubieten.',
                explain: {
                  en: 'Moderator Tobias Kern introduces the compromise idea from associations to include older adults near retirement; Brenner simply praises it next.',
                  ne: 'युवामा मात्र सीमित नगरी अवकाशको उमेरका प्रौढलाई पनि समावेश गर्ने प्रस्ताव सञ्चालक तोबियास केर्नले अघि सारेका हुन्।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Selbst Jugendliche, die anfangs zweifeln, entdecken während eines sozialen Jahres oft neue Fähigkeiten an sich.',
                options: [
                  { key: 'a', label: 'a', text: 'Moderator Tobias Kern' },
                  { key: 'b', label: 'b', text: 'Hannah Mertens' },
                  { key: 'c', label: 'c', text: 'Prof. Dr. Martin Brenner' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Synonym-Zuordnung',
                  en: 'Synonym Match (skeptisch = zweifeln)',
                  ne: 'समानार्थी मिलान (skeptisch = zweifeln)',
                },
                evidence: 'Selbst junge Leute, die anfangs skeptisch in ein soziales Jahr starten, entdecken dabei oft unerwartete eigene Stärken und wählen danach sogar bewusst einen sozialen Beruf.',
                explain: {
                  en: 'Prof. Dr. Martin Brenner cites studies showing that even initially skeptical ("skeptisch") teens discover unexpected strengths ("Stärken" = Fähigkeiten) during a social year.',
                  ne: 'सुरुमा शङ्का गर्ने ("skeptisch") युवाले पनि सामाजिक वर्षमा आफ्नो लुकेको क्षमता ("Stärken") चिन्छन् भनेर प्रो. डा. मार्टिन ब्रेनर बताउँछन्।',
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
          'Lesen Sie den folgenden Blogbeitrag über das Leben in einem Mehrgenerationenhaus. Entscheiden Sie anschließend, ob die Aussagen 1 bis 6 richtig oder falsch sind.',
        beispiel: {
          num: '0',
          format: 'rf',
          prompt: 'Tobias wohnt seit einem halben Jahr mit seiner Familie in einem Mehrgenerationenhaus in Freiburg.',
          answer: 'Richtig',
        },
        documents: [
          {
            docType: 'blog',
            header: 'zusammenleben-blog.de/umzug-ins-mehrgenerationenhaus',
            subhead: 'Von Tobias Hartmann · 19. Mai · Kategorie: Nachbarschaft & Wohnen',
            paragraphs: [
              {
                de: 'Hallo zusammen! Heute leben meine Frau, unsere fünfjährige Tochter Mia und ich genau seit sechs Monaten in einem Mehrgenerationenhaus in Freiburg – Zeit für ein ehrliches Zwischenfazit. Viele Freunde vermuteten damals, wir seien nur wegen einer besonders billigen Miete umgezogen. Das stimmt überhaupt nicht: Pro Quadratmeter zahlen wir fast genau denselben Preis wie in unserer alten Wohnung. Ausschlaggebend war vielmehr, dass wir uns im früheren anonymen Wohnblock oft allein fühlten und uns echte Nachbarschaft wünschten.',
                marks: [
                  ['wegen einer besonders billigen Miete umgezogen. Das stimmt überhaupt nicht: Pro Quadratmeter zahlen wir fast genau denselben Preis wie in unserer alten Wohnung.', 'answer'],
                  ['uns echte Nachbarschaft wünschten.', 'clue'],
                ],
              },
              {
                de: 'Wer „Mehrgenerationenhaus“ hört, denkt manchmal an eine riesige Wohngemeinschaft ohne Privatsphäre. Unser Haus mit achtzehn Parteien zwischen zweiundzwanzig und einundachtzig Jahren funktioniert ganz anders: Jede Partei besitzt eine ganz normale eigene Wohnung mit eigener Küche, eigenem Bad und kleinem Balkon. Zusätzlich teilen wir uns im Erdgeschoss eine große Gemeinschaftsküche, eine Werkstatt und ein Gästezimmer für Besucher.',
                marks: [
                  ['eine riesige Wohngemeinschaft ohne Privatsphäre', 'trap'],
                  ['Jede Partei besitzt eine ganz normale eigene Wohnung mit eigener Küche, eigenem Bad und kleinem Balkon.', 'answer'],
                ],
              },
              {
                de: 'Wie wertvoll das Zusammenleben der Generationen wirklich ist, merken wir jeden Dienstag. Dann holt unsere vierundsiebzigjährige Nachbarin Frau Becker unsere Tochter Mia vom Kindergarten ab und liest ihr spannende Geschichten vor, während meine Frau und ich länger arbeiten können. Im Gegenzug trage ich für Frau Becker schwere Getränkekisten in den zweiten Stock und richte ihr ab und zu Videogespräche mit ihren Enkeln in Hamburg ein.',
                marks: [
                  ['holt unsere vierundsiebzigjährige Nachbarin Frau Becker unsere Tochter Mia vom Kindergarten ab', 'answer'],
                  ['Im Gegenzug trage ich für Frau Becker schwere Getränkekisten in den zweiten Stock und richte ihr ab und zu Videogespräche mit ihren Enkeln in Hamburg ein.', 'answer'],
                ],
              },
              {
                de: 'Natürlich läuft nicht alles immer reibungslos. Einmal im Monat findet deshalb unsere feste Hausversammlung statt – nicht etwa nur einmal im Jahr vor dem Sommerfest. Zwei Stunden lang sitzen alle Generationen zusammen und klären ehrlich kleine Alltagskonflikte, etwa wann abends Ruhe im Innenhof herrschen soll oder wer die Gemeinschaftsräume putzt. Gerade diese offenen Gespräche verhindern, dass aus Kleinigkeiten echter Streit wird.',
                marks: [
                  ['Einmal im Monat findet deshalb unsere feste Hausversammlung statt – nicht etwa nur einmal im Jahr vor dem Sommerfest.', 'answer'],
                  ['klären ehrlich kleine Alltagskonflikte', 'clue'],
                ],
              },
              {
                de: 'Anfangs hatte ich selbst ein wenig Angst, abends nach einem langen Arbeitstag ständig reden zu müssen. Dafür hat unsere Hausgemeinschaft aber eine wunderbar einfache Regel erfunden: An jeder Wohnungstür hängt ein bunter Magnet. Steht er auf Grün, freuen wir uns über spontanen Kaffeebesuch; steht er auf Rot, braucht man einfach seine Ruhe – und wirklich alle Nachbarn respektieren dieses Zeichen ausnahmslos.',
                marks: [
                  ['Angst, abends nach einem langen Arbeitstag ständig reden zu müssen', 'trap'],
                  ['steht er auf Rot, braucht man einfach seine Ruhe – und wirklich alle Nachbarn respektieren dieses Zeichen ausnahmslos.', 'answer'],
                ],
              },
              {
                de: 'Wenn ihr selbst mit dem Gedanken spielt, in ein solches Projekt einzuziehen, habe ich einen klaren Rat: Besucht unbedingt schon vor der Vertragsunterschrift einen gemeinsamen Kennenlernabend und sprecht offen mit den Bewohnern über die monatlichen Aufgaben im Haus. Ein Mehrgenerationenhaus ist kein Hotel, aber wenn man bereit ist, ein wenig Zeit zu teilen, bekommt man das Doppelte an Lebensfreude zurück.',
                marks: [
                  ['Besucht unbedingt schon vor der Vertragsunterschrift einen gemeinsamen Kennenlernabend', 'answer'],
                  ['bekommt man das Doppelte an Lebensfreude zurück.', 'clue'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'rf',
            prompt: 'Tobias und seine Familie sind vor allem wegen der deutlich günstigeren Miete ins Mehrgenerationenhaus gezogen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Vermutung-vs.-Realität-Falle',
              en: 'Guess vs. Fact Trap',
              ne: 'अनुमान र वास्तविकताको जाल',
            },
            evidence: 'wegen einer besonders billigen Miete umgezogen. Das stimmt überhaupt nicht: Pro Quadratmeter zahlen wir fast genau denselben Preis wie in unserer alten Wohnung.',
            explain: {
              en: 'Friends assumed they moved for cheap rent, but Tobias directly denies it: they pay nearly the same per square meter and moved because they wanted real neighborhood community.',
              ne: 'सस्तो भाडाको लागि सरेको भन्ने साथीहरूको अनुमानलाई तोबियासले सीधै गलत भन्छन्; भाडा उस्तै छ, खास कारण राम्रो छिमेकी वातावरण हो।',
            },
          },
          {
            num: 2,
            format: 'rf',
            prompt: 'Alle Bewohnerinnen und Bewohner haben im Haus eine eigene abgeschlossene Wohnung.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'WG-Klischee-vs.-Fakt',
              en: 'Stereotype vs. Fact Check',
              ne: 'धारणा र तथ्य छुट्याउने जाँच',
            },
            evidence: 'Jede Partei besitzt eine ganz normale eigene Wohnung mit eigener Küche, eigenem Bad und kleinem Balkon.',
            explain: {
              en: 'Unlike a shared flat without privacy, every household has its own complete apartment with kitchen, bath, and balcony, plus shared rooms downstairs.',
              ne: 'साझा फ्ल्याटजस्तो होइन, यहाँ हरेक परिवारको आफ्नै भान्सा, बाथरुम र बार्दलीसहितको छुट्टै फ्ल्याट छ।',
            },
          },
          {
            num: 3,
            format: 'rf',
            prompt: 'Tobias und seine ältere Nachbarin Frau Becker helfen sich im Alltag gegenseitig.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Gegenseitigkeits-Match',
              en: 'Mutual-Help Match',
              ne: 'आपसी सहयोग मिलान',
            },
            evidence: 'holt unsere vierundsiebzigjährige Nachbarin Frau Becker unsere Tochter Mia vom Kindergarten ab ... Im Gegenzug trage ich für Frau Becker schwere Getränkekisten in den zweiten Stock und richte ihr ab und zu Videogespräche mit ihren Enkeln in Hamburg ein.',
            explain: {
              en: 'Frau Becker picks Mia up from kindergarten on Tuesdays, and in return ("Im Gegenzug") Tobias carries heavy crates and helps her with video calls.',
              ne: 'फ्राउ बेकरले मियालाई किन्डरगार्टेनबाट ल्याइदिन्छिन् अनि बदलामा तोबियासले भारी सामान बोकिदिने र भिडियो कल मिलाइदिने गर्छन्।',
            },
          },
          {
            num: 4,
            format: 'rf',
            prompt: 'Die Bewohner treffen sich nur einmal im Jahr zu einer gemeinsamen Hausversammlung.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Häufigkeits-Negations-Falle',
              en: 'Frequency-Contrast Trap',
              ne: 'समय अन्तराल उल्ट्याउने जाल',
            },
            evidence: 'Einmal im Monat findet deshalb unsere feste Hausversammlung statt – nicht etwa nur einmal im Jahr vor dem Sommerfest.',
            explain: {
              en: 'The house meeting happens once every month ("Einmal im Monat"), explicitly NOT just once a year.',
              ne: 'घरको बैठक वर्षमा एकपटक होइन, हरेक महिना ("Einmal im Monat") नियमित रूपमा बस्छ।',
            },
          },
          {
            num: 5,
            format: 'rf',
            prompt: 'Im Mehrgenerationenhaus kann man sich abends kaum einmal in Ruhe zurückziehen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Falsch',
            trapTag: {
              de: 'Anfangsangst-vs.-Lösung-Falle',
              en: 'Initial-Fear vs. Solution Trap',
              ne: 'सुरुको डर र वास्तविक समाधानको जाल',
            },
            evidence: 'steht er auf Rot, braucht man einfach seine Ruhe – und wirklich alle Nachbarn respektieren dieses Zeichen ausnahmslos.',
            explain: {
              en: 'That was only Tobias’s fear at the start; with the green/red door magnet rule, everyone strictly respects when someone wants peace and quiet.',
              ne: 'त्यो त सुरुको डर मात्र थियो; ढोकाको रातो चुम्बक सङ्केत राखेपछि सबै छिमेकीले शान्त रहन दिन्छन्।',
            },
          },
          {
            num: 6,
            format: 'rf',
            prompt: 'Tobias rät Interessierten, das Haus schon vor dem Einzug bei einem Treffen kennenzulernen.',
            options: [
              { key: 'Richtig', label: 'Richtig', text: '' },
              { key: 'Falsch', label: 'Falsch', text: '' },
            ],
            answer: 'Richtig',
            trapTag: {
              de: 'Ratschlag-Bestätigung',
              en: 'Advice-Match Check',
              ne: 'सुझावको सीधा मिलान',
            },
            evidence: 'Besucht unbedingt schon vor der Vertragsunterschrift einen gemeinsamen Kennenlernabend',
            explain: {
              en: 'Tobias explicitly advises attending a get-to-know-you evening before signing the rental contract.',
              ne: 'सम्झौतामा हस्ताक्षर गर्नुअघि नै परिचयात्मक साँझमा गएर घर र छिमेकी चिन्न तोबियास सल्लाह दिन्छन्।',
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
          prompt: 'Welcher Verein wird im ersten Artikel als Beispiel vorgestellt?',
          options: [
            { key: 'a', text: 'Ein Chorverein aus Lübeck.' },
            { key: 'b', text: 'Ein Traditions-Sportverein in Göttingen.' },
            { key: 'c', text: 'Ein Wanderclub in Bayern.' },
          ],
          answer: 'b',
        },
        documents: [
          {
            docType: 'article',
            header: 'Text 1: Junger Vorstand, frischer Wind – Wie Traditionsvereine überleben',
            subhead: 'Mitteldeutsche Rundschau · Gesellschaft & Ehrenamt',
            paragraphs: [
              {
                de: 'In tausenden deutschen Sport-, Musik- und Heimatvereinen klingeln derzeit die Alarmglocken: Wenn langjährige Vorsitzende nach zwanzig Jahren ihr Amt abgeben, findet sich oft niemand für die Nachfolge. Viele Berufstätige schrecken nicht vor dem Ehrenamt an sich zurück, sondern fürchten endlose Papierarbeit, starre Sitzungen und eine Verantwortung, die sie allein über Jahre bindet.',
                marks: [
                  ['findet sich oft niemand für die Nachfolge', 'clue'],
                  ['fürchten endlose Papierarbeit, starre Sitzungen und eine Verantwortung, die sie allein über Jahre bindet.', 'clue'],
                ],
              },
              {
                de: 'Dass es auch anders geht, zeigt der traditionsreiche Turnverein „Eintracht Göttingen“. Statt wie früher eine einzige Präsidentin für vier Jahre zu wählen, die für Finanzen, Hallenzeiten und Feste gleichzeitig geradestehen musste, teilte der Verein die Leitung auf ein fünfköpfiges Team auf, in dem jedes Mitglied nur einen klar begrenzten Bereich für zwei Jahre übernimmt.',
                marks: [
                  ['Turnverein „Eintracht Göttingen“', 'clue'],
                  ['teilte der Verein die Leitung auf ein fünfköpfiges Team auf, in dem jedes Mitglied nur einen klar begrenzten Bereich für zwei Jahre übernimmt.', 'answer'],
                ],
              },
              {
                de: 'Zusätzlich führte der Verein flexible „Projekt-Einsätze“ ein. Wer nicht jeden Dienstagabend am Vereinsleben teilnehmen kann, engagiert sich einfach gezielt bei einzelnen Aktionen – zum Beispiel zweimal im Jahr beim Sommerturnier an der Kuchentheke oder flexibel von zu Hause aus bei der Pflege der Webseite. So lassen sich Beruf, Familie und Ehrenamt entspannt verbinden.',
                marks: [
                  ['Wer nicht jeden Dienstagabend am Vereinsleben teilnehmen kann, engagiert sich einfach gezielt bei einzelnen Aktionen', 'answer'],
                  ['zweimal im Jahr beim Sommerturnier', 'clue'],
                ],
              },
              {
                de: 'Der Effekt ließ nicht lange auf sich warten: Obwohl die Mitgliedsbeiträge unverändert blieben und niemand im Vorstand Geld erhält, engagieren sich heute vierzehn junge Erwachsene unter dreißig aktiv im Verein. Die neue Jugendwartin erklärt den Erfolg schlicht: Junge Leute bleiben dort, wo ihre eigenen Vorschläge sofort ernst genommen und ohne monatelange Bürokratie ausprobiert werden.',
                marks: [
                  ['Obwohl die Mitgliedsbeiträge unverändert blieben und niemand im Vorstand Geld erhält', 'trap'],
                  ['wo ihre eigenen Vorschläge sofort ernst genommen und ohne monatelange Bürokratie ausprobiert werden.', 'answer'],
                ],
              },
            ],
          },
          {
            docType: 'article',
            header: 'Text 2: Eine Stunde Gartenarbeit gegen eine Stunde Nachhilfe – Die Rückkehr der Zeitbanken',
            subhead: 'Südwest-Kurier · Nachbarschaft & Alltag',
            paragraphs: [
              {
                de: 'Einen tropfenden Wasserhahn reparieren, einen schwierigen Behördenbrief übersetzen oder zwei Stunden auf den Nachbarshund aufpassen: Vieles, wofür man im Alltag Hilfe braucht, lässt sich wunderbar im eigenen Viertel lösen. Genau auf diese Idee setzen lokale Zeitbanken wie „Zeit-Tausch Neckarstadt“ in Mannheim, deren Mitgliederzahl sich in den letzten drei Jahren verdoppelt hat.',
                marks: [
                  ['Zeitbanken wie „Zeit-Tausch Neckarstadt“ in Mannheim', 'clue'],
                ],
              },
              {
                de: 'In einer Zeitbank fließt kein einziger Euro. Entscheidend ist das Prinzip der Gleichwertigkeit: Ob jemand einen Computer einrichtet, Fenster putzt, Englisch übt oder einen Kuchen backt – eine Stunde Hilfe bringt immer genau einen Zeitpunkt auf das persönliche Konto, ganz unabhängig von Beruf oder Ausbildung. Dieses Guthaben lässt sich später bei einem ganz anderen Mitglied wieder einlösen.',
                marks: [
                  ['eine Stunde Hilfe bringt immer genau einen Zeitpunkt auf das persönliche Konto, ganz unabhängig von Beruf oder Ausbildung.', 'answer'],
                ],
              },
              {
                de: 'Die Mischung der Generationen macht das Netzwerk besonders lebendig. Rentnerinnen mit kleiner Rente erhalten verlässliche Hilfe bei schweren handwerklichen Arbeiten, ohne teure Firmen bezahlen zu müssen. Gleichzeitig knüpfen neu zugezogene Studierende und junge Berufstätige auf diesem Weg erstaunlich schnell echte Kontakte im Viertel und fühlen sich schneller heimisch.',
                marks: [
                  ['Rentnerinnen mit kleiner Rente erhalten verlässliche Hilfe bei schweren handwerklichen Arbeiten', 'answer'],
                  ['neu zugezogene Studierende und junge Berufstätige auf diesem Weg erstaunlich schnell echte Kontakte im Viertel', 'answer'],
                ],
              },
              {
                de: 'Versicherungsschutz und eine einfache Buchungs-App funktionieren im Mannheimer Verein längst reibungslos. Die größte Hürde im Alltag ist laut Koordinatorin Katja Baumann überraschenderweise die Bescheidenheit vieler älterer Mitglieder: Sie helfen monatelang begeistert anderen, trauen sich aber kaum, selbst einmal eine Gegenleistung anzufragen, sodass riesige ungenutzte Zeitguthaben entstehen.',
                marks: [
                  ['Versicherungsschutz und eine einfache Buchungs-App funktionieren im Mannheimer Verein längst reibungslos.', 'trap'],
                  ['Sie helfen monatelang begeistert anderen, trauen sich aber kaum, selbst einmal eine Gegenleistung anzufragen', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 7,
            format: 'mc3',
            prompt: 'Was hat der Sportverein in Göttingen geändert, um wieder mehr Ehrenamtliche für den Vorstand zu finden?',
            options: [
              { key: 'a', label: 'a', text: 'Er bezahlt den Vorsitzenden nun eine monatliche Aufwandsentschädigung.' },
              { key: 'b', label: 'b', text: 'Er hat alle Feste und Hallenturniere für die nächsten vier Jahre gestrichen.' },
              { key: 'c', label: 'c', text: 'Er verteilt die Leitungsaufgaben auf ein Team mit kürzerer Amtszeit.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Struktur-Lösungs-Match',
              en: 'Structural-Solution Match',
              ne: 'संरचनात्मक समाधान मिलान',
            },
            evidence: 'teilte der Verein die Leitung auf ein fünfköpfiges Team auf, in dem jedes Mitglied nur einen klar begrenzten Bereich für zwei Jahre übernimmt.',
            explain: {
              en: 'Instead of one president serving four years for everything, five people split clearly defined areas for two years. Nobody on the board gets paid.',
              ne: 'एकै अध्यक्षले चार वर्ष सबै काम गर्नुको सट्टा पाँच जनाको टोलीले दुई वर्षका लागि स्पष्ट काम बाँडेका छन्। कसैलाई पैसा दिइँदैन।',
            },
          },
          {
            num: 8,
            format: 'mc3',
            prompt: 'Was ermöglicht das neue Modell der „Projekt-Einsätze“?',
            options: [
              { key: 'a', label: 'a', text: 'Man kann sich flexibel bei einzelnen Aktionen engagieren, ohne feste wöchentliche Pflicht.' },
              { key: 'b', label: 'b', text: 'Mitglieder dürfen jeden Dienstagabend kostenlos am Sporttraining teilnehmen.' },
              { key: 'c', label: 'c', text: 'Externe Firmen übernehmen gegen Bezahlung die Pflege der Vereinswebseite.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Detail-Verzerrungs-Falle',
              en: 'Detail-Twist Trap',
              ne: 'विवरण बङ्ग्याउने जाल',
            },
            evidence: 'Wer nicht jeden Dienstagabend am Vereinsleben teilnehmen kann, engagiert sich einfach gezielt bei einzelnen Aktionen',
            explain: {
              en: 'Project-based volunteering lets busy members help selectively at specific events or from home without committing to every Tuesday evening.',
              ne: 'हरेक मङ्गलबार आउन नसक्ने सदस्यले वार्षिक प्रतियोगिता वा घरैबाट वेबसाइट सम्हाल्नेजस्ता छानिएका काममा लचिलो रूपमा सघाउन सक्छन्।',
            },
          },
          {
            num: 9,
            format: 'mc3',
            prompt: 'Warum engagieren sich im Göttinger Verein plötzlich wieder mehr junge Erwachsene?',
            options: [
              { key: 'a', label: 'a', text: 'Weil für Mitglieder unter dreißig der Jahresbeitrag halbiert wurde.' },
              { key: 'b', label: 'b', text: 'Weil ihre eigenen Vorschläge schnell aufgegriffen und umgesetzt werden.' },
              { key: 'c', label: 'c', text: 'Weil der Verein eine feste Bezahlung für Jugendwarte eingeführt hat.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Obwohl-Falle',
              en: 'Although-Distractor Trap',
              ne: '"Obwohl" विरोधाभासको जाल',
            },
            evidence: 'wo ihre eigenen Vorschläge sofort ernst genommen und ohne monatelange Bürokratie ausprobiert werden.',
            explain: {
              en: 'Fees stayed the same and nobody gets paid ("Obwohl … unverändert blieben und niemand … Geld erhält"); young adults stay because their ideas are taken seriously right away.',
              ne: 'सदस्यता शुल्क घटेको छैन र तलब पनि छैन; आफ्ना प्रस्ताव तुरुन्तै स्वीकार गरी लागू गरिने भएकाले युवाहरू आकर्षित भएका हुन्।',
            },
          },
          {
            num: 10,
            format: 'mc3',
            prompt: 'Nach welchem Grundprinzip funktioniert die Zeitbank in Mannheim?',
            options: [
              { key: 'a', label: 'a', text: 'Handwerkliche Arbeit bringt doppelt so viele Punkte wie Nachhilfe oder Backen.' },
              { key: 'b', label: 'b', text: 'Jede geleistete Arbeitsstunde zählt genau gleich viel, egal welche Aufgabe man übernimmt.' },
              { key: 'c', label: 'c', text: 'Man muss seine Zeitpunkte immer bei derselben Person wieder einlösen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gleichwertigkeits-Match',
              en: 'Equal-Value Rule Match',
              ne: 'समान मूल्य नियम मिलान',
            },
            evidence: 'eine Stunde Hilfe bringt immer genau einen Zeitpunkt auf das persönliche Konto, ganz unabhängig von Beruf oder Ausbildung.',
            explain: {
              en: 'Every hour earns exactly one time credit regardless of job or skill, and you can redeem it with any other member.',
              ne: 'कुनै पनि पेसा वा सीप भए पनि एक घण्टा सहयोगको मूल्य सधैँ बराबर एक समय-अंक हुन्छ र त्यो अरू जुनसुकै सदस्यकहाँ साट्न मिल्छ।',
            },
          },
          {
            num: 11,
            format: 'mc3',
            prompt: 'Wer profitiert laut dem Artikel besonders stark von dem Zeitbank-Netzwerk?',
            options: [
              { key: 'a', label: 'a', text: 'Vor allem professionelle Handwerksbetriebe aus der Innenstadt.' },
              { key: 'b', label: 'b', text: 'Ausschließlich Familien mit eigenen großen Gärten.' },
              { key: 'c', label: 'c', text: 'Ältere Menschen mit geringer Rente sowie neu zugezogene junge Bewohner.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Zielgruppen-Match',
              en: 'Dual-Group Match',
              ne: 'दुवै लक्षित समूह मिलान',
            },
            evidence: 'Rentnerinnen mit kleiner Rente erhalten verlässliche Hilfe bei schweren handwerklichen Arbeiten ... neu zugezogene Studierende und junge Berufstätige auf diesem Weg erstaunlich schnell echte Kontakte im Viertel',
            explain: {
              en: 'The article specifically highlights retirees on small pensions who get reliable help and newly arrived students/young workers who make genuine local friends.',
              ne: 'लेखमा कम पेन्सन भएका वृद्धवृद्धाले भरपर्दो मद्दत पाउने र नयाँ आएका विद्यार्थी तथा युवाले छिट्टै छिमेकी चिन्ने कुरा विशेष रूपमा उल्लेख छ।',
            },
          },
          {
            num: 12,
            format: 'mc3',
            prompt: 'Welches Problem beobachtet die Koordinatorin im Alltag der Zeitbank am häufigsten?',
            options: [
              { key: 'a', label: 'a', text: 'Viele ältere Mitglieder helfen zwar gern, zögern aber, selbst um Hilfe zu bitten.' },
              { key: 'b', label: 'b', text: 'Die Buchungs-App ist für die meisten Mitglieder technisch zu kompliziert.' },
              { key: 'c', label: 'c', text: 'Der Verein hat noch keinen ausreichenden Versicherungsschutz für Einsätze.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Funktioniert-vs.-Hürde-Falle',
              en: 'Working-Feature vs. Hurdle Trap',
              ne: 'राम्रो पक्ष र समस्या साट्ने जाल',
            },
            evidence: 'Sie helfen monatelang begeistert anderen, trauen sich aber kaum, selbst einmal eine Gegenleistung anzufragen',
            explain: {
              en: 'Insurance and the booking app already work smoothly; the real hurdle is that modest older members keep giving hours without daring to ask for help in return.',
              ne: 'बीमा र एप त राम्ररी चलिरहेका छन्; मुख्य समस्या त धेरै ज्येष्ठ सदस्यले अरूलाई सघाए पनि आफैँ सहयोग माग्न लजाउनु हो।',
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
          prompt: 'Ihre Nachbarin sucht einen kostenlosen Bücherschrank im Viertel, in dem sie gelesene Romane einfach tauschen kann.',
          answer: 'd',
        },
        documents: [
          {
            docType: 'ads',
            header: 'Anzeigen a–j · Ehrenamt, Nachbarschaft & Generationen',
            cards: [
              {
                key: 'a',
                title: 'Reparatur-Treff Südstadt – Ehrenamtliche Tüftler gesucht',
                de: 'Sie reparieren gern Elektrogeräte, Lampen oder Fahrräder? Jeden ersten Samstag im Monat (10:00–14:00 Uhr) helfen wir Nachbarn dabei, defekte Alltagsgegenstände selbst wieder flottzumachen. Werkzeug ist vorhanden, ein Meisterbrief ist nicht nötig – Geduld und Freude am Erklären genügen!',
                marks: [
                  ['reparieren gern Elektrogeräte, Lampen oder Fahrräder', 'answer'],
                  ['Jeden ersten Samstag im Monat (10:00–14:00 Uhr)', 'answer'],
                  ['Meisterbrief ist nicht nötig', 'clue'],
                ],
              },
              {
                key: 'b',
                title: 'Projekt „Wohnen für Hilfe“ – Zimmer gegen Alltagshilfe',
                de: 'Du studierst neu in der Stadt und suchst ein ruhiges, günstiges Zimmer? Ältere Menschen mit großem Haus bieten Studierenden Wohnraum gegen monatliche Nebenkosten plus eine Stunde Alltagshilfe (Einkauf, Garten, Gesellschaft) pro Quadratmeter. Persönliches Kennenlerngespräch garantiert!',
                marks: [
                  ['Ältere Menschen mit großem Haus bieten Studierenden Wohnraum gegen monatliche Nebenkosten plus eine Stunde Alltagshilfe (Einkauf, Garten, Gesellschaft) pro Quadratmeter.', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Leseprojekt „Bücherbrücke“ – Paten für Grundschulkinder',
                de: 'Schenken Sie Freude am Lesen! Wir suchen geduldige Freiwillige, die einmal pro Woche dienstags oder donnerstags nachmittags (14:30–16:00 Uhr) an der Grundschule Nord gemeinsam mit Erst- bis Drittklässlern Bilderbücher und kleine Geschichten lesen. Kostenlose Einführung inklusive.',
                marks: [
                  ['dienstags oder donnerstags nachmittags (14:30–16:00 Uhr)', 'answer'],
                  ['gemeinsam mit Erst- bis Drittklässlern Bilderbücher und kleine Geschichten lesen.', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Offener Bücherschrank am Lindenplatz – Rund um die Uhr tauschen',
                de: 'Ausgelesene Romane, Krimis oder Kochbücher im Regal? Stellen Sie gut erhaltene Bücher jederzeit kostenlos in unseren wetterfesten Bücherschrank neben der Bäckerei am Lindenplatz und nehmen Sie direkt neuen Lesestoff mit – ganz ohne Ausweis.',
                marks: [
                  ['gut erhaltene Bücher jederzeit kostenlos in unseren wetterfesten Bücherschrank', 'clue'],
                ],
              },
              {
                key: 'e',
                title: 'Tafel Oststadt – Ehrenamtliche Fahrerinnen & Fahrer gesucht',
                de: 'Für unseren gekühlten Lieferwagen suchen wir zuverlässige Freiwillige mit gültigem Pkw-Führerschein (Klasse B). Sie holen dienstags oder freitags vormittags (8:00–11:30 Uhr) frische Lebensmittelspenden bei Supermärkten ab und bringen sie zur Ausgabestelle. Gemeinsames Frühstück im Team!',
                marks: [
                  ['mit gültigem Pkw-Führerschein (Klasse B)', 'answer'],
                  ['dienstags oder freitags vormittags (8:00–11:30 Uhr) frische Lebensmittelspenden bei Supermärkten ab', 'answer'],
                ],
              },
              {
                key: 'f',
                title: 'Zeitbank „Hand in Hand“ – Nachbarschaftshilfe ohne Geld',
                de: 'Eine Stunde Backen, Kochen oder Nähen gegen eine Stunde Mathe-Nachhilfe oder Computerhilfe! Bei unserer Zeitbank zählt jede Stunde gleich viel, ganz ohne Euro. Nächster offener Infoabend: jeden dritten Mittwoch um 18:30 Uhr im Café Miteinander.',
                marks: [
                  ['Eine Stunde Backen, Kochen oder Nähen gegen eine Stunde Mathe-Nachhilfe oder Computerhilfe!', 'answer'],
                  ['ganz ohne Euro.', 'clue'],
                ],
              },
              {
                key: 'g',
                title: 'Privat-Akademie KlickFit – Smartphone-Kurs für Senioren',
                de: 'Sicher tippen, Fotos schicken und Online-Banking verstehen! Unsere geduldigen Trainerinnen schulen Menschen ab 65 Jahren jeden Samstagvormittag (9:30–12:00 Uhr) in kleinen Gruppen. Kostenpflichtiges Monatsabo: 140 Euro Kursgebühr pro Monat.',
                marks: [
                  ['Menschen ab 65 Jahren jeden Samstagvormittag (9:30–12:00 Uhr)', 'trap'],
                  ['Kostenpflichtiges Monatsabo: 140 Euro Kursgebühr pro Monat.', 'trap'],
                ],
              },
              {
                key: 'h',
                title: 'Jugendzentrum West – Kostenloser Technik- & Smartphone-Treff',
                de: 'Apps ausprobieren, eigene Kurzvideos schneiden und Handys sicher einstellen! Unser offener Technik-Treff findet jeden Samstagvormittag (10:00–12:30 Uhr) kostenlos statt – ausdrücklich ausschließlich für Kinder und Jugendliche von 10 bis 16 Jahren.',
                marks: [
                  ['jeden Samstagvormittag (10:00–12:30 Uhr) kostenlos', 'trap'],
                  ['ausdrücklich ausschließlich für Kinder und Jugendliche von 10 bis 16 Jahren.', 'trap'],
                ],
              },
              {
                key: 'i',
                title: 'Stadtteil-Orchester „KlangBrücke“ – Generationen musizieren',
                de: 'Ob Gitarre, Flöte, Geige oder Trompete: Bei uns spielen Hobby-Musikerinnen und Musiker zwischen 14 und 80 Jahren gemeinsam leichte Klassik und Weltmusik. Proben jeden Donnerstag (18:30–20:30 Uhr) im Stadtteilhaus, Noten werden gestellt, Auftritte auf Sommerfesten.',
                marks: [
                  ['Ob Gitarre, Flöte, Geige oder Trompete', 'clue'],
                  ['zwischen 14 und 80 Jahren gemeinsam', 'answer'],
                  ['Proben jeden Donnerstag (18:30–20:30 Uhr)', 'answer'],
                ],
              },
              {
                key: 'j',
                title: 'Tierheim Stadtrand – Gassigeher für werktags vormittags',
                de: 'Sie möchten Hunde aus dem Tierheim ausführen? Nach einem dreimonatigen kostenpflichtigen Sachkundekurs (90 Euro) können Sie montags bis donnerstags zwischen 9:00 und 11:00 Uhr feste Spaziergänge übernehmen. Keine Wochenendtermine.',
                marks: [
                  ['dreimonatigen kostenpflichtigen Sachkundekurs (90 Euro)', 'trap'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 13,
            format: 'match',
            prompt: 'Eine Freundin hat unter der Woche nachmittags frei und möchte regelmäßig mit jungen Grundschulkindern gemeinsam Geschichten lesen.',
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
              de: 'Zeit-und-Aufgaben-Match',
              en: 'Time & Activity Match',
              ne: 'समय र गतिविधि मिलान',
            },
            evidence: 'dienstags oder donnerstags nachmittags (14:30–16:00 Uhr) an der Grundschule Nord gemeinsam mit Erst- bis Drittklässlern Bilderbücher und kleine Geschichten lesen.',
            explain: {
              en: 'Ad c matches every point: weekday afternoons (Tue/Thu), reading picture books and stories with 1st–3rd grade primary school children.',
              ne: 'विज्ञापन c मा सबै कुरा मिल्छ: हप्ताको दिन दिउँसो प्राथमिक कक्षाका साना बच्चासँग कथा र चित्रपुस्तक पढ्ने।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Ihr Onkel bastelt am Wochenende gern an kaputten Elektrogeräten und möchte sein praktisches Wissen ohne formale Prüfung an Nachbarn weitergeben.',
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
              de: 'Kriterien-Volltreffer',
              en: 'Full-Criteria Match',
              ne: 'सबै शर्त मिलान',
            },
            evidence: 'Sie reparieren gern Elektrogeräte, Lampen oder Fahrräder? Jeden ersten Samstag im Monat (10:00–14:00 Uhr) helfen wir Nachbarn dabei, defekte Alltagsgegenstände selbst wieder flottzumachen. Werkzeug ist vorhanden, ein Meisterbrief ist nicht nötig',
            explain: {
              en: 'Ad a looks for Saturday volunteer tinkerers to help neighbors fix electrical devices and explicitly requires no formal master certificate.',
              ne: 'विज्ञापन a ले शनिबार छिमेकीलाई विद्युतीय सामान मर्मत गर्न सिकाउने स्वयंसेवक खोजेको छ र कुनै औपचारिक प्रमाणपत्र चाहिँदैन।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Ihre Kollegin möchte ohne Geld ihre Koch- und Backhilfe gegen Mathe-Nachhilfe für ihren Sohn eintauschen.',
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
              de: 'Tausch-Match',
              en: 'Direct-Barter Match',
              ne: 'सीधा सीप साटासाट मिलान',
            },
            evidence: 'Eine Stunde Backen, Kochen oder Nähen gegen eine Stunde Mathe-Nachhilfe oder Computerhilfe! Bei unserer Zeitbank zählt jede Stunde gleich viel, ganz ohne Euro.',
            explain: {
              en: 'Ad f is a cashless time bank explicitly listing baking/cooking traded 1:1 for math tutoring without money.',
              ne: 'विज्ञापन f पैसा नलाग्ने टाइम-बैंक हो जसमा पकाउने-बेकिङ गर्ने कामको सट्टा गणित ट्युसन साट्न सकिने स्पष्ट लेखिएको छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Ihr 72-jähriger Großvater sucht am Samstagvormittag eine kostenlose Gruppe, in der er den Umgang mit seinem neuen Smartphone lernen kann.',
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
              en: 'Zero-Match Trap (g & h both fail)',
              ne: 'शून्य उत्तरको जाल (कुनै विज्ञापन मिल्दैन)',
            },
            evidence: 'Kostenpflichtiges Monatsabo: 140 Euro Kursgebühr pro Monat.',
            explain: {
              en: 'This is the mandatory "0" (no match)! Ad g offers Saturday-morning smartphone training for seniors, but charges 140 Euro/month; ad h is free on Saturday mornings, but strictly for ages 10–16.',
              ne: 'यही हो अनिवार्य "0" प्रश्न! विज्ञापन g मा शनिबार बिहान वृद्धवृद्धाका लागि स्मार्टफोन कक्षा भए पनि महिनामा १४० युरो शुल्क लाग्छ; अनि h निःशुल्क भए पनि १०–१६ वर्षका लागि मात्र हो।',
            },
          },
          {
            num: 17,
            format: 'match',
            prompt: 'Ihre 20-jährige Nichte fängt ein Studium an, sucht ein günstiges Zimmer bei einer älteren Person und hilft dafür gern beim Einkaufen und im Garten.',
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
              de: 'Wohnmodell-Match',
              en: 'Housing-Exchange Match',
              ne: 'आवास साटासाट मिलान',
            },
            evidence: 'Ältere Menschen mit großem Haus bieten Studierenden Wohnraum gegen monatliche Nebenkosten plus eine Stunde Alltagshilfe (Einkauf, Garten, Gesellschaft) pro Quadratmeter.',
            explain: {
              en: 'Ad b pairs students with seniors who offer a room for utilities plus everyday help such as shopping and gardening.',
              ne: 'विज्ञापन b मा ज्येष्ठ नागरिकको घरमा विद्यार्थीलाई सामान्य खर्च र किनमेल-बगैँचाको सहयोगबापत सस्तो कोठा मिल्ने व्यवस्था छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Ihr Nachbar ist im Ruhestand, besitzt einen Autoführerschein und möchte werktags vormittags ehrenamtlich Lebensmittelspenden transportieren.',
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
              de: 'Dreifach-Detail-Match',
              en: 'Three-Condition Match',
              ne: 'तीनवटै शर्त मिलान',
            },
            evidence: 'zuverlässige Freiwillige mit gültigem Pkw-Führerschein (Klasse B). Sie holen dienstags oder freitags vormittags (8:00–11:30 Uhr) frische Lebensmittelspenden bei Supermärkten ab',
            explain: {
              en: 'Ad e looks for volunteer drivers with a Class B car license to pick up food donations on Tuesday or Friday mornings.',
              ne: 'विज्ञापन e ले कार लाइसेन्स भएका स्वयंसेवकलाई मङ्गलबार वा शुक्रबार बिहान खाद्यदान ओसारपसार गर्न खोजेको छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Ihr Cousin spielt in seiner Freizeit Gitarre und sucht eine gemischte Gruppe mit jungen und älteren Menschen zum gemeinsamen Musizieren.',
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
              de: 'Generationen-Hobby-Match',
              en: 'Mixed-Age Hobby Match',
              ne: 'सबै पुस्ताको सङ्गीत समूह मिलान',
            },
            evidence: 'Ob Gitarre, Flöte, Geige oder Trompete: Bei uns spielen Hobby-Musikerinnen und Musiker zwischen 14 und 80 Jahren gemeinsam leichte Klassik und Weltmusik.',
            explain: {
              en: 'Ad i welcomes hobby guitarists (among other instruments) aged 14 to 80 to rehearse together every Thursday evening.',
              ne: 'विज्ञापन i मा १४ देखि ८० वर्षका गितारलगायत बाजा बजाउने सौखिनहरूले हरेक बिहीबार सँगै अभ्यास गर्ने समूह छ।',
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
          'In einer Wochenzeitung wird die Frage diskutiert: „Sollte nach der Schule ein verpflichtendes soziales Jahr für alle jungen Menschen in Deutschland eingeführt werden?“ Lesen Sie die sieben Leserbriefe (20 bis 26) und entscheiden Sie jeweils: Ist diese Person dafür? Wählen Sie „Ja“ oder „Nein“.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Ist Thomas für ein verpflichtendes soziales Jahr nach der Schule?',
          answer: 'Ja',
        },
        documents: [
          {
            docType: 'opinions',
            header: 'Leserbriefe: Verpflichtendes soziales Jahr für alle nach der Schule?',
            cards: [
              {
                key: '20',
                title: 'Birgit, 52, Hannover',
                de: 'Ich verstehe natürlich, dass viele Abiturienten sofort an die Hochschule möchten. Aber bei meinem eigenen Sohn habe ich gesehen, wie sehr ihn sein Jahr in einem Seniorenheim geprägt hat: Er hat Geduld, Teamgeist und Verantwortung gelernt, die kein Lehrbuch vermittelt. Deshalb halte ich ein verbindliches soziales Jahr nach der Schule für eine hervorragende Idee.',
                marks: [
                  ['dass viele Abiturienten sofort an die Hochschule möchten.', 'trap'],
                  ['halte ich ein verbindliches soziales Jahr nach der Schule für eine hervorragende Idee.', 'answer'],
                ],
              },
              {
                key: '21',
                title: 'Daniel, 19, Leipzig',
                de: 'Ich trainiere selbst zweimal pro Woche ehrenamtlich eine Kindermannschaft und liebe dieses Engagement wirklich. Gerade deshalb warne ich vor einer gesetzlichen Pflicht: Wer junge Menschen zum Dienst zwingt, zerstört den Geist der Freiwilligkeit und verzögert den Beginn einer Ausbildung um ein ganzes Jahr. Eine solche Pflicht lehne ich entschieden ab.',
                marks: [
                  ['trainiere selbst zweimal pro Woche ehrenamtlich eine Kindermannschaft und liebe dieses Engagement wirklich.', 'trap'],
                  ['Eine solche Pflicht lehne ich entschieden ab.', 'answer'],
                ],
              },
              {
                key: '22',
                title: 'Lakshmi Shrestha, 21, Dresden',
                de: 'Freiwilliges Engagement im Stadtteil finde ich wunderbar und habe selbst im Mehrgenerationenhaus tolle Menschen kennengelernt. Trotzdem darf man nicht vergessen, dass viele junge Erwachsene aus Familien mit wenig Geld bald eigenes Einkommen brauchen und sich ein Pflichtjahr für ein winziges Taschengeld nicht leisten können. Besser wäre es, freiwillige Stellen fair zu bezahlen, statt alle Jugendlichen zu verpflichten.',
                marks: [
                  ['Freiwilliges Engagement im Stadtteil finde ich wunderbar', 'trap'],
                  ['Besser wäre es, freiwillige Stellen fair zu bezahlen, statt alle Jugendlichen zu verpflichten.', 'answer'],
                ],
              },
              {
                key: '23',
                title: 'Heinrich, 68, Nürnberg',
                de: 'In meiner Nachbarschaft kennen viele junge Leute kaum noch jemanden über siebzig, und ältere Menschen ziehen sich immer weiter zurück. Wenn jeder nach der Schule zwölf Monate im sozialen, kulturellen oder ökologischen Bereich anpackt, wachsen die Generationen wieder zusammen. Aus meiner Sicht brauchen wir diese gemeinsame Verpflichtung dringend.',
                marks: [
                  ['wachsen die Generationen wieder zusammen.', 'clue'],
                  ['Aus meiner Sicht brauchen wir diese gemeinsame Verpflichtung dringend.', 'answer'],
                ],
              },
              {
                key: '24',
                title: 'Samira, 31, Köln',
                de: 'Als Erzieherin in einer großen Kita freue ich mich über jeden motivierten Praktikanten. Doch wer nur kommt, weil der Staat es vorschreibt, braucht in den ersten Monaten enorm viel Betreuung und hilft gegen den Fachkräftemangel überhaupt nicht. Eine Pflicht bringt unseren Einrichtungen keine echte Entlastung – deshalb bin ich klar dagegen.',
                marks: [
                  ['freue ich mich über jeden motivierten Praktikanten.', 'trap'],
                  ['Eine Pflicht bringt unseren Einrichtungen keine echte Entlastung – deshalb bin ich klar dagegen.', 'answer'],
                ],
              },
              {
                key: '25',
                title: 'Lukas, 24, Freiburg',
                de: 'Mit achtzehn fand ich den Gedanken an ein soziales Jahr erst einmal lästig und wollte keine Zeit verlieren. Im Rückblick merke ich aber, wie gut mir eine feste Orientierungsphase nach der Schule getan hätte, statt planlos ein Studium abzubrechen. Heute bin ich überzeugt, dass ein verpflichtendes Jahr allen jungen Menschen eine wertvolle Orientierungszeit schenken würde.',
                marks: [
                  ['fand ich den Gedanken an ein soziales Jahr erst einmal lästig', 'trap'],
                  ['Heute bin ich überzeugt, dass ein verpflichtendes Jahr allen jungen Menschen eine wertvolle Orientierungszeit schenken würde.', 'answer'],
                ],
              },
              {
                key: '26',
                title: 'Petra, 47, Kiel',
                de: 'Unsere Freiwillige Feuerwehr und die Sportvereine im Ort leben davon, dass Bürger früh Verantwortung übernehmen. Niemand sollte in einen einzigen Beruf gedrängt werden, aber solange jede und jeder zwischen sozialen, ökologischen und kulturellen Bereichen frei wählen kann, unterstütze ich ein verpflichtendes Jahr nach der Schule voll und ganz.',
                marks: [
                  ['Niemand sollte in einen einzigen Beruf gedrängt werden', 'trap'],
                  ['unterstütze ich ein verpflichtendes Jahr nach der Schule voll und ganz.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 20,
            format: 'jn',
            prompt: 'Ist Birgit für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Verständnis-dann-Zustimmung',
              en: 'Concession-Then-Yes Stance',
              ne: 'पहिले समझदारी अनि समर्थन',
            },
            evidence: 'Deshalb halte ich ein verbindliches soziales Jahr nach der Schule für eine hervorragende Idee.',
            explain: {
              en: 'Birgit acknowledges teens want to start university quickly, then points to her son’s growth and calls a mandatory year an excellent idea ("hervorragende Idee").',
              ne: 'बिर्गिटले सुरुमा युवाको हतार बुझ्छिन्, तर छोराको सकारात्मक अनुभव सुनाउँदै बाध्यकारी सामाजिक वर्षलाई उत्कृष्ट विचार भनी समर्थन गर्छिन्।',
            },
          },
          {
            num: 21,
            format: 'jn',
            prompt: 'Ist Daniel für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Ehrenamt-Lob-vs.-Pflicht-Ablehnung',
              en: 'Pro-Volunteering vs. Anti-Mandate Trap',
              ne: 'स्वयंसेवाको प्रशंसा तर बाध्यता अस्वीकार',
            },
            evidence: 'Eine solche Pflicht lehne ich entschieden ab.',
            explain: {
              en: 'Watch the trap: Daniel loves volunteering himself, yet firmly rejects making it compulsory ("lehne ich entschieden ab").',
              ne: 'ध्यान दिनुहोस्: डेनियल आफैँ स्वयंसेवा गर्न मन पराउँछन्, तर कानुनी बाध्यतालाई कडा अस्वीकार ("entschieden ab") गर्छन्।',
            },
          },
          {
            num: 22,
            format: 'jn',
            prompt: 'Ist Lakshmi für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Besser-statt-Ablehnung',
              en: 'Alternative-Instead-of-Mandate Trap',
              ne: 'बाध्यताको सट्टा विकल्प रोज्ने अस्वीकार',
            },
            evidence: 'Besser wäre es, freiwillige Stellen fair zu bezahlen, statt alle Jugendlichen zu verpflichten.',
            explain: {
              en: 'Lakshmi praises voluntary neighborhood work, then argues for paying voluntary roles fairly instead of forcing everyone ("statt alle Jugendlichen zu verpflichten").',
              ne: 'लक्ष्मीले स्वयंसेवा राम्रो भए पनि सबै युवालाई बाध्य पार्नुको सट्टा स्वेच्छिक पदमा उचित पारिश्रमिक दिनुपर्छ भनी अस्वीकार गर्छिन्।',
            },
          },
          {
            num: 23,
            format: 'jn',
            prompt: 'Ist Heinrich für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Klare-Zustimmung',
              en: 'Clear-Yes Stance',
              ne: 'स्पष्ट समर्थन',
            },
            evidence: 'Aus meiner Sicht brauchen wir diese gemeinsame Verpflichtung dringend.',
            explain: {
              en: 'Heinrich believes a shared mandatory year will reunite generations and says society urgently needs it ("brauchen wir … dringend").',
              ne: 'पुस्ताहरू फेरि नजिकिन यो साझा बाध्यता अत्यन्तै चाहिन्छ भनेर हाइनरिखले स्पष्ट समर्थन गर्छन्।',
            },
          },
          {
            num: 24,
            format: 'jn',
            prompt: 'Ist Samira für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Nein',
            trapTag: {
              de: 'Praxis-Ablehnung',
              en: 'Workplace-Reality Rejection',
              ne: 'व्यावहारिक अनुभवबाट अस्वीकार',
            },
            evidence: 'Eine Pflicht bringt unseren Einrichtungen keine echte Entlastung – deshalb bin ich klar dagegen.',
            explain: {
              en: 'Samira welcomes motivated interns, but says reluctant compulsory helpers create extra supervision work and clearly opposes the mandate ("klar dagegen").',
              ne: 'इच्छुक प्रशिक्षार्थीलाई स्वागत गरे पनि बाध्यकारी वर्षले संस्थाको भार घटाउँदैन भन्दै समिरा स्पष्ट विरोध ("klar dagegen") गर्छिन्।',
            },
          },
          {
            num: 25,
            format: 'jn',
            prompt: 'Ist Lukas für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Früher-vs.-Heute-Meinung-Falle',
              en: 'Past vs. Current Opinion Trap',
              ne: 'पहिलेको र आजको विचार साट्ने जाल',
            },
            evidence: 'Heute bin ich überzeugt, dass ein verpflichtendes Jahr allen jungen Menschen eine wertvolle Orientierungszeit schenken würde.',
            explain: {
              en: 'Don’t get trapped by sentence one! At 18 Lukas disliked the idea, but today ("Heute bin ich überzeugt") he strongly supports a mandatory orientation year.',
              ne: 'पहिलो वाक्यमा नझुक्किनुहोस्! १८ वर्षमा झन्झट लागे पनि आज ("Heute bin ich überzeugt") लुकास यो बाध्यकारी वर्षको समर्थनमा छन्।',
            },
          },
          {
            num: 26,
            format: 'jn',
            prompt: 'Ist Petra für ein verpflichtendes soziales Jahr nach der Schule?',
            options: [
              { key: 'Ja', label: 'Ja', text: '' },
              { key: 'Nein', label: 'Nein', text: '' },
            ],
            answer: 'Ja',
            trapTag: {
              de: 'Bedingte-Zustimmung',
              en: 'Choice-Based Support',
              ne: 'क्षेत्र छनोटसहितको समर्थन',
            },
            evidence: 'solange jede und jeder zwischen sozialen, ökologischen und kulturellen Bereichen frei wählen kann, unterstütze ich ein verpflichtendes Jahr nach der Schule voll und ganz.',
            explain: {
              en: 'With free choice among social, ecological, and cultural fields, Petra fully backs ("unterstütze ich … voll und ganz") a mandatory year after school.',
              ne: 'सामाजिक, वातावरणीय र सांस्कृतिक क्षेत्रमध्ये रोज्न पाए पेट्राले बाध्यकारी वर्षलाई पूरै समर्थन ("voll und ganz") गर्छिन्।',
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
          'Lesen Sie die folgende Hausordnung eines Stadtteilzentrums. Wählen Sie bei den Aufgaben 27 bis 30 jeweils die richtige Lösung (a, b oder c).',
        documents: [
          {
            docType: 'rules',
            header: 'Hausordnung & Nutzungsregeln – Stadtteilzentrum „Alte Weberei“',
            subhead: 'Bürgerverein Alte Weberei · Gültig für alle Gruppen, Gäste und Ehrenamtlichen',
            paragraphs: [
              {
                de: '1. Öffnungszeiten und Zutritt: Das Stadtteilzentrum ist von Montag bis Samstag zwischen 9:00 und 21:00 Uhr geöffnet; sonntags öffnet das Haus ausschließlich für vorher angemeldete Stadtteilveranstaltungen. Eingetragene ehrenamtliche Gruppen mit eigenem Schlüsselchip dürfen ihre Treffen bis spätestens 22:00 Uhr fortsetzen, sofern danach das Hoftor verschlossen und alle Lichter ausgeschaltet werden.',
                marks: [
                  ['sonntags öffnet das Haus ausschließlich für vorher angemeldete Stadtteilveranstaltungen', 'clue'],
                  ['Treffen bis spätestens 22:00 Uhr fortsetzen', 'clue'],
                ],
              },
              {
                de: '2. Raumreservierung und Gebühren: Gemeinnützige Nachbarschaftsgruppen, offene Sprachcafés und kostenlose Lernkreise nutzen unsere Seminarräume gebührenfrei, wenn sie den Raum mindestens sieben Tage vorher schriftlich im Hausbüro reservieren. Für private Familienfeiern oder kostenpflichtige Kurse erheben wir hingegen eine feste Nutzungspauschale sowie eine Kaution von 100 Euro.',
                marks: [
                  ['Gemeinnützige Nachbarschaftsgruppen, offene Sprachcafés und kostenlose Lernkreise nutzen unsere Seminarräume gebührenfrei, wenn sie den Raum mindestens sieben Tage vorher schriftlich im Hausbüro reservieren.', 'answer'],
                  ['Für private Familienfeiern oder kostenpflichtige Kurse erheben wir hingegen eine feste Nutzungspauschale', 'trap'],
                ],
              },
              {
                de: '3. Gemeinschaftsküche und Kühlschrank: Alle Besucherinnen und Besucher dürfen sich in der Küche im Erdgeschoss mitgebrachtes Essen aufwärmen oder Kaffee kochen. Das benutzte Geschirr muss vor dem Verlassen des Raums kurz abgespült und direkt in die Spülmaschine eingeräumt werden. Lebensmittel im Gemeinschaftskühlschrank müssen mit Namen und Datum beschriftet sein – unbeschriftete Reste werden jeden Freitag um 18:00 Uhr entsorgt.',
                marks: [
                  ['vor dem Verlassen des Raums kurz abgespült und direkt in die Spülmaschine eingeräumt werden.', 'trap'],
                  ['unbeschriftete Reste werden jeden Freitag um 18:00 Uhr entsorgt.', 'answer'],
                ],
              },
              {
                de: '4. Reparatur-Werkstatt und Geräteverleih: Elektrowerkzeuge wie Bohrmaschinen oder Stichsägen dürfen erst nach einer kurzen Sicherheitseinweisung durch eine Werkstattleitung benutzt werden. Werkzeuge für Arbeiten direkt im Haus stehen allen Gästen offen; die Ausleihe von Werkzeugen über Nacht für zu Hause ist jedoch ausschließlich eingetragenen Mitgliedern des Bürgervereins vorbehalten.',
                marks: [
                  ['erst nach einer kurzen Sicherheitseinweisung durch eine Werkstattleitung benutzt werden.', 'trap'],
                  ['die Ausleihe von Werkzeugen über Nacht für zu Hause ist jedoch ausschließlich eingetragenen Mitgliedern des Bürgervereins vorbehalten.', 'answer'],
                ],
              },
              {
                de: '5. Rücksichtnahme, Kinder und Aufsicht: Aus Rücksicht auf die Bewohnerinnen und Bewohner der Mietwohnungen in den oberen Stockwerken gilt ab 20:00 Uhr im Innenhof strikte Nachtruhe. Kinder sind in unserem Haus jederzeit herzlich willkommen, doch die Aufsichtspflicht liegt während des gesamten Besuchs allein bei den Eltern oder Begleitpersonen – die Mitarbeitenden des offenen Cafés übernehmen keine Kinderbetreuung.',
                marks: [
                  ['ab 20:00 Uhr im Innenhof strikte Nachtruhe.', 'trap'],
                  ['die Aufsichtspflicht liegt während des gesamten Besuchs allein bei den Eltern oder Begleitpersonen – die Mitarbeitenden des offenen Cafés übernehmen keine Kinderbetreuung.', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 27,
            format: 'mc3',
            prompt: 'Wann darf eine Gruppe einen Seminarraum im Stadtteilzentrum kostenlos nutzen?',
            options: [
              { key: 'a', label: 'a', text: 'Bei jeder privaten Geburtstagsfeier, wenn sie 100 Euro Kaution hinterlegt.' },
              { key: 'b', label: 'b', text: 'Spontan am selben Tag, solange gerade kein anderer Kurs läuft.' },
              { key: 'c', label: 'c', text: 'Wenn es eine gemeinnützige Nachbarschaftsgruppe ist, die mindestens eine Woche vorher bucht.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Doppelbedingungs-Falle',
              en: 'Dual-Condition Trap',
              ne: 'दोहोरो शर्तको जाल',
            },
            evidence: 'Gemeinnützige Nachbarschaftsgruppen, offene Sprachcafés und kostenlose Lernkreise nutzen unsere Seminarräume gebührenfrei, wenn sie den Raum mindestens sieben Tage vorher schriftlich im Hausbüro reservieren.',
            explain: {
              en: 'Free room use requires both a non-profit neighborhood group (not private parties) and written reservation at least seven days ("eine Woche") ahead.',
              ne: 'निःशुल्क कोठा पाउन दुवै शर्त पूरा हुनुपर्छ: गैरनाफामूलक छिमेकी समूह हुनुपर्छ र कम्तीमा सात दिनअघि लिखित बुकिङ गर्नुपर्छ।',
            },
          },
          {
            num: 28,
            format: 'mc3',
            prompt: 'Was passiert mit Lebensmitteln im Gemeinschaftskühlschrank ohne Namen und Datum?',
            options: [
              { key: 'a', label: 'a', text: 'Sie werden jeden Freitag um 18:00 Uhr weggeworfen.' },
              { key: 'b', label: 'b', text: 'Sie werden automatisch im offenen Café an Gäste verschenkt.' },
              { key: 'c', label: 'c', text: 'Das Küchenpersonal bewahrt sie noch eine Woche im Gefrierfach auf.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Frist-und-Folge-Match',
              en: 'Exact-Rule Match (entsorgt = weggeworfen)',
              ne: 'समानार्थी नियम मिलान (entsorgt = weggeworfen)',
            },
            evidence: 'unbeschriftete Reste werden jeden Freitag um 18:00 Uhr entsorgt.',
            explain: {
              en: 'Section 3 clearly states that unlabeled food leftovers ("unbeschriftete Reste") are thrown away ("entsorgt") every Friday at 18:00.',
              ne: 'खण्ड ३ अनुसार नाम र मिति नलेखिएका खानेकुरा हरेक शुक्रबार बेलुका ६ बजे फालिन्छन् ("entsorgt")।',
            },
          },
          {
            num: 29,
            format: 'mc3',
            prompt: 'Wer darf Werkzeuge aus der Reparatur-Werkstatt über Nacht mit nach Hause nehmen?',
            options: [
              { key: 'a', label: 'a', text: 'Alle Besucherinnen und Besucher nach einer kurzen Sicherheitseinweisung.' },
              { key: 'b', label: 'b', text: 'Ausschließlich eingetragene Mitglieder des Bürgervereins.' },
              { key: 'c', label: 'c', text: 'Niemand, da kein einziges Werkzeug das Haus verlassen darf.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Vor-Ort-vs.-Ausleihe-Falle',
              en: 'On-Site vs. Overnight-Loan Trap',
              ne: 'त्यहीँ चलाउने र घर लैजाने नियमको जाल',
            },
            evidence: 'die Ausleihe von Werkzeugen über Nacht für zu Hause ist jedoch ausschließlich eingetragenen Mitgliedern des Bürgervereins vorbehalten.',
            explain: {
              en: 'All guests may use tools on site (after a safety briefing for power tools), but borrowing tools overnight for home use is exclusively for registered club members.',
              ne: 'त्यहीँ चलाउन सबै पाहुनाले पाउँछन्, तर रातभर घर लैजान भने नागरिक संस्थाका दर्ता भएका सदस्यले मात्र पाउँछन्।',
            },
          },
          {
            num: 30,
            format: 'mc3',
            prompt: 'Was gilt für Kinder, die mit ihren Eltern das offene Café besuchen?',
            options: [
              { key: 'a', label: 'a', text: 'Sie dürfen erst ab 20:00 Uhr im Innenhof spielen.' },
              { key: 'b', label: 'b', text: 'Die Café-Mitarbeitenden betreuen die Kinder, während die Eltern Kurse besuchen.' },
              { key: 'c', label: 'c', text: 'Die Eltern selbst bleiben während des gesamten Aufenthalts für ihre Kinder verantwortlich.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Aufsichtspflicht-Falle',
              en: 'Supervision-Rule Match',
              ne: 'हेरचाह जिम्मेवारीको मिलान',
            },
            evidence: 'die Aufsichtspflicht liegt während des gesamten Besuchs allein bei den Eltern oder Begleitpersonen – die Mitarbeitenden des offenen Cafés übernehmen keine Kinderbetreuung.',
            explain: {
              en: 'Section 5 makes clear that parents or accompanying adults bear sole supervision responsibility throughout the visit; café staff do not provide childcare.',
              ne: 'खण्ड ५ अनुसार पूरै भ्रमणभरि बच्चाको रेखदेख गर्ने जिम्मेवारी आमाबुबा वा अभिभावककै हुन्छ; क्याफे कर्मचारीले बालहेरचाह गर्दैनन्।',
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
          'Sie haben vor Kurzem angefangen, sich ehrenamtlich in einem Mehrgenerationenhaus in Ihrem Stadtteil zu engagieren. Schreiben Sie Ihrer Freundin Jana eine E-Mail (circa 80 Wörter) und gehen Sie auf alle drei Punkte ein:',
        bullets: [
          {
            de: 'Beschreiben Sie, welche Aufgaben Sie im Mehrgenerationenhaus übernehmen.',
            en: 'Describe what tasks you take on at the multigenerational community center.',
            ne: 'बहुपुस्ते सामुदायिक घर (Mehrgenerationenhaus) मा तपाईंले के-के काम गर्नुहुन्छ वर्णन गर्नुहोस्।',
          },
          {
            de: 'Begründen Sie, warum Ihnen diese ehrenamtliche Arbeit so viel Freude macht.',
            en: 'Explain why you enjoy this volunteer work so much.',
            ne: 'यो स्वयंसेवाको काम तपाईंलाई किन यति रमाइलो लाग्छ कारण दिनुहोस्।',
          },
          {
            de: 'Laden Sie Jana zum offenen Café nächste Woche ins Mehrgenerationenhaus ein.',
            en: 'Invite Jana to next week’s open café at the community center.',
            ne: 'जानालाई अर्को हप्ताको खुला क्याफेमा आउन निम्तो दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets answered clearly, warm du-greeting and closing, ~80 words (under 40 words = 0 points).',
            ne: 'तीनै बुँदा स्पष्ट पूरा, साथीलाई मिल्ने सुरुवात र अन्त्य, करिब ८० शब्द (४० शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Clear paragraph breaks and smooth B1 links (dass, obwohl, weil, dann).',
            ne: 'स्पष्ट अनुच्छेद र स्वाभाविक B1 जोड्ने शब्द (dass, obwohl, weil, dann) को प्रयोग।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Topic-specific words (ehrenamtlich, Mehrgenerationenhaus, Hausaufgaben, Seniorinnen, offenes Café) instead of repeating "gut".',
            ne: '"gut" दोहोर्‍याउनुको सट्टा विषयसँग मिल्ने शब्द (ehrenamtlich, Mehrgenerationenhaus, Hausaufgaben, Seniorinnen)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Correct verb-final word order in Nebensätze and polite Konjunktiv II invitation ("Hättest du … Lust").',
            ne: 'सहायक वाक्यको अन्त्यमा क्रिया र विनम्र Konjunktiv II निम्तो ("Hättest du … Lust")।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Liebe Jana,

ich wollte dir erzählen, dass ich seit drei Wochen ehrenamtlich im Mehrgenerationenhaus um die Ecke helfe! Jeden Donnerstagnachmittag unterstütze ich dort Grundschulkinder bei den Hausaufgaben und zeige Seniorinnen, wie sie Fotos oder Fahrpläne auf dem Smartphone nutzen.

Obwohl ich nach der Arbeit oft müde bin, macht mir das Ehrenamt riesigen Spaß, weil alle so dankbar sind und Jung und Alt herzlich miteinander umgehen.

Hättest du nächsten Mittwoch ab 16 Uhr Lust, mich dort im offenen Café zu besuchen? Dann zeige ich dir alles!

Liebe Grüße
Lakshmi`,
          marks: [
            ['Liebe Jana,', 'clue'],
            ['unterstütze ich dort Grundschulkinder bei den Hausaufgaben und zeige Seniorinnen, wie sie Fotos oder Fahrpläne auf dem Smartphone nutzen.', 'answer'],
            ['Obwohl ich nach der Arbeit oft müde bin, macht mir das Ehrenamt riesigen Spaß, weil alle so dankbar sind', 'answer'],
            ['Hättest du nächsten Mittwoch ab 16 Uhr Lust, mich dort im offenen Café zu besuchen?', 'answer'],
            ['Liebe Grüße', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 88 words: covers every bullet with vivid details, stays in warm du-register, nails verb-final clauses ("dass", "wie", "Obwohl", "weil"), and gives a concrete day and time for next week’s open café.',
            ne: '८८ शब्दमा पूरा ४०/४० अंक: तीनै बुँदा स्पष्ट विवरणसहित पूरा छन्, साथीको न्यानो शैली मिलेको छ, "dass", "wie", "Obwohl", "weil" को क्रिया स्थान शुद्ध छ अनि अर्को हप्ताको खुला क्याफेको मिति र समय स्पष्ट छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo Jana,

wie geht es dir? Ich mache seit drei Wochen ein Ehrenamt in einem Haus in meiner Straße und es ist dort wirklich sehr schön. Die Menschen sind sehr nett und ich helfe immer gern, weil die Arbeit macht mir großen Spaß.

Kommst du mich bald mal besuchen? Ich möchte dir das Haus gern zeigen.

Viele Grüße
Lakshmi`,
          marks: [
            ['ein Ehrenamt in einem Haus in meiner Straße und es ist dort wirklich sehr schön.', 'trap'],
            ['weil die Arbeit macht mir großen Spaß.', 'trap'],
            ['Kommst du mich bald mal besuchen?', 'clue'],
          ],
          why: {
            en: 'Drops to 26/40 (59 words): never explains what tasks she actually does (bullet 1 missing), repeats basic A1 adjectives ("sehr schön", "sehr nett"), puts the verb in position 2 after "weil", and forgets to invite Jana specifically to next week’s open café.',
            ne: 'के-के काम गर्छिन् भन्ने खुलाइएको छैन, "sehr schön / sehr nett" जस्ता सरल शब्द दोहोरिएका छन्, "weil die Arbeit macht" मा क्रियाको क्रम गलत छ र अर्को हप्ताको खुला क्याफेको निम्तो छुटेको छ।',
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
          'In einem Online-Jugendforum diskutieren Leserinnen und Leser das Thema „Freiwilliges Soziales Jahr nach der Schule – sinnvoll oder verlorene Zeit?“. Sie lesen folgenden Beitrag von Kai: „Nach dem Abitur sollte man sofort studieren oder eine Ausbildung anfangen. Ein Freiwilliges Soziales Jahr kostet nur ein ganzes Jahr Lebenszeit und bringt kaum Geld.“ Schreiben Sie nun Ihre eigene Meinung ins Forum (circa 80 Wörter):',
        bullets: [
          {
            de: 'Gehen Sie kurz auf Kais Aussage ein.',
            en: 'Briefly respond to Kai’s post.',
            ne: 'काईको भनाइमा छोटो प्रतिक्रिया दिनुहोस्।',
          },
          {
            de: 'Sagen Sie klar Ihre eigene Meinung zum Freiwilligen Sozialen Jahr.',
            en: 'State your own clear opinion on doing a Voluntary Social Year.',
            ne: 'स्वेच्छिक सामाजिक वर्षबारे आफ्नो स्पष्ट विचार राख्नुहोस्।',
          },
          {
            de: 'Nennen Sie ein konkretes Beispiel oder einen Vorschlag, wie junge Menschen davon profitieren können.',
            en: 'Give a concrete example or suggestion showing how young people can benefit from it.',
            ne: 'युवाहरूले यसबाट कसरी फाइदा लिन सक्छन् एउटा ठोस उदाहरण वा सुझाव दिनुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'Direct response to Kai, clear personal stance, concrete example/suggestion, ~80 words, no email salutation.',
            ne: 'काईको कुरामा सीधा प्रतिक्रिया, स्पष्ट मत, ठोस उदाहरण/सुझाव र करिब ८० शब्द (चिठीको सुरुवात चाहिँदैन)।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Balanced contrast and smooth B1 links (zwar … Trotzdem, Meiner Meinung nach, Wenn … zum Beispiel).',
            ne: '"zwar … Trotzdem", "Meiner Meinung nach", "Wenn … zum Beispiel" बाट सुसंगत तर्क।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Clear B1 topic vocabulary (Taschengeld, Verantwortung übernehmen, Orientierung, Studienabbruch).',
            ne: 'विषयसँग मिल्ने B1 शब्दावली (Taschengeld, Verantwortung übernehmen, Orientierung, Studienabbruch)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate verb-final clauses ("dass", "weil", "wenn", "welche") and clean modal verbs.',
            ne: 'शुद्ध सहायक वाक्य ("dass", "weil", "wenn", "welche") र सही क्रिया स्थान।',
          },
        ],
        model100: {
          score: '40 / 40',
          text: `Kai hat zwar recht, dass man in einem Freiwilligen Sozialen Jahr nur ein kleines Taschengeld bekommt und ein Jahr später mit dem Studium beginnt. Trotzdem halte ich diese Zeit keineswegs für verloren.

Meiner Meinung nach ist ein soziales Jahr nach der Schule sehr sinnvoll, weil junge Menschen selbstständiger werden, Verantwortung übernehmen und den echten Berufsalltag kennenlernen.

Wenn jemand zum Beispiel zwölf Monate in einem Mehrgenerationenhaus oder einer Kita mithilft, entdeckt man schnell eigene Stärken und vermeidet später oft einen Studienabbruch. Wichtig ist nur, dass der Staat das Taschengeld fair erhöht.`,
          marks: [
            ['Kai hat zwar recht, dass', 'answer'],
            ['Meiner Meinung nach ist ein soziales Jahr nach der Schule sehr sinnvoll, weil junge Menschen selbstständiger werden', 'answer'],
            ['Wenn jemand zum Beispiel zwölf Monate in einem Mehrgenerationenhaus oder einer Kita mithilft, entdeckt man schnell eigene Stärken', 'answer'],
            ['dass der Staat das Taschengeld fair erhöht.', 'clue'],
          ],
          why: {
            en: 'Full 40/40 in 90 words: engages Kai directly with "zwar … Trotzdem", states a firm personal opinion with strong reasons, gives a concrete community-house/Kita example plus a fair-pay suggestion, and uses natural B1 syntax without letter greetings.',
            ne: '९० शब्दमा पूरा ४०/४० अंक: काईको भनाइमा "zwar … Trotzdem" बाट सीधा प्रतिक्रिया, बलियो तर्कसहितको स्पष्ट मत, बहुपुस्ते घर/किटाको ठोस उदाहरण र भत्ता बढाउने सुझाव अनि शुद्ध B1 वाक्य संरचना छ।',
          },
        },
        model65: {
          score: '26 / 40',
          text: `Hallo zusammen,

ich habe den Artikel gelesen und finde das Thema sehr interessant für junge Leute heute. Viele Menschen wollen schnell Geld verdienen und eine gute Arbeit finden. Aber anderen Menschen helfen ist auch eine sehr gute Sache für die Gesellschaft. Deshalb finde ich ein soziales Jahr meistens gut, wenn man dafür Zeit hat.

Mit freundlichen Grüßen`,
          marks: [
            ['Hallo zusammen,', 'trap'],
            ['anderen Menschen helfen ist auch eine sehr gute Sache', 'trap'],
            ['finde ich ein soziales Jahr meistens gut', 'clue'],
            ['Mit freundlichen Grüßen', 'trap'],
          ],
          why: {
            en: 'Drops to 26/40 (57 words): never refers to Kai or his specific claim about lost time and low pay, adds inappropriate email greeting/closing to a forum post, uses repetitive vague phrases ("sehr gute Sache"), and gives no concrete example or suggestion.',
            ne: 'काईको नाम र समय/पैसासम्बन्धी तर्कमा प्रतिक्रिया छैन, फोरममा नमिल्ने चिठीको सुरुवात-अन्त्य राखिएको छ र कुनै ठोस उदाहरण वा सुझाव छैन।',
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
          'Sie geben jeden Samstag ehrenamtlich Nachhilfe für Schülerinnen und Schüler im Bürgerzentrum West. Leider haben Sie plötzlich hohes Fieber bekommen und können die Schicht am kommenden Samstag nicht übernehmen. Schreiben Sie der Koordinatorin Frau Richter eine kurze formelle E-Mail (circa 40 Wörter):',
        bullets: [
          {
            de: 'Entschuldigen Sie sich höflich und nennen Sie den Grund für Ihre kurzfristige Absage.',
            en: 'Apologize politely and state the reason for canceling at short notice.',
            ne: 'शिष्ट माफी मागेर आकस्मिक रूपमा आउन नसक्ने कारण बताउनुहोस्।',
          },
          {
            de: 'Bieten Sie konkret einen Ersatztermin für die Nachhilfe an.',
            en: 'Offer a concrete substitute date for the tutoring session.',
            ne: 'ट्युसनको लागि एउटा ठोस वैकल्पिक मिति प्रस्ताव गर्नुहोस्।',
          },
          {
            de: 'Bitten Sie freundlich um eine kurze Rückmeldung.',
            en: 'Politely ask for a brief reply.',
            ne: 'छोटो जवाफको लागि विनम्र अनुरोध गर्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Erfüllung',
            en: 'All 3 bullets clearly covered with proper formal salutation ("Sehr geehrte Frau Richter,") and full-name sign-off.',
            ne: 'तीनै बुँदा स्पष्ट पूरा, सही औपचारिक सुरुवात ("Sehr geehrte Frau Richter,") र पूरा नामसहित अन्त्य।',
          },
          {
            criterion: 'Kohärenz',
            en: 'Polite, concise two-paragraph email around 45–60 words.',
            ne: '४५–६० शब्दभित्र छरितो र विनम्र दुई अनुच्छेदको इमेल।',
          },
          {
            criterion: 'Wortschatz',
            en: 'Formal wording (kurzfristig absagen, plötzliches Fieber, entschuldigen, nachholen, kurze Rückmeldung).',
            ne: 'उपयुक्त औपचारिक शब्दहरू (kurzfristig absagen, entschuldigen, nachholen, Rückmeldung)।',
          },
          {
            criterion: 'Strukturen',
            en: 'Accurate "da"-clause, clean "zu + Infinitiv" ("biete ich an, … nachzuholen"), and polite Konjunktiv II.',
            ne: 'शुद्ध "da" वाक्य, सही "zu + Infinitiv" र विनम्र Konjunktiv II प्रयोग।',
          },
        ],
        model100: {
          score: '20 / 20',
          text: `Sehr geehrte Frau Richter,

leider muss ich meine Nachhilfeschicht am kommenden Samstag im Bürgerzentrum West kurzfristig absagen, da ich plötzlich hohes Fieber bekommen habe. Bitte entschuldigen Sie die Umstände.

Gern biete ich an, die Stunde stattdessen nächsten Mittwochnachmittag um 15 Uhr nachzuholen. Über eine kurze Rückmeldung würde ich mich sehr freuen.

Mit freundlichen Grüßen
Lakshmi Shrestha`,
          marks: [
            ['Sehr geehrte Frau Richter,', 'clue'],
            ['da ich plötzlich hohes Fieber bekommen habe.', 'answer'],
            ['Bitte entschuldigen Sie die Umstände.', 'answer'],
            ['die Stunde stattdessen nächsten Mittwochnachmittag um 15 Uhr nachzuholen.', 'answer'],
            ['Über eine kurze Rückmeldung würde ich mich sehr freuen.', 'answer'],
            ['Mit freundlichen Grüßen', 'clue'],
          ],
          why: {
            en: 'Spotless 20/20 (56 words): exact formal greeting and closing with full name, clear reason ("da ich … bekommen habe") and polite apology, concrete substitute date and time, and courteous Konjunktiv II closing line.',
            ne: '५६ शब्दमा पूरा २०/२० अंक: सही औपचारिक सुरुवात र पूरा नाम, "da" सहित स्पष्ट कारण र माफी, वैकल्पिक दिन र समयको ठोस प्रस्ताव अनि विनम्र Konjunktiv II अन्त्य छ।',
          },
        },
        model65: {
          score: '13 / 20',
          text: `Hallo Frau Richter,

ich kann am Samstag leider nicht zur Nachhilfe kommen, weil ich habe plötzlich Fieber. Ich komme dann einfach nächste Woche an einem anderen Tag vorbei. Schreiben Sie mir bitte bald.

Bis bald
Lakshmi`,
          marks: [
            ['Hallo Frau Richter,', 'trap'],
            ['weil ich habe plötzlich Fieber.', 'trap'],
            ['an einem anderen Tag vorbei.', 'trap'],
            ['Bis bald', 'trap'],
          ],
          why: {
            en: 'Drops to 13/20 (36 words): "Hallo" and "Bis bald" break formal Sie-register, forgets the polite apology, breaks verb-final order after "weil", and gives no specific substitute date ("an einem anderen Tag").',
            ne: '"Hallo" र "Bis bald" औपचारिक शैलीमा मिल्दैन, माफी छुटेको छ, "weil ich habe" मा क्रियाको क्रम गलत छ र वैकल्पिक दिन स्पष्ट तोकिएको छैन।',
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
        promptTitle: 'Ein generationenübergreifendes Sommerfest im Nachbarschaftshaus organisieren',
        directionsDe:
          'Sie und Ihr Partner / Ihre Partnerin engagieren sich gemeinsam im Nachbarschaftshaus Ihres Stadtteils. Im Juni möchten Sie dort ein großes Sommerfest für alle Generationen – Kinder, junge Erwachsene und Seniorinnen – organisieren. Planen Sie gemeinsam alle vier Punkte und treffen Sie klare Absprachen:',
        cards: [
          {
            head: 'Wann & wo genau?',
            prompt: 'An welchem Tag, zu welcher Uhrzeit und in welchen Räumen findet das Sommerfest statt?',
            cue: 'Stichwort: Samstagnachmittag im Juni, 14:00–19:00 Uhr, Innenhof + Saal bei Regen',
          },
          {
            head: 'Programm für Jung & Alt?',
            prompt: 'Welche Aktivitäten passen sowohl für Kinder als auch für ältere Nachbarinnen und Nachbarn?',
            cue: 'Stichwort: Spiele-Tische, kleine Reparatur-Ecke, Live-Musik vom Stadtteil-Orchester',
          },
          {
            head: 'Essen & Getränke?',
            prompt: 'Wie organisieren Sie Speisen und Getränke günstig und vielfältig für alle?',
            cue: 'Stichwort: internationales Mitbring-Buffet + Kaffee, Kuchen und Wasser vom Haus',
          },
          {
            head: 'Werbung & Aufgaben?',
            prompt: 'Wie informieren Sie die Nachbarschaft, und wer übernimmt welche Vorbereitung?',
            cue: 'Stichwort: Plakate in Bäckereien & Schulen + feste Aufgabenverteilung',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir sollen ja das generationenübergreifende Sommerfest im Nachbarschaftshaus planen. Ich dachte, wir feiern am Sonntagabend von achtzehn bis dreiundzwanzig Uhr draußen im Hof. Was hältst du davon?',
            en: 'Hi Lakshmi! We need to plan the intergenerational summer party at the neighborhood center. I thought we could celebrate Sunday evening from 18:00 to 23:00 outdoors in the courtyard. What do you think?',
            ne: 'हाई लक्ष्मी! हामीले सामुदायिक घरमा सबै पुस्ताको समर फेस्ट योजना बनाउनुपर्नेछ। आइतबार बेलुका ६ देखि राति ११ बजेसम्म आँगनमा मनाउने कि? तिमी के भन्छ्यौ?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Stimmt, Samstagnachmittag von vierzehn bis neunzehn Uhr ist für Familien und Senioren viel besser! Und beim Programm schlage ich vor, dass eine laute Rockband vier Stunden lang durchspielt. Einverstanden?',
            en: 'True, Saturday afternoon from 14:00 to 19:00 is way better for families and seniors! And for the program I suggest a loud rock band playing non-stop for four hours. Agreed?',
            ne: 'हो त, शनिबार दिउँसो २ देखि ७ बजेसम्म परिवार र ज्येष्ठ नागरिक दुवैलाई धेरै सहज हुन्छ! अनि कार्यक्रममा चारै घण्टा ठूलो आवाजमा रक ब्यान्ड बजाउने कि?',
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Ein gemischtes Programm mit Musik, Spielen und Reparatur-Ecke klingt super! Sollen wir für das Essen einen teuren Catering-Service bestellen, und wie teilen wir die ganzen Aufgaben auf?',
            en: 'A mixed program with music, games, and a repair corner sounds great! Should we hire an expensive catering service for the food, and how do we split all the tasks?',
            ne: 'सङ्गीत, खेल र मर्मत कुना भएको मिश्रित कार्यक्रम गजब सुनिन्छ! खानाको लागि महँगो क्याटरिङ मगाउने कि अनि सबै काम कसरी बाँड्ने?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Hallo Lakshmi! Wir sollen ja das generationenübergreifende Sommerfest im Nachbarschaftshaus planen. Ich dachte, wir feiern am Sonntagabend von achtzehn bis dreiundzwanzig Uhr draußen im Hof. Was hältst du davon?',
            marks: [
              ['am Sonntagabend von achtzehn bis dreiundzwanzig Uhr', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Hallo Jonas! Sonntag bis dreiundzwanzig Uhr finde ich ehrlich gesagt zu spät, weil Kinder am Montag früh in die Schule müssen und viele ältere Gäste abends nicht mehr so spät unterwegs sein möchten. Wie wäre es stattdessen mit einem Samstagnachmittag im Juni, zum Beispiel von vierzehn bis neunzehn Uhr im Innenhof – und bei Regen weichen wir einfach in den großen Saal aus?',
            marks: [
              ['zu spät, weil Kinder am Montag früh in die Schule müssen', 'clue'],
              ['Samstagnachmittag im Juni, zum Beispiel von vierzehn bis neunzehn Uhr im Innenhof', 'answer'],
              ['bei Regen weichen wir einfach in den großen Saal aus', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Gutes Argument, Samstag ab vierzehn Uhr passt viel besser! Und fürs Programm dachte ich, wir laden eine laute Rockband für vier Stunden ein.',
            marks: [
              ['eine laute Rockband für vier Stunden', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Wenn die Musik vier Stunden lang sehr laut ist, können sich die Nachbarn gar nicht richtig unterhalten. Ich fände es viel schöner, wenn unser Stadtteil-Orchester zweimal eine halbe Stunde akustisch spielt. Zwischendurch könnten Jugendliche und Seniorinnen gemeinsam Brettspiele spielen, eine kleine Reparatur-Ecke anbieten und für die Kinder einen Basteltisch aufbauen.',
            marks: [
              ['Ich fände es viel schöner, wenn', 'clue'],
              ['Stadtteil-Orchester zweimal eine halbe Stunde akustisch spielt', 'answer'],
              ['gemeinsam Brettspiele spielen, eine kleine Reparatur-Ecke anbieten und für die Kinder einen Basteltisch aufbauen.', 'answer'],
            ],
          },
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Das verbindet wirklich alle Altersgruppen! Sollen wir für das Essen einen Catering-Service bestellen, und wer kümmert sich um die Werbung und Organisation?',
            marks: [
              ['einen Catering-Service bestellen', 'trap'],
              ['Werbung und Organisation', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Ein Catering-Service wäre viel zu teuer für unsere Kasse. Viel persönlicher ist ein buntes Mitbring-Buffet, zu dem jede Familie einen Salat oder Kuchen mitbringt, und wir stellen im Haus kostenlos Wasser, Saft und Kaffee bereit. Ich gestalte die Plakate und hänge sie in Bäckereien, Schulen und Seniorenheimen auf. Könntest du die Tische und Bänke reservieren und das Orchester anfragen? Passt diese Aufteilung für dich?',
            marks: [
              ['buntes Mitbring-Buffet', 'answer'],
              ['gestalte die Plakate und hänge sie in Bäckereien, Schulen und Seniorenheimen auf.', 'answer'],
              ['Könntest du die Tische und Bänke reservieren und das Orchester anfragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Great B1 planning means politely countering impractical ideas (late Sunday, loud 4-hour band, pricey catering) with reasons that fit every age group, then locking in a clear task split.',
          ne: 'राम्रो B1 योजनामा अव्यावहारिक प्रस्ताव (आइतबार अबेर, ठूलो आवाजको ब्यान्ड, महँगो क्याटरिङ) मा सबै उमेर समूहलाई ध्यानमा राखेर विनम्र तर्क दिनुहोस् र अन्त्यमा स्पष्ट काम बाँड्नुहोस्।',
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
        promptTitle: 'Sollten junge Menschen ein soziales Jahr machen?',
        directionsDe:
          'Bereiten Sie in 15 Minuten eine kurze Präsentation (ca. 3 Minuten) mithilfe der fünf Folien vor. Notieren Sie nur Stichwörter und sprechen Sie im Prüfungsgespräch möglichst frei zu Ihrem Partner und den Prüfenden.',
        cards: [
          {
            head: 'Thema & Aufbau',
            prompt: 'Stellen Sie Ihr Thema vor und nennen Sie kurz die Schritte Ihrer Präsentation.',
            cue: 'Begrüßung · Soziales Jahr nach der Schule · Gliederung',
          },
          {
            head: 'Persönliche Erfahrung',
            prompt: 'Welche eigenen Erfahrungen oder Beispiele aus Ihrem Umfeld haben Sie mit sozialem Engagement?',
            cue: 'Ehrenamtliche Nachhilfe · Freundin machte ein soziales Jahr im Mehrgenerationenhaus',
          },
          {
            head: 'Situation im Heimatland Nepal',
            prompt: 'Wie engagieren sich junge Menschen in Nepal sozial nach der Schule?',
            cue: 'Kein staatliches Pflichtjahr · starke Jugendclubs, Nachbarschaftshilfe & Lernprojekte in Kathmandu',
          },
          {
            head: 'Vor- und Nachteile',
            prompt: 'Welche wichtigen Vorteile und Nachteile hat ein soziales Jahr?',
            cue: 'Vorteile: Orientierung, Empathie & Teamgeist · Nachteile: wenig Geld & späterer Berufsstart',
          },
          {
            head: 'Eigene Meinung & Abschluss',
            prompt: 'Fassen Sie Ihre eigene Meinung zusammen, danken Sie den Zuhörern und laden Sie zu Fragen ein.',
            cue: 'Sehr wertvoll auf freiwilliger Basis · Dank · „Haben Sie noch Fragen?“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Wir kommen jetzt zu Teil zwei. Bitte halten Sie nun Ihre kurze Präsentation mithilfe Ihrer fünf Folien. Sie haben ungefähr drei Minuten Zeit.',
            en: 'We now move on to Part 2. Please give your short presentation using your five slides. You have about three minutes.',
            ne: 'अब हामी भाग २ मा आयौँ। कृपया आफ्ना पाँच स्लाइडको मद्दतले छोटो प्रस्तुति दिनुहोस्। तपाईंसँग करिब तीन मिनेट समय छ।',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Sprechen Sie gern direkt Ihren Partner und uns an. Wenn Sie bereit sind, legen Sie bitte los!',
            en: 'Feel free to address both your partner and us directly. Whenever you are ready, please go ahead!',
            ne: 'आफ्नो साथी र हामी दुवैतिर हेरेर खुलेर बोल्नुहोस्। तयार हुनुहुन्छ भने सुरु गर्नुहोस्!',
          },
        ],
        modelTurns: [
          {
            speaker: 'Folie 1',
            gender: 'female',
            de: 'Guten Tag zusammen! Ich möchte heute über die Frage sprechen: „Sollten junge Menschen ein soziales Jahr machen?“ Zuerst erzähle ich kurz von meinen eigenen Erfahrungen. Danach berichte ich über die Situation in meinem Heimatland Nepal, vergleiche die wichtigsten Vor- und Nachteile und nenne zum Schluss meine persönliche Meinung.',
            marks: [
              ['Ich möchte heute über die Frage sprechen:', 'clue'],
              ['Zuerst erzähle ich kurz', 'clue'],
              ['Situation in meinem Heimatland Nepal', 'answer'],
              ['zum Schluss meine persönliche Meinung.', 'clue'],
            ],
          },
          {
            speaker: 'Folie 2',
            gender: 'female',
            de: 'Was meine persönlichen Erfahrungen betrifft, engagiere ich mich schon länger gern ehrenamtlich, zum Beispiel indem ich jüngeren Schülerinnen beim Lernen helfe. Außerdem hat eine gute Freundin von mir nach der Schule ein Freiwilliges Soziales Jahr in einem Mehrgenerationenhaus gemacht. Sie hat mir erzählt, wie viel Selbstvertrauen sie dort gewonnen hat und dass sie danach erst gemerkt hat, wie gern sie mit Menschen arbeitet.',
            marks: [
              ['Was meine persönlichen Erfahrungen betrifft,', 'clue'],
              ['indem ich jüngeren Schülerinnen beim Lernen helfe.', 'answer'],
              ['ein Freiwilliges Soziales Jahr in einem Mehrgenerationenhaus gemacht.', 'answer'],
            ],
          },
          {
            speaker: 'Folie 3',
            gender: 'female',
            de: 'In meinem Heimatland Nepal gibt es kein staatliches Freiwilliges Soziales Jahr nach dem Schulabschluss, weil viele Familien darauf angewiesen sind, dass junge Erwachsene schnell studieren oder arbeiten. Trotzdem hat soziales Engagement bei uns eine sehr starke Tradition: In Städten wie Kathmandu organisieren Jugendclubs und Nachbarschaften regelmäßig Aufräumaktionen, Blutspenden oder kostenlose Nachhilfe für Kinder aus ärmeren Vierteln.',
            marks: [
              ['In meinem Heimatland Nepal', 'clue'],
              ['kein staatliches Freiwilliges Soziales Jahr', 'answer'],
              ['organisieren Jugendclubs und Nachbarschaften regelmäßig Aufräumaktionen, Blutspenden oder kostenlose Nachhilfe', 'answer'],
            ],
          },
          {
            speaker: 'Folie 4',
            gender: 'female',
            de: 'Ein soziales Jahr hat natürlich klare Vorteile, aber auch einige Nachteile. Ein großer Vorteil ist, dass junge Leute aus ihrer eigenen Welt herauskommen, echte Teamarbeit lernen und in Ruhe prüfen können, welcher Beruf zu ihnen passt. Andererseits bekommt man oft nur ein sehr kleines Taschengeld, und wer sofort eine Ausbildung machen möchte, startet dadurch ein Jahr später ins Berufsleben.',
            marks: [
              ['Ein großer Vorteil ist,', 'clue'],
              ['echte Teamarbeit lernen und in Ruhe prüfen können, welcher Beruf zu ihnen passt.', 'answer'],
              ['Andererseits bekommt man oft nur ein sehr kleines Taschengeld', 'answer'],
            ],
          },
          {
            speaker: 'Folie 5',
            gender: 'female',
            de: 'Meiner Meinung nach ist ein soziales Jahr eine wunderbare Chance für junge Menschen und stärkt den Zusammenhalt zwischen den Generationen. Allerdings sollte es freiwillig bleiben und finanziell besser unterstützt werden, damit sich wirklich jeder ein solches Jahr leisten kann. Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?',
            marks: [
              ['Meiner Meinung nach ist ein soziales Jahr eine wunderbare Chance für junge Menschen', 'answer'],
              ['sollte es freiwillig bleiben und finanziell besser unterstützt werden', 'answer'],
              ['Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Keep each slide to ~35 seconds so all 5 slides fit smoothly in 3 minutes. Use clear transition markers ("Was meine persönlichen Erfahrungen betrifft…", "In meinem Heimatland Nepal…", "Andererseits…") and end by inviting questions.',
          ne: 'सबै ५ स्लाइड ३ मिनेटभित्र सहजै अटाउन हरेक स्लाइड करिब ३५ सेकेन्डमा टुङ्ग्याउनुहोस्। स्लाइड बदल्दा स्पष्ट जोड्ने वाक्य प्रयोग गर्नुहोस् र अन्त्यमा प्रश्नका लागि निम्तो दिनुहोस्।',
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
          'Nach Ihrer Präsentation beantworten Sie spontan Rückfragen Ihres Partners und der Prüfenden. Anschließend geben Sie eine kurze, konkrete Rückmeldung zur Präsentation Ihres Partners (Thema: „Nachbarschafts-Tauschnetzwerke und Leihläden – Teilen statt Kaufen?“) und stellen eine passende Frage.',
        cards: [
          {
            head: '1. Spontan auf Rückfragen antworten',
            prompt: 'Beantworten Sie Rückfragen Ihres Partners und der Prüfenden klar und mit einem kurzen Grund.',
            cue: '„Vielen Dank für deine Frage! Ich denke, dass …“',
          },
          {
            head: '2. Konkretes Lob & eigene Frage',
            prompt: 'Loben Sie ein genaues Detail aus Jonas’ Präsentation über Nachbarschafts-Tauschnetzwerke und stellen Sie eine offene Frage.',
            cue: '„Mir hat besonders gefallen, wie du … Mich würde noch interessieren, …“',
          },
        ],
        partnerCues: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders dein Bericht über die Jugendclubs in Nepal hat mich beeindruckt. Glaubst du, dass sich auch ohne gesetzliche Pflicht genug junge Menschen für ein soziales Jahr melden würden?',
            en: 'Thanks for your engaging talk, Lakshmi! Your account of youth clubs in Nepal really impressed me. Do you think enough young people would sign up for a social year even without a legal mandate?',
            ne: 'रोचक प्रस्तुतिको लागि धन्यवाद लक्ष्मी! नेपालका युवा क्लबबारे तिम्रो कुरा एकदमै राम्रो लाग्यो। कानुनी बाध्यता नराखे पनि पर्याप्त युवाहरूले सामाजिक वर्ष रोज्लान् जस्तो लाग्छ?',
          },
          {
            speaker: 'Prüferin',
            gender: 'female',
            de: 'Danke sehr, Frau Shrestha! Wenn Sie selbst noch ein soziales Jahr machen würden: Welchen Bereich würden Sie wählen – Pflege, Kinderbetreuung oder Umwelt – und warum?',
            en: 'Thank you, Ms. Shrestha! If you were to do a social year yourself, which field would you pick — care, childcare, or the environment — and why?',
            ne: 'धन्यवाद, श्रेष्ठ जी! तपाईं आफैँले सामाजिक वर्ष गर्नुपरे कुन क्षेत्र रोज्नुहुन्थ्यो — वृद्धवृद्धाको हेरचाह, बालहेरचाह कि वातावरण — र किन?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Partner (Jonas)',
            gender: 'male',
            de: 'Vielen Dank für deinen spannenden Vortrag, Lakshmi! Besonders dein Bericht über die Jugendclubs in Nepal hat mich beeindruckt. Glaubst du, dass sich auch ohne gesetzliche Pflicht genug junge Menschen für ein soziales Jahr melden würden?',
            marks: [
              ['ohne gesetzliche Pflicht genug junge Menschen', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Danke für dein liebes Feedback, Jonas! Ja, ich bin sicher, dass sich viel mehr junge Leute freiwillig melden würden, wenn die Bedingungen stimmen. Sobald das Taschengeld zum Leben reicht, Bus und Bahn kostenlos sind und das Jahr für spätere Bewerbungen richtig anerkannt wird, ist das Angebot für viele extrem attraktiv – ganz ohne Zwang.',
            marks: [
              ['Danke für dein liebes Feedback', 'clue'],
              ['das Taschengeld zum Leben reicht, Bus und Bahn kostenlos sind und das Jahr für spätere Bewerbungen richtig anerkannt wird', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Und zu Ihrer Frage: Ich persönlich würde am liebsten in einem Mehrgenerationenhaus im Bereich Kinder- und Seniorenbegleitung arbeiten. Dort verbindet man Lernen mit echter menschlicher Nähe – man unterstützt Kinder bei den Hausaufgaben und lernt gleichzeitig viel aus den Lebensgeschichten der älteren Gäste.',
            marks: [
              ['am liebsten in einem Mehrgenerationenhaus im Bereich Kinder- und Seniorenbegleitung arbeiten.', 'answer'],
              ['unterstützt Kinder bei den Hausaufgaben und lernt gleichzeitig viel aus den Lebensgeschichten der älteren Gäste.', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi',
            gender: 'female',
            de: 'Jonas, deine Präsentation über Nachbarschafts-Tauschnetzwerke und Leihläden hat mir übrigens sehr gut gefallen! Besonders einleuchtend fand ich dein Beispiel mit der Bohrmaschine, die man im eigenen Haushalt nur zweimal im Jahr braucht und deshalb wunderbar im Haus teilen kann. Mich würde noch interessieren: Wie regelt man in einem solchen Netzwerk fair, was passiert, wenn ein geliehenes Gerät versehentlich kaputtgeht?',
            marks: [
              ['Besonders einleuchtend fand ich dein Beispiel mit der Bohrmaschine, die man im eigenen Haushalt nur zweimal im Jahr braucht', 'answer'],
              ['Mich würde noch interessieren:', 'clue'],
              ['was passiert, wenn ein geliehenes Gerät versehentlich kaputtgeht?', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'Avoid generic praise like "Dein Vortrag war gut." Name one concrete example from Jonas’s talk on sharing networks (the rarely used drill), then follow up with a realistic open question about damaged borrowed items.',
          ne: '"Dein Vortrag war gut" जस्तो सामान्य तारिफ मात्र नगर्नुहोस्। जोनासको प्रस्तुतिबाट एउटा ठोस उदाहरण (ड्रिल मेसिन साटासाट) औँल्याएर त्यसपछि सापटी लिएको सामान बिग्रे के गर्ने भन्ने व्यावहारिक प्रश्न सोध्नुहोस्।',
        },
      },
    ],
  },
}

export default MOCK_B1_17
