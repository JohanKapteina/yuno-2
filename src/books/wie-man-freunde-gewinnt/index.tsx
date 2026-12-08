import type { BookDefinition } from '../../types/yuno'
import {
  AppreciationVsFlatteryLab,
  BaitRewriterLab,
  ConflictDeescalationWhiteMagicLab,
  CriticismBoomerangLab,
  DesireAwakenerTree,
  DesiresAndImportanceRadar,
  DramatizationAndChallengeLab,
  IvsYouConversationRadar,
  LeadershipCritiqueTransformerLab,
  LincolnDrawerFilterLab,
  NameAndBirthdayVaultLab,
  ReputationMirrorLab,
  SmileActionEmotionLab,
  YesChainAndOwnershipLab,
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
    {
      id: 'sys-conflict-disarm',
      badge: 'SYS 07',
      title: 'Streit-Immunsystem & Diplomatisches Entwaffnen',
      tagline: 'Streit vermeiden, 9-Punkte-Notfallplan, Weiße Magie, sofortige Selbstkritik & Sonne vs. Wind.',
    },
    {
      id: 'sys-persuasion-yes-empathy',
      badge: 'SYS 08',
      title: 'Überzeugung: Ja-Kette, Ideen-Eigentum & Verständnis',
      tagline: 'Billardkugel-Ja-Kette, Reden lassen, fremde Ideen zu eigenen machen, Goode & der Zauberspruch.',
    },
    {
      id: 'sys-motives-stage-challenge',
      badge: 'SYS 09',
      title: 'Wirkung & Antrieb: Edlere Motive, Inszenierung & Wettbewerb',
      tagline: 'J.P. Morgans 2 Motive, Autohaus-Methode, 32 Creme-Dosen & Schwabs Kreide-„6 → 7 → 10“.',
    },
    {
      id: 'sys-leadership-tactful-critique',
      badge: 'SYS 10',
      title: 'Souveräne Führung & Taktvolle Kritik ohne Groll',
      tagline: 'Zahnärztin-Lob, „Aber“-Killer, eigene Fehler zuerst, Fragen statt Befehle, Gesicht wahren & Roper-Lob.',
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
    {
      id: 'wfg-t2-ch-5-interessen',
      number: 8,
      title: 'Teil 2 · Kap. 5: Interesse wecken',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Über die Interessen des Gegenübers sprechen (S. 126–131)',
      oneLiner:
        'Der sicherste Weg ins Herz eines Menschen führt über die Themen, die ihm am meisten am Herzen liegen — bereite dich vor und sprich über seine Welt statt über deine.',
      bullets: [
        'Theodore Roosevelts Geheimnis (S. 126): Vor jedem Besuch blieb er bis spät in die Nacht wach, um sich genau in das Thema einzulesen, das seinen Gast begeisterte.',
        'William Lyon Phelps & der 8-jährige Junge (S. 126): Ein berühmter New Yorker Anwalt redete beim Essen begeistert über Schiffe — der Junge war fasziniert, weil der Mann in seiner Welt blieb.',
        'Edward L. Chalif & Henry G. Duvernoy (S. 127–129): Chalif bewunderte erst den eingerahmten 1-Mio.-$-Scheck statt um Spenden zu bitten (→ 5 Pfadfinder finanziert); Duvernoy sprach einen Hotelmanager auf die „Hotel Greeters of America“ an und gewann nach 4 Jahren vergeblichen Versuchen sofort den Backwaren-Vertrag.',
        'Win-Win-Effekt (Edward H. Harriman & R.J. Funkhouser, S. 130): Sich mit den Interessen des Gegenübers zu beschäftigen nützt beiden Seiten → Regel 5 (Teil 2): Sprechen Sie über die Interessen Ihres Gegenübers.',
      ],
      relatedSystemIds: ['sys-sympathy-magnet', 'sys-bait-winwin'],
      deepDive: {
        visualization: IvsYouConversationRadar,
        visualizationTitle: 'System 5 im Kapitel: Vom Ego-Fokus zur Interessen-Welt des Gegenübers',
        visualizationHint:
          'Wechsle zwischen Ich-Modus und Du-Fokus und vergleiche, wie stark Sympathie und Gesprächserfolg steigen.',
        practicalApplication: {
          title: 'Regel 5 (Teil 2) vor jedem wichtigen Gespräch anwenden',
          steps: [
            'Roosevelt-Vorbereitung (5 Minuten): Recherchiere vor wichtigen Treffen kurz, welche Projekte, Hobbys oder Leidenschaften dein Gegenüber antreiben.',
            'Augen offen halten (Chalif-Prinzip): Achte im Büro oder Gespräch auf sichtbare Hinweise (Fotos, Urkunden, Bücher) und knüpfe aufrichtig daran an.',
            'Erst seine Welt, dann dein Anliegen (Duvernoy): Rede erst dann über dein eigenes Thema, wenn echte Resonanz entstanden ist.',
          ],
        },
        highlights: [
          {
            quote:
              'Immer wenn Roosevelt wusste, dass er am nächsten Tag Besuch bekommen würde, blieb er bis spät in die Nacht wach, um sich über das Thema zu informieren, das seinen Gast besonders interessierte.',
            pageOrContext: 'S. 126 · Theodore Roosevelt (Markierung)',
          },
          {
            quote:
              'Edward L. Chalif bewunderte zuerst aufrichtig den eingerahmten 1-Million-Dollar-Scheck im Büro des Präsidenten — statt über Pfadfinder zu reden. Kurz darauf finanzierte der Präsident fünf Jungen.',
            pageOrContext: 'S. 127 · Chalif & die Macht fremder Interessen (Markierung)',
          },
          {
            quote:
              'Sich mit den Interessen des Gegenübers zu beschäftigen, nützt beiden Seiten — Regel 5: Sprechen Sie über die Interessen Ihres Gegenübers.',
            pageOrContext: 'S. 130–131 · Harriman, Funkhouser & Regel 5 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t2-ch5-mc', 'wfg-q-ich-slider'],
      },
    },
    {
      id: 'wfg-t2-ch-6-sympathie-wichtig',
      number: 9,
      title: 'Teil 2 · Kap. 6: Wie man auf den ersten Blick Sympathien gewinnt',
      subtitle: 'Sechs Wege, Sympathien zu gewinnen · Goldene Regel & aufrichtige Wichtigkeit (S. 132–144)',
      oneLiner:
        'Es gibt ein allumfassendes Gesetz menschlichen Verhaltens: Sorge aufrichtig dafür, dass sich dein Gegenüber wichtig und geschätzt fühlt — vom Postschalter bis zur Chefetage.',
      bullets: [
        'William James & die Goldene Regel (S. 133–134): Die Sehnsucht nach Wertschätzung ist das grundlegendste Prinzip des menschlichen Wesens; Zarathustra, Konfuzius, Laotse, Buddha und Jesus lehren alle dasselbe: „Behandle andere so, wie du selbst behandelt werden möchtest.“',
        'Alltags-Höflichkeiten als Schmieröl (S. 135): Kleine Sätze wie „Wenn es keine Umstände macht“, „Wären Sie so freundlich“ und „Danke“ schmieren die Rädchen des täglichen Hamsterrads.',
        'Emerson & echte Praxis-Beweise (S. 132–142): Der gelangweilte Postbeamte („Ich wünschte, ich hätte solche Haare“), die alte Tante mit dem Packard, der Richter mit dem teuren Welpen für Donald McMahon & James Adamson bei Kodak-Gründer George Eastman (englische Eiche → 90.000-$-Auftrag).',
        'Disraeli & Abschluss von Teil Zwei (S. 143–144): „Sprechen Sie mit einem Mann über ihn selbst, und er wird stundenlang zuhören“ → Regel 6 (Teil 2): Sorgen Sie dafür, dass Ihr Gegenüber sich wichtig fühlt, und seien Sie dabei aufrichtig.',
      ],
      relatedSystemIds: ['sys-appreciation-engine', 'sys-sympathy-magnet'],
      deepDive: {
        visualization: DesiresAndImportanceRadar,
        visualizationTitle: 'System 3 im Kapitel: Das Bedürfnis nach Wichtigkeit (Regel 6)',
        visualizationHint:
          'Sieh dir Punkt 8 im 8-Wünsche-Radar an und prüfe den Unterschied zwischen echter Wertschätzung und hohler Schmeichelei.',
        extraVisualizations: [
          {
            title: 'Wertschätzung vs. Schmeichelei — Detektor für Regel 6',
            hint: 'Schiebe den Regler und prüfe, wie aufrichtiges Lob im Alltag wirkt.',
            component: AppreciationVsFlatteryLab,
          },
        ],
        practicalApplication: {
          title: 'Regel 6 (Teil 2) in Sekunden im Alltag leben',
          steps: [
            'Postschalter-Übung (S. 132): Finde heute bei einem alltäglichen Dienstleister (Bäcker, Post, Hotline) ein ehrlich gemeintes Detail und sprich es freundlich aus.',
            'Schmieröl-Formeln nutzen (S. 135): Baue „Wenn es keine Umstände macht“, „Wären Sie so freundlich“ und konkretes „Danke“ bewusst in Bitten ein.',
            'Eastman-Blick (S. 140–142): Würdige ehrlich die Leidenschaft, den Geschmack oder die Lebensleistung deines Gegenübers — ohne Schmeichelei.',
          ],
        },
        highlights: [
          {
            quote:
              'Das grundlegendste Prinzip des menschlichen Wesens ist die Sehnsucht nach Wertschätzung.',
            pageOrContext: 'S. 133 · William James (Markierung)',
          },
          {
            quote:
              'Kleine Höflichkeiten wie »Wenn es keine Umstände macht«, »Wären Sie so freundlich« und »Danke« schmieren die Rädchen des täglichen Hamsterrads.',
            pageOrContext: 'S. 135 · Alltags-Höflichkeiten & Goldene Regel (Markierung)',
          },
          {
            quote:
              'Sprechen Sie mit einem Mann über ihn selbst, und er wird stundenlang zuhören.',
            pageOrContext: 'S. 143 · Benjamin Disraeli (Markierung)',
          },
          {
            quote:
              'Regel 6: Sorgen Sie dafür, dass Ihr Gegenüber sich wichtig fühlt, und seien Sie dabei aufrichtig.',
            pageOrContext: 'S. 144 · Zusammenfassung Teil Zwei (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t2-ch6-tf', 'wfg-q-t2-ch6-fill'],
      },
    },
    {
      id: 'wfg-t3-ch-1-streit',
      number: 10,
      title: 'Teil 3 · Kap. 1: Ein Streit lässt sich nicht gewinnen',
      subtitle: 'Wie Sie Menschen überzeugen · Streit vermeiden & 9-Punkte-Notfallplan (S. 145–153)',
      oneLiner:
        'Einen Streit kannst du niemals gewinnen: Verlierst du, hast du verloren — gewinnst du, verletzt du den Stolz des anderen und erntest nur einen hohlen Sieg ohne Wohlwollen.',
      bullets: [
        'Shakespeare vs. Bibel (S. 146–147): Frank Gammonds Frage „Warum darauf bestehen, dass sich jemand irrt?“ — denn „Ein Mensch, der überzeugt wird gegen seinen Willen, bleibt seiner Meinung treu im Stillen.“',
        'Benjamin Franklin & Patrick O’Haire (S. 148–149): Durch Streiten erreichst du vielleicht einen hohlen Sieg, gewinnst aber niemals das Wohlwollen deines Gegenübers; auch Steuerberater Parsons gewann erst, als er den Streit um einen 9.000-$-Steuerfall abbrach.',
        'Deine komplett markierte 9-Punkte-Deeskalations-Checkliste aus „Economic Press“ (S. 151–152): Widerspruch positiv bewerten · spontaner Reaktion misstrauen · sich beherrschen · zuerst zuhören · Übereinstimmungen suchen · ehrlich Irrtum zugeben · eingehend prüfen versprechen · aufrichtig danken · nicht sofort reagieren & Reflexionsfragen stellen.',
        'Jan Peerces Ehe-Pakt (S. 152) → Regel 1 (Teil 3): Der einzige Weg, das Beste aus einer Auseinandersetzung zu machen, ist, sie zu vermeiden.',
      ],
      relatedSystemIds: ['sys-conflict-disarm', 'sys-deescalation-perspective'],
      deepDive: {
        visualization: ConflictDeescalationWhiteMagicLab,
        visualizationTitle: 'System 7 im Kapitel: Der 9-Punkte-Deeskalations-Notfallplan (S. 151–152)',
        visualizationHint:
          'Klicke alle 9 Schritte der Economic-Press-Checkliste ab und senke die Konflikt-Temperatur von 96 °C auf 18 °C.',
        practicalApplication: {
          title: 'Das 9-Punkte-Notfallprotokoll bei drohendem Streit (S. 151–152)',
          steps: [
            'Misstraue deinem allerersten Abwehr-Reflex und bewerte den Widerspruch bewusst als Chance gegen blinde Flecken.',
            'Höre zuerst vollständig zu, hebe gemeinsame Punkte hervor und gib jeden eigenen Teil-Irrtum ehrlich zu.',
            'Versprich, die Idee des anderen in Ruhe zu prüfen, danke für sein Interesse und vertage die finale Antwort, statt aus dem Affekt zu schießen.',
          ],
        },
        highlights: [
          {
            quote:
              'Ein Mensch, der überzeugt wird gegen seinen Willen, bleibt seiner Meinung treu im Stillen.',
            pageOrContext: 'S. 147 · Warum man Streit nie gewinnt (Markierung)',
          },
          {
            quote:
              'Durch Streiten gewinnen Sie vielleicht einmal einen hohlen Sieg, doch niemals das Wohlwollen Ihres Gegners.',
            pageOrContext: 'S. 148–149 · Benjamin Franklin (Markierung)',
          },
          {
            quote:
              '9-Punkte-Checkliste (Economic Press): 1. Widerspruch positiv bewerten · 2. Spontaner Reaktion misstrauen · 3. Beherrschen · 4. Zuerst zuhören · 5. Übereinstimmungen suchen · 6. Irrtum zugeben · 7. Eingehende Prüfung versprechen · 8. Aufrichtig danken · 9. Nicht sofort reagieren.',
            pageOrContext: 'S. 151–152 · Komplett gelb markiert',
          },
          {
            quote:
              'Regel 1: Der einzige Weg, das Beste aus einer Auseinandersetzung zu machen, ist, sie zu vermeiden.',
            pageOrContext: 'S. 153 · Regel 1 (Teil Drei · Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch1-mc', 'wfg-q-t3-ch1-tf', 'wfg-q-t3-sys7-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-2-nicht-falsch',
      number: 11,
      title: 'Teil 3 · Kap. 2: So macht man sich Feinde – oder auch nicht',
      subtitle: 'Wie Sie Menschen überzeugen · Weiße Magie statt „Das ist falsch“ (S. 154–165)',
      oneLiner:
        'Wer jemandem direkt „Das ist falsch“ sagt (selbst per Blick oder Geste), greift dessen Intellekt und Stolz an — „Weiße Magie“ und demütige Sprache öffnen dagegen jede Tür.',
      bullets: [
        'Roosevelt (75/100) & Wall Street (55/100) (S. 154): Selbst Spitzenleute liegen oft falsch — ein Blick oder Tonfall, der „Sie irren sich“ signalisiert, löst sofort das Bedürfnis zurückzuschlagen aus.',
        'Weiße Magie (S. 155 · markiert): „Vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns die Tatsachen an.“ Gegen diesen Satz kann niemand kämpfen (Pope, Galileo, Lord Chesterfield, Sokrates).',
        'James Harvey Robinson & Carl Rogers (S. 156–159): „Der Mensch denkt nicht logisch“ — wir verteidigen unsere Meinungen, weil unser „Mein“ daran hängt (Vorhänge-Beispiel).',
        'Benjamin Franklins Sprach-Verbot (S. 160) & Holzinspektor R.V. Crowley / Katherine Allred (S. 162–165): Streiche dogmatische Wörter wie „sicherlich / zweifelsohne“ und sage stattdessen „zurzeit stellt es sich mir so dar“ → Regel 2: Respektieren Sie die Meinung Ihres Gegenübers und sagen Sie nie „Das ist falsch“.',
      ],
      relatedSystemIds: ['sys-conflict-disarm'],
      deepDive: {
        visualization: ConflictDeescalationWhiteMagicLab,
        visualizationTitle: 'System 7 im Kapitel: „Das ist falsch!“ → Weiße Magie (Umschalter)',
        visualizationHint:
          'Wechsle auf den Tab „Weiße Magie, Rex & Sonne vs. Wind“ und vergleiche Rechthaberei mit Franklins Diplomatie.',
        practicalApplication: {
          title: 'Weiße Magie & Franklins Sprach-Update im Alltag',
          steps: [
            'Streiche dogmatische Reizwörter („sicherlich“, „zweifelsohne“, „offensichtlich falsch“) aus Debatten.',
            'Nutze bei Meinungsverschiedenheiten Carnegies Weiße Magie: „Vielleicht liege ich falsch — ich irre mich häufig. Schauen wir uns gemeinsam die Fakten an.“',
            'Bleib bei Fehlern anderer (wie Crowley bei der Holzladung) ruhig und lasse dein Gegenüber die Lösung selbst entdecken.',
          ],
        },
        highlights: [
          {
            quote:
              'Ein Blick, eine Geste oder ein Tonfall, der dem anderen sagt »Sie irren sich«, trifft seinen Intellekt, seinen Stolz und seinen Selbstrespekt — und löst sofort das Bedürfnis aus zurückzuschlagen.',
            pageOrContext: 'S. 154 · Psychologie des Widerspruchs (Markierung)',
          },
          {
            quote:
              '»Vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns die Tatsachen an.« — In diesem Satz steckt Weiße Magie.',
            pageOrContext: 'S. 155 · Weiße Magie (Markierung)',
          },
          {
            quote:
              'Benjamin Franklin verbot sich dogmatische Ausdrücke wie »sicherlich« oder »zweifelsohne« und ersetzte sie durch »zurzeit stellt es sich mir so dar«.',
            pageOrContext: 'S. 160 · Franklins Sprach-Regel (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch2-fill', 'wfg-q-t3-ch2-mc', 'wfg-q-t3-sys7-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-3-irrtum-zugeben',
      number: 12,
      title: 'Teil 3 · Kap. 3: Geben Sie zu, wenn Sie sich geirrt haben',
      subtitle: 'Wie Sie Menschen überzeugen · Sofortige & vehemente Selbstkritik (S. 166–173)',
      oneLiner:
        'Wenn du merkst, dass du im Unrecht bist, nimm deinem Kritiker sofort den Wind aus den Segeln: Durch schnelle, vehemente Selbstkritik verwandelst du Vorwürfe in Großherzigkeit.',
      bullets: [
        'Hund Rex & der Polizist im Forest Park (S. 166–167): Statt sich herauszureden, verurteilte Carnegie sich selbst schärfer als der Polizist — dadurch konnte der Polizist seine Wichtigkeit nur noch über Großherzigkeit zeigen.',
        'Werbegrafiker Ferdinand E. Warren & Bruce Harvey (S. 168–170): Schnelle, offene Selbstkritik „nimmt dem Gegenüber den Wind aus den Segeln und macht jede Defensive überflüssig“ — der strenge Art Director verteidigte Warren plötzlich selbst!',
        'Michael Cheung & Elbert Hubbard (S. 172–173): Jeder Narr versucht Fehler zu vertuschen — wer sie umgehend und vehement einräumt, beweist echte Größe und gewinnt Respekt.',
        'Regel 3 (Teil 3): Wenn Sie sich irren, geben Sie es umgehend und vehement zu.',
      ],
      relatedSystemIds: ['sys-conflict-disarm'],
      deepDive: {
        visualization: ConflictDeescalationWhiteMagicLab,
        visualizationTitle: 'System 7 im Kapitel: Hund Rex & Grafiker Warren (Selbstkritik-Umschalter)',
        visualizationHint:
          'Wähle im Tab „Weiße Magie, Rex & Sonne vs. Wind“ die Fälle „Hund Rex“ und „Grafiker Warren“ aus.',
        practicalApplication: {
          title: 'Regel 3 bei eigenen Fehlern sofort anwenden',
          steps: [
            'Sobald du erkennst, dass dir ein Fehler unterlaufen ist: Stoppe jede Ausrede und jedes „Aber eigentlich …“.',
            'Sprich alles aus, was dein Gegenüber dir vorwerfen wollte — klar, direkt und bevor er es sagt.',
            'Beobachte den psychologischen Kipp-Moment: Statt anzugreifen, wird dein Gegenüber fast immer nachsichtig und lösungsorientiert.',
          ],
        },
        highlights: [
          {
            quote:
              'Indem ich mich selbst verurteilte, konnte der Polizist sein Bedürfnis nach Wichtigkeit nur noch auf eine einzige Weise befriedigen: indem er Großherzigkeit zeigte.',
            pageOrContext: 'S. 166–167 · Hund Rex im Forest Park (Markierung)',
          },
          {
            quote:
              'Ein sofortiges Eingeständnis nimmt dem anderen den Wind aus den Segeln und macht jede Defensive überflüssig.',
            pageOrContext: 'S. 168–170 · Ferdinand E. Warren & Bruce Harvey (Markierung)',
          },
          {
            quote:
              'Regel 3: Wenn Sie sich irren, geben Sie es umgehend und vehement zu.',
            pageOrContext: 'S. 173 · Regel 3 (Teil Drei · Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch3-ar', 'wfg-q-t3-ch3-tf', 'wfg-q-t3-sys7-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-4-freundlichkeit',
      number: 13,
      title: 'Teil 3 · Kap. 4: Mit Freundlichkeit ans Ziel',
      subtitle: 'Wie Sie Menschen überzeugen · Honig statt Galle & Sonne vs. Wind (S. 174–181)',
      oneLiner:
        'Mit geballten Fäusten und Zorn lässt sich niemand überzeugen — Geduld, Sanftmut und ein Tropfen Honig sind stets mächtiger als Wut und Gewalt.',
      bullets: [
        'Woodrow Wilson & Abraham Lincoln (S. 174–175): „Wenn Sie mit geballten Fäusten zu mir kommen, verdoppeln sich meine Fäuste“ — Lincoln: „Ein Tropfen Honig fängt mehr Fliegen als ein Eimer Galle.“',
        'Robert F. Black & 2.500 Streikende (S. 175): Statt Drohungen kaufte der Chef den Streikenden Baseballschläger und mietete Bowlingbahnen — sie fegten freiwillig den Werkshof und beendeten den Streik in einer Woche.',
        'Praxis-Beweise (S. 176–178): Daniel Webster, O.L. Straubs Mietminderung, Dean Woodcock, Gerald H. Winn & F. Gale Connor gewannen harte Verhandlungen durch ruhige Freundlichkeit.',
        'Äsops Fabel „Sonne vs. Wind“ (S. 179–180 · markiert): Je heftiger der Wind bläst, desto fester hält der Wanderer seinen Mantel; die sanfte Sonne lässt ihn freiwillig ablegen → Regel 4: Bringen Sie Ihr Anliegen freundlich vor.',
      ],
      relatedSystemIds: ['sys-conflict-disarm'],
      deepDive: {
        visualization: ConflictDeescalationWhiteMagicLab,
        visualizationTitle: 'System 7 im Kapitel: Sonne vs. Wind & Robert F. Blacks Streik-Wende',
        visualizationHint:
          'Wähle im Tab „Weiße Magie, Rex & Sonne vs. Wind“ den Fall „Sonne vs. Wind & Streik“.',
        practicalApplication: {
          title: 'Die „Tropfen-Honig“-Regel in angespannten Gesprächen',
          steps: [
            'Prüfe vor jedem heiklen Gespräch deinen Tonfall: Kommst du mit „geballten Fäusten“ oder als Freund?',
            'Starte mit einem ehrlichen, freundlichen Satz — selbst wenn du im Recht bist (Straubs Mietverhandlung).',
            'Erinnere dich an Äsops Sonne: Druck schließt den Mantel; Wärme und Geduld öffnen ihn freiwillig.',
          ],
        },
        highlights: [
          {
            quote:
              'Ein Tropfen Honig fängt mehr Fliegen als ein Eimer Galle.',
            pageOrContext: 'S. 175 · Abraham Lincoln (Markierung)',
          },
          {
            quote:
              'Zorn und Logik überzeugen niemanden gegen seinen Willen — Geduld und Freundlichkeit dagegen bringen Menschen dazu, ihre Meinung zu ändern.',
            pageOrContext: 'S. 174 · Woodrow Wilson & Grundprinzip (Markierung)',
          },
          {
            quote:
              'Äsops Fabel von Sonne und Wind: Sanftmut und Freundlichkeit sind immer mächtiger als Wut und Stärke.',
            pageOrContext: 'S. 179–180 · Sonne vs. Wind & Regel 4 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch4-mc', 'wfg-q-t3-sys7-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-5-zustimmung',
      number: 14,
      title: 'Teil 3 · Kap. 5: Wie Sie sofort Zustimmung bekommen',
      subtitle: 'Wie Sie Menschen überzeugen · Billardkugel-Prinzip & Sokratische Ja-Kette (S. 182–188)',
      oneLiner:
        'Starte niemals mit dem strittigen Punkt: Ein frühes „Nein“ versetzt den gesamten Organismus in Ablehnung — hol dir stattdessen sofort mehrere leichte „Ja, ja“-Antworten.',
      bullets: [
        'Gemeinsames Ziel zuerst (S. 182): Betone von Beginn an die Punkte, in denen ihr euch einig seid — ihr verfolgt meist dasselbe Ziel und unterscheidet euch nur im Weg.',
        'Harry Overstreets Billardkugel-Prinzip (S. 182): Sobald jemand „Nein“ sagt, gehen Drüsen, Nerven, Muskeln und Stolz in Abwehrstellung — er muss bei seinem Nein bleiben, um das Gesicht zu wahren.',
        'Buch-Beweise für die „Ja, ja“-Kette (S. 183–187): James Eberson (Bankkonto-Formular), Joseph Allison (Westinghouse-Motoren mit 47 °C statt 40 °C Übertemperatur) & Eddie Snow (Bogenverleih).',
        'Die Sokratische Methode (S. 187): Stelle Fragen, auf die dein Gegenüber gar nicht anders kann als „Ja“ zu sagen, bis er selbst zur Schlussfolgerung gelangt → Regel 5: Versuchen Sie, sofort die Zustimmung Ihres Gegenübers zu bekommen.',
      ],
      relatedSystemIds: ['sys-persuasion-yes-empathy'],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'System 8 im Kapitel: Billardkugel-Simulator („Nein“ vs. Sokratische „Ja“-Kette)',
        visualizationHint:
          'Teste Westinghouse-Motoren & Bankkonto im Start-mit-Nein-Modus gegen die 3-stufige „Ja, ja“-Kette.',
        practicalApplication: {
          title: 'Die Sokratische „Ja, ja“-Eröffnung in 3 Schritten',
          steps: [
            'Formuliere vor einem schwierigen Gespräch 2–3 unstrittige Fragen, bei denen dein Gegenüber garantiert zustimmt.',
            'Benenne zuerst euer gemeinsames Oberziel (z. B. Sicherheit, Qualität, Zufriedenheit), bevor du Details ansprichst.',
            'Vermeide Formulierungen, die ein reflexartiges „Nein“ provozieren — lass die Billardkugel von Anfang an in Richtung Zustimmung rollen.',
          ],
        },
        highlights: [
          {
            quote:
              'Beginnen Sie ein Gespräch nicht mit Themen, über die Sie sich uneinig sind. Heben Sie stattdessen die Punkte hervor, in denen Sie übereinstimmen.',
            pageOrContext: 'S. 182 · Gemeinsames Ziel zuerst (Markierung)',
          },
          {
            quote:
              'Harry Overstreet: Sobald eine Person »Nein« gesagt hat, versetzt das ihren ganzen Organismus — Drüsen, Nerven, Muskeln und Stolz — in einen Zustand der Ablehnung.',
            pageOrContext: 'S. 182 · Billardkugel-Prinzip (Markierung)',
          },
          {
            quote:
              'Regel 5: Versuchen Sie, sofort die Zustimmung Ihres Gegenübers zu bekommen (Sokratische Methode).',
            pageOrContext: 'S. 187–188 · Regel 5 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch5-mc', 'wfg-q-t3-ch5-tf', 'wfg-q-t3-sys8-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-6-beschwerden-reden',
      number: 15,
      title: 'Teil 3 · Kap. 6: Geschickt mit Beschwerden umgehen',
      subtitle: 'Wie Sie Menschen überzeugen · Gegenüber reden lassen statt unterbrechen (S. 189–195)',
      oneLiner:
        'Die meisten Menschen reden im Gespräch viel zu viel: Wer stattdessen Fragen stellt, nicht unterbricht und den anderen reden lässt, löst Beschwerden und schließt Rekord-Aufträge ab.',
      bullets: [
        'Gefahr des Unterbrechens (S. 189 · markiert): „Stellen Sie lieber Fragen. Lassen Sie den anderen erzählen — ihn zu unterbrechen ist gefährlich.“',
        'Kehlkopfentzündung als Glücksfall (S. 189–190): Ein Vertriebsleiter (G.B.R.) verlor vor einem 1,5-Mio.-$-Gespräch komplett die Stimme, schrieb nur Fragen auf Zettel — und der Kunde redete sich selbst zum größten Abschluss.',
        'Mrs. Druckenbrods Hühner (Joseph S. Webb, S. 191–192): „Menschen lassen sich nicht kaufen, sie müssen selbst kaufen“ — auch Barbara Wilson gewann ihre Tochter Laurie erst, als sie still zuhörte; ebenso Charles T. Cubellis im Bewerbungsgespräch.',
        'La Rochefoucauld (S. 194): „Wenn du Feinde haben willst, übertriff deine Freunde; wenn du Freunde willst, lass deine Freunde dich übertreffen“ → Regel 6: Überlassen Sie es Ihrem Gegenüber, viel zu reden.',
      ],
      relatedSystemIds: ['sys-persuasion-yes-empathy', 'sys-sympathy-magnet'],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'System 8 im Kapitel: Der „Reden-lassen“-Hebel (Kehlkopf & Hühner)',
        visualizationHint:
          'Wähle oben „Reden lassen (Kehlkopf & Hühner)“ und vergleiche Dauer-Pitch vs. gezieltes Fragenstellen.',
        practicalApplication: {
          title: 'Die „Kehlkopfentzündungs-Übung“ für Gespräche & Beschwerden',
          steps: [
            'Stell dir vor, deine Stimme wäre heiser: Rede maximal 20–30 % der Zeit und überlasse 70 % deinem Gegenüber.',
            'Bei Beschwerden niemals unterbrechen — lass die Person ihre Geschichte restlos erzählen, denn erst dann ist sie aufnahmefähig.',
            'Lass Freunde und Kollegen auch einmal glänzen, statt jede Geschichte sofort mit einer eigenen zu übertrumpfen (La Rochefoucauld).',
          ],
        },
        highlights: [
          {
            quote:
              'Stellen Sie lieber Fragen. Lassen Sie den anderen erzählen — ihn zu unterbrechen ist gefährlich, denn er hört Ihnen ohnehin nicht zu, solange er seine eigenen Gedanken noch nicht ausgesprochen hat.',
            pageOrContext: 'S. 189 · Kernprinzip von Kapitel 6 (Markierung)',
          },
          {
            quote:
              'Menschen lassen sich nicht kaufen — sie müssen selbst kaufen.',
            pageOrContext: 'S. 191–192 · Joseph S. Webb & Mrs. Druckenbrods Hühner (Markierung)',
          },
          {
            quote:
              'Wenn du Feinde haben willst, übertriff deine Freunde; wenn du Freunde haben willst, lass deine Freunde dich übertreffen.',
            pageOrContext: 'S. 194 · La Rochefoucauld & Regel 6 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch6-mc', 'wfg-q-t3-sys8-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-7-eigene-idee',
      number: 16,
      title: 'Teil 3 · Kap. 7: Unterstützung gewinnen',
      subtitle: 'Wie Sie Menschen überzeugen · Eine Idee zur Idee des Gegenübers machen (S. 196–202)',
      oneLiner:
        'Niemand mag das Gefühl, überredet oder belehrt zu werden — Menschen unterstützen mit voller Leidenschaft genau die Ideen, die sie für ihre eigenen halten.',
      bullets: [
        'Adolph Seltz & Eugene Wesson (S. 196–197): „Niemand mag das Gefühl, überredet zu werden … Man möchte nach eigenen Wünschen, Bedürfnissen und Gedanken befragt werden.“ Wesson knackte 3 Jahre Ablehnung erst, als er absichtlich unfertige Skizzen mitbrachte und um Rat fragte!',
        'Politik & Vertrieb (S. 198–201): Theodore Roosevelt ließ Parteifreunde aus 4 Vorschlägen wählen; ein Röntgengeräte-Hersteller bat Dr. L. um Feedback zum Prototyp; Colonel Edward M. House streute Präsident Woodrow Wilson beiläufig Gedanken ein, bis Wilson sie selbst als seine Idee verkündete.',
        'Ferienhaus in New Brunswick (S. 201): Indirekte Fragen weckten beim Vater die eigene Abenteuer-Idee.',
        'Laotses Weisheit (S. 202): Flüsse und Meere huldigen den Bergbächen, weil diese sich unter sie stellen → Regel 7: Lassen Sie Ihr Gegenüber glauben, eine Idee stamme von ihm.',
      ],
      relatedSystemIds: ['sys-persuasion-yes-empathy'],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'System 8 im Kapitel: Ideen-Eigentum (Wessons unfertige Skizzen)',
        visualizationHint:
          'Wechsle auf den Tab „Ideen-Eigentum & Zauberspruch“ und klicke auf „Wessons unfertige Skizzen (Kap. 7)“.',
        practicalApplication: {
          title: 'Regel 7 in Team-Meetings & Projekten nutzen',
          steps: [
            'Präsentiere Entwürfe bewusst als „Zwischenstand“ statt als fertiges Dogma und frage: „Was fehlt hier aus deiner Sicht noch?“',
            'Schenke die Lorbeeren großzügig weiter (Colonel House): Wichtig ist das Ergebnis, nicht wer die Idee zuerst hatte.',
            'Stelle offene Impulse statt fertiger Anweisungen — sobald dein Gegenüber mitgestaltet, verteidigt er den Plan als seinen eigenen.',
          ],
        },
        highlights: [
          {
            quote:
              'Niemand mag das Gefühl, überredet zu werden oder etwas aufgeschwatzt zu bekommen. Man möchte vielmehr nach den eigenen Wünschen, Bedürfnissen und Gedanken befragt werden.',
            pageOrContext: 'S. 196–197 · Eugene Wesson & unfertige Skizzen (Markierung)',
          },
          {
            quote:
              'Colonel Edward M. House machte nie einen direkten Vorschlag, sondern streute beiläufig einen Gedanken ein — Tage später trug Präsident Wilson ihn überzeugt als eigene Idee vor.',
            pageOrContext: 'S. 199–200 · Colonel House & Woodrow Wilson (Markierung)',
          },
          {
            quote:
              'Regel 7: Lassen Sie Ihr Gegenüber glauben, eine Idee stamme von ihm (Laotse: Sich unter den anderen stellen).',
            pageOrContext: 'S. 202 · Laotse & Regel 7 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch7-mc', 'wfg-q-t3-sys8-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-8-zauberformel',
      number: 17,
      title: 'Teil 3 · Kap. 8: Die Zauberformel',
      subtitle: 'Wie Sie Menschen überzeugen · Die Betrachtungsweise des Gegenübers einnehmen (S. 203–206)',
      oneLiner:
        'Selbst wenn dein Gegenüber völlig falsch liegt, hält er sich selbst nicht für falsch — Erfolg entsteht durch die aufrichtige, wohlwollende Einnahme seines Standpunkts.',
      bullets: [
        'Kenneth M. Goode (S. 203 · markiert): „Erfolg im Umgang mit anderen hängt von der wohlwollenden Betrachtung des Standpunkts der anderen Person ab.“',
        'Alltags-Beispiele (S. 203–205): Ehepaar Douglas (warum Jugendliche über den Rasen abkürzen), Dr. Gerald S. Nirenberg (Verhandlung aus Sicht des anderen) & Elizabeth Novak (Verständnis bei der verzögerten Autorate).',
        'Harvard-Business-School-Dekan Donham (S. 206 · markiert): „Lieber laufe ich zwei Stunden vor seinem Büro auf und ab, um mir klarzumachen, was ich sagen werde und wie er es aus seiner Sicht aufnehmen wird, als unvorbereitet hineinzugehen.“',
        'Regel 8 (Teil 3): Bemühen Sie sich, die Betrachtungsweise Ihres Gegenübers einzunehmen.',
      ],
      relatedSystemIds: ['sys-persuasion-yes-empathy', 'sys-deescalation-perspective'],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'System 8 im Kapitel: Goodes Zauberformel & Donhams Perspektiv-Check',
        visualizationHint:
          'Wechsle auf den Tab „Ideen-Eigentum & Zauberspruch“ und trainiere den bewussten Perspektivwechsel.',
        practicalApplication: {
          title: 'Die „5-Minuten-Donham-Pause“ vor wichtigen Gesprächen',
          steps: [
            'Frage dich vor jedem heiklen Gespräch: „Warum denkt und handelt diese Person aus ihrer Sicht völlig nachvollziehbar?“',
            'Geh das Gespräch wie Dekan Donham (S. 206) einmal komplett aus den Augen und Ohren deines Gegenübers durch.',
            'Verurteile nie vorschnell — versuche ehrlich herauszufinden, welches Bedürfnis hinter dem Verhalten steckt.',
          ],
        },
        highlights: [
          {
            quote:
              'Erfolg im Umgang mit anderen hängt von der wohlwollenden Betrachtung des Standpunkts der anderen Person ab.',
            pageOrContext: 'S. 203 · Kenneth M. Goode (Markierung)',
          },
          {
            quote:
              'Dekan Donham (Harvard Business School): Lieber laufe ich vor einem wichtigen Gespräch zwei Stunden auf und ab, um mir aus der Sicht des anderen klarzumachen, wie er reagieren wird.',
            pageOrContext: 'S. 206 · Vorbereitung durch Perspektivwechsel (Markierung)',
          },
          {
            quote:
              'Regel 8: Bemühen Sie sich, die Betrachtungsweise Ihres Gegenübers einzunehmen.',
            pageOrContext: 'S. 206 · Regel 8 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch8-fill', 'wfg-q-t3-sys8-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-9-verstaendnis',
      number: 18,
      title: 'Teil 3 · Kap. 9: Zeigen Sie Verständnis',
      subtitle: 'Wie Sie Menschen überzeugen · Der Zauberspruch gegen Streit & Groll (S. 207–214)',
      oneLiner:
        'Drei Viertel aller Menschen dürsten nach Mitgefühl: Ein einziger aufrichtiger Satz echten Verständnisses schmilzt selbst lodernde Wut binnen Sekunden weg.',
      bullets: [
        'Carnegies Zauberspruch (S. 207 · markiert): „Ich kann es Ihnen kein bisschen verdenken, dass Sie dieser Meinung sind. Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.“',
        'Carnegies Anruf bei der wütenden Alcott-Hörerin aus Philadelphia (S. 208–210): Statt sich über ihren empörten Brief zu ärgern, entschuldigte er sich aufrichtig mit dem Zauberspruch — sie wurde sofort zu einer warmherzigen Unterstützerin.',
        'Präsident Tafts Schubladenbrief & Jay Mangum beim defekten Hotel-Aufzug (S. 210–211): Verständnis beruhigt aufgewühlte Menschen sofort, noch bevor das technische Problem behoben ist.',
        'Sol Hurok, Opernstar Schaljapin & Dr. Arthur I. Gates (S. 212–213): „Nichts gehe über die Anteilnahme an ihren Befindlichkeiten“; Dr. Gates betont das universelle „große Bedürfnis nach Mitgefühl“ → Regel 9: Zeigen Sie für die Gedanken und Wünsche Ihres Gegenübers Verständnis.',
      ],
      relatedSystemIds: ['sys-persuasion-yes-empathy', 'sys-deescalation-perspective'],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'System 8 im Kapitel: Carnegies Zauberspruch-Generator (S. 207)',
        visualizationHint:
          'Wechsle auf „Ideen-Eigentum & Zauberspruch“ und teste Alcott-Hörerin & Opernstar Schaljapin.',
        practicalApplication: {
          title: 'Den Zauberspruch in hitzigen Momenten anwenden',
          steps: [
            'Lerne den Kern-Satz auswendig: „Ich kann es Ihnen kein bisschen verdenken … Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen.“',
            'Sag ihn nur dann, wenn du ihn wirklich fühlst — denk kurz an all die Faktoren (Umfeld, Stress, Vorgeschichte), die den anderen prägen.',
            'Löse zuerst die Emotion mit Mitgefühl (wie Sol Hurok & Jay Mangum), und kläre erst danach die Sachebene.',
          ],
        },
        highlights: [
          {
            quote:
              'Ich kann es Ihnen kein bisschen verdenken, dass Sie dieser Meinung sind. Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.',
            pageOrContext: 'S. 207 · Carnegies Zauberspruch (Markierung)',
          },
          {
            quote:
              'Sol Hurok über Künstler wie Opernstar Schaljapin: Nichts gehe über die Anteilnahme an ihren Befindlichkeiten.',
            pageOrContext: 'S. 212 · Mitgefühl in Extremsituationen (Markierung)',
          },
          {
            quote:
              'Dr. Arthur I. Gates: Der Mensch hat ein großes Bedürfnis nach Mitgefühl — Regel 9: Zeigen Sie für die Gedanken und Wünsche Ihres Gegenübers Verständnis.',
            pageOrContext: 'S. 213–214 · Dr. Gates & Regel 9 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch9-ar', 'wfg-q-t3-sys8-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-10-edlere-motive',
      number: 19,
      title: 'Teil 3 · Kap. 10: Ein Appell an das bessere Ich',
      subtitle: 'Wie Sie Menschen überzeugen · An die edleren Motive appellieren (S. 215–220)',
      oneLiner:
        'Jeder Mensch möchte sich selbst als ehrlich, fair und edelmütig sehen: Wer an dieses bessere Ich appelliert, verwandelt selbst strittige Gegner in faire Partner.',
      bullets: [
        'J.P. Morgans Erkenntnis (S. 215): Ein Mensch hat meist zwei Beweggründe — den einen, der gut klingt, und den wahren. Weil jeder gern idealistisch über sich denkt, wirkt der Appell an das edlere Motiv enorm stark.',
        'Hamilton J. Farrell & Mieter Mr. Miller (S. 216): „Entweder wir verhalten uns wie anständige Menschen oder wie Affen — die Wahl liegt bei uns.“',
        'Medien & Prominente (S. 216–218): Lord Northcliffe („Meiner Mutter gefällt das Foto nicht“), John D. Rockefeller („Ihre Kinder schützen“) & Cyrus H.K. Curtis bei Louisa May Alcott (Honorar für wohltätigen Zweck).',
        'James L. Thomas’ 5-Schritte-Autohaus-Methode (S. 218–220 · markiert): „Personen, die mogeln wollen, bleiben meist fair, wenn man ihnen das Gefühl gibt, sie für ehrlich, aufrichtig und fair zu halten“ → 5 von 6 strittigen Kunden zahlten den vollen Betrag, 6 von 6 kauften später einen Neuwagen → Regel 10: Appellieren Sie an die edleren Motive.',
      ],
      relatedSystemIds: ['sys-motives-stage-challenge'],
      deepDive: {
        visualization: DramatizationAndChallengeLab,
        visualizationTitle: 'System 9 im Kapitel: Edlere Motive & die Autohaus-Methode (5/6 & 6/6)',
        visualizationHint:
          'Klicke oben auf „Edlere Motive: Autohaus (5/6)“ und vergleiche Mahnungs-Druck mit dem Appell an Fairness.',
        practicalApplication: {
          title: 'Regel 10 in strittigen Verhandlungen & Reklamationen',
          steps: [
            'Unterstelle deinem Gegenüber nie zuerst Betrug oder Böswilligkeit — behandle ihn sichtbar als fairen, ehrlichen Menschen.',
            'Übergib in festgefahrenen Streitfällen (wie James L. Thomas) bewusst Vertrauen: „Sie sind ein fairer Mensch — was halten Sie für die gerechte Lösung?“',
            'Verknüpfe Bitten mit einem größeren, edleren Sinn (Fairness, Verantwortung, Schutz anderer), statt bloß Druck auszuüben.',
          ],
        },
        highlights: [
          {
            quote:
              'J.P. Morgan: Ein Mensch hat für gewöhnlich zwei Beweggründe für sein Handeln: den einen, der gut klingt, und den wahren.',
            pageOrContext: 'S. 215 · J.P. Morgan (Markierung)',
          },
          {
            quote:
              'Selbst Personen, die eigentlich mogeln wollen, bleiben meist fair, wenn man ihnen das Gefühl gibt, sie für ehrlich, aufrichtig und fair zu halten.',
            pageOrContext: 'S. 218–220 · James L. Thomas & die Autohaus-Methode (Markierung)',
            note: 'Ergebnis bei 6 harten Streitfällen: 5 von 6 zahlten voll, alle 6 kauften später einen Neuwagen!',
          },
          {
            quote:
              'Regel 10: Appellieren Sie an die edleren Motive.',
            pageOrContext: 'S. 220 · Regel 10 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch10-mc', 'wfg-q-t3-sys9-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-11-inszenierung',
      number: 20,
      title: 'Teil 3 · Kap. 11: Filme und Werbung machen es vor',
      subtitle: 'Wie Sie Menschen überzeugen · Ideen lebendig & dramatisch inszenieren (S. 221–225)',
      oneLiner:
        'Die bloße Wahrheit reicht heute oft nicht aus: Fakten müssen lebendig, sichtbar, interessant und dramatisch inszeniert werden, damit sie sofort zünden.',
      bullets: [
        'Zeitalter der Inszenierung (S. 221 · markiert): „Fakten müssen lebendig, interessant und dramatisch aufbereitet werden“ — das „Evening Bulletin“ widerlegte Werbe-Kritik, indem es den Inhalt einer einzigen Ausgabe als 307-Seiten-Buch („One Day“) druckte.',
        'Schaufenster & Verkauf (S. 222–223): Rattengift mit 2 lebenden Ratten im Schaufenster verfünffachte den Umsatz; NCR nutzte Bühnen-Sketche, und Jim Yeamans warf im Laden klirrend Münzen auf den Boden, um Geldverlust spürbar zu machen.',
        'Kreativer Termin-Zugang (S. 223–224): Mary Catherine Wolf legte ein charmantes „Termin-Formular“ zum Ankreuzen vor statt bloß anzurufen.',
        'James B. Boynton & die 32 Hautcreme-Dosen (S. 224–225): Statt trockener Statistiken stellte er 32 echte Cremedosen mit Umfrage-Stickern auf den Tisch und gewann sofort den Auftrag → Regel 11: Inszenieren Sie Ihre Ideen.',
      ],
      relatedSystemIds: ['sys-motives-stage-challenge'],
      deepDive: {
        visualization: DramatizationAndChallengeLab,
        visualizationTitle: 'System 9 im Kapitel: Trockene Fakten vs. Inszenierung (4 Buch-Fälle)',
        visualizationHint:
          'Klicke durch die 32 Creme-Dosen, klirrende Münzen und 2 lebende Ratten und sieh den Effekt von Regel 11.',
        practicalApplication: {
          title: 'Regel 11 für Präsentationen, Pitches & Erklärungen',
          steps: [
            'Frage dich vor jedem wichtigen Vortrag: „Welches greifbare Bild, Objekt oder Mini-Experiment macht meinen Kernpunkt in 10 Sekunden sichtbar?“',
            'Ersetze abstrakte Zahlen-Tabellen durch ein konkretes Anschauungsbeispiel (wie „One Day“ oder Boyntons 32 Dosen).',
            'Sprich möglichst mehrere Sinne an (Sehen, Hören, Anfassen) — Inszenierung bleibt zehnmal besser hängen als reine Logik.',
          ],
        },
        highlights: [
          {
            quote:
              'Wir leben im Zeitalter der Inszenierung. Die bloße Wahrheit reicht nicht mehr aus — Fakten müssen lebendig, interessant und dramatisch aufbereitet werden.',
            pageOrContext: 'S. 221 · Grundprinzip & „One Day“ (Markierung)',
          },
          {
            quote:
              'James B. Boynton stellte 32 echte Hautcreme-Dosen mit aufgeklebten Umfrage-Antworten direkt auf den Schreibtisch — nach wenigen Minuten war der Auftrag sicher.',
            pageOrContext: 'S. 224–225 · 32 Hautcreme-Dosen & Regel 11 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch11-mc', 'wfg-q-t3-ch11-slider', 'wfg-q-t3-sys9-connect'],
      },
    },
    {
      id: 'wfg-t3-ch-12-herausforderung',
      number: 21,
      title: 'Teil 3 · Kap. 12: Die Herausforderung als letztes Mittel',
      subtitle: 'Wie Sie Menschen überzeugen · Ehrgeiz, Wettbewerb & Schwabs Kreide-„6“ (S. 226–230)',
      oneLiner:
        'Wenn nichts anderes wirkt, wecke den sportlichen Wettbewerbsgeist: Erfolgreiche Menschen lieben faire Herausforderungen, die ihren Ehrgeiz und ihr Bedürfnis nach Wichtigkeit entfachen.',
      bullets: [
        'Charles Schwabs legendäre Kreide-„6“ (S. 226–227 · markiert): Statt Druck im schwächsten Stahlwerk malte Schwab eine große „6“ auf den Hallenboden → Nachtschicht antwortete mit „7“ → nächste Tagesschicht konterte mit „10“! Das Schlusslicht wurde zum Top-Werk.',
        'Warum Wettbewerb wirkt (S. 226–229): „Das Bedürfnis, sich selbst zu übertreffen … Eine Konkurrenzsituation packt Menschen am Ehrgeiz“ — und befriedigt zugleich das tiefe Bedürfnis, wichtig zu sein.',
        'Führung & Motivation (S. 227–229): Theodore Roosevelt (San Juan Hill), Al Smith & Sing-Sing-Gefängnisdirektor Lewis E. Lawes (bewusst als unlösbare Aufgabe gerahmt!), Harvey S. Firestone & Arbeitspsychologe Frederick Herzberg (die Arbeit selbst als Herausforderung).',
        'Abschluss von Teil Drei (S. 229–230): Zusammenfassung aller 12 Überzeugungsregeln → Regel 12: Fordern Sie Ihr Gegenüber heraus.',
      ],
      relatedSystemIds: ['sys-motives-stage-challenge', 'sys-appreciation-engine'],
      deepDive: {
        visualization: DramatizationAndChallengeLab,
        visualizationTitle: 'System 9 im Kapitel: Charles Schwabs Kreide-Tafel-Simulator (6 → 7 → 10)',
        visualizationHint:
          'Klicke unten auf der dunklen Kreide-Tafel durch die drei Schichten („6“ → „7“ → „10“).',
        practicalApplication: {
          title: 'Gesunde Herausforderungen statt Druck einsetzen',
          steps: [
            'Mache Fortschritt und Bestmarken spielerisch sichtbar (wie Schwabs Kreidezahl), statt mit Drohungen zu arbeiten.',
            'Rahme knifflige Aufgaben als echte Bewährungsprobe für Profis (wie Al Smith bei Sing Sing): „Das packt kaum jemand — aber ich traue es genau dir zu.“',
            'Achte auf Fairness und Freude am Spiel (Herzberg): Guter Wettbewerb inspiriert, statt Menschen gegeneinander auszuspielen.',
          ],
        },
        highlights: [
          {
            quote:
              'Charles Schwab malte wortlos eine große »6« auf den Hallenboden — die Nachtschicht machte eine »7« daraus, die nächste Tagesschicht eine »10«. Eine Konkurrenzsituation packt Menschen am Ehrgeiz.',
            pageOrContext: 'S. 226–227 · Schwabs Kreide-Trick (Markierung)',
          },
          {
            quote:
              'Jeder erfolgreiche Mensch schätzt den Wettbewerb — die Chance, sich selbst zu beweisen und zu übertreffen, befriedigt das Bedürfnis, wichtig zu sein.',
            pageOrContext: 'S. 229 · Herzberg, Wettbewerb & Regel 12 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t3-ch12-slider', 'wfg-q-t3-sys9-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-1-erst-lob',
      number: 22,
      title: 'Teil 4 · Kap. 1: So formulieren Sie Kritik am besten',
      subtitle: 'Führen: Menschen positiv beeinflussen · Erst ehrliches Lob (Zahnärztin-Prinzip, S. 231–237)',
      oneLiner:
        'Wer korrigieren muss, startet wie eine Zahnärztin mit lokaler Betäubung: Ehrliches Lob und Wertschätzung zu Beginn öffnen die Ohren für anschließendes Feedback.',
      bullets: [
        'William McKinley & Präsident Calvin Coolidge (S. 231): Selbst bei einer schwachen Wahlkampfrede startete McKinley mit herzlicher Anerkennung, bevor er Verbesserungsvorschläge machte.',
        'Abraham Lincolns Brief an General Joseph Hooker (S. 232–233 · markiert): Lincoln lobte zuerst Hookers Mut und Fähigkeiten, bevor er vorsichtig mahnte — „Es ist immer einfacher, Kritik anzuhören, nachdem man Positives gehört hat … Takt und Diplomatie.“',
        'Praxis im Betrieb (S. 234–236): W.P. Gaw beim stolzen Bronzekönig in Brooklyn & Dorothy Wrublewski bei einer neuen Bank-Auszubildenden — ehrliche Anerkennung löste Blockaden sofort auf.',
        'Die Zahnärztin-Metapher (S. 236 · markiert): Erst Betäubung (Lob), dann der Bohrer (Kritik) → Regel 1 (Teil 4): Äußern Sie zuerst ehrliches Lob und Wertschätzung.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique'],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Der Führungs-Kritik-Transformer (Regel 1 · Zahnärztin-Lob)',
        visualizationHint:
          'Aktiviere Regel 1 („Erst Lob“) und beobachte, wie sich Tonfall, Gesichtsschutz und Kooperations-Energie verändern.',
        practicalApplication: {
          title: 'Das Zahnärztin-Prinzip in jedem Kritikgespräch',
          steps: [
            'Notiere vor jedem Korrekturgespräch 1–2 konkret wahre Stärken der Person oder ihrer bisherigen Arbeit.',
            'Starte ruhig und ehrlich mit dieser Wertschätzung — keine aufgesetzte Floskel, sondern präzise Beobachtung.',
            'Kombiniere Regel 1 sofort mit Regel 2 (kein „Aber“!), damit dein Lob echt bleibt.',
          ],
        },
        highlights: [
          {
            quote:
              'Es ist immer einfacher, Kritik anzuhören, nachdem man zuerst etwas Positives über sich gehört hat — Takt und Diplomatie öffnen das Ohr.',
            pageOrContext: 'S. 232–233 · Abraham Lincoln an General Hooker (Markierung)',
          },
          {
            quote:
              'Eine Zahnärztin beginnt ihre Behandlung auch mit einer Betäubung — erst ehrliches Lob und Wertschätzung, bevor man zur Kritik übergeht.',
            pageOrContext: 'S. 236–237 · Zahnärztin-Metapher & Regel 1 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch1-mc', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-2-indirekt-aber',
      number: 23,
      title: 'Teil 4 · Kap. 2: Kritisieren – ohne sich unbeliebt zu machen',
      subtitle: 'Führen: Menschen positiv beeinflussen · Indirekt korrigieren & das toxische „Aber“ (S. 238–239)',
      oneLiner:
        'Ein einziges „Aber“ nach einem Lob entwertet das gesamte Kompliment — ersetze es durch „Und“ und weise taktvoll indirekt auf Fehler hin.',
      bullets: [
        'Charles Schwabs Zigarren-Trick (S. 238): Als er Arbeiter direkt unter einem „Rauchen verboten“-Schild beim Rauchen erwischte, schimpfte er nicht — er schenkte jedem eine Zigarre und sagte freundlich: „Ich würde mich freuen, wenn Sie die draußen rauchen.“',
        'John Wanamaker & Lyman Abbotts Frau (S. 238–239): Wanamaker bediente einfach still eine wartende Kundin selbst, während das Personal tratschend danebenstand; Abbotts Frau sagte zu einer zu langen Predigt: „Die wäre hervorragend in der North American Review.“',
        'Das toxische Wort „Aber“ (S. 238–239 · markiert): „Sobald ein »Aber« auftaucht, erweist sich ein Lob als bloßes Vorgeplänkel … es verdirbt das Kompliment.“ Lösung: „Aber“ durch „Und“ ersetzen!',
        'Regel 2 (Teil 4): Weisen Sie indirekt auf einen Fehler hin.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique'],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Der „Aber“-Killer (Live-Detektor)',
        visualizationHint:
          'Schalte Regel 2 („Aber → Und“) ein und aus und sieh, wie der „ABER“-Alarm sofort verschwindet!',
        practicalApplication: {
          title: 'Den „Aber“-Killer sofort in deinen Sprachgebrauch einbauen',
          steps: [
            'Streiche die Kombination „Lob + ABER + Kritik“ komplett — dein Gegenüber vergisst alles vor dem „Aber“.',
            'Ersetze „Aber“ durch „Und“: „Deine Struktur ist richtig klar — UND wenn wir die Grafik ergänzen, wird es perfekt.“',
            'Wo möglich, korrigiere indirekt durch Vorbild oder eine sanfte Andeutung (Schwabs Zigarren-Trick).',
          ],
        },
        highlights: [
          {
            quote:
              'Sobald ein »Aber« auftaucht, erweist sich ein Lob als bloßes Vorgeplänkel und verdirbt das Kompliment. Ersetzt man »aber« durch »und«, bleibt die Anerkennung ehrlich und wirksam.',
            pageOrContext: 'S. 238–239 · Das toxische „Aber“ (Markierung)',
          },
          {
            quote:
              'Regel 2: Weisen Sie indirekt auf einen Fehler hin (Charles Schwabs Zigarren-Trick).',
            pageOrContext: 'S. 238–239 · Regel 2 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch2-fill', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-3-eigene-fehler',
      number: 24,
      title: 'Teil 4 · Kap. 3: Erzählen Sie zunächst von Ihren Fehlern',
      subtitle: 'Führen: Menschen positiv beeinflussen · Eigene Schwächen voranstellen (S. 241–244)',
      oneLiner:
        'Eine Standpauke ist zehnmal leichter zu verkraften, wenn der Kritiker zuerst demütig eigene Fehler zugibt — denn niemand ist unfehlbar.',
      bullets: [
        'Nichte Josephine Carnegie (S. 241): Bevor Dale Carnegie seine 19-jährige Sekretärin korrigierte, erinnerte er sich und sie daran, wie viele Fehler er selbst in ihrem Alter gemacht hatte — statt Vorwürfe entstand Lernfreude.',
        'Fürst Bernhard von Bülow bei Kaiser Wilhelm II. (S. 242 · markiert): Bülow begann seine Kritik an einem gefährlichen Kaiser-Interview damit, erst seine eigene Unzulänglichkeit gegenüber dem Kaiser einzuräumen — und schützte so das gesamte Reich vor einer diplomatischen Krise.',
        'Psychologische Wirkung (S. 242): „Es ist viel leichter, sich eine Standpauke anzuhören, wenn das Gegenüber zuerst eigene Fehler einräumt. Niemand ist unfehlbar.“',
        'Regel 3 (Teil 4): Sprechen Sie über eigene Fehler, bevor Sie Ihr Gegenüber kritisieren.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique'],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Regel 3 — Eigene Fehler voranstellen',
        visualizationHint:
          'Aktiviere Regel 3 im Transformer und erlebe, wie Augenhöhe jede Abwehrhaltung auflöst.',
        practicalApplication: {
          title: 'Mit eigener Fehlbarkeit auf Augenhöhe führen',
          steps: [
            'Bevor du jemandem einen Fehler aufzeigst, suche kurz eine ähnliche Panne aus deiner eigenen Vergangenheit.',
            'Öffne das Gespräch demütig: „Mir ist genau das früher selbst mehrfach passiert — lass uns kurz schauen, wie wir es abfangen.“',
            'Vermeide den Ton „von oben herab“: Wer sich selbst fehlbar zeigt, senkt die Scham und steigert sofort die Lernbereitschaft.',
          ],
        },
        highlights: [
          {
            quote:
              'Es ist viel leichter, sich eine Standpauke anzuhören, wenn das Gegenüber zuerst eigene Fehler einräumt. Niemand ist unfehlbar.',
            pageOrContext: 'S. 242 · Josephine Carnegie & Fürst von Bülow (Markierung)',
          },
          {
            quote:
              'Regel 3: Sprechen Sie über eigene Fehler, bevor Sie Ihr Gegenüber kritisieren.',
            pageOrContext: 'S. 244 · Regel 3 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch3-tf', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-4-keine-befehle',
      number: 25,
      title: 'Teil 4 · Kap. 4: Vermeiden Sie Befehle',
      subtitle: 'Führen: Menschen positiv beeinflussen · Fragen stellen statt Anweisungen erteilen (S. 245–247)',
      oneLiner:
        'Direkte Befehle verletzen den Stolz und erzeugen inneren Widerstand — kluge Fragen und Vorschläge dagegen wecken Kreativität und echte Eigenverantwortung.',
      bullets: [
        'Owen D. Young (RCA, S. 245 · markiert): Erteilte in seiner gesamten Karriere niemals einen direkten Befehl, sondern machte immer nur Vorschläge („Bitte erwägen Sie dieses“, „Meinen Sie, dass das funktionieren würde?“). Das rührt nicht an den Stolz und erzeugt Kooperationswille statt Widerstand.',
        'Dan Santarelli & die Falschparker-Schüler (S. 245–246): Statt anzubrüllen fragte er ruhig, wie man das Parkproblem lösen könne — der Schüler fuhr sofort freiwillig weg.',
        'Ian Macdonald in Johannesburg (S. 246–247): Bei einem unmöglich scheinenden Eilauftrag befahl er keine Überstunden, sondern fragte das Team: „Wie schaffen wir es, diesen Auftrag abzuwickeln?“ — das Team entwickelte selbst den Plan und lieferte pünktlich!',
        'Regel 4 (Teil 4): Stellen Sie Fragen, anstatt Anweisungen zu erteilen.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique'],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Befehl → Frage (Owen D. Young & Ian Macdonald)',
        visualizationHint:
          'Wähle oben „Dringender Zusatzauftrag“ und aktiviere Regel 4 („Frage statt Befehl“).',
        practicalApplication: {
          title: 'Owen D. Youngs Frage-Formeln für Führung & Zusammenarbeit',
          steps: [
            'Ersetze „Mach das so!“ durch „Was meinst du, würde das so funktionieren?“ oder „Könnten wir das einmal erwägen?“',
            'Bei knappen Deadlines (Ian Macdonald): Frage das Team nach seinem Lösungsvorschlag, statt einfach anzuordnen.',
            'Lass dem anderen Raum zur eigenen Korrektur — das rettet seinen Stolz und steigert die Kreativität enorm.',
          ],
        },
        highlights: [
          {
            quote:
              'Owen D. Young (RCA) machte immer nur Vorschläge, niemals direkte Aufträge: »Bitte erwägen Sie dieses« oder »Meinen Sie, dass das funktionieren würde?« — das rührt nicht an den Stolz und erzeugt Kooperationswille statt Widerstand.',
            pageOrContext: 'S. 245 · Owen D. Young (Markierung)',
          },
          {
            quote:
              'Ian Macdonald fragte statt Befehlen einfach: »Wie schaffen wir es, diesen Auftrag abzuwickeln?« — Regel 4: Stellen Sie Fragen, anstatt Anweisungen zu erteilen.',
            pageOrContext: 'S. 246–247 · Ian Macdonald & Regel 4 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch4-mc', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-5-gesicht-wahren',
      number: 26,
      title: 'Teil 4 · Kap. 5: Lassen Sie Ihr Gegenüber das Gesicht wahren',
      subtitle: 'Führen: Menschen positiv beeinflussen · Würde schützen selbst bei Trennungen (S. 248–250)',
      oneLiner:
        'Einen Menschen öffentlich bloßzustellen oder seiner Würde zu berauben erzeugt lebenslangen Groll — echte Führungskräfte wahren selbst bei Korrekturen oder Kündigungen das Gesicht des anderen.',
      bullets: [
        'Charles Steinmetz bei General Electric (S. 248): Als der geniale Ingenieur als Abteilungsleiter überfordert war, feuerte GE ihn nicht demütigend, sondern verlieh ihm den neuen Ehrentitel „Beratender Chefingenieur“ — Steinmetz blieb glücklich und genial.',
        'Wirtschaftsprüfer Marshall A. Granger (S. 248–249): Selbst bei einer notwendigen Kündigung würdigte er die Stärken des Mitarbeiters, half aktiv bei der Neuorientierung und entließ ihn mit erhobenem Kopf statt gebrochenem Stolz.',
        'Diplomat Dwight Morrow (S. 250 · markiert): Sein Geheimnis in Verhandlungen war, „für jede Seite herauszufinden, was aus ihrer Sicht das Richtige war … niemandem das Gefühl geben, im Unrecht zu sein.“',
        'Antoine de Saint-Exupéry (S. 250): „Jemanden in seiner Würde zu verletzen ist verbrecherisch“ → Regel 5 (Teil 4): Lassen Sie Ihr Gegenüber das Gesicht wahren.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique'],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Würde & Gesichtsschutz in heiklen Gesprächen',
        visualizationHint:
          'Aktiviere Regel 5 („Gesicht wahren“) im Führungs-Transformer und prüfe die Wirkung auf Würde & Kooperation.',
        practicalApplication: {
          title: 'Die 3 Gebote des Gesichtsschutzes (Steinmetz, Morrow & Saint-Exupéry)',
          steps: [
            'Kritisier niemals jemanden vor Dritten, vor Kunden oder im Gruppen-Chat — Kritik gehört immer unter vier Augen.',
            'Wenn jemand eine Rolle wechseln oder gehen muss (Steinmetz / Granger): Finde eine würdevolle Perspektive, die seine Stärken anerkennt.',
            'Hebe nach Dwight Morrow hervor, was an der Position des anderen nachvollziehbar war — gib niemandem das Gefühl, dumm oder „im Unrecht“ zu sein.',
          ],
        },
        highlights: [
          {
            quote:
              'Dwight Morrow: Für jede Seite herausfinden, was aus ihrer Sicht das Richtige war — und niemandem das Gefühl geben, im Unrecht zu sein.',
            pageOrContext: 'S. 250 · Dwight Morrow (Markierung)',
          },
          {
            quote:
              'Antoine de Saint-Exupéry: Jemanden in seiner Würde zu verletzen ist verbrecherisch. — Regel 5: Lassen Sie Ihr Gegenüber das Gesicht wahren.',
            pageOrContext: 'S. 250 · Saint-Exupéry & Regel 5 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch5-ar', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-6-erfolg-anspornen',
      number: 27,
      title: 'Teil 4 · Kap. 6: Wie man das Gegenüber zum Erfolg anspornt',
      subtitle: 'Führen: Menschen positiv beeinflussen · Präzises Mikro-Lob & Skinners Belohnungsgesetz (S. 251–255)',
      oneLiner:
        'Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf: Wer selbst den kleinsten Fortschritt präzise und ehrlich lobt, kann Menschen regelrecht transformieren.',
      bullets: [
        'Pete Barlow, Jess Lair & weltberühmte Lebenswenden (S. 251–253): Zirkustrainer Barlow lobte jedes kleinste Kunststück; Jess Lair nannte Lob „Sonnenlicht für die Seele“ — und einzelne Ermutigungen machten erst Charles Dickens, Enrico Caruso und H.G. Wells zu Weltstars!',
        'B.F. Skinner (S. 253 · markiert): „Bei Belohnung lernt ein Wesen besser als bei Bestrafung.“',
        'Keith Roper in seiner Druckerei (S. 253–254 · ausführlich markiert): Er lobte einen unmotivierten jungen Mitarbeiter nicht pauschal, sondern „erklärte genau, worin sich seine Arbeit von der anderer unterschied … sobald das Lob präzisiert wird, erscheint es ehrlicher — es ist wahres Lob und dient nicht nur dazu, andere zu manipulieren.“',
        'William James (S. 254–255 · markiert): Wir nutzen nur einen kleinen Teil unserer Fähigkeiten — „Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf“ → Regel 6 (Teil 4): Loben Sie jeden, auch den kleinsten Erfolg. Sprechen Sie tiefempfunden Beifall aus und sparen Sie nicht mit Lob.',
      ],
      relatedSystemIds: [
        'sys-leadership-tactful-critique',
        'sys-criticism-boomerang',
        'sys-appreciation-engine',
      ],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'System 10 im Kapitel: Alle 6 Führungsregeln + Keith Ropers präzises Mikro-Lob',
        visualizationHint:
          'Aktiviere alle 6 Regeln bis zu Regel 6 („Präzises Mikro-Lob“) für das vollständige Führungs-Meisterstück!',
        practicalApplication: {
          title: 'Keith Ropers Regel für echtes, transformierendes Lob (S. 254)',
          steps: [
            'Lobe sofort schon den allerersten kleinen Fortschritt (Skinner & Barlow) — warte nicht erst auf Perfektion.',
            'Präzisiere dein Lob nach Keith Roper: Nenne exakt, WAS besonders gut war und WARUM es einen Unterschied gemacht hat.',
            'Prüfe die Echtheit (S. 254): Die Regeln wirken nur aus ganzem Herzen — nie als schnelle Manipulations-Tricks.',
          ],
        },
        highlights: [
          {
            quote:
              'B.F. Skinner: Bei Belohnung lernt ein Wesen besser als bei Bestrafung.',
            pageOrContext: 'S. 253 · Lerntheorie in der Führung (Markierung)',
          },
          {
            quote:
              'Keith Roper legte besonderen Wert darauf, genau zu erklären, worin sich die Arbeit des jungen Mannes unterschied … sobald das Lob präzisiert wird, erscheint es uns ehrlicher — es ist wahres Lob und dient nicht nur dazu, andere zu manipulieren.',
            pageOrContext: 'S. 254 · Keith Roper (ausführlich markiert)',
          },
          {
            quote:
              'Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf. — Regel 6: Loben Sie jeden, auch den kleinsten Erfolg. Sprechen Sie tiefempfunden Beifall aus und sparen Sie nicht mit Lob.',
            pageOrContext: 'S. 255 · William James & Regel 6 (Markierung)',
          },
        ],
        quizIds: ['wfg-q-t4-ch6-mc', 'wfg-q-t4-sys10-connect'],
      },
    },
    {
      id: 'wfg-t4-ch-7-nomen-est-omen',
      number: 28,
      title: 'Teil 4 · Kap. 7: Nomen est omen',
      subtitle: 'Führen: Menschen positiv beeinflussen · Einen guten Ruf verleihen (S. 256–259)',
      oneLiner:
        'Wer ein negatives Etikett trägt, hat nichts mehr zu verlieren — wer dagegen einen hohen Ruf verliehen bekommt, unternimmt außerordentliche Anstrengungen, um deine Erwartungen nicht zu enttäuschen.',
      bullets: [
        'Negativ-Etiketten-Falle (S. 256 · markiert): „Ist der Ruf erst ruiniert, lebt es sich ganz ungeniert.“ Wer als „Störenfried“ abgestempelt ist, hat nichts mehr zu verlieren — stattdessen hat jeder Mensch mindestens eine bewundernswerte Qualität, die wir sichtbar machen können.',
        'Mrs. Ruth Hopkins & „Terror-Tommy“ (S. 256–257): Statt Vorwürfen begrüßte die Grundschullehrerin in Brooklyn den 9-jährigen Unruhestifter am ersten Schultag als „geborenen Anführer“, auf dessen Hilfe sie zählte — Tommy wollte diesen Ruf nicht enttäuschen!',
        'Exchange Buffet (26 Filialen · 50 Jahre, S. 257): Restaurantkette komplett ohne Rechnungen und ohne Kontrolle auf Vertrauensbasis — weil alle Gäste sichtbar als ehrlich behandelt werden, streben sie danach, diesem Ruf zu genügen.',
        'Henry Henke & Mechaniker Bill + Dr. Martin Fitzhugh & Reinigungsmann Martin (S. 258–259 · Shakespeare/Hamlet): Verleihe Menschen sichtbar die gewünschte Tugend (Bill: Erinnerung an seine eigenen hohen Ansprüche; Martin: wertschätzende Notiz + bezahlte Extra-Zeit → Schreibtisch glänzt wie ein Spiegel) → Regel 7: Zeigen Sie dem anderen, dass Sie ihn schätzen, dann wird die betreffende Person versuchen, Ihren Erwartungen gerecht zu werden.',
      ],
      relatedSystemIds: ['sys-leadership-tactful-critique', 'sys-motives-stage-challenge'],
      deepDive: {
        visualization: ReputationMirrorLab,
        visualizationTitle: 'System 10 im Kapitel: Der „Ruf-Spiegel“ (4 Buch-Fälle aus Kap. 7)',
        visualizationHint:
          'Klicke durch Terror-Tommy, Exchange Buffet, Mechaniker Bill & Reinigungsmann Martin und vergleiche Negativ-Etikett vs. Regel 7.',
        practicalApplication: {
          title: 'Regel 7 („Nomen est omen“) in Führung & Alltag anwenden',
          steps: [
            'Streiche abwertende Etiketten („Chaot“, „unzuverlässig“, „Störenfried“) komplett — sie zerstören jede Motivation (S. 256).',
            'Benenne vor einer Korrektur aktiv den guten Ruf & die bisherigen Stärken der Person (wie Henry Henke bei Mechaniker Bill: „Das entspricht nicht deinen eigenen hohen Ansprüchen“).',
            'Sprich die gewünschte Tugend klar als Erwartung & Vertrauen aus (wie Mrs. Hopkins & Dr. Fitzhugh) — Menschen wachsen fast immer in die hoch gelegte Latte hinein!',
          ],
        },
        highlights: [
          {
            quote:
              '»Ist der Ruf erst ruiniert, lebt es sich ganz ungeniert.« … Wenn man bereits einen schlechten Ruf hat, hat man nichts mehr zu verlieren.',
            pageOrContext: 'S. 256 · Gefahr negativer Etiketten (Markierung)',
          },
          {
            quote:
              'Jeder Mensch hat mindestens eine solche Qualität, die andere respektieren oder sogar bewundern. Warum gibt man der anderen Person nicht die Chance, ihre Stärken zu beweisen anstatt wie meist die negativen Aspekte hervorzuheben?',
            pageOrContext: 'S. 256 · Stärken statt Schwächen betonen (Markierung)',
          },
          {
            quote:
              'Dabei darf man ruhig äußern, dass man dem Gegenüber diese Tugend zutraut. Verleihen Sie ihm diesen Ruf, und die betreffende Person wird außerordentliche Anstrengungen unternehmen, Ihre Erwartungen zu erfüllen und Sie nicht enttäuschen.',
            pageOrContext: 'S. 258–259 · Shakespeares Hamlet & Erwartungs-Effekt (Markierung)',
          },
          {
            quote:
              'Regel 7: Zeigen Sie dem anderen, dass Sie ihn schätzen, dann wird die betreffende Person versuchen, Ihren Erwartungen gerecht zu werden.',
            pageOrContext: 'S. 259 · Regel 7 (Teil Vier · Markierung)',
          },
        ],
        quizIds: [
          'wfg-q-t4-ch7-mc',
          'wfg-q-t4-ch7-fill',
          'wfg-q-t4-ch7-tf',
          'wfg-q-t4-ch7-slider',
          'wfg-q-t4-ch7-connect',
        ],
      },
    },
  ],
  systems: [
    {
      id: 'sys-criticism-boomerang',
      badge: 'SYSTEM 01',
      title: 'Der Kritik-Bumerang & Psychologische Sicherheit',
      tagline: 'Warum Kritik Widerstand & Ehrgeiz-Tod erzeugt — und Lob Höchstleistung weckt',
      chapterNumbers: [1, 2, 27],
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
        {
          chapterNumber: 27,
          chapterTitle: 'Teil 4 · Kap. 6: Zum Erfolg anspornen — Regel 6',
          contribution:
            'B.F. Skinners Belohnungsgesetz, Keith Ropers präzises Lob in der Druckerei & William James („Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf“).',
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
      chapterNumbers: [1, 3, 7, 10, 17, 18],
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
        {
          chapterNumber: 10,
          chapterTitle: 'Teil 3 · Kap. 1: Streit vermeiden',
          contribution:
            '9-Punkte-Deeskalations-Checkliste aus „Economic Press“ (S. 151–152) & Franklins Warnung vor dem hohlen Sieg.',
        },
        {
          chapterNumber: 17,
          chapterTitle: 'Teil 3 · Kap. 8: Die Zauberformel',
          contribution:
            'Kenneth M. Goodes Perspektiv-Formel & Harvard-Dekan Donhams 2-Stunden-Vorbereitung aus Sicht des anderen.',
        },
        {
          chapterNumber: 18,
          chapterTitle: 'Teil 3 · Kap. 9: Zeigen Sie Verständnis',
          contribution:
            'Carnegies Zauberspruch („Ich kann es Ihnen kein bisschen verdenken …“), Alcott-Hörerin, Tafts Schubladenbrief & Opernstar Schaljapin.',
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
      chapterNumbers: [2, 3, 4, 6, 7, 9, 21, 27],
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
        {
          chapterNumber: 9,
          chapterTitle: 'Teil 2 · Kap. 6: Sympathien auf den ersten Blick',
          contribution:
            'Goldene Regel über alle Weltreligionen, Alltags-Höflichkeiten als Schmieröl, George Eastmans englische Eiche & Disraeli.',
        },
        {
          chapterNumber: 21,
          chapterTitle: 'Teil 3 · Kap. 12: Die Herausforderung',
          contribution:
            'Gesunder Wettbewerb (Schwabs Kreide-„6“ & Herzberg) befriedigt das tiefe Bedürfnis, wichtig zu sein und sich selbst zu übertreffen.',
        },
        {
          chapterNumber: 27,
          chapterTitle: 'Teil 4 · Kap. 6: Zum Erfolg anspornen',
          contribution:
            'Keith Ropers präzises Lob statt hohler Schmeichelei + Dickens, Caruso & H.G. Wells als Beweis lebensverändernder Ermutigung.',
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
      chapterNumbers: [3, 8],
      chapterContributions: [
        {
          chapterNumber: 3,
          chapterTitle: 'Der Köder muss dem Fisch schmecken — Regel 3',
          contribution:
            'Erdbeeren vs. Würmer, Overstreet, Stopp-Frage (S. 67), Win-Win ohne Manipulation, Hotel-Ballsaal, Vermylen-Brief, Barbara Anderson (11/12) & Shell-Tankstelle.',
        },
        {
          chapterNumber: 8,
          chapterTitle: 'Teil 2 · Kap. 5: Interesse wecken — Regel 5',
          contribution:
            'Über die Interessen des Gegenübers sprechen (Roosevelt, Chalifs 1-Mio.-$-Scheck, Duvernoys Hotel Greeters & Harrimans Win-Win).',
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
      chapterNumbers: [4, 6, 7, 8, 15],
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
        {
          chapterNumber: 8,
          chapterTitle: 'Teil 2 · Kap. 5: Interesse wecken',
          contribution:
            'Roosevelts nächtliche Gäste-Vorbereitung, Chalifs 1-Mio.-$-Scheck-Story & Duvernoys „Hotel Greeters“-Vertrag.',
        },
        {
          chapterNumber: 15,
          chapterTitle: 'Teil 3 · Kap. 6: Geschickt mit Beschwerden umgehen',
          contribution:
            'G.B.R. mit Kehlkopfentzündung (1,5-Mio.-$-Auftrag), Mrs. Druckenbrods Hühner & La Rochefoucauld: Nie unterbrechen, Gegenüber reden lassen.',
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
    {
      id: 'sys-conflict-disarm',
      badge: 'SYSTEM 07',
      title: 'Streit-Immunsystem & Diplomatisches Entwaffnen',
      tagline: 'Wie du Auseinandersetzungen vermeidest, Ego-Blockaden auflöst & mit Sanftmut gewinnst',
      chapterNumbers: [10, 11, 12, 13],
      chapterContributions: [
        {
          chapterNumber: 10,
          chapterTitle: 'Teil 3 · Kap. 1: Ein Streit lässt sich nicht gewinnen',
          contribution:
            'Franklins hohler Sieg, „gegen seinen Willen überzeugt“ & die komplett markierte 9-Punkte-Deeskalations-Checkliste (Economic Press, S. 151–152).',
        },
        {
          chapterNumber: 11,
          chapterTitle: 'Teil 3 · Kap. 2: Nie „Das ist falsch“ sagen',
          contribution:
            'Carnegies Weiße Magie („Vielleicht liege ich falsch …“), James Harvey Robinson, Carl Rogers & Franklins Verbot dogmatischer Wörter.',
        },
        {
          chapterNumber: 12,
          chapterTitle: 'Teil 3 · Kap. 3: Irrtum sofort & vehement zugeben',
          contribution:
            'Hund Rex & Polizist (Großherzigkeit statt Anzeige) sowie Werbegrafiker Warren (nimmt dem Kritiker den Wind aus den Segeln).',
        },
        {
          chapterNumber: 13,
          chapterTitle: 'Teil 3 · Kap. 4: Mit Freundlichkeit ans Ziel',
          contribution:
            'Woodrow Wilsons geballte Fäuste, Lincolns Tropfen Honig, Robert F. Blacks Streik-Wende (Baseball/Bowling) & Äsops Fabel Sonne vs. Wind.',
        },
      ],
      oneLiner:
        'Vier Regeln bilden Carnegies Schutzschild gegen eskalierende Debatten: Streit meiden (9-Punkte-Plan), nie „Das ist falsch“ sagen (Weiße Magie), eigene Irrtümer sofort zugeben (Rex) und mit Freundlichkeit statt Gewalt vorgehen (Sonne vs. Wind).',
      bullets: [
        '9-Punkte-Notfallplan (S. 151–152): Spontaner Reaktion misstrauen, zuerst zuhören, Übereinstimmungen suchen, Irrtum zugeben, eingehende Prüfung versprechen & Bedenkzeit nehmen.',
        'Weiße Magie (S. 155 & 160): Dogmatische Wörter („zweifelsohne“) streichen → „Vielleicht liege ich falsch. Schauen wir uns die Tatsachen an.“',
        'Sofortige Selbstkritik (S. 166–170): Wer eigene Fehler vehement einräumt, zwingt den anderen psychologisch in Großherzigkeit.',
        'Sonne vs. Wind (S. 174–180): Ein Tropfen Honig fängt mehr Fliegen als ein Eimer Galle — Sanftmut schlägt Zorn.',
      ],
      deepDive: {
        visualization: ConflictDeescalationWhiteMagicLab,
        visualizationTitle: 'Der 9-Punkte-Deeskalations- & „Weiße-Magie“-Konfliktlöser',
        visualizationHint:
          'Nutze beide Tabs: Checkliste von 96 °C auf 18 °C abkühlen + Weiße Magie, Rex, Warren & Sonne vs. Wind testen.',
        practicalApplication: {
          title: 'Das 4-Stufen-Streit-Immunsystem im Alltag',
          steps: [
            'Spürst du Streit-Hitze? Aktiviere sofort die 9-Punkte-Checkliste (erst zuhören, Übereinstimmungen nennen, Bedenkzeit nehmen).',
            'Ersetze jedes „Das stimmt nicht!“ durch Weiße Magie („Zurzeit stellt es sich mir so dar — schauen wir uns die Fakten an“).',
            'Bei eigenem Fehler: sofort & klar einräumen (Rex/Warren), statt dich herauszureden.',
            'Starte heikle Gespräche immer wie die Sonne statt wie der Sturmwind — mit Wärme und Freundlichkeit.',
          ],
        },
        highlights: [
          {
            quote:
              'Ein Mensch, der überzeugt wird gegen seinen Willen, bleibt seiner Meinung treu im Stillen.',
            pageOrContext: 'Teil 3 · Kap. 1 · S. 147',
          },
          {
            quote:
              '»Vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns die Tatsachen an.« — In diesem Satz steckt Weiße Magie.',
            pageOrContext: 'Teil 3 · Kap. 2 · S. 155',
          },
          {
            quote:
              'Sanftmut und Freundlichkeit sind immer mächtiger als Wut und Stärke (Äsops Sonne vs. Wind).',
            pageOrContext: 'Teil 3 · Kap. 4 · S. 179–180',
          },
        ],
        quizIds: [
          'wfg-q-t3-ch1-mc',
          'wfg-q-t3-ch2-fill',
          'wfg-q-t3-ch3-ar',
          'wfg-q-t3-ch4-mc',
          'wfg-q-t3-sys7-connect',
        ],
      },
    },
    {
      id: 'sys-persuasion-yes-empathy',
      badge: 'SYSTEM 08',
      title: 'Psychologie der Überzeugung: Ja-Kette, Ideen-Eigentum & Verständnis',
      tagline: 'Wie Menschen sich selbst überzeugen — durch „Ja, ja“, Zuhören, Mitgestalten & Mitgefühl',
      chapterNumbers: [14, 15, 16, 17, 18],
      chapterContributions: [
        {
          chapterNumber: 14,
          chapterTitle: 'Teil 3 · Kap. 5: Sofort Zustimmung bekommen',
          contribution:
            'Harry Overstreets Billardkugel-Prinzip („Nein“ blockiert den ganzen Organismus) & Sokratische „Ja, ja“-Kette (Westinghouse 47 °C, Bankkonto).',
        },
        {
          chapterNumber: 15,
          chapterTitle: 'Teil 3 · Kap. 6: Gegenüber reden lassen',
          contribution:
            'G.B.R. mit Kehlkopfentzündung (1,5-Mio.-$-Auftrag), Mrs. Druckenbrods Hühner („Menschen müssen selbst kaufen“) & La Rochefoucauld.',
        },
        {
          chapterNumber: 16,
          chapterTitle: 'Teil 3 · Kap. 7: Eigene Idee des Gegenübers',
          contribution:
            'Eugene Wessons unfertige Skizzen, Colonel Edward M. House bei Präsident Wilson & Laotses Bescheidenheit.',
        },
        {
          chapterNumber: 17,
          chapterTitle: 'Teil 3 · Kap. 8: Die Zauberformel (Perspektivwechsel)',
          contribution:
            'Kenneth M. Goodes Erfolgsformel & Harvard-Dekan Donhams 2-Stunden-Vorbereitung aus den Augen des Gegenübers.',
        },
        {
          chapterNumber: 18,
          chapterTitle: 'Teil 3 · Kap. 9: Verständnis & Mitgefühl',
          contribution:
            'Carnegies Zauberspruch (S. 207), Alcott-Hörerin, Opernstar Schaljapin (Sol Hurok) & Dr. Arthur I. Gates.',
        },
      ],
      oneLiner:
        'Echte Überzeugung drückt niemandem Argumente auf: Sie startet mit unstrittigen „Ja“-Fragen, lässt den anderen 70 % reden, macht ihn zum Co-Autor der Idee und begegnet seinen Gefühlen mit echtem Verständnis.',
      bullets: [
        'Sokratische Ja-Kette (Kap. 5): Erst gemeinsame Ziele & leichte „Ja“-Antworten sammeln, bevor ein heikler Punkt kommt.',
        'Reden lassen statt überreden (Kap. 6): Wer nicht unterbricht und klug fragt, lässt Kunden & Partner sich selbst überzeugen.',
        'Ideen-Eigentum (Kap. 7): Unfertige Skizzen (Wesson) & sanfte Impulse (Colonel House) machen dein Gegenüber zum begeisterten Eigentümer der Lösung.',
        'Zauberformel & Zauberspruch (Kap. 8–9): Erst wohlwollend die fremde Perspektive einnehmen (Goode/Donham) und dann mit dem Zauberspruch (S. 207) echtes Mitgefühl zeigen.',
      ],
      deepDive: {
        visualization: YesChainAndOwnershipLab,
        visualizationTitle: 'Die Sokratische „Ja-Kette“ & Ideen-Eigentum-Werkstatt',
        visualizationHint:
          'Teste beide Tabs: Billardkugel-Simulator („Nein“ vs. „Ja, ja“) sowie Wessons Skizzen & Carnegies Zauberspruch.',
        practicalApplication: {
          title: 'Das 5-Schritt-Überzeugungs-Playbook (Teil 3 · Kap. 5–9)',
          steps: [
            'Geh vorab 5 Minuten in den Schuhen deines Gegenübers (Donham & Goode).',
            'Starte mit 2–3 unstrittigen „Ja“-Fragen rund um euer gemeinsames Ziel (Sokratische Methode).',
            'Halte dich zurück, unterbrich niemals und lass dein Gegenüber seine Sicht voll aussprechen.',
            'Bei Ärger oder Sorgen: Nutze ehrlich den Zauberspruch („Ich kann es Ihnen kein bisschen verdenken …“).',
            'Lade den anderen mit unfertigen Skizzen oder offenen Fragen ein, die Lösung selbst mitzugestalten.',
          ],
        },
        highlights: [
          {
            quote:
              'Menschen lassen sich nicht kaufen — sie müssen selbst kaufen.',
            pageOrContext: 'Teil 3 · Kap. 6 · S. 191–192',
          },
          {
            quote:
              'Niemand mag das Gefühl, überredet zu werden. Man möchte nach eigenen Wünschen, Bedürfnissen und Gedanken befragt werden.',
            pageOrContext: 'Teil 3 · Kap. 7 · S. 196–197 (Eugene Wesson)',
          },
          {
            quote:
              'Ich kann es Ihnen kein bisschen verdenken, dass Sie dieser Meinung sind. Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.',
            pageOrContext: 'Teil 3 · Kap. 9 · S. 207 (Carnegies Zauberspruch)',
          },
        ],
        quizIds: [
          'wfg-q-t3-ch5-mc',
          'wfg-q-t3-ch6-mc',
          'wfg-q-t3-ch7-mc',
          'wfg-q-t3-ch8-fill',
          'wfg-q-t3-ch9-ar',
          'wfg-q-t3-sys8-connect',
        ],
      },
    },
    {
      id: 'sys-motives-stage-challenge',
      badge: 'SYSTEM 09',
      title: 'Wirkung & Antrieb: Edlere Motive, Inszenierung & Wettbewerb',
      tagline: 'Wie Fairness-Appelle, lebendige Bühnenbilder & sportlicher Ehrgeiz Berge versetzen',
      chapterNumbers: [19, 20, 21, 28],
      chapterContributions: [
        {
          chapterNumber: 19,
          chapterTitle: 'Teil 3 · Kap. 10: Appell an das bessere Ich',
          contribution:
            'J.P. Morgans 2 Motive, Hamilton Farrells „Menschen oder Affen“ & James L. Thomas’ 5-Schritte-Autohaus-Methode (5/6 zahlen voll, 6/6 kaufen Neuwagen).',
        },
        {
          chapterNumber: 20,
          chapterTitle: 'Teil 3 · Kap. 11: Ideen inszenieren',
          contribution:
            '„One Day“ (307-Seiten-Buch), 2 lebende Ratten (5× Umsatz), Jim Yeamans’ klirrende Münzen & Boyntons 32 Hautcreme-Dosen mit Umfrage-Stickern.',
        },
        {
          chapterNumber: 21,
          chapterTitle: 'Teil 3 · Kap. 12: Die Herausforderung als letztes Mittel',
          contribution:
            'Charles Schwabs Kreide-„6 → 7 → 10“ im Stahlwerk, Al Smith & Sing Sing (Lawes) sowie Frederick Herzbergs Arbeitsmotivation.',
        },
        {
          chapterNumber: 28,
          chapterTitle: 'Teil 4 · Kap. 7: Nomen est omen — Regel 7',
          contribution:
            'Das „Exchange Buffet“ (26 Filialen, 50 Jahre komplett ohne Rechnungen) beweist parallel zur Autohaus-Methode: Wer Menschen sichtbar für ehrlich hält, weckt ihre Fairness.',
        },
      ],
      oneLiner:
        'Wenn bloße Sachargumente abprallen, zünden drei Hochleistungs-Hebel: an das edlere Selbstbild appellieren (Autohaus 5/6), Fakten sinnlich inszenieren (32 Dosen) und fairen Wettbewerb wecken (Schwabs Kreide-„6“).',
      bullets: [
        'Edlere Motive (Kap. 10): Behandle selbst schwierige Verhandlungspartner sichtbar als ehrlich und fair — fast alle wollen diesem positiven Bild gerecht werden.',
        'Dramatische Inszenierung (Kap. 11): Trockene Wahrheit langweilt; lebendige Bilder, Objekte und kleine Aktionen (Münzen, 32 Dosen) überzeugen binnen Sekunden.',
        'Herausforderung & Wettbewerb (Kap. 12): Die Chance, sich selbst zu übertreffen (Schwabs Kreide-„6 → 7 → 10“), weckt Ehrgeiz ganz ohne Druck oder Kritik.',
      ],
      deepDive: {
        visualization: DramatizationAndChallengeLab,
        visualizationTitle: 'Die „Inszenierung & Kreide-6“-Motivations-Bühne',
        visualizationHint:
          'Vergleiche oben trockene Fakten vs. Inszenierung/Autohaus und klicke unten durch Schwabs Kreide-Tafel (6 → 7 → 10).',
        practicalApplication: {
          title: 'Die 3 Wirkungs-Booster für Verhandlung, Pitch & Team-Energie',
          steps: [
            'Bei strittigen Fragen: Appelliere an Fairness und Integrität statt zu drohen (Autohaus-Methode).',
            'Bei Präsentationen: Überlege dir 1 konkretes Anschauungs-Objekt oder sichtbares Experiment (Boynton/Yeamans).',
            'Bei trägen Routinen: Setze eine faire, sichtbare Bestmarke oder sportliche Team-Challenge (Schwabs Kreidezahl).',
          ],
        },
        highlights: [
          {
            quote:
              'Personen, die mogeln wollen, bleiben meist fair, wenn man ihnen das Gefühl gibt, sie für ehrlich, aufrichtig und fair zu halten.',
            pageOrContext: 'Teil 3 · Kap. 10 · S. 218–220 (James L. Thomas)',
          },
          {
            quote:
              'Fakten müssen lebendig, interessant und dramatisch aufbereitet werden.',
            pageOrContext: 'Teil 3 · Kap. 11 · S. 221',
          },
          {
            quote:
              'Jeder erfolgreiche Mensch schätzt den Wettbewerb — er befriedigt das Bedürfnis, wichtig zu sein.',
            pageOrContext: 'Teil 3 · Kap. 12 · S. 229',
          },
        ],
        quizIds: [
          'wfg-q-t3-ch10-mc',
          'wfg-q-t3-ch11-mc',
          'wfg-q-t3-ch11-slider',
          'wfg-q-t3-ch12-slider',
          'wfg-q-t3-sys9-connect',
        ],
      },
    },
    {
      id: 'sys-leadership-tactful-critique',
      badge: 'SYSTEM 10',
      title: 'Souveräne Führung & Taktvolle Kritik ohne Groll',
      tagline: 'Die Führungsregeln aus Teil 4: Wie Korrektur, Gesichtsschutz & ein hoher Ruf motivieren',
      chapterNumbers: [22, 23, 24, 25, 26, 27, 28],
      chapterContributions: [
        {
          chapterNumber: 22,
          chapterTitle: 'Teil 4 · Kap. 1: Erst ehrliches Lob',
          contribution:
            'Zahnärztin-Betäubungs-Prinzip, Lincolns Brief an General Hooker & McKinleys taktvolle Wahlkampfrede.',
        },
        {
          chapterNumber: 23,
          chapterTitle: 'Teil 4 · Kap. 2: Indirekt kritisieren & „Aber“-Killer',
          contribution:
            'Das toxische Wort „Aber“ durch „Und“ ersetzen, Charles Schwabs Zigarren-Trick & John Wanamakers stilles Vorbild.',
        },
        {
          chapterNumber: 24,
          chapterTitle: 'Teil 4 · Kap. 3: Eigene Fehler zuerst nennen',
          contribution:
            'Nichte Josephine Carnegie & Fürst Bernhard von Bülow bei Kaiser Wilhelm II. („Niemand ist unfehlbar“).',
        },
        {
          chapterNumber: 25,
          chapterTitle: 'Teil 4 · Kap. 4: Fragen statt Befehle',
          contribution:
            'Owen D. Young (RCA: nur Vorschläge) & Ian Macdonald in Johannesburg („Wie schaffen wir es …?“).',
        },
        {
          chapterNumber: 26,
          chapterTitle: 'Teil 4 · Kap. 5: Gesicht wahren',
          contribution:
            'Charles Steinmetz’ neuer Titel bei GE, Marshall A. Grangers würdevolle Trennung, Dwight Morrow & Saint-Exupéry.',
        },
        {
          chapterNumber: 27,
          chapterTitle: 'Teil 4 · Kap. 6: Kleinsten Erfolg präzise loben',
          contribution:
            'B.F. Skinners Belohnungsgesetz, Keith Ropers präzises Druckerei-Lob, Dickens/Caruso/Wells & William James.',
        },
        {
          chapterNumber: 28,
          chapterTitle: 'Teil 4 · Kap. 7: Nomen est omen — Regel 7',
          contribution:
            'Einen hohen Ruf verleihen statt negativ zu etikettieren: Mrs. Hopkins & „Terror-Tommy“, Exchange Buffet, Mechaniker Bill & Reinigungsmann Martin.',
        },
      ],
      oneLiner:
        'Starke Führungskräfte verändern Menschen ohne Verletzung und Groll: Sie starten mit echtem Lob, streichen „Aber“, räumen eigene Fehler ein, fragen statt zu befehlen, schützen die Würde und loben jeden noch so kleinen Fortschritt präzise.',
      bullets: [
        'Zahnärztin + „Aber“-Killer (Kap. 1–2): Erst konkret loben, dann „Und“ statt „Aber“ nutzen und Fehler möglichst indirekt andeuten (Schwabs Zigarren).',
        'Augenhöhe & Kooperation (Kap. 3–4): Eigene Fehler zuerst nennen (Josephine/Bülow) und mit Fragen statt Befehlen führen (Owen D. Young, Ian Macdonald).',
        'Würde-Schutz (Kap. 5): Niemanden bloßstellen — selbst bei Umbesetzungen oder Trennungen das Gesicht wahren (Steinmetz, Dwight Morrow, Saint-Exupéry).',
        'Wachstums-Turbo (Kap. 6): Präzises Mikro-Lob nach Keith Roper & B.F. Skinner lässt Fähigkeiten aufblühen statt unter Kritik verkümmern.',
      ],
      deepDive: {
        visualization: LeadershipCritiqueTransformerLab,
        visualizationTitle: 'Wildcard · Der „Aber“-Killer & Führungs-Kritik-Transformer',
        visualizationHint:
          'Schalte alle 6 Führungsregeln einzeln zu und beobachte, wie aus einem harschen Befehl motivierende Führung wird!',
        extraVisualizations: [
          {
            title: 'Der „Ruf-Spiegel“ — Regel 7: Nomen est omen (Kap. 7 · S. 256–259)',
            hint: 'Vergleiche Negativ-Etikett vs. hohen Ruf bei Terror-Tommy, Exchange Buffet, Bill & Martin.',
            component: ReputationMirrorLab,
          },
        ],
        practicalApplication: {
          title: 'Die 6-Punkte-Checkliste vor jedem schwierigen Feedback-Gespräch',
          steps: [
            '1. Unter vier Augen sprechen (Gesichtsschutz) und mit einer ehrlichen, konkreten Stärke beginnen (Zahnärztin).',
            '2. Kein „Aber“! Mit „Und“ überleiten und wenn möglich kurz einen eigenen früheren Fehler teilen.',
            '3. Keinen Befehl erteilen — stattdessen eine kooperative Frage stellen („Was meinst du, wie lösen wir …?“).',
            '4. Sobald sich auch nur eine Kleinigkeit bessert: Sofort und nach Keith Roper ganz präzise loben!',
          ],
        },
        highlights: [
          {
            quote:
              'Sobald ein »Aber« auftaucht, erweist sich ein Lob als bloßes Vorgeplänkel und verdirbt das Kompliment.',
            pageOrContext: 'Teil 4 · Kap. 2 · S. 238–239',
          },
          {
            quote:
              'Owen D. Young machte immer nur Vorschläge, niemals Aufträge — das rührt nicht an den Stolz und erzeugt Kooperationswille statt Widerstand.',
            pageOrContext: 'Teil 4 · Kap. 4 · S. 245',
          },
          {
            quote:
              'Sobald das Lob präzisiert wird, erscheint es uns ehrlicher — Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf.',
            pageOrContext: 'Teil 4 · Kap. 6 · S. 254–255 (Keith Roper & William James)',
          },
        ],
        quizIds: [
          'wfg-q-t4-ch1-mc',
          'wfg-q-t4-ch2-fill',
          'wfg-q-t4-ch3-tf',
          'wfg-q-t4-ch4-mc',
          'wfg-q-t4-ch5-ar',
          'wfg-q-t4-ch6-mc',
          'wfg-q-t4-ch7-mc',
          'wfg-q-t4-ch7-connect',
          'wfg-q-t4-sys10-connect',
        ],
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
    {
      id: 'wfg-q-t2-ch5-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-5-interessen',
      systemId: 'sys-sympathy-magnet',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 2 · Kap. 5 (S. 126–130)',
      prompt:
        'Wie gelang es Bäckerei-Vertreter Henry G. Duvernoy nach vier Jahren vergeblicher Versuche endlich, den Backwaren-Vertrag eines großen Hotels zu gewinnen?',
      options: [
        {
          id: 'a',
          label: 'Er unterbot die Preise der Konkurrenz um 30 %',
          sublabel: 'Reiner Preisdruck',
        },
        {
          id: 'b',
          label: 'Er recherchierte die Leidenschaft des Managers („Hotel Greeters“) und sprach begeistert darüber',
          sublabel: 'Regel 5 · Interessen des Gegenübers',
        },
        {
          id: 'c',
          label: 'Er schickte jeden Morgen kostenlose Kuchenproben an die Rezeption',
          sublabel: 'Ungefragte Proben',
        },
        {
          id: 'd',
          label: 'Er beschwerte sich beim Hotel-Eigentümer über den Einkäufer',
          sublabel: 'Druck von oben',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Wie Theodore Roosevelt (nächtliche Gäste-Vorbereitung) und Edward L. Chalif (1-Mio.-$-Scheck) sprach Duvernoy zuerst über das Herzens-Thema seines Gegenübers — kurz darauf rief der Manager selbst wegen des Vertrags an!',
    },
    {
      id: 'wfg-q-t2-ch6-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-6-sympathie-wichtig',
      systemId: 'sys-appreciation-engine',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 2 · Kap. 6 (S. 135 & 140–142)',
      prompt: 'Prüfe diese Aussage zu Teil 2 · Kapitel 6:',
      statement:
        'James Adamson gewann bei Kodak-Gründer George Eastman einen 90.000-Dollar-Auftrag, weil er statt sofort sein Produkt zu pitchen erst aufrichtig Eastmans Liebe zu englischer Eiche und Holzarbeiten würdigte.',
      isTrue: true,
      explanation:
        'Fakt! Adamson nutzte Regel 6 („Sorgen Sie dafür, dass Ihr Gegenüber sich wichtig fühlt, und seien Sie dabei aufrichtig“) — genau wie die Goldene Regel und kleine Alltags-Höflichkeiten als Schmieröl.',
    },
    {
      id: 'wfg-q-t2-ch6-fill',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t2-ch-6-sympathie-wichtig',
      systemId: 'sys-appreciation-engine',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Vervollständige William James’ markierten Kernsatz (Teil 2 · Kap. 6, S. 133):',
      sentenceBefore: 'Das grundlegendste Prinzip des menschlichen Wesens ist die Sehnsucht nach',
      sentenceAfter: '.',
      canonicalAnswer: 'Wertschätzung',
      acceptedAnswers: ['Wertschätzung', 'Wertschaetzung', 'Anerkennung'],
      wordBank: ['Wertschätzung', 'Reichtum', 'Kontrolle', 'Bequemlichkeit'],
      placeholder: 'Gesuchtes Wort …',
      explanation:
        'William James nannte die Sehnsucht nach Wertschätzung das grundlegendste Prinzip des menschlichen Wesens — darauf beruht Regel 6 von Teil Zwei.',
    },
    {
      id: 'wfg-q-t3-ch1-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-1-streit',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 1 (S. 151–152)',
      prompt:
        'Welcher Schritt gehört NICHT zur 9-Punkte-Deeskalations-Checkliste aus „Economic Press“ (S. 151–152)?',
      options: [
        {
          id: 'a',
          label: 'Der eigenen ersten spontanen Reaktion misstrauen',
          sublabel: 'Ego-Reflex stoppen',
        },
        {
          id: 'b',
          label: 'Zuerst komplett zuhören und Übereinstimmungen suchen',
          sublabel: 'Verbindung vor Trennung',
        },
        {
          id: 'c',
          label: 'Sofort klarstellen, in welchen Punkten das Gegenüber sachlich falsch liegt',
          sublabel: 'Direkter Gegenbeweis',
        },
        {
          id: 'd',
          label: 'Nicht sofort reagieren, Bedenkzeit nehmen und eigene Irrtümer ehrlich zugeben',
          sublabel: 'Souveräne Ruhe',
        },
      ],
      correctOptionId: 'c',
      explanation:
        'Sofortiges Korrigieren löst Abwehr und Streit aus! Die 9-Punkte-Checkliste rät stattdessen zu Zuhören, Übereinstimmungen, ehrlicher Selbstprüfung, Dank für das Interesse und Bedenkzeit.',
    },
    {
      id: 'wfg-q-t3-ch1-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-1-streit',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 3 · Kap. 1 (S. 147–149)',
      prompt: 'Fakt oder Mythos nach Dale Carnegie & Benjamin Franklin?',
      statement:
        'Wer eine hitzige Debatte mit scharfer Logik gewinnt, gewinnt damit automatisch auch das langfristige Wohlwollen und die innere Überzeugung seines Gegenübers.',
      isTrue: false,
      explanation:
        'Mythos! Benjamin Franklin warnte vor dem „hohlen Sieg“ ohne Wohlwollen, und Carnegie zitiert: „Ein Mensch, der überzeugt wird gegen seinen Willen, bleibt seiner Meinung treu im Stillen.“',
    },
    {
      id: 'wfg-q-t3-ch2-fill',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-2-nicht-falsch',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Ergänze Carnegies „Weiße Magie“-Satz gegen Rechthaberei (Teil 3 · Kap. 2, S. 155):',
      sentenceBefore: '„Vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns die',
      sentenceAfter: 'an.“',
      canonicalAnswer: 'Tatsachen',
      acceptedAnswers: ['Tatsachen', 'Fakten'],
      wordBank: ['Tatsachen', 'Vorwürfe', 'Meinungen', 'Fehler'],
      placeholder: 'Ein Wort …',
      explanation:
        '„Vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns die Tatsachen an.“ — Gegen diese demütige Haltung kann niemand kämpfen!',
    },
    {
      id: 'wfg-q-t3-ch2-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-2-nicht-falsch',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 2 (S. 160)',
      prompt:
        'Welche Wörter verbot sich Benjamin Franklin bewusst, um nicht dogmatisch und rechthaberisch zu wirken?',
      options: [
        {
          id: 'a',
          label: '„vielleicht“ und „möglicherweise“',
          sublabel: 'Vorsichtige Wörter',
        },
        {
          id: 'b',
          label: '„sicherlich“ und „zweifelsohne“',
          sublabel: 'Dogmatische Wörter → stattdessen „zurzeit stellt es sich mir so dar“',
        },
        {
          id: 'c',
          label: '„danke“ und „bitte“',
          sublabel: 'Höflichkeitsformeln',
        },
        {
          id: 'd',
          label: '„wir“ und „gemeinsam“',
          sublabel: 'Team-Sprache',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Franklin strich dogmatische Ausdrücke wie „sicherlich“ oder „zweifelsohne“ und nutzte stattdessen „zurzeit stellt es sich mir so dar“ — so blieb jeder Gesprächspartner offen.',
    },
    {
      id: 'wfg-q-t3-ch3-ar',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-3-irrtum-zugeben',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Warum kam Dale Carnegie im Forest Park mit seinem unangeleinten Hund Rex ohne Anzeige davon — und wie nutzte Werbegrafiker Ferdinand E. Warren denselben Trick?',
      scenario:
        'Du hast bei einem Projekt oder gegenüber einer strengen Person einen klaren Fehler gemacht und wirst gleich zur Rede gestellt.',
      hint: 'Denke an Regel 3 (Teil 3 · S. 166–170): Was passiert mit dem Bedürfnis nach Wichtigkeit des Kritikers, wenn du dich selbst schärfer verurteilst?',
      answerSummary:
        'Carnegie gab seinen Fehler sofort und vehement ohne jede Ausrede zu. Weil er sich selbst bereits verurteilte, konnte der Polizist seine Wichtigkeit nur noch durch Großherzigkeit zeigen. Genauso nahm Grafiker Warren seinem strengen Art Director durch sofortige Selbstkritik den Wind aus den Segeln.',
      keyPoints: [
        'Regel 3 (Teil 3): Wenn Sie sich irren, geben Sie es umgehend und vehement zu.',
        'Hund Rex & Polizist (S. 166–167): Durch eigene Selbstkritik bleibt dem Gegenüber für sein Geltungsbedürfnis nur noch Großherzigkeit.',
        'Ferdinand E. Warren (S. 168–170): Nimmt dem Kritiker sofort den Wind aus den Segeln und macht jede Defensive überflüssig.',
        'Der strenge Art Director wechselte sogar die Seiten, verteidigte Warren und gab ihm neue Aufträge.',
      ],
      applicationTip:
        'Wenn du im Unrecht bist: Sag schneller und klarer als dein Gegenüber „Das war mein Fehler, keine Ausrede“ — beobachte, wie die Spannung sofort fällt.',
      explanation:
        'Ausreden provozieren härteren Tadel; mutige, sofortige Selbstkritik weckt Großmut und Respekt.',
    },
    {
      id: 'wfg-q-t3-ch3-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-3-irrtum-zugeben',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 3 · Kap. 3 (S. 168–173)',
      prompt: 'Prüfe diese Aussage zu Regel 3 (Teil 3):',
      statement:
        'Wenn man einen eigenen Fehler zögerlich kleinzureden versucht, schützt man seine Autorität besser, als wenn man ihn umgehend und vehement einräumt.',
      isTrue: false,
      explanation:
        'Mythos! Zögern und Ausreden wirken schwach und stacheln Kritiker erst recht an — umgehendes, vehementes Eingestehen (Rex, Warren, Elbert Hubbard) beweist echte Souveränität.',
    },
    {
      id: 'wfg-q-t3-ch4-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-4-freundlichkeit',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 4 (S. 175 & 179–180)',
      prompt:
        'Wie entschärfte Robert F. Black (White Motor Company) einen Streik von 2.500 Arbeitern — ganz im Sinne von Äsops Fabel „Sonne vs. Wind“?',
      options: [
        {
          id: 'a',
          label: 'Er drohte allen Streikenden per Zeitung mit sofortiger Kündigung',
          sublabel: 'Äsops Sturmwind',
        },
        {
          id: 'b',
          label: 'Er lobte den friedlichen Verlauf, kaufte Baseballschläger und mietete Bowlingbahnen für die Streikenden',
          sublabel: 'Ein Tropfen Honig · Äsops Sonne',
        },
        {
          id: 'c',
          label: 'Er ignorierte den Streik und verlegte die Fabrik heimlich',
          sublabel: 'Rückzug',
        },
        {
          id: 'd',
          label: 'Er hielt eine dreistündige logische Rede über Bilanzen',
          sublabel: 'Reine Logik',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Freundlichkeit entwaffnete die Konfrontation komplett: Die Streikenden fegten freiwillig den Werkshof sauber und beendeten den Streik binnen einer Woche — Sanftmut ist mächtiger als Gewalt (S. 175 & 180).',
    },
    {
      id: 'wfg-q-t3-sys7-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-4-freundlichkeit',
      systemId: 'sys-conflict-disarm',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die ersten vier Überzeugungsregeln (Teil 3 · Kap. 1–4) mit dem jeweils passenden Schlüsselanker:',
      explanation:
        'System 07 (Streit-Immunsystem) kombiniert Streitvermeidung, Weiße Magie, sofortige Selbstkritik und freundliche Sanftmut.',
      leftColumnTitle: 'Regel (Teil 3 · Kap. 1–4)',
      rightColumnTitle: 'Schlüsselanker im Buch',
      pairs: [
        {
          id: 't3-r1',
          left: 'Regel 1: Streit vermeiden',
          leftSub: 'Kap. 1 · S. 145–153',
          right: '9-Punkte-Checkliste & hohler Sieg',
          rightSub: 'Economic Press & Benjamin Franklin',
        },
        {
          id: 't3-r2',
          left: 'Regel 2: Nie „Das ist falsch“',
          leftSub: 'Kap. 2 · S. 154–165',
          right: 'Weiße Magie & kein „zweifelsohne“',
          rightSub: '„Vielleicht liege ich falsch …“',
        },
        {
          id: 't3-r3',
          left: 'Regel 3: Irrtum sofort zugeben',
          leftSub: 'Kap. 3 · S. 166–173',
          right: 'Hund Rex & Grafiker Warren',
          rightSub: 'Großherzigkeit statt Anzeige',
        },
        {
          id: 't3-r4',
          left: 'Regel 4: Freundlich beginnen',
          leftSub: 'Kap. 4 · S. 174–181',
          right: 'Äsops Sonne vs. Wind & Baseball',
          rightSub: 'Tropfen Honig statt Eimer Galle',
        },
      ],
    },
    {
      id: 'wfg-q-t3-ch5-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-5-zustimmung',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 5 (S. 182–187)',
      prompt:
        'Warum ist es laut Psychologe Harry Overstreet („Billardkugel-Prinzip“) so riskant, wenn dein Gegenüber zu Beginn eines Gesprächs „Nein“ sagt?',
      options: [
        {
          id: 'a',
          label: 'Weil man danach gesetzlich nicht mehr weiterverhandeln darf',
          sublabel: 'Formale Hürde',
        },
        {
          id: 'b',
          label: 'Weil ein „Nein“ den gesamten Organismus & Stolz in Abwehr versetzt und kaum rückgängig zu machen ist',
          sublabel: 'Physiologische & psychologische Blockade',
        },
        {
          id: 'c',
          label: 'Weil „Nein“ nur bei Preisverhandlungen schadet',
          sublabel: 'Eingeschränkte Wirkung',
        },
        {
          id: 'd',
          label: 'Weil man nach einem „Nein“ lauter sprechen muss',
          sublabel: 'Akustik',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Ein „Nein“ aktiviert Drüsen, Nerven, Muskeln und Stolz zur Ablehnung. Die Sokratische Methode sammelt dagegen sofort mehrere „Ja, ja“-Antworten (wie Joseph Allison bei den 47-°C-Westinghouse-Motoren).',
    },
    {
      id: 'wfg-q-t3-ch5-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-5-zustimmung',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 3 · Kap. 5 (S. 182)',
      prompt: 'Fakt oder Mythos nach Regel 5 (Teil 3)?',
      statement:
        'In einer schwierigen Verhandlung sollte man immer direkt mit dem größten Streitpunkt anfangen, um ihn schnell „vom Tisch zu bekommen“.',
      isTrue: false,
      explanation:
        'Mythos! Carnegie rät genau zum Gegenteil: Starte niemals mit strittigen Punkten, sondern betone zuerst gemeinsame Ziele und sichere dir leichte „Ja, ja“-Antworten.',
    },
    {
      id: 'wfg-q-t3-ch6-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-6-beschwerden-reden',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 6 (S. 189–192)',
      prompt:
        'Welche überraschende Lektion lernte Vertriebsleiter G.B.R., als er ausgerechnet vor einem 1,5-Millionen-Dollar-Termin durch Kehlkopfentzündung seine Stimme verlor?',
      options: [
        {
          id: 'a',
          label: 'Ohne perfekten Vortrag lassen sich große Aufträge nicht abschließen',
          sublabel: 'Absage notwendig',
        },
        {
          id: 'b',
          label: 'Weil er nur Fragen auf Zettel schrieb und der Kunde eine Stunde lang redete, verkaufte sich der Kunde den Auftrag selbst',
          sublabel: 'Regel 6 · Gegenüber viel reden lassen',
        },
        {
          id: 'c',
          label: 'Er schickte stattdessen ein 40-seitiges Handbuch per Post',
          sublabel: 'Schriftlicher Monolog',
        },
        {
          id: 'd',
          label: 'Der Kunde brach das Treffen nach fünf Minuten ab',
          sublabel: 'Abbruch',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Genau wie bei Mrs. Druckenbrods Hühnern gilt: „Menschen lassen sich nicht kaufen, sie müssen selbst kaufen.“ Wer nicht unterbricht und klug fragt, gewinnt (S. 189–192).',
    },
    {
      id: 'wfg-q-t3-ch7-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-7-eigene-idee',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 7 (S. 196–197)',
      prompt:
        'Wie schaffte es Designer Eugene Wesson nach drei Jahren erfolgloser Versuche endlich, seine Stoffentwürfe an einen berühmten New Yorker Stylisten zu verkaufen?',
      options: [
        {
          id: 'a',
          label: 'Er brachte absichtlich unfertige Skizzen mit und bat den Stylisten um Rat zur Vollendung',
          sublabel: 'Regel 7 · Idee zur eigenen des Gegenübers machen',
        },
        {
          id: 'b',
          label: 'Er senkte den Preis pro Entwurf um die Hälfte',
          sublabel: 'Rabatt-Strategie',
        },
        {
          id: 'c',
          label: 'Er argumentierte mit internationalen Mode-Statistiken',
          sublabel: 'Zahlen-Druck',
        },
        {
          id: 'd',
          label: 'Er lieferte 50 komplett fertige Muster auf einmal',
          sublabel: 'Überangebot',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Niemand mag das Gefühl, überredet zu werden! Als der Stylist die unfertigen Skizzen mitgestaltete, wurden es seine eigenen Entwürfe — und er kaufte sie sofort (S. 196–197).',
    },
    {
      id: 'wfg-q-t3-ch8-fill',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-8-zauberformel',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Vervollständige Kenneth M. Goodes „Zauberformel“ (Teil 3 · Kap. 8, S. 203):',
      sentenceBefore: 'Erfolg im Umgang mit anderen hängt von der wohlwollenden Betrachtung des',
      sentenceAfter: 'der anderen Person ab.',
      canonicalAnswer: 'Standpunkts',
      acceptedAnswers: ['Standpunkts', 'Standpunktes', 'Blickwinkels', 'Perspektive'],
      wordBank: ['Standpunkts', 'Einkommens', 'Fehlers', 'Status'],
      placeholder: 'Gesuchtes Wort …',
      explanation:
        'Kenneth M. Goode (S. 203) und Harvard-Dekan Donham (2 Stunden Vorbereitung vor dem Büro) zeigen: Wer ehrlich die Sichtweise des anderen einnimmt, findet fast immer einen gemeinsamen Weg.',
    },
    {
      id: 'wfg-q-t3-ch9-ar',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-9-verstaendnis',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie lautet Dale Carnegies „Zauberspruch“ gegen Wut und Streit (S. 207) — und wie wirkte er bei der wütenden Alcott-Hörerin sowie bei Opernstar Schaljapin?',
      scenario:
        'Jemand schickt dir eine empörte Nachricht oder steht kurz davor, ein wichtiges Projekt wütend hinzuschmeißen.',
      hint: 'Denke an S. 207–213: „Ich kann es Ihnen kein bisschen verdenken …“ + Sol Hurok & Dr. Arthur I. Gates.',
      answerSummary:
        '„Ich kann es Ihnen kein bisschen verdenken, dass Sie dieser Meinung sind. Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.“ Dieser aufrichtige Satz schmolz den Zorn der Alcott-Hörerin sofort weg — und genau dieses tiefe Mitgefühl ließ Opernstar Schaljapin bei Sol Hurok doch noch brillant auftreten.',
      keyPoints: [
        'Der Zauberspruch (S. 207): „Ich kann es Ihnen kein bisschen verdenken … Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.“',
        'Alcott-Hörerin aus Philadelphia (S. 208–210): Wut verwandelte sich durch echtes Verständnis sofort in Sympathie.',
        'Sol Hurok & Schaljapin (S. 212): „Nichts gehe über die Anteilnahme an ihren Befindlichkeiten.“',
        'Dr. Arthur I. Gates (S. 213): Der Mensch hat ein tiefes, universelles Bedürfnis nach Mitgefühl (Regel 9).',
      ],
      applicationTip:
        'Reagiere bei der nächsten hitzigen Beschwerde zuerst ausschließlich mit echtem Verständnis (Zauberspruch), bevor du irgendein Sachargument nennst.',
      explanation:
        'Mitgefühl stillt den emotionalen Schmerz sofort — erst danach ist das Gegenüber wieder offen für Lösungen.',
    },
    {
      id: 'wfg-q-t3-sys8-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-9-verstaendnis',
      systemId: 'sys-persuasion-yes-empathy',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe vier Überzeugungs-Strategien aus Teil 3 (Kap. 5–9) mit dem jeweiligen Buch-Beispiel:',
      explanation:
        'System 08 bündelt Carnegies Psychologie der Selbst-Überzeugung: Ja-Kette, Reden lassen, Ideen-Eigentum und echtes Verständnis.',
      leftColumnTitle: 'Überzeugungs-Hebel (Kap. 5–9)',
      rightColumnTitle: 'Buch-Beispiel',
      pairs: [
        {
          id: 'sys8-yes',
          left: 'Sokratische „Ja, ja“-Kette',
          leftSub: 'Regel 5 · Overstreet',
          right: 'Westinghouse-Motoren (47 °C)',
          rightSub: 'Joseph Allison & Bankkonto',
        },
        {
          id: 'sys8-talk',
          left: 'Gegenüber reden lassen',
          leftSub: 'Regel 6 · Nie unterbrechen',
          right: 'Kehlkopfentzündung (1,5 Mio. $)',
          rightSub: 'G.B.R. & Mrs. Druckenbrods Hühner',
        },
        {
          id: 'sys8-idea',
          left: 'Idee als eigene des anderen',
          leftSub: 'Regel 7 · Co-Autorschaft',
          right: 'Unfertige Skizzen & Colonel House',
          rightSub: 'Eugene Wesson & Präsident Wilson',
        },
        {
          id: 'sys8-empathy',
          left: 'Perspektive & Zauberspruch',
          leftSub: 'Regeln 8 & 9 · Goode & Gates',
          right: 'Alcott-Hörerin & Opernstar Schaljapin',
          rightSub: 'Dekan Donhams 2-Stunden-Pause',
        },
      ],
    },
    {
      id: 'wfg-q-t3-ch10-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-10-edlere-motive',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 10 (S. 218–220)',
      prompt:
        'Was geschah bei Autohaus-Manager James L. Thomas, als er sechs strittige Kunden nicht bedrohte, sondern offen als ehrlich und fair behandelte und ihnen die Entscheidung überließ?',
      options: [
        {
          id: 'a',
          label: 'Alle sechs nutzten seine Gutmütigkeit aus und zahlten nichts',
          sublabel: 'Totalverlust',
        },
        {
          id: 'b',
          label: '5 von 6 zahlten die volle Rechnung — und alle 6 kauften später sogar einen Neuwagen!',
          sublabel: 'Regel 10 · Appell an die edleren Motive',
        },
        {
          id: 'c',
          label: 'Nur einer von sechs zahlte die Hälfte nach einem Gerichtsverfahren',
          sublabel: 'Rechtsstreit',
        },
        {
          id: 'd',
          label: 'Alle sechs brachen sofort den Kontakt zum Autohaus ab',
          sublabel: 'Kontaktabbruch',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Selbst Personen, die eigentlich mogeln wollen, bleiben meist fair, wenn man ihnen ehrlich signalisiert, dass man sie für aufrichtig und gerecht hält (S. 218–220).',
    },
    {
      id: 'wfg-q-t3-ch11-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-11-inszenierung',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 3 · Kap. 11 (S. 221–223)',
      prompt:
        'Wie inszenierte Kassen-Verkäufer Jim Yeamans das Problem veralteter Registrierkassen, sodass Ladenbesitzer sofort zuhörten?',
      options: [
        {
          id: 'a',
          label: 'Er warf mitten im Laden klirrend eine Handvoll Münzen auf den Boden',
          sublabel: 'Regel 11 · Ideen dramatisch inszenieren',
        },
        {
          id: 'b',
          label: 'Er las zwanzig Minuten lang Buchhaltungs-Paragrafen vor',
          sublabel: 'Trockene Fakten',
        },
        {
          id: 'c',
          label: 'Er verteilte leere Prospekte ohne Preisangabe',
          sublabel: 'Standard-Flyer',
        },
        {
          id: 'd',
          label: 'Er schaltete einfach den Strom im Laden ab',
          sublabel: 'Sabotage',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Genau wie das 307-Seiten-Buch „One Day“, die 2 lebenden Ratten im Schaufenster (5× Umsatz) und Boyntons Cremedosen machte Yeamans den Geldverlust sinnlich und unvergesslich erlebbar (S. 221–225).',
    },
    {
      id: 'wfg-q-t3-ch11-slider',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-11-inszenierung',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'slider-estimate',
      prompt:
        'Um seine Marktstudie dramatisch zu inszenieren (Regel 11), stellte James B. Boynton statt trockener Tabellen echte, mit Umfrage-Zitaten beklebte Hautcreme-Dosen auf den Konferenztisch. Wie viele Dosen waren es?',
      hint: 'Eine eindrucksvolle kleine Batterie zwischen 20 und 45 Dosen, die das Problem der Marken-Flut sofort sichtbar machte (S. 224–225).',
      min: 5,
      max: 60,
      step: 1,
      unit: 'Cremedosen',
      targetValue: 32,
      tolerance: 5,
      explanation:
        '32 echte Hautcreme-Dosen mit aufgeklebten Kunden-Zitaten! Statt endloser Zahlen-Folien überzeugte diese plastische Inszenierung den Auftraggeber in wenigen Minuten (S. 224–225).',
    },
    {
      id: 'wfg-q-t3-ch12-slider',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-12-herausforderung',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'slider-estimate',
      prompt:
        'Charles Schwab malte eine große „6“ mit Kreide auf den Boden des schwächsten Stahlwerks; die Nachtschicht machte eine „7“ daraus. Auf welche Rekordzahl konterte die nächste Tagesschicht aus purem Wettbewerbs-Ehrgeiz?',
      hint: 'Vom Schlusslicht direkt zweistellig nach oben — ganz ohne ein einziges Wort der Kritik (S. 226–227).',
      min: 6,
      max: 15,
      step: 1,
      unit: 'Schmelzen',
      targetValue: 10,
      tolerance: 1,
      explanation:
        'Von „6“ über „7“ auf stolze „10“ Schmelzen! Regel 12 zeigt: Fairer Wettbewerb packt Menschen am Ehrgeiz und stillt ihr Bedürfnis, wichtig zu sein (S. 226–229).',
    },
    {
      id: 'wfg-q-t3-sys9-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t3-ch-12-herausforderung',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die vier Wirkungs-Anker aus Teil 3 (Kap. 10–12) mit dem passenden psychologischen Prinzip:',
      explanation:
        'System 09 vereint die drei stärksten Motivations-Booster am Ende von Teil Drei: edlere Motive, sinnliche Inszenierung und sportliche Herausforderung.',
      leftColumnTitle: 'Beispiel (Teil 3 · Kap. 10–12)',
      rightColumnTitle: 'Psychologisches Prinzip',
      pairs: [
        {
          id: 'sys9-morgan',
          left: 'J.P. Morgan & Autohaus (5/6)',
          leftSub: 'Kap. 10 · S. 215–220',
          right: 'Appell an edlere Motive & Fairness',
          rightSub: 'Menschen wollen ehrlich erscheinen',
        },
        {
          id: 'sys9-oneday',
          left: '„One Day“ (307 Seiten) & 2 Ratten',
          leftSub: 'Kap. 11 · S. 221–222',
          right: 'Fakten dramatisch inszenieren',
          rightSub: '5× Umsatz durch Sichtbarkeit',
        },
        {
          id: 'sys9-boynton',
          left: 'Boyntons 32 Dosen & Münzen',
          leftSub: 'Kap. 11 · S. 223–225',
          right: 'Greifbare Objekte statt grauer Zahlen',
          rightSub: 'Sofortige Aufmerksamkeit im Pitch',
        },
        {
          id: 'sys9-schwab',
          left: 'Schwabs Kreide „6 → 7 → 10“',
          leftSub: 'Kap. 12 · S. 226–229',
          right: 'Wettbewerb & Herausforderung',
          rightSub: 'Ehrgeiz wecken ohne Druck',
        },
      ],
    },
    {
      id: 'wfg-q-t4-ch1-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-1-erst-lob',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 4 · Kap. 1 (S. 232–236)',
      prompt:
        'Mit welchem Berufs-Vergleich erklärt Dale Carnegie, warum man vor jeder Kritik zuerst ehrliches Lob und Wertschätzung äußern sollte (wie Lincoln bei General Hooker)?',
      options: [
        {
          id: 'a',
          label: 'Wie eine Zahnärztin, die vor dem Bohren zuerst eine lokale Betäubung gibt',
          sublabel: 'Regel 1 (Teil 4) · Takt & Diplomatie',
        },
        {
          id: 'b',
          label: 'Wie ein Richter, der erst das Strafmaß und dann die Begründung verliest',
          sublabel: 'Formales Urteil',
        },
        {
          id: 'c',
          label: 'Wie ein Schiedsrichter, der sofort die rote Karte zieht',
          sublabel: 'Sofortige Strafe',
        },
        {
          id: 'd',
          label: 'Wie ein Verkäufer, der zuerst den höchsten Preis nennt',
          sublabel: 'Preisanker',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Wie eine Zahnärztin mit lokaler Betäubung öffnet ehrliches Lob zu Beginn das Ohr für anschließendes Feedback — genau wie Abraham Lincoln in seinem berühmten Brief an General Hooker (S. 232–236).',
    },
    {
      id: 'wfg-q-t4-ch2-fill',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-2-indirekt-aber',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt:
        'Welches kleine Wort verdirbt laut Teil 4 · Kapitel 2 (S. 238–239) jedes vorangestellte Lob — und sollte durch „und“ ersetzt werden?',
      sentenceBefore: 'Sobald nach einem Lob das Wort „',
      sentenceAfter: '“ auftaucht, erweist sich das Lob als bloßes Vorgeplänkel und verdirbt das Kompliment.',
      canonicalAnswer: 'Aber',
      acceptedAnswers: ['Aber', 'aber'],
      wordBank: ['Aber', 'Bitte', 'Und', 'Vielleicht'],
      placeholder: 'Toxisches Wort …',
      explanation:
        'Das Wort „Aber“ löscht emotional alles aus, was davor gelobt wurde! Ersetze es durch „Und“ und weise wie Charles Schwab (Zigarren-Trick) indirekt auf Fehler hin.',
    },
    {
      id: 'wfg-q-t4-ch3-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-3-eigene-fehler',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 4 · Kap. 3 (S. 241–244)',
      prompt: 'Fakt oder Mythos nach Carnegies Regel 3 (Teil 4)?',
      statement:
        'Eine Führungskraft untergräbt ihre Autorität, wenn sie vor dem Kritisieren eines Mitarbeiters zuerst über eigene frühere Fehler spricht.',
      isTrue: false,
      explanation:
        'Mythos! Sowohl bei Carnegies Nichte Josephine als auch bei Fürst von Bülow gegenüber Kaiser Wilhelm II. zeigt sich: Kritik ist viel leichter anzunehmen, wenn der andere zuerst eigene Fehler einräumt — denn niemand ist unfehlbar.',
    },
    {
      id: 'wfg-q-t4-ch4-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-4-keine-befehle',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 4 · Kap. 4 (S. 245–247)',
      prompt:
        'Wie führte Owen D. Young (RCA) jahrzehntelang höchst erfolgreich ohne einen einzigen direkten Befehl — und wie löste Ian Macdonald einen extrem knappen Eilauftrag?',
      options: [
        {
          id: 'a',
          label: 'Durch anonyme schriftliche Anweisungen am schwarzen Brett',
          sublabel: 'Indirekter Zwang',
        },
        {
          id: 'b',
          label: 'Durch respektvolle Vorschläge und offene Fragen („Meinen Sie, das würde funktionieren?“ / „Wie schaffen wir es …?“)',
          sublabel: 'Regel 4 (Teil 4) · Fragen statt Befehle',
        },
        {
          id: 'c',
          label: 'Durch hohe Geldstrafen bei verspäteter Lieferung',
          sublabel: 'Bestrafung',
        },
        {
          id: 'd',
          label: 'Indem sie alle kritischen Aufgaben einfach selbst erledigten',
          sublabel: 'Mikromanagement',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Fragen und Vorschläge rühren nicht an den Stolz des Gegenübers, wecken Kreativität und erzeugen freiwilligen Kooperationswillen statt inneren Widerstand (S. 245–247).',
    },
    {
      id: 'wfg-q-t4-ch5-ar',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-5-gesicht-wahren',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'active-recall',
      prompt:
        'Wie wahrte General Electric bei Charles Steinmetz das Gesicht — und welches Prinzip teilten Diplomat Dwight Morrow und Antoine de Saint-Exupéry?',
      scenario:
        'Du musst einen geschätzten Kollegen von einer Aufgabe abziehen, für die er nicht passt, oder eine schmerzhafte Entscheidung kommunizieren.',
      hint: 'Denke an S. 248–250: Neuer Ehrentitel bei GE, Dwight Morrows Verhandlungs-Regel & Saint-Exupérys Satz über Würde.',
      answerSummary:
        'Statt den als Manager überforderten Charles Steinmetz demütigend abzusetzen, verlieh GE ihm den prestigeträchtigen neuen Titel „Beratender Chefingenieur“. Diplomat Dwight Morrow achtete darauf, niemandem das Gefühl zu geben, im Unrecht zu sein — und Saint-Exupéry nannte es verbrecherisch, jemanden in seiner Würde zu verletzen.',
      keyPoints: [
        'Charles Steinmetz bei GE (S. 248): Statt Demütigung ein ehrenvoller neuer Titel („Beratender Chefingenieur“).',
        'Marshall A. Granger (S. 248–249): Selbst bei einer Kündigung Stärken würdigen und würdevoll verabschieden.',
        'Dwight Morrow (S. 250): Für jede Seite herausfinden, was aus ihrer Sicht richtig war — niemandem das Gefühl geben, im Unrecht zu sein.',
        'Saint-Exupéry (S. 250): „Jemanden in seiner Würde zu verletzen ist verbrecherisch“ → Regel 5: Gesicht wahren.',
      ],
      applicationTip:
        'Sprich Kritik und Rollenwechsel immer unter vier Augen aus und formuliere eine würdevolle Perspektive für das Gegenüber.',
      explanation:
        'Wer das Gesicht eines Menschen zerstört, verliert ihn dauerhaft; wer seine Würde schützt, bewahrt Respekt und Loyalität.',
    },
    {
      id: 'wfg-q-t4-ch6-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-6-erfolg-anspornen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 4 · Kap. 6 (S. 253–255)',
      prompt:
        'Warum verwandelte Druckerei-Chef Keith Roper einen unmotivierten, kündigungswilligen jungen Mitarbeiter durch ein einziges Gespräch in einen engagierten Profi?',
      options: [
        {
          id: 'a',
          label: 'Er lobte ihn ganz allgemein als „großartigen Mitarbeiter“',
          sublabel: 'Pauschale Schmeichelei',
        },
        {
          id: 'b',
          label: 'Er erklärte ganz präzise, worin sich ein konkretes Druckerzeugnis qualitativ positiv von anderen unterschied',
          sublabel: 'Regel 6 · Präzises, ehrliches Lob statt Manipulation',
        },
        {
          id: 'c',
          label: 'Er drohte ihm mit einem negativen Arbeitszeugnis',
          sublabel: 'Bestrafung',
        },
        {
          id: 'd',
          label: 'Er schickte ihn direkt zwei Wochen in bezahlten Urlaub',
          sublabel: 'Ablenkung',
        },
      ],
      correctOptionId: 'b',
      explanation:
        'Sobald Lob präzisiert wird, erscheint es ehrlich und glaubwürdig statt manipulativ! Kombiniert mit Skinners Belohnungsgesetz und William James („Fähigkeiten verkümmern unter Kritik, mit Ermunterung blühen sie auf“) verwandelt es Menschen (S. 253–255).',
    },
    {
      id: 'wfg-q-t4-sys10-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-6-erfolg-anspornen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe vier zentrale Führungsregeln aus Teil 4 (Kap. 1–6) mit ihrem jeweiligen Anker-Beispiel:',
      explanation:
        'System 10 fasst die Kunst souveräner, positiver Führung zusammen: erst Lob, kein „Aber“, Fragen statt Befehle, Gesicht wahren und präzises Mikro-Lob.',
      leftColumnTitle: 'Führungsregel (Teil 4)',
      rightColumnTitle: 'Buch-Anker',
      pairs: [
        {
          id: 't4-r1',
          left: 'Erst Lob & „Aber“ → „Und“',
          leftSub: 'Kap. 1–2 · S. 231–239',
          right: 'Zahnärztin-Betäubung & Schwabs Zigarren',
          rightSub: 'Lincoln an General Hooker',
        },
        {
          id: 't4-r3',
          left: 'Eigene Fehler zuerst nennen',
          leftSub: 'Kap. 3 · S. 241–244',
          right: 'Nichte Josephine & Fürst von Bülow',
          rightSub: '„Niemand ist unfehlbar“',
        },
        {
          id: 't4-r4',
          left: 'Fragen statt Befehle',
          leftSub: 'Kap. 4 · S. 245–247',
          right: 'Owen D. Young (RCA) & Ian Macdonald',
          rightSub: '„Wie schaffen wir es …?“',
        },
        {
          id: 't4-r56',
          left: 'Gesicht wahren & präzises Lob',
          leftSub: 'Kap. 5–6 · S. 248–255',
          right: 'Charles Steinmetz & Keith Roper',
          rightSub: 'Ehrentitel & Druckerei-Qualität',
        },
      ],
    },
    {
      id: 'wfg-q-t4-ch7-mc',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-7-nomen-est-omen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      contextLabel: 'Teil 4 · Kap. 7 (S. 258–259)',
      prompt:
        'Wie brachte Werkstattleiter Henry Henke den nachlassenden Lkw-Mechaniker Bill dazu, sofort wieder Top-Qualität abzuliefern — ohne ihn anzuschreien?',
      options: [
        {
          id: 'a',
          label: 'Er erinnerte ihn unter vier Augen an seinen exzellenten Ruf und dass die letzten Arbeiten nicht seinen eigenen Ansprüchen entsprechen',
          sublabel: 'Regel 7 · Hohen Ruf verleihen',
        },
        {
          id: 'b',
          label: 'Er kürzte ihm für einen Monat den Lohn und verwarnte ihn schriftlich',
          sublabel: 'Bestrafung',
        },
        {
          id: 'c',
          label: 'Er versetzte ihn öffentlich in die Putzkolonne',
          sublabel: 'Demütigung',
        },
        {
          id: 'd',
          label: 'Er ignorierte die schlampige Arbeit komplett',
          sublabel: 'Wegschauen',
        },
      ],
      correctOptionId: 'a',
      explanation:
        'Genau wie Dr. Martin Fitzhugh bei Reinigungsmann Martin (wertschätzende Notiz + Extra-Zeit → spiegelblanker Schreibtisch) zeigte Henke Bill seinen guten Ruf — und Bill wollte diesen Erwartungen sofort wieder gerecht werden!',
    },
    {
      id: 'wfg-q-t4-ch7-fill',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-7-nomen-est-omen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Vervollständige Carnegies Regel 7 aus Teil 4 (S. 259):',
      sentenceBefore: 'Zeigen Sie dem anderen, dass Sie ihn schätzen, dann wird die betreffende Person versuchen, Ihren',
      sentenceAfter: 'gerecht zu werden.',
      canonicalAnswer: 'Erwartungen',
      acceptedAnswers: ['erwartungen', 'erwartung'],
      wordBank: ['Erwartungen', 'Befehlen', 'Strafen', 'Kontrollen'],
      placeholder: 'Gesuchtes Wort …',
      explanation:
        'Regel 7 („Nomen est omen“): Wer spürt, dass man ihm eine Tugend zutraut und ihn schätzt, unternimmt außerordentliche Anstrengungen, um diesen Erwartungen gerecht zu werden (S. 258–259).',
    },
    {
      id: 'wfg-q-t4-ch7-tf',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-7-nomen-est-omen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'true-false',
      contextBadge: 'Teil 4 · Kap. 7 (S. 256)',
      prompt: 'Fakt oder Mythos nach Carnegies Kapitel „Nomen est omen“?',
      statement:
        'Wenn man einen schwierigen Schüler oder Mitarbeiter direkt mit dem Etikett „Störenfried“ konfrontiert, schämt er sich meistens und bessert sich sofort.',
      isTrue: false,
      explanation:
        'Mythos! „Ist der Ruf erst ruiniert, lebt es sich ganz ungeniert.“ Wer bereits einen schlechten Ruf hat, hat nichts mehr zu verlieren — erst Mrs. Hopkins’ positives Etikett („geborener Anführer“) verwandelte „Terror-Tommy“!',
    },
    {
      id: 'wfg-q-t4-ch7-slider',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-7-nomen-est-omen',
      systemId: 'sys-motives-stage-challenge',
      categoryId: 'philosophie',
      type: 'slider-estimate',
      prompt:
        'Die Restaurantkette „Exchange Buffet“ (26 Filialen) funktioniert komplett auf Vertrauensbasis ohne Rechnungen — Gäste nennen beim Gehen selbst, was sie gegessen haben. Wie viele Jahre funktionierte das laut Carnegie bereits erfolgreich?',
      hint: 'Ein halbes Jahrhundert — weil das Restaurant alle Gäste sichtbar für ehrlich hält (S. 257).',
      min: 5,
      max: 100,
      step: 5,
      unit: 'Jahre',
      targetValue: 50,
      tolerance: 5,
      explanation:
        '50 Jahre lang in 26 Filialen ohne eine einzige Rechnung! Weil das Exchange Buffet seine Gäste offen für ehrlich hält, streben die Gäste danach, diesem Ruf zu genügen (S. 257).',
    },
    {
      id: 'wfg-q-t4-ch7-connect',
      lessonId: 'wie-man-freunde-gewinnt',
      sourceType: 'book',
      bookId: 'wie-man-freunde-gewinnt',
      chapterId: 'wfg-t4-ch-7-nomen-est-omen',
      systemId: 'sys-leadership-tactful-critique',
      categoryId: 'philosophie',
      type: 'visual-connect',
      prompt:
        'Verknüpfe alle vier Praxis-Geschichten aus „Nomen est omen“ (Teil 4 · Kap. 7) mit dem verliehenen positiven Ruf:',
      explanation:
        'Ob Schule, Restaurant, Werkstatt oder Zahnarztpraxis: Ein bewusst verliehener guter Ruf weckt fast immer Spitzenleistung und Fairness (Regel 7).',
      leftColumnTitle: 'Fall aus Kapitel 7',
      rightColumnTitle: 'Verliehener Ruf & Wirkung',
      pairs: [
        {
          id: 'ch7-tommy',
          left: 'Mrs. Hopkins & „Terror-Tommy“',
          leftSub: '4. Klasse in Brooklyn',
          right: '„Geborener Anführer“',
          rightSub: 'Wird zum hilfsbereiten Vorbild',
        },
        {
          id: 'ch7-buffet',
          left: 'Exchange Buffet (26 Filialen)',
          leftSub: '50 Jahre ohne Rechnungen',
          right: '„Ehrlicher Gast“ auf Vertrauen',
          rightSub: 'Gäste genügen dem ehrlichen Ruf',
        },
        {
          id: 'ch7-bill',
          left: 'Henry Henke & Mechaniker Bill',
          leftSub: 'Lkw-Werkstatt in Indiana',
          right: '„Ausgezeichneter Mechaniker“',
          rightSub: 'Erreicht sofort wieder Top-Standard',
        },
        {
          id: 'ch7-martin',
          left: 'Dr. Fitzhugh & Putzmann Martin',
          leftSub: 'Zahnarztpraxis in Dublin',
          right: 'Wertschätzung + bezahlte Extra-Zeit',
          rightSub: 'Schreibtisch & Becherhalter glänzen',
        },
      ],
    },
  ],
}

export default wieManFreundeGewinntBook
