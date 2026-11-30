import type { BookDefinition } from '../../types/yuno'
import { CriticismBoomerangLab, LincolnDrawerFilterLab } from './visuals'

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
  ],
  systems: [
    {
      id: 'sys-criticism-boomerang',
      badge: 'SYSTEM 01',
      title: 'Der Kritik-Bumerang & Psychologische Sicherheit',
      tagline: 'Warum Kritik Widerstand produziert und Bestärkung Verhalten verändert',
      chapterNumbers: [1],
      chapterContributions: [
        {
          chapterNumber: 1,
          chapterTitle: 'Respekt — Regel 1',
          contribution:
            'Grundprinzip (Skinner, Selye, Honig/Bienenstock, Taft & George Johnstons Bauhelme).',
        },
      ],
      oneLiner:
        'Weil Menschen emotional reagieren und ihren Stolz schützen, führt Kritik fast immer zu Rechtfertigung und Groll — echte Verhaltensänderung gelingt über Bestätigung und Gesichtswahrung.',
      bullets: [
        'B.F. Skinner: Belohnung erwünschten Verhaltens wird schneller gelernt und länger behalten als Bestrafung.',
        'Hans Selye: Durst nach Bestätigung und Angst vor Verurteilung sind zwei Seiten derselben menschlichen Natur.',
        'Bumerang-Mechanismus: Kritik → verletzter Stolz → Rechtfertigung (Taft) → versteckter Widerstand (Baustellen-Helme).',
        'Honig-Regel: Wer Kooperation will, darf den Bienenstock nicht umtreten.',
      ],
      deepDive: {
        visualization: CriticismBoomerangLab,
        visualizationTitle: 'Kritik-Bumerang vs. Positive Bestärkung',
        visualizationHint:
          'Teste alle 4 Fallbeispiele aus Teil 1 und vergleiche beide Reaktionspfade direkt.',
        practicalApplication: {
          title: 'Vom Zeigefinger zur kooperativen Frage (Johnston-Formel)',
          steps: [
            'Ersetze Vorwürfe („Warum trägst du keinen Helm?“) durch eine fürsorgliche Frage („Ist er unbequem oder passt er nicht richtig?“).',
            'Benenne den konkreten Nutzen für das Gegenüber statt nur auf deine Autorität oder Regeln zu pochen.',
            'Bestärke sofort ehrlich, sobald das erwünschte Verhalten gezeigt wird (Skinner-Prinzip).',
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
        ],
        quizIds: ['wfg-q-skinner-selye', 'wfg-q-anchors-connect'],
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
  ],
}

export default wieManFreundeGewinntBook
