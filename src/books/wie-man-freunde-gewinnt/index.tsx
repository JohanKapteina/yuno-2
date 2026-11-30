import type { BookDefinition } from '../../types/yuno'
import {
  AppreciationVsFlatteryLab,
  CriticismBoomerangLab,
  DesiresAndImportanceRadar,
  LincolnDrawerFilterLab,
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
      title: 'Schubladen-Filter & Perspektivwechsel',
      tagline: 'Lincolns unabgeschickter Brief, Bob Hoovers Vertrauens-Reset & Franklins Regel.',
    },
    {
      id: 'sys-appreciation-engine',
      badge: 'SYS 03',
      title: 'Geltungsdrang & Aufrichtige Wertschätzung',
      tagline: 'Die 8 Grundwünsche, Ziegfelds Selbstvertrauens-Schleife & Wertschätzung vs. Schmeichelei.',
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
      title: 'Schubladen-Filter, Selbstfokus & Perspektivwechsel',
      tagline: 'Wie man Konflikte deeskaliert, bevor Schaden entsteht',
      chapterNumbers: [1],
      chapterContributions: [
        {
          chapterNumber: 1,
          chapterTitle: 'Respekt — Regel 1',
          contribution:
            'Lincolns unabgeschickter Gettysburg-Brief, Selbstfokus, Franklins Regel, Bob Hoovers Vertrauens-Reset & Verstehen statt Verurteilen.',
        },
      ],
      oneLiner:
        'Charakter und Selbstdisziplin zeigen sich im Innehalten: Zorn nicht abschicken, erst vor der eigenen Tür kehren, nach den Motiven des anderen fragen und Würde schenken.',
      bullets: [
        'Lincolns Schubladen-Filter & Mark Twains Briefe: Dampf ablassen, aber scharfe Nachrichten niemals abschicken.',
        'Selbstfokus (S. 41–42): Bei sich selbst anzufangen ist sinnvoller und ungefährlicher, als andere ändern zu wollen.',
        'Benjamin Franklins Diplomatie-Regel: Über niemanden schlecht sprechen und all das Gute über alle berichten.',
        'Carlyle & Bob Hoover: Wahre Größe zeigt sich darin, wie man Menschen nach Fehlern oder in schwächerer Position behandelt.',
      ],
      deepDive: {
        visualization: LincolnDrawerFilterLab,
        visualizationTitle: 'Lincolns Schubladen-Filter (3-Stufen-Rewriter)',
        visualizationHint:
          'Schiebe den Regler von der Impuls-Reaktion über die Schubladen-Pause bis zum Carnegie-Move.',
        practicalApplication: {
          title: 'Das 3-Schritt-Deeskalations-Protokoll',
          steps: [
            'Schubladen-Pause: Bei Ärger Nachricht/Reaktion 24 Stunden zurückhalten (Lincoln-Meade-Prinzip).',
            'Perspektivwechsel: Frage dich ehrlich „Wie würde ich handeln, wenn ich genau in der Haut und Situation dieser Person steckte?“',
            'Vertrauens-Reset (Bob Hoover): Wenn jemand seinen Fehler längst bereut, schenke ihm statt Demütigung die Chance, es morgen besser zu machen.',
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
            quote: 'Ein großer Mensch zeigt seine Größe darin, wie er den kleinen Mann behandelt.',
            pageOrContext: 'Kap. 1 · S. 43 · Carlyle (Markierung)',
          },
          {
            quote: 'Richtet nicht, damit ihr nicht gerichtet werdet.',
            pageOrContext: 'Kap. 1 · S. 39 · Lincolns Lieblingszitat (Markierung)',
          },
          {
            quote:
              'Gott selbst, werter Herr, wartete mit dem Urteil über den Menschen bis zum letzten Tag. Warum sollten wir es anders machen?',
            pageOrContext: 'Kap. 1 · S. 49 · Dr. Johnson (Markierung)',
          },
        ],
        quizIds: ['wfg-q-hoover', 'wfg-q-verstehen-franklin'],
      },
    },
    {
      id: 'sys-appreciation-engine',
      badge: 'SYSTEM 03',
      title: 'Der Motivations-Motor: Geltungsdrang & Aufrichtige Wertschätzung',
      tagline: 'Wie man Menschen dazu bringt, etwas wirklich zu wollen (Regel 2)',
      chapterNumbers: [2],
      chapterContributions: [
        {
          chapterNumber: 2,
          chapterTitle: 'Das große Geheimnis — Regel 2',
          contribution:
            '8 Grundwünsche (Dewey/Freud), Geltungsdrang als Doppel-Kraft, Ziegfelds Selbstvertrauens-Schleife, 6-Rosen-Karte, Wertschätzung vs. Schmeichelei & Emerson.',
        },
      ],
      oneLiner:
        'Das Gefühl, wichtig und geschätzt zu sein, ist das tiefste ungestillte Bedürfnis des Menschen — wer es ehrlich (ohne Schmeichelei) nährt, entfacht Selbstvertrauen und echte Kooperation.',
      bullets: [
        'Einziger Weg (S. 50): Jemanden dazu bringen, es selbst zu wollen — statt Zwang oder Drohung.',
        '8 Grundwünsche (S. 50–51): Fast alle werden im Alltag erfüllt, nur Nr. 8 („Das Gefühl, wichtig zu sein“) hungert chronisch.',
        'Wechselwirkung (Ziegfeld, S. 59): Aufrichtige Anerkennung nährt das Selbstvertrauen und hebt Menschen über sich hinaus.',
        'Klare Grenze (S. 60–63): Wertschätzung (herzlich, uneigennützig, Emerson-Haltung) vs. Schmeichelei (eigennütziges Falschgeld).',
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
          title: 'Die 3-Punkte-Wertschätzungs-Routine',
          steps: [
            'Beende kurz die 95 % Selbstbeschäftigung und beobachte bewusst die Stärken deines Gegenübers.',
            'Frage mit Emerson: „Worin ist diese Person mir überlegen und was kann ich von ihr lernen?“',
            'Sprich genau diese ehrliche Beobachtung aus — „hinterlasse jeden Tag kleine Funken Dankbarkeit“.',
          ],
        },
        highlights: [
          {
            quote:
              'Der stärkste Antrieb des Menschen sei »das Bedürfnis, wichtig zu sein«.',
            pageOrContext: 'Kap. 2 · S. 50 (John Dewey)',
          },
          {
            quote: 'Ziegfeld wusste um die Wechselwirkung von Anerkennung und Selbstvertrauen.',
            pageOrContext: 'Kap. 2 · S. 59',
          },
          {
            quote:
              'Jeder Mensch, dem ich begegne, ist mir auf irgendeine Weise überlegen. Und ich kann von ihm lernen.',
            pageOrContext: 'Kap. 2 · S. 63 (Ralph Waldo Emerson)',
          },
        ],
        quizIds: ['wfg-q-schwab-rockefeller', 'wfg-q-appreciation-vs-flattery', 'wfg-q-ch2-connect'],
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
  ],
}

export default wieManFreundeGewinntBook
