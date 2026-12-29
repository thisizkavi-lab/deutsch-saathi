// Goethe-Zertifikat C2: Großes Deutsches Sprachdiplom (Mar 2026) — Übungssatz 01 · Medien, Sprache & Wandel
// 100% original official-length exam: 30 Hören · 30 Lesen · 2 Schreiben · 2 Sprechen
// Themes: Public sphere & journalism, language change, memory culture, philosophy of technology

export const MOCK_C2_01 = {
  id: 'c2-01',
  level: 'c2',
  title: 'Übungssatz 01 · Medien, Sprache & Wandel',

  // ===========================================================================
  // MODUL HÖREN · 35 Minuten (+ 3 Minuten Übertragungszeit) · 30 Aufgaben
  // ===========================================================================
  hoeren: {
    minutes: 35,
    transferMin: 3,
    parts: [
      // -----------------------------------------------------------------------
      // HÖREN TEIL 1 · Fünf Radiobeiträge (1× · 5 Clips × 3 Ja/Nein = 15 Items)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Fünf Radiobeiträge',
        plays: 1,
        preReadSec: 20,
        directionsDe:
          'Sie hören fünf Ausschnitte aus Radiosendungen zu Medien, Sprache, Erinnerungskultur und Technik. Sie hören jeden Beitrag nur EINMAL. Entscheiden Sie beim Hören, ob die Aussagen (1–15) zutreffen („Ja“) oder nicht zutreffen („Nein“). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'jn',
          prompt: 'Durch die Digitalisierung historischer Lokalzeitungen können Interessierte erstmals alle Jahrgänge ohne Einschränkung kostenfrei abrufen.',
          options: [
            { key: 'Ja', label: 'Ja', text: '' },
            { key: 'Nein', label: 'Nein', text: '' },
          ],
          answer: 'Nein',
        },
        clips: [
          // Beitrag 1 · Lokaljournalismus und Nachrichtenwüsten (Items 1–3)
          {
            label: 'Beitrag 1',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'In immer mehr Landkreisen erscheint morgens nur noch eine einzige Regionalzeitung – oft mit einer zentral zugelieferten Mantelredaktion aus der nächsten Großstadt. Wie sehr trifft dieser schleichende Rückzug die demokratische Kontrolle vor Ort? Unser Medienkorrespondent Philipp Hartmann hat zwei kleine Redaktionen begleitet.',
                marks: [
                  ['zentral zugelieferten Mantelredaktion', 'clue'],
                  ['demokratische Kontrolle vor Ort', 'clue'],
                ],
              },
              {
                speaker: 'Philipp Hartmann',
                gender: 'male',
                de: 'Wer in einer mittelgroßen Kreisstadt am Dienstagabend im Rathaus sitzt, merkt den Wandel sofort: Auf der Pressebank bleibt oft kein einziger Platz mehr besetzt. Entgegen dem gängigen Klischee liegt das keineswegs daran, dass die Bürgerinnen und Bürger das Interesse an Lokalpolitik verloren hätten – im Gegenteil, sobald eine Schule saniert oder ein Gewerbegebiet geplant wird, kochen die Debatten in den sozialen Netzwerken hoch.',
                marks: [
                  ['Entgegen dem gängigen Klischee', 'clue'],
                  ['keineswegs daran, dass die Bürgerinnen und Bürger das Interesse an Lokalpolitik verloren hätten', 'answer'],
                  ['kochen die Debatten in den sozialen Netzwerken hoch', 'trap'],
                ],
              },
              {
                speaker: 'Philipp Hartmann',
                gender: 'male',
                de: 'Was wegbricht, ist vielmehr das klassische Geschäftsmodell aus gedruckten Abos und lokalen Werbeanzeigen. Inzwischen versuchen zwar zahlreiche gemeinnützige Rechercheprojekte, diese Lücke mit Mitgliedsbeiträgen und Stiftungsgeldern zu schließen. Doch selbst erfolgreiche Initiativen stoßen rasch an eine juristische Hürde: Sobald sie kommunale Vergabeverfahren kritisch durchleuchten, fehlt ihnen häufig das finanzielle Polster für kostspielige presserechtliche Auseinandersetzungen.',
                marks: [
                  ['klassische Geschäftsmodell aus gedruckten Abos und lokalen Werbeanzeigen', 'clue'],
                  ['gemeinnützige Rechercheprojekte', 'clue'],
                  ['fehlt ihnen häufig das finanzielle Polster für kostspielige presserechtliche Auseinandersetzungen', 'answer'],
                ],
              },
              {
                speaker: 'Philipp Hartmann',
                gender: 'male',
                de: 'Medienforscher beobachten zudem einen spürbaren Nebeneffekt in sogenannten Nachrichtenwüsten: Wo niemand mehr kontinuierlich über Ausschüsse und Haushaltspläne berichtet, orientieren sich viele Wählerinnen und Wähler fast ausschließlich an bundespolitischen Schlagzeilen. Gleichzeitig sinkt die Bereitschaft lokaler Vereine, sich an öffentlichen Anhörungen zu beteiligen, weil kaum noch jemand von ihren Anliegen erfährt.',
                marks: [
                  ['orientieren sich viele Wählerinnen und Wähler fast ausschließlich an bundespolitischen Schlagzeilen', 'answer'],
                  ['sinkt die Bereitschaft lokaler Vereine', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 1,
                format: 'jn',
                prompt: 'Der Rückgang lokaler Zeitungsredaktionen ist vor allem auf das schwindende Interesse der Bevölkerung an Gemeindethemen zurückzuführen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Klischee-Widerlegungs-Falle',
                  en: 'Debunked-cliché trap',
                  ne: 'गलत धारणा खण्डन गर्ने जाल',
                },
                evidence: 'Entgegen dem gängigen Klischee liegt das keineswegs daran, dass die Bürgerinnen und Bürger das Interesse an Lokalpolitik verloren hätten',
                explain: {
                  en: 'Hartmann explicitly rejects this cliché (“keineswegs daran”) and clarifies that local print subscriptions and ad revenues collapsed, not public interest.',
                  ne: 'Hartmann ले यो आम धारणालाई स्पष्ट खारेज गर्दै („keineswegs“) स्थानीय चासो घटेको होइन, बरु छापा पत्रिका र विज्ञापनको व्यवसायिक ढाँचा कमजोर भएको बताउँछन्।',
                },
              },
              {
                num: 2,
                format: 'jn',
                prompt: 'Gemeinnützige Lokalredaktionen geraten bei kritischen Recherchen oft an Grenzen, weil ihnen Rücklagen für teure Rechtsstreitigkeiten fehlen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Idiomatische Paraphrase',
                  en: 'Idiom-to-plain paraphrase',
                  ne: 'टुक्काको सीधा अर्थ मिलान',
                },
                evidence: 'fehlt ihnen häufig das finanzielle Polster für kostspielige presserechtliche Auseinandersetzungen.',
                explain: {
                  en: '“Das finanzielle Polster” means financial reserves (“Rücklagen”), and “kostspielige presserechtliche Auseinandersetzungen” matches expensive legal disputes over investigative reporting.',
                  ne: '„finanzielles Polster“ को अर्थ आर्थिक जगेडा हो, जुन महँगो कानुनी झमेला थेग्न गैरनाफामूलक सानो टिमसँग नहुने कुरा ठ्याक्कै मिल्छ।',
                },
              },
              {
                num: 3,
                format: 'jn',
                prompt: 'Fehlt eine regelmäßige Berichterstattung vor Ort, richten viele Menschen ihre politische Wahrnehmung stärker auf landes- oder bundesweite Themen aus.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Folgen-Paraphrase',
                  en: 'Cause-to-effect paraphrase',
                  ne: 'परिणामको फरक शब्द मिलान',
                },
                evidence: 'Wo niemand mehr kontinuierlich über Ausschüsse und Haushaltspläne berichtet, orientieren sich viele Wählerinnen und Wähler fast ausschließlich an bundespolitischen Schlagzeilen.',
                explain: {
                  en: 'When regular local coverage disappears, voters shift their focus almost entirely to national headlines (“bundespolitische Schlagzeilen”).',
                  ne: 'स्थानीय बैठक र बजेटबारे नियमित समाचार नआउँदा धेरैजसो मानिसले राष्ट्रिय स्तरकै हेडलाइनमा मात्र ध्यान केन्द्रित गर्छन् भन्ने कुरा ठ्याक्कै मिल्छ।',
                },
              },
            ],
          },

          // Beitrag 2 · Sprachwandel im Netz und Sprachkritik (Items 4–6)
          {
            label: 'Beitrag 2',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Kaum vergeht ein Jahr ohne neue Klagen über den angeblichen Verfall der deutschen Sprache – diesmal stehen englische Lehnwörter aus Kurznachrichten und die knappe Syntax in Chatgruppen am Pranger. Ein großes Korpusprojekt in Mannheim hat nun fünf Millionen digitale Alltagstexte ausgewertet. Sabine Kröger fasst die Ergebnisse zusammen.',
                marks: [
                  ['angeblichen Verfall der deutschen Sprache', 'trap'],
                  ['fünf Millionen digitale Alltagstexte ausgewertet', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Kröger',
                gender: 'female',
                de: 'Das wohl überraschendste Ergebnis vorweg: Von einer schleichenden Zerstörung des deutschen Sprachsystems kann laut dem Forschungsteam keine Rede sein. Zwar tauchen im Wortschatz junger Nutzerinnen und Nutzer sowie in der Unternehmenskommunikation deutlich mehr englische Ausdrücke auf als noch vor zwanzig Jahren, doch werden sie fast ausnahmslos in die bestehende deutsche Grammatik eingepasst – sie erhalten deutsche Verbendungen, Artikel und Pluralformen.',
                marks: [
                  ['Von einer schleichenden Zerstörung des deutschen Sprachsystems kann laut dem Forschungsteam keine Rede sein.', 'answer'],
                  ['fast ausnahmslos in die bestehende deutsche Grammatik eingepasst', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Kröger',
                gender: 'female',
                de: 'Hinzu kommt die enorme Kurzlebigkeit vieler Netzbegriffe. Anders als gedruckte Modewörter des zwanzigsten Jahrhunderts zirkulieren die meisten viralen Schlagwörter heute nur wenige Monate in geschlossenen Online-Nischen und verschwinden wieder, lange bevor Wörterbuchredaktionen sie überhaupt erfassen könnten. Nur ein winziger Bruchteil schlägt dauerhaft Wurzeln im allgemeinen Sprachgebrauch.',
                marks: [
                  ['enorme Kurzlebigkeit vieler Netzbegriffe', 'clue'],
                  ['zirkulieren die meisten viralen Schlagwörter heute nur wenige Monate', 'answer'],
                  ['Nur ein winziger Bruchteil schlägt dauerhaft Wurzeln', 'clue'],
                ],
              },
              {
                speaker: 'Sabine Kröger',
                gender: 'female',
                de: 'Ein echtes Problem sehen die Sprachwissenschaftler allerdings an einer ganz anderen Stelle: Nicht der lockere Umgangston unter Jugendlichen gefährdet die Verständigung, sondern die wachsende Kluft zwischen knapper, bildgestützter Alltagssprache und den überlangen Schachtelsätzen vieler Behördenbescheide. Wer Anträge verstehen muss, scheitert selten an Anglizismen, sondern an schwerfälliger Amtsprosa.',
                marks: [
                  ['Nicht der lockere Umgangston unter Jugendlichen', 'trap'],
                  ['wachsende Kluft zwischen knapper, bildgestützter Alltagssprache und den überlangen Schachtelsätzen vieler Behördenbescheide', 'answer'],
                  ['scheitert selten an Anglizismen, sondern an schwerfälliger Amtsprosa', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 4,
                format: 'jn',
                prompt: 'Laut der Mannheimer Auswertung verändern englische Lehnwörter zunehmend die grammatischen Grundregeln des Deutschen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Gegenteil- & Einschränkungs-Falle',
                  en: 'Opposite-direction trap',
                  ne: 'उल्टो अर्थको जाल',
                },
                evidence: 'doch werden sie fast ausnahmslos in die bestehende deutsche Grammatik eingepasst – sie erhalten deutsche Verbendungen, Artikel und Pluralformen.',
                explain: {
                  en: 'The exact opposite is true: English loanwords adapt to existing German grammar (taking German verb endings, articles, and plurals) rather than overturning it.',
                  ne: 'कुरा ठीक उल्टो हो: अङ्ग्रेजी शब्दहरूले जर्मन व्याकरण बिगारेका छैनन्, बरु आफैँ जर्मन क्रियाको रूप, आर्टिकल र बहुवचनमा ढल्छन्।',
                },
              },
              {
                num: 5,
                format: 'jn',
                prompt: 'Die Mehrheit der im Internet entstandenen Modewörter verschwindet so rasch wieder, dass sie gar nicht erst in Nachschlagewerke aufgenommen wird.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Zeit- & Mengen-Paraphrase',
                  en: 'Duration & scope paraphrase',
                  ne: 'अवधि र मात्राको मिलान',
                },
                evidence: 'zirkulieren die meisten viralen Schlagwörter heute nur wenige Monate in geschlossenen Online-Nischen und verschwinden wieder, lange bevor Wörterbuchredaktionen sie überhaupt erfassen könnten.',
                explain: {
                  en: 'Most viral terms circulate for only a few months and vanish long before dictionary editors (“Wörterbuchredaktionen”) can record them.',
                  ne: 'प्रायः भाइरल शब्द केही महिनामै हराउँछन् र शब्दकोश बनाउने टोलीले टिप्नुअघि नै चलनबाट बाहिरिन्छन्।',
                },
              },
              {
                num: 6,
                format: 'jn',
                prompt: 'Die Studie macht vor allem die informelle Chatsprache von Jugendlichen für Verständnisschwierigkeiten bei behördlichen Schreiben verantwortlich.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Ursachen-Umkehr-Falle',
                  en: 'Blame-reversal trap',
                  ne: 'दोष उल्ट्याउने जाल',
                },
                evidence: 'Nicht der lockere Umgangston unter Jugendlichen gefährdet die Verständigung, sondern die wachsende Kluft … scheitert selten an Anglizismen, sondern an schwerfälliger Amtsprosa.',
                explain: {
                  en: 'The researchers explicitly clear youth chat style and blame the widening gap and cumbersome, nested sentences of official bureaucracy (“schwerfällige Amtsprosa”).',
                  ne: 'अनुसन्धानकर्ताले युवाहरूको सामान्य च्याट भाषालाई दोष दिएका छैनन्, बरु सरकारी चिठीका लामा र जटिल वाक्य („schwerfällige Amtsprosa“) लाई मुख्य समस्या मानेका छन्।',
                },
              },
            ],
          },

          // Beitrag 3 · Erinnerungskultur und digitale Zeitzeugen (Items 7–9)
          {
            label: 'Beitrag 3',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wenn die letzten Überlebenden der nationalsozialistischen Verfolgung nicht mehr selbst in Schulklassen berichten können, stellt sich der Erinnerungskultur eine tiefgreifende Frage: Welche Rolle dürfen interaktive, KI-gestützte Video-Interviews spielen? Unsere Kulturredakteurin Mirjam Feld hat eine Gedenkstättentagung in Weimar besucht.',
                marks: [
                  ['letzten Überlebenden', 'clue'],
                  ['interaktive, KI-gestützte Video-Interviews', 'clue'],
                ],
              },
              {
                speaker: 'Mirjam Feld',
                gender: 'female',
                de: 'In den Workshops herrschte eine bemerkenswert nüchterne Stimmung. Niemand bestritt, dass dreidimensionale Projektionen, die auf tausenden vorab aufgezeichneten Antworten basieren, gerade Jugendliche stark fesseln. Lehrkräfte berichteten übereinstimmend, dass Schülerinnen und Schüler Fragen stellen, die sie sich gegenüber einer lebenden Person aus Scheu manchmal kaum getraut hätten.',
                marks: [
                  ['gerade Jugendliche stark fesseln', 'clue'],
                  ['Fragen stellen, die sie sich gegenüber einer lebenden Person aus Scheu manchmal kaum getraut hätten', 'answer'],
                ],
              },
              {
                speaker: 'Mirjam Feld',
                gender: 'female',
                de: 'Dennoch warnte die Mehrheit der anwesenden Historikerinnen und Historiker davor, die Technik mit freier künstlicher Texterzeugung zu verknüpfen. Sobald ein Sprachmodell eigenständig Sätze hinzuerfindet, die der Zeitzeuge nie ausgesprochen hat, wird nicht nur die historische Quelle verfälscht – es entsteht auch die problematische Illusion eines echten Gegenübers, das vermeintlich verzeihen oder zustimmen könnte.',
                marks: [
                  ['warnte die Mehrheit der anwesenden Historikerinnen und Historiker davor, die Technik mit freier künstlicher Texterzeugung zu verknüpfen', 'answer'],
                  ['die problematische Illusion eines echten Gegenübers', 'clue'],
                ],
              },
              {
                speaker: 'Mirjam Feld',
                gender: 'female',
                de: 'Einigkeit bestand zudem darin, dass digitale Formate die Arbeit an historischen Orten keinesfalls überflüssig machen. Im Gegenteil: Während große Bundesgedenkstätten technisch gut aufgestellt sind, kämpfen Dutzende kleine, oft von Ehrenamtlichen getragene Lokalarchive ums Überleben – nicht etwa wegen fehlender Besucher, sondern weil auslaufende Projektförderungen keine dauerhafte pädagogische Betreuung sichern.',
                marks: [
                  ['keinesfalls überflüssig machen', 'clue'],
                  ['Dutzende kleine, oft von Ehrenamtlichen getragene Lokalarchive ums Überleben', 'answer'],
                  ['nicht etwa wegen fehlender Besucher', 'trap'],
                  ['weil auslaufende Projektförderungen keine dauerhafte pädagogische Betreuung sichern', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 7,
                format: 'jn',
                prompt: 'Nach Beobachtung von Lehrkräften trauen sich Jugendliche im Umgang mit aufgezeichneten interaktiven Zeitzeugen-Systemen bisweilen eher zu fragen als im direkten Gespräch.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Nuancen- & Modalisierungs-Match',
                  en: 'Hedged-observation match',
                  ne: 'सूक्ष्म अवलोकन मिलान',
                },
                evidence: 'dass Schülerinnen und Schüler Fragen stellen, die sie sich gegenüber einer lebenden Person aus Scheu manchmal kaum getraut hätten.',
                explain: {
                  en: 'Teachers consistently reported that shyness sometimes holds students back in front of a living eyewitness, whereas they ask those questions more readily with the interactive recording.',
                  ne: 'शिक्षकहरूका अनुसार जीवित प्रत्यक्षदर्शीको अगाडि संकोचले सोध्न नसकेका प्रश्नहरू विद्यार्थीले इन्टरएक्टिभ रेकर्डिङसँग अलि सहजै सोध्छन्।',
                },
              },
              {
                num: 8,
                format: 'jn',
                prompt: 'Die meisten Fachleute auf der Weimarer Tagung befürworten es, wenn KI-Modelle fehlende Antworten historischer Zeitzeugen eigenständig ergänzen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Warnung-vs.-Befürwortung-Falle',
                  en: 'Warning-vs.-endorsement trap',
                  ne: 'चेतावनीलाई समर्थन बनाउने जाल',
                },
                evidence: 'Dennoch warnte die Mehrheit der anwesenden Historikerinnen und Historiker davor, die Technik mit freier künstlicher Texterzeugung zu verknüpfen.',
                explain: {
                  en: 'The majority of historians explicitly warned AGAINST letting AI generate unrecorded answers, because doing so distorts historical sources and creates a false sense of live dialogue.',
                  ne: 'धेरैजसो इतिहासकारले एआईलाई आफैँ वाक्य थप्न दिने कुराको विरोध गर्दै चेतावनी दिएका छन्, समर्थन गरेका होइनन्।',
                },
              },
              {
                num: 9,
                format: 'jn',
                prompt: 'Viele kleine regionale Gedenkinitiativen sind vor allem deshalb gefährdet, weil zeitlich begrenzte Fördergelder keine langfristige Bildungsarbeit erlauben.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Ablenkungs-Grund-Falle',
                  en: 'Distractor-cause filter',
                  ne: 'गलत कारण छानेर सही कारण चिन्ने जाल',
                },
                evidence: 'kämpfen Dutzende kleine, oft von Ehrenamtlichen getragene Lokalarchive ums Überleben – nicht etwa wegen fehlender Besucher, sondern weil auslaufende Projektförderungen keine dauerhafte pädagogische Betreuung sichern.',
                explain: {
                  en: 'The reporter rules out a lack of visitors and identifies expiring short-term grants (“auslaufende Projektförderungen”) as the real threat to ongoing educational work.',
                  ne: 'आगन्तुक कम भएर होइन, बरु म्याद सकिने परियोजना बजेट („auslaufende Projektförderungen“) का कारण दीर्घकालीन शैक्षिक काम धान्न गाह्रो भएको बताइएको छ।',
                },
              },
            ],
          },

          // Beitrag 4 · Technikphilosophie des Smart Home (Items 10–12)
          {
            label: 'Beitrag 4',
            turns: [
              {
                speaker: 'Moderator',
                gender: 'male',
                de: 'Die Heizung reguliert sich per App, der Kühlschrank meldet fehlende Milch, und der Sprachassistent dimmt das Licht aufs Stichwort. Doch macht uns das vernetzte Zuhause wirklich souveräner? Eine Glosse des Technikphilosophen Dr. Christoph Albers.',
                marks: [
                  ['macht uns das vernetzte Zuhause wirklich souveräner?', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Christoph Albers',
                gender: 'male',
                de: 'Jede neue Welle der Haushaltstechnik tritt mit demselben Versprechen an: Sie soll uns von lästiger Alltagsarbeit befreien. Bei der Waschmaschine des zwanzigsten Jahrhunderts ging diese Rechnung weitgehend auf – ein mechanisches Gerät erledigte eine klar umrissene Aufgabe und schwieg ansonsten. Beim heutigen Smart Home hingegen kippt die Entlastung auffallend oft in eine neue Art der Dauerpflege.',
                marks: [
                  ['Bei der Waschmaschine des zwanzigsten Jahrhunderts ging diese Rechnung weitgehend auf', 'trap'],
                  ['kippt die Entlastung auffallend oft in eine neue Art der Dauerpflege', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Albers',
                gender: 'male',
                de: 'Plötzlich verbringen Bewohner ihre Abende damit, verlorene WLAN-Verbindungen neu einzurichten, Sicherheitsaktualisierungen einzuspielen oder AGB-Änderungen zuzustimmen, weil sonst die teure Kaffeemaschine den Dienst verweigert. Hinzu kommt ein stiller Rollentausch: Nicht mehr der Mensch besitzt einfach ein Werkzeug, sondern der Hersteller behält über Cloud-Server und Abonnements den Zugriff auf dessen Funktionen.',
                marks: [
                  ['verlorene WLAN-Verbindungen neu einzurichten, Sicherheitsaktualisierungen einzuspielen', 'clue'],
                  ['behält über Cloud-Server und Abonnements den Zugriff auf dessen Funktionen', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Christoph Albers',
                gender: 'male',
                de: 'Gleichwohl wäre eine romantische Technikfeindlichkeit die falsche Antwort. Vernetzte Steuerung kann etwa älteren Menschen helfen, länger selbstbestimmt zu wohnen, oder den Stromverbrauch intelligent drosseln. Entscheidend ist nicht der pauschale Verzicht, sondern das politische Recht auf Geräte, die auch ohne ständige Herstellerbindung reparierbar und funktionsfähig bleiben.',
                marks: [
                  ['wäre eine romantische Technikfeindlichkeit die falsche Antwort', 'answer'],
                  ['älteren Menschen helfen, länger selbstbestimmt zu wohnen', 'clue'],
                  ['ohne ständige Herstellerbindung reparierbar und funktionsfähig bleiben', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 10,
                format: 'jn',
                prompt: 'Nach Ansicht von Dr. Albers schaffen vernetzte Haushaltsgeräte häufig neuen Betreuungsaufwand, statt den Alltag einfach zu erleichtern.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Kontrast-Metapher-Match',
                  en: 'Contrast-metaphor match',
                  ne: 'तुलना र विम्ब मिलान',
                },
                evidence: 'Beim heutigen Smart Home hingegen kippt die Entlastung auffallend oft in eine neue Art der Dauerpflege.',
                explain: {
                  en: 'Unlike the classic washing machine, smart-home gadgets often turn promised relief into ongoing upkeep (“neue Art der Dauerpflege” — reconnecting Wi-Fi, updating software, accepting terms).',
                  ne: 'पुरानो वासिङ मेसिनजस्तो सजिलो बनाउनुको साटो स्मार्ट घरका उपकरणले वाइफाइ मिलाउने र अपडेट गर्ने नयाँ झन्झट („Dauerpflege“) थपेको डा. एल्बर्सको तर्क छ।',
                },
              },
              {
                num: 11,
                format: 'jn',
                prompt: 'Dr. Albers plädiert dafür, auf vernetzte Haustechnik grundsätzlich zu verzichten, weil sie keinerlei gesellschaftlichen Nutzen biete.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Übertreibungs- & Nuancen-Falle',
                  en: 'Extreme-stance distortion trap',
                  ne: 'सन्तुलित विचारलाई अतिरञ्जित बनाउने जाल',
                },
                evidence: 'Gleichwohl wäre eine romantische Technikfeindlichkeit die falsche Antwort. Vernetzte Steuerung kann etwa älteren Menschen helfen … Entscheidend ist nicht der pauschale Verzicht',
                explain: {
                  en: 'He explicitly rejects blanket anti-technology sentiment and cites real benefits (supporting older residents, saving electricity), calling instead for repairable, lock-in-free standards.',
                  ne: 'उनले प्रविधि पूरै बहिष्कार गर्नु गलत हो भनी स्पष्ट पारेका छन्; बरु वृद्धवृद्धालाई सघाउने र बिजुली बचाउने फाइदा देखाउँदै खुला र मर्मत गर्न मिल्ने नियम मागेका छन्।',
                },
              },
              {
                num: 12,
                format: 'jn',
                prompt: 'Durch Cloud-Anbindung und Abomodelle verändert sich laut dem Beitrag das Eigentumsverhältnis zugunsten der Gerätehersteller.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Abstrakte Paraphrase',
                  en: 'Abstract concept paraphrase',
                  ne: 'गहिरो भावको फरक शब्द मिलान',
                },
                evidence: 'Nicht mehr der Mensch besitzt einfach ein Werkzeug, sondern der Hersteller behält über Cloud-Server und Abonnements den Zugriff auf dessen Funktionen.',
                explain: {
                  en: 'The “silent role reversal” means buyers no longer simply own a tool; manufacturers retain ongoing control over its functions via cloud servers and subscriptions.',
                  ne: 'ग्राहकले उपकरण किने पनि क्लाउड र सब्सक्रिप्सनमार्फत नियन्त्रण उत्पादक कम्पनीकै हातमा रहने „Rollentausch“ ले स्वामित्वको समीकरण बदलिएको देखाउँछ।',
                },
              },
            ],
          },

          // Beitrag 5 · Public-Value-Algorithmen in Mediatheken (Items 13–15)
          {
            label: 'Beitrag 5',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Empfehlungsalgorithmen gelten oft als Brandbeschleuniger der gesellschaftlichen Spaltung, weil sie vor allem das vorschlagen, was empört oder bestätigt. Mehrere öffentlich-rechtliche Sender erproben deshalb seit einem Jahr eigene Gemeinwohl-Algorithmen. Katharina Vogt berichtet über erste Erfahrungen.',
                marks: [
                  ['Brandbeschleuniger der gesellschaftlichen Spaltung', 'clue'],
                  ['eigene Gemeinwohl-Algorithmen', 'clue'],
                ],
              },
              {
                speaker: 'Katharina Vogt',
                gender: 'female',
                de: 'Das Prinzip klingt schlicht, verlangt aber ein radikales Umdenken bei den Kennzahlen: Statt bloß möglichst schnelle Klicks und maximale Verweildauer zu belohnen, streut die neue Software gezielt Beiträge ein, die abseits der eigenen Sehgewohnheiten liegen – etwa eine regionale Reportage über Landwirtschaft neben einer urbanen Kulturdebatte.',
                marks: [
                  ['Statt bloß möglichst schnelle Klicks und maximale Verweildauer zu belohnen', 'clue'],
                  ['gezielt Beiträge ein, die abseits der eigenen Sehgewohnheiten liegen', 'answer'],
                ],
              },
              {
                speaker: 'Katharina Vogt',
                gender: 'female',
                de: 'In den ersten Testmonaten sorgte das intern durchaus für Nervosität, denn die kurzfristigen Klickraten gaben zunächst leicht nach. Die nun veröffentlichte Begleitstudie zeichnet jedoch ein anderes Bild: Nutzerinnen und Nutzer brachen längere Dokumentationen seltener nach wenigen Minuten ab und bewerteten die Glaubwürdigkeit der Plattform merklich höher als in der Kontrollgruppe.',
                marks: [
                  ['die kurzfristigen Klickraten gaben zunächst leicht nach', 'answer'],
                  ['brachen längere Dokumentationen seltener nach wenigen Minuten ab', 'answer'],
                  ['bewerteten die Glaubwürdigkeit der Plattform merklich höher', 'clue'],
                ],
              },
              {
                speaker: 'Katharina Vogt',
                gender: 'female',
                de: 'Der Quellcode des Empfehlungssystems wurde offen publiziert, damit Hochschulen und kleinere Medienhäuser ihn nachnutzen können. Die großen internationalen Streaming- und Videokonzerne haben bislang allerdings keinerlei Bereitschaft erkennen lassen, ihre eigenen Auswahlkriterien vergleichbar offenzulegen – sie verweisen geschlossen auf Betriebsgeheimnisse.',
                marks: [
                  ['Quellcode des Empfehlungssystems wurde offen publiziert', 'clue'],
                  ['keinerlei Bereitschaft erkennen lassen, ihre eigenen Auswahlkriterien vergleichbar offenzulegen', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 13,
                format: 'jn',
                prompt: 'Während der Testphase führten die Gemeinwohl-Algorithmen sofort zu deutlich steigenden Klickzahlen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Kurzfristig-vs.-Qualität-Falle',
                  en: 'Short-term metric reversal trap',
                  ne: 'तत्काल नतिजा उल्ट्याउने जाल',
                },
                evidence: 'In den ersten Testmonaten sorgte das intern durchaus für Nervosität, denn die kurzfristigen Klickraten gaben zunächst leicht nach.',
                explain: {
                  en: 'Short-term click rates actually dipped slightly at first (“gaben zunächst leicht nach”), causing internal nervousness before completion rates and trust proved higher.',
                  ne: 'सुरुका महिनामा क्लिक दर बढेको होइन, उल्टै अलिकति घटेको थियो („gaben zunächst leicht nach“), जसले भित्रै चिन्ता बढाएको थियो।',
                },
              },
              {
                num: 14,
                format: 'jn',
                prompt: 'In der Begleitstudie sahen die Teilnehmenden längere Sendungen eher bis zum Ende an und schenkten dem Angebot größeres Vertrauen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Ja',
                trapTag: {
                  de: 'Doppelte Verneinung → Positivaussage',
                  en: 'Negative-to-positive paraphrase',
                  ne: 'नकारबाट सकारात्मक अर्थ मिलान',
                },
                evidence: 'Nutzerinnen und Nutzer brachen längere Dokumentationen seltener nach wenigen Minuten ab und bewerteten die Glaubwürdigkeit der Plattform merklich höher',
                explain: {
                  en: '“Seltener abbrechen” (= abandoning less often, i.e., watching longer to the end) paired with “Glaubwürdigkeit … merklich höher” matches the statement accurately.',
                  ne: 'लामा डकुमेन्ट्री बीचमै कम छाड्नु („seltener abbrechen“) र प्लेटफर्मको विश्वसनीयता बढी मूल्याङ्कन गर्नु ठ्याक्कै यही भनाइसँग मिल्छ।',
                },
              },
              {
                num: 15,
                format: 'jn',
                prompt: 'Große kommerzielle Videoplattformen haben zugesagt, ihre Empfehlungskriterien nach dem Vorbild der öffentlich-rechtlichen Sender offenzulegen.',
                options: [
                  { key: 'Ja', label: 'Ja', text: '' },
                  { key: 'Nein', label: 'Nein', text: '' },
                ],
                answer: 'Nein',
                trapTag: {
                  de: 'Akteurs- & Verneinungs-Falle',
                  en: 'Actor-swap & refusal trap',
                  ne: 'अस्वीकारलाई सहमति बनाउने जाल',
                },
                evidence: 'Die großen internationalen Streaming- und Videokonzerne haben bislang allerdings keinerlei Bereitschaft erkennen lassen, ihre eigenen Auswahlkriterien vergleichbar offenzulegen',
                explain: {
                  en: 'Only the public broadcasters published open source code; the major commercial video giants showed zero willingness (“keinerlei Bereitschaft”), citing trade secrets.',
                  ne: 'सार्वजनिक प्रसारकले मात्र कोड खुला राखेका हुन्; ठूला व्यावसायिक भिडियो कम्पनीहरूले व्यापारिक गोपनीयता देखाउँदै कुनै तत्परता देखाएका छैनन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 2 · Gespräch (Standpunkte · 1× · 12 Turns · Items 16–20)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Gespräch (Standpunkte)',
        plays: 1,
        preReadSec: 45,
        directionsDe:
          'Sie hören ein Gespräch zwischen der Medienlinguistin Dr. Hannah Berger und dem Politikredakteur Tobias Kremer über Sprachwandel, Gendern und journalistische Stilregeln. Sie hören das Gespräch nur EINMAL. Entscheiden Sie beim Hören, wer welche Meinung vertritt: a = Sprecherin (Dr. Hannah Berger), b = Sprecher (Tobias Kremer), c = beide. Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Die hitzigen Debatten über Sprachregeln lenken bisweilen von dringenderen gesellschaftlichen Fragen ab.',
          options: [
            { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
            { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
            { key: 'c', label: 'c', text: 'beide' },
          ],
          answer: 'c',
        },
        clips: [
          {
            label: 'Gespräch · Sprachwandel und Stilregeln im Journalismus',
            turns: [
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Hannah, kaum ein Thema füllt unser Leserbrief-Postfach so zuverlässig wie die Frage, wie wir in der Zeitung über Menschen schreiben. Sobald in einem Artikel ein Doppelpunkt oder ein Sternchen auftaucht, werfen uns manche Abonnenten sofort politische Bevormundung vor. Ehrlich gesagt finde ich, dass Zeitungen das Vertrauen eines breiten Publikums verspielen, wenn sie neue Schreibweisen durchsetzen, die die Mehrheit im Alltag gar nicht nutzt.',
                marks: [
                  ['werfen uns manche Abonnenten sofort politische Bevormundung vor', 'clue'],
                  ['Vertrauen eines breiten Publikums verspielen, wenn sie neue Schreibweisen durchsetzen, die die Mehrheit im Alltag gar nicht nutzt', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Dass es in eurem Postfach rumort, bestreite ich überhaupt nicht, Tobias. Nur halte ich die Diagnose für schief: Sprache war historisch noch nie ein neutrales Gelände, das allein von Mehrheitsumfragen geregelt wurde. Auch als in den Siebzigerjahren das Wort „Fräulein“ aus den Redaktionen verschwand, gab es wütende Zuschriften – und heute wirkt es völlig selbstverständlich. Medien spiegeln Sprachwandel nicht bloß passiv wider, sie testen zwangsläufig auch neue Formen.',
                marks: [
                  ['Dass es in eurem Postfach rumort, bestreite ich überhaupt nicht', 'trap'],
                  ['halte ich die Diagnose für schief', 'clue'],
                  ['Medien spiegeln Sprachwandel nicht bloß passiv wider, sie testen zwangsläufig auch neue Formen.', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Ein Vergleich mit „Fräulein“ hinkt aber gewaltig! Damals ging es um ein einzelnes Höflichkeitswort, heute greifen Sonderzeichen mitten in die Wortstruktur und in den Lesefluss ein. Wenn ich morgens eine Analyse über die Energiepolitik lese, will ich nicht in jedem zweiten Satz über ein typografisches Stolpersignal stolpern.',
                marks: [
                  ['greifen Sonderzeichen mitten in die Wortstruktur und in den Lesefluss ein', 'answer'],
                  ['typografisches Stolpersignal', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Da triffst du tatsächlich einen wunden Punkt – und zwar nicht nur aus ästhetischer Sicht, sondern auch für Vorleseprogramme blinder Menschen oder für Lernende. Wenn wir ehrlich sind, wirken Sternchen und Doppelpunkte im laufenden Text oft recht mechanisch. Viel eleganter und stilistisch stärker sind meist geschlechtsneutrale Umformulierungen wie „Lehrkräfte“, „Redaktion“ oder ein geschickt gebauter Nebensatz.',
                marks: [
                  ['Da triffst du tatsächlich einen wunden Punkt', 'answer'],
                  ['Viel eleganter und stilistisch stärker sind meist geschlechtsneutrale Umformulierungen', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Absolut, da rennst du bei mir offene Türen ein! In unserer Hauskonferenz empfehlen wir genau diesen Weg: Wer „die Beschäftigten“ statt eines schwerfälligen Binnenzeichens schreibt, schließt alle mit ein und schreibt obendrein besseres Deutsch. Es zwingt uns Journalistinnen und Journalisten sogar dazu, präziser zu benennen, wer konkret gemeint ist.',
                marks: [
                  ['Absolut, da rennst du bei mir offene Türen ein!', 'answer'],
                  ['schließt alle mit ein und schreibt obendrein besseres Deutsch', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Umso befremdlicher finde ich es allerdings, wenn Landesregierungen neuerdings per Erlass bestimmte Schreibweisen an Schulen oder Behörden ausdrücklich verbieten. Wer per Gesetz gegen Sonderzeichen vorgeht, betreibt genau jene Sprachpolizei, die er den Medien zuvor vorgeworfen hat. Sprachliche Normen klären sich über Gebrauch und überzeugende Texte, niemals über staatliche Verbote.',
                marks: [
                  ['wenn Landesregierungen neuerdings per Erlass bestimmte Schreibweisen an Schulen oder Behörden ausdrücklich verbieten', 'clue'],
                  ['Sprachliche Normen klären sich über Gebrauch und überzeugende Texte, niemals über staatliche Verbote.', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Hm, bei Behörden und Schulen sehe ich das nicht ganz so schwarz-weiß wie du. Im staatlichen Schriftverkehr und in Prüfungen brauchen Bürgerinnen und Bürger nun einmal einheitliche, verlässliche Regeln, die sich an den amtlichen Rechtschreibempfehlungen orientieren. Ich würde nicht von „Sprachpolizei“ sprechen, wenn ein Ministerium festlegt, welche Zeichen in Zeugnissen zulässig sind – solange private Zeitungen und freie Autoren natürlich tun dürfen, was sie wollen.',
                marks: [
                  ['sehe ich das nicht ganz so schwarz-weiß wie du', 'clue'],
                  ['brauchen Bürgerinnen und Bürger nun einmal einheitliche, verlässliche Regeln', 'trap'],
                  ['Ich würde nicht von „Sprachpolizei“ sprechen', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Einheitliche Leitlinien in Prüfungen sind das eine, symbolische Verbote für Hochschulen das andere. Aber lass uns noch auf eine zweite Veränderung schauen, die in den Redaktionen gerade still vor sich geht: Immer mehr Medien veröffentlichen ihre Nachrichten zusätzlich in sehr knapper, vereinfachter Sprache für Menschen mit geringer Leseerfahrung. Befürchtest du dabei nicht einen Verlust an begrifflicher Schärfe?',
                marks: [
                  ['zusätzlich in sehr knapper, vereinfachter Sprache', 'clue'],
                  ['Befürchtest du dabei nicht einen Verlust an begrifflicher Schärfe?', 'clue'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Überhaupt nicht – im Gegenteil, ich halte solche Zusatzangebote für überfällig! Solange die ausführliche Hintergrundanalyse unangetastet daneben bestehen bleibt, geht niemandem etwas verloren. Wenn aber Menschen, die Deutsch erst lernen oder mit komplizierter Fachsprache hadern, erstmals verlässliche Nachrichten lesen können statt auf dubiose Video-Clips angewiesen zu sein, gewinnt die gesamte Öffentlichkeit.',
                marks: [
                  ['ich halte solche Zusatzangebote für überfällig', 'answer'],
                  ['Solange die ausführliche Hintergrundanalyse unangetastet daneben bestehen bleibt', 'clue'],
                  ['gewinnt die gesamte Öffentlichkeit', 'answer'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Dem kann ich aus vollem Herzen zustimmen. Demokratische Teilhabe beginnt schließlich mit Verständlichkeit, und ein paralleles Angebot in klarer Sprache senkt Hürden, ohne den anspruchsvollen Journalismus zu verwässern. Mich stört viel eher ein ganz anderer Trend im Netz: dass selbst seriöse Portale ihre Überschriften immer stärker an reißerische Klick-Muster anpassen.',
                marks: [
                  ['Dem kann ich aus vollem Herzen zustimmen.', 'answer'],
                  ['senkt Hürden, ohne den anspruchsvollen Journalismus zu verwässern', 'clue'],
                  ['dass selbst seriöse Portale ihre Überschriften immer stärker an reißerische Klick-Muster anpassen', 'answer'],
                ],
              },
              {
                speaker: 'Tobias Kremer',
                gender: 'male',
                de: 'Das klingt natürlich hart, aber im digitalen Alltag ist eine zugespitzte Überschrift oft das einzige Mittel, um einen aufwendig recherchierten Text überhaupt sichtbar zu machen. Wenn eine kluge Reportage unter einer trockenen Überschrift von niemandem angeklickt wird, nützt alle sprachliche Vornehmheit wenig. Man muss diesen Spagat aushalten, statt ihn pauschal zu verurteilen.',
                marks: [
                  ['im digitalen Alltag ist eine zugespitzte Überschrift oft das einzige Mittel, um einen aufwendig recherchierten Text überhaupt sichtbar zu machen', 'answer'],
                  ['Man muss diesen Spagat aushalten, statt ihn pauschal zu verurteilen.', 'clue'],
                ],
              },
              {
                speaker: 'Dr. Hannah Berger',
                gender: 'female',
                de: 'Sichtbarkeit ist wichtig, klar – nur wenn die Überschrift regelmäßig mehr Drama verspricht, als der Text einlösen kann, leidet am Ende genau jene Glaubwürdigkeit, die du vorhin so vehement verteidigt hast. Da haben wir offenbar doch noch reichlich Stoff für unsere nächste Podiumsdiskussion.',
                marks: [
                  ['wenn die Überschrift regelmäßig mehr Drama verspricht, als der Text einlösen kann, leidet am Ende genau jene Glaubwürdigkeit', 'answer'],
                ],
              },
            ],
            questions: [
              {
                num: 16,
                format: 'mc3',
                prompt: 'Zeitungen gefährden das Vertrauen ihrer Leserschaft, wenn sie Schreibweisen einführen, die im allgemeinen Alltag kaum verankert sind.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Scheinzustimmung-Falle',
                  en: 'Polite-concession trap',
                  ne: 'सुरुको शिष्ट सहमतिमा झुक्किने जाल',
                },
                evidence: 'finde ich, dass Zeitungen das Vertrauen eines breiten Publikums verspielen, wenn sie neue Schreibweisen durchsetzen, die die Mehrheit im Alltag gar nicht nutzt.',
                explain: {
                  en: 'Only Tobias Kremer takes this position. Dr. Berger acknowledges angry reader letters (“bestreite ich überhaupt nicht”) before calling his diagnosis flawed (“für schief”) and defending media as testers of language change.',
                  ne: 'यो विचार Tobias Kremer को मात्र हो। Dr. Berger ले पाठकका चिठी आउने कुरा स्वीकारे पनि उनको निष्कर्ष गलत छ („für schief“) भन्दै मिडियाले नयाँ रूप प्रयोग गर्नु स्वाभाविक मान्छिन्।',
                },
              },
              {
                num: 17,
                format: 'mc3',
                prompt: 'Geschlechtsneutrale Umformulierungen sind typografischen Sonderzeichen im Wortinneren stilistisch überlegen.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Versteckte-Einigkeit-Falle',
                  en: 'Hidden-consensus trap',
                  ne: 'दुवैको सहमति चिन्ने जाल',
                },
                evidence: 'Viel eleganter und stilistisch stärker sind meist geschlechtsneutrale Umformulierungen … Absolut, da rennst du bei mir offene Türen ein!',
                explain: {
                  en: 'Dr. Berger calls neutral rephrasing more elegant and stylistically stronger, and Kremer enthusiastically backs her (“Absolut, da rennst du bei mir offene Türen ein!”).',
                  ne: 'Dr. Berger ले लिङ्ग-तटस्थ शब्द-प्रयोग अझ मिठो र स्तरीय हुने बताउँछिन् र Kremer ले „da rennst du bei mir offene Türen ein“ भन्दै पूरा सहमति जनाउँछन्।',
                },
              },
              {
                num: 18,
                format: 'mc3',
                prompt: 'Staatliche Verbote bestimmter Schreibweisen sind grundsätzlich ein ungeeignetes Mittel im Umgang mit Sprachwandel.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Teilweise-Abweichung-Falle',
                  en: 'Qualified-disagreement trap',
                  ne: 'आंशिक असहमतिको जाल',
                },
                evidence: 'Sprachliche Normen klären sich über Gebrauch und überzeugende Texte, niemals über staatliche Verbote.',
                explain: {
                  en: 'Only Dr. Berger rejects official bans categorically as “Sprachpolizei”. Kremer disagrees on schools and agencies (“nicht ganz so schwarz-weiß”), defending binding official rules for state documents and exams.',
                  ne: 'सरकारी प्रतिबन्ध पूरै अनुपयुक्त हो भन्ने धारणा Dr. Berger को मात्र हो; Kremer ले सरकारी कागज र परीक्षामा एकरूप नियम चाहिने भन्दै असहमति जनाउँछन्।',
                },
              },
              {
                num: 19,
                format: 'mc3',
                prompt: 'Zusätzliche Nachrichtenangebote in vereinfachter Sprache stärken die öffentliche Teilhabe, ohne den Qualitätsjournalismus zu beschädigen.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Kritische-Nachfrage-Falle',
                  en: 'Devil’s-advocate question trap',
                  ne: 'प्रश्न सोध्नेलाई विरोधी ठान्ने जाल',
                },
                evidence: 'ich halte solche Zusatzangebote für überfällig! … Dem kann ich aus vollem Herzen zustimmen.',
                explain: {
                  en: 'Dr. Berger first asks a probing question (“Befürchtest du dabei nicht…”), which can trick listeners into thinking she opposes plain-language news, but she immediately agrees wholeheartedly (“aus vollem Herzen”) with Kremer.',
                  ne: 'सुरुमा Dr. Berger ले शङ्काजस्तो देखिने प्रश्न सोधे पनि Kremer को तर्कमा „aus vollem Herzen zustimmen“ भन्दै पूर्ण समर्थन जनाउँछिन् — त्यसैले दुवैको साझा धारणा हो।',
                },
              },
              {
                num: 20,
                format: 'mc3',
                prompt: 'Zugespitzte Überschriften sind im Netz notwendig, damit aufwendig recherchierte Beiträge überhaupt wahrgenommen werden.',
                options: [
                  { key: 'a', label: 'a', text: 'Sprecherin (Dr. Hannah Berger)' },
                  { key: 'b', label: 'b', text: 'Sprecher (Tobias Kremer)' },
                  { key: 'c', label: 'c', text: 'beide' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schluss-Einwand-Falle',
                  en: 'Final-turn rebuttal trap',
                  ne: 'अन्तिम वाक्यको खण्डन जाल',
                },
                evidence: 'im digitalen Alltag ist eine zugespitzte Überschrift oft das einzige Mittel, um einen aufwendig recherchierten Text überhaupt sichtbar zu machen.',
                explain: {
                  en: 'Only Kremer defends punchy click-oriented headlines as necessary for visibility; Dr. Berger concedes visibility matters (“klar – nur”) and then warns that overdramatized headlines erode credibility.',
                  ne: 'अनलाइनमा पाठक तान्न चर्को शीर्षक बाध्यता हो भन्ने तर्क Kremer को मात्र हो; Dr. Berger ले अतिरञ्जित शीर्षकले विश्वसनीयता घटाउँछ भन्दै यसको विरोध गर्छिन्।',
                },
              },
            ],
          },
        ],
      },

      // -----------------------------------------------------------------------
      // HÖREN TEIL 3 · Experteninterview (2× · 16 Turns · Items 21–30)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Experteninterview',
        plays: 2,
        preReadSec: 60,
        directionsDe:
          'Sie hören ein Radiointerview mit dem Technikphilosophen Prof. Dr. Matthias Lindemann über künstliche Intelligenz, digitale Öffentlichkeit und kollektives Gedächtnis. Sie hören das Interview ZWEIMAL. Wählen Sie für die Aufgaben 21–30 jeweils die richtige Lösung (a, b oder c). Lesen Sie zuerst das Beispiel.',
        beispiel: {
          num: '0',
          format: 'mc3',
          prompt: 'Worin liegt laut der Moderatorin der aktuelle Anlass für das Gespräch?',
          options: [
            { key: 'a', label: 'a', text: 'In einem neuen Gesetz zum vollständigen Verbot von KI-Texten.' },
            { key: 'b', label: 'b', text: 'In einem neu erschienenen Buch des Gastes über digitale Öffentlichkeit.' },
            { key: 'c', label: 'c', text: 'In einem historischen Archivfund aus dem 19. Jahrhundert.' },
          ],
          answer: 'b',
        },
        clips: [
          {
            label: 'Interview · Prof. Dr. Matthias Lindemann über KI, Sprache & Erinnerung',
            turns: [
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Herr Professor Lindemann, in Ihrem neuen Buch „Die entliehene Stimme“ beschäftigen Sie sich als Technikphilosoph damit, wie generative KI unsere Öffentlichkeit und unser historisches Gedächtnis umbaut. In Talkshows hört man oft zwei Extreme: Die einen feiern den größten Produktivitätssprung seit dem Buchdruck, die anderen warnen vor dem Ende menschlichen Denkens. Wo ordnen Sie sich ein?',
                marks: [
                  ['Die einen feiern den größten Produktivitätssprung seit dem Buchdruck, die anderen warnen vor dem Ende menschlichen Denkens.', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Beide Lager teilen überraschenderweise denselben Denkfehler: Sie behandeln Technik wie ein Naturereignis, das einfach über uns hereinbricht und dem man nur zujubeln oder ohnmächtig zusehen kann. Historisch gesehen war der Buchdruck jedoch keineswegs bloß ein schnelleres Schreibwerkzeug – er veränderte über Jahrzehnte hinweg erst unsere Institutionen, Urheberrechte und Prüfverfahren. Genau diese mühsame gesellschaftliche Gestaltungsarbeit übersehen sowohl die Euphoriker als auch die Untergangspropheten.',
                marks: [
                  ['Beide Lager teilen überraschenderweise denselben Denkfehler', 'clue'],
                  ['behandeln Technik wie ein Naturereignis', 'answer'],
                  ['diese mühsame gesellschaftliche Gestaltungsarbeit übersehen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Sie schreiben besonders eindringlich über die Sprache, die aus großen Sprachmodellen stammt. Kritiker bemängeln ja vor allem sachliche Fehler, sogenannte Halluzinationen. Ist das aus Ihrer Sicht wirklich das gravierendste Risiko?',
                marks: [
                  ['sachliche Fehler, sogenannte Halluzinationen', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Erfindungen falscher Fakten sind zweifellos gefährlich, lassen sich technisch aber zunehmend eindämmen. Philosophisch beunruhigt mich etwas Subtileres: Große Sprachmodelle liefern standardmäßig eine makellos geglättete Durchschnittsprosa, die immer souverän klingt, selbst wenn sie ins Leere läuft. Wenn wir uns im Alltag daran gewöhnen, dass Texte ohne erkennbares Ringen, ohne Zögern und ohne individuelle Handschrift entstehen, verlernen wir allmählich, den Unterschied zwischen echtem Urteil und bloß wahrscheinlicher Wortfolge wahrzunehmen.',
                marks: [
                  ['lassen sich technisch aber zunehmend eindämmen', 'trap'],
                  ['makellos geglättete Durchschnittsprosa', 'clue'],
                  ['verlernen wir allmählich, den Unterschied zwischen echtem Urteil und bloß wahrscheinlicher Wortfolge wahrzunehmen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Was bedeutet das konkret für den Journalismus? Viele Redaktionen testen ja bereits KI-Werkzeuge für Kurzmeldungen, Übersetzungen oder das Auswerten großer Datensätze.',
                marks: [
                  ['Kurzmeldungen, Übersetzungen oder das Auswerten großer Datensätze', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Bei der Sichtung tausender Haushaltsdaten oder fremdsprachiger Gerichtsdokumente kann eine Maschine enorm wertvolle Vorarbeit leisten – hier entlastet sie Journalistinnen für gründlichere Recherche. Fragwürdig wird es erst dort, wo Verlage ganze Meinungsstücke oder Lokalberichte automatisiert ausspielen, um Personalkosten zu drücken. Denn ein journalistischer Text lebt davon, dass am Ende ein benennbarer Mensch mit seinem Ruf für Beobachtung, Einordnung und Fehler geradesteht.',
                marks: [
                  ['enorm wertvolle Vorarbeit leisten', 'trap'],
                  ['ein benennbarer Mensch mit seinem Ruf für Beobachtung, Einordnung und Fehler geradesteht', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Viele Medienhäuser reagieren darauf mit Transparenzhinweisen – etwa einem kurzen Vermerk am Artikelende, dass ein Text mithilfe von KI bearbeitet wurde. Reicht so eine Kennzeichnungspflicht aus?',
                marks: [
                  ['Transparenzhinweisen', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Als Mindeststandard ist sie unverzichtbar, gar keine Frage. Doch wir sollten uns nicht der Illusion hingeben, ein winziger Warnhinweis allein schaffe Vertrauen – wir kennen diesen Gewöhnungseffekt längst von den Cookie-Bannern im Netz, die fast jeder ungelesen wegklickt. Wirksamer wäre es, wenn Redaktionen ihre Quellen, Gesprächspartner und Recherchewege offen nachvollziehbar machten, also gewissermaßen ihre Werkstattfenster putzen.',
                marks: [
                  ['Als Mindeststandard ist sie unverzichtbar', 'trap'],
                  ['Gewöhnungseffekt längst von den Cookie-Bannern im Netz, die fast jeder ungelesen wegklickt', 'clue'],
                  ['Quellen, Gesprächspartner und Recherchewege offen nachvollziehbar machten', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Ein zweiter großer Schwerpunkt Ihres Buches ist die Erinnerungskultur. Droht uns durch KI-generierte Bilder historischer Ereignisse eine bewusste Geschichtsfälschung im großen Stil?',
                marks: [
                  ['bewusste Geschichtsfälschung im großen Stil', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Gezielte Fälschungen hat es leider schon zu Zeiten der analogen Dunkelkammer gegeben. Das eigentlich Neue ist ein schleichender Verlust an Beweiskraft: Selbst völlig authentische Fotografien oder Tonaufnahmen lassen sich heute mit einem Achselzucken als „bestimmt von einer KI gebastelt“ abtun. Wenn jedes Dokument unter Generalverdacht gerät, verliert eine Gesellschaft den gemeinsamen Boden, auf dem sie überhaupt noch über historische Tatsachen streiten kann.',
                marks: [
                  ['schon zu Zeiten der analogen Dunkelkammer', 'trap'],
                  ['Selbst völlig authentische Fotografien oder Tonaufnahmen lassen sich heute mit einem Achselzucken als „bestimmt von einer KI gebastelt“ abtun.', 'answer'],
                  ['verliert eine Gesellschaft den gemeinsamen Boden', 'clue'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Archivare fordern deshalb kryptografische Echtheitssiegel schon bei der Kameraaufnahme. Ist das technisch die Rettung?',
                marks: [
                  ['kryptografische Echtheitssiegel', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Solche Herkunftsnachweise sind ein sinnvoller Baustein für künftige Aufnahmen, lösen aber zwei Kernprobleme nicht: Erstens schützen sie nicht die Millionen historischen Dokumente aus dem vorigen Jahrhundert, die lange vor jeder digitalen Signatur entstanden sind. Zweitens hängt die Glaubwürdigkeit selbst des besten technischen Siegels immer von den Institutionen ab – von Archiven, Museen und unabhängigen Redaktionen, denen die Bürgerinnen und Bürger vertrauen können.',
                marks: [
                  ['sinnvoller Baustein für künftige Aufnahmen', 'trap'],
                  ['schützen sie nicht die Millionen historischen Dokumente aus dem vorigen Jahrhundert', 'answer'],
                  ['hängt die Glaubwürdigkeit selbst des besten technischen Siegels immer von den Institutionen ab', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wie steht es um den Umgang mit KI in Schulen und Hochschulen? Manche Lehrende kehren ja aus Sorge vor abgeschriebenen Hausarbeiten zu handgeschriebenen Klausuren zurück.',
                marks: [
                  ['handgeschriebenen Klausuren', 'trap'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Für bestimmte Grundfertigkeiten halte ich stiftbasierte Prüfungen ohne Netzanschluss durchaus für sinnvoll – wer nie selbst einen Gedanken mühsam auf Papier geordnet hat, kann später auch keinen Maschinenentwurf kritisch prüfen. Aber den Kopf in den Sand zu stecken und KI aus dem Unterricht auszusperren, wäre fatal. Viel fruchtbarer sind Prüfungsformate, in denen Studierende einen maschinellen Entwurf zerlegen, Lücken in der Beweisführung offenlegen und ihren eigenen Denkweg mündlich verteidigen müssen.',
                marks: [
                  ['stiftbasierte Prüfungen ohne Netzanschluss durchaus für sinnvoll', 'trap'],
                  ['KI aus dem Unterricht auszusperren, wäre fatal', 'clue'],
                  ['einen maschinellen Entwurf zerlegen, Lücken in der Beweisführung offenlegen und ihren eigenen Denkweg mündlich verteidigen müssen', 'answer'],
                ],
              },
              {
                speaker: 'Moderatorin',
                gender: 'female',
                de: 'Wenn wir zum Schluss fünf Jahre vorausblicken: Was stimmt Sie trotz all dieser Risiken vorsichtig optimistisch?',
                marks: [
                  ['vorsichtig optimistisch', 'clue'],
                ],
              },
              {
                speaker: 'Prof. Lindemann',
                gender: 'male',
                de: 'Mich ermutigt eine paradoxe Gegenbewegung, die ich bei jungen Menschen immer häufiger beobachte: Gerade weil synthetische Inhalte im Netz inflationär und austauschbar werden, wächst die Sehnsucht nach echten Begegnungen, nach Live-Diskussionen, gedruckten Magazinen und nach Stimmen mit spürbarer Haltung. Vielleicht führt uns erst die Überflutung mit glatten Maschinenworten wieder deutlich vor Augen, welchen unersetzlichen Wert menschliche Urteilskraft und geteilte Zeit tatsächlich haben.',
                marks: [
                  ['paradoxe Gegenbewegung', 'clue'],
                  ['wächst die Sehnsucht nach echten Begegnungen, nach Live-Diskussionen, gedruckten Magazinen und nach Stimmen mit spürbarer Haltung', 'answer'],
                  ['welchen unersetzlichen Wert menschliche Urteilskraft und geteilte Zeit tatsächlich haben', 'clue'],
                ],
              },
            ],
            questions: [
              {
                num: 21,
                format: 'mc3',
                prompt: 'Was wirft Prof. Lindemann sowohl den Technik-Euphorikern als auch den scharfen Kritikern vor?',
                options: [
                  { key: 'a', label: 'a', text: 'Sie überschätzen die historische Bedeutung des Buchdrucks.' },
                  { key: 'b', label: 'b', text: 'Sie begreifen technische Entwicklung als schicksalhaft statt als politisch gestaltbar.' },
                  { key: 'c', label: 'c', text: 'Sie stützen ihre Argumente ausschließlich auf wirtschaftliche Interessen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Gemeinsamer-Denkfehler-Falle',
                  en: 'Shared-flaw nuance trap',
                  ne: 'दुवै पक्षको साझा कमजोरी चिन्ने जाल',
                },
                evidence: 'Sie behandeln Technik wie ein Naturereignis, das einfach über uns hereinbricht … Genau diese mühsame gesellschaftliche Gestaltungsarbeit übersehen sowohl die Euphoriker als auch die Untergangspropheten.',
                explain: {
                  en: 'Both camps treat technology like a force of nature (“Naturereignis”) and ignore the slow social work of building rules, rights, and institutions around it.',
                  ne: 'दुवै पक्षले प्रविधिलाई प्राकृतिक घटनाजस्तै अपरिहार्य ठान्छन् र समाजले नियम तथा संस्था बनाएर यसलाई आकार दिन सक्छ भन्ने पक्ष बिर्सन्छन्।',
                },
              },
              {
                num: 22,
                format: 'mc3',
                prompt: 'Worin sieht Prof. Lindemann die langfristig gefährlichere Nebenwirkung KI-generierter Sprache?',
                options: [
                  { key: 'a', label: 'a', text: 'In frei erfundenen Fakten, die sich technisch niemals korrigieren lassen.' },
                  { key: 'b', label: 'b', text: 'In der zunehmenden Verdrängung kleinerer europäischer Sprachen.' },
                  { key: 'c', label: 'c', text: 'Dass makellos formulierte Texte das Gespür für eigenständiges menschliches Urteil abstumpfen.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Host-Framing-Falle',
                  en: 'Host-framing trap',
                  ne: 'प्रश्नकर्ताको फ्रेममा फस्ने जाल',
                },
                evidence: 'verlernen wir allmählich, den Unterschied zwischen echtem Urteil und bloß wahrscheinlicher Wortfolge wahrzunehmen.',
                explain: {
                  en: 'The host asks about factual errors (“Halluzinationen”), which Lindemann says can increasingly be curbed; his deeper philosophical worry is slick, effortless average prose dulling our ability to tell real judgment from probable word strings.',
                  ne: 'प्रश्नकर्ताले गलत तथ्य („Halluzinationen“) उठाउँछिन्, तर प्रोफेसरका अनुसार त्यो प्राविधिक रूपमा कम हुँदै जान्छ; गहिरो जोखिम चाहिँ चिल्ला मेसिनका वाक्यले मान्छेको आफ्नै विवेक छुट्ट्याउने क्षमता भुत्ते पार्नु हो।',
                },
              },
              {
                num: 23,
                format: 'mc3',
                prompt: 'Wie grenzt Prof. Lindemann den sinnvollen vom problematischen KI-Einsatz im Journalismus ab?',
                options: [
                  { key: 'a', label: 'a', text: 'KI darf beim Auswerten großer Datenmengen helfen, nicht aber persönliche Verantwortung für Berichte ersetzen.' },
                  { key: 'b', label: 'b', text: 'KI sollte allein im Lokaljournalismus genutzt werden, während politische Analysen menschlich bleiben.' },
                  { key: 'c', label: 'c', text: 'Redaktionen sollten KI vollständig meiden, da sonst sofort Personalkosten steigen.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Bereiche-Vertausch-Falle',
                  en: 'Domain-swap trap',
                  ne: 'क्षेत्र साटफेर गर्ने जाल',
                },
                evidence: 'Bei der Sichtung tausender Haushaltsdaten … kann eine Maschine enorm wertvolle Vorarbeit leisten … Denn ein journalistischer Text lebt davon, dass am Ende ein benennbarer Mensch mit seinem Ruf … geradesteht.',
                explain: {
                  en: 'He welcomes AI for screening large datasets and foreign documents as prep work, but opposes automating local reports or opinion pieces where an identifiable human must stand behind the journalism.',
                  ne: 'ठूलो डेटा र कागजात छान्न एआई उपयोगी पूर्वतयारी हो, तर स्थानीय रिपोर्ट वा विचार लेख्न मान्छेको उत्तरदायित्व र विश्वसनीयता हटाउनु हुँदैन।',
                },
              },
              {
                num: 24,
                format: 'mc3',
                prompt: 'Warum hält Prof. Lindemann reine KI-Kennzeichnungshinweise am Ende von Artikeln für unzureichend?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie rechtlich nicht durchsetzbar und technisch zu kostspielig sind.' },
                  { key: 'b', label: 'b', text: 'Weil das Publikum sich rasch an solche Hinweise gewöhnt und sie kaum noch beachtet.' },
                  { key: 'c', label: 'c', text: 'Weil Leserinnen und Leser gar kein Interesse an der Herkunft von Artikeln haben.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Analogie-Verständnis-Falle',
                  en: 'Analogy-decoding trap',
                  ne: 'उदाहरणको अर्थ बुझ्ने जाल',
                },
                evidence: 'wir kennen diesen Gewöhnungseffekt längst von den Cookie-Bannern im Netz, die fast jeder ungelesen wegklickt.',
                explain: {
                  en: 'He calls labels a needed minimum, yet compares them to cookie banners that people habitually click away without reading — recommending transparent reporting methods instead.',
                  ne: 'उनले सानो सूचना ट्यागलाई इन्टरनेटको कुकी-ब्यानरसँग तुलना गरेका छन्, जुन मान्छेले बानी परेर नपढी हटाइदिन्छन्।',
                },
              },
              {
                num: 25,
                format: 'mc3',
                prompt: 'Was empfiehlt Prof. Lindemann Redaktionen stattdessen zur Stärkung des Vertrauens?',
                options: [
                  { key: 'a', label: 'a', text: 'Ihre Quellen und den Ablauf ihrer Recherche für das Publikum transparent darzulegen.' },
                  { key: 'b', label: 'b', text: 'Auf digitale Ausgaben zu verzichten und wieder stärker gedruckt zu erscheinen.' },
                  { key: 'c', label: 'c', text: 'Texte erst nach einer staatlichen Qualitätsprüfung freizugeben.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Metapher-Entschlüsselung',
                  en: 'Metaphor-decoding check',
                  ne: 'रूपकको सीधा अर्थ चिन्ने',
                },
                evidence: 'Wirksamer wäre es, wenn Redaktionen ihre Quellen, Gesprächspartner und Recherchewege offen nachvollziehbar machten, also gewissermaßen ihre Werkstattfenster putzen.',
                explain: {
                  en: '“Ihre Werkstattfenster putzen” (cleaning their workshop windows) summarizes making sources, interviewees, and reporting steps openly traceable.',
                  ne: '„Werkstattfenster putzen“ (कार्यशालाको झ्याल सफा गर्नु) को सीधा अर्थ स्रोत, कुराकानी गरिएका व्यक्ति र खोजको प्रक्रिया पाठकसामु खुला राख्नु हो।',
                },
              },
              {
                num: 26,
                format: 'mc3',
                prompt: 'Welche neuartige Gefahr sieht Prof. Lindemann durch KI-Bilder für die Erinnerungskultur?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass überhaupt erstmals in der Geschichte Fotos manipuliert werden können.' },
                  { key: 'b', label: 'b', text: 'Dass selbst echte historische Belege pauschal als künstlich erzeugt abgetan werden.' },
                  { key: 'c', label: 'c', text: 'Dass Museen ihre analogen Fotosammlungen aus Platzmangel vernichten.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Historische-Konzession-Falle',
                  en: 'Historical-concession trap',
                  ne: 'पुरानो तथ्य र नयाँ जोखिम छुट्याउने जाल',
                },
                evidence: 'Selbst völlig authentische Fotografien oder Tonaufnahmen lassen sich heute mit einem Achselzucken als „bestimmt von einer KI gebastelt“ abtun.',
                explain: {
                  en: 'Option a is contradicted (“schon zu Zeiten der analogen Dunkelkammer”); the genuinely new danger is the “liar’s dividend” — dismissing real authentic records with a shrug as AI-made.',
                  ne: 'फोटो बिगार्ने काम पुरानो डार्करुमकै बेलादेखि थियो; नयाँ खतरा चाहिँ सक्कली ऐतिहासिक प्रमाणलाई पनि „पक्कै एआईले बनाएको“ भनेर सजिलै खारेज गरिदिनु हो।',
                },
              },
              {
                num: 27,
                format: 'mc3',
                prompt: 'Warum reichen kryptografische Echtheitssiegel laut Prof. Lindemann allein nicht aus?',
                options: [
                  { key: 'a', label: 'a', text: 'Weil sie von Kameraherstellern aus Kostengründen abgelehnt werden.' },
                  { key: 'b', label: 'b', text: 'Weil sie nur bei Tonaufnahmen, nicht aber bei Fotografien funktionieren.' },
                  { key: 'c', label: 'c', text: 'Weil sie ältere Archivbestände nicht abdecken und selbst auf vertrauenswürdige Institutionen angewiesen sind.' },
                ],
                answer: 'c',
                trapTag: {
                  de: 'Zwei-Punkte-Synthese',
                  en: 'Two-point synthesis check',
                  ne: 'दुई कारण जोडेर बुझ्ने',
                },
                evidence: 'Erstens schützen sie nicht die Millionen historischen Dokumente aus dem vorigen Jahrhundert … Zweitens hängt die Glaubwürdigkeit selbst des besten technischen Siegels immer von den Institutionen ab',
                explain: {
                  en: 'He lists two exact limits: cryptographic seals cannot protect older 20th-century archives, and any seal is only as credible as the trusted institutions verifying it.',
                  ne: 'उनले दुई स्पष्ट सीमा देखाउँछन्: अघिल्लो शताब्दीका करोडौँ पुराना कागजातमा यो लाग्दैन, र प्राविधिक छापको भरोसा पनि भरपर्दा संस्थामाथि नै टिकेको हुन्छ।',
                },
              },
              {
                num: 28,
                format: 'mc3',
                prompt: 'Wie bewertet Prof. Lindemann die Rückkehr zu handgeschriebenen Prüfungen ohne Internet?',
                options: [
                  { key: 'a', label: 'a', text: 'Er hält sie für völlig veraltet und wirkungslos.' },
                  { key: 'b', label: 'b', text: 'Er sieht darin einen nützlichen Teilbereich, warnt aber davor, KI insgesamt aus dem Unterricht auszuschließen.' },
                  { key: 'c', label: 'c', text: 'Er fordert, alle schriftlichen Hausarbeiten vollständig durch solche Klausuren zu ersetzen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Schwarz-Weiß-Falle',
                  en: 'All-or-nothing trap',
                  ne: 'एकातर्फी बनाउने जाल',
                },
                evidence: 'Für bestimmte Grundfertigkeiten halte ich stiftbasierte Prüfungen ohne Netzanschluss durchaus für sinnvoll … Aber den Kopf in den Sand zu stecken und KI aus dem Unterricht auszusperren, wäre fatal.',
                explain: {
                  en: 'He gives a balanced C2 verdict: pen-and-paper tests make sense for basic thinking skills, yet banning AI completely from education would be a serious mistake (“fatal”).',
                  ne: 'उनको धारणा सन्तुलित छ: आधारभूत सोचाइ अभ्यासका लागि कलम–कागज परीक्षा उपयोगी छ, तर पढाइबाट एआईलाई पूरै बाहिर राख्नु घातक हुन्छ।',
                },
              },
              {
                num: 29,
                format: 'mc3',
                prompt: 'Welche Prüfungsform empfiehlt Prof. Lindemann für Hochschulen besonders?',
                options: [
                  { key: 'a', label: 'a', text: 'Studierende sollen KI-Entwürfe kritisch prüfen, Schwächen aufzeigen und ihre eigene Argumentation im Gespräch vertreten.' },
                  { key: 'b', label: 'b', text: 'Studierende sollen eigene Sprachmodelle programmieren, um deren Fehlerquote zu senken.' },
                  { key: 'c', label: 'c', text: 'Studierende sollen ausschließlich klassische Literatur ohne technische Hilfsmittel interpretieren.' },
                ],
                answer: 'a',
                trapTag: {
                  de: 'Konkretisierungs-Match',
                  en: 'Concrete-proposal match',
                  ne: 'ठोस प्रस्ताव मिलान',
                },
                evidence: 'in denen Studierende einen maschinellen Entwurf zerlegen, Lücken in der Beweisführung offenlegen und ihren eigenen Denkweg mündlich verteidigen müssen.',
                explain: {
                  en: 'He recommends assessments where students dissect a machine-generated draft, expose reasoning gaps, and defend their own line of thought orally.',
                  ne: 'विद्यार्थीले मेसिनले बनाएको मस्यौदाको कमजोरी केलाउने र आफ्नो तर्क मौखिक रूपमा बचाउ गर्ने परीक्षा ढाँचा सबैभन्दा प्रभावकारी हुने उनको सुझाव छ।',
                },
              },
              {
                num: 30,
                format: 'mc3',
                prompt: 'Was gibt Prof. Lindemann am Ende des Interviews Anlass zu vorsichtigem Optimismus?',
                options: [
                  { key: 'a', label: 'a', text: 'Dass synthetische Inhalte im Netz gesetzlich bald stark begrenzt werden.' },
                  { key: 'b', label: 'b', text: 'Dass die Flut glatter KI-Texte gerade bei Jüngeren das Bedürfnis nach authentischer menschlicher Begegnung stärkt.' },
                  { key: 'c', label: 'c', text: 'Dass junge Menschen digitale Medien zunehmend meiden und kaum noch online lesen.' },
                ],
                answer: 'b',
                trapTag: {
                  de: 'Paradoxon-vs.-Übertreibung-Falle',
                  en: 'Paradox-vs.-exaggeration trap',
                  ne: 'विरोधाभास र अतिरञ्जना छुट्याउने जाल',
                },
                evidence: 'Gerade weil synthetische Inhalte im Netz inflationär und austauschbar werden, wächst die Sehnsucht nach echten Begegnungen, nach Live-Diskussionen, gedruckten Magazinen und nach Stimmen mit spürbarer Haltung.',
                explain: {
                  en: 'He points to a paradoxical counter-trend: the oversupply of interchangeable synthetic content makes young people crave genuine live discussions, print magazines, and distinct human voices — not that they quit reading online altogether (c).',
                  ne: 'उनी एउटा रमाइलो विपरीत लहर देखाउँछन्: एआईका उस्तै र कृत्रिम सामग्री बढ्दै जाँदा युवाहरूमा वास्तविक भेटघाट, प्रत्यक्ष बहस र स्पष्ट धारणा भएका मानवीय आवाजप्रतिको चाहना झन् बढ्दै गएको छ।',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL LESEN · 80 Minuten · 4 Teile · 30 Aufgaben
  // ===========================================================================
  lesen: {
    minutes: 80,
    parts: [
      // -----------------------------------------------------------------------
      // LESEN TEIL 1 · Kommentar / Feuilleton (25 Min. · 7 Absätze · 10 MC4)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Kommentar / Feuilleton',
        suggestedMin: 25,
        directionsDe:
          'Lesen Sie den folgenden Feuilleton-Kommentar aus einer Wochenzeitung. Wählen Sie für die Aufgaben 1–10 jeweils die richtige Lösung (a, b, c oder d). Achten Sie genau auf Ironie, Zwischentöne und die Haltung des Autors.',
        documents: [
          {
            docType: 'article',
            header: 'Das Echo im Maschinenraum der Öffentlichkeit',
            subhead: 'Feuilleton-Kommentar · Warum unsere Debatten immer lauter werden, während das gemeinsame Gespräch leiser wird',
            paragraphs: [
              {
                de: 'Man könnte beinahe meinen, wir lebten im goldenen Zeitalter der öffentlichen Vernunft: Nie zuvor konnten so viele Bürgerinnen und Bürger binnen Sekunden auf politische Reden reagieren, Quellen verlinken und vermeintliche Fehlschlüsse in Echtzeit zerpflücken. Jeder Kommentarbereich gleicht einer permanent tagenden Volksversammlung, in der niemand mehr auf das Wohlwollen eines Chefredakteurs warten muss, um gehört zu werden. Doch wer auch nur eine Viertelstunde durch diese digitale Agora scrollt, stößt auf ein eigentümliches Phänomen: Trotz ohrenbetäubender Lautstärke entsteht bemerkenswert selten so etwas wie ein gemeinsames Gespräch.',
                marks: [
                  ['goldenen Zeitalter der öffentlichen Vernunft', 'trap'],
                  ['permanent tagenden Volksversammlung', 'clue'],
                  ['Trotz ohrenbetäubender Lautstärke entsteht bemerkenswert selten so etwas wie ein gemeinsames Gespräch.', 'answer'],
                ],
              },
              {
                de: 'Wer die Schuld daran reflexhaft der moralischen Verrohung einzelner Nutzer zuschiebt, macht es sich zu leicht. Denn öffentliche Kommunikation findet nicht im luftleeren Raum statt; sie folgt stets der Architektur jener Medien, die sie tragen. Wo die gedruckte Tageszeitung des zwanzigsten Jahrhunderts ein träges, aber gemeinsames Tagespensum an Themen setzte und zwischen Bericht, Glosse und Leserbrief erkennbar trennte, belohnen moderne Empfehlungssysteme das rasche Auslösen starker Affekte. Nicht das stichhaltigste Argument gewinnt dort Reichweite, sondern jene Zuspitzung, die innerhalb von drei Sekunden zum wütenden Widerspruch oder triumphierenden Weiterleiten reizt.',
                marks: [
                  ['moralischen Verrohung einzelner Nutzer zuschiebt, macht es sich zu leicht', 'answer'],
                  ['folgt stets der Architektur jener Medien, die sie tragen', 'answer'],
                  ['belohnen moderne Empfehlungssysteme das rasche Auslösen starker Affekte', 'clue'],
                ],
              },
              {
                de: 'Diese technische Taktung bleibt nicht ohne Folgen für unsere Sprache. In einem Umfeld, in dem Aufmerksamkeit die knappste Währung ist, geraten Zwischentöne unter Verdacht. Konjunktive, abwägende Nebensätze oder ein eingestandenes „Ich weiß es noch nicht genau“ wirken im sekündlichen Nachrichtenstrom rasch wie Schwäche oder Ausflucht. An ihre Stelle tritt ein Vokabular der dauerhaften Zuspitzung: Aus einem handwerklichen Planungsfehler wird sofort ein „Skandal“, aus einer sachlichen Meinungsverschiedenheit eine „Spaltung“, und jeder politische Gegner verwandelt sich in eine „Gefahr“. Wer ständig im Superlativ redet, verliert freilich rasch die sprachlichen Mittel, um tatsächliche Krisen noch von alltäglichen Reibungen zu unterscheiden.',
                marks: [
                  ['geraten Zwischentöne unter Verdacht', 'clue'],
                  ['wirken im sekündlichen Nachrichtenstrom rasch wie Schwäche oder Ausflucht', 'answer'],
                  ['verliert freilich rasch die sprachlichen Mittel, um tatsächliche Krisen noch von alltäglichen Reibungen zu unterscheiden', 'answer'],
                ],
              },
              {
                de: 'Noch folgenreicher ist die Veränderung unseres kollektiven Zeitempfindens. Demokratische Öffentlichkeit benötigt Gedächtnis: Sie lebt davon, dass Versprechen aus dem Vorjahr heute noch überprüft und historische Erfahrungen für aktuelle Entscheidungen fruchtbar gemacht werden. Die Logik der unendlichen Zeitachse kennt jedoch fast nur das unmittelbare Jetzt. Eine Empörungswelle, die gestern sämtliche Titelseiten und Talkshows beherrschte, ist vierzehn Tage später wie weggespült – nicht weil das zugrunde liegende Problem gelöst wäre, sondern weil bereits der nächste Aufreger die Bildschirme füllt. Paradigmatisch dafür steht eine Politik, die ihre Handlungsfähigkeit zunehmend an schnellen Wortmeldungen statt an geduldiger Gesetzgebung misst.',
                marks: [
                  ['Demokratische Öffentlichkeit benötigt Gedächtnis', 'clue'],
                  ['nicht weil das zugrunde liegende Problem gelöst wäre, sondern weil bereits der nächste Aufreger die Bildschirme füllt', 'answer'],
                  ['an schnellen Wortmeldungen statt an geduldiger Gesetzgebung misst', 'answer'],
                ],
              },
              {
                de: 'Es wäre gleichwohl nostalgische Verklärung, die alte Medienwelt vor dem Internet zum verlorenen Paradies auszurufen. Auch die klassische Presseöffentlichkeit war keineswegs ein herrschaftsfreier Salon: Wer nicht über akademische Titel, publizistische Kontakte oder das richtige gesellschaftliche Umfeld verfügte, blieb darin oft unsichtbar. Gerade Randgruppen, lokale Initiativen und internationale Stimmen verdanken dem offenen Netz eine Sichtbarkeit, die ihnen alte Torwächter jahrzehntelang verwehrt hatten. Eine ernsthafte Medienkritik darf daher niemals die demokratische Öffnung der Zugänge zurückdrehen wollen.',
                marks: [
                  ['wäre gleichwohl nostalgische Verklärung', 'answer'],
                  ['keineswegs ein herrschaftsfreier Salon', 'clue'],
                  ['verdanken dem offenen Netz eine Sichtbarkeit, die ihnen alte Torwächter jahrzehntelang verwehrt hatten', 'answer'],
                ],
              },
              {
                de: 'Ebenso wenig hilft jener wohlfeile Appell an die bloße „Medienkompetenz“ jedes Einzelnen, mit dem Plattformkonzerne politische Regulierung seit Jahren auf Distanz halten. Natürlich müssen Schulen Quellenkritik vermitteln, und natürlich trägt jeder Bürger Verantwortung dafür, was er ungeprüft teilt. Doch von einem erschöpften Berufstätigen am Abend zu verlangen, er möge allein mit eigener Willenskraft gegen milliardenschwere Aufmerksamkeitsmaschinen ankommen, gleicht dem Rat an einen Fußgänger, eine sechsspurige Autobahn ohne Ampel eben einfach „achtsamer“ zu überqueren.',
                marks: [
                  ['wohlfeile Appell an die bloße „Medienkompetenz“ jedes Einzelnen', 'clue'],
                  ['mit dem Plattformkonzerne politische Regulierung seit Jahren auf Distanz halten', 'answer'],
                  ['gleicht dem Rat an einen Fußgänger, eine sechsspurige Autobahn ohne Ampel eben einfach „achtsamer“ zu überqueren', 'answer'],
                ],
              },
              {
                de: 'Was wir stattdessen brauchen, ist ein mutiges Nachdenken über die Spielregeln öffentlicher Räume – analog wie digital. Dazu gehören gut finanzierte, unabhängige Lokalredaktionen, die auch dann im Stadtrat sitzen, wenn kein Skandal lockt; dazu gehören gemeinwohlorientierte digitale Plattformen, deren Sortierlogik nicht an Werbeerlöse gekoppelt ist; und dazu gehört schließlich eine kulturelle Wiederentdeckung der Verlangsamung. Eine Gesellschaft, die sich Zeit für Widerspruch ohne sofortige Empörung nimmt, verliert nichts an Lebendigkeit – sie gewinnt erst jene Urteilskraft zurück, ohne die Freiheit im Lärm verhallt.',
                marks: [
                  ['unabhängige Lokalredaktionen, die auch dann im Stadtrat sitzen, wenn kein Skandal lockt', 'clue'],
                  ['deren Sortierlogik nicht an Werbeerlöse gekoppelt ist', 'answer'],
                  ['Wiederentdeckung der Verlangsamung', 'clue'],
                  ['gewinnt erst jene Urteilskraft zurück, ohne die Freiheit im Lärm verhallt', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 1,
            format: 'mc4',
            prompt: 'Welchen Eindruck vermittelt der Autor im ersten Absatz über die digitale Debattenkultur?',
            options: [
              { key: 'a', label: 'a', text: 'Er bewundert, dass endlich eine echte Volksversammlung ohne Chefredakteure entstanden ist.' },
              { key: 'b', label: 'b', text: 'Er stellt ironisch fest, dass die enorme Fülle an Stimmen kaum zu einem wirklichen Austausch führt.' },
              { key: 'c', label: 'c', text: 'Er fordert, dass Kommentarfunktionen im Internet wieder unter redaktionelle Kontrolle gestellt werden.' },
              { key: 'd', label: 'd', text: 'Er bemängelt, dass zu wenige Bürgerinnen und Bürger technische Zugänge zu Debatten besitzen.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Ironie-Auftakt-Falle',
              en: 'Ironic-opener trap',
              ne: 'सुरुको व्यङ्ग्य बुझ्ने जाल',
            },
            evidence: 'Man könnte beinahe meinen, wir lebten im goldenen Zeitalter der öffentlichen Vernunft … Trotz ohrenbetäubender Lautstärke entsteht bemerkenswert selten so etwas wie ein gemeinsames Gespräch.',
            explain: {
              en: '“Man könnte beinahe meinen” signals biting irony: despite endless loud commentary, genuine shared dialogue almost never takes place.',
              ne: '„Man könnte beinahe meinen“ ले स्पष्ट व्यङ्ग्य जनाउँछ: जताततै हल्ला र कमेन्ट धेरै भए पनि साँचो साझा संवाद विरलै हुन्छ।',
            },
          },
          {
            num: 2,
            format: 'mc4',
            prompt: 'Warum hält der Autor den Verweis auf die „moralische Verrohung einzelner Nutzer“ (Absatz 2) für unzureichend?',
            options: [
              { key: 'a', label: 'a', text: 'Weil die meisten Nutzerinnen und Nutzer in sozialen Medien grundsätzlich höflich bleiben.' },
              { key: 'b', label: 'b', text: 'Weil nicht nur individuelles Fehlverhalten, sondern vor allem die Anreizstruktur der Plattformen den Ton bestimmt.' },
              { key: 'c', label: 'c', text: 'Weil gedruckte Tageszeitungen früher genauso stark auf schnelle Empörung gesetzt haben.' },
              { key: 'd', label: 'd', text: 'Weil sich die Moral der Gesellschaft überhaupt nicht durch Medien beeinflussen lässt.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Struktur-vs.-Individuum-Falle',
              en: 'Structure-vs.-individual trap',
              ne: 'व्यक्ति र संरचना छुट्याउने जाल',
            },
            evidence: 'Wer die Schuld daran reflexhaft der moralischen Verrohung einzelner Nutzer zuschiebt, macht es sich zu leicht. Denn öffentliche Kommunikation … folgt stets der Architektur jener Medien, die sie tragen.',
            explain: {
              en: 'Blaming individual rudeness misses the systemic cause: recommendation systems actively reward rapid emotional provocation over well-grounded arguments.',
              ne: 'केवल व्यक्तिगत अभद्रतालाई दोष दिनु अपूरो हो, किनकि प्लेटफर्मको डिजाइनले नै तुरुन्त आक्रोश जगाउने कुरालाई बढी फैलाइदिन्छ।',
            },
          },
          {
            num: 3,
            format: 'mc4',
            prompt: 'Welche sprachliche Gefahr beschreibt der Autor im dritten Absatz?',
            options: [
              { key: 'a', label: 'a', text: 'Dass der ständige Gebrauch übersteigerter Begriffe die Unterscheidung zwischen Alltagskonflikten und echten Krisen erschwert.' },
              { key: 'b', label: 'b', text: 'Dass Grammatikregeln wie der Konjunktiv in den Schulen nicht mehr unterrichtet werden.' },
              { key: 'c', label: 'c', text: 'Dass Fachbegriffe aus der Technik die alltägliche Umgangssprache vollständig verdrängen.' },
              { key: 'd', label: 'd', text: 'Dass Journalistinnen aus Angst vor Kritik keine klaren Meinungen mehr äußern.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Wort-Echo-Falle (Konjunktive)',
              en: 'Keyword-echo trap (“Konjunktive”)',
              ne: 'शब्द दोहोरिने जाल (“Konjunktive”)',
            },
            evidence: 'Wer ständig im Superlativ redet, verliert freilich rasch die sprachlichen Mittel, um tatsächliche Krisen noch von alltäglichen Reibungen zu unterscheiden.',
            explain: {
              en: 'Constant linguistic inflation (“Skandal”, “Spaltung”, “Gefahr”) leaves society unable to distinguish genuine crises from ordinary friction. Option b misreads the mention of “Konjunktive” (nuance, not school curricula).',
              ne: 'सधैँ अतिरञ्जित शब्द („Skandal“, „Gefahr“) चलाइरहँदा साँचो सङ्कट र सामान्य मतभेद छुट्याउने भाषिक क्षमता नै हराउँछ। विकल्प b मा „Konjunktive“ शब्द मिल्दैमा स्कुलको पाठ्यक्रमको कुरा छैन।',
            },
          },
          {
            num: 4,
            format: 'mc4',
            prompt: 'Warum verlieren laut Absatz 3 vorsichtige Formulierungen wie „Ich weiß es noch nicht genau“ an Ansehen?',
            options: [
              { key: 'a', label: 'a', text: 'Weil wissenschaftliche Studien heute zu jedem Thema sofort eindeutige Antworten liefern.' },
              { key: 'b', label: 'b', text: 'Weil Plattformen unsichere Aussagen technisch automatisch ausblenden.' },
              { key: 'c', label: 'c', text: 'Weil sie im schnellen Kampf um Aufmerksamkeit leicht als Unsicherheit oder Ausweichen gedeutet werden.' },
              { key: 'd', label: 'd', text: 'Weil Leserinnen und Leser grundsätzlich keine längeren Nebensätze mehr verstehen.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ursachen-Präzisions-Match',
              en: 'Precise-cause check',
              ne: 'सटीक कारण मिलान',
            },
            evidence: 'Konjunktive, abwägende Nebensätze oder ein eingestandenes „Ich weiß es noch nicht genau“ wirken im sekündlichen Nachrichtenstrom rasch wie Schwäche oder Ausflucht.',
            explain: {
              en: 'In a second-by-second news feed competing for scarce attention, careful hedging is quickly misread as weakness (“Schwäche”) or evasion (“Ausflucht”).',
              ne: 'सेकेन्ड-सेकेन्डमा बदलिने न्युजफिडमा सावधान वा तौलिएको अभिव्यक्तिलाई तुरुन्तै कमजोरी वा पन्छिने बहाना ठानिने हुनाले यसको कदर घट्छ।',
            },
          },
          {
            num: 5,
            format: 'mc4',
            prompt: 'Was passiert laut dem vierten Absatz typischerweise mit großen Aufregerthemen nach kurzer Zeit?',
            options: [
              { key: 'a', label: 'a', text: 'Sie führen dank des hohen öffentlichen Drucks ungewöhnlich rasch zu soliden Gesetzen.' },
              { key: 'b', label: 'b', text: 'Sie verschwinden ungelöst aus der Wahrnehmung, weil ein neuer Skandal sie verdrängt.' },
              { key: 'c', label: 'c', text: 'Sie werden von Historikerinnen dauerhaft in digitalen Archiven ausgewertet.' },
              { key: 'd', label: 'd', text: 'Sie bleiben über Jahre hinweg auf den Titelseiten präsent.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Gegenteil- & Scheinlösungs-Falle',
              en: 'False-resolution trap',
              ne: 'समस्या समाधान भएको ठान्ने जाल',
            },
            evidence: 'ist vierzehn Tage später wie weggespült – nicht weil das zugrunde liegende Problem gelöst wäre, sondern weil bereits der nächste Aufreger die Bildschirme füllt.',
            explain: {
              en: 'Outrage waves vanish within two weeks not because the underlying issue was solved, but simply because the next controversy crowds the screen.',
              ne: 'दुई हप्तामै ठूला आक्रोशका विषय हराउँछन् — समस्या सुल्झिएर होइन, अर्को नयाँ चर्काचर्कीले स्क्रिन ओगटेको कारणले।',
            },
          },
          {
            num: 6,
            format: 'mc4',
            prompt: 'Welche Entwicklung in der Politik kritisiert der Autor am Ende des vierten Absatzes?',
            options: [
              { key: 'a', label: 'a', text: 'Dass politische Akteure Leistung zunehmend an flinken Kommentaren statt an langfristiger Sacharbeit messen.' },
              { key: 'b', label: 'b', text: 'Dass Parlamente kaum noch Kontakt zu traditionellen Tageszeitungen pflegen.' },
              { key: 'c', label: 'c', text: 'Dass Wahlversprechen heute überhaupt nicht mehr dokumentiert werden.' },
              { key: 'd', label: 'd', text: 'Dass Politikerinnen sich aus den sozialen Netzwerken völlig zurückziehen.' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Paraphrase-Präzision',
              en: 'Tight-paraphrase match',
              ne: 'गहिरो अर्थको सटीक मिलान',
            },
            evidence: 'eine Politik, die ihre Handlungsfähigkeit zunehmend an schnellen Wortmeldungen statt an geduldiger Gesetzgebung misst.',
            explain: {
              en: '“Schnelle Wortmeldungen” (= quick remarks/statements) versus “geduldige Gesetzgebung” (= patient long-term legislative work) directly matches option a.',
              ne: 'धैर्यपूर्ण कानुन निर्माण („geduldige Gesetzgebung“) को सट्टा छिटोछिटो प्रतिक्रिया दिनुलाई नै काम गरेको मान्ने राजनीतिक प्रवृत्तिको आलोचना गरिएको छ।',
            },
          },
          {
            num: 7,
            format: 'mc4',
            prompt: 'Wie bewertet der Autor im fünften Absatz die traditionelle Medienöffentlichkeit vor dem Internet?',
            options: [
              { key: 'a', label: 'a', text: 'Er sehnt sich nach ihr zurück, weil dort sachlicher und gerechter diskutiert wurde.' },
              { key: 'b', label: 'b', text: 'Er lehnt sie pauschal ab, weil sie ausschließlich Propaganda verbreitet habe.' },
              { key: 'c', label: 'c', text: 'Er warnt vor ihrer Idealisierung, da sie viele gesellschaftliche Stimmen systematisch ausschloss.' },
              { key: 'd', label: 'd', text: 'Er behauptet, sie habe überhaupt keine festen Zugangshürden gekannt.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Nostalgie-Gegenprobe-Falle',
              en: 'Anti-nostalgia nuance trap',
              ne: 'पुरानो समयको प्रशंसा ठान्ने जाल',
            },
            evidence: 'Es wäre gleichwohl nostalgische Verklärung, die alte Medienwelt vor dem Internet zum verlorenen Paradies auszurufen … Wer nicht über akademische Titel, publizistische Kontakte … verfügte, blieb darin oft unsichtbar.',
            explain: {
              en: 'He firmly resists romanticizing the pre-internet press: old gatekeepers excluded voices without degrees or connections, and the open web brought welcome visibility to marginalized groups.',
              ne: 'उनले इन्टरनेटअघिको मिडियालाई आदर्श युग मान्नु भ्रम हो भनी स्पष्ट पारेका छन्, किनकि त्यतिबेला धेरै समुदाय र स्थानीय आवाज बाहिरै पारिएका थिए।',
            },
          },
          {
            num: 8,
            format: 'mc4',
            prompt: 'Weshalb steht der Autor dem häufigen Ruf nach mehr individueller „Medienkompetenz“ (Absatz 6) skeptisch gegenüber?',
            options: [
              { key: 'a', label: 'a', text: 'Weil er Quellenkritik im Schulunterricht für überflüssig hält.' },
              { key: 'b', label: 'b', text: 'Weil Plattformkonzerne damit strukturelle Regulierung abwehren und die Last einseitig den Nutzern aufbürden.' },
              { key: 'c', label: 'c', text: 'Weil ältere Menschen seiner Meinung nach keine neuen digitalen Fähigkeiten mehr erlernen können.' },
              { key: 'd', label: 'd', text: 'Weil die Verantwortung für geteilte Inhalte ausschließlich bei den Lehrkräften liege.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Konzessions-vs.-Hauptkritik-Falle',
              en: 'Concession-vs.-core-critique trap',
              ne: 'आंशिक सहमति र मुख्य आलोचना छुट्याउने जाल',
            },
            evidence: 'jener wohlfeile Appell an die bloße „Medienkompetenz“ jedes Einzelnen, mit dem Plattformkonzerne politische Regulierung seit Jahren auf Distanz halten.',
            explain: {
              en: 'He explicitly endorses school media literacy (“Natürlich müssen Schulen Quellenkritik vermitteln”), ruling out a, and criticizes how big tech uses “individual literacy” to dodge regulation.',
              ne: 'स्कुलमा स्रोत जाँच सिकाउनुपर्छ भन्ने त उनी स्वीकार्छन्, तर ठूला कम्पनीले कानुनी नियम छल्न सारा बोझ सामान्य प्रयोगकर्तामाथि थुपार्नु गलत मान्छन्।',
            },
          },
          {
            num: 9,
            format: 'mc4',
            prompt: 'Was soll der Vergleich mit der „sechsspurigen Autobahn ohne Ampel“ am Ende von Absatz 6 veranschaulichen?',
            options: [
              { key: 'a', label: 'a', text: 'Dass der moderne Straßenverkehr genauso gefährlich ist wie das Internet.' },
              { key: 'b', label: 'b', text: 'Dass das bloße Tempo digitaler Leitungen technisch gedrosselt werden muss.' },
              { key: 'c', label: 'c', text: 'Dass individuelle Aufmerksamkeit überfordert ist, solange grundlegende Schutzregeln im System fehlen.' },
              { key: 'd', label: 'd', text: 'Dass Berufstätige abends grundsätzlich auf Nachrichten verzichten sollten.' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Wörtliche-Lesart-Falle',
              en: 'Literal-metaphor trap',
              ne: 'विम्बलाई शाब्दिक रूपमा बुझ्ने जाल',
            },
            evidence: 'gleicht dem Rat an einen Fußgänger, eine sechsspurige Autobahn ohne Ampel eben einfach „achtsamer“ zu überqueren.',
            explain: {
              en: 'The highway-without-traffic-lights analogy shows how absurd it is to demand personal willpower alone when systemic safeguards are missing.',
              ne: 'ट्राफिक बत्ती नभएको ६-लेन राजमार्गमा „अलि होसियार भएर बाटो काट्नु“ भन्नुजस्तै संरचनागत सुरक्षा नियम बिना सामान्य मान्छेलाई मात्र सचेत हुन भन्नु अव्यावहारिक हो।',
            },
          },
          {
            num: 10,
            format: 'mc4',
            prompt: 'Welche Kombination von Maßnahmen schlägt der Autor im Schlussabsatz für eine lebendige Öffentlichkeit vor?',
            options: [
              { key: 'a', label: 'a', text: 'Staatliche Zensur privater Plattformen, Rückkehr zu gedruckten Zeitungen und verpflichtende Sendepausen.' },
              { key: 'b', label: 'b', text: 'Gesicherte Lokalredaktionen, werbeunabhängige digitale Plattformen und eine Kultur bedachtsamerer Debatten.' },
              { key: 'c', label: 'c', text: 'Höhere Abogebühren für Wochenzeitungen und ein Verbot anonymer Kommentare im Netz.' },
              { key: 'd', label: 'd', text: 'Die Übergabe aller Medienaufsicht an internationale Technikkonzerne.' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Nicht-gesagt-Vorschlag-Falle',
              en: 'Unstated-policy distractor trap',
              ne: 'लेखमा नभएको उपायको जाल',
            },
            evidence: 'gut finanzierte, unabhängige Lokalredaktionen … gemeinwohlorientierte digitale Plattformen, deren Sortierlogik nicht an Werbeerlöse gekoppelt ist … kulturelle Wiederentdeckung der Verlangsamung.',
            explain: {
              en: 'Paragraph 7 lists exactly three pillars: well-funded local newsrooms, public-interest platforms decoupled from ad revenue, and a cultural rediscovery of slowing down. Censorship or anonymity bans are never mentioned.',
              ne: 'अन्तिम अनुच्छेदले ठ्याक्कै तीन उपाय राख्छ: बलियो स्थानीय पत्रकारिता, विज्ञापन-निर्भर नरहेका सार्वजनिक प्लेटफर्म र हतार नगरी सोचविचार गर्ने बहस संस्कृति।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 2 · Textabschnitte zuordnen (20 Min. · 4 Abschnitte · 6 Items)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Textabschnitte zuordnen',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie die vier Abschnitte (a–d) eines Essays über Erinnerungskultur, Sprache und digitale Archive. Ordnen Sie den Aussagen 11–16 jeweils den genau passenden Abschnitt (a, b, c oder d) zu.',
        documents: [
          {
            docType: 'opinions',
            header: 'Vier Abschnitte (a–d) · Gedächtnis im Umbruch: Wie Gesellschaften erinnern und vergessen',
            cards: [
              {
                key: 'a',
                title: 'Abschnitt a · Vom Denkmal zum Dialog',
                meta: 'Öffentlicher Raum & Gedenkformen',
                de: 'Lange Zeit verstand sich das öffentliche Denkmal als steinerner Schlussstrich: Ein bronzener Sockel auf dem Hauptplatz sollte festschreiben, wessen Ruhm oder Leid eine Nation künftig zu ehren hatte. Doch Kunsthistoriker haben früh auf das eigentümliche Schicksal solcher Monumente hingewiesen – kaum etwas wird im Alltag schneller übersehen als ein vertrautes Denkmal, an dem Passanten täglich auf dem Weg zur Straßenbahn vorbeigehen. Neuere Konzepte der Erinnerungskultur setzen deshalb auf bewusste Unterbrechungen im Stadtbild: dezentrale Gedenktafeln vor Wohnhäusern, temporäre Klanginstallationen oder offene Stadtteilarchive, die Bürgerinnen und Bürger zur eigenen Spurensuche einladen. Erst dort, wo Erinnerung Reibung erzeugt und Fragen offenlässt, statt fertige Antworten in Granit zu meißeln, bleibt sie als demokratischer Prozess wirksam.',
                marks: [
                  ['kaum etwas wird im Alltag schneller übersehen als ein vertrautes Denkmal', 'answer'],
                  ['setzen deshalb auf bewusste Unterbrechungen im Stadtbild', 'clue'],
                  ['Reibung erzeugt und Fragen offenlässt, statt fertige Antworten in Granit zu meißeln', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Abschnitt b · Das vergessliche digitale Archiv',
                meta: 'Technikgeschichte & Datenerhalt',
                de: 'Unser Zeitalter wiegt sich in der trügerischen Gewissheit, erstmals nichts mehr zu verlieren: Jedes Foto, jede Ratsdebatte und jede persönliche Nachricht landet scheinbar ewig abrufbar in riesigen Rechenzentren. Archivwissenschaftler sprechen indes nüchtern vom drohenden „digitalen dunklen Zeitalter“. Während säurefreies Papier und gut gelagertes Pergament Jahrhunderte überdauern, genügen bei digitalen Beständen oft zwei Jahrzehnte, bis Speichermedien verwittern, Dateiformate veralten oder kommerzielle Plattformen ihre Dienste schlicht einstellen und Millionen privater wie publizistischer Quellen mit sich in den Abgrund reißen. Dauerhaftes Erinnern im Digitalen entsteht eben nicht durch bloßes massenhaftes Abspeichern, sondern verlangt fortlaufende, kostspielige Datenpflege, offene Standards und eine bewusste Auswahl dessen, was kommende Generationen überhaupt noch lesen können sollen.',
                marks: [
                  ['trügerischen Gewissheit, erstmals nichts mehr zu verlieren', 'clue'],
                  ['Während säurefreies Papier und gut gelagertes Pergament Jahrhunderte überdauern', 'answer'],
                  ['kommerzielle Plattformen ihre Dienste schlicht einstellen', 'clue'],
                  ['verlangt fortlaufende, kostspielige Datenpflege, offene Standards und eine bewusste Auswahl', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Abschnitt c · Sprache als unsichtbares Gedächtnis',
                meta: 'Sprachgeschichte & Bedeutungswandel',
                de: 'Gesellschaften erinnern nicht nur in Museen und Geschichtsbüchern; ihr vielleicht beständigstes Archiv tragen sie unbemerkt in jedem alltäglichen Satz mit sich. Redewendungen, Straßennamen und scheinbar neutrale Verwaltungswörter bewahren historische Machtverhältnisse, Umbrüche und Traumata oft noch lange, nachdem die ursprünglichen Ereignisse verblasst sind. Gerade deshalb verlaufen Debatten über das Umbenennen historischer Plätze oder das Überprüfen belasteter Ausdrücke so leidenschaftlich: Wer ein Wort infrage stellt, berührt selten bloß Grammatik oder Etikette, sondern rüttelt an vertrauten Selbstbildern. Sprachhistoriker raten in solchen Konflikten zur doppelten Nüchternheit – weder sollte man ältere Quellen nachträglich glätten und unkenntlich machen noch übersehen, dass jede Generation das Recht hat, ihren gegenwärtigen öffentlichen Sprachgebrauch kritisch neu auszuhandeln.',
                marks: [
                  ['bewahren historische Machtverhältnisse, Umbrüche und Traumata oft noch lange', 'answer'],
                  ['rüttelt an vertrauten Selbstbildern', 'clue'],
                  ['weder sollte man ältere Quellen nachträglich glätten und unkenntlich machen noch übersehen, dass jede Generation das Recht hat, ihren gegenwärtigen öffentlichen Sprachgebrauch kritisch neu auszuhandeln', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Abschnitt d · Geteilte Erinnerung in der pluralen Stadt',
                meta: 'Einwanderungsgesellschaft & Perspektiven',
                de: 'In europäischen Großstädten sitzen heute Jugendliche in derselben Schulklasse, deren Familiengeschichten über ganz unterschiedliche Kontinente, Diktaturen, Fluchtwege und koloniale Erfahrungen verlaufen. Eine Erinnerungskultur, die sich allein auf familiäre Kontinuität beruft, stößt in einer solchen Einwanderungsgesellschaft unweigerlich an Grenzen. Zugleich warnen Kulturwissenschaftler vor einem unfruchtbaren Wettbewerb der Opfergruppen, in dem ein historisches Unrecht gegen ein anderes aufgerechnet wird. Fruchtbarer erweist sich der Ansatz einer mehrdirektionalen Erinnerung: Er hält die jeweilige historische Besonderheit – etwa die Verantwortung für die Verbrechen des Nationalsozialismus – unverrückbar fest, öffnet aber zugleich Resonanzräume, in denen unterschiedliche biografische Erfahrungen von Ausgrenzung und demokratischer Selbstbehauptung miteinander ins Gespräch kommen können.',
                marks: [
                  ['die sich allein auf familiäre Kontinuität beruft, stößt in einer solchen Einwanderungsgesellschaft unweigerlich an Grenzen', 'answer'],
                  ['unfruchtbaren Wettbewerb der Opfergruppen', 'clue'],
                  ['hält die jeweilige historische Besonderheit', 'answer'],
                  ['öffnet aber zugleich Resonanzräume', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 11,
            format: 'match',
            prompt: 'Im Vergleich zu älteren analogen Schriftträgern sind elektronische Aufzeichnungen überraschend anfällig für technischen Verfall und Verlust.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Kontrast-Paraphrase (analog vs. digital)',
              en: 'Analog-vs.-digital contrast match',
              ne: 'एनालग र डिजिटल तुलना मिलान',
            },
            evidence: 'Während säurefreies Papier und gut gelagertes Pergament Jahrhunderte überdauern, genügen bei digitalen Beständen oft zwei Jahrzehnte, bis Speichermedien verwittern',
            explain: {
              en: 'Section b contrasts centuries-old paper and parchment with digital files that become unreadable within twenty years due to media decay, obsolete formats, and platform closures.',
              ne: 'खण्ड b मा शताब्दीयौँ टिक्ने कागज–चर्मपत्र र २० वर्षमै बिग्रने वा बन्द हुने डिजिटल फाइलबीच स्पष्ट तुलना गरिएको छ।',
            },
          },
          {
            num: 12,
            format: 'match',
            prompt: 'Konflikte über bestimmte Begriffe und Ortsbezeichnungen sind deshalb so emotional, weil sie tief verwurzelte kollektive Gewohnheiten berühren.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Ortsnamen-vs.-Denkmal-Falle',
              en: 'Street-name vs. monument trap',
              ne: 'सडकको नाम र स्मारक छुट्याउने जाल',
            },
            evidence: 'Gerade deshalb verlaufen Debatten über das Umbenennen historischer Plätze oder das Überprüfen belasteter Ausdrücke so leidenschaftlich: Wer ein Wort infrage stellt … rüttelt an vertrauten Selbstbildern.',
            explain: {
              en: 'Although section a discusses urban monuments, only section c explains why renaming squares and revisiting loaded terms sparks intense passion by unsettling familiar self-images.',
              ne: 'खण्ड a ले सहरका स्मारकको कुरा गरे पनि, चोकको नाम र शब्दमाथि बहस हुँदा भावनात्मक प्रतिक्रिया किन आउँछ भन्ने व्याख्या खण्ड c मा मात्र छ।',
            },
          },
          {
            num: 13,
            format: 'match',
            prompt: 'Gerade herkömmliche, dauerhaft präsente Bauwerke laufen Gefahr, im städtischen Alltag kaum noch bewusst wahrgenommen zu werden.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Alltags-Blindheit-Paraphrase',
              en: 'Everyday-invisibility paraphrase',
              ne: 'दैनिक बानीले नदेखिने भाव मिलान',
            },
            evidence: 'kaum etwas wird im Alltag schneller übersehen als ein vertrautes Denkmal, an dem Passanten täglich auf dem Weg zur Straßenbahn vorbeigehen.',
            explain: {
              en: 'Section a cites art historians noting that nothing is overlooked faster than a familiar bronze monument commuters pass every day on their way to the tram.',
              ne: 'खण्ड a मा मान्छेले दैनिक बाटोमा देखिरहने परिचित स्मारकलाई नै सबैभन्दा छिटो बेवास्ता गर्न थाल्छन् भन्ने कुरा स्पष्ट छ।',
            },
          },
          {
            num: 14,
            format: 'match',
            prompt: 'Eine zeitgemäße Gedenkpraxis sollte verschiedene geschichtliche Prägungen miteinander verknüpfen, ohne einzelne historische Verbrechen zu relativieren.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Doppelbedingung-Match',
              en: 'Two-condition match',
              ne: 'दुई सर्तको सटीक मिलान',
            },
            evidence: 'hält die jeweilige historische Besonderheit – etwa die Verantwortung für die Verbrechen des Nationalsozialismus – unverrückbar fest, öffnet aber zugleich Resonanzräume',
            explain: {
              en: 'Section d presents “mehrdirektionale Erinnerung”, keeping the specificity of each historical crime intact while bringing diverse biographical memories into conversation.',
              ne: 'खण्ड d को बहु-दिशात्मक स्मृति („mehrdirektionale Erinnerung“) ले कुनै ऐतिहासिक अपराधलाई सानो नपारी विविध पारिवारिक अनुभवलाई संवादमा ल्याउने कुरा गर्छ।',
            },
          },
          {
            num: 15,
            format: 'match',
            prompt: 'Überlieferte historische Texte sollten unverändert dokumentiert bleiben, auch wenn die heutige Gesellschaft manche darin vorkommende Wörter anders bewertet.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Quellenschutz-vs.-Datenpflege-Falle',
              en: 'Text-preservation vs. data-maintenance trap',
              ne: 'मूल पाठ जोगाउने र डेटा सार्ने छुट्याउने जाल',
            },
            evidence: 'weder sollte man ältere Quellen nachträglich glätten und unkenntlich machen noch übersehen, dass jede Generation das Recht hat, ihren gegenwärtigen öffentlichen Sprachgebrauch kritisch neu auszuhandeln.',
            explain: {
              en: 'Section b deals with preserving digital files technically, while section c specifically warns against retroactively smoothing out older historical texts while affirming today’s right to renegotiate current public language.',
              ne: 'खण्ड b प्राविधिक फाइल संरक्षणबारे हो; पुराना ऐतिहासिक स्रोतलाई पछि गएर काटछाँट वा चिल्लो पार्नु हुँदैन भन्ने स्पष्ट सल्लाह खण्ड c मा छ।',
            },
          },
          {
            num: 16,
            format: 'match',
            prompt: 'Wer elektronische Bestände für die Zukunft sichern will, muss aktiv auswählen und kontinuierlich in offene technische Formate investieren.',
            options: [
              { key: 'a', label: 'a', text: 'Abschnitt a' },
              { key: 'b', label: 'b', text: 'Abschnitt b' },
              { key: 'c', label: 'c', text: 'Abschnitt c' },
              { key: 'd', label: 'd', text: 'Abschnitt d' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Speichern-vs.-Auswählen-Match',
              en: 'Storage-vs.-curation check',
              ne: 'थुपार्ने होइन छानेर जोगाउने मिलान',
            },
            evidence: 'entsteht eben nicht durch bloßes massenhaftes Abspeichern, sondern verlangt fortlaufende, kostspielige Datenpflege, offene Standards und eine bewusste Auswahl',
            explain: {
              en: 'Section b closes by stressing that lasting digital memory requires ongoing upkeep, open standards, and deliberate selection rather than indiscriminate mass storage.',
              ne: 'खण्ड b को अन्त्यमा जथाभावी डेटा थुपारेर होइन, निरन्तर हेरचाह, खुला मापदण्ड र सचेत छनोटबाट मात्र डिजिटल स्मृति सुरक्षित रहने बताइएको छ।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 3 · Absätze einfügen (20 Min. · 6 Lücken [17]–[22] · 7 Absätze a–g)
      // -----------------------------------------------------------------------
      {
        teil: 3,
        title: 'Absätze einfügen',
        suggestedMin: 20,
        directionsDe:
          'Lesen Sie den folgenden technikphilosophischen Essay, aus dem sechs Absätze entfernt wurden. Entscheiden Sie, welcher der sieben Absätze (a–g) jeweils in die Lücken [17]–[22] passt. Ein Absatz bleibt übrig.',
        documents: [
          {
            docType: 'article',
            header: 'Werkzeug, Spiegel oder Mitautor? Zur Philosophie technischer Systeme',
            subhead: 'Essay · Wie Werkzeuge seit dem Buchdruck nicht bloß unsere Hände, sondern unsere Denkgewohnheiten formen',
            paragraphs: [
              {
                de: 'Im Alltagsverständnis gilt Technik zumeist als bloßes Mittel zum Zweck: Ein Hammer fragt nicht, ob er ein Haus baut oder eine Scheibe einschlägt, und ein Taschenrechner rechnet für den ehrlichen Buchhalter genauso zuverlässig wie für den Betrüger. Entscheidend, so lautet diese beruhigende Formel, sei allein die Absicht des Menschen, der das Gerät in die Hand nimmt. [17] Gerade an unscheinbaren Kulturtechniken zeigt sich nämlich, dass Werkzeuge niemals nur stumme Diener bleiben, sondern leise mitbestimmen, welche Ziele wir überhaupt noch für erstrebenswert halten.',
                marks: [
                  ['bloßes Mittel zum Zweck', 'clue'],
                  ['sei allein die Absicht des Menschen', 'clue'],
                  ['Gerade an unscheinbaren Kulturtechniken zeigt sich nämlich, dass Werkzeuge niemals nur stumme Diener bleiben', 'answer'],
                ],
              },
              {
                de: 'Ein klassisches Beispiel dafür liefert die Verbreitung mechanischer Turmuhren in den europäischen Städten des späten Mittelalters. Zuvor richtete sich das tägliche Leben nach Sonnenstand, Jahreszeit und dem Rhythmus der anfallenden Arbeit. [18] Wer seither „Zeit spart“, „Zeit verliert“ oder pünktlich auf die Minute erscheint, bewegt sich in einem Weltbild, das ohne jenes mechanische Räderwerk kaum denkbar gewesen wäre.',
                marks: [
                  ['Verbreitung mechanischer Turmuhren', 'clue'],
                  ['Sonnenstand, Jahreszeit und dem Rhythmus der anfallenden Arbeit', 'clue'],
                  ['Wer seither „Zeit spart“, „Zeit verliert“ oder pünktlich auf die Minute erscheint', 'answer'],
                ],
              },
              {
                de: 'Ein ähnlicher, weit tiefer greifender Umbruch vollzieht sich heute bei jenen digitalen Systemen, die unsere Kommunikation sortieren und Texte mitformulieren. Anders als die Uhr oder die Druckerpresse greifen moderne Empfehlungs- und Sprachsysteme direkt in den Prozess des Urteilens ein. [19] Wer etwa eine Suchmaschine oder ein Schreibprogramm nach einer Zusammenfassung fragt, erhält keine neutrale Bestandsaufnahme, sondern eine statistisch gewichtete Vorauswahl, deren Ausschlusskriterien im Verborgenen bleiben.',
                marks: [
                  ['greifen moderne Empfehlungs- und Sprachsysteme direkt in den Prozess des Urteilens ein', 'clue'],
                  ['erhält keine neutrale Bestandsaufnahme, sondern eine statistisch gewichtete Vorauswahl', 'answer'],
                ],
              },
              {
                de: 'Befürworter automatischer Entscheidungshilfen verweisen demgegenüber gern auf die menschliche Fehlbarkeit: Richter, Ärztinnen und Personalabteilungen ließen sich nachweislich von Müdigkeit, Vorurteilen und Tagesform beeinflussen. Ein datengestütztes Verfahren verspreche daher erstmals gleichmäßige, kühle Objektivität. [20] Historische Ungleichheiten, die in alten Akten, Sprachkorpora oder Gerichtsurteilen schlummern, verschwinden durch ihre Übersetzung in Rechenmodelle nicht, sondern erhalten den unverdienten Glanz mathematischer Unanfechtbarkeit.',
                marks: [
                  ['gleichmäßige, kühle Objektivität', 'clue'],
                  ['Historische Ungleichheiten, die in alten Akten, Sprachkorpora oder Gerichtsurteilen schlummern', 'answer'],
                  ['Glanz mathematischer Unanfechtbarkeit', 'clue'],
                ],
              },
              {
                de: 'Philosophen wie Günter Anders und Hannah Arendt fragten bereits in der Mitte des zwanzigsten Jahrhunderts, ob unsere moralische Vorstellungskraft mit der Reichweite unserer Apparate überhaupt noch Schritt halten könne. [21] Wer komplexe Aufgaben dauerhaft an undurchsichtige Programme delegiert, gewinnt zwar wertvolle Zeit im Kleinen, läuft aber Gefahr, jene Urteilsfähigkeit einzubüßen, die im Zweifelsfall den Mut zum Einspruch verlangt.',
                marks: [
                  ['ob unsere moralische Vorstellungskraft mit der Reichweite unserer Apparate überhaupt noch Schritt halten könne', 'clue'],
                  ['läuft aber Gefahr, jene Urteilsfähigkeit einzubüßen, die im Zweifelsfall den Mut zum Einspruch verlangt', 'answer'],
                ],
              },
              {
                de: 'Daraus folgt keineswegs ein Rückzug in vormoderne Romantik, denn jede menschliche Kultur ist seit ihren Anfängen untrennbar mit Werkzeugen verwoben. Die eigentlich dringliche Frage lautet vielmehr, wie technische Systeme gestaltet sein müssen, damit sie menschliche Autonomie erweitern statt sie allmählich auszuhöhlen. [22] Erst wenn Bürgerinnen und Bürger technische Infrastrukturen wieder als gemeinschaftlich verhandelbare Aufgabe begreifen, bleibt die Maschine das, was sie im besten Sinne sein kann: ein kluges Instrument im Dienst einer wachen Öffentlichkeit.',
                marks: [
                  ['wie technische Systeme gestaltet sein müssen, damit sie menschliche Autonomie erweitern', 'clue'],
                  ['technische Infrastrukturen wieder als gemeinschaftlich verhandelbare Aufgabe begreifen', 'answer'],
                ],
              },
            ],
            extraTexts: [
              {
                key: 'a',
                de: 'Mit dem regelmäßigen Stundenschlag jedoch löste sich die Zeit von der Natur und verwandelte sich in eine messbare, gleichförmige Einheit, die verkauft, geplant und lückenlos überwacht werden konnte.',
              },
              {
                key: 'b',
                de: 'Doch eben jene Verheißung übersieht, dass Algorithmen nicht aus einem luftleeren Himmel fallen, sondern stets anhand menschlicher Vergangenheitsdaten trainiert werden.',
              },
              {
                key: 'c',
                de: 'Eine solche demokratische Technikgestaltung beginnt bei nachvollziehbaren Schnittstellen, transparenten Prüfverfahren und Räumen, in denen auch das bewusste Nein zu einer Automatisierung legitim bleibt.',
              },
              {
                key: 'd',
                de: 'So einleuchtend diese Vorstellung von der völlig neutralen Technik auf den ersten Blick klingen mag, hält sie einer genaueren historischen Prüfung kaum stand.',
              },
              {
                key: 'e',
                de: 'In zahlreichen deutschen Technikmuseen verzeichnen Sonderausstellungen zu historischen Rechenmaschinen und frühen Heimcomputern derzeit übrigens wieder deutlich steigende Besucherzahlen.',
              },
              {
                key: 'f',
                de: 'Sie verändern nicht mehr bloß das Tempo unserer Arbeit, sondern prägen vorab den Horizont dessen, was uns als relevant, plausibel oder überhaupt sagbar erscheint.',
              },
              {
                key: 'g',
                de: 'Diese klassische Sorge stellt sich heute unter umgekehrten Vorzeichen neu: Nicht erst die spektakuläre Großmaschine überfordert uns, sondern die bequeme Abgabe alltäglicher Denk- und Prüfschritte.',
              },
            ],
          },
        ],
        questions: [
          {
            num: 17,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [17]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Demonstrativ- & Widerlegungs-Brücke',
              en: 'Demonstrative rebuttal bridge',
              ne: 'संकेत शब्द र खण्डन जडान',
            },
            evidence: 'sei allein die Absicht des Menschen … [17] Gerade an unscheinbaren Kulturtechniken zeigt sich nämlich',
            explain: {
              en: 'Paragraph d hooks straight back with “diese Vorstellung von der völlig neutralen Technik” and contradicts it, motivating “zeigt sich nämlich” immediately after [17].',
              ne: 'अनुच्छेद d को „diese Vorstellung von der völlig neutralen Technik“ ले अघिल्लो neutral प्रविधिको धारणालाई काट्छ र [17] पछिको „nämlich“ सँग ठ्याक्कै जोडिन्छ।',
            },
          },
          {
            num: 18,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [18]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Chronologische Kontrast-Brücke (Zuvor → Mit … → seither)',
              en: 'Time-shift bridge (“Zuvor” → “Mit” → “seither”)',
              ne: 'समयको क्रम जोड्ने पुल (“Zuvor” → “seither”)',
            },
            evidence: 'Zuvor richtete sich das tägliche Leben nach Sonnenstand … [18] Wer seither „Zeit spart“, „Zeit verliert“',
            explain: {
              en: '“Zuvor” before [18] demands a historical turning point: paragraph a introduces the regular striking of tower clocks (“Stundenschlag”) detaching time from nature, which directly explains “seither” right after [18].',
              ne: '[18] अघिको „Zuvor“ (पहिले) र पछिको „seither“ (त्यसयता) को बीचमा घडीले समयलाई प्रकृतिबाट अलग गरेको ऐतिहासिक मोड अनुच्छेद a ले मात्र पूरा गर्छ।',
            },
          },
          {
            num: 19,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [19]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'f',
            trapTag: {
              de: 'Pronomen- & Beispiel-Brücke (Sie → Wer etwa)',
              en: 'Pronoun & example bridge (“Sie” → “Wer etwa”)',
              ne: 'सर्वनाम र उदाहरण जडान',
            },
            evidence: 'greifen moderne Empfehlungs- und Sprachsysteme direkt in den Prozess des Urteilens ein. [19] Wer etwa eine Suchmaschine oder ein Schreibprogramm',
            explain: {
              en: '“Sie” in paragraph f refers directly to “moderne Empfehlungs- und Sprachsysteme”, explaining how they pre-shape what seems relevant — which “Wer etwa” right after [19] illustrates concretely.',
              ne: 'अनुच्छेद f को „Sie“ ले आधुनिक सिफारिस र भाषा प्रणालीलाई जनाउँछ र त्यसपछिको „Wer etwa“ ले त्यसैको ठोस उदाहरण दिन्छ।',
            },
          },
          {
            num: 20,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [20]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Einwand- & Daten-Brücke (verspreche → Doch eben jene Verheißung)',
              en: 'Counter-pivot bridge (“verspreche” → “Verheißung”)',
              ne: 'वाचा र खण्डन जोड्ने पुल',
            },
            evidence: 'verspreche daher erstmals gleichmäßige, kühle Objektivität. [20] Historische Ungleichheiten, die in alten Akten',
            explain: {
              en: '“Doch eben jene Verheißung” in b echoes “verspreche … Objektivität” right before [20], and “menschlicher Vergangenheitsdaten” leads straight into “Historische Ungleichheiten” right after.',
              ne: 'अनुच्छेद b को „Doch eben jene Verheißung“ ले अघिल्लो „verspreche“ लाई सिधै समाउँछ र „Vergangenheitsdaten“ ले [20] पछिका ऐतिहासिक असमानतासँग जोड्छ।',
            },
          },
          {
            num: 21,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [21]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'g',
            trapTag: {
              de: 'Rückbezugs-Brücke (Diese klassische Sorge)',
              en: 'Back-reference bridge (“Diese klassische Sorge”)',
              ne: 'अघिल्लो चिन्ता जोड्ने पुल',
            },
            evidence: 'ob unsere moralische Vorstellungskraft mit der Reichweite unserer Apparate überhaupt noch Schritt halten könne. [21] Wer komplexe Aufgaben dauerhaft an undurchsichtige Programme delegiert',
            explain: {
              en: '“Diese klassische Sorge” in g picks up Anders’s and Arendt’s 20th-century concern, and “bequeme Abgabe alltäglicher Denk- und Prüfschritte” sets up “Wer komplexe Aufgaben dauerhaft … delegiert” right after [21].',
              ne: 'अनुच्छेद g को „Diese klassische Sorge“ ले अघिल्ला दार्शनिकहरूको चिन्तालाई समेट्छ र दैनिक सोचाइ सुम्पिने कुरा [21] पछिको „delegiert“ सँग ठ्याक्कै जोडिन्छ।',
            },
          },
          {
            num: 22,
            format: 'match',
            prompt: 'Welcher Absatz passt nahtlos in Lücke [22]?',
            options: [
              { key: 'a', label: 'a', text: 'Absatz a' },
              { key: 'b', label: 'b', text: 'Absatz b' },
              { key: 'c', label: 'c', text: 'Absatz c' },
              { key: 'd', label: 'd', text: 'Absatz d' },
              { key: 'e', label: 'e', text: 'Absatz e' },
              { key: 'f', label: 'f', text: 'Absatz f' },
              { key: 'g', label: 'g', text: 'Absatz g' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Antwort-Brücke (wie gestaltet → Eine solche Technikgestaltung)',
              en: 'Question-to-solution bridge (Distractor e excluded)',
              ne: 'प्रश्न र समाधान जडान (e अनावश्यक जाल)',
            },
            evidence: 'wie technische Systeme gestaltet sein müssen, damit sie menschliche Autonomie erweitern … [22] Erst wenn Bürgerinnen und Bürger technische Infrastrukturen',
            explain: {
              en: 'Paragraph c directly answers “wie technische Systeme gestaltet sein müssen” with “Eine solche demokratische Technikgestaltung” and prepares the civic conclusion. Paragraph e (museum visitor numbers) is the unused distractor.',
              ne: 'अनुच्छेद c ले प्रविधि कसरी डिजाइन गर्ने भन्ने प्रश्नको जवाफ „Eine solche demokratische Technikgestaltung“ बाट दिन्छ। अनुच्छेद e (सङ्ग्रहालयको दर्शक संख्या) कतै नबस्ने अनावश्यक जाल हो।',
            },
          },
        ],
      },

      // -----------------------------------------------------------------------
      // LESEN TEIL 4 · Vier Buchrezensionen (15 Min. · 4 Karten a–d · 8 Items)
      // -----------------------------------------------------------------------
      {
        teil: 4,
        title: 'Vier Buchrezensionen',
        suggestedMin: 15,
        directionsDe:
          'Lesen Sie die vier Kurzrezensionen (a–d) zu aktuellen Sachbüchern über Medien, Sprache, Erinnerung und Technik. Ordnen Sie die Aussagen 23–30 jeweils der genau passenden Rezension (a, b, c oder d) zu.',
        documents: [
          {
            docType: 'opinions',
            header: 'Kurzrezensionen (a–d) · Neuerscheinungen zu Medien, Sprache, Erinnerung & Technik',
            cards: [
              {
                key: 'a',
                title: 'Clara Wegner: „Die zerstreute Republik“',
                meta: 'Medien- & Pressegeschichte · 368 Seiten',
                de: 'Mit beeindruckender Quellenkenntnis zeichnet die Historikerin Clara Wegner nach, wie sich die deutsche Presse- und Rundfunklandschaft von den späten Nachkriegsjahren bis in die Gegenwart gewandelt hat. Besonders besticht ihr klarer, auch für interessierte Laien flüssig lesbarer Stil, der trockene Medienstatistik immer wieder durch präzise Fallgeschichten aus regionalen Redaktionen lebendig werden lässt. Wegner räumt dabei gründlich mit dem Mythos auf, der Rundfunk sei in früheren Jahrzehnten völlig frei von politischem Einfluss gewesen. Schwächer gerät allerdings das knappe Schlusskapitel: Wo die Leserschaft nach der scharfsinnigen Diagnose konkrete Reformmodelle für digitale Plattformen erwartet, belässt es die Autorin bei recht allgemeinen Appellen an die Medienpolitik.',
                marks: [
                  ['auch für interessierte Laien flüssig lesbarer Stil', 'answer'],
                  ['räumt dabei gründlich mit dem Mythos auf, der Rundfunk sei in früheren Jahrzehnten völlig frei von politischem Einfluss gewesen', 'answer'],
                  ['belässt es die Autorin bei recht allgemeinen Appellen an die Medienpolitik', 'answer'],
                ],
              },
              {
                key: 'b',
                title: 'Jonas Feldmann: „Wörter auf Wanderschaft“',
                meta: 'Sprachessays · 240 Seiten',
                de: 'Wer Sprachgeschichte für staubige Gelehrtenkost hält, wird von Jonas Feldmanns kurzweiliger Essaysammlung angenehm überrascht. Mit spürbarer Freude an überraschenden Wortherkünften verfolgt der Journalist, wie Handelsrouten, Migration, Jugendkulturen und Sprachnachrichten das Deutsche über Jahrhunderte hinweg unablässig umgeformt haben. Seine pointierten Miniaturen unterhalten blendend und taugen mühelos als kluge Reiselektüre. Fachkundige Leserinnen und Leser dürften jedoch vermissen, dass Feldmann seine kühnen Thesen nur selten mit systematischen Korpusdaten untermauert; zudem kippt der sonst heitere Ton im letzten Drittel spürbar ins Polemische, sobald er sich über konservative Sprachpfleger lustig macht.',
                marks: [
                  ['taugen mühelos als kluge Reiselektüre', 'clue'],
                  ['seine kühnen Thesen nur selten mit systematischen Korpusdaten untermauert', 'answer'],
                  ['kippt der sonst heitere Ton im letzten Drittel spürbar ins Polemische', 'answer'],
                ],
              },
              {
                key: 'c',
                title: 'Prof. Dr. Miriam Al-Khatib: „Geteilte Steine, geteilte Stimmen“',
                meta: 'Vergleichende Erinnerungskultur · 412 Seiten',
                de: 'Diese vergleichende Studie untersucht, wie Berlin, Warschau und Wien heute mit umstrittenen Denkmälern, kolonialen Straßennamen und lokalen Gedenkorten umgehen. Eines sei vorweggeschickt: Leichte Feierabendlektüre bietet Miriam Al-Khatib nicht. Ihre dichte, stark von kulturtheoretischen Fachbegriffen geprägte Sprache verlangt Geduld und stellenweise zweimaliges Lesen. Wer sich jedoch auf dieses hohe Niveau einlässt, wird reich belohnt: Anhand minutiöser Ortsbegehungen und zahlreicher Interviews mit Anwohnerinnen, Archivaren und Stadträtinnen macht das Buch sichtbar, wie konfliktbeladen, aber auch kreativ lokale Erinnerungsarbeit jenseits großer Staatsakte tatsächlich abläuft.',
                marks: [
                  ['dichte, stark von kulturtheoretischen Fachbegriffen geprägte Sprache verlangt Geduld', 'answer'],
                  ['Anhand minutiöser Ortsbegehungen und zahlreicher Interviews', 'clue'],
                  ['lokale Erinnerungsarbeit jenseits großer Staatsakte', 'answer'],
                ],
              },
              {
                key: 'd',
                title: 'Henrik Solberg: „Maschinen ohne Zweifel“',
                meta: 'Technikphilosophie & Ethik · 310 Seiten',
                de: 'In der Flut hektischer KI-Ratgeber sticht Henrik Solbergs ruhige, philosophisch tiefgründige Abhandlung wohltuend hervor. Anstatt apokalyptische Untergangsszenarien an die Wand zu malen, prüft der Autor mit Bezug auf klassische Aufklärungsethik, wo automatisierte Entscheidungssysteme in Gerichten, Kliniken und Redaktionen menschliche Verantwortung untergraben. Gerade diese wohltuende Nüchternheit verleiht seiner Kritik große Überzeugungskraft. Einziger spürbarer blinder Fleck des Bandes bleibt seine geografische Einseitigkeit: Fast alle ausführlich analysierten Praxisbeispiele stammen aus Nordamerika, während europäische Datenschutzdebatten und kommunale Modellprojekte allenfalls in knappen Fußnoten gestreift werden.',
                marks: [
                  ['Anstatt apokalyptische Untergangsszenarien an die Wand zu malen', 'answer'],
                  ['mit Bezug auf klassische Aufklärungsethik', 'clue'],
                  ['geografische Einseitigkeit: Fast alle ausführlich analysierten Praxisbeispiele stammen aus Nordamerika', 'answer'],
                ],
              },
            ],
          },
        ],
        questions: [
          {
            num: 23,
            format: 'match',
            prompt: 'Die Rezension hebt hervor, dass das Buch trotz großer Materialfülle gut verständlich geschrieben ist, vermisst aber am Ende handfeste Lösungsvorschläge.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Doppelmerkmal-Prüfung (Stil + Schwäche)',
              en: 'Two-criteria match (style + ending flaw)',
              ne: 'शैली र अन्त्यको कमजोरी दुवै मिलान',
            },
            evidence: 'klarer, auch für interessierte Laien flüssig lesbarer Stil … Schwächer gerät allerdings das knappe Schlusskapitel: … belässt es die Autorin bei recht allgemeinen Appellen',
            explain: {
              en: 'Review a praises Wegner’s accessible style despite rich archival material, then faults the brief final chapter for offering only broad appeals instead of concrete reform models.',
              ne: 'समीक्षा a ले गहिरो तथ्य हुँदाहुँदै पनि सर्वसाधारणले सजिलै पढ्न मिल्ने शैलीको तारिफ गर्छ, तर अन्तिम अध्यायमा ठोस सुधार उपाय नदिएकोमा आलोचना गर्छ।',
            },
          },
          {
            num: 24,
            format: 'match',
            prompt: 'Dieses Werk fordert wegen seiner anspruchsvollen Fachsprache hohe Konzentration, überzeugt aber durch lebendige Einblicke in die kommunale Praxis.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Schwieriger-Stil-vs.-Ertrag-Match',
              en: 'Dense-prose vs. fieldwork reward',
              ne: 'कठिन भाषा तर गहिरो फिल्डवर्क मिलान',
            },
            evidence: 'dichte, stark von kulturtheoretischen Fachbegriffen geprägte Sprache verlangt Geduld … macht das Buch sichtbar, wie konfliktbeladen, aber auch kreativ lokale Erinnerungsarbeit … abläuft.',
            explain: {
              en: 'Review c explicitly warns that Al-Khatib’s jargon-heavy prose is no light evening read, yet rewards readers with rich local fieldwork and interviews in Berlin, Warsaw, and Vienna.',
              ne: 'समीक्षा c ले सांस्कृतिक सिद्धान्तका कठिन शब्दले धैर्य माग्ने बताए पनि, स्थानीय स्थलगत अध्ययन र कुराकानीमार्फत नगर तहको स्मृति कामलाई जीवन्त देखाएकोमा प्रशंसा गर्छ।',
            },
          },
          {
            num: 25,
            format: 'match',
            prompt: 'Dem Autor wird zugutegehalten, dass er auf reißerische Katastrophenwarnungen verzichtet und stattdessen philosophisch nüchtern argumentiert.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Tonfall-Gegensatz-Match',
              en: 'Tone-contrast match',
              ne: 'संयमित शैली मिलान',
            },
            evidence: 'Anstatt apokalyptische Untergangsszenarien an die Wand zu malen, prüft der Autor mit Bezug auf klassische Aufklärungsethik … Gerade diese wohltuende Nüchternheit verleiht seiner Kritik große Überzeugungskraft.',
            explain: {
              en: 'Review d praises Solberg for avoiding apocalyptic doomsday scenarios and relying on calm, Enlightenment-grounded philosophical sobriety.',
              ne: 'समीक्षा d ले Solberg ले डरलाग्दा विनाशका कुरा नगरी शान्त र दार्शनिक तर्कबाट विश्लेषण गरेको पक्षलाई उच्च मूल्याङ्कन गर्छ।',
            },
          },
          {
            num: 26,
            format: 'match',
            prompt: 'Die Besprechung bemängelt, dass der Autor seine zugespitzten Behauptungen kaum empirisch absichert und gegen Ende unsachlich spöttisch wird.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Methodik- & Stilbruch-Falle',
              en: 'Missing-data & tone-shift match',
              ne: 'तथ्याङ्क कमी र व्यङ्ग्यात्मक मोड मिलान',
            },
            evidence: 'dass Feldmann seine kühnen Thesen nur selten mit systematischen Korpusdaten untermauert; zudem kippt der sonst heitere Ton im letzten Drittel spürbar ins Polemische',
            explain: {
              en: 'Review b critiques Feldmann for rarely backing bold claims with corpus data and slipping into a mocking, polemical tone in the final third.',
              ne: 'समीक्षा b ले Feldmann का दाबीमा व्यवस्थित डेटा नभएको र अन्तिम खण्डतिर भाषा अलि छेडखानीपूर्ण („ins Polemische“) बनेको औँल्याएको छ।',
            },
          },
          {
            num: 27,
            format: 'match',
            prompt: 'Das Buch korrigiert eine verbreitete verklärende Vorstellung über die politische Unabhängigkeit früherer Medien.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'a',
            trapTag: {
              de: 'Mythos-Korrektur-Match',
              en: 'Myth-debunking match',
              ne: 'पुरानो भ्रम चिर्ने मिलान',
            },
            evidence: 'Wegner räumt dabei gründlich mit dem Mythos auf, der Rundfunk sei in früheren Jahrzehnten völlig frei von politischem Einfluss gewesen.',
            explain: {
              en: 'Review a notes that Wegner thoroughly dismantles the myth that broadcasting in earlier decades was entirely free of political influence.',
              ne: 'समीक्षा a मा Wegner ले पहिलेका दशकमा प्रसारण मिडिया पूरै राजनीतिक प्रभावमुक्त थियो भन्ने भ्रमलाई प्रमाणसहित तोडेको उल्लेख छ।',
            },
          },
          {
            num: 28,
            format: 'match',
            prompt: 'Ein zentraler Kritikpunkt lautet, dass europäische Entwicklungen im Vergleich zu Beispielen aus einer anderen Weltregion deutlich zu kurz kommen.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'd',
            trapTag: {
              de: 'Geografische-Lücke-Falle (vs. c europäische Städte)',
              en: 'Regional-gap trap (contrast with c’s European cities)',
              ne: 'भौगोलिक एकतर्फीपन चिन्ने जाल',
            },
            evidence: 'Fast alle ausführlich analysierten Praxisbeispiele stammen aus Nordamerika, während europäische Datenschutzdebatten und kommunale Modellprojekte allenfalls in knappen Fußnoten gestreift werden.',
            explain: {
              en: 'Review c compares three European cities, whereas review d criticizes Solberg’s geographic blind spot: nearly all detailed cases come from North America, leaving European debates to brief footnotes.',
              ne: 'समीक्षा c ले युरोपेली सहरकै तुलना गरेको छ, तर समीक्षा d ले उत्तर अमेरिकाका उदाहरण मात्र धेरै समेटेर युरोपेली बहसलाई फुटनोटमा सीमित पारेको आलोचना गर्छ।',
            },
          },
          {
            num: 29,
            format: 'match',
            prompt: 'Der Band zeigt unterhaltsam, wie alltägliche Kommunikation und äußere Einflüsse eine Sprache über lange Zeiträume beständig verändern.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'b',
            trapTag: {
              de: 'Unterhaltsamkeit- & Themen-Match',
              en: 'Entertaining-essay & language-change match',
              ne: 'रोचक शैली र भाषा परिवर्तन मिलान',
            },
            evidence: 'kurzweiliger Essaysammlung … verfolgt der Journalist, wie Handelsrouten, Migration, Jugendkulturen und Sprachnachrichten das Deutsche über Jahrhunderte hinweg unablässig umgeformt haben.',
            explain: {
              en: 'Review b highlights Feldmann’s entertaining essays tracing how trade, migration, youth culture, and voice messages continuously reshape German over centuries.',
              ne: 'समीक्षा b ले व्यापार, बसाइँसराइ, युवा संस्कृति र भ्वाइस म्यासेजले शताब्दीयौँसम्म जर्मन भाषा कसरी बदले भन्ने कुरा Feldmann ले रोचक शैलीमा देखाएको बताउँछ।',
            },
          },
          {
            num: 30,
            format: 'match',
            prompt: 'Die Untersuchung vergleicht mehrere europäische Metropolen und stützt sich dabei stark auf Gespräche mit Menschen vor Ort.',
            options: [
              { key: 'a', label: 'a', text: 'a – Clara Wegner' },
              { key: 'b', label: 'b', text: 'b – Jonas Feldmann' },
              { key: 'c', label: 'c', text: 'c – Prof. Dr. Miriam Al-Khatib' },
              { key: 'd', label: 'd', text: 'd – Henrik Solberg' },
            ],
            answer: 'c',
            trapTag: {
              de: 'Methoden- & Städtenamen-Match',
              en: 'Comparative-cities & local-interviews match',
              ne: 'सहर तुलना र स्थानीय कुराकानी मिलान',
            },
            evidence: 'wie Berlin, Warschau und Wien heute mit umstrittenen Denkmälern … umgehen. … Anhand minutiöser Ortsbegehungen und zahlreicher Interviews mit Anwohnerinnen, Archivaren und Stadträtinnen',
            explain: {
              en: 'Review c covers Berlin, Warsaw, and Vienna and highlights on-site walks plus numerous interviews with residents, archivists, and city councilors.',
              ne: 'समीक्षा c ले बर्लिन, वार्सा र भियना सहरको तुलना गर्दै स्थानीय बासिन्दा, अभिलेखपाल र नगर प्रतिनिधिसँगको कुराकानीमा आधारित अध्ययन भएको उल्लेख गर्छ।',
            },
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SCHREIBEN · 80 Minuten · 2 Aufgaben (20 Pkt. + 80 Pkt.)
  // ===========================================================================
  schreiben: {
    minutes: 80,
    parts: [
      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 1 · Textstellen umformulieren (10 Aufgaben · 20 Min. · 20 Pkt.)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        taskType: 'paraphrase',
        title: 'Textstellen umformulieren (10 Aufgaben)',
        suggestedMin: 20,
        pointsLabel: '20 Punkte',
        directionsDe:
          'Sie lesen zehn Auszüge aus einem medien- und sprachkritischen Beitrag. Formulieren Sie die markierten Textstellen mithilfe des jeweiligen Vorgabeworts so um, dass der Sinn vollständig erhalten bleibt und keine Nuance verloren geht. (20 Punkte · ca. 20 Minuten)',
        passages: [
          {
            num: 1,
            original:
              'Weil immer mehr regionale Zeitungsverlage ihre eigenständigen Lokalredaktionen schließen, geraten kommunale Entscheidungen seltener in den Blick der Öffentlichkeit.',
            marks: [
              ['Weil', 'clue'],
              ['immer mehr regionale Zeitungsverlage ihre eigenständigen Lokalredaktionen schließen', 'answer'],
              ['kommunale Entscheidungen seltener in den Blick der Öffentlichkeit', 'trap'],
            ],
            cueWord: 'angesichts',
            model:
              'Angesichts der Schließung immer mehr eigenständiger Lokalredaktionen durch regionale Zeitungsverlage geraten kommunale Entscheidungen seltener in den Blick der Öffentlichkeit.',
            why: {
              en: 'Turns the “weil”-clause into a formal prepositional noun phrase: “angesichts” requires the genitive (“der Schließung”), keeps “immer mehr” and “eigenständiger”, and retains the acting publishers via “durch regionale Zeitungsverlage”.',
              ne: '„Weil“ वाक्यलाई औपचारिक „angesichts + Genitiv“ („der Schließung“) ढाँचामा बदलिन्छ, र „immer mehr“, „eigenständiger“ अनि प्रकाशक („durch regionale Zeitungsverlage“) कुनै विवरण नछुटाई राखिन्छ।',
            },
          },
          {
            num: 2,
            original:
              'Die wachsende Skepsis vieler Bürgerinnen gegenüber digitalen Nachrichtenportalen ist vor allem dadurch entstanden, dass Empfehlungsalgorithmen reißerische Beiträge bevorzugen.',
            marks: [
              ['vor allem', 'clue'],
              ['dadurch entstanden, dass', 'trap'],
              ['Empfehlungsalgorithmen reißerische Beiträge bevorzugen', 'answer'],
            ],
            cueWord: 'zurückzuführen',
            model:
              'Die wachsende Skepsis vieler Bürgerinnen gegenüber digitalen Nachrichtenportalen ist vor allem auf die Bevorzugung reißerischer Beiträge durch Empfehlungsalgorithmen zurückzuführen.',
            why: {
              en: 'Replaces “dadurch entstanden, dass” with the fixed formal pattern “auf (+ Acc.) … zurückzuführen sein”, turning “bevorzugen” into “die Bevorzugung reißerischer Beiträge” while preserving “vor allem”.',
              ne: '„dadurch entstanden, dass“ लाई „auf (+ Akk.) … zurückzuführen sein“ ढाँचामा लगेर „bevorzugen“ लाई „die Bevorzugung reißerischer Beiträge“ बनाउँदा „vor allem“ सहितको पूरा अर्थ जोगिन्छ।',
            },
          },
          {
            num: 3,
            original:
              'Obwohl selbst Sprachpuristen jahrelang heftig vor englischen Lehnwörtern gewarnt haben, bleibt die grammatische Grundstruktur des Deutschen erstaunlich stabil.',
            marks: [
              ['Obwohl', 'clue'],
              ['selbst Sprachpuristen jahrelang heftig vor englischen Lehnwörtern gewarnt haben', 'answer'],
              ['bleibt die grammatische Grundstruktur des Deutschen erstaunlich stabil', 'trap'],
            ],
            cueWord: 'entgegen',
            model:
              'Entgegen den jahrelangen heftigen Warnungen selbst von Sprachpuristen vor englischen Lehnwörtern bleibt die grammatische Grundstruktur des Deutschen erstaunlich stabil.',
            why: {
              en: 'Converts the concessive “obwohl”-clause into “entgegen” + dative plural (“den jahrelangen heftigen Warnungen”), keeping both “jahrelang” and “heftig” as adjectives plus the exact object “vor englischen Lehnwörtern”.',
              ne: '„Obwohl“ वाक्यलाई „entgegen + Dativ“ („den jahrelangen heftigen Warnungen“) मा बदल्दा „jahrelang“, „heftig“ र „vor englischen Lehnwörtern“ सबै सूक्ष्म अंश कायम रहन्छन्।',
            },
          },
          {
            num: 4,
            original:
              'Bei der Umstellung großer Rundfunkarchive auf offene Datenstandards lassen sich vorübergehende Nutzungseinschränkungen kaum vermeiden.',
            marks: [
              ['Bei der Umstellung großer Rundfunkarchive', 'clue'],
              ['lassen sich', 'clue'],
              ['vorübergehende Nutzungseinschränkungen', 'clue'],
              ['kaum vermeiden', 'answer'],
            ],
            cueWord: 'in Kauf nehmen',
            model:
              'Bei der Umstellung großer Rundfunkarchive auf offene Datenstandards müssen vorübergehende Nutzungseinschränkungen wohl in Kauf genommen werden.',
            why: {
              en: 'Replaces the passive-style “lassen sich kaum vermeiden” with the formal verb-noun expression “in Kauf genommen werden” plus “müssen … wohl” so the hedged tone of “kaum” (not 100% absolute) stays intact.',
              ne: '„lassen sich kaum vermeiden“ को सट्टा „müssen … wohl in Kauf genommen werden“ राख्दा „kaum“ को आंशिक अनिश्चितता र औपचारिक स्तर दुवै सुरक्षित रहन्छ।',
            },
          },
          {
            num: 5,
            original:
              'Mehrere Historiker bezweifeln inzwischen ernsthaft, ob rein digitale Gedenkangebote die emotionale Wirkung authentischer Orte jemals ersetzen können.',
            marks: [
              ['bezweifeln inzwischen ernsthaft', 'answer'],
              ['ob rein digitale Gedenkangebote', 'clue'],
              ['die emotionale Wirkung authentischer Orte jemals ersetzen können', 'clue'],
            ],
            cueWord: 'in Zweifel ziehen',
            model:
              'Mehrere Historiker ziehen inzwischen ernsthaft in Zweifel, dass rein digitale Gedenkangebote die emotionale Wirkung authentischer Orte jemals ersetzen können.',
            why: {
              en: 'Upgrades the plain verb “bezweifeln” to the high-register expression “in Zweifel ziehen”, keeps “inzwischen ernsthaft”, and shifts smoothly into the “dass”-clause.',
              ne: 'सामान्य क्रिया „bezweifeln“ लाई उच्च-स्तरीय „in Zweifel ziehen“ मा उकासिन्छ र „inzwischen ernsthaft“ नछुटाई „dass“-वाक्यसँग मिलाइन्छ।',
            },
          },
          {
            num: 6,
            original:
              'Die erst vor wenigen Monaten von einem unabhängigen Fachbeirat erarbeiteten Transparenzrichtlinien stoßen bei privaten Streamingdiensten auf kühle Zurückhaltung.',
            marks: [
              ['erst vor wenigen Monaten von einem unabhängigen Fachbeirat erarbeiteten', 'answer'],
              ['Transparenzrichtlinien', 'clue'],
              ['stoßen bei privaten Streamingdiensten auf kühle Zurückhaltung', 'trap'],
            ],
            cueWord: 'die',
            model:
              'Die Transparenzrichtlinien, die erst vor wenigen Monaten von einem unabhängigen Fachbeirat erarbeitet worden sind, stoßen bei privaten Streamingdiensten auf kühle Zurückhaltung.',
            why: {
              en: 'Unpacks a dense left-branching participle modifier into a clear relative clause in the passive perfect (“erarbeitet worden sind” or passive past “erarbeitet wurden”), preserving “erst vor wenigen Monaten” and the agent.',
              ne: 'लामो participle विशेषणलाई स्पष्ट सापेक्ष वाक्य („die … erarbeitet worden sind“) मा खोलेर लेख्दा समय र स्वतन्त्र समिति („von einem unabhängigen Fachbeirat“) दुवै यथावत रहन्छन्।',
            },
          },
          {
            num: 7,
            original:
              'Weil vielen kleinen Gedenkinitiativen langfristige finanzielle Mittel fehlen, können sie ihre pädagogische Arbeit an Schulen kaum kontinuierlich fortführen.',
            marks: [
              ['Weil', 'clue'],
              ['langfristige finanzielle Mittel fehlen', 'answer'],
              ['pädagogische Arbeit an Schulen kaum kontinuierlich fortführen', 'trap'],
            ],
            cueWord: 'mangels',
            model:
              'Mangels langfristiger finanzieller Mittel können viele kleine Gedenkinitiativen ihre pädagogische Arbeit an Schulen kaum kontinuierlich fortführen.',
            why: {
              en: 'Condenses “weil … fehlen” cleanly into “mangels” + genitive plural without an article (“langfristiger finanzieller Mittel”), then shifts “viele kleine Gedenkinitiativen” into the main-clause subject position.',
              ne: '„Weil … fehlen“ लाई आर्टिकल बिनाको „mangels + Genitiv“ („Mangels langfristiger finanzieller Mittel“) मा संक्षिप्त पारेर मुख्य वाक्यको कर्ता मिलाइन्छ।',
            },
          },
          {
            num: 8,
            original:
              'Vor der Einführung automatischer Bewertungssysteme im öffentlichen Dienst müssen alle zugrunde liegenden Trainingsdaten unbedingt unabhängig geprüft werden.',
            marks: [
              ['müssen', 'clue'],
              ['alle zugrunde liegenden Trainingsdaten unbedingt unabhängig geprüft werden', 'answer'],
            ],
            cueWord: 'bedürfen',
            model:
              'Vor der Einführung automatischer Bewertungssysteme im öffentlichen Dienst bedürfen alle zugrunde liegenden Trainingsdaten unbedingt einer unabhängigen Prüfung.',
            why: {
              en: 'Replaces “müssen … geprüft werden” with the elevated verb “bedürfen” + genitive (“einer unabhängigen Prüfung”), keeping the intensifier “unbedingt” and the full subject phrase.',
              ne: '„müssen … geprüft werden“ लाई उच्च औपचारिक क्रिया „bedürfen + Genitiv“ („einer unabhängigen Prüfung“) मा रूपान्तरण गर्दा „unbedingt“ को जोड पनि कायम रहन्छ।',
            },
          },
          {
            num: 9,
            original:
              'Damit die Glaubwürdigkeit öffentlich-rechtlicher Berichterstattung langfristig erhalten bleibt, legen immer mehr Sender ihre Recherchequellen transparent offen.',
            marks: [
              ['Damit', 'clue'],
              ['die Glaubwürdigkeit öffentlich-rechtlicher Berichterstattung langfristig erhalten bleibt', 'answer'],
              ['legen immer mehr Sender ihre Recherchequellen transparent offen', 'trap'],
            ],
            cueWord: 'Wahrung',
            model:
              'Zur langfristigen Wahrung der Glaubwürdigkeit öffentlich-rechtlicher Berichterstattung legen immer mehr Sender ihre Recherchequellen transparent offen.',
            why: {
              en: 'Converts the purpose clause “damit … erhalten bleibt” into “zur (+ Dat.) … Wahrung” + genitive chain (“der Glaubwürdigkeit öffentlich-rechtlicher Berichterstattung”), keeping “langfristig” as an adjective.',
              ne: 'उद्देश्य जनाउने „damit“-वाक्यलाई „Zur langfristigen Wahrung + Genitiv“ ढाँचामा ढाल्दा छोटो, कसिलो र C2 स्तरको वाक्य बन्छ।',
            },
          },
          {
            num: 10,
            original:
              'Durch die massenhafte Verbreitung täuschend echter KI-Bilder können selbst aufmerksame Betrachter Echtheit und Fälschung kaum noch sicher voneinander trennen.',
            marks: [
              ['können selbst aufmerksame Betrachter', 'clue'],
              ['Echtheit und Fälschung kaum noch sicher voneinander trennen', 'answer'],
            ],
            cueWord: 'außerstande',
            model:
              'Durch die massenhafte Verbreitung täuschend echter KI-Bilder sehen sich selbst aufmerksame Betrachter kaum noch imstande oder bald gänzlich außerstande, Echtheit und Fälschung sicher voneinander zu trennen.',
            why: {
              en: 'Uses the formal adjective “außerstande” with a reflexive verb (“sich außerstande sehen, … zu trennen”) and carefully preserves the degree cue (“kaum noch” / “sicher”) rather than overstating it as total impossibility right now.',
              ne: 'औपचारिक शब्द „außerstande“ लाई „sich außerstande sehen … zu + Infinitiv“ ढाँचामा राख्दा „kaum noch“ र „sicher“ को सूक्ष्म स्तर नबिग्री सटीक अर्थ आउँछ।',
            },
          },
        ],
        protocol: [
          {
            label: { en: '1. Lock every hedge word', ne: '१. सूक्ष्म शब्द नछुटाउनुहोस्' },
            en: 'Before rewriting, underline hedges like “vor allem”, “kaum”, “erst vor wenigen Monaten”, and “unbedingt” — dropping one cuts points even when grammar is flawless.',
            ne: 'पुनर्लेखनअघि „vor allem“, „kaum“, „unbedingt“ जस्ता सूक्ष्म शब्द चिन्ह लगाउनुहोस् — व्याकरण ठीक भए पनि यी छुटे अंक काटिन्छ।',
          },
          {
            label: { en: '2. Check the cue word’s case', ne: '२. Vorgabe को कारक पक्का गर्नुहोस्' },
            en: 'Map each cue word’s exact case immediately: “angesichts / mangels / bedürfen” (+ Gen.), “entgegen” (+ Dat.), “zurückzuführen auf” (+ Akk.).',
            ne: 'दिइएको शब्दले कुन कारक लिन्छ सुरुमै पक्का गर्नुहोस्: „angesichts / mangels / bedürfen“ (Gen.), „entgegen“ (Dat.), „zurückzuführen auf“ (Akk.)।',
          },
          {
            label: { en: '3. Cap Teil 1 at 20 min', ne: '३. २० मिनेटभित्र टुङ्ग्याउनुहोस्' },
            en: 'Teil 1 is worth 20 points out of 100 — leave yourself a full 60 minutes for the 80-point essay in Teil 2.',
            ne: 'Teil 1 जम्मा २० अंकको हो — Teil 2 को ८० अंकको निबन्धका लागि पूरा ६० मिनेट जोगाएर राख्नुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SCHREIBEN TEIL 2 · Freie Textproduktion (~350 Wörter · 60 Min. · 80 Pkt.)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        taskType: 'essay',
        title: 'Freie Textproduktion (~350 Wörter)',
        suggestedMin: 60,
        targetWords: 350,
        minWordsKillSwitch: 175,
        pointsLabel: '80 Punkte',
        register: 'neutral',
        directionsDe:
          'Wählen Sie im Modul Schreiben Teil 2 ein Thema und verfassen Sie einen klar gegliederten, stilistisch anspruchsvollen Aufsatz (ca. 350 Wörter · Mindestlänge 175 Wörter). Thema: „Künstliche Intelligenz im Journalismus und in der öffentlichen Debatte: Chance für mehr Aufklärung oder Gefahr für das demokratische Vertrauen?“',
        bullets: [
          {
            de: 'Erläutern Sie, in welchen Arbeitsbereichen von Redaktionen und Medienhäusern KI-Systeme bereits heute eingesetzt werden und welche Chancen sich daraus ergeben.',
            en: 'Explain where newsrooms and media outlets already use AI tools today and what genuine opportunities they offer.',
            ne: 'आज पत्रकारिता र मिडियाका कुन काममा एआई प्रयोग भइरहेको छ र यसबाट कस्ता अवसर खुलेका छन् स्पष्ट पार्नुहोस्।',
          },
          {
            de: 'Analysieren Sie die zentralen Risiken für sprachliche Vielfalt, journalistische Verantwortung und die Glaubwürdigkeit öffentlicher Debatten.',
            en: 'Analyze the core risks for expressive variety, journalistic accountability, and public trust in debates.',
            ne: 'भाषिक विविधता, पत्रकारको उत्तरदायित्व र सार्वजनिक बहसको विश्वसनीयतामा पर्ने मुख्य जोखिम विश्लेषण गर्नुहोस्।',
          },
          {
            de: 'Diskutieren Sie, welche verbindlichen Regeln, redaktionellen Standards und politischen Rahmenbedingungen notwendig sind.',
            en: 'Discuss which binding rules, editorial standards, and political safeguards are needed.',
            ne: 'कस्ता बाध्यकारी नियम, सम्पादकीय मापदण्ड र नीतिगत ढाँचा आवश्यक छन् छलफल गर्नुहोस्।',
          },
          {
            de: 'Entwickeln Sie eine differenzierte eigene Schlussfolgerung zur künftigen Arbeitsteilung zwischen Mensch und Maschine in der Öffentlichkeit.',
            en: 'Develop a nuanced personal conclusion on the future division of roles between humans and machines in the public sphere.',
            ne: 'सार्वजनिक क्षेत्रमा भविष्यमा मान्छे र मेसिनबीचको जिम्मेवारी बाँडफाँडबारे सन्तुलित निष्कर्ष लेख्नुहोस्।',
          },
        ],
        rubric: [
          {
            criterion: 'Aufgabenerfüllung & Inhalt',
            en: 'All 4 prompt angles explored with genuine analytical depth, concrete media examples, and an independent thesis (~350 words; below 175 words = 0 points).',
            ne: 'चारै बुँदामा गहिरो विश्लेषण, ठोस मिडिया उदाहरण र आफ्नै स्वतन्त्र तर्क (~३५० शब्द; १७५ शब्दभन्दा कम भए ० अंक)।',
          },
          {
            criterion: 'Textaufbau & Kohärenz',
            en: 'Effortless paragraph architecture, tight logical bridges (“Gleichwohl”, “Demgegenüber”, “Folglich”), and zero abrupt jumps.',
            ne: 'अनुच्छेदबीच स्वाभाविक र कसिलो प्रवाह, सटीक संयोजक („Gleichwohl“, „Demgegenüber“) र स्पष्ट तर्क-क्रम।',
          },
          {
            criterion: 'Ausdruck & Stil',
            en: 'Precise high-register German, rich verb choice, idiomatic nuance, and consistent editorial-essay tone without casual filler.',
            ne: 'सटीक उच्च-स्तरीय जर्मन, विविध क्रिया चयन र अनौपचारिक शब्द बिनाको एकरूप निबन्ध शैली।',
          },
          {
            criterion: 'Korrektheit',
            en: 'Near-faultless grammar, commas around subordinate clauses and infinitives, case agreement, and post-1996 spelling (`ß`/`ss`).',
            ne: 'व्याकरण, अल्पविराम, कारक र आधुनिक `ß`/`ss` हिज्जेमा लगभग त्रुटिरहित शुद्धता।',
          },
        ],
        model100: {
          score: '80 / 80',
          text: `Kaum ein technischer Umbruch der vergangenen Jahrzehnte hat das Selbstverständnis des Journalismus so tief erschüttert wie der rasche Einzug generativer KI-Systeme. Während manche Verlage auf spürbare Entlastung in Zeiten schrumpfender Anzeigenerlöse und schmaler Redaktionsbudgets hoffen, befürchten Medienethiker eine schleichende Aushöhlung demokratischer Öffentlichkeit. Eine nüchterne Bestandsaufnahme verlangt daher, weder blinder Euphorie noch pauschaler Abwehr zu verfallen, sondern Chancen und Gefährdungen präzise gegeneinander abzuwägen.

Unbestreitbar eröffnet der gezielte Einsatz maschineller Werkzeuge erhebliche Potenziale für eine aufgeklärte Berichterstattung. Bei der Auswertung umfangreicher Haushaltspläne, kommunaler Vergabeakten oder weltweiter Klimadaten vermögen Programme Muster aufzuspüren, für deren manuelle Durchsicht kleinen Redaktionen schlicht die Arbeitszeit fehlte. Ebenso erleichtern automatische Transkriptionen, mehrsprachige Übersetzungen und parallele Fassungen in einfacher Sprache den Zugang zu verlässlichen Informationen für Bevölkerungsgruppen, die bislang oft von anspruchsvoller Berichterstattung ausgeschlossen blieben. Richtig eingesetzt, kann Technik journalistische Recherche also spürbar vertiefen, statt sie zu verdrängen, und kleinen Redaktionen Spielraum für eigene Gespräche vor Ort verschaffen.

Gleichwohl bergen ungeprüfte Automatisierungsprozesse tiefgreifende Risiken für Sprache, Wahrheit und gesellschaftliches Vertrauen. Wo Verlage aus bloßem Kostendruck ganze Lokalberichte oder Kommentare automatisiert erstellen lassen, droht eine glatte, formelhafte Durchschnittsprosa, die sprachliche Eigenart, stilistische Schärfe und gedankliche Reibung allmählich abschleift. Noch schwerer wiegt der drohende Verlust klarer Zurechenbarkeit: Demokratischer Journalismus lebt davon, dass ein namentlich greifbarer Mensch Quellen prüft, vor Ort beobachtet und für Irrtümer öffentlich einsteht. Hinzu kommt die wachsende Flut synthetischer Bilder und Tonspuren in sozialen Netzwerken, die nicht nur gezielte Täuschung erleichtert, sondern selbst authentische historische wie aktuelle Dokumente einem lähmenden Generalverdacht aussetzt.

Entscheidend sind deshalb verbindliche Spielregeln, die deutlich über unverbindliche Selbstverpflichtungen einzelner Medienhäuser hinausgehen. Redaktionen bedürfen klarer interner Leitlinien, die festlegen, dass Rechercheprüfung, ethische Abwägung und finale Textverantwortung ausnahmslos in menschlicher Hand bleiben. Flankierend sollte der Gesetzgeber Plattformbetreiber auf nachvollziehbare Herkunftskennzeichnungen, offene Prüfzugänge für die Wissenschaft und transparente Empfehlungslogiken verpflichten, während unabhängiger Lokaljournalismus und gemeinwohlorientierte Medienangebote strukturell abgesichert werden müssen.

Zusammenfassend erweist sich künstliche Intelligenz weder als automatischer Heilsbringer noch als unvermeidliches Verhängnis der öffentlichen Debatte. Ihr demokratischer Wert hängt vielmehr von einer redlichen Arbeitsteilung ab: Maschinen dürfen Daten ordnen, übersetzen und routinemäßige Vorarbeit leisten – das verantwortliche Fragen, Zweifeln und Urteilen hingegen muss ungeteilt Aufgabe menschlicher Öffentlichkeit bleiben.`,
          marks: [
            ['weder blinder Euphorie noch pauschaler Abwehr zu verfallen', 'clue'],
            ['Unbestreitbar eröffnet der gezielte Einsatz maschineller Werkzeuge erhebliche Potenziale', 'answer'],
            ['Gleichwohl bergen ungeprüfte Automatisierungsprozesse tiefgreifende Risiken', 'answer'],
            ['glatte, formelhafte Durchschnittsprosa', 'clue'],
            ['einem lähmenden Generalverdacht aussetzt', 'clue'],
            ['Entscheidend sind deshalb verbindliche Spielregeln', 'answer'],
            ['das verantwortliche Fragen, Zweifeln und Urteilen hingegen muss ungeteilt Aufgabe menschlicher Öffentlichkeit bleiben.', 'answer'],
          ],
          why: {
            en: 'Hits ~355 words with true C2 mastery: opens by framing the dilemma cleanly, dedicates one tightly argued paragraph to each prompt bullet (opportunities, deep risks to language/trust, binding editorial & legal rules, balanced closing division of labor), and maintains crisp editorial prose throughout.',
            ne: 'करिब ३५५ शब्दमा असली C2 स्तरको लेखन: सुरुमा विषय सन्तुलित रूपमा खोल्छ, त्यसपछि चारै बुँदामा अलग–अलग गहिरो अनुच्छेद (अवसर, भाषा र विश्वासका जोखिम, बाध्यकारी नियम र निष्कर्ष) बुनेर उत्कृष्ट स्तर कायम राख्छ।',
          },
        },
        model65: {
          score: '52 / 80',
          text: `Heute benutzen immer mehr Zeitungen, Radiosender und digitale Medien künstliche Intelligenz in ihrer täglichen Arbeit. Viele Leute diskutieren deshalb darüber, ob das eine gute Chance für moderne Information ist oder ob es eher schlecht für die Demokratie ist.

Einerseits kann KI im Journalismus ganz praktisch sein. Moderne Programme können sehr schnell lange Texte in andere Sprachen übersetzen, kurze Nachrichten über das Wetter oder den Sport schreiben und große Tabellen mit Zahlen durchsuchen. So sparen Redaktionen viel Zeit und Geld, was heute natürlich sehr wichtig ist, weil viele Zeitungen weniger Kunden haben.

Andererseits gibt es aber auch große Gefahren. KI macht manchmal Fehler und erfindet Fakten, die gar nicht stimmen. Außerdem verbreiten sich im Internet immer mehr falsche Fotos und Videos, sodass normale Menschen kaum noch wissen, was echt ist und was nicht. Dann verlieren die Leser irgendwann das Vertrauen in alle Nachrichten.

Deshalb braucht man klare Regeln für die Zukunft. Zeitungen sollten immer dazuschreiben, wenn ein Text von einer KI kommt, und ein echter Journalist muss alles noch einmal genau durchlesen. Am Ende finde ich, dass KI ein nützliches Werkzeug sein kann, solange Menschen die Kontrolle behalten und gute Arbeit leisten.`,
          marks: [
            ['ob das eine gute Chance für moderne Information ist oder ob es eher schlecht für die Demokratie ist', 'trap'],
            ['ganz praktisch sein', 'trap'],
            ['was heute natürlich sehr wichtig ist', 'trap'],
            ['Andererseits gibt es aber auch große Gefahren.', 'clue'],
            ['und ein echter Journalist muss alles noch einmal genau durchlesen', 'trap'],
            ['solange Menschen die Kontrolle behalten und gute Arbeit leisten', 'trap'],
          ],
          why: {
            en: 'At ~195 words it clears the 175-word kill switch and covers the core topic, earning a passing ~65% mark, but falls far short of C2: misses risks to expressive variety and political platform rules, stays in plain B1/B2 vocabulary (“ganz praktisch”, “sehr wichtig”, “gute Arbeit”), and relies on predictable basic transitions.',
            ne: 'करिब १९५ शब्द भएकाले १७५ को शून्य-अंक सीमा कटाएर पास त हुन्छ, तर C2 स्तरभन्दा धेरै तल छ: भाषिक विविधता र नीतिगत नियम छुटेको छ, भाषा B1/B2 स्तरमै („ganz praktisch“, „gute Arbeit“) सीमित छ र तर्क सतही छ।',
          },
        },
        protocol: [
          {
            label: { en: '1. Plan 5 blocks in 8 min', ne: '१. ८ मिनेटमा ५ खण्डको खाका' },
            en: 'Draft a quick 5-paragraph skeleton (Intro ~55w · 3 Body blocks ~85w each · Closing thesis ~50w) to land effortlessly around 360 words.',
            ne: '५ अनुच्छेदको छोटो खाका (भूमिका ~५५ शब्द · ३ मुख्य खण्ड ~८५ शब्द प्रत्येक · निष्कर्ष ~५० शब्द) बनाउँदा सहजै ~३६० शब्द पुग्छ।',
          },
          {
            label: { en: '2. Keep editorial precision', ne: '२. उच्च-स्तरीय भाषा कायम राख्नुहोस्' },
            en: 'Swap flat phrases (“sehr wichtig”, “aber auch”) for sharp C2 pivots (“Gleichwohl”, “Hinzu kommt”, “Entscheidend sind deshalb”) and precise verbs.',
            ne: '„sehr wichtig“ वा „aber auch“ को साटो „Gleichwohl“, „Hinzu kommt“, „Entscheidend sind deshalb“ जस्ता सटीक C2 शब्द प्रयोग गर्नुहोस्।',
          },
          {
            label: { en: '3. Guard the 7-min polish', ne: '३. अन्तिम ७ मिनेट शुद्धि जाँच' },
            en: 'Check comma placement on every “dass / ob / obwohl” clause and extended “zu”-infinitive, verb agreement in long sentences, and modern `ß`/`ss` spelling.',
            ne: 'सबै उपवाक्य र „zu“-इन्फिनिटिभका अल्पविराम, लामा वाक्यमा क्रियाको मेल र आधुनिक `ß`/`ss` हिज्जे अन्तिम ७ मिनेटमा अनिवार्य जाँच्नुहोस्।',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // MODUL SPRECHEN · 15 Minuten Vorbereitung · 2 Solo-Teile mit 2 Prüfenden
  // ===========================================================================
  sprechen: {
    prepMin: 15,
    parts: [
      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 1 · Vortrag (Solo, ca. 5 Min. · 4 Strukturkarten · 5 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 1,
        title: 'Vortrag (Solo, ca. 5 Min.)',
        cardType: 'prompt',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Solo academic monologue',
          ne: 'एकल शैक्षिक प्रस्तुति',
        },
        directionsDe:
          'Sie legen die mündliche Prüfung als Einzelprüfung vor zwei Prüfenden ab. Halten Sie in Teil 1 einen frei formulierten, klar gegliederten Kurzvortrag (ca. 5 Minuten) zum gewählten Thema und beantworten Sie anschließend spontane Rückfragen der Prüfenden. Sie haben 15 Minuten Vorbereitungszeit für Teil 1 und Teil 2 gemeinsam.',
        promptTitle: 'Thema: Sprachwandel im digitalen Zeitalter – Verfall der Ausdruckskraft oder notwendige Anpassung an neue Kommunikationsformen?',
        cards: [
          {
            head: '1. Problemaufriss & These',
            prompt: 'Führen Sie präzise in die aktuelle Debatte über digitale Kommunikation (Kurznachrichten, Anglizismen, Emojis, Sprach-KI) ein und skizzieren Sie Ihre Leitfrage.',
            cue: 'Kulturpessimismus vs. Sprachgeschichte · Leitfrage setzen',
          },
          {
            head: '2. Erscheinungsformen & Ursachen',
            prompt: 'Beschreiben Sie konkrete sprachliche Veränderungen im Netz und erklären Sie, wie technische Rahmenbedingungen (Tempo, Bildschirm, Zeichenlimits) diese prägen.',
            cue: 'Mündliche Schriftlichkeit · Ökonomie & Bildzeichen',
          },
          {
            head: '3. Differenzierte Bewertung',
            prompt: 'Wägen Sie ab, wo digitale Sprache tatsächlich kreative Möglichkeiten eröffnet und wo sie begrifflicher Schärfe oder der Verständigung schadet.',
            cue: 'Einerseits (Kreativität, Teilhabe) … andererseits (Verflachung, Kluft)',
          },
          {
            head: '4. Fazit & Ausblick',
            prompt: 'Formulieren Sie eine eigene, klar begründete Position zur Rolle von Bildung und Medien im Umgang mit lebendigem Sprachwandel.',
            cue: 'Registerkompetenz statt starrer Verbote · Einladung zu Rückfragen',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüferin (Dr. Weber)',
            gender: 'female',
            de: 'Vielen Dank für Ihren sehr klar gegliederten Vortrag, Frau Shrestha. Sie sprachen von „Registerkompetenz“ – beobachten Sie nicht trotzdem, dass selbst Studierende heute Mühe haben, einen längeren sachlichen Text ohne Umgangssprache zu verfassen?',
            en: 'Thank you for your well-structured talk, Ms. Shrestha. You mentioned “register awareness” — don’t you still see that even university students today struggle to write a longer formal text without casual phrasing?',
            ne: 'तपाईंको स्पष्ट प्रस्तुतिको लागि धन्यवाद, सुश्री श्रेष्ठ। तपाईंले सन्दर्भअनुसार भाषा छान्ने सीप („Registerkompetenz“) को कुरा गर्नुभयो — के आज कलेजका विद्यार्थीलाई पनि अनौपचारिक शब्द नमिसाई लामो औपचारिक लेख लेख्न गाह्रो भइरहेको देख्नुहुन्न?',
          },
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Und welche Verantwortung tragen Ihrer Ansicht nach öffentlich-rechtliche Medien? Sollten sie bewusst ein konservatives Sprachvorbild pflegen oder neue Formen rasch aufgreifen?',
            en: 'And what responsibility do public broadcasters carry in your view? Should they deliberately uphold a traditional model of language, or adopt new forms quickly?',
            ne: 'अनि तपाईंको विचारमा सार्वजनिक प्रसारण मिडियाको जिम्मेवारी के हो? तिनले परम्परागत भाषिक नमुना जोगाउनुपर्छ कि नयाँ रूप छिट्टै अपनाउनुपर्छ?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Sehr geehrte Frau Dr. Weber, sehr geehrter Herr Hofstetter, ich möchte mich in meinem heutigen Vortrag einer Debatte widmen, die so alt ist wie die Schrift selbst, im digitalen Alltag jedoch eine neue Schärfe gewonnen hat: Führen Kurznachrichten, englische Lehnwörter und maschinell geglättete Texte zu einem Verfall der deutschen Ausdruckskraft – oder erleben wir schlicht eine notwendige Anpassung einer lebendigen Sprache an veränderte Medien?',
            marks: [
              ['einer Debatte widmen, die so alt ist wie die Schrift selbst', 'clue'],
              ['Führen Kurznachrichten, englische Lehnwörter und maschinell geglättete Texte zu einem Verfall der deutschen Ausdruckskraft – oder erleben wir schlicht eine notwendige Anpassung', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Blickt man zunächst auf die konkreten Phänomene, so fällt eine bemerkenswerte Verschmelzung auf: Sprachwissenschaftler sprechen von einer „konzeptionellen Mündlichkeit“ im Geschriebenen. In Chatgruppen ersetzen verkürzte Sätze, Satzzeichenvarianten und Bildsymbole jene Mimik und Stimmfärbung, die im persönlichen Gespräch mitschwingen. Zugleich beschleunigen soziale Netzwerke den Umlauf englischer Fach- und Modebegriffe, weil globale Diskurse in Technik, Popkultur und Wissenschaft in Echtzeit ineinandergreifen. Historisch betrachtet ist ein solcher Wandel keineswegs außergewöhnlich – auch das Lateinische und das Französische haben das Deutsche über Jahrhunderte tief geprägt, ohne seine grammatische Substanz aufzulösen.',
            marks: [
              ['konzeptionellen Mündlichkeit', 'clue'],
              ['ersetzen verkürzte Sätze, Satzzeichenvarianten und Bildsymbole jene Mimik und Stimmfärbung', 'answer'],
              ['ohne seine grammatische Substanz aufzulösen', 'answer'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Gleichwohl wäre es zu kurz gegriffen, jede Kritik als bloße Nostalgie abzutun. Einerseits zeigen korpuslinguistische Befunde, dass junge Menschen erstaunlich kreativ mit Sprachspiel, Ironie und Mehrsprachigkeit umgehen. Andererseits birgt die permanente Taktung digitaler Plattformen zwei reale Gefahren: Erstens droht im Zwang zur knappen Zuspitzung die Fähigkeit zu abwägender, differenzierter Argumentation zu verkümmern; zweitens wächst die Gefahr einer neuen sprachlichen Spaltung, wenn formelle Bildungssprache und flüchtige Alltagskommunikation immer weiter auseinanderdriften. Mein Fazit lautet daher: Nicht der Wandel an sich ist das Problem, sondern ein möglicher Verlust an Registerkompetenz – also an der Fähigkeit, souverän zwischen lockerem Chat, sachlichem Gutachten und öffentlicher Debatte zu wechseln. Genau diese sprachliche Beweglichkeit sollten Schulen und Medien gezielt stärken. Vielen Dank für Ihre Aufmerksamkeit – ich stehe Ihnen nun sehr gern für Rückfragen zur Verfügung.',
            marks: [
              ['Gleichwohl wäre es zu kurz gegriffen, jede Kritik als bloße Nostalgie abzutun.', 'clue'],
              ['im Zwang zur knappen Zuspitzung die Fähigkeit zu abwägender, differenzierter Argumentation zu verkümmern', 'answer'],
              ['Verlust an Registerkompetenz – also an der Fähigkeit, souverän zwischen lockerem Chat, sachlichem Gutachten und öffentlicher Debatte zu wechseln', 'answer'],
              ['ich stehe Ihnen nun sehr gern für Rückfragen zur Verfügung.', 'clue'],
            ],
          },
          {
            speaker: 'Prüferin (Dr. Weber)',
            gender: 'female',
            de: 'Vielen Dank, Frau Shrestha. Sie hoben die Registerkompetenz hervor – beobachten Sie nicht dennoch, dass selbst Studierende zunehmend Mühe haben, längere Sachtexte stilistisch sauber ohne Umgangssprache zu formulieren?',
            marks: [
              ['längere Sachtexte stilistisch sauber ohne Umgangssprache zu formulieren', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Das ist ein sehr berechtigter Einwand, Frau Dr. Weber. Tatsächlich zeigen Erfahrungen aus Schreibzentren, dass die Sicherheit im formellen Ausdruck spürbar nachlässt – allerdings liegt die Ursache nach meiner Einschätzung weniger im Chatten selbst als vielmehr darin, dass heute deutlich seltener längere, anspruchsvolle Texte im Zusammenhang gelesen werden. Wer regelmäßig Essays, Reportagen und Sachbücher liest, erwirbt ganz nebenbei ein feines Gespür dafür, welches Register in welche Situation gehört; fehlende Leseerfahrung lässt sich durch bloße Kritik an Jugendsprache jedenfalls nicht ersetzen.',
            marks: [
              ['Das ist ein sehr berechtigter Einwand', 'clue'],
              ['dass heute deutlich seltener längere, anspruchsvolle Texte im Zusammenhang gelesen werden', 'answer'],
              ['fehlende Leseerfahrung lässt sich durch bloße Kritik an Jugendsprache jedenfalls nicht ersetzen', 'answer'],
            ],
          },
        ],
        examinerWatch: {
          en: 'C2 Sprechen Teil 1 is a SOLO 5-minute academic talk before two examiners — no candidate partner! Speak freely from minimal keywords, open with a crisp guiding question, weave genuine nuance (“Gleichwohl …”, “Einerseits … andererseits …”), and treat examiner follow-up questions as an intellectual dialogue rather than an interrogation.',
          ne: 'C2 Sprechen Teil 1 दुई परीक्षकसामु एक्लै दिने ५ मिनेटको शैक्षिक प्रस्तुति हो — कुनै अर्को परीक्षार्थी साथी हुँदैन! छोटा मुख्य शब्द हेरेर स्वतन्त्र बोल्नुहोस्, स्पष्ट प्रश्नबाट सुरु गरी सन्तुलित तर्क („Gleichwohl …“, „Einerseits … andererseits …“) राख्नुहोस् र परीक्षकको प्रश्नलाई बौद्धिक संवादजस्तै सहज रूपमा सम्हाल्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Split your 15-min prep', ne: '१. १५ मिनेट तयारी बाँड्नुहोस्' },
            en: 'Use 8 minutes to outline 4 crisp keyword blocks for your Teil 1 talk and save 7 minutes to prepare pro/contra points for your Teil 2 examiner debate.',
            ne: '१५ मिनेटमध्ये ८ मिनेट भाग १ को ४ बुँदाको खाकामा र ७ मिनेट भाग २ को परीक्षकसँगको बहसका तर्क टिप्न छुट्याउनुहोस्।',
          },
          {
            label: { en: '2. Signpost like a lecture', ne: '२. व्याख्यानजस्तै स्पष्ट खण्ड देखाउनुहोस्' },
            en: 'Guide both examiners verbally through every shift (“Blickt man zunächst …”, “Gleichwohl …”, “Mein Fazit lautet daher …”).',
            ne: 'प्रत्येक खण्ड बदल्दा स्पष्ट संकेत बोल्नुहोस् („Blickt man zunächst …“, „Gleichwohl …“, „Mein Fazit lautet daher …“)।',
          },
          {
            label: { en: '3. Answer pushback with poise', ne: '३. परीक्षकको प्रश्न शान्तसँग सम्हाल्नुहोस्' },
            en: 'Validate the examiner’s follow-up (“Das ist ein sehr berechtigter Einwand”), distinguish root cause from symptom, and answer in 2–3 well-built sentences.',
            ne: 'परीक्षकको बुँदा स्वीकार्दै („Das ist ein sehr berechtigter Einwand“) मूल कारण र सतही लक्षण छुट्याएर २–३ सन्तुलित वाक्यमा जवाफ दिनुहोस्।',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // SPRECHEN TEIL 2 · Debatte mit Prüfer (Solo, ca. 5 Min. · 6 Turns)
      // -----------------------------------------------------------------------
      {
        teil: 2,
        title: 'Debatte mit Prüfer (Solo, ca. 5 Min.)',
        cardType: 'debate',
        prepMin: 15,
        speakMin: 5,
        modeLabel: {
          en: 'Solo debate with examiner',
          ne: 'परीक्षकसँग एकल बहस',
        },
        directionsDe:
          'Führen Sie nun eine etwa fünfminütige kontroverse Debatte mit einem der Prüfenden. Vertreten Sie Ihren gewählten Standpunkt klar und argumentativ, reagieren Sie flexibel auf scharfe Gegenargumente und zeigen Sie souveräne Diskursführung auf C2-Niveau.',
        promptTitle: 'Streitfrage: Sollten historische Denkmäler mit problematischer Vergangenheit aus dem öffentlichen Raum entfernt oder kritisch kommentiert an ihrem Ort belassen werden?',
        cards: [
          {
            head: '1. Eigene Position zuspitzen',
            prompt: 'Beziehen Sie sofort eine eindeutige, reflektierte Stellung (z. B. für kritische Kontextualisierung am Originalort statt pauschaler Entfernung).',
            cue: 'Klare Grundhaltung · Ausnahmen präzise abgrenzen',
          },
          {
            head: '2. Lernort vs. Ehrung',
            prompt: 'Unterscheiden Sie zwischen unkommentierter Verehrung und aktiver historischer Auseinandersetzung im öffentlichen Stadtraum.',
            cue: 'Sichtbare Reibung statt unsichtbarem Vergessen',
          },
          {
            head: '3. Gegenargumente entkräften',
            prompt: 'Gehen Sie souverän auf die Perspektive Betroffener, auf Museumsargumente und auf Vorwürfe der „Geschichtstilgung“ ein.',
            cue: 'Einwände ernst nehmen · differenziert kontern',
          },
          {
            head: '4. Kriterien & Kompromiss',
            prompt: 'Schlagen Sie transparente demokratische Verfahren vor, nach denen Kommunen im Einzelfall entscheiden können.',
            cue: 'Bürgerbeteiligung · fachliche Kommission · Einzelfallprüfung',
          },
        ],
        partnerCues: [
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Frau Shrestha, das klingt in der Theorie wunderbar pädagogisch – aber mal ehrlich: Für Menschen, deren Vorfahren unter kolonialer Gewalt gelitten haben, bleibt ein überlebensgroßer Sockel mitten auf dem Marktplatz doch eine tägliche Demütigung, egal wie klein eine erklärende Messingtafel daneben hängt!',
            en: 'Ms. Shrestha, that sounds wonderfully educational in theory — but honestly, for people whose ancestors suffered colonial violence, an oversized pedestal right on the market square stays a daily humiliation no matter how small an explanatory brass plaque sits beside it!',
            ne: 'सुश्री श्रेष्ठ, सिद्धान्तमा त यो शैक्षिक सुनिन्छ — तर साँचो भन्नुपर्दा, जसका पुर्खाले औपनिवेशिक दमन भोगे, तिनका लागि मुख्य चोकमा ठडिएको विशाल शालिक छेउमा सानो ताम्रपत्र राखे पनि दैनिक अपमान नै रहन्छ नि!',
          },
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Genau deshalb gehören solche Standbilder doch ins Museum! Dort stehen sie sicher, werden wissenschaftlich erklärt, und niemand muss sie unfreiwillig auf dem Weg zur Arbeit ansehen – was spricht eigentlich gegen diese saubere Lösung?',
            en: 'That is precisely why such statues belong in a museum! There they sit safely, get scholarly explanations, and nobody is forced to look at them on their way to work — what really speaks against that clean solution?',
            ne: 'ठीक यही कारणले यस्ता मूर्ति सङ्ग्रहालयमा लैजानुपर्छ नि! त्यहाँ सुरक्षित रहन्छन्, विज्ञले व्याख्या गर्छन् र काममा जाँदा कसैले जबरजस्ती हेर्नुपर्दैन — यो सफा समाधानमा समस्या के छ र?',
          },
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Wenn wir aber bei jedem einzelnen Denkmal jahrelange Bürgerforen und Fachkommissionen einrichten, zerredet eine Stadt das Problem doch nur, bis am Ende gar nichts mehr passiert. Braucht Politik da nicht manchmal eine klare, zügige Entscheidung?',
            en: 'Yet if we set up years-long citizen forums and expert panels for every single monument, a city just talks the issue to death until nothing happens at all. Doesn’t politics sometimes need a clear, swift decision?',
            ne: 'तर हरेक स्मारकका लागि वर्षौँसम्म नागरिक मञ्च र विज्ञ समिति बनाउँदै गयौँ भने सहरले कुरा मात्र गर्छ र केही काम हुँदैन। राजनीतिमा कहिलेकाहीँ छिटो र स्पष्ट निर्णय चाहिँदैन र?',
          },
        ],
        modelTurns: [
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Frau Shrestha, lassen Sie uns direkt kontrovers starten: Wenn eine Stadt demokratische Werte ernst nimmt, darf sie meiner Meinung nach keine Denkmäler von Kolonialbeamten oder antidemokratischen Machthabern mehr auf zentralen Plätzen stehen lassen – solche Standbilder gehören konsequent abgebaut und ins Museum verlagert. Wie stehen Sie dazu?',
            marks: [
              ['konsequent abgebaut und ins Museum verlagert', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Ich verstehe den Impuls hinter dieser Forderung sehr gut, Herr Hofstetter, halte ein pauschales Abräumen jedoch für den falschen Weg. Meiner Überzeugung nach sollte eine demokratische Stadt problematische Denkmäler – von extremen Ausnahmen abgesehen – durch sichtbare, künstlerisch und historisch entschiedene Kommentierungen im öffentlichen Raum aufbrechen. Denn das bloße Verschwindenlassen eines Sockels erzeugt oft eine trügerische Sauberkeit: Die historische Schuld wirkt aus dem Stadtbild getilgt, obwohl ihre Folgen in Sprache, Institutionen und Alltag längst weiterwirken.',
            marks: [
              ['halte ein pauschales Abräumen jedoch für den falschen Weg', 'clue'],
              ['durch sichtbare, künstlerisch und historisch entschiedene Kommentierungen im öffentlichen Raum aufbrechen', 'answer'],
              ['trügerische Sauberkeit', 'clue'],
            ],
          },
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Das klingt theoretisch sehr feinsinnig, Frau Shrestha. Aber versetzen Sie sich doch einmal in Menschen, deren Familien unter kolonialer Gewalt oder Diktatur gelitten haben: Für sie bleibt ein monumentales Heldenbild auf dem zentralen Platz eine alltägliche Zumutung – daran ändert auch eine unscheinbare Infotafel am Sockel herzlich wenig!',
            marks: [
              ['alltägliche Zumutung', 'trap'],
              ['unscheinbare Infotafel am Sockel', 'clue'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Diesen Einwand nehme ich sehr ernst – eine winzige, leicht überlesbare Messingtafel am Rand wäre tatsächlich reine Alibipolitik und völlig unzureichend. Wenn ich für kritische Kommentierung plädiere, meine ich gerade keine schüchterne Fußnote, sondern einen spürbaren Eingriff, der die alte Ehrung sichtbar entmachtet: etwa indem ein Gegendenkmal den Blick bricht, der Sockel abgetragen und die Figur auf Augenhöhe versetzt wird oder Stimmen der Opfer dauerhaft in den Raum eingeschrieben werden. Wo ein Bauwerk allerdings ungebrochen menschenverachtende Propaganda transportiert, etwa ein explizites NS-Hoheitszeichen, ziehe auch ich eine klare Grenze – dort ist die Entfernung zwingend.',
            marks: [
              ['Diesen Einwand nehme ich sehr ernst', 'clue'],
              ['reine Alibipolitik und völlig unzureichend', 'answer'],
              ['einen spürbaren Eingriff, der die alte Ehrung sichtbar entmachtet', 'answer'],
              ['ziehe auch ich eine klare Grenze – dort ist die Entfernung zwingend', 'answer'],
            ],
          },
          {
            speaker: 'Prüfer (Herr Hofstetter)',
            gender: 'male',
            de: 'Aber genau bei den vielen Grenzfällen dazwischen frage ich mich: Wäre das Stadtmuseum nicht der weitaus ehrlichere Ort? Und wenn wir stattdessen überall lange Bürgerforen abhalten, zerredet eine Stadt das Problem doch nur, bis gar nichts geschieht.',
            marks: [
              ['Wäre das Stadtmuseum nicht der weitaus ehrlichere Ort?', 'clue'],
              ['zerredet eine Stadt das Problem doch nur', 'trap'],
            ],
          },
          {
            speaker: 'Lakshmi Shrestha',
            gender: 'female',
            de: 'Ins historische Museum gehen überwiegend Menschen, die sich ohnehin bereits für Geschichte interessieren; der öffentliche Platz hingegen konfrontiert eine ganze Stadtgesellschaft mit ihrer widersprüchlichen Vergangenheit. Um dennoch nicht im endlosen Streit stecken zu bleiben, bräuchte es klare, zeitlich befristete Verfahren: Eine unabhängige Kommission aus Historikerinnen, Kunstschaffenden und betroffenen Gruppen legt binnen sechs Monaten begründete Optionen vor – von radikaler Umgestaltung bis zur begründeten Verlagerung im Extremfall –, über die der Stadtrat nach einer öffentlichen Anhörung verbindlich entscheidet. So bleibt Erinnerung weder blinde Verehrung noch bequemes Wegschließen.',
            marks: [
              ['Ins historische Museum gehen überwiegend Menschen, die sich ohnehin bereits für Geschichte interessieren', 'answer'],
              ['klare, zeitlich befristete Verfahren', 'answer'],
              ['über die der Stadtrat nach einer öffentlichen Anhörung verbindlich entscheidet', 'answer'],
              ['weder blinde Verehrung noch bequemes Wegschließen', 'clue'],
            ],
          },
        ],
        examinerWatch: {
          en: 'In C2 Teil 2, the examiner deliberately pushes back hard to test whether you can hold your ground without losing poise or repeating yourself. Never collapse immediately (“Ja, Sie haben recht”) and never turn defensive: concede the valid kernel (“eine winzige Tafel wäre tatsächlich Alibipolitik”), sharpen your distinction, and draw a clear boundary for exceptions.',
          ne: 'C2 भाग २ मा परीक्षकले जानाजानी कडा प्रतिवाद गर्छन्, जसबाट तपाईं नडगमगाई र एउटै कुरा नदोहोर्‍याई तर्क टिकाउन सक्नुहुन्छ कि हुँदैन जाँचिन्छ। तुरुन्त हार नमान्नुहोस् („Ja, Sie haben recht“) र नरिसाउनुहोस्: परीक्षकको सही अंश स्वीकार्दै („Alibipolitik“) आफ्नो तर्क झन् तिखो र स्पष्ट सीमासहित प्रस्तुत गर्नुहोस्।',
        },
        protocol: [
          {
            label: { en: '1. Concede, then sharpen', ne: '१. स्वीकारेर तर्क तिखार्नुहोस्' },
            en: 'Use the C2 pivot pattern: validate the kernel of the examiner’s attack (“Das Museumsargument hat Charme, greift jedoch … zu kurz”), then land a deeper counter-reason.',
            ne: 'C2 ढाँचा चलाउनुहोस्: परीक्षकको तर्कको बलियो पक्ष स्वीकारेर („hat Charme, greift jedoch zu kurz“) झन् गहिरो प्रतिउत्तर दिनुहोस्।',
          },
          {
            label: { en: '2. Draw clear exceptions', ne: '२. अपवादको स्पष्ट सीमा कोर्नुहोस्' },
            en: 'Showing where your own principle stops (“bei expliziten NS-Zeichen ziehe ich eine klare Grenze”) proves true C2 nuance and disarms extreme counter-examples.',
            ne: 'आफ्नो नियम कहाँ लागू हुँदैन भन्ने स्पष्ट सीमा देखाउँदा (जस्तै चरम अपवाद) तपाईंको तर्क अझ परिपक्व र C2 स्तरको देखिन्छ।',
          },
          {
            label: { en: '3. Keep register crisp Sie', ne: '३. सधैँ शिष्ट Sie कायम राख्नुहोस्' },
            en: 'Address the examiner formally (“Herr Hofstetter / Frau Dr. Weber”) and maintain calm, persuasive academic-debate cadence even under sharp interruption.',
            ne: 'परीक्षकलाई सधैँ औपचारिक „Sie“ र नामले सम्बोधन गर्नुहोस् र बीचमा कडा प्रश्न आए पनि शान्त, प्रभावशाली लयमा बहस जारी राख्नुहोस्।',
          },
        ],
      },
    ],
  },
}

export default MOCK_C2_01
