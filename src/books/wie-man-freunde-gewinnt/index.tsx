import type { BookDefinition } from '../../types/yuno'
import {
  AppreciationVsFlatteryLab,
  BaitRewriterLab,
  CriticismBoomerangLab,
  DesireAwakenerTree,
  DesiresAndImportanceRadar,
  IvsYouConversationRadar,
  LincolnDrawerFilterLab,
  NameAndBirthdayVaultLab,
  SmileActionEmotionLab,
} from './visuals'

const wieManFreundeGewinntBook: BookDefinition = {
  id: 'wie-man-freunde-gewinnt',
  slug: 'wie-man-freunde-gewinnt',
  title: 'Wie man Freunde gewinnt',
  subtitle: 'Das einzige Buch, das du brauchst, um beliebt und einflussreich zu sein',
  author: 'Dale Carnegie',
  year: 1936,
  source: 'Buch + Markierungen',
  status: 'reading',
  categoryId: 'philosophie',
  topics: ['Kommunikation', 'Psychologie', 'Führung', 'Beziehungen'],
  accent: '#15803D',
  accentSoft: '#DCFCE7',
  coverPath: './covers/wie-man-freunde-gewinnt.jpg',
  coreThesis:
    'Menschen sind keine rein logischen, sondern emotionale Wesen voller Stolz und Bedürfnis nach Anerkennung. Echter Einfluss entsteht niemals durch Kritik, Druck oder Verurteilung — sondern durch Respekt, echtes Verstehen und positive Bestärkung.',
  coreSystemsSummary: [
    {
      id: 'sys-criticism-boomerang',
      badge: 'SYS 01',
      title: 'Der Kritik-Bumerang & Psychologische Sicherheit',
      tagline: 'Warum Kritik abprallt (Skinner, Selye, Emotion vs. Logik) und Bestärkung wirkt.',
    },
    {
      id: 'sys-deescalation-perspective',
      badge: 'SYS 02',
      title: 'Schubladen-Filter, Perspektivwechsel & Zuhör-Deeskalation',
      tagline: 'Lincolns Brief, Henry Fords Doppelblick & wütende Kunden durch Zuhören beruhigen.',
    },
    {
      id: 'sys-appreciation-engine',
      badge: 'SYS 03',
      title: 'Geltungsdrang, Wertschätzung & stille Komplimente',
      tagline: '8 Grundwünsche, Wertschätzung vs. Schmeichelei, Namen merken & gebanntes Zuhören.',
    },
    {
      id: 'sys-bait-winwin',
      badge: 'SYS 04',
      title: 'Das Köder- & Win-Win-Prinzip (Regel 3)',
      tagline: 'Erdbeeren vs. Würmer, Wünsche wecken statt überreden & Brief-/Gesprächs-Umkehr.',
    },
    {
      id: 'sys-sympathy-magnet',
      badge: 'SYS 05',
      title: 'Der Sympathie-Magnet: Interesse, Namen & Zuhören',
      tagline: '3.900× „Ich“-Falle, Geburtstags-System, Napoleon-III.-Namens-Technik & 100×-Prinzip.',
    },
    {
      id: 'sys-smile-mindset',
      badge: 'SYS 06',
      title: 'Ausstrahlung & Mentale Steuerung: Lächeln & Handlung → Gefühl',
      tagline: 'William James’ Body-First-Regelkreis, Shakespeare, Phone Power & Wartezimmer-Effekt.',
    },
  ],
  chapters: [
    {
      id: 'wfg-ch-1-respekt',
      number: 1,
      title: 'Teil 1 · Kap. 1: Respekt — Kritisieren, verurteilen und klagen Sie nicht',
      subtitle: 'Grundregeln im Umgang mit Menschen (S. 30–49)',
      oneLiner:
        'Kritik ist zwecklos und gefährlich: Sie zwingt Menschen in die Defensive, verletzt ihren Stolz und kehrt wie ein Bumerang als Groll zu uns zurück.',
      bullets: [
        'System 1 (Kritik-Bumerang & Psychologische Sicherheit): 99 % aller Menschen üben nie Selbstkritik (Crowley, Al Capone, Taft); B.F. Skinner & Hans Selye zeigen, dass Belohnung Bestrafung schlägt; „Wenn man Honig haben möchte, darf man den Bienenstock nicht umtreten.“',
        'Menschen sind emotionale, keine rein logischen Wesen (Stolz & Eitelkeit) — George Johnston löste die Bauhelm-Pflicht erst durch respektvolle Fragen statt Zeigefinger.',
        'System 2 (Schubladen-Filter, Selbstfokus & Perspektivwechsel): Abraham Lincoln schrieb 1863 einen scharfen Brief an General Meade, schickte ihn aber nie ab („Richtet nicht, damit ihr nicht gerichtet werdet“); ebenso Mark Twains unveröffentlichte Briefe.',
        'Selbstfokus (S. 41–42), Benjamin Franklins Regel („Über niemanden schlecht sprechen und all das Gute berichten“), Bob Hoovers Vertrauens-Move (Carlyle: wahre Größe im Umgang mit dem „kleinen Mann“) & „Alles verstehen heißt alles verzeihen“ → Regel 1: Kritisieren, verurteilen und klagen Sie nicht.',
      ],
      relatedSystemIds: ['sys-criticism-boomerang', 'sys-deescalation-perspective'],
      deepDive: {
        visualization: CriticismBoomerangLab,
        visualizationTitle: 'System 1 im Kapitel: Der Kritik-Bumerang-Simulator (4 Buch-Fälle)',
        visualizationHint:
          'Wähle ein Beispiel aus Kapitel 1 und vergleiche Pfad A (Kritik) mit Pfad B (Carnegie).',
        extraVisualizations: [
          {
            title: 'System 2 im Kapitel: Lincolns Schubladen-Filter & Perspektivwechsel',
            hint: 'Schiebe den Regler von der Impuls-Reaktion über die Schubladen-Pause bis zum Carnegie-Move.',
            component: LincolnDrawerFilterLab,
          },
        ],
        practicalApplication: {
          title: 'Regel 1 im Alltag anwenden (inkl. Carnegies Arbeitsbuch-Prinzip, S. 30)',
          steps: [
            'Bevor du kritisierst, stoppe kurz und frage: „Will ich gerade Dampf ablassen — oder will ich wirklich Honig gewinnen?“',
            'Schubladen-Pause (Lincoln/Twain): Bei Ärger scharfe Antworten erst zurückhalten und die Perspektive des anderen einnehmen.',
            'Vertrauens-Reset (Bob Hoover) & Franklin-Regel: Statt zu verurteilen, das Gute betonen und bei sich selbst anfangen.',
            'Arbeitsbuch-Tipp (S. 30): Wende Regel 1 diese Woche täglich an und notiere dir abends, wann du Kritik durch Verständnis ersetzt hast.',
          ],
        },
        highlights: [
          {
            quote:
              'Wie der Psychologe B.F. Skinner in seinen Experimenten bewiesen hat, lernen Tiere viel schneller durch die Belohnung des erwünschten Verhaltens und behalten das Gelernte sehr viel besser als durch eine Bestrafung unerwünschten Verhaltens. Wie spätere Untersuchungen zeigten, gilt dies auch für Menschen.',
            pageOrContext: 'S. 34 · Deine gelbe Markierung',
            note: 'Psychologische Basis: Positives Verstärken schlägt Bestrafung nachhaltig.',
          },
          {
            quote:
              'So sehr wir auch nach Bestätigung dürsten, so sehr fürchten wir, verurteilt zu werden.',
            pageOrContext: 'S. 34 · Hans Selye (Markierung)',
          },
          {
            quote: 'Wenn man Honig haben möchte, darf man den Bienenstock nicht umtreten.',
            pageOrContext: 'S. 34 · Leitbild zu Regel 1 (Markierung)',
          },
          {
            quote:
              'Kritik ist wie ein Bumerang, sie kommt immer zu einem zurück. Außerdem wird sich die Person, die wir korrigieren und aburteilen, nur rechtfertigen und uns wiederum verurteilen.',
            pageOrContext: 'S. 37 · Bumerang-Effekt & Präsident Taft (Markierung)',
          },
          {
            quote: 'Richtet nicht, damit ihr nicht gerichtet werdet.',
            pageOrContext: 'S. 39 · Abraham Lincolns Lieblingszitat (Markierung)',
          },
          {
            quote:
              'Durch seine eigene Erfahrung hatte er erkannt, dass scharfe Kritik und Vorwürfe meist zwecklos sind.',
            pageOrContext: 'S. 41 · Abraham Lincoln nach Gettysburg (Markierung)',
          },
          {
            quote:
              'Aber warum fangen Sie nicht bei sich selbst an? Aus rein egoistischer Sicht ist das viel sinnvoller, als andere ändern zu wollen. Außerdem ist es wesentlich ungefährlicher.',
            pageOrContext: 'S. 41–42 · Selbstfokus & Konfuzius (Markierung)',
          },
          {
            quote:
              'Wenn man mit Menschen umgeht, darf man nicht vergessen, dass es nicht um logische Wesen geht.',
            pageOrContext: 'S. 43 · Emotion, Stolz & Eitelkeit (Markierung)',
          },
          {
            quote: 'Über niemanden werde ich schlecht sprechen und all das Gute über alle berichten.',
            pageOrContext: 'S. 43 · Benjamin Franklins Erfolgsrezept (Markierung)',
          },
          {
            quote: 'Ein großer Mensch zeigt seine Größe darin, wie er den kleinen Mann behandelt.',
            pageOrContext: 'S. 43 · Carlyle & Bob Hoover (Markierung)',
          },
          {
            quote:
              'Anstatt die Menschen zu verurteilen, versuchen wir doch, sie zu verstehen. Warum tun sie das, was sie tun? Daraus entsteht Sympathie, Toleranz und Freundlichkeit. »Alles verstehen heißt alles verzeihen.«',
            pageOrContext: 'S. 49 · Schlussakkord vor Regel 1 (Markierung)',
          },
          {
            quote:
              'Gott selbst, werter Herr, wartete mit dem Urteil über den Menschen bis zum letzten Tag. Warum sollten wir es anders machen?',
            pageOrContext: 'S. 49 · Dr. Johnson (Markierung)',
          },
        ],
        quizIds: [
          'wfg-q-hoover',
          'wfg-q-skinner-selye',
          'wfg-q-verstehen-franklin',
          'wfg-q-anchors-connect',
        ],
      },
    },
    {
      id: 'wfg-ch-2-anerkennung',
      number: 2,
      title: 'Teil 1 · Kap. 2: Das große Geheimnis im Umgang mit Menschen',
      subtitle: 'Geltungsdrang, 8 Grundwünsche & aufrichtige Wertschätzung (S. 50–63)',
      oneLiner:
        'Es gibt nur einen Weg, jemanden dauerhaft zu etwas zu bewegen: ihn dazu zu bringen, es selbst zu wollen — indem man sein tiefstes Bedürfnis nach Anerkennung ehrlich stillt.',
      bullets: [
        'System 3 (Motivations-Motor): Zwang/Drohung wirkt nur solange man hinschaut; der stärkste menschliche Antrieb (Freud & John Dewey) ist „das Bedürfnis, wichtig zu sein“ — der einzige der 8 Grundwünsche, der fast immer ungestillt bleibt.',
        'Derselbe Geltungsdrang treibt Menschen zu großen Taten (Dickens, Earhart, Marie Curie, Rockefeller) oder in Kriminalität/Gangs (E.P. Mulrooney).',
        'Ergänzt System 1 (Kritik-Bumerang): Charles Schwab (1 Mio. $/Jahr) beweist, dass Kritik vom Vorgesetzten Ehrgeiz tötet, während eine Atmosphäre des Lobes Höchstleistungen weckt („Von meinem Fehler spricht man immer, von meinen guten Taten nimmer“).',
        'Praxis & Grenze (Regel 2): Rockefeller lobt 60 % Rettung statt Verlust, 6-Rosen-Karte, Alice MacDougall, Ziegfelds Wechselwirkung von Anerkennung & Selbstvertrauen; strikte Trennung von ehrlicher Wertschätzung vs. billiger Schmeichelei + Emersons Lern-Haltung.',
      ],
      relatedSystemIds: ['sys-appreciation-engine', 'sys-criticism-boomerang'],
      deepDive: {
        visualization: DesiresAndImportanceRadar,
        visualizationTitle: 'System 3 im Kapitel: Das 8-Wünsche- & Geltungsdrang-Radar',
        visualizationHint:
          'Klicke alle 8 Grundwünsche an und vergleiche die konstruktive vs. destruktive Wirkung von Geltungsdrang.',
        extraVisualizations: [
          {
            title: 'Wertschätzung vs. Schmeichelei — Detektor & Praxis-Beispiele',
            hint: 'Schiebe den Regler zwischen „Falschgeld“-Schmeichelei und echter Wertschätzung (Regel 2).',
            component: AppreciationVsFlatteryLab,
          },
        ],
        practicalApplication: {
          title: 'Regel 2 täglich umsetzen („Funken Dankbarkeit hinterlassen“, S. 62–63)',
          steps: [
            'Schalte deine 95 % Selbstbezogenheit kurz ab und suche bei jedem Gespräch 1 konkretes Detail, das du an der Person ehrlich schätzt.',
            'Nutze Emersons Brille: „Worin ist mir dieser Mensch überlegen, was kann ich von ihm lernen?“',
            'Lobe konkret statt pauschal (wie Rockefeller: 60 % gerettet, oder im Restaurant/Alltag gezielt danken) — niemals mit hohler Schmeichelei.',
            'Denke an die 6-Rosen-Lektion: Sag den Menschen, die dir nahestehen, aktiv, was du an ihnen schätzt — nicht erst, wenn es zu spät ist.',
          ],
        },
        highlights: [
          {
            quote:
              'Wenn man es sich recht überlegt, gibt es im Prinzip nur einen Weg, jemanden dazu zu bringen, etwas zu tun. Nur einen. Und zwar, indem man die Person dazu bringt, es zu wollen.',
            pageOrContext: 'S. 50 · Kernprinzip von Kapitel 2 (Markierung)',
          },
          {
            quote:
              'Die einzige Art und Weise, dass ich Sie zu etwas bringen kann, ist, Ihnen etwas zu geben, was Sie haben möchten. Was also möchten Sie?',
            pageOrContext: 'S. 50 · Zwang vs. echtes Wollen (Markierung)',
          },
          {
            quote:
              'Der stärkste Antrieb des Menschen sei »das Bedürfnis, wichtig zu sein«.',
            pageOrContext: 'S. 50–51 · John Dewey & die 8 Grundwünsche (Markierung)',
            note: 'Die 8 Wünsche: Gesundheit, Essen, Schlaf, Geld, Glaube, Sexualität, Kinder, Wichtig-Sein.',
          },
          {
            quote:
              'Dieses Bedürfnis nach Geltung inspirierte Charles Dickens, Amelia Earhart, Marie Curie, John D. Rockefeller … und treibt viele junge Leute dazu, sich Gangs anzuschließen und kriminell zu werden.',
            pageOrContext: 'S. 52 · Beide Seiten des Geltungsdrangs (Markierung)',
          },
          {
            quote:
              'Durch Wertschätzung und Ermutigung lässt sich das Potenzial einer Person fördern. Nichts tötet den Ehrgeiz eines Menschen mehr als Kritik von der oder dem Vorgesetzten. Wenn ich eine Leistung schätze, dann äußere ich tiefempfundenen Beifall und spare nicht mit Lob.',
            pageOrContext: 'S. 55 · Charles Schwab (Markierung)',
          },
          {
            quote: 'Von meinem Fehler spricht man immer, von meinen guten Taten nimmer.',
            pageOrContext: 'S. 55 · Sprichwort (Markierung)',
          },
          {
            quote:
              '… bisher bin ich noch niemandem begegnet, der nicht in einer von Lob geprägten Atmosphäre besser und engagierter gearbeitet hätte als in einer, die sich durch eine kritische Haltung auszeichnete.',
            pageOrContext: 'S. 55 · Charles Schwab (Markierung)',
          },
          {
            quote:
              'Mir fallen keine sechs Dinge ein, die du ändern sollst. Ich liebe dich so, wie du bist. … Da ist mir aufgegangen, was Anerkennung bewirken kann.',
            pageOrContext: 'S. 56–57 · Die 6-Rosen-Geschichte (Markierung)',
          },
          {
            quote: 'Ziegfeld wusste um die Wechselwirkung von Anerkennung und Selbstvertrauen.',
            pageOrContext: 'S. 59 · Florenz Ziegfeld (Markierung)',
          },
          {
            quote:
              'Jeder Mensch, dem ich begegne, ist mir auf irgendeine Weise überlegen. Und ich kann von ihm lernen.',
            pageOrContext: 'S. 63 · Ralph Waldo Emerson (Markierung)',
            note: 'Wer tiefempfundenen Beifall spendet, dessen Worte hält das Gegenüber noch Jahre später in Ehren.',
          },
        ],
        quizIds: ['wfg-q-schwab-rockefeller', 'wfg-q-appreciation-vs-flattery', 'wfg-q-ch2-connect'],
      },
    },
    {
      id: 'wfg-ch-3-koeder',
      number: 3,
      title: 'Teil 1 · Kap. 3: Der Köder muss dem Fisch schmecken',
      subtitle: 'Perspektivwechsel, Win-Win & einen lebhaften Wunsch wecken (S. 64–81)',
      oneLiner:
        'Sprich nicht darüber, was du willst (Erdbeeren mit Sahne), sondern darüber, was dein Gegenüber will (Wurm am Haken) — und zeige, wie beide Seiten davon profitieren.',
      bullets: [
        'System 4 (Köder- & Win-Win-Prinzip): Lloyd George & Emersons Kälbchen zeigen, dass Überreden/Drücken scheitert — erst wer Wünsche antizipiert (Andrew Carnegie, Harry A. Overstreet) und echte Vorteile zeigt, weckt freiwillige Kooperation.',
        'Stopp-Frage vor jedem Gespräch (S. 67): „Wie schaffe ich es, dass die Person es selbst will?“ (Stan Novaks Sohn Tim & das Fingerstempeln, Michael Whiddens Shell-Tankstelle).',
        'Ergänzt System 2 (Perspektivwechsel): Henry Fords Erfolgsgeheimnis (S. 69) — die Dinge sowohl aus der Warte des anderen als auch aus der eigenen betrachten (Carnegies Hotel-Ballsaal: +50 % statt +300 %; Vermylen-Brief; Barbara Anderson: 11/12 Bank-Zusagen).',
        'Ergänzt System 3 (Motivations-Motor): William Winter (S. 81) — „Selbstentfaltung ist ein grundlegendes Bedürfnis“ (3-jährige Tochter macht Frühstück selbst & isst zwei Schüsseln) → Regel 3: Wecken Sie in anderen einen lebhaften Wunsch.',
      ],
      relatedSystemIds: [
        'sys-bait-winwin',
        'sys-deescalation-perspective',
        'sys-appreciation-engine',
      ],
      deepDive: {
        visualization: BaitRewriterLab,
        visualizationTitle: 'System 4 im Kapitel: „Ich-Modus → Fisch-Köder“-Umschreiber',
        visualizationHint:
          'Wähle 4 echte Fälle aus Kapitel 3 und schalte zwischen Erdbeeren (Ich-Fokus) und Fisch-Köder (Win-Win) um.',
        extraVisualizations: [
          {
            title: 'Der Wunsch-Wecker — Spielbarer Entscheidungsbaum (Shell & Familie)',
            hint: 'Spiele beide Buch-Szenarien durch und teste Überreden vs. Wunsch wecken.',
            component: DesireAwakenerTree,
          },
        ],
        practicalApplication: {
          title: 'Die 4-Schritt-Köder-Formel vor jeder E-Mail & Verhandlung',
          steps: [
            'Innehalten & Stopp-Frage stellen (S. 67): „Wie schaffe ich es, dass die andere Person es selbst will?“',
            'Henry Fords Doppelblick anwenden: Schreibe zuerst die Vor- und Nachteile aus Sicht deines Gegenübers auf (wie beim Hotel-Ballsaal).',
            'E-Mail/Gespräch umdrehen (Vermylen & Barbara Anderson): Starte im allerersten Satz mit dem konkreten Vorteil für dein Gegenüber — nie mit deinen eigenen Problemen.',
            'Win-Win prüfen (S. 78) & Selbstentfaltung nutzen: Profitieren wirklich beide Seiten? Und wie kann die andere Person die Idee zu ihrer eigenen machen?',
          ],
        },
        highlights: [
          {
            quote:
              'Jede Handlung basiert auf einem grundlegenden Wunsch … Wecken Sie in Ihrem Gegenüber den dringenden Wunsch, das zu tun, was Sie von ihm wünschen. Wem das gelingt, der hat die ganze Welt auf seiner Seite. Wem das nicht gelingt, der hat einen einsamen Weg vor sich.',
            pageOrContext: 'S. 66 · Harry A. Overstreet (Markierung)',
          },
          {
            quote:
              'Schon früh in seinem Leben begriff er, dass der einzige Weg, andere zu beeinflussen, darin besteht, ihre Wünsche zu antizipieren.',
            pageOrContext: 'S. 66 · Andrew Carnegie (Markierung)',
          },
          {
            quote:
              'Halten Sie vorher inne und fragen Sie sich: »Wie schaffe ich es, dass die Person es selbst will?«',
            pageOrContext: 'S. 67 · Die Stopp-Frage vor jedem Gespräch (Markierung)',
          },
          {
            quote:
              'Wenn es ein Erfolgsgeheimnis gibt, dann liegt es in der Fähigkeit, die Perspektive der anderen Person einzunehmen und die Dinge sowohl aus ihrer Warte als auch aus der eigenen zu betrachten.',
            pageOrContext: 'S. 69 · Henry Ford (Markierung)',
          },
          {
            quote:
              'Die beste Art und Weise, jemanden dazu zu bringen, etwas für einen zu tun, besteht darin, aufzuzeigen, welche Vorteile für die betreffende Person darin liegen.',
            pageOrContext: 'S. 79 · Win-Win-Prinzip ohne Manipulation (Markierung)',
          },
          {
            quote: 'Selbstentfaltung ist ein grundlegendes Bedürfnis',
            pageOrContext: 'S. 81 · William Winter & die zwei Schüsseln Frühstück (Markierung)',
            note: 'Lass andere eine Idee weiterentwickeln und als ihre eigene erleben.',
          },
        ],
        quizIds: ['wfg-q-anderson-vermylen', 'wfg-q-hotel-ford', 'wfg-q-ch3-connect'],
      },
    },
    {
      id: 'wfg-t2-ch-1-interesse',
      number: 4,
      title: 'Teil 2 · Kap. 1: So sind Sie überall willkommen',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Aufrichtiges Interesse (S. 83–96)',
      oneLiner:
        'Du gewinnst in zwei Monaten mehr echte Freunde, indem du dich aufrichtig für andere interessierst, als in zwei Jahren durch den Versuch, andere für dich zu interessieren.',
      bullets: [
        'System 5 (Sympathie-Magnet — Teil 1): Hund Tippy schließt ohne Verkaufsstrategie sofort Freundschaften; die NY-Telephone-Studie zählte in 500 Anrufen 3.900× das Wort „Ich“ — und auf jedem Gruppenfoto suchen wir zuerst unser eigenes Gesicht.',
        'Alfred Adler („Wozu leben wir?“, S. 85): Der Mensch, dem seine Mitmenschen nichts bedeuten, hat die größten Schwierigkeiten und verursacht alle menschlichen Misserfolge — selbst Autoren & Magier (Howard Thurston: „Ich liebe mein Publikum“) brauchen echte Menschenliebe.',
        'Kleine Gesten mit riesiger Wirkung: Theodore Roosevelt ruft bei seinem Kammerdiener wegen einer Virginiawachtel an; Duke of Windsor lernt Monate lang Spanisch; Charles Walters bringt Briefmarken für den Sohn des Bankdirektors mit.',
        'Praxis-System (S. 91 · komplett markiert): Das Geburtstags-Kalender-System (Geburtstag erfragen → notieren → im Januar in den Jahreskalender übertragen → pünktlich gratulieren) → Regel 1 (Teil 2): Interessieren Sie sich aufrichtig für Menschen.',
      ],
      relatedSystemIds: ['sys-sympathy-magnet', 'sys-appreciation-engine'],
      deepDive: {
        visualization: IvsYouConversationRadar,
        visualizationTitle: 'System 5 im Kapitel: Die 3.900×-„Ich“-Falle & Gesprächs-Radar',
        visualizationHint:
          'Vergleiche die NY-Telephone-Studie (3.900× „Ich“) mit aufrichtigem Interesse im Gespräch.',
        extraVisualizations: [
          {
            title: 'Das Geburtstags-Kalender-System (S. 91) & Beziehungs-Tresor',
            hint: 'Klicke oben auf „Geburtstags-System (S. 91)“ für den 4-Schritt-Jahres-Workflow.',
            component: NameAndBirthdayVaultLab,
          },
        ],
        practicalApplication: {
          title: 'Regel 1 (Teil 2) in den Alltag einbauen — ohne dich zu verstellen',
          steps: [
            'Installiere Carnegies Geburtstags-System (S. 91): Frage neue Kontakte und Freunde nach ihrem Geburtstag, notiere ihn direkt und übertrage alle Daten jeden Januar in deinen Kalender.',
            'Schalte beim Begrüßen auf volle Herzlichkeit (wie am Telefon mit „Hallo!“ voller Freude) — egal ob Geschäftsführung oder Verkaufspersonal (Edward Sykes Jr., Roosevelt).',
            'Erinnere dich an die 3.900×-„Ich“-Studie: Starte Gespräche mit echtem Interesse an dem, was dein Gegenüber gerade bewegt (Familie, Hobbys, Erfolge).',
            'Publilius Syrus (S. 96): Interesse ist keine Einbahnstraße — aufrichtiges Interesse nützt beiden Seiten und muss immer ehrlich gemeint sein.',
          ],
        },
        highlights: [
          {
            quote:
              'Man kann mehr Freundschaften schließen, indem man sich für einen Menschen interessiert, als zu versuchen, sein Interesse für einen selbst zu wecken.',
            pageOrContext: 'S. 84 · Hund Tippy (2 Monate vs. 2 Jahre · Markierung)',
          },
          {
            quote:
              'Die New York Telephone Company hat eine detaillierte Studie zu Telefongesprächen durchgeführt, um herauszufinden, welches Wort am häufigsten benutzt wird. Sie haben es sicher schon erraten: das Wort »Ich«. Es wurde in 500 Anrufen 3900-mal verwendet.',
            pageOrContext: 'S. 84 · NY-Telephone-Studie & Gruppenfoto-Effekt (Markierung)',
            note: 'Wenn du ein Gruppenfoto siehst, suchst du instinktiv zuerst dein eigenes Gesicht.',
          },
          {
            quote:
              'Der Mensch, dem seine Mitmenschen nichts bedeuten, hat im Leben die größten Schwierigkeiten und fügt anderen das größte Unrecht zu. Es sind solche Menschen, die alle menschlichen Misserfolge verursachen.',
            pageOrContext: 'S. 85 · Alfred Adler, „Wozu leben wir?“ (doppelt markiert)',
          },
          {
            quote:
              'Roosevelt rief persönlich bei seinem Kammerdiener James Amos an, um dessen Frau auf eine Virginiawachtel direkt vor dem Haus hinzuweisen.',
            pageOrContext: 'S. 87–88 · Theodore Roosevelt (Markierung)',
            note: 'Wahre Sympathie zeigt sich in aufmerksamen Kleinigkeiten gegenüber jedem Menschen.',
          },
          {
            quote:
              'Der Duke of Windsor verbrachte Monate damit, Spanisch zu lernen, um seine Reden in Südamerika in der Landessprache halten zu können.',
            pageOrContext: 'S. 90–91 · Wir alle mögen es, wenn Menschen uns bewundern (Markierung)',
          },
          {
            quote:
              'Jeden Januar übertrage ich die Geburtstage in meinen Jahreskalender und gratuliere pünktlich. Häufig bin ich der einzige Mensch, der an diesen Geburtstag gedacht hat.',
            pageOrContext: 'S. 91 · Carnegies Geburtstags-System (komplett markiert)',
          },
        ],
        quizIds: ['wfg-q-ich-slider', 'wfg-q-t2-rules-connect'],
      },
    },
    {
      id: 'wfg-t2-ch-2-laecheln',
      number: 5,
      title: 'Teil 2 · Kap. 2: Der erste Eindruck ist entscheidend',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Lächeln & William James (S. 97–105)',
      oneLiner:
        'Ein aufrichtiges Lächeln kostet nichts, öffnet Türen schneller als jeder Doktortitel — und laut William James regulierst du über bewusste Handlung & Haltung direkt dein Gefühl.',
      bullets: [
        'System 6 (Ausstrahlung & Mentale Steuerung): Charles Schwabs Lächeln war „eine Million Dollar wert“; ein Lächeln sagt ohne Worte: „Ich mag Sie. Sie machen mich glücklich. Ich freue mich, Sie zu sehen.“ (Dr. Sprouls Wartezimmer-Baby & Kaufhaus-Personalchefin: Lächeln schlägt Philosophie-Doktortitel).',
        'Phone Power (S. 98): Man hört ein Lächeln sofort in deiner Stimme am Telefon (Robert Cryer gewinnt damit einen hochbegehrten Doktoranden).',
        'William James’ Body-First-Prinzip (S. 101 · ausführlich markiert): Gefühle lassen sich nicht direkt per Willen befehlen, wohl aber Handlungen! Wer sich aufrecht hinsetzt, lächelt, summt und handelt, als wäre er gut gelaunt, steuert seine Stimmung indirekt um.',
        'Shakespeare & innere Verfasstheit (S. 102): Glück hängt nicht von äußeren Umständen ab, sondern davon, wie wir über sie denken („Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu“) + Steinhardts 1-Wochen-Lächel-Experiment → Regel 2 (Teil 2): Lächeln Sie.',
      ],
      relatedSystemIds: ['sys-smile-mindset'],
      deepDive: {
        visualization: SmileActionEmotionLab,
        visualizationTitle: 'System 6 im Kapitel: William James’ „Handlung → Gefühl“-Schleife & Phone Power',
        visualizationHint:
          'Schalte zwischen „Auf Laune warten“ und „Handlung zuerst“ um und vergleiche Finsterblick vs. Lächeln.',
        practicalApplication: {
          title: 'Regel 2 (Teil 2) als 7-Tage-Experiment (wie William B. Steinhardt, S. 99–100)',
          steps: [
            'Morgen-Reset nach William James: Setze dich bewusst aufrecht hin, lächle im Spiegel und handle so, als wärst du bereits gut gelaunt.',
            'Phone Power aktivieren: Lächle jedes Mal kurz vor dem Abnehmen eines Telefonats oder vor dem Start eines Video-Calls — deine Stimme klingt sofort wärmer.',
            'Wartezimmer-Effekt nutzen: Lächle heute 3 fremde Menschen (Kasse, Büro, Nachbarschaft) aufrichtig an und beobachte den Reflex.',
            'Shakespeare-Check bei Frust (S. 102): Prüfe deine Gedanken — nicht die Lage selbst, sondern deine Bewertung macht sie gut oder schlecht.',
          ],
        },
        highlights: [
          {
            quote:
              'Charles Schwab sagte einmal, sein Lächeln sei eine Million Dollar wert gewesen … denn seine Persönlichkeit, sein Charme und seine Fähigkeit, Sympathien zu gewinnen, waren vermutlich der wahre Grund für seinen Erfolg.',
            pageOrContext: 'S. 97 · Charles Schwab (Markierung)',
          },
          {
            quote:
              'Mit einem Lächeln sagt man: »Ich mag Sie. Sie machen mich glücklich. Ich freue mich, Sie zu sehen.«',
            pageOrContext: 'S. 97–98 · Signalwirkung, Hunde & Baby im Wartezimmer (Markierung)',
          },
          {
            quote:
              'Die Personalleiterin eines großen New Yorker Kaufhauses stellt lieber eine Verkaufsperson ohne Schulabschluss mit einem gewinnenden Lächeln ein als jemanden mit einem Philosophie-Doktortitel, der finster dreinschaut.',
            pageOrContext: 'S. 98 · Lächeln schlägt finsteren Doktortitel (Markierung)',
          },
          {
            quote:
              '»Phone Power« — Lächeln Sie beim Telefonieren: Ihr Lächeln ist in Ihrer Stimme hörbar.',
            pageOrContext: 'S. 98 · Robert Cryer & Telefon-Ausstrahlung (Markierung)',
          },
          {
            quote:
              'Indem wir die Handlung beeinflussen, die unmittelbarer von dem Willen kontrolliert wird, können wir indirekt das Gefühl regulieren, das nicht vom Willen kontrolliert werden kann. Um gute Laune zu provozieren, hilft es, sich fröhlich aufrecht hinzusetzen, und so zu handeln und zu sprechen, als seien wir bereits gut gelaunt.',
            pageOrContext: 'S. 101 · William James (ausführlich markiert)',
            note: 'Handlung zuerst → Gefühl folgt nach!',
          },
          {
            quote:
              'Glücklichsein hängt von unserer inneren Verfasstheit ab … »Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu.«',
            pageOrContext: 'S. 102 · Mentale Grundhaltung & Shakespeare (Markierung)',
          },
        ],
        quizIds: ['wfg-q-william-james', 'wfg-q-t2-rules-connect'],
      },
    },
    {
      id: 'wfg-t2-ch-3-namen',
      number: 6,
      title: 'Teil 2 · Kap. 3: Merken Sie sich Namen',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Die Magie des eigenen Namens (S. 106–114)',
      oneLiner:
        'Der eigene Name ist für jeden Menschen der süßeste Klang der Welt: Ihn sich zu merken ist ein subtiles, hochwirksames Kompliment — ihn zu vergessen ein klarer Minuspunkt.',
      bullets: [
        'System 5 (Sympathie-Magnet — Teil 2): Jim Farley kannte 50.000 Personen mit Vornamen („sich anstrengen“: Name + Familie, Beruf & Interessen abspeichern) — und wurde dadurch Kampagnenmanager für Franklin D. Roosevelt.',
        'Ergänzt System 3 (Stille Wertschätzung): Sich mit Leichtigkeit an einen Namen zu erinnern wirkt wie ein subtiles, aber sehr effektives Kompliment; ihn zu vergessen oder falsch zu schreiben ist ein deutlicher Minuspunkt (S. 108).',
        'Andrew Carnegie & FDR: Schon als Kind benannte Carnegie Kaninchen nach Nachbarskindern (→ kostenloses Futter), später taufte er sein Hüttenwerk „Edgar Thomson Stahlwerk“; FDR merkte sich Namen von Lieferanten, Kofferträgern & einem schüchternen Mechaniker.',
        'Praxis-Technik (S. 113–114): Napoleon III. 4-Schritte-Namens-System (nachfragen → buchstabieren → wiederholen & verknüpfen → aufschreiben, visuell einprägen, Zettel zerreißen) & Ken Nottingham („Hallo Eunice“) → Regel 3 (Teil 2): Denken Sie daran, dass der eigene Name für jeden Menschen Musik in seinen Ohren ist.',
      ],
      relatedSystemIds: ['sys-sympathy-magnet', 'sys-appreciation-engine'],
      deepDive: {
        visualization: NameAndBirthdayVaultLab,
        visualizationTitle: 'System 5 im Kapitel: Der Namens-Tresor (Napoleon III. & Jim Farley)',
        visualizationHint:
          'Klicke alle 4 Schritte der Napoleon-III.-Technik durch und prüfe die 3 Buch-Beweise.',
        practicalApplication: {
          title: 'Napoleon III. & Jim Farleys 4-Schritte-Namens-Training',
          steps: [
            'Hör wirklich hin & frag sofort nach: „Entschuldigung, ich habe Ihren Namen nicht genau verstanden — wie sprechen Sie ihn aus?“',
            'Bei ungewöhnlichen Namen freundlich buchstabieren lassen (Sid Levy bei „Nicodemus Papadopoulos“).',
            'Wiederhole den Namen im Gespräch 2–3× natürlich und verknüpfe ihn mit Gesicht, Tätigkeit und 1 Detail (Farley-Methode).',
            'Schreib den Namen danach kurz auf, präge dir das Schriftbild ein (Auge + Ohr) und nutze Namen bewusst im Alltag — vom Kellner bis zur Geschäftsführerin („Hallo Eunice“).',
          ],
        },
        highlights: [
          {
            quote:
              'Jim Farley kannte 50.000 Personen mit ihrem Vornamen. Sein Geheimnis: »sich anstrengen« — vollständigen Namen sowie Fakten über Familie, Tätigkeit und Ansichten beim Kennenlernen merken.',
            pageOrContext: 'S. 106–107 · Jim Farley (Markierung)',
          },
          {
            quote:
              'Wenn man sich mit Leichtigkeit an einen Namen erinnert, ist das für das Gegenüber wie ein subtiles aber sehr effektives Kompliment. Ihn zu vergessen oder falsch zu schreiben stellt hingegen einen deutlichen Minuspunkt dar.',
            pageOrContext: 'S. 108 · Subtiles Kompliment vs. Minuspunkt (Markierung)',
          },
          {
            quote:
              'Andrew Carnegie begriff früh die Bedeutung, die Menschen ihrem eigenen Namen beimessen — erst bei Kaninchen für Nachbarskinder, später beim »Edgar Thomson Stahlwerk«.',
            pageOrContext: 'S. 109–110 · Andrew Carnegie (Markierung)',
          },
          {
            quote:
              'Welche Magie in einem Namen steckt … Durch den Namen unterscheiden wir uns von anderen Personen, wir sind Individuen. Die Nennung des Namens kann Wunder wirken – ob wir es mit einem Kellner oder einer Geschäftsführerin zu tun haben.',
            pageOrContext: 'S. 114 · Einzigartigkeit & Regel 3 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-farley-slider', 'wfg-q-napoleon-names', 'wfg-q-t2-rules-connect'],
      },
    },
    {
      id: 'wfg-t2-ch-4-zuhoeren',
      number: 7,
      title: 'Teil 2 · Kap. 4: Die Kunst des Zuhörens',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Ungeteilte Aufmerksamkeit & Deeskalation (S. 115–125)',
      oneLiner:
        'Um als brillanter Gesprächspartner zu gelten, musst du kaum selbst reden: Gebanntes, ungeteiltes Zuhören ist eines der schönsten Komplimente — und entwaffnet selbst die wütendsten Kritiker.',
      bullets: [
        'System 5 (Sympathie-Magnet — Teil 3) & System 3 (Stilles Kompliment): Beim Botaniker-Dinner redete Carnegie fast nichts, hörte aber stundenlang gebannt zu → der Botaniker nannte ihn „einen der gewandtesten Gesprächspartner“ (Jack Woodford: implizites Kompliment; Harvard-Präsident Eliot: Aufmerksamkeit ganz auf den Sprechenden richten).',
        'Ergänzt System 2 (Zuhör-Deeskalation bei Konflikten): Abraham Lincoln brauchte bei seinem Nachbarn einfach einen wohlgesonnenen Zuhörer; Julian Detmer entwaffnete einen kochenden Kunden durch stilles Zuhören (→ größte Bestellung aller Zeiten); ein NY-Telephone-Querulant zahlte nach 4 Zuhör-Treffen freiwillig alles.',
        'Sigmund Freud & Millie Esposito: Konzentrierte, warme Aufmerksamkeit ohne Unterbrechen („weil du alles aus der Hand legst“) ist heute extrem selten — Dauer-Redner über sich selbst gelten dagegen als hoffnungslose Langweiler (Dr. Nicholas Murray Butler).',
        'Das 100×-Prinzip (S. 125 · markiert): Dein Gegenüber interessiert sich hundertmal mehr für sich, seine Wünsche und Probleme (Zahnschmerzen) als für deine (Hungersnot in China) → Regel 4 (Teil 2): Seien Sie ein guter Zuhörer oder eine gute Zuhörerin. Ermuntern Sie Ihr Gegenüber, von sich zu erzählen.',
      ],
      relatedSystemIds: ['sys-sympathy-magnet', 'sys-deescalation-perspective', 'sys-appreciation-engine'],
      deepDive: {
        visualization: IvsYouConversationRadar,
        visualizationTitle: 'System 5 & 2 im Kapitel: Der „Ich-vs.-Du“-Gesprächs- & Deeskalations-Radar',
        visualizationHint:
          'Spiele alle 3 Fälle (Botaniker, wütender Kunde Detmer, NY-Telephone-Querulant) zwischen Ego- und Zuhör-Modus durch.',
        practicalApplication: {
          title: 'Regel 4 (Teil 2) in Gesprächen & Konflikten anwenden',
          steps: [
            'Alles aus der Hand legen (Millie Esposito & Sigmund Freud): Handy weg, Augenkontakt, volle Präsenz — zeige durch Körpersprache, dass dein Gegenüber gerade Nummer 1 ist.',
            'Nie mitten im Satz unterbrechen: Wenn dir eine eigene Geschichte einfällt, schluck sie kurz herunter und frag stattdessen vertiefend nach.',
            'Bei Wut oder Kummer zuerst Ventil öffnen (Lincoln, Detmer, NY-Telephone): Lass verärgerte Kunden, Kollegen oder Freunde komplett aussprechen, bevor du überhaupt antwortest.',
            'Stelle Fragen, die der andere gern beantwortet: Ermuntere dein Gegenüber, über sich, seine Projekte und Erfolge zu erzählen (100×-Prinzip, S. 125).',
          ],
        },
        highlights: [
          {
            quote:
              'Aufmerksames Zuhören ist eines der schönsten Komplimente, die man einem Menschen machen kann. Jack Woodford: »Nur wenige Menschen sind immun gegen das implizite Kompliment, wenn man ihnen gebannt zuhört.« … Er hielt mich für einen gewandten Gesprächspartner, dabei habe ich ihm eigentlich nur aufmerksam zugehört.',
            pageOrContext: 'S. 116 · Botaniker-Dinner & Jack Woodford (Markierung)',
          },
          {
            quote:
              'Es gibt kein Geheimnis eines erfolgreichen geschäftlichen Gesprächs … Es ist extrem wichtig, die Aufmerksamkeit ganz und gar auf die oder den Sprechenden zu richten. Nichts ist schmeichelhafter.',
            pageOrContext: 'S. 117 · Charles W. Eliot, Harvard-Präsident (Markierung)',
          },
          {
            quote:
              'Er brauchte eigentlich nur einen freundlichen, wohlgesonnenen Zuhörer, bei dem er sich aussprechen konnte. Wenn wir in einer schwierigen Situation sind, ist das alles, was wir uns wünschen. Meist ist es genau das, was eine verärgerte Kundin, ein unzufriedener Mitarbeiter oder eine Freundin mit Kummer braucht.',
            pageOrContext: 'S. 123–124 · Lincoln & Deeskalation durch Zuhören (Markierung)',
          },
          {
            quote:
              'Denken Sie daran, dass die Person, mit der Sie sprechen, hundertmal mehr an ihrer eigenen Person, ihren Wünschen und Problemen interessiert ist als an Ihnen und Ihren Problemen.',
            pageOrContext: 'S. 125 · Das 100×-Prinzip & Zahnschmerzen-Vergleich (Markierung)',
          },
        ],
        quizIds: ['wfg-q-listening-deescalation', 'wfg-q-ich-slider', 'wfg-q-t2-rules-connect'],
      },
    },
  ],
  systems: [
    {
      id: 'sys-criticism-boomerang',
      badge: 'SYSTEM 01',
      title: 'Der Kritik-Bumerang & Psychologische Sicherheit',
      tagline: 'Warum Kritik Widerstand & Ehrgeiz-Tod erzeugt — und Lob Höchstleistung weckt',
      chapterNumbers: [1, 2],
      chapterContributions: [
        {
          chapterNumber: 1,
          chapterTitle: 'Respekt — Regel 1',
          contribution:
            'Skinner, Selye, Honig/Bienenstock, Bumerang-Effekt (Taft) & George Johnstons Bauhelme.',
        },
        {
          chapterNumber: 2,
          chapterTitle: 'Das große Geheimnis — Regel 2',
          contribution:
            'Charles Schwabs 1-Mio.-$-Beweis (Kritik vom Vorgesetzten tötet Ehrgeiz; Lob-Atmosphäre gewinnt immer) & Rockefellers 60-%-Lob statt Vorwurf.',
        },
      ],
      oneLiner:
        'Kapitel 1 und 2 zeigen beide Seiten derselben Medaille: Kritik zwingt Menschen in Abwehr und tötet Ehrgeiz — während eine Atmosphäre aufrichtiger Ermutigung ihr Potenzial freisetzt.',
      bullets: [
        'B.F. Skinner & Hans Selye (Kap. 1): Belohnung erwünschten Verhaltens wirkt schneller & nachhaltiger als Bestrafung; Angst vor Verurteilung ist gewaltig.',
        'Bumerang-Mechanismus (Kap. 1): Kritik → verletzter Stolz → Rechtfertigung (Taft) → versteckter Widerstand (Baustellen-Helme).',
        'Charles Schwab (Kap. 2): „Nichts tötet den Ehrgeiz mehr als Kritik von Vorgesetzten“ — in einer Lob-Atmosphäre arbeitet jeder engagierter.',
        'John D. Rockefeller (Kap. 2): Statt 1 Mio. $ Verlust zu kritisieren, lobte er Bedford dafür, dass er 60 % retten konnte.',
      ],
      deepDive: {
        visualization: CriticismBoomerangLab,
        visualizationTitle: 'Kritik-Bumerang vs. Positive Bestärkung',
        visualizationHint:
          'Teste die Fallbeispiele aus Teil 1 und vergleiche Kritik-Pfad vs. Ermutigungs-Pfad.',
        practicalApplication: {
          title: 'Von Fehler-Suche auf Potenzial-Förderung umstellen (Kap. 1 + 2)',
          steps: [
            'Ersetze Vorwürfe („Warum trägst du keinen Helm?“) durch fürsorgliche Fragen (Johnston, Kap. 1).',
            'Suche selbst nach einem Rückschlag bewusst den Teil, der gut gelöst wurde (Rockefeller: 60 % gerettet, Kap. 2).',
            'Brich das Sprichwort „Von meinem Fehler spricht man immer, von meinen guten Taten nimmer“ — lobe sichtbar und spare nicht mit echtem Beifall (Schwab, Kap. 2).',
          ],
        },
        highlights: [
          {
            quote: 'Wenn man Honig haben möchte, darf man den Bienenstock nicht umtreten.',
            pageOrContext: 'Kap. 1 · S. 34',
          },
          {
            quote:
              'Durch seine eigene Erfahrung hatte er erkannt, dass scharfe Kritik und Vorwürfe meist zwecklos sind.',
            pageOrContext: 'Kap. 1 · S. 41 (Abraham Lincoln)',
          },
          {
            quote:
              'Nichts tötet den Ehrgeiz eines Menschen mehr als Kritik von der oder dem Vorgesetzten. … Von meinem Fehler spricht man immer, von meinen guten Taten nimmer.',
            pageOrContext: 'Kap. 2 · S. 55 (Charles Schwab)',
          },
        ],
        quizIds: ['wfg-q-skinner-selye', 'wfg-q-schwab-rockefeller', 'wfg-q-anchors-connect'],
      },
    },
    {
      id: 'sys-deescalation-perspective',
      badge: 'SYSTEM 02',
      title: 'Schubladen-Filter, Perspektivwechsel & Zuhör-Deeskalation',
      tagline: 'Konflikte deeskalieren, Wut ausreden lassen & die Welt durch fremde Augen sehen',
      chapterNumbers: [1, 3, 7],
      chapterContributions: [
        {
          chapterNumber: 1,
          chapterTitle: 'Respekt — Regel 1',
          contribution:
            'Lincolns unabgeschickter Gettysburg-Brief, Selbstfokus, Franklins Regel, Bob Hoovers Vertrauens-Reset & Verstehen statt Verurteilen.',
        },
        {
          chapterNumber: 3,
          chapterTitle: 'Der Köder muss dem Fisch schmecken — Regel 3',
          contribution:
            'Henry Fords Erfolgsgeheimnis (eigene + fremde Warte zugleich sehen), Owen D. Young & Carnegies Ballsaal-Verhandlung.',
        },
        {
          chapterNumber: 7,
          chapterTitle: 'Teil 2 · Kap. 4: Die Kunst des Zuhörens — Regel 4',
          contribution:
            'Zuhör-Deeskalation: Lincoln bei seinem Nachbarn, Julian Detmers wütender Kunde (→ Rekord-Bestellung) & NY-Telephone-Querulant (zahlt nach 4 Zuhör-Treffen freiwillig alles).',
        },
      ],
      oneLiner:
        'Konflikte lösen sich nicht durch Gegenangriff, sondern in drei Stufen: eigenen Zorn zurückhalten (Kap. 1), das Gegenüber komplett aussprechen lassen (Teil 2 Kap. 4) und die Lage durch seine Augen sehen (Kap. 3).',
      bullets: [
        'Lincolns Schubladen-Filter & Mark Twains Briefe (Kap. 1): Dampf ablassen, aber scharfe Nachrichten niemals abschicken.',
        'Henry Fords Erfolgsgeheimnis (Kap. 3, S. 69): Die Dinge sowohl aus der Warte des anderen als auch aus der eigenen betrachten.',
        'Zuhör-Deeskalation (Teil 2 · Kap. 4, S. 119–124): Verärgerte Kunden, unzufriedene Mitarbeiter oder Freunde mit Kummer brauchen zuerst einen wohlgesonnenen Zuhörer (Detmer, NY-Telephone, Lincoln).',
        'Selbstfokus & Benjamin Franklin (Kap. 1): Vor der eigenen Tür kehren und über niemanden schlecht sprechen.',
      ],
      deepDive: {
        visualization: LincolnDrawerFilterLab,
        visualizationTitle: 'Lincolns Schubladen-Filter (3-Stufen-Rewriter)',
        visualizationHint:
          'Schiebe den Regler von der Impuls-Reaktion über die Schubladen-Pause bis zum Carnegie-Move.',
        extraVisualizations: [
          {
            title: 'Zuhör-Deeskalation bei wütenden Kunden & Konflikten (Teil 2 · Kap. 4)',
            hint: 'Teste Detmer & den NY-Telephone-Querulanten im Ego-Modus vs. Zuhör-Modus.',
            component: IvsYouConversationRadar,
          },
        ],
        practicalApplication: {
          title: 'Das 4-Schritt-Deeskalations-Protokoll (Kap. 1 + 3 + Teil 2 Kap. 4)',
          steps: [
            'Schubladen-Pause (Kap. 1): Bei Ärger Nachricht/Reaktion zurückhalten (Lincoln-Meade-Prinzip).',
            'Ventil öffnen durch stilles Zuhören (Teil 2 · Kap. 4): Lass wütende Kunden oder gestresste Menschen ohne Unterbrechung komplett aussprechen (Detmer & NY-Telephone).',
            'Henry-Ford-Doppelblick (Kap. 3): Notiere vor der Antwort die Ziele, Ängste und Vor-/Nachteile deines Gegenübers.',
            'Vertrauens-Reset (Bob Hoover): Schenke nach Fehlern Würde und Vertrauen statt Demütigung.',
          ],
        },
        highlights: [
          {
            quote:
              'Aber warum fangen Sie nicht bei sich selbst an? Aus rein egoistischer Sicht ist das viel sinnvoller, als andere ändern zu wollen. Außerdem ist es wesentlich ungefährlicher.',
            pageOrContext: 'Kap. 1 · S. 41–42 (Markierung)',
          },
          {
            quote: 'Über niemanden werde ich schlecht sprechen und all das Gute über alle berichten.',
            pageOrContext: 'Kap. 1 · S. 43 · Benjamin Franklin (Markierung)',
          },
          {
            quote:
              'Wenn es ein Erfolgsgeheimnis gibt, dann liegt es in der Fähigkeit, die Perspektive der anderen Person einzunehmen und die Dinge sowohl aus ihrer Warte als auch aus der eigenen zu betrachten.',
            pageOrContext: 'Kap. 3 · S. 69 · Henry Ford (Markierung)',
          },
          {
            quote:
              'Er brauchte eigentlich nur einen freundlichen, wohlgesonnenen Zuhörer, bei dem er sich aussprechen konnte. Meist ist es genau das, was eine verärgerte Kundin, ein unzufriedener Mitarbeiter oder eine Freundin mit Kummer braucht.',
            pageOrContext: 'Teil 2 · Kap. 4 · S. 123–124 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-hoover', 'wfg-q-verstehen-franklin', 'wfg-q-hotel-ford', 'wfg-q-listening-deescalation'],
      },
    },
    {
      id: 'sys-appreciation-engine',
      badge: 'SYSTEM 03',
      title: 'Der Motivations-Motor: Geltungsdrang, Wertschätzung & stille Komplimente',
      tagline: 'Wie offene Anerkennung, Namen merken & gebanntes Zuhören Menschen begeistern',
      chapterNumbers: [2, 3, 4, 6, 7],
      chapterContributions: [
        {
          chapterNumber: 2,
          chapterTitle: 'Das große Geheimnis — Regel 2',
          contribution:
            '8 Grundwünsche (Dewey/Freud), Geltungsdrang als Doppel-Kraft, Ziegfelds Selbstvertrauens-Schleife, 6-Rosen-Karte, Wertschätzung vs. Schmeichelei & Emerson.',
        },
        {
          chapterNumber: 3,
          chapterTitle: 'Der Köder muss dem Fisch schmecken — Regel 3',
          contribution:
            'William Winters Prinzip „Selbstentfaltung ist ein grundlegendes Bedürfnis“ — Eigenverantwortung & eigene Ideen wecken intrinsische Begeisterung (2 Schüsseln Frühstück).',
        },
        {
          chapterNumber: 4,
          chapterTitle: 'Teil 2 · Kap. 1: So sind Sie überall willkommen',
          contribution:
            '„Wir alle mögen es, wenn Menschen uns bewundern“ — kleine Aufmerksamkeiten wie Roosevelts Virginiawachtel & das Geburtstags-System.',
        },
        {
          chapterNumber: 6,
          chapterTitle: 'Teil 2 · Kap. 3: Merken Sie sich Namen',
          contribution:
            'Subtiles Kompliment: Sich leicht an den Namen eines Menschen zu erinnern bestätigt seine Einzigartigkeit (Kellner bis Geschäftsführerin).',
        },
        {
          chapterNumber: 7,
          chapterTitle: 'Teil 2 · Kap. 4: Die Kunst des Zuhörens',
          contribution:
            'Implizites Kompliment (Jack Woodford & Harvard-Präsident Eliot): Gebanntes, ungeteiltes Zuhören ist eine der schmeichelhaftesten Formen von Anerkennung.',
        },
      ],
      oneLiner:
        'Menschen dürsten nach Bedeutung (Kap. 2) und Selbstentfaltung (Kap. 3) — und die stärkste Wertschätzung passiert oft lautlos: durch gemerkte Namen (Teil 2 Kap. 3), Geburtstage (Teil 2 Kap. 1) und gebanntes Zuhören (Teil 2 Kap. 4).',
      bullets: [
        '8 Grundwünsche (Kap. 2, S. 50–51): Fast alle werden im Alltag erfüllt, nur Nr. 8 („Das Gefühl, wichtig zu sein“) hungert chronisch.',
        'Klare Grenze (Kap. 2): Wertschätzung (herzlich, uneigennützig, Emerson-Haltung) vs. Schmeichelei (eigennütziges Falschgeld).',
        'Selbstentfaltung (Kap. 3, S. 81): Lass andere selbst gestalten und spüren, es sei ihre eigene Idee — dann essen sie freiwillig „zwei Schüsseln“.',
        'Die zwei stillen Komplimente (Teil 2 · Kap. 3 & 4): Einen Namen leicht zu erinnern (S. 108) und gebannt zuzuhören (Jack Woodford, S. 116) stillen das Bedürfnis nach Bedeutung ganz ohne großes Pathos.',
      ],
      deepDive: {
        visualization: DesiresAndImportanceRadar,
        visualizationTitle: '8-Wünsche- & Geltungsdrang-Radar',
        visualizationHint:
          'Entdecke den blinden Fleck unter den 8 Grundwünschen und wie Geltungsdrang konstruktiv oder destruktiv wirkt.',
        extraVisualizations: [
          {
            title: 'Wertschätzung vs. Schmeichelei — Der Praxis-Detektor',
            hint: 'Vergleiche hohles Falschgeld-Lob mit ehrlicher Wertschätzung in Job, Partnerschaft und Alltag.',
            component: AppreciationVsFlatteryLab,
          },
        ],
        practicalApplication: {
          title: 'Offene + stille Anerkennung kombinieren (Teil 1 & Teil 2)',
          steps: [
            'Schalte deine 95 % Selbstbeschäftigung ab und finde mit Emersons Brille 1 echte Stärke an deinem Gegenüber (Kap. 2).',
            'Sprich Menschen gezielt mit ihrem Namen an (Teil 2 · Kap. 3) und schenke ihnen beim Zuhören ungeteilte Aufmerksamkeit (Teil 2 · Kap. 4).',
            'Übergib bei Projekten oder in der Familie bewusst Gestaltungsspielraum, statt alles vorzukauen (Selbstentfaltung, Kap. 3).',
          ],
        },
        highlights: [
          {
            quote: 'Der stärkste Antrieb des Menschen sei »das Bedürfnis, wichtig zu sein«.',
            pageOrContext: 'Kap. 2 · S. 50 (John Dewey)',
          },
          {
            quote:
              'Jeder Mensch, dem ich begegne, ist mir auf irgendeine Weise überlegen. Und ich kann von ihm lernen.',
            pageOrContext: 'Kap. 2 · S. 63 (Ralph Waldo Emerson)',
          },
          {
            quote:
              'Wenn man sich mit Leichtigkeit an einen Namen erinnert, ist das für das Gegenüber wie ein subtiles aber sehr effektives Kompliment.',
            pageOrContext: 'Teil 2 · Kap. 3 · S. 108 (Markierung)',
          },
          {
            quote:
              'Nur wenige Menschen sind immun gegen das implizite Kompliment, wenn man ihnen gebannt zuhört.',
            pageOrContext: 'Teil 2 · Kap. 4 · S. 116 (Jack Woodford · Markierung)',
          },
        ],
        quizIds: [
          'wfg-q-schwab-rockefeller',
          'wfg-q-appreciation-vs-flattery',
          'wfg-q-napoleon-names',
          'wfg-q-ch2-connect',
        ],
      },
    },
    {
      id: 'sys-bait-winwin',
      badge: 'SYSTEM 04',
      title: 'Das Köder- & Win-Win-Prinzip: Wünsche wecken statt überreden',
      tagline: 'Der Köder muss dem Fisch schmecken — nicht dem Angler (Regel 3)',
      chapterNumbers: [3],
      chapterContributions: [
        {
          chapterNumber: 3,
          chapterTitle: 'Der Köder muss dem Fisch schmecken — Regel 3',
          contribution:
            'Erdbeeren vs. Würmer, Overstreet, Stopp-Frage (S. 67), Win-Win ohne Manipulation, Hotel-Ballsaal, Vermylen-Brief, Barbara Anderson (11/12) & Shell-Tankstelle.',
        },
      ],
      oneLiner:
        '90 % aller Menschen reden in 90 von 100 Fällen nur über eigene Wünsche — wer stattdessen die Wünsche des anderen antizipiert und echten Win-Win-Nutzen aufzeigt, öffnet fast jede Tür.',
      bullets: [
        'Leitbild (S. 64): Fische fressen Würmer, keine Erdbeeren mit Sahne — sprich über das, was dein Gegenüber will.',
        'Stopp-Frage (S. 67): „Wie schaffe ich es, dass die Person es selbst will?“',
        'Brief- & Gesprächs-Umkehr: Beginne immer mit dem Nutzen des Empfängers (Barbara Anderson: 11/12 Banken; Vermylen-Spedition).',
        'Ethische Grenze (S. 78): Keine Manipulation — echte Überzeugungskunst schafft Win-Win, von dem beide Seiten profitieren.',
      ],
      deepDive: {
        visualization: BaitRewriterLab,
        visualizationTitle: '„Ich-Modus → Fisch-Köder“-Umschreiber (4 Buch-Fälle)',
        visualizationHint:
          'Vergleiche Ich-Fokus vs. Win-Win-Köder bei Hotel, Spedition, Bewerbung und Basketball.',
        extraVisualizations: [
          {
            title: 'Der Wunsch-Wecker — Spielbarer Entscheidungsbaum',
            hint: 'Teste selbst, was bei Überreden vs. Wunsch-Wecken (Shell & Familie) passiert.',
            component: DesireAwakenerTree,
          },
        ],
        practicalApplication: {
          title: 'Jede Anfrage in 60 Sekunden auf „Fisch-Köder“ prüfen',
          steps: [
            'Lies deinen E-Mail-Entwurf oder Pitch durch und zähle „Ich/Wir“ vs. „Sie/Du/Ihr Nutzen“.',
            'Streiche eigene interne Probleme am Anfang und ziehe den konkreten Vorteil des Empfängers in den ersten Absatz.',
            'Prüfe die Win-Win-Frage: Was hat die andere Person wirklich davon — und wie kann ich ihr das plastisch zeigen (wie Whidden bei Shell)?',
          ],
        },
        highlights: [
          {
            quote:
              'Wecken Sie in Ihrem Gegenüber den dringenden Wunsch, das zu tun, was Sie von ihm wünschen. Wem das gelingt, der hat die ganze Welt auf seiner Seite.',
            pageOrContext: 'Kap. 3 · S. 66 (Harry A. Overstreet)',
          },
          {
            quote:
              'Halten Sie vorher inne und fragen Sie sich: »Wie schaffe ich es, dass die Person es selbst will?«',
            pageOrContext: 'Kap. 3 · S. 67',
          },
          {
            quote:
              'Die beste Art und Weise, jemanden dazu zu bringen, etwas für einen zu tun, besteht darin, aufzuzeigen, welche Vorteile für die betreffende Person darin liegen.',
            pageOrContext: 'Kap. 3 · S. 79',
          },
        ],
        quizIds: ['wfg-q-anderson-vermylen', 'wfg-q-hotel-ford', 'wfg-q-ch3-connect'],
      },
    },
    {
      id: 'sys-sympathy-magnet',
      badge: 'SYSTEM 05',
      title: 'Der Sympathie-Magnet: Aufrichtiges Interesse, Namen & Zuhören',
      tagline: 'Wie du die „Ich“-Falle verlässt und in jedem Gespräch echte Verbundenheit schaffst',
      chapterNumbers: [4, 6, 7],
      chapterContributions: [
        {
          chapterNumber: 4,
          chapterTitle: 'Teil 2 · Kap. 1: So sind Sie überall willkommen',
          contribution:
            'Hund Tippy (2 Monate vs. 2 Jahre), 3.900× „Ich“ in 500 Anrufen, Alfred Adler, Roosevelts Virginiawachtel & Carnegies Geburtstags-Kalender-System (S. 91).',
        },
        {
          chapterNumber: 6,
          chapterTitle: 'Teil 2 · Kap. 3: Merken Sie sich Namen',
          contribution:
            'Jim Farley (50.000 Vornamen), Andrew Carnegies Kaninchen & „Edgar Thomson Stahlwerk“, Napoleon III. 4-Schritte-System & „Hallo Eunice“.',
        },
        {
          chapterNumber: 7,
          chapterTitle: 'Teil 2 · Kap. 4: Die Kunst des Zuhörens',
          contribution:
            'Botaniker-Dinner, Harvard-Präsident Eliot, Sigmund Freud & das 100×-Prinzip (eigene Zahnschmerzen vs. Hungersnot in China).',
        },
      ],
      oneLiner:
        'Drei Kapitel greifen wie Zahnräder ineinander: Wer statt „Ich“ aufrichtiges Interesse zeigt (Kap. 1), Namen & Geburtstage speichert (Kap. 1 & 3) und gebannt zuhört (Kap. 4), wird überall willkommen sein.',
      bullets: [
        'Die Ego-Falle (Teil 2 · Kap. 1 & 4): 3.900× „Ich“ in 500 Anrufen (S. 84) + Menschen sind 100× mehr an sich & ihren Problemen interessiert als an deinen (S. 125).',
        'Alfred Adler (Teil 2 · Kap. 1, S. 85): Desinteresse an Mitmenschen ist die Wurzel der größten Lebensschwierigkeiten und aller menschlichen Misserfolge.',
        'Namens- & Geburtstags-System (Teil 2 · Kap. 1 & 3): Geburtstage im Januar übertragen (S. 91) + Napoleon III. 4-Schritte-Technik (nachfragen, buchstabieren, wiederholen, aufschreiben) & Farleys 50.000 Vornamen.',
        'Gebanntes Zuhören (Teil 2 · Kap. 4): Charles W. Eliot & Botaniker-Abendessen — ungeteilte Aufmerksamkeit lässt dich als brillanten Gesprächspartner wirken.',
      ],
      deepDive: {
        visualization: IvsYouConversationRadar,
        visualizationTitle: 'Der „Ich-vs.-Du“-Gesprächs-Radar (3.900× „Ich“ & 100×-Prinzip)',
        visualizationHint:
          'Wechsle zwischen Ego-Modus und Zuhör-Modus in 3 realen Carnegie-Szenarien.',
        extraVisualizations: [
          {
            title: 'Der Namens- & Beziehungs-Tresor (Napoleon III. + Geburtstags-System)',
            hint: 'Trainiere die 4-Schritte-Namens-Technik und das Jahres-Geburtstags-System.',
            component: NameAndBirthdayVaultLab,
          },
        ],
        practicalApplication: {
          title: 'Das 3-Säulen-Sympathie-System für jede Begegnung',
          steps: [
            'Vor dem Gespräch: Schalte den „Ich“-Impuls (3.900×-Falle) aus und frage dich, was dein Gegenüber gerade bewegt (100×-Prinzip).',
            'Beim Kennenlernen: Nutze Napoleon III. (nachfragen → buchstabieren → wiederholen → notieren) + notiere Geburtstag & 1 persönliches Detail.',
            'Im Gespräch: Leg alles aus der Hand, unterbrich niemals und stelle Fragen, die der andere gern beantwortet (Eliot & Botaniker).',
          ],
        },
        highlights: [
          {
            quote:
              'Man kann mehr Freundschaften schließen, indem man sich für einen Menschen interessiert, als zu versuchen, sein Interesse für einen selbst zu wecken.',
            pageOrContext: 'Teil 2 · Kap. 1 · S. 84',
          },
          {
            quote:
              'Der Mensch, dem seine Mitmenschen nichts bedeuten, hat im Leben die größten Schwierigkeiten und fügt anderen das größte Unrecht zu.',
            pageOrContext: 'Teil 2 · Kap. 1 · S. 85 (Alfred Adler)',
          },
          {
            quote:
              'Die Nennung des Namens kann Wunder wirken – ob wir es mit einem Kellner oder einer Geschäftsführerin zu tun haben.',
            pageOrContext: 'Teil 2 · Kap. 3 · S. 114',
          },
          {
            quote:
              'Denken Sie daran, dass die Person, mit der Sie sprechen, hundertmal mehr an ihrer eigenen Person, ihren Wünschen und Problemen interessiert ist als an Ihnen und Ihren Problemen.',
            pageOrContext: 'Teil 2 · Kap. 4 · S. 125',
          },
        ],
        quizIds: ['wfg-q-ich-slider', 'wfg-q-farley-slider', 'wfg-q-napoleon-names', 'wfg-q-t2-rules-connect'],
      },
    },
    {
      id: 'sys-smile-mindset',
      badge: 'SYSTEM 06',
      title: 'Ausstrahlung & Mentale Steuerung: Lächeln & Handlung → Gefühl',
      tagline: 'Wie Haltung, Lächeln & Denken deine Stimmung und deinen ersten Eindruck steuern',
      chapterNumbers: [5],
      chapterContributions: [
        {
          chapterNumber: 5,
          chapterTitle: 'Teil 2 · Kap. 2: Der erste Eindruck ist entscheidend — Regel 2',
          contribution:
            'Charles Schwabs 1-Mio.-$-Lächeln, Dr. Sprouls Wartezimmer-Baby, Kaufhaus-Personalchefin, Phone Power, William James (Handlung reguliert Gefühl) & Shakespeares Denk-Prinzip.',
        },
      ],
      oneLiner:
        'Warte nicht auf gute Laune, um zu lächeln — nutze William James’ Body-First-Hebel: Kontrolliere deine Handlung, Haltung und Stimme („Phone Power“), und deine Stimmung sowie dein Umfeld ziehen nach.',
      bullets: [
        'Nonverbale Botschaft (S. 97–98): Ein echtes Lächeln sagt „Ich mag Sie, ich freue mich, Sie zu sehen“ — stärker als ein Doktortitel mit finsterer Miene.',
        'Phone Power (S. 98): Ein Lächeln ist sogar am Telefon in der Stimme hörbar (Robert Cryer gewinnt seinen Wunschkandidaten).',
        'William James (S. 101): Gefühle gehorchen dem Willen nicht direkt, Handlungen schon — aufrecht sitzen, lächeln, pfeifen und so sprechen, als wäre man gut gelaunt, reguliert das Gefühl indirekt.',
        'Shakespeare & Steinhardt (S. 99–102): „Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu“ — Steinhardts 1-Wochen-Lächel-Experiment beendete 18 Jahre Morgenmuffel-Dasein.',
      ],
      deepDive: {
        visualization: SmileActionEmotionLab,
        visualizationTitle: 'William James’ Body-First-Regelkreis & Phone-Power-Vergleich',
        visualizationHint:
          'Vergleiche „Auf Laune warten“ vs. „Handlung zuerst“ und schiebe den Regler beim Eindrucks-Vergleich.',
        practicalApplication: {
          title: 'Stimmung & Ausstrahlung aktiv steuern (William James + Regel 2)',
          steps: [
            'Body-First-Reset: Wenn deine Laune im Keller ist, richte zuerst deinen Rücken auf, entspanne dein Gesicht und handle 2 Minuten so, als wärst du gut gelaunt.',
            'Phone-Power-Routine: Vor jedem wichtigen Anruf oder Zoom-Call kurz lächeln, bevor du „Hallo“ sagst.',
            'Gedanken-Check nach Shakespeare (S. 102): Trenne objektive Fakten von deiner Bewertung — deine innere Verfasstheit entscheidet über dein Glück.',
          ],
        },
        highlights: [
          {
            quote:
              'Indem wir die Handlung beeinflussen, die unmittelbarer von dem Willen kontrolliert wird, können wir indirekt das Gefühl regulieren, das nicht vom Willen kontrolliert werden kann.',
            pageOrContext: 'Teil 2 · Kap. 2 · S. 101 (William James)',
          },
          {
            quote: 'Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu.',
            pageOrContext: 'Teil 2 · Kap. 2 · S. 102 (William Shakespeare)',
          },
          {
            quote:
              'Mit einem Lächeln sagt man: »Ich mag Sie. Sie machen mich glücklich. Ich freue mich, Sie zu sehen.«',
            pageOrContext: 'Teil 2 · Kap. 2 · S. 97',
          },
        ],
        quizIds: ['wfg-q-william-james', 'wfg-q-t2-rules-connect'],
      },
    },
  ],
  quizzes: [
    {
      id: 'wfg-q-hoover',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-1-respekt',
      systemId: 'sys-deescalation-perspective',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie reagierte Testpilot Bob Hoover auf den lebensgefährlichen Kerosin-Fehler seines Mechanikers — und warum war das genialer als scharfe Kritik?',
      scenario:
        'Ein Kollege macht einen teuren, offensichtlichen Fehler und ist sichtlich niedergeschlagen und beschämt.',
      hint: 'Denke an Hoovers Satz über die Wartung am nächsten Tag und an Carlyles Zitat über wahre Größe.',
      answerSummary:
        'Statt den verzweifelten Mechaniker zu zerreißen, legte Hoover den Arm um ihn und sagte: „Um Ihnen zu zeigen, dass ich mir sicher bin, dass sich so etwas nie wiederholt, möchte ich, dass Sie morgen meine F51 warten.“',
      keyPoints: [
        'Der Mechaniker litt bereits Höllenqualen — zusätzliche Kritik hätte nur Scham, Angst oder Trotz erzeugt.',
        'Hoover schützte das Gesicht des Mechanikers und demonstrierte demonstratives Vertrauen für den nächsten Einsatz.',
        'Carlyles Prinzip: Ein großer Mensch zeigt seine Größe darin, wie er den „kleinen Mann“ behandelt.',
        'Kritik wäre wie ein Bumerang zurückgekommen; Vertrauen schuf lebenslange Sorgfalt und Loyalität.',
      ],
      applicationTip:
        'Wenn jemand seinen Fehler offensichtlich selbst erkannt hat und bereut: Erspare dir die Strafpredigt und übertrage bewusst Vertrauen für die nächste Aufgabe.',
      explanation:
        'Kritik verletzt den Stolz und macht defensiv; kluges Vertrauen nach einem Fehler löst maximale Eigenverantwortung aus.',
    },
    {
      id: 'wfg-q-skinner-selye',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-1-respekt',
      systemId: 'sys-criticism-boomerang',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Warum scheiterte der Baustellen-Sicherheitsbeauftragte George Johnston anfangs bei der Helmpflicht — und welche psychologischen Erkenntnisse von Skinner & Selye erklären seine spätere Lösung?',
      scenario:
        'Du möchtest im Team eine ungeliebte Sicherheits- oder Qualitätsregel dauerhaft durchsetzen, ohne dass sie hinter deinem Rücken ignoriert wird.',
      answerSummary:
        'Strenge und Zeigefinger verletzten den Stolz der Arbeiter, sodass sie die Helme hinter seinem Rücken wieder absetzten. Erst freundliches Nachfragen („Sind die Helme unbequem?“) und der Fokus auf ihren eigenen Schutz führten zu echter Akzeptanz.',
      keyPoints: [
        'B.F. Skinner: Belohnung erwünschten Verhaltens wirkt schneller und nachhaltiger als Bestrafung unerwünschten Verhaltens.',
        'Hans Selye: So sehr wir nach Bestätigung dürsten, so sehr fürchten wir, verurteilt zu werden.',
        'Menschen sind keine rein logischen, sondern emotionale Wesen voller Stolz.',
        'Honig-Prinzip: Wer Honig haben will, darf den Bienenstock nicht umtreten.',
      ],
      applicationTip:
        'Starte bei Regelverstößen mit einer respektvollen Frage nach Hindernissen statt mit einem Vorwurf.',
      explanation:
        'Druck erzeugt bloße Scheinanpassung unter Aufsicht; Wertschätzung und Nutzen-Fokus erzeugen freiwillige Kooperation.',
    },
    {
      id: 'wfg-q-verstehen-franklin',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-1-respekt',
      systemId: 'sys-deescalation-perspective',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie lautet Dale Carnegies Regel 1 — und wie ergänzen sich Benjamin Franklins Diplomatie-Rezept und das Prinzip „Bei sich selbst anfangen“?',
      scenario:
        'Du merkst im Alltag, dass du schnell genervt über die Fehler anderer urteilst oder dich über sie beklagst.',
      answerSummary:
        'Regel 1 lautet: „Kritisieren, verurteilen und klagen Sie nicht.“ Statt andere ändern zu wollen, fängt man sinnvoller und ungefährlicher bei sich selbst an, versucht die Motive der anderen zu verstehen und spricht wie Franklin nur Gutes über andere.',
      keyPoints: [
        'Regel 1: Kritisieren, verurteilen und klagen Sie nicht.',
        'Perspektivwechsel (S. 49): „Warum tun sie das, was sie tun?“ → Daraus entstehen Sympathie, Toleranz und Freundlichkeit („Alles verstehen heißt alles verzeihen“).',
        'Bei sich selbst anfangen (S. 41–42): Eigene Reaktionen zu steuern ist wirksamer und ungefährlicher, als andere umerziehen zu wollen.',
        'Benjamin Franklin (S. 43): „Über niemanden werde ich schlecht sprechen und all das Gute über alle berichten.“',
      ],
      applicationTip:
        'Wenn du kurz davor bist, über jemanden zu lästern oder zu klagen: Formuliere stattdessen einen ehrlichen positiven Punkt über diese Person.',
      explanation:
        'Jeder Narr kann kritisieren und klagen — Charakter und Selbstdisziplin zeigen sich im Verstehen und Verzeihen.',
    },
    {
      id: 'wfg-q-anchors-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-1-respekt',
      systemId: 'sys-criticism-boomerang',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe jede Persönlichkeit aus Kapitel 1 mit dem psychologischen Prinzip, für das sie bei Dale Carnegie steht:',
      explanation:
        'Diese vier Anker-Beispiele verankern Regel 1 aus vier Blickwinkeln: Lerntheorie (Skinner), Selbstbeherrschung im Konflikt (Lincoln), Diplomatie im Alltag (Franklin) und Vertrauens-Führung nach Fehlern (Bob Hoover).',
      leftColumnTitle: 'Anker aus Kapitel 1',
      rightColumnTitle: 'Kernprinzip',
      pairs: [
        {
          id: 'skinner',
          left: 'B.F. Skinner',
          leftSub: 'Psychologe',
          right: 'Belohnung schlägt Bestrafung',
          rightSub: 'Erwünschtes Verhalten wird dauerhaft behalten',
        },
        {
          id: 'lincoln',
          left: 'Abraham Lincoln',
          leftSub: 'Gettysburg-Brief an Meade',
          right: 'Wutbrief nicht abschicken',
          rightSub: 'Perspektivwechsel statt zweckloser Vorwürfe',
        },
        {
          id: 'franklin',
          left: 'Benjamin Franklin',
          leftSub: 'US-Botschafter in Frankreich',
          right: 'Über niemanden schlecht sprechen',
          rightSub: 'Stattdessen all das Gute über alle berichten',
        },
        {
          id: 'hoover',
          left: 'Bob Hoover',
          leftSub: 'Testpilot & Kerosin-Panne',
          right: 'Vertrauen statt Demütigung',
          rightSub: 'Größe im Umgang nach schwerem Fehler',
        },
      ],
    },
    {
      id: 'wfg-q-schwab-rockefeller',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-2-anerkennung',
      systemId: 'sys-criticism-boomerang',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Warum zahlte Andrew Carnegie Charles Schwab 1 Mio. Dollar Jahresgehalt — und wie handelte John D. Rockefeller, als sein Partner Bedford 1 Mio. Dollar verlor?',
      scenario:
        'Ein Mitarbeiter oder Projektpartner gibt sein Bestes, aber ein Deal geht trotzdem teilweise schief und kostet Geld.',
      hint: 'Denke an Schwabs Atmosphäre-Prinzip (S. 55) und Rockefellers 60-%-Perspektive (S. 56).',
      answerSummary:
        'Schwab erhielt das Rekordgehalt für seine Fähigkeit, Menschen durch aufrichtige Wertschätzung statt Kritik zu begeistern. Rockefeller lobte Bedford statt Vorwürfen dafür, dass er 60 % des investierten Kapitals retten konnte.',
      keyPoints: [
        'Schwab (S. 55): „Nichts tötet den Ehrgeiz eines Menschen mehr als Kritik von Vorgesetzten“ — in einer von Lob geprägten Atmosphäre arbeitet jeder engagierter.',
        'Sprichwort (S. 55): „Von meinem Fehler spricht man immer, von meinen guten Taten nimmer.“',
        'Schwabs Regel: Tiefempfundenen Beifall spenden und nicht mit Lob sparen.',
        'Rockefeller (S. 56): Fand selbst bei 1 Mio. $ Verlust den positiven Aspekt (60 % gerettet) und bestärkte Bedford.',
      ],
      applicationTip:
        'Wenn jemand nachweislich sein Bestes gegeben hat und etwas misslingt: Hebe zuerst ehrlich hervor, was gerettet oder stark gelöst wurde.',
      explanation:
        'Kapitel 2 ergänzt Kapitel 1 direkt: Kritik vernichtet Motivation, während konkrete Wertschätzung Potenzial und Einsatzbereitschaft freisetzt.',
    },
    {
      id: 'wfg-q-appreciation-vs-flattery',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-2-anerkennung',
      systemId: 'sys-appreciation-engine',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie unterscheidet Dale Carnegie aufrichtige Wertschätzung von billiger Schmeichelei — und wie hilft Emersons Satz dabei, Regel 2 ehrlich zu leben?',
      scenario:
        'Du möchtest Regel 2 („Äußern Sie ehrliche und aufrichtige Anerkennung“) anwenden, ohne aufgesetzt oder schleimig zu wirken.',
      answerSummary:
        'Wertschätzung ist aufrichtig, konkret, uneigennützig und kommt aus dem Herzen; Schmeichelei ist eigennütziges „Falschgeld“, das intelligente Menschen sofort durchschauen. Mit Emersons Haltung („Jeder Mensch ist mir auf irgendeine Weise überlegen“) findest du bei jedem etwas ehrlich Bewundernswertes.',
      keyPoints: [
        'Wertschätzung = aufrichtig, aus dem Herzen, nicht selbstbezogen → schafft Vertrauen & bleibt jahrelang in Erinnerung.',
        'Schmeichelei = falsch wie Falschgeld, hohl, eigennützig → richtet langfristig Schaden an (Obregón: „Fürchte dich vor Freunden, die dir schmeicheln“).',
        '95-%-Regel (S. 61): Kurz aufhören, über sich selbst nachzudenken, und gezielt auf die Stärken des anderen schauen.',
        'Ralph Waldo Emerson (S. 63): „Jeder Mensch, dem ich begegne, ist mir auf irgendeine Weise überlegen. Und ich kann von ihm lernen.“',
      ],
      applicationTip:
        'Suche vor jedem Gespräch mindestens 1 echtes Detail, das die andere Person besser kann oder besonders gut macht, und benenne es konkret.',
      explanation:
        'Regel 2 ist keine Manipulationstechnik, sondern eine Haltung echter Wertschätzung („Mir geht es um eine neue Haltung“, S. 61).',
    },
    {
      id: 'wfg-q-ch2-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-2-anerkennung',
      systemId: 'sys-appreciation-engine',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die vier Schlüsselbeispiele aus Kapitel 2 mit dem Prinzip, das sie veranschaulichen:',
      explanation:
        'Alle vier Geschichten zeigen aus unterschiedlichen Lebensbereichen (Psychologie, Business, Bühne, Ehe), wie stark ehrliche Anerkennung wirkt.',
      leftColumnTitle: 'Beispiel aus Kapitel 2',
      rightColumnTitle: 'Kernprinzip',
      pairs: [
        {
          id: 'dewey',
          left: 'John Dewey (8 Grundwünsche)',
          leftSub: 'Philosoph',
          right: 'Das Bedürfnis, wichtig zu sein',
          rightSub: 'Tiefster, meist ungestillter Antrieb',
        },
        {
          id: 'schwab',
          left: 'Charles Schwab (1 Mio. $)',
          leftSub: 'US Steel',
          right: 'Lob-Atmosphäre schlägt Kritik',
          rightSub: 'Potenzial durch Ermutigung fördern',
        },
        {
          id: 'ziegfeld',
          left: 'Florenz Ziegfeld (Broadway)',
          leftSub: 'Theaterproduzent',
          right: 'Anerkennung ↔ Selbstvertrauen',
          rightSub: 'Galanterie macht Stars aus Menschen',
        },
        {
          id: 'roses',
          left: '6-Rosen-Ehemann',
          leftSub: 'S. 56–57',
          right: '„Ich liebe dich, wie du bist“',
          rightSub: 'Wertschätzung statt 6-Punkte-Kritikliste',
        },
      ],
    },
    {
      id: 'wfg-q-anderson-vermylen',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-3-koeder',
      systemId: 'sys-bait-winwin',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Warum erhielt Barbara Anderson bei 11 von 12 Banken Einladungen — und welcher Denkfehler ruinierte den ursprünglichen Speditionsbrief an Edward Vermylen?',
      scenario:
        'Du schreibst eine wichtige Bewerbung oder eine geschäftliche Bitte an einen vielbeschäftigten Ansprechpartner.',
      hint: 'Denke an Erdbeeren mit Sahne vs. Wurm am Haken — und daran, was im ersten Absatz steht.',
      answerSummary:
        'Barbara Anderson schrieb kein Wort über ihre eigenen Wünsche, sondern zeigte direkt, wie ihre 10 Jahre Erfahrung dem Wachstum und Gewinn der Bank helfen. Der erste Speditionsbrief scheiterte, weil er mit den Problemen der Spedition begann und den Kundennutzen erst ganz am Ende nannte.',
      keyPoints: [
        'Köder-Regel (S. 64): Rede darüber, was dein Gegenüber will — nicht über deine eigenen Wünsche.',
        'Barbara Anderson (S. 75–76): Fokus 100 % auf Wachstum & Gewinn der Bank → 11 von 12 Banken luden sie ein.',
        'Vermylen-Umbau (S. 73–75): Dank & konkreter Kundennutzen (schnellere Entladung, pünktliche Fracht) gehören an den Anfang statt ans Ende.',
        'Win-Win statt Manipulation (S. 78): Beide Seiten profitieren vom Ergebnis.',
      ],
      applicationTip:
        'Prüfe vor dem Absenden jeder wichtigen E-Mail den allerersten Satz: Steht dort der Vorteil für dein Gegenüber — oder dein eigenes Problem?',
      explanation:
        '90 % der Menschen beginnen Nachrichten mit ihren eigenen Wünschen; wer den Nutzen des Empfängers voranstellt, sticht sofort heraus.',
    },
    {
      id: 'wfg-q-hotel-ford',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-3-koeder',
      systemId: 'sys-deescalation-perspective',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie wendete Dale Carnegie bei der 300-%-Mieterhöhung für den Hotel-Ballsaal Henry Fords Erfolgsgeheimnis an?',
      scenario:
        'Ein Geschäftspartner oder Vermieter stellt plötzlich eine extrem unfaire Forderung — du willst wütend protestieren.',
      answerSummary:
        'Statt sich zu empören, versetzte sich Carnegie komplett in die Position des Hotelmanagers (Henry Ford: beide Warten sehen) und schrieb gemeinsam mit ihm die Vor- und Nachteile für das Hotel auf — Ergebnis: +50 % statt +300 %, ohne ein Wort über eigene Wünsche.',
      keyPoints: [
        'Henry Fords Erfolgsgeheimnis (S. 69): Die Dinge sowohl aus der Warte des anderen als auch aus der eigenen betrachten.',
        'Kein Angriff auf den Stolz: „In Ihrer Position hätte ich vermutlich ähnlich gehandelt — Sie müssen Profit erwirtschaften.“',
        'Konkrete Nachteile für das Hotel: gar kein Geld (Absage) + Verlust hochkarätiger Gäste (5.000 $ Werbewert).',
        'Die Stopp-Frage (S. 67): „Wie schaffe ich es, dass die Person es selbst will?“',
      ],
      applicationTip:
        'Zeichne bei harten Verhandlungen auf einem Blatt Papier die Pro/Contra-Liste ausschließlich aus Sicht deines Gegenübers auf.',
      explanation:
        'Ein wütender Streit verletzt den Stolz; ruhiges Aufzeigen der eigenen Interessen des Verhandlungspartners öffnet echte Kompromisse.',
    },
    {
      id: 'wfg-q-ch3-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-ch-3-koeder',
      systemId: 'sys-bait-winwin',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die vier Praxis-Geschichten aus Kapitel 3 mit dem jeweiligen „Wunsch-Wecker“-Hebel (Regel 3):',
      explanation:
        'Ob Kälbchen, Kindergarten, Shell-Tankstelle oder Frühstück: Wer in anderen einen eigenen lebhaften Wunsch weckt, braucht weder Zwang noch Überredung.',
      leftColumnTitle: 'Geschichte aus Kapitel 3',
      rightColumnTitle: 'Wunsch-Wecker-Hebel',
      pairs: [
        {
          id: 'calf',
          left: 'Emersons Kälbchen (S. 65)',
          leftSub: 'Hausmädchen statt Ziehen',
          right: 'Finger zum Saugen geben',
          rightSub: 'Das bieten, was der andere will',
        },
        {
          id: 'tim',
          left: 'Stan Novak & Sohn Tim (S. 67)',
          leftSub: 'Angst vor Kindergarten',
          right: 'Begeisterung für Fingerstempeln',
          rightSub: 'Vorfreude statt Diskussion',
        },
        {
          id: 'shell',
          left: 'Michael Whidden / Shell (S. 79)',
          leftSub: 'Störrischer Pächter',
          right: 'Ausflug zur Top-Tankstelle',
          rightSub: 'Eigenen Ehrgeiz durch Anschauung wecken',
        },
        {
          id: 'breakfast',
          left: '3-jährige Tochter (S. 81)',
          leftSub: 'Verweigert Frühstück',
          right: 'Selbst zubereiten lassen',
          rightSub: 'Selbstentfaltung → isst zwei Schüsseln',
        },
      ],
    },
    {
      id: 'wfg-q-ich-slider',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-1-interesse',
      systemId: 'sys-sympathy-magnet',
      categoryId: 'philosophie',
      type: 'slider-estimate',
      prompt:
        'In einer berühmten Studie der New York Telephone Company wurden 500 Telefongespräche ausgewertet. Wie oft fiel dabei allein das Wort „Ich“?',
      hint: 'Im Schnitt fast 8-mal pro Telefonat — ein eindrucksvoller Beweis dafür, wie stark Menschen um sich selbst kreisen (S. 84).',
      min: 500,
      max: 6000,
      step: 100,
      unit: '× „Ich“',
      targetValue: 3900,
      tolerance: 500,
      explanation:
        '3.900-mal in nur 500 Anrufen! Zusammen mit dem Gruppenfoto-Effekt (man sucht zuerst sich selbst) und dem 100×-Prinzip (S. 125) beweist das: Wer das „Ich“ zurücknimmt und sich aufrichtig für andere interessiert, gewinnt sofort Sympathien.',
    },
    {
      id: 'wfg-q-farley-slider',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-3-namen',
      systemId: 'sys-sympathy-magnet',
      categoryId: 'philosophie',
      type: 'slider-estimate',
      prompt:
        'Jim Farley, legendärer Kampagnenmanager von Franklin D. Roosevelt, schwor auf eine einzige Methode: „sich anstrengen“. Wie viele Personen konnte er mit ihrem Vornamen ansprechen?',
      hint: 'Er fragte beim Kennenlernen nach vollständigem Namen, Familie und Beruf — und baute sich ein gigantisches Gedächtnis-Netzwerk auf (S. 106–107).',
      min: 5000,
      max: 100000,
      step: 1000,
      unit: 'Vornamen',
      targetValue: 50000,
      tolerance: 8000,
      explanation:
        'Jim Farley kannte rund 50.000 Personen beim Vornamen! Sich leicht an einen Namen zu erinnern wirkt wie ein subtiles, hochwirksames Kompliment — ihn zu vergessen ist ein deutlicher Minuspunkt (S. 108).',
    },
    {
      id: 'wfg-q-william-james',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-2-laecheln',
      systemId: 'sys-smile-mindset',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie erklärt Psychologe William James den Zusammenhang zwischen Handlung und Gefühl — und wie verbindet Carnegie das mit Lächeln, „Phone Power“ und Shakespeare?',
      scenario:
        'Du bist gestresst, genervt und hast eigentlich überhaupt keine Lust zu lächeln — gleich beginnt aber ein wichtiges Gespräch oder Telefonat.',
      hint: 'Denke an S. 101–102: Was lässt sich direkt vom Willen kontrollieren, und was nur indirekt?',
      answerSummary:
        'William James zeigt: Gefühle lassen sich nicht direkt per Willen befehlen, wohl aber Handlungen. Indem wir bewusst aufrecht sitzen, lächeln und so sprechen, als wären wir gut gelaunt (auch am Telefon via „Phone Power“), regulieren wir unser Gefühl indirekt — unterstützt von Shakespeares Prinzip, dass unser Denken eine Lage erst gut oder schlecht macht.',
      keyPoints: [
        'William James (S. 101): Handlung wird unmittelbar vom Willen kontrolliert → über sie regulieren wir indirekt das Gefühl.',
        'Konkreter Reset: Aufrecht hinsetzen, bewusst lächeln, pfeifen/summen und so handeln & sprechen, als wäre man bereits gut gelaunt.',
        'Phone Power (S. 98): Ein Lächeln ist selbst am Telefon in der Stimme hörbar (Robert Cryer).',
        'Shakespeare & innere Verfasstheit (S. 102): „Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu.“',
      ],
      applicationTip:
        'Lächle vor dem nächsten Anruf oder Meeting 10 Sekunden bewusst und richte deine Schultern auf — teste die sofortige Wirkung auf deine Stimme und Stimmung.',
      explanation:
        'Warte nicht auf gute Laune, um freundlich zu sein: Handle zuerst freundlich, und deine Stimmung sowie die Reaktion deines Gegenübers ziehen nach.',
    },
    {
      id: 'wfg-q-napoleon-names',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-3-namen',
      systemId: 'sys-sympathy-magnet',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie funktioniert Napoleon III. 4-Schritte-Technik zum Merken von Namen — und warum vergleicht Carnegie den eigenen Namen mit „Musik in den Ohren“?',
      scenario:
        'Du lernst auf einer Veranstaltung oder im Job jemanden mit einem ungewohnten Namen kennen und merkst sonst nach 5 Sekunden: „Schon wieder vergessen!“',
      hint: 'Denke an S. 108–114: Nachfragen, buchstabieren, verknüpfen, Auge + Ohr — plus Andrew Carnegie & „Hallo Eunice“.',
      answerSummary:
        'Napoleon III. nutzte 4 Schritte: (1) bei Unklarheit sofort nachfragen, (2) buchstabieren lassen, (3) Namen im Gespräch wiederholen & mit Gesicht/Fakten verknüpfen, (4) danach allein aufschreiben, visuell einprägen und den Zettel zerreißen. Denn der eigene Name steht für unsere Einzigartigkeit — ihn zu nutzen wirkt wie ein subtiles Kompliment.',
      keyPoints: [
        '4 Schritte (Napoleon III., S. 113): Nachfragen → Buchstabieren lassen → im Gespräch wiederholen & verknüpfen → aufschreiben (Auge + Ohr) & einprägen.',
        'Subtiles Kompliment vs. Minuspunkt (S. 108): Namen erinnern = effektives Kompliment; vergessen oder falsch schreiben = deutlicher Minuspunkt.',
        'Andrew Carnegie (S. 109): Kaninchen nach Nachbarskindern & „Edgar Thomson Stahlwerk“ bewiesen die Macht von Namen.',
        'Alltags-Magie (S. 114): Funktioniert vom Kellner („Hallo Eunice“) bis zur Geschäftsführerin.',
      ],
      applicationTip:
        'Wiederhole heute bei der nächsten neuen Begegnung den Namen direkt in der Antwort („Freut mich sehr, Frau/Herr …“) und notiere ihn dir danach kurz mit 1 Detail.',
      explanation:
        'Die meisten Menschen vergessen Namen nicht wegen schlechten Gedächtnisses, sondern weil sie sich nicht die Mühe machen, genau hinzuhören und den Namen aktiv zu verankern.',
    },
    {
      id: 'wfg-q-listening-deescalation',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-4-zuhoeren',
      systemId: 'sys-deescalation-perspective',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Warum hielt ein berühmter Botaniker Dale Carnegie für einen brillanten Gesprächspartner — und warum löst ungeteiltes Zuhören selbst schwerste Kundenkonflikte (Detmer, NY Telephone, Lincoln)?',
      scenario:
        'Ein wütender Kunde oder eine gestresste Freundin macht dir oder deinem Team heftige Vorwürfe — dein erster Reflex ist sofortige Rechtfertigung.',
      hint: 'Denke an Jack Woodfords „implizites Kompliment“ (S. 116), Charles W. Eliot (S. 117), Lincoln (S. 123–124) und das 100×-Prinzip (S. 125).',
      answerSummary:
        'Carnegie sagte beim Botaniker-Dinner fast nichts, sondern hörte stundenlang gebannt zu (implizites Kompliment). Bei Konflikten (Detmer, NY-Telephone-Querulant, Lincoln) verpufft Wut, sobald Menschen sich bei einem wohlgesonnenen Zuhörer komplett aussprechen dürfen — denn jeder ist 100× mehr an seinen eigenen Problemen interessiert als an unseren.',
      keyPoints: [
        'Implizites Kompliment (Jack Woodford & Charles W. Eliot, S. 116–117): Ungeteilte Aufmerksamkeit auf den Sprechenden ist das schmeichelhafteste Kompliment.',
        'Zuhör-Deeskalation (Detmer & NY-Telephone, S. 119–122): Ohne Gegenargumente ausreden lassen verwandelt wütende Kritiker in loyale Partner.',
        'Lincoln & schwierige Situationen (S. 123–124): Verärgerte Kunden, unzufriedene Mitarbeiter oder Freunde mit Kummer brauchen meist schlicht jemanden, bei dem sie sich aussprechen können.',
        '100×-Prinzip (S. 125): Die eigenen Zahnschmerzen wiegen für das Gegenüber hundertmal schwerer als eine Hungersnot in China.',
      ],
      applicationTip:
        'Wenn dich jemand kritisiert oder Kummer hat: Leg alles aus der Hand, unterbrich kein einziges Mal und fasse am Ende kurz zusammen, was du gehört hast.',
      explanation:
        'Regel 4 verbindet Sympathie-Gewinn mit Deeskalation: Wer wirklich zuhört, stillt den Hunger nach Bedeutung und nimmt Konflikten den gesamten Druck.',
    },
    {
      id: 'wfg-q-t2-rules-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-4-zuhoeren',
      systemId: 'sys-sympathy-magnet',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die vier neuen Regeln aus Teil Zwei (Kap. 1–4) mit dem jeweils passenden Schlüsselbeispiel aus dem Buch:',
      explanation:
        'Diese vier Anker fassen die ersten vier Wege, Sympathien zu gewinnen, auf einen Blick zusammen: echtes Interesse (Geburtstags-Kalender & Tippy), Lächeln & William James, Namen merken (Farley & Carnegie) und gebanntes Zuhören (Botaniker & Detmer).',
      leftColumnTitle: 'Regel (Teil 2 · Kap. 1–4)',
      rightColumnTitle: 'Schlüsselbeispiel im Buch',
      pairs: [
        {
          id: 't2-r1',
          left: 'Regel 1: Aufrichtig interessieren',
          leftSub: 'Kap. 1 · S. 83–96',
          right: 'Hund Tippy & Geburtstags-Kalender',
          rightSub: 'Roosevelts Virginiawachtel & Alfred Adler',
        },
        {
          id: 't2-r2',
          left: 'Regel 2: Lächeln Sie',
          leftSub: 'Kap. 2 · S. 97–105',
          right: 'William James & Phone Power',
          rightSub: 'Handlung steuert Gefühl · Wartezimmer-Baby',
        },
        {
          id: 't2-r3',
          left: 'Regel 3: Namen als Musik',
          leftSub: 'Kap. 3 · S. 106–114',
          right: 'Jim Farley & Napoleon III.',
          rightSub: '50.000 Vornamen · „Edgar Thomson Stahlwerk“',
        },
        {
          id: 't2-r4',
          left: 'Regel 4: Gut zuhören',
          leftSub: 'Kap. 4 · S. 115–125',
          right: 'Botaniker-Dinner & Julian Detmer',
          rightSub: 'Implizites Kompliment & 100×-Prinzip',
        },
      ],
    },
  ],
}

export default wieManFreundeGewinntBook
