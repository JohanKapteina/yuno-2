import type { QuizCard } from '../types/yuno'

/**
 * Deep multi-format question banks merged onto every lesson automatically in registry.ts.
 * Each lesson run draws 5 fresh, format-diverse questions from this deep pool so repeating
 * a lesson or doing a Daily Dose steadily covers EVERY single fact without ever overwhelming you.
 */
export const EXTRA_LESSON_QUIZZES: Record<string, QuizCard[]> = {
  /* ============================================================================
   * 1. CLAUDE MONET (+15 varied questions -> 20 total in pool)
   * ============================================================================ */
  'claude-monet': [
    {
      id: 'monet-mc-birth',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Wo wurde Claude Monet 1840 geboren — und in welcher Hafenstadt wuchs er auf?',
      options: [
        { id: 'a', label: 'Geboren in Paris, aufgewachsen in Le Havre' },
        { id: 'b', label: 'Geboren in Giverny, aufgewachsen in Rouen' },
        { id: 'c', label: 'Geboren in Lyon, aufgewachsen in Marseille' },
        { id: 'd', label: 'Geboren in Rouen, aufgewachsen in Paris' },
      ],
      correctOptionId: 'a',
      explanation:
        'Claude Monet wurde 1840 in Paris geboren und wuchs in der normannischen Hafenstadt Le Havre auf, wo er als Jugendlicher Karikaturen zeichnete.',
    },
    {
      id: 'monet-fb-caricatures',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Vervollständige den Satz über Claude Monets Jugend in Le Havre:',
      sentenceBefore: 'Als Jugendlicher in Le Havre verdiente Monet sein erstes Geld damit,',
      sentenceAfter: 'zu malen.',
      canonicalAnswer: 'Karikaturen',
      acceptedAnswers: ['karikaturen', 'karikatur'],
      wordBank: ['Karikaturen', 'Seerosen', 'Fresken', 'Kathedralen'],
      explanation:
        'Schon als Jugendlicher in Le Havre verkaufte Monet treffsichere Karikaturen, bevor er die Freilichtmalerei entdeckte.',
    },
    {
      id: 'monet-tf-insult',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zur Entstehung des Begriffs „Impressionismus“:',
      contextBadge: 'Kunstgeschichte',
      statement:
        'Der Begriff „Impressionist“ wurde von begeisterten Kunstkritikern als ehrenvolle Auszeichnung für Monets moderne Malweise erfunden.',
      isTrue: false,
      explanation:
        'Falsch! Kritiker spotteten zuerst über „Impression, Sonnenaufgang“ — das Wort „Impressionist“ war ursprünglich als Beleidigung für eine angeblich unfertige Malerei gemeint.',
    },
    {
      id: 'monet-mc-impression-meaning',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Was bedeutet das Wort „Impression“ — und wie arbeiteten die Impressionisten?',
      options: [
        { id: 'a', label: '„Eindruck“ — schnell & flüchtig im Freien, erst aus der Ferne ein Bild' },
        { id: 'b', label: '„Präzision“ — fotorealistische Details im dunklen Atelier' },
        { id: 'c', label: '„Geometrie“ — strenge Linien und Zentralperspektive' },
        { id: 'd', label: '„Erinnerung“ — ausschließlich aus dem Gedächtnis gemalt' },
      ],
      correctOptionId: 'a',
      explanation:
        '„Impression“ heißt „Eindruck“. Monet brach mit der Atelier-Malerei, ging ins Freie und setzte flüchtige Pinselstriche, die erst aus der Ferne verschmelzen.',
    },
    {
      id: 'monet-fb-giverny',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Wie heißt der französische Ort, in dem Monet seinen berühmten Seerosengarten anlegte?',
      sentenceBefore: 'In',
      sentenceAfter: 'legte Monet einen eigenen Garten mit Teich und japanischer Brücke an.',
      canonicalAnswer: 'Giverny',
      acceptedAnswers: ['giverny'],
      wordBank: ['Giverny', 'Le Havre', 'Rouen', 'Versailles'],
      explanation:
        'In Giverny (nordwestlich von Paris) gestaltete Monet sein lebendes Atelier mit Teich und japanischer Brücke — dort starb er auch 1926.',
    },
    {
      id: 'monet-mc-waterlilies-abstract',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Warum gelten Monets Seerosenbilder als Vorläufer der abstrakten Kunst?',
      options: [
        { id: 'a', label: 'Sie zeigen keine klassische Perspektive mehr — nur Farbe, Fläche & Spiegelung' },
        { id: 'b', label: 'Monet nutzte ausschließlich schwarze und weiße Tusche' },
        { id: 'c', label: 'Sie bestehen aus exakten mathematischen Dreiecken' },
        { id: 'd', label: 'Sie wurden als erste digitale Collagen erstellt' },
      ],
      correctOptionId: 'a',
      explanation:
        'In den Seerosen löste Monet Horizont und Raumtiefe komplett auf — es bleiben schwebende Farbe, Fläche und Spiegelung.',
    },
    {
      id: 'monet-fb-quote',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Ergänze Monets berühmtes Zitat über seine Licht-Serien:',
      sentenceBefore: '„Ich will malen, was zwischen mir und dem',
      sentenceAfter: 'passiert.“',
      canonicalAnswer: 'Motiv',
      acceptedAnswers: ['motiv', 'gegenstand', 'objekt'],
      wordBank: ['Motiv', 'Himmel', 'Atelier', 'Pinsel'],
      explanation:
        'Monet malte Heuhaufen oder die Kathedrale von Rouen dutzendfach, weil ihn das flüchtige Licht und die Atmosphäre zwischen sich und dem Motiv faszinierten.',
    },
    {
      id: 'monet-mc-cataract',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Welche Augenkrankheit veränderte in Monets letzten Lebensjahren die Farben seiner Bilder?',
      options: [
        { id: 'a', label: 'Grauer Star (Katarakt)' },
        { id: 'b', label: 'Rot-Grün-Schwäche seit Geburt' },
        { id: 'c', label: 'Komplette Erblindung ab dem 40. Lebensjahr' },
        { id: 'd', label: 'Nachtblindheit' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der graue Star trübte Monets Linse und verschob seine Farbwahrnehmung stark ins Gelb-Bräunliche — trotzdem malte er auf riesigen Leinwänden weiter.',
    },
    {
      id: 'monet-tf-stop-painting',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Monets Spätwerk:',
      contextBadge: 'Späte Jahre',
      statement:
        'Wegen des grauen Stars gab Monet die Malerei im Alter komplett auf und schuf nur noch winzige Bleistiftskizzen.',
      isTrue: false,
      explanation:
        'Falsch! Monet malte trotz grauem Star unermüdlich weiter — oft sogar auf riesigen Leinwänden, die fast abstrakt und traumhaft wirken.',
    },
    {
      id: 'monet-mc-modern-artists',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Welche modernen Künstler wurden laut deinen Notizen stark von Claude Monet beeinflusst?',
      options: [
        { id: 'a', label: 'Mark Rothko, Jackson Pollock und Gerhard Richter' },
        { id: 'b', label: 'Leonardo da Vinci, Michelangelo und Raffael' },
        { id: 'c', label: 'Albrecht Dürer und Sandro Botticelli' },
        { id: 'd', label: 'Phidias und Polyklet' },
      ],
      correctOptionId: 'a',
      explanation:
        'Monets späte, perspektivlose Seerosen-Farbfelder schlugen die direkte Brücke zu Rothko (Farbfelder), Pollock (All-Over) und Gerhard Richter.',
    },
    {
      id: 'monet-slider-death',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr starb Claude Monet in seinem geliebten Giverny?',
      min: 1880,
      max: 1960,
      step: 1,
      unit: '',
      targetValue: 1926,
      tolerance: 4,
      explanation:
        'Claude Monet lebte von 1840 bis 1926 — er wurde 86 Jahre alt und liegt in Giverny begraben.',
    },
    {
      id: 'monet-fb-bridge',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Welches berühmte Bauwerk ließ Monet über seinen Seerosenteich in Giverny bauen?',
      sentenceBefore: 'Seinen Teich in Giverny schmückte Monet mit einer',
      sentenceAfter: 'Brücke.',
      canonicalAnswer: 'japanischen',
      acceptedAnswers: ['japanischen', 'japanische', 'japanisch'],
      wordBank: ['japanischen', 'römischen', 'gotischen', 'venezianischen'],
      explanation:
        'Monet liebte japanische Kunst und ließ in Giverny eine ikonische grüne japanische Brücke über den Seerosenteich bauen.',
    },
    {
      id: 'monet-tf-rouen-series',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Beurteile diese Aussage zu Monets Serien:',
      contextBadge: 'Licht & Serien',
      statement:
        'In seinen Serien (z. B. Heuhaufen oder Kathedrale von Rouen) malte Monet oft exakt dasselbe Motiv — nur zu verschiedenen Tageszeiten und Lichtstimmungen.',
      isTrue: true,
      explanation:
        'Richtig! Sonnenaufgang, Nebel, Mittag oder Dämmerung verwandelten dasselbe Motiv komplett — diese Serien über den Augenblick machten Monet weltberühmt.',
    },
    {
      id: 'monet-mc-distance',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Wie muss man viele Gemälde von Monet betrachten, damit sich die Pinselstriche zum klaren Bild fügen?',
      options: [
        { id: 'a', label: 'Aus der Ferne — das Auge mischt die Farbtöne optisch zusammen' },
        { id: 'b', label: 'Mit einer Lupe aus 5 cm Abstand' },
        { id: 'c', label: 'Nur bei Kerzenlicht im dunklen Raum' },
        { id: 'd', label: 'Auf dem Kopf stehend' },
      ],
      correctOptionId: 'a',
      explanation:
        'Monet arbeitete mit sichtbaren Pinselstrichen und reinen Farbtönen nebeneinander, die erst aus der Distanz ein stimmiges Bild ergeben.',
    },
    {
      id: 'monet-ar-summary',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'active-recall',
      prompt:
        'Erkläre in eigenen Worten: Wie führte Monets Malweise von der Flucht aus dem Atelier bis zur abstrakten Kunst?',
      answerSummary:
        'Monet ging hinaus ins Freie, malte flüchtige Lichteindrücke in Serien („zwischen mir und dem Motiv“) und löste in seinen späten Giverny-Seerosen schließlich Horizont und Perspektive zugunsten reiner Farbe, Fläche und Spiegelung auf.',
      keyPoints: [
        'Bruch mit dem Atelier → Pleinair-Malerei & flüchtige Pinselstriche („Impression, Sonnenaufgang“, 1872).',
        'Licht-Serien (Kathedrale von Rouen, Getreideschober): das Licht selbst wird zum eigentlichen Motiv.',
        'Seerosen in Giverny: keine Perspektive mehr → direkter Vorläufer für Rothko, Pollock & Richter.',
      ],
      explanation:
        'Monet veränderte die Kunstgeschichte, indem er den Fokus vom festen Gegenstand auf Licht, Wahrnehmung und reine Farbfläche verschob.',
    },
  ],

  /* ============================================================================
   * 2. MICHELANGELO (+12 varied questions -> 17 total in pool)
   * ============================================================================ */
  'kunst-michelangelo': [
    {
      id: 'mich-mc-self-id',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Als was sah sich Michelangelo selbst zeitlebens in erster Linie — obwohl er auch weltberühmte Fresken malte?',
      options: [
        { id: 'a', label: 'Als Bildhauer (Arbeit mit Marmor)' },
        { id: 'b', label: 'Als Porträtmaler' },
        { id: 'c', label: 'Als Musiker und Komponist' },
        { id: 'd', label: 'Als Buchdrucker' },
      ],
      correctOptionId: 'a',
      explanation:
        'Michelangelo verstand sich vor allem als Bildhauer — er sagte sinngemäß, er befreie die Figur nur aus dem Marmorblock.',
    },
    {
      id: 'mich-fb-carrara',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Aus welchem berühmten italienischen Ort bezog Michelangelo seinen weißen Marmor?',
      sentenceBefore: 'Michelangelo wählte seine Marmorblöcke persönlich in den Steinbrüchen von',
      sentenceAfter: 'aus.',
      canonicalAnswer: 'Carrara',
      acceptedAnswers: ['carrara'],
      wordBank: ['Carrara', 'Venedig', 'Neapel', 'Mailand'],
      explanation:
        'Der strahlend weiße Carrara-Marmor aus der nördlichen Toskana war das bevorzugte Material für Michelangelos Skulpturen.',
    },
    {
      id: 'mich-tf-david-moment',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zur berühmten „David“-Statue in Florenz:',
      contextBadge: 'Bildhauerei',
      statement:
        'Michelangelos „David“ zeigt den jungen Helden erst nach dem Sieg mit dem Kopf Goliaths zu seinen Füßen.',
      isTrue: false,
      explanation:
        'Falsch! Anders als ältere Künstler zeigte Michelangelo David im gespannten Moment VOR dem Kampf — konzentriert, mutig und voller innerer Spannung.',
    },
    {
      id: 'mich-mc-pieta-signed',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Was ist eine berühmte Besonderheit von Michelangelos „Pietà“ im Petersdom?',
      options: [
        { id: 'a', label: 'Es ist das einzige Werk, das Michelangelo jemals signiert hat' },
        { id: 'b', label: 'Sie besteht komplett aus vergoldeter Bronze' },
        { id: 'c', label: 'Er schuf sie erst kurz vor seinem Tod mit 88 Jahren' },
        { id: 'd', label: 'Sie steht in der Uffizien-Galerie in Florenz' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der junge Michelangelo meißelte seinen Namen quer über Marias Brustband, nachdem Besucher die Pietà fälschlich einem anderen Bildhauer zugeschrieben hatten.',
    },
    {
      id: 'mich-fb-sistine-patron',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Welche Familie förderte den jungen Michelangelo entscheidend in Florenz?',
      sentenceBefore: 'In Florenz wurde der junge Michelangelo von der mächtigen Bankiersfamilie der',
      sentenceAfter: 'gefördert.',
      canonicalAnswer: 'Medici',
      acceptedAnswers: ['medici', 'de medici'],
      wordBank: ['Medici', 'Borgia', 'Habsburger', 'Sforza'],
      explanation:
        'Die Medici nahmen Michelangelo in ihren Palast auf, ließen ihn antike Skulpturen studieren und prägten seinen Aufstieg.',
    },
    {
      id: 'mich-mc-sistine-posture',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Wie malte Michelangelo vier Jahre lang die riesige Decke der Sixtinischen Kapelle?',
      options: [
        { id: 'a', label: 'Stehend auf hohen Gerüsten mit nach oben gebogenem Nacken' },
        { id: 'b', label: 'Gemütlich im Liegen auf einem gepolsterten Brett' },
        { id: 'c', label: 'Auf Leinwand am Boden, die später hochgeklebt wurde' },
        { id: 'd', label: 'Mit einem 10 Meter langen Verlängerungspinsel vom Boden' },
      ],
      correctOptionId: 'a',
      explanation:
        'Ein verbreiteter Mythos besagt, er habe gelegen — tatsächlich stand Michelangelo auf selbst entworfenen Gerüsten und malte mit schmerzhaft überstrecktem Kopf nach oben.',
    },
    {
      id: 'mich-fb-st-peters',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Welches weltberühmte Bauwerk in Rom prägte Michelangelo im hohen Alter als Chefarchitekt?',
      sentenceBefore: 'Als über 70-jähriger Chefarchitekt entwarf Michelangelo die gewaltige Kuppel des',
      sentenceAfter: 'in Rom.',
      canonicalAnswer: 'Petersdoms',
      acceptedAnswers: ['petersdoms', 'petersdom', 'st peter', 'st. peter'],
      wordBank: ['Petersdoms', 'Kolosseums', 'Pantheons', 'Dogenpalasts'],
      explanation:
        'Die monumentale Kuppel des Petersdoms im Vatikan ist bis heute das prägende Wahrzeichen der römischen Skyline.',
    },
    {
      id: 'mich-tf-leonardo-rival',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage über Michelangelo und Leonardo da Vinci:',
      contextBadge: 'Renaissance-Rivalität',
      statement:
        'Michelangelo und der ältere Leonardo da Vinci arbeiteten zeitweise gleichzeitig in Florenz und waren scharfe künstlerische Rivalen.',
      isTrue: true,
      explanation:
        'Richtig! Der über 20 Jahre jüngere Michelangelo und Leonardo da Vinci lieferten sich in Florenz sogar einen legendären Wettstreit um monumentale Wandgemälde im Palazzo Vecchio.',
    },
    {
      id: 'mich-slider-david-height',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt: 'Wie hoch ist Michelangelos monumentale Marmorstatue „David“ (ohne Sockel) ungefähr in Zentimetern?',
      min: 200,
      max: 700,
      step: 10,
      unit: 'cm',
      targetValue: 517,
      tolerance: 45,
      explanation:
        'Der „David“ ist gewaltige 5,17 Meter (517 cm) hoch und über 5,5 Tonnen schwer — aus einem einzigen zuvor verworfenen Marmorblock gemeißelt.',
    },
    {
      id: 'mich-mc-creation-adam',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Was passiert genau zwischen den Fingern von Gott und Adam in Michelangelos „Erschaffung Adams“?',
      options: [
        { id: 'a', label: 'Die Finger berühren sich knapp NICHT — ein spannungsvoller Funke des Lebens' },
        { id: 'b', label: 'Sie schütteln sich kräftig die Hand' },
        { id: 'c', label: 'Gott überreicht Adam eine steinerne Gesetzestafel' },
        { id: 'd', label: 'Adam hält einen Pinsel und malt das Universum' },
      ],
      correctOptionId: 'a',
      explanation:
        'Genau dieser winzige Spalt zwischen den Fingerspitzen erzeugt die berühmteste elektrische Spannung der gesamten Kunstgeschichte.',
    },
    {
      id: 'mich-tf-age',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Michelangelos Lebensspanne:',
      contextBadge: 'Biografie',
      statement: 'Michelangelo starb schon jung mit knapp 37 Jahren, ähnlich wie Raffael.',
      isTrue: false,
      explanation:
        'Falsch! Michelangelo wurde für die Renaissance außergewöhnlich alt: Er lebte fast 89 Jahre (1475–1564) und arbeitete bis wenige Tage vor seinem Tod.',
    },
    {
      id: 'mich-ar-universal',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'active-recall',
      prompt:
        'Nenne drei völlig unterschiedliche Kunstgattungen, in denen Michelangelo unsterbliche Meisterwerke schuf — jeweils mit 1 Werk!',
      answerSummary:
        'Bildhauerei (David & Pietà), Malerei/Fresko (Decke der Sixtinischen Kapelle & Jüngstes Gericht) und Architektur (Kuppel des Petersdoms in Rom).',
      keyPoints: [
        'Bildhauerei: David (Florenz) & Pietà (Petersdom).',
        'Malerei: Sixtinische Kapelle (Erschaffung Adams).',
        'Architektur: Kuppel des Petersdoms im Vatikan.',
      ],
      explanation:
        'Zusammen mit Leonardo da Vinci verkörpert Michelangelo das Renaissance-Ideal des „Uomo Universale“ (Universalgenie).',
    },
  ],

  /* ============================================================================
   * 3. LEONARDO DA VINCI (+12 varied questions -> 17 total in pool)
   * ============================================================================ */
  'kunst-leonardo-da-vinci': [
    {
      id: 'leo-mc-sfumato',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Was beschreibt die von Leonardo perfektionierte Maltechnik „Sfumato“ (z. B. bei der Mona Lisa)?',
      options: [
        { id: 'a', label: 'Rauchig-weiche Übergänge ohne harte Umrisslinien' },
        { id: 'b', label: 'Dicke, grobe Farbflecken mit dem Spachtel' },
        { id: 'c', label: 'Aufkleben von Blattgold auf Holztafeln' },
        { id: 'd', label: 'Reine Schwarz-Weiß-Radierungen auf Kupfer' },
      ],
      correctOptionId: 'a',
      explanation:
        '„Sfumato“ (ital. für „verraucht“) lässt Licht, Schatten und Konturen wie Rauch ineinanderfließen — daher wirkt das Lächeln der Mona Lisa so geheimnisvoll.',
    },
    {
      id: 'leo-fb-mirror',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Vervollständige den Fakt über Leonardos berühmte Notizbücher:',
      sentenceBefore: 'Als Linkshänder schrieb Leonardo fast alle seine tausenden Seiten Notizen in',
      sentenceAfter: 'von rechts nach links.',
      canonicalAnswer: 'Spiegelschrift',
      acceptedAnswers: ['spiegelschrift'],
      wordBank: ['Spiegelschrift', 'Keilschrift', 'Latein-Druckschrift', 'Geheimzahlen'],
      explanation:
        'Spiegelschrift verhinderte beim Linkshänder Leonardo das Verwischen der Tinte — und schützte zugleich seine Ideen vor neugierigen Blicken.',
    },
    {
      id: 'leo-tf-finished',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Leonardo da Vincis Gemälden:',
      contextBadge: 'Werkverzeichnis',
      statement:
        'Leonardo war extrem produktiv und hinterließ über 500 vollständig fertiggestellte Ölgemälde.',
      isTrue: false,
      explanation:
        'Falsch! Leonardo war ein Perfektionist und rastloser Forscher — es existieren heute nur etwa 15 bis 20 anerkannte Gemälde von ihm, viele blieben unvollendet.',
    },
    {
      id: 'leo-mc-last-supper-tech',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Warum begann Leonardos „Das letzte Abendmahl“ in Mailand schon wenige Jahre nach der Fertigstellung zu bröckeln?',
      options: [
        { id: 'a', label: 'Er experimentierte mit Öl/Tempera auf trockener Wand statt klassischem Fresko' },
        { id: 'b', label: 'Es wurde im Freien direkt am Meer gemalt' },
        { id: 'c', label: 'Er verwendete Wasserfarben auf Papier' },
        { id: 'd', label: 'Ein Erdbeben zerstörte die Kirche im Jahr 1500' },
      ],
      correctOptionId: 'a',
      explanation:
        'Weil klassisches Fresko schnelles Malen auf feuchtem Putz erfordert, experimentierte Leonardo mit Öl-Tempera auf trockenem Putz — perfekt für Details, aber fatal für die Haltbarkeit.',
    },
    {
      id: 'leo-fb-vitruv',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'Wie heißt Leonardos weltberühmte Proportionsstudie eines Mannes in Kreis und Quadrat?',
      sentenceBefore: 'Leonardos Proportionszeichnung verbindet Kunst und Mathematik im',
      sentenceAfter: 'Menschen.',
      canonicalAnswer: 'Vitruvianischen',
      acceptedAnswers: ['vitruvianischen', 'vitruvianischer', 'vitruv'],
      wordBank: ['Vitruvianischen', 'Florentinischen', 'Römischen', 'Sokratischen'],
      explanation:
        'Benannt nach dem römischen Architekten Vitruv zeigt der „Vitruvianische Mensch“ die idealen Körperproportionen im Zusammenspiel von Kreis (Nabel) und Quadrat.',
    },
    {
      id: 'leo-mc-france-death',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Wo verbrachte Leonardo da Vinci seine letzten Lebensjahre (bis 1519) als Gast von König Franz I.?',
      options: [
        { id: 'a', label: 'In Frankreich (Schloss Clos Lucé bei Amboise)' },
        { id: 'b', label: 'In London am Hof von Heinrich VIII.' },
        { id: 'c', label: 'In Madrid bei den spanischen Königen' },
        { id: 'd', label: 'In Venedig im Dogenpalast' },
      ],
      correctOptionId: 'a',
      explanation:
        'König Franz I. holte den alten Leonardo nach Frankreich — und genau deshalb hängt die Mona Lisa heute im Pariser Louvre!',
    },
    {
      id: 'leo-tf-anatomy',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Leonardos Anatomie-Studien:',
      contextBadge: 'Wissenschaft',
      statement:
        'Leonardo sezierte heimlich über 30 menschliche Leichname, um Muskeln, Sehnen, Herzklappen und Knochen exakt zu zeichnen.',
      isTrue: true,
      explanation:
        'Richtig! Seine anatomischen Zeichnungen waren ihrer Zeit um Jahrhunderte voraus — sogar seine Skizzen der Herzklappen erwiesen sich als medizinisch präzise.',
    },
    {
      id: 'leo-fb-louvre',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'fill-blank',
      prompt: 'In welchem Pariser Museum hängt Leonardos Mona Lisa heute?',
      sentenceBefore: 'Die Mona Lisa gehört heute zu den berühmtesten Werken im Pariser',
      sentenceAfter: '.',
      canonicalAnswer: 'Louvre',
      acceptedAnswers: ['louvre'],
      wordBank: ['Louvre', 'Prado', 'Uffizien', 'Orangerie'],
      explanation:
        'Da Leonardo die Mona Lisa mit nach Frankreich nahm und sie in den Besitz von König Franz I. überging, ist sie heute im Louvre zu sehen.',
    },
    {
      id: 'leo-mc-inventions',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'multiple-choice',
      prompt: 'Welche visionäre Erfindung skizzierte Leonardo bereits um 1485–1500 in seinen Notizbüchern?',
      options: [
        { id: 'a', label: 'Luftschraube (Vorläufer des Hubschraubers), Fallschirm & Fluggeräte' },
        { id: 'b', label: 'Mikrochip und Glasfaserkabel' },
        { id: 'c', label: 'Dampflokomotive mit Stahlkessel' },
        { id: 'd', label: 'Glühbirne mit Wolframfaden' },
      ],
      correctOptionId: 'a',
      explanation:
        'Leonardo beobachtete Vögel und entwarf Flugmaschinen, Fallschirm, Luftschraube, Tauchgerät und mechanische Brücken — oft scheiterte ein Bau nur an fehlenden leichten Antrieben.',
    },
    {
      id: 'leo-slider-birth',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr wurde Leonardo in Vinci (Toskana) geboren?',
      min: 1400,
      max: 1520,
      step: 1,
      unit: '',
      targetValue: 1452,
      tolerance: 6,
      explanation: 'Leonardo da Vinci wurde 1452 in Vinci geboren und starb 1519 in Amboise (Frankreich).',
    },
    {
      id: 'leo-tf-da-vinci-name',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Leonardos Namen:',
      contextBadge: 'Herkunft',
      statement: '„da Vinci“ war kein klassischer Familienname, sondern bedeutet einfach „aus Vinci“.',
      isTrue: true,
      explanation:
        'Richtig! Als unehelicher Sohn eines Notars trug Leonardo den Herkunftsnamen seines Heimatortes Vinci nahe Florenz.',
    },
    {
      id: 'leo-ar-universal',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'active-recall',
      prompt: 'Warum gilt Leonardo da Vinci als der Prototyp des „Universalgenies“ der Renaissance?',
      answerSummary:
        'Er verband Kunst und Naturwissenschaft untrennbar: Malerei (Sfumato, Perspektive), Anatomie, Ingenieurwesen, Optik und Flugstudien speisten sich gegenseitig aus genauer Naturbeobachtung.',
      keyPoints: [
        'Maler: Mona Lisa (Sfumato), Das letzte Abendmahl (Zentralperspektive).',
        'Wissenschaftler: Anatomie-Sezierungen, Optik, Wasserströmungen.',
        'Erfinder: Fluggeräte, Luftschraube, Fallschirm in Spiegelschrift-Notizbüchern.',
      ],
      explanation:
        'Für Leonardo war das Auge das wichtigste Werkzeug des Wissens — „Saper vedere“ (Sehen können) verband seine Kunst mit seiner Forschung.',
    },
  ],

  /* ============================================================================
   * 4. USA — ATLAS & FLAGGE (+12 varied questions -> 17 total in pool)
   * ============================================================================ */
  'geografie-usa-atlas-und-flagge': [
    {
      id: 'usa-mc-capital',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Welche Stadt ist die Hauptstadt der USA — und welcher klassische Irrtum passiert dabei oft?',
      options: [
        { id: 'a', label: 'Washington, D.C. (oft verwechselt mit New York City)' },
        { id: 'b', label: 'New York City (oft verwechselt mit Los Angeles)' },
        { id: 'c', label: 'Chicago (oft verwechselt mit Boston)' },
        { id: 'd', label: 'Philadelphia (oft verwechselt mit Washington)' },
      ],
      correctOptionId: 'a',
      explanation:
        'New York ist zwar die größte Metropole, aber die politische Hauptstadt ist seit 1800 Washington, D.C. (District of Columbia).',
    },
    {
      id: 'usa-fb-stripes',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'fill-blank',
      prompt: 'Wofür stehen die 13 rot-weißen Streifen auf der US-Flagge?',
      sentenceBefore: 'Die 13 Streifen der US-Flagge stehen für die 13 ursprünglichen',
      sentenceAfter: ', die 1776 die USA gründeten.',
      canonicalAnswer: 'Gründerkolonien',
      acceptedAnswers: ['gründerkolonien', 'kolonien', 'gründerstaaten', 'bundesstaaten'],
      wordBank: ['Gründerkolonien', 'Flüsse', 'Präsidenten', 'Ozeane'],
      explanation:
        'Während die Sterne mit jedem neuen Staat auf heute 50 anwuchsen, erinnern die 13 Streifen dauerhaft an die 13 Gründungskolonien.',
    },
    {
      id: 'usa-tf-missouri',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'true-false',
      prompt: 'Faktencheck zum längsten Fluss der USA:',
      contextBadge: 'Geografie-Mythos',
      statement: 'Der Mississippi ist allein gemessen länger als der Missouri.',
      isTrue: false,
      explanation:
        'Falsch! Der Missouri ist mit ca. 3.767 km knapp länger als der Mississippi allein — zusammen bilden sie das gigantische Mississippi-Missouri-Flusssystem.',
    },
    {
      id: 'usa-mc-largest-state',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Welcher US-Bundesstaat ist flächenmäßig mit Abstand der größte — und liegt gar nicht im Kernland?',
      options: [
        { id: 'a', label: 'Alaska (mehr als doppelt so groß wie Texas!)' },
        { id: 'b', label: 'Texas' },
        { id: 'c', label: 'Kalifornien' },
        { id: 'd', label: 'Montana' },
      ],
      correctOptionId: 'a',
      explanation:
        'Alaska im Nordwesten ist riesig (~1,72 Mio. km², fast 5× Deutschland) und beheimatet auch den höchsten Berg Nordamerikas, den Denali.',
    },
    {
      id: 'usa-fb-denali',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'fill-blank',
      prompt: 'Wie heißt der höchste Berg der USA (6.190 m) in Alaska?',
      sentenceBefore: 'Der höchste Berg der USA und ganz Nordamerikas ist der',
      sentenceAfter: 'in Alaska.',
      canonicalAnswer: 'Denali',
      acceptedAnswers: ['denali', 'mount mckinley', 'mckinley'],
      wordBank: ['Denali', 'Mount Rainier', 'Mount Whitney', 'Pikes Peak'],
      explanation:
        'Der Denali in Alaska ragt 6.190 Meter in den Himmel und ist damit deutlich höher als die Gipfel der Rocky Mountains im Kernland.',
    },
    {
      id: 'usa-mc-world-rank',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Auf welchem Platz stehen die USA weltweit bei Fläche UND Bevölkerung?',
      options: [
        { id: 'a', label: 'Platz 3 (nach Fläche hinter Russland & Kanada; bei Bevölkerung hinter Indien & China)' },
        { id: 'b', label: 'Platz 1 bei Fläche und Platz 1 bei Bevölkerung' },
        { id: 'c', label: 'Platz 5 bei Fläche und Platz 2 bei Bevölkerung' },
        { id: 'd', label: 'Platz 2 bei Fläche und Platz 6 bei Bevölkerung' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die USA sind sowohl eines der flächengrößten Länder (Platz 3/4) als auch das drittbevölkerungsreichste Land der Erde (~335 Mio. Menschen).',
    },
    {
      id: 'usa-tf-hawaii',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage über Hawaii:',
      contextBadge: '50 Bundesstaaten',
      statement: 'Hawaii liegt mitten im Pazifik und trat 1959 als 50. und jüngster Bundesstaat den USA bei.',
      isTrue: true,
      explanation:
        'Richtig! Erst 1959 wurden erst Alaska (49.) und kurz darauf Hawaii (50.) zu Bundesstaaten — seitdem trägt die Flagge 50 Sterne.',
    },
    {
      id: 'usa-mc-oceans',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Welche beiden Weltmeere begrenzen das US-Kernland im Osten und im Westen?',
      options: [
        { id: 'a', label: 'Atlantik im Osten, Pazifik im Westen' },
        { id: 'b', label: 'Pazifik im Osten, Atlantik im Westen' },
        { id: 'c', label: 'Indischer Ozean im Osten, Atlantik im Westen' },
        { id: 'd', label: 'Mittelmeer im Osten, Nordpolarmeer im Westen' },
      ],
      correctOptionId: 'a',
      explanation:
        '„From sea to shining sea“: Im Osten liegt der Atlantik (New York, Washington), im Westen der Pazifik (Kalifornien, Hawaii).',
    },
    {
      id: 'usa-fb-flag-colors',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'fill-blank',
      prompt: 'Wofür steht die Farbe Blau im Sternenfeld der US-Flagge?',
      sentenceBefore: 'Auf der US-Flagge symbolisiert Rot Tapferkeit, Weiß Reinheit und Blau',
      sentenceAfter: '(sowie Wachsamkeit & Ausdauer).',
      canonicalAnswer: 'Gerechtigkeit',
      acceptedAnswers: ['gerechtigkeit', 'wachsamkeit', 'ausdauer'],
      wordBank: ['Gerechtigkeit', 'Reichtum', 'Ozeane', 'Königtum'],
      explanation:
        'Die drei Farben tragen klassische Symbolik: Rot = Mut/Tapferkeit, Weiß = Reinheit/Unschuld, Blau = Gerechtigkeit & Ausdauer.',
    },
    {
      id: 'usa-mc-neighbors',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Welche beiden direkten Landnachbarn haben die Vereinigten Staaten?',
      options: [
        { id: 'a', label: 'Kanada im Norden und Mexiko im Süden' },
        { id: 'b', label: 'Kanada im Süden und Brasilien im Norden' },
        { id: 'c', label: 'Mexiko im Norden und Kuba im Osten' },
        { id: 'd', label: 'Grönland im Norden und Panama im Süden' },
      ],
      correctOptionId: 'a',
      explanation:
        'Mit Kanada teilen die USA die längste unbefestigte Grenze der Welt im Norden; im Süden grenzen sie an Mexiko.',
    },
    {
      id: 'usa-slider-states',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr wurde die US-Unabhängigkeitserklärung unterzeichnet (13 Gründerkolonien)?',
      min: 1700,
      max: 1850,
      step: 1,
      unit: '',
      targetValue: 1776,
      tolerance: 5,
      explanation:
        'Am 4. Juli 1776 erklärten die 13 Kolonien ihre Unabhängigkeit von Großbritannien.',
    },
    {
      id: 'usa-mc-mountains',
      lessonId: 'geografie-usa-atlas-und-flagge',
      categoryId: 'geografie',
      type: 'multiple-choice',
      prompt: 'Wie heißen die beiden großen Gebirgszüge im Westen und im Osten des US-Kernlands?',
      options: [
        { id: 'a', label: 'Rocky Mountains im Westen, Appalachen im Osten' },
        { id: 'b', label: 'Anden im Westen, Alpen im Osten' },
        { id: 'c', label: 'Appalachen im Westen, Ural im Osten' },
        { id: 'd', label: 'Himalaya im Westen, Pyrenäen im Osten' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die jungen, hohen Rocky Mountains prägen den Westen, während die älteren, sanfteren Appalachen nahe der Ostküste verlaufen.',
    },
  ],

  /* ============================================================================
   * 5. SOKRATES (+10 varied questions)
   * ============================================================================ */
  'philosophie-sokrates-kunst-des-fragens': [
    {
      id: 'sok-mc-written',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      prompt: 'Wie viele eigene Bücher hat Sokrates selbst niedergeschrieben?',
      options: [
        { id: 'a', label: 'Kein einziges — wir kennen ihn vor allem durch seinen Schüler Platon' },
        { id: 'b', label: 'Über 40 dicke Lehrbücher' },
        { id: 'c', label: 'Genau 12 Dialoge auf Pergament' },
        { id: 'd', label: 'Seine komplette Autobiografie im Gefängnis' },
      ],
      correctOptionId: 'a',
      explanation:
        'Sokrates vertraute allein dem lebendigen Gespräch auf dem Marktplatz (Agora) — erst sein Schüler Platon hielt seine Dialoge schriftlich fest.',
    },
    {
      id: 'sok-fb-maieutik',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Mit welchem Beruf verglich Sokrates seine Fragekunst (Mäeutik)?',
      sentenceBefore: 'Sokrates nannte seine Methode Mäeutik — die geistige',
      sentenceAfter: ', weil er anderen half, Erkenntnis selbst zur Welt zu bringen.',
      canonicalAnswer: 'Hebammenkunst',
      acceptedAnswers: ['hebammenkunst', 'hebamme', 'geburtshilfe'],
      wordBank: ['Hebammenkunst', 'Schmiedekunst', 'Seefahrt', 'Baukunst'],
      explanation:
        'Wie seine Mutter, die Hebamme war, brachte Sokrates keine fertigen Antworten mit, sondern half dem Gegenüber durch gezielte Fragen zur eigenen Einsicht.',
    },
    {
      id: 'sok-tf-know-nothing',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zum berühmten Satz „Ich weiß, dass ich nichts weiß“:',
      contextBadge: 'Sokratische Weisheit',
      statement:
        'Das Orakel von Delphi nannte Sokrates deshalb am weisesten, weil er alle Fakten der Antike auswendig kannte.',
      isTrue: false,
      explanation:
        'Falsch! Sokrates war gerade deshalb weiser als selbstbewusste Besserwisser, weil er die Grenzen seines eigenen Wissens erkannte und nicht vorgab zu wissen, was er nicht wusste.',
    },
    {
      id: 'sok-mc-death',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      prompt: 'Wie starb Sokrates 399 v. Chr. nach dem Todesurteil eines Athener Gerichts?',
      options: [
        { id: 'a', label: 'Er trank freiwillig den Schierlingsbecher und lehnte die Flucht ab' },
        { id: 'b', label: 'Er floh rechtzeitig nach Sparta' },
        { id: 'c', label: 'Er fiel als Feldherr in einer Seeschlacht' },
        { id: 'd', label: 'Er starb hochbetagt in Ägypten' },
      ],
      correctOptionId: 'a',
      explanation:
        'Obwohl Freunde seine Flucht vorbereitet hatten, blieb Sokrates seinen Prinzipien und den Gesetzen Athens treu und trank den giftigen Schierlingsbecher.',
    },
    {
      id: 'sok-fb-agora',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'fill-blank',
      prompt: 'Wo führte Sokrates am liebsten seine philosophischen Streitgespräche?',
      sentenceBefore: 'Sokrates sprach Handwerker, Politiker und Bürger direkt auf der Athener',
      sentenceAfter: '(dem Marktplatz) an.',
      canonicalAnswer: 'Agora',
      acceptedAnswers: ['agora'],
      wordBank: ['Agora', 'Akropolis', 'Arena', 'Bibliothek'],
      explanation:
        'Philosophie gehörte für Sokrates mitten ins echte Leben auf die Agora — nicht in abgehobene Elfenbeintürme.',
    },
    {
      id: 'sok-mc-gadfly',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      prompt: 'Mit welchem Tier verglich Sokrates sich selbst vor Gericht gegenüber dem „trägen Pferd“ Athen?',
      options: [
        { id: 'a', label: 'Mit einer lästigen Stechfliege (Bremse), die die Stadt wachhält' },
        { id: 'b', label: 'Mit einem stillen Löwen' },
        { id: 'c', label: 'Mit einem Adler über dem Olymp' },
        { id: 'd', label: 'Mit einer weisen Schildkröte' },
      ],
      correctOptionId: 'a',
      explanation:
        'Als „Bremse“ stach Sokrates unbequem nach, damit die Bürger ihre Vorurteile hinterfragten und moralisch wach blieben.',
    },
    {
      id: 'sok-tf-sophists',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage über Sokrates und die Sophisten:',
      contextBadge: 'Antike Debatte',
      statement:
        'Im Gegensatz zu vielen Sophisten verlangte Sokrates kein hohes Honorar und suchte nach Wahrheit statt bloßem Rechtbehalten.',
      isTrue: true,
      explanation:
        'Richtig! Während Sophisten Rhetorik gegen Geld lehrten, um jede Debatte zu gewinnen, ging es Sokrates um ehrliche Wahrheitssuche und Tugend.',
    },
    {
      id: 'sok-mc-chain',
      lessonId: 'philosophie-sokrates-kunst-des-fragens',
      categoryId: 'philosophie',
      type: 'multiple-choice',
      prompt: 'Welche berühmte Lehrer-Schüler-Kette begann mit Sokrates?',
      options: [
        { id: 'a', label: 'Sokrates → Platon → Aristoteles' },
        { id: 'b', label: 'Aristoteles → Sokrates → Kant' },
        { id: 'c', label: 'Platon → Sokrates → Nietzsche' },
        { id: 'd', label: 'Sokrates → Homer → Cäsar' },
      ],
      correctOptionId: 'a',
      explanation:
        'Sokrates prägte Platon, Platon gründete die Akademie und lehrte Aristoteles — das Fundament der gesamten westlichen Philosophie.',
    },
  ],

  /* ============================================================================
   * 6. DIE DAMPFMASCHINE (+10 varied questions)
   * ============================================================================ */
  'technologie-die-dampfmaschine': [
    {
      id: 'dampf-mc-watt',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'multiple-choice',
      prompt: 'Welche entscheidende Erfindung machte James Watt 1769 weltberühmt — und sparte rund 75 % Kohle?',
      options: [
        { id: 'a', label: 'Der getrennte (externe) Kondensator, sodass der Zylinder heiß bleibt' },
        { id: 'b', label: 'Die allererste Dampfmaschine der Menschheit aus dem Nichts' },
        { id: 'c', label: 'Der elektrische Generator mit Kupfermagneten' },
        { id: 'd', label: 'Der Viertakt-Benzinmotor' },
      ],
      correctOptionId: 'a',
      explanation:
        'Newcomens ältere Maschine kühlte bei jedem Hub den gesamten Zylinder ab. Watts getrennter Kondensator hielt den Zylinder permanent heiß — der Durchbruch!',
    },
    {
      id: 'dampf-tf-inventor',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'true-false',
      prompt: 'Faktencheck zur Geschichte der Dampfmaschine:',
      contextBadge: 'Technik-Mythos',
      statement: 'James Watt hat die Dampfmaschine komplett allein als Erster erfunden.',
      isTrue: false,
      explanation:
        'Falsch! Thomas Newcomen baute bereits 1712 funktionierende Dampfmaschinen zum Abpumpen von Grubenwasser — James Watt verbesserte sie revolutionär.',
    },
    {
      id: 'dampf-fb-newcomen',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'fill-blank',
      prompt: 'Wofür wurden die ersten Dampfmaschinen (Newcomen, 1712) ursprünglich eingesetzt?',
      sentenceBefore: 'Die frühesten Dampfmaschinen pumpten Wasser aus tiefen englischen',
      sentenceAfter: '.',
      canonicalAnswer: 'Kohlebergwerken',
      acceptedAnswers: ['kohlebergwerken', 'bergwerken', 'kohlegruben', 'gruben', 'minen'],
      wordBank: ['Kohlebergwerken', 'Windmühlen', 'Eisenbahnen', 'Kriegsschiffen'],
      explanation:
        'Weil Grundwasser die tieferen Kohleflöze überflutete, brauchte man kräftige Pumpen — so entstand die erste Dampfmaschine direkt am Brennstoff.',
    },
    {
      id: 'dampf-mc-unit',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'multiple-choice',
      prompt: 'Welche physikalische Einheit trägt bis heute James Watts Namen — und welche Einheit erfand er fürs Marketing?',
      options: [
        { id: 'a', label: 'Watt (Leistung) — und er prägte die „Pferdestärke“ (PS) als Vergleich' },
        { id: 'b', label: 'Volt (Spannung) — und er prägte das „Kilogramm“' },
        { id: 'c', label: 'Hertz (Frequenz) — und er prägte das „Bar“' },
        { id: 'd', label: 'Newton (Kraft) — und er prägte die „Meile“' },
      ],
      correctOptionId: 'a',
      explanation:
        'Um Kunden zu zeigen, wie viele Grubenpferde eine Maschine ersetzt, rechnete Watt die Leistung in „Horsepower“ (PS) um; später wurde die SI-Einheit Watt nach ihm benannt.',
    },
    {
      id: 'dampf-fb-energy',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'fill-blank',
      prompt: 'Welche Energieumwandlung macht eine Dampfmaschine im Kern?',
      sentenceBefore: 'Eine Dampfmaschine wandelt Wärmeenergie (über Wasserdampf) in mechanische',
      sentenceAfter: 'um.',
      canonicalAnswer: 'Bewegungsenergie',
      acceptedAnswers: ['bewegungsenergie', 'arbeit', 'bewegung', 'rotationsenergie'],
      wordBank: ['Bewegungsenergie', 'Kernenergie', 'Lichtenergie', 'Schallenergie'],
      explanation:
        'Wärme erzeugt expandierenden Wasserdampf → Druck bewegt den Kolben → Pleuelstange & Schwungrad erzeugen dauerhafte Drehbewegung.',
    },
    {
      id: 'dampf-tf-location',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'true-false',
      prompt: 'Prüfe diese Auswirkung der Dampfmaschine auf Städte und Fabriken:',
      contextBadge: 'Industrielle Revolution',
      statement:
        'Durch die Dampfmaschine waren Fabriken erstmals nicht mehr auf Flüsse und Wind angewiesen, sondern konnten überall gebaut werden.',
      isTrue: true,
      explanation:
        'Richtig! Die Unabhängigkeit von Wasserkraft ließ riesige Industriestädte, Eisenbahnen und Dampfschiffe entstehen.',
    },
    {
      id: 'dampf-mc-governor',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'multiple-choice',
      prompt: 'Wozu diente Watts berühmter Fliehkraftregler (die zwei rotierenden Metallkugeln)?',
      options: [
        { id: 'a', label: 'Er regelte automatisch die Dampfzufuhr für konstante Drehzahl' },
        { id: 'b', label: 'Er schaufelte automatisch Kohle in den Ofen' },
        { id: 'c', label: 'Er erzeugte laute Warnsignale für Lokführer' },
        { id: 'd', label: 'Er kühlte das Wasser im Kessel ab' },
      ],
      correctOptionId: 'a',
      explanation:
        'Drehte die Maschine zu schnell, stiegen die Kugeln durch Fliehkraft und drosselten das Dampfventil — einer der ersten automatischen Regelkreise der Technikgeschichte!',
    },
    {
      id: 'dampf-slider-patent',
      lessonId: 'technologie-die-dampfmaschine',
      categoryId: 'technologie',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr meldete James Watt sein bahnbrechendes Patent für den getrennten Kondensator an?',
      min: 1700,
      max: 1840,
      step: 1,
      unit: '',
      targetValue: 1769,
      tolerance: 6,
      explanation:
        '1769 erhielt James Watt das Patent für den separaten Kondensator — der Startschuss für die rasante Industrialisierung.',
    },
  ],

  /* ============================================================================
   * 7. JOHANN SEBASTIAN BACH (+8 varied questions)
   * ============================================================================ */
  'musik-johann-sebastian-bach': [
    {
      id: 'bach-mc-era',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Welcher Musikepoche gehört Johann Sebastian Bach (1685–1750) an?',
      options: [
        { id: 'a', label: 'Barock (sein Todesjahr 1750 gilt oft als Endpunkt der Epoche)' },
        { id: 'b', label: 'Wiener Klassik' },
        { id: 'c', label: 'Romantik' },
        { id: 'd', label: 'Impressionismus' },
      ],
      correctOptionId: 'a',
      explanation:
        'Bach ist der unerreichte Vollender des musikalischen Barocks — mit seinem Tod 1750 lässt die Musikgeschichte die Barockzeit enden.',
    },
    {
      id: 'bach-fb-polyphony',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'fill-blank',
      prompt: 'Wie nennt man Bachs kunstvolle Mehrstimmigkeit, bei der mehrere Melodien gleichberechtigt ineinandergreifen?',
      sentenceBefore: 'Bach war der größte Meister der',
      sentenceAfter: '(Mehrstimmigkeit) — besonders in seinen Fugen.',
      canonicalAnswer: 'Polyphonie',
      acceptedAnswers: ['polyphonie', 'kontrapunkt'],
      wordBank: ['Polyphonie', 'Monotonie', 'Improvisation', 'Atonalität'],
      explanation:
        'In einer polyphonen Fuge wandert ein Thema durch alle Stimmen, die sich wie kunstvolle Architektur überlagern.',
    },
    {
      id: 'bach-mc-leipzig',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Welches berühmte Amt hatte Bach ab 1723 bis zu seinem Tod in Leipzig inne?',
      options: [
        { id: 'a', label: 'Thomaskantor (Leiter des Thomanerchors & städtischer Musikdirektor)' },
        { id: 'b', label: 'Kaiserlicher Hofkapellmeister in Wien' },
        { id: 'c', label: 'Operndirektor in Venedig' },
        { id: 'd', label: 'Hofkomponist in Paris' },
      ],
      correctOptionId: 'a',
      explanation:
        '27 Jahre lang wirkte Bach als Thomaskantor in Leipzig — dort entstanden u. a. die Matthäus-Passion und hunderte Kantaten.',
    },
    {
      id: 'bach-tf-world-travel',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage über Bachs Reisen:',
      contextBadge: 'Biografie',
      statement:
        'Anders als Mozart verließ Bach den deutschen Sprachraum zeitlebens nie — er blieb immer in Mittel- und Norddeutschland.',
      isTrue: true,
      explanation:
        'Richtig! Eisenach, Ohrdruf, Lüneburg, Arnstadt, Mühlhausen, Weimar, Köthen und Leipzig lagen alle innerhalb eines relativ kleinen Radius in Deutschland.',
    },
    {
      id: 'bach-fb-wtc',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'fill-blank',
      prompt: 'Wie heißt Bachs berühmte Sammlung mit Präludien und Fugen durch alle 24 Dur- und Moll-Tonarten?',
      sentenceBefore: 'Mit dem',
      sentenceAfter: 'bewies Bach, dass man auf einem gestimmten Tasteninstrument in allen 24 Tonarten spielen kann.',
      canonicalAnswer: 'Wohltemperierten Klavier',
      acceptedAnswers: ['wohltemperierten klavier', 'wohltemperierte klavier'],
      wordBank: ['Wohltemperierten Klavier', 'Brandenburgischen Konzert', 'Goldberg-Variationen', 'Weihnachtsoratorium'],
      explanation:
        'Das „Wohltemperierte Klavier“ ist bis heute das „Alte Testament“ der Klavierliteratur.',
    },
    {
      id: 'bach-mc-rediscovery',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Wer löste 1829 mit der Wiederaufführung der Matthäus-Passion die große Bach-Renaissance aus?',
      options: [
        { id: 'a', label: 'Felix Mendelssohn Bartholdy' },
        { id: 'b', label: 'Antonio Vivaldi' },
        { id: 'c', label: 'Richard Wagner' },
        { id: 'd', label: 'Claude Debussy' },
      ],
      correctOptionId: 'a',
      explanation:
        'Nach Bachs Tod galt seine Musik lange als „altmodisch“, bis der erst 20-jährige Felix Mendelssohn Bartholdy 1829 die Matthäus-Passion in Berlin wiederaufführte.',
    },
    {
      id: 'bach-tf-children',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu Bachs Familie:',
      contextBadge: 'Musikerdynastie',
      statement: 'Bach hatte aus zwei Ehen insgesamt 20 Kinder, von denen mehrere selbst berühmte Komponisten wurden.',
      isTrue: true,
      explanation:
        'Richtig! Söhne wie Carl Philipp Emanuel Bach oder Johann Christian Bach waren zu ihrer Zeit sogar noch bekannter als ihr Vater.',
    },
    {
      id: 'bach-slider-death',
      lessonId: 'musik-johann-sebastian-bach',
      categoryId: 'musik',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr starb Johann Sebastian Bach in Leipzig (zugleich das symbolische Ende des Barocks)?',
      min: 1680,
      max: 1800,
      step: 1,
      unit: '',
      targetValue: 1750,
      tolerance: 5,
      explanation: 'Bach lebte von 1685 bis 1750 — genau 65 Jahre.',
    },
  ],

  /* ============================================================================
   * 8. WOLFGANG AMADEUS MOZART (+8 varied questions)
   * ============================================================================ */
  'musik-wolfgang-amadeus-mozart': [
    {
      id: 'moz-mc-era',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Zu welcher Epoche gehört Wolfgang Amadeus Mozart (1756–1791) gemeinsam mit Haydn und Beethoven?',
      options: [
        { id: 'a', label: 'Wiener Klassik' },
        { id: 'b', label: 'Barock' },
        { id: 'c', label: 'Spätromantik' },
        { id: 'd', label: 'Renaissance' },
      ],
      correctOptionId: 'a',
      explanation:
        'Haydn, Mozart und Beethoven bilden das berühmte Dreigestirn der Wiener Klassik: klare Formen, sangliche Melodien und perfekte Balance.',
    },
    {
      id: 'moz-fb-birthcity',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'fill-blank',
      prompt: 'In welcher Stadt wurde Wolfgang Amadeus Mozart 1756 geboren?',
      sentenceBefore: 'Mozart wurde 1756 in',
      sentenceAfter: 'geboren, brach aber später mit dem dortigen Erzbischof und ging als freier Künstler nach Wien.',
      canonicalAnswer: 'Salzburg',
      acceptedAnswers: ['salzburg'],
      wordBank: ['Salzburg', 'Wien', 'Prag', 'München'],
      explanation:
        'In Salzburg geboren, erlebte Mozart seine größten Erfolge und produktivsten Jahre später als freischaffender Komponist in Wien.',
    },
    {
      id: 'moz-mc-kv',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Wofür steht die Abkürzung „KV“ hinter fast jedem Werk von Mozart (z. B. KV 525)?',
      options: [
        { id: 'a', label: 'Köchelverzeichnis — das chronologische Werkverzeichnis seiner über 600 Werke' },
        { id: 'b', label: 'Kaiserliches Verzeichnis — nur für Opern in Wien' },
        { id: 'c', label: 'Klavier-Variationen' },
        { id: 'd', label: 'Konzert-Version' },
      ],
      correctOptionId: 'a',
      explanation:
        'Ludwig von Köchel ordnete 1862 alle über 600 Kompositionen Mozarts chronologisch vom KV 1 (Kindheit) bis KV 626 (Requiem).',
    },
    {
      id: 'moz-tf-salieri',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'true-false',
      prompt: 'Faktencheck zum berühmten Mozart-Mythos:',
      contextBadge: 'Mythos vs. Fakt',
      statement: 'Historisch ist bewiesen, dass der Hofkomponist Antonio Salieri Mozart vergiftet hat.',
      isTrue: false,
      explanation:
        'Falsch! Das Gift-Gerücht ist ein berühmter Mythos (popularisiert durch Theater & den Film „Amadeus“) — Mozart starb 1791 vermutlich an einer schweren Infektions-/Fieberkrankheit.',
    },
    {
      id: 'moz-fb-requiem',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'fill-blank',
      prompt: 'Welches geheimnisvolle Spätwerk blieb bei Mozarts frühem Tod 1791 unvollendet?',
      sentenceBefore: 'Kurz vor seinem Tod arbeitete Mozart fieberhaft an seinem unvollendeten',
      sentenceAfter: '(KV 626).',
      canonicalAnswer: 'Requiem',
      acceptedAnswers: ['requiem'],
      wordBank: ['Requiem', 'Don Giovanni', 'Figaro', 'Frühling'],
      explanation:
        'Die Totenmesse (Requiem) wurde von einem anonymen Auftraggeber bestellt und nach Mozarts Tod von seinem Schüler Süßmayr vollendet.',
    },
    {
      id: 'moz-mc-zauberfloete',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'multiple-choice',
      prompt: 'Welche weltberühmte deutschsprachige Oper brachte Mozart 1791 in Wien kurz vor seinem Tod zur Uraufführung?',
      options: [
        { id: 'a', label: 'Die Zauberflöte (mit Papageno & Königin der Nacht)' },
        { id: 'b', label: 'Der Ring des Nibelungen' },
        { id: 'c', label: 'Carmen' },
        { id: 'd', label: 'La Traviata' },
      ],
      correctOptionId: 'a',
      explanation:
        '„Die Zauberflöte“ verband volkstümliches Singspiel mit tiefer Aufklärungs-Symbolik und wurde sofort ein riesiger Publikumserfolg.',
    },
    {
      id: 'moz-slider-age',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'slider-estimate',
      prompt: 'Wie alt wurde Wolfgang Amadeus Mozart nur (1756–1791)?',
      min: 20,
      max: 75,
      step: 1,
      unit: 'Jahre',
      targetValue: 35,
      tolerance: 2,
      explanation:
        'Mozart starb mit nur 35 Jahren — und schuf dennoch über 600 Meisterwerke quer durch alle Gattungen!',
    },
    {
      id: 'moz-tf-wunderkind',
      lessonId: 'musik-wolfgang-amadeus-mozart',
      categoryId: 'musik',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage über Mozarts Kindheit:',
      contextBadge: 'Wunderkind',
      statement:
        'Schon als Kind reiste Mozart mit seinem Vater Leopold und seiner Schwester Nannerl jahrelang quer durch Europa an Fürstenhöfe.',
      isTrue: true,
      explanation:
        'Richtig! Bereits mit 5–6 Jahren komponierte er erste Stücke und verblüffte Höfe in Wien, Paris, London und Italien.',
    },
  ],

  /* ============================================================================
   * 9. BEKANNTE VOGELARTEN (+8 varied questions)
   * ============================================================================ */
  'natur-bekannte-vogelarten': [
    {
      id: 'vogel-mc-rotkehlchen',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'multiple-choice',
      prompt: 'Welcher kleine Singvogel trägt eine unverwechselbare orangerote Brust und singt oft bis in die Dämmerung?',
      options: [
        { id: 'a', label: 'Rotkehlchen' },
        { id: 'b', label: 'Blaumeise' },
        { id: 'c', label: 'Amsel' },
        { id: 'd', label: 'Kleiber' },
      ],
      correctOptionId: 'a',
      explanation:
        'Das Rotkehlchen erkennt man sofort an seiner leuchtend orangeroten Kehle und Brust sowie seinem melodischen, perlenden Gesang.',
    },
    {
      id: 'vogel-fb-kleiber',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'fill-blank',
      prompt: 'Welcher heimische Vogel kann als einziger kopfüber einen Baumstamm hinablaufen?',
      sentenceBefore: 'Der',
      sentenceAfter: 'ist der einzige heimische Vogel, der geschickt kopfüber am Stamm herunterklettert.',
      canonicalAnswer: 'Kleiber',
      acceptedAnswers: ['kleiber'],
      wordBank: ['Kleiber', 'Buntspecht', 'Kohlmeise', 'Buchfink'],
      explanation:
        'Dank extrem kräftiger Zehen klettert der blaugraue Kleiber mit schwarzem Augenstreif problemlos kopfüber — und „klebt“ seine Nisthöhle mit Lehm passgenau zu.',
    },
    {
      id: 'vogel-tf-amsel',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zur Amsel:',
      contextBadge: 'Bestimmungs-Check',
      statement: 'Bei der Amsel sind sowohl Männchen als auch Weibchen tiefschwarz mit leuchtend gelbem Schnabel.',
      isTrue: false,
      explanation:
        'Falsch! Nur das Amsel-Männchen ist tiefschwarz mit gelbem Schnabel — das Weibchen trägt ein schlichtes braunes Gefieder zur Tarnung beim Brüten.',
    },
    {
      id: 'vogel-mc-eisvogel',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'multiple-choice',
      prompt: 'Welcher heimische Vogel wird wegen seines leuchtend türkisblauen Rückens und pfeilschnellen Sturzflugs „fliegender Edelstein“ genannt?',
      options: [
        { id: 'a', label: 'Eisvogel' },
        { id: 'b', label: 'Eichelhäher' },
        { id: 'c', label: 'Stieglitz' },
        { id: 'd', label: 'Star' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Eisvogel lauert an klaren Bächen und taucht blitzschnell ins Wasser, um kleine Fische zu fangen.',
    },
    {
      id: 'vogel-mc-eichelhaeher',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'multiple-choice',
      prompt: 'Welcher Rabenvogel gilt als „Gärtner des Waldes“, weil er hunderte Eicheln versteckt und dabei junge Eichen pflanzt?',
      options: [
        { id: 'a', label: 'Eichelhäher (mit blau-schwarz gebänderten Flügelfedern)' },
        { id: 'b', label: 'Elster' },
        { id: 'c', label: 'Mauersegler' },
        { id: 'd', label: 'Zaunkönig' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Eichelhäher legt Wintervorräte aus Eicheln an — vergessene Eicheln keimen im Frühjahr und verjüngen ganze Wälder.',
    },
    {
      id: 'vogel-fb-kohlmeise',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'fill-blank',
      prompt: 'Woran unterscheidest du eine Kohlmeise sofort von einer Blaumeise?',
      sentenceBefore: 'Die größere Kohlmeise trägt eine tiefschwarze Kappe und einen breiten schwarzen',
      sentenceAfter: 'auf ihrer gelben Brust.',
      canonicalAnswer: 'Bauchstreifen',
      acceptedAnswers: ['bauchstreifen', 'streifen', 'längsstreifen', 'strich'],
      wordBank: ['Bauchstreifen', 'Schnabel', 'Ring', 'Fleck'],
      explanation:
        'Die Kohlmeise hat einen schwarzen Kopf und den markanten schwarzen Brust-/Bauchstreifen; die zierlichere Blaumeise trägt eine hellblaue Kappe.',
    },
    {
      id: 'vogel-tf-mauersegler',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'true-false',
      prompt: 'Prüfe diese verblüffende Aussage über den Mauersegler:',
      contextBadge: 'Rekord-Flieger',
      statement: 'Mauersegler können fast ihr gesamtes Leben in der Luft verbringen — sie fressen, paaren sich und schlafen sogar im Flug.',
      isTrue: true,
      explanation:
        'Richtig! Nur zum Brüten landen Mauersegler — ansonsten bleiben sie monatelang ununterbrochen in der Luft.',
    },
    {
      id: 'vogel-mc-zaunkoenig',
      lessonId: 'natur-bekannte-vogelarten',
      categoryId: 'natur',
      type: 'multiple-choice',
      prompt: 'Welcher winzige, kugelrunde braune Vogel trägt seinen Schwanz keck nach oben gestreckt und singt erstaunlich laut?',
      options: [
        { id: 'a', label: 'Zaunkönig' },
        { id: 'b', label: 'Haussperling (Spatz)' },
        { id: 'c', label: 'Stockente' },
        { id: 'd', label: 'Mäusebussard' },
      ],
      correctOptionId: 'a',
      explanation:
        'Der Zaunkönig wiegt unter 10 Gramm, gehört zu den kleinsten Vögeln Europas und schmettert dennoch ein verblüffend kräftiges Lied durchs Unterholz.',
    },
  ],

  /* ============================================================================
   * 10. STEINZEIT: VOM JÄGER UND SAMMLER ZUM BAUERN (+34 varied questions -> 40 TOTAL!)
   * ============================================================================ */
  'geschichte-steinzeit-jaeger-zu-bauern': [
    {
      id: 'sz-mc-name-origin',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Warum trägt die längste Epoche der Menschheitsgeschichte den Namen „Steinzeit“?',
      options: [
        { id: 'a', label: 'Weil die wichtigsten Werkzeuge der Menschen vor allem aus Stein bestanden' },
        { id: 'b', label: 'Weil es damals weltweit noch keine Bäume und kein Holz gab' },
        { id: 'c', label: 'Weil alle Menschen ausschließlich in steinernen Hochhäusern wohnten' },
        { id: 'd', label: 'Weil die ersten Münzen aus Kieselsteinen geprägt wurden' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Epoche heißt Steinzeit, weil vor allem die Werkzeuge (wie der Faustkeil) aus Stein bestanden — lange vor der Metallverarbeitung.',
    },
    {
      id: 'sz-fb-begin-years',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wann begann die Steinzeit ungefähr?',
      sentenceBefore: 'Die Steinzeit begann vor etwa',
      sentenceAfter: 'Millionen Jahren.',
      canonicalAnswer: '2,6',
      acceptedAnswers: ['2,6', '2.6'],
      wordBank: ['2,6', '0,5', '12,0', '65,0'],
      explanation:
        'Vor etwa 2,6 Millionen Jahren begannen die ersten Menschenarten der Gattung Homo in Afrika, gezielt Werkzeuge aus Stein herzustellen.',
    },
    {
      id: 'sz-mc-three-periods',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'In welche drei Hauptperioden wird die Steinzeit eingeteilt?',
      options: [
        { id: 'a', label: 'Altsteinzeit (Paläolithikum), Mittelsteinzeit (Mesolithikum), Jungsteinzeit (Neolithikum)' },
        { id: 'b', label: 'Frühsteinzeit, Bronzezeit, Eisenzeit' },
        { id: 'c', label: 'Eiszeit, Warmzeit, Antike' },
        { id: 'd', label: 'Höhlenzeit, Dorfzeit, Römerzeit' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die drei Hauptperioden der Steinzeit heißen Paläolithikum (Alt-), Mesolithikum (Mittel-) und Neolithikum (Jungsteinzeit).',
    },
    {
      id: 'sz-fb-palaeolithikum',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie lautet der Fachbegriff für die Altsteinzeit?',
      sentenceBefore: 'Der wissenschaftliche Fachbegriff für die Altsteinzeit lautet',
      sentenceAfter: '.',
      canonicalAnswer: 'Paläolithikum',
      acceptedAnswers: ['paläolithikum', 'palaeolithikum'],
      wordBank: ['Paläolithikum', 'Mesolithikum', 'Neolithikum', 'Mesopotamien'],
      explanation:
        'Paläo- bedeutet „alt“ und -lithos bedeutet „Stein“ — Paläolithikum ist also wörtlich die Altsteinzeit.',
    },
    {
      id: 'sz-fb-mesolithikum',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie lautet der Fachbegriff für die Mittelsteinzeit?',
      sentenceBefore: 'Die Übergangsperiode zwischen Alt- und Jungsteinzeit heißt Mittelsteinzeit oder',
      sentenceAfter: '.',
      canonicalAnswer: 'Mesolithikum',
      acceptedAnswers: ['mesolithikum'],
      wordBank: ['Mesolithikum', 'Paläolithikum', 'Neolithikum', 'Monolithikum'],
      explanation:
        'Meso- bedeutet „Mitte“ — das Mesolithikum bildet die Brücke nach der letzten Eiszeit zwischen Alt- und Jungsteinzeit.',
    },
    {
      id: 'sz-fb-neolithikum',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie lautet der Fachbegriff für die Jungsteinzeit?',
      sentenceBefore: 'Die Epoche, in der die Menschen sesshaft wurden, heißt Jungsteinzeit oder',
      sentenceAfter: '.',
      canonicalAnswer: 'Neolithikum',
      acceptedAnswers: ['neolithikum'],
      wordBank: ['Neolithikum', 'Paläolithikum', 'Mesolithikum', 'Antike'],
      explanation:
        'Neo- bedeutet „neu“ — im Neolithikum (Jungsteinzeit) fand die Neolithische Revolution statt.',
    },
    {
      id: 'sz-mc-homo-meaning',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Was bedeutet das lateinische Wort „Homo“ in Namen wie Homo erectus oder Homo sapiens?',
      options: [
        { id: 'a', label: 'Mensch' },
        { id: 'b', label: 'Jäger' },
        { id: 'c', label: 'Stein' },
        { id: 'd', label: 'Feuer' },
      ],
      correctOptionId: 'a',
      explanation:
        '„Homo“ heißt einfach „Mensch“ — mit Beginn der Steinzeit traten die ersten Menschenarten der Gattung Homo in Afrika auf.',
    },
    {
      id: 'sz-fb-origin-continent',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Von welchem Kontinent stammen die ersten Menschen ursprünglich?',
      sentenceBefore: 'Die ersten Menschenarten der Gattung Homo stammen ursprünglich aus',
      sentenceAfter: '.',
      canonicalAnswer: 'Afrika',
      acceptedAnswers: ['afrika', 'ostafrika'],
      wordBank: ['Afrika', 'Europa', 'Asien', 'Südamerika'],
      explanation:
        'Sowohl die ersten Vertreter der Gattung Homo als auch später unser direkter Vorfahre Homo sapiens entstanden ursprünglich in Afrika.',
    },
    {
      id: 'sz-tf-single-species',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zur Frühzeit der Menschheit:',
      contextBadge: 'Evolution',
      statement:
        'In der Steinzeit gab es von Anfang an immer nur eine einzige Menschenart auf der Erde: den Homo sapiens.',
      isTrue: false,
      explanation:
        'Falsch! In der Steinzeit lebten zunächst viele verschiedene Menschenarten parallel — darunter Homo erectus, der Neandertaler in Europa und der Homo sapiens in Afrika.',
    },
    {
      id: 'sz-mc-neanderthal-origin',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Wo und aus welcher älteren Menschenart entwickelte sich der Neandertaler?',
      options: [
        { id: 'a', label: 'In Europa aus Homo erectus' },
        { id: 'b', label: 'In Südamerika aus Homo sapiens' },
        { id: 'c', label: 'In Australien aus dem Faustkeil-Menschen' },
        { id: 'd', label: 'In Mesopotamien erst nach der Erfindung der Schrift' },
      ],
      correctOptionId: 'a',
      explanation:
        'Aus dem ausgewanderten Homo erectus entwickelte sich in Europa der Neandertaler, während in Afrika der Homo sapiens entstand.',
    },
    {
      id: 'sz-mc-homo-sapiens-origin',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Auf welchem Kontinent entwickelte sich der moderne Mensch (Homo sapiens)?',
      options: [
        { id: 'a', label: 'In Afrika' },
        { id: 'b', label: 'In Europa' },
        { id: 'c', label: 'In Nordamerika' },
        { id: 'd', label: 'In der Antarktis' },
      ],
      correctOptionId: 'a',
      explanation:
        'Während in Europa der Neandertaler entstand, entwickelte sich in Afrika der Homo sapiens und breitete sich später weltweit aus.',
    },
    {
      id: 'sz-mc-paleo-lifestyle',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Wie ernährten sich die Menschen in der Altsteinzeit hauptsächlich — und wo lebten sie?',
      options: [
        { id: 'a', label: 'Als Jäger und Sammler in Höhlen und einfachen Hütten' },
        { id: 'b', label: 'Als sesshafte Weizenbauern in mehrstöckigen Steinhäusern' },
        { id: 'c', label: 'Als Seehändler in großen Hafenstädten' },
        { id: 'd', label: 'Als Ritter in Burgen' },
      ],
      correctOptionId: 'a',
      explanation:
        'In der Altsteinzeit lebten die Menschen mobil als Jäger und Sammler in Höhlen und einfachen Hütten.',
    },
    {
      id: 'sz-fb-faustkeil',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie heißt das typische Universalwerkzeug aus Stein in der Altsteinzeit?',
      sentenceBefore: 'Der',
      sentenceAfter: 'war ein typisches Steinwerkzeug der Altsteinzeit zum Schneiden, Hacken und Schaben.',
      canonicalAnswer: 'Faustkeil',
      acceptedAnswers: ['faustkeil'],
      wordBank: ['Faustkeil', 'Bronzepflug', 'Webstuhl', 'Eisenspeer'],
      explanation:
        'Der tropfenförmige, beidseitig bearbeitete Faustkeil lag direkt in der Hand und war über hunderttausende Jahre das wichtigste Werkzeug.',
    },
    {
      id: 'sz-mc-fire-period',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'In welcher Periode der Steinzeit brachten die Menschen das Element Feuer unter Kontrolle?',
      options: [
        { id: 'a', label: 'Bereits in der Altsteinzeit (Paläolithikum)' },
        { id: 'b', label: 'Erst am Ende der Jungsteinzeit (Neolithikum)' },
        { id: 'c', label: 'Erst in der ersten Stadt Uruk' },
        { id: 'd', label: 'Erst in der Eisenzeit' },
      ],
      correctOptionId: 'a',
      explanation:
        'Das Feuer wurde schon in der Altsteinzeit (Paläolithikum) gezähmt — es brachte Wärme, Schutz vor Raubtieren, Licht in Höhlen und gekochte Nahrung.',
    },
    {
      id: 'sz-tf-fire-neolithic',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Behauptung zur Beherrschung des Feuers:',
      contextBadge: 'Zeitliche Einordnung',
      statement: 'Erst als die Menschen in der Jungsteinzeit sesshaft wurden, lernten sie, Feuer zu kontrollieren.',
      isTrue: false,
      explanation:
        'Falsch! Das Element Feuer brachten die Menschen schon viel früher in der Altsteinzeit (Paläolithikum) unter Kontrolle.',
    },
    {
      id: 'sz-mc-cave-motifs',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Welche Motive sind auf den steinzeitlichen Höhlenmalereien und Felsbildern vor allem zu sehen?',
      options: [
        { id: 'a', label: 'Vor allem Tiere und Jagdszenen' },
        { id: 'b', label: 'Vor allem Stadtpläne und Weizenfelder' },
        { id: 'c', label: 'Vor allem Porträts von Königen und Pharaonen' },
        { id: 'd', label: 'Vor allem Schiffe und Weltkarten' },
      ],
      correctOptionId: 'a',
      explanation:
        'Auf den bis zu 65.000 Jahre alten Felsbildern und Höhlenmalereien (z. B. Lascaux) stehen Tiere (Wildpferde, Stiere, Hirsche) und Jagdszenen im Mittelpunkt.',
    },
    {
      id: 'sz-tf-cave-age',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Altersangabe aus deinen Notizen:',
      contextBadge: 'Felskunst',
      statement: 'Die ältesten bekannten Felsbilder sind rund 65.000 Jahre alt.',
      isTrue: true,
      explanation:
        'Richtig! Die ältesten datierten Felsbilder reichen bis etwa 65.000 Jahre zurück — lange vor dem Beginn der Landwirtschaft.',
    },
    {
      id: 'sz-fb-neolithic-rev',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie nennt man den gewaltigen Umbruch der Sesshaftwerdung in der Jungsteinzeit?',
      sentenceBefore: 'Die Sesshaftwerdung des Menschen in der Jungsteinzeit nennt man die',
      sentenceAfter: 'Revolution.',
      canonicalAnswer: 'Neolithische',
      acceptedAnswers: ['neolithische', 'neolithischen'],
      wordBank: ['Neolithische', 'Industrielle', 'Paläolithische', 'Französische'],
      explanation:
        'Die Neolithische Revolution (benannt nach dem Neolithikum / Jungsteinzeit) machte aus mobilen Jägern und Sammlern sesshafte Bauern.',
    },
    {
      id: 'sz-mc-where-agriculture',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'In welcher Weltregion entdeckte der Mensch vor etwa 12.000 Jahren zuerst die Landwirtschaft und wurde sesshaft?',
      options: [
        { id: 'a', label: 'Im Vorderen Orient / Nahen Osten' },
        { id: 'b', label: 'In Skandinavien' },
        { id: 'c', label: 'In Sibirien' },
        { id: 'd', label: 'Auf Island' },
      ],
      correctOptionId: 'a',
      explanation:
        'Vor etwa 12.000 Jahren (ab ca. 10.000 v. Chr.) entstand die Landwirtschaft zuerst im Vorderen Orient / Nahen Osten (Fruchtbarer Halbmond).',
    },
    {
      id: 'sz-slider-agriculture-years',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'Vor wie vielen Jahren ungefähr entdeckte der Mensch im Vorderen Orient die Landwirtschaft und wurde sesshaft?',
      hint: 'Entspricht ungefähr 10.000 v. Chr. plus unsere rund 2.000 Jahre nach Christus.',
      min: 2000,
      max: 40000,
      step: 1000,
      unit: 'Jahre',
      targetValue: 12000,
      tolerance: 2500,
      explanation:
        'Vor etwa 12.000 Jahren (ab ca. 10.000 v. Chr.) begann die Neolithische Revolution im Vorderen Orient.',
    },
    {
      id: 'sz-fb-wheat',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Welches Getreide bauten die frühen sesshaften Bauern laut deinen Notizen an?',
      sentenceBefore: 'Die neolithische Revolution machte aus Jägern und Sammlern sesshafte Bauern, die',
      sentenceAfter: 'anbauten.',
      canonicalAnswer: 'Weizen',
      acceptedAnswers: ['weizen', 'getreide'],
      wordBank: ['Weizen', 'Kartoffeln', 'Mais', 'Kaffee'],
      explanation:
        'Im Vorderen Orient wuchsen wilde Vorfahren von Weizen und Gerste — ihr gezielter Anbau ermöglichte Vorräte und dauerhafte Dörfer.',
    },
    {
      id: 'sz-mc-civilization-birth',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Was entstand durch die Neolithische Revolution und den Weizenanbau zum allerersten Mal in der Geschichte?',
      options: [
        { id: 'a', label: 'Dauerhafte Dörfer — und damit die menschliche Zivilisation' },
        { id: 'b', label: 'Die Dampfmaschine und Eisenbahnen' },
        { id: 'c', label: 'Das Römische Imperium' },
        { id: 'd', label: 'Die allerersten Steinwerkzeuge' },
      ],
      correctOptionId: 'a',
      explanation:
        'Mit Landwirtschaft und Sesshaftigkeit entstanden erstmals feste Dörfer — der direkte Startpunkt menschlicher Zivilisation.',
    },
    {
      id: 'sz-mc-catalhoyuk-country',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'In welchem heutigen Land liegt die berühmte frühe Großsiedlung Çatalhöyük?',
      options: [
        { id: 'a', label: 'In der heutigen Türkei' },
        { id: 'b', label: 'In Frankreich' },
        { id: 'c', label: 'In Ägypten' },
        { id: 'd', label: 'In Griechenland' },
      ],
      correctOptionId: 'a',
      explanation:
        'Çatalhöyük liegt in Anatolien in der heutigen Türkei und entstand vor rund 9.500 Jahren.',
    },
    {
      id: 'sz-slider-catalhoyuk-age',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'Vor wie vielen Jahren ungefähr entstand die frühe Großsiedlung Çatalhöyük in der heutigen Türkei?',
      hint: 'Etwas jünger als die ersten Siedlungen vor 12.000 Jahren, aber deutlich älter als Uruk.',
      min: 3000,
      max: 20000,
      step: 500,
      unit: 'Jahre',
      targetValue: 9500,
      tolerance: 1500,
      explanation:
        'Çatalhöyük entstand vor etwa 9.500 Jahren (ca. 7.500 v. Chr.) und gilt als eine der ersten Großsiedlungen der Menschheit.',
    },
    {
      id: 'sz-fb-uruk',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'Wie heißt die erste echte Stadt der Menschheit in Mesopotamien?',
      sentenceBefore: 'Die erste Stadt der Menschheit war',
      sentenceAfter: 'in Mesopotamien.',
      canonicalAnswer: 'Uruk',
      acceptedAnswers: ['uruk'],
      wordBank: ['Uruk', 'Athen', 'Rom', 'Lascaux'],
      explanation:
        'Uruk im Zweistromland (Mesopotamien, ab ca. 4.000 v. Chr.) gilt als die erste richtige Stadt der Weltgeschichte.',
    },
    {
      id: 'sz-fb-mesopotamien',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'fill-blank',
      prompt: 'In welcher historischen Region zwischen Euphrat und Tigris entstand die erste Stadt Uruk?',
      sentenceBefore: 'Die erste Stadt Uruk entstand ab ca. 4.000 v. Chr. in',
      sentenceAfter: '(heutiger Irak).',
      canonicalAnswer: 'Mesopotamien',
      acceptedAnswers: ['mesopotamien', 'zweistromland'],
      wordBank: ['Mesopotamien', 'Skandinavien', 'Mitteleuropa', 'Ostafrika'],
      explanation:
        'Mesopotamien („Land zwischen den Flüssen“ Euphrat und Tigris) bot extrem fruchtbare Böden für riesige Ernten und frühe Städte.',
    },
    {
      id: 'sz-tf-uruk-vs-catal',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zur zeitlichen Abfolge:',
      contextBadge: 'Siedlungsgeschichte',
      statement:
        'Die Großsiedlung Çatalhöyük entstand tausende Jahre VOR der ersten echten Stadt Uruk.',
      isTrue: true,
      explanation:
        'Richtig! Çatalhöyük entstand schon vor ca. 9.500 Jahren (ca. 7.500 v. Chr.), während Uruk erst ab ca. 4.000 v. Chr. zur ersten richtigen Stadt heranwuchs.',
    },
    {
      id: 'sz-tf-paleo-share',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Aussage zu den Zeitverhältnissen der Steinzeit:',
      contextBadge: 'Zeitmaßstab',
      statement:
        'Altsteinzeit, Mittelsteinzeit und Jungsteinzeit dauerten alle ungefähr gleich lang (je ca. 800.000 Jahre).',
      isTrue: false,
      explanation:
        'Falsch! Die Altsteinzeit dauerte über 2,5 Millionen Jahre (über 99 % der gesamten Steinzeit), während Mittel- und Jungsteinzeit nur wenige tausend Jahre umfassten.',
    },
    {
      id: 'sz-mc-catalhoyuk-houses',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      prompt: 'Was war typisch für den Aufbau der Großsiedlung Çatalhöyük in der Jungsteinzeit?',
      options: [
        { id: 'a', label: 'Dicht aneinander gebaute Lehmhäuser ohne Straßen — Einstieg über Leitern durchs Dach' },
        { id: 'b', label: 'Breite gepflasterte Autobahnen und steinerne Wolkenkratzer' },
        { id: 'c', label: 'Tragbare Lederzelte, die jede Woche abgebaut wurden' },
        { id: 'd', label: 'Pfahlbauten mitten auf dem Atlantik' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die Häuser von Çatalhöyük schmiegten sich Wand an Wand für besseren Schutz — die Dächer dienten als Wege und Versammlungsplätze.',
    },
    {
      id: 'sz-tf-first-settlements-date',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'true-false',
      prompt: 'Prüfe diese Jahreszahl aus deinen Notizen:',
      contextBadge: 'Frühe Dörfer',
      statement: 'Die ersten dauerhaften Siedlungen entstanden ab etwa 10.000 v. Chr. vor allem im Nahen Osten.',
      isTrue: true,
      explanation:
        'Richtig! Ab etwa 10.000 v. Chr. (vor rund 12.000 Jahren) entstanden im Nahen Osten / Vorderen Orient die ersten dauerhaften Bauerndörfer.',
    },
    {
      id: 'sz-connect-species',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'visual-connect',
      prompt:
        'Verknüpfe diese vier Schlüsselbegriffe aus der Altsteinzeit mit der jeweils passenden Zuordnung:',
      explanation:
        'Homo = Mensch (Ursprung Afrika), Neandertaler = entstand in Europa aus Homo erectus, Faustkeil = typisches Steinwerkzeug, Feuer = in der Altsteinzeit unter Kontrolle gebracht.',
      leftColumnTitle: 'Altsteinzeit-Begriff',
      rightColumnTitle: 'Zuordnung',
      pairs: [
        {
          id: 'homo',
          left: 'Gattung Homo',
          leftSub: 'Ursprung Afrika',
          right: 'Bedeutet „Mensch“',
          rightSub: 'Tritt ab ~2,6 Mio. Jahren auf',
        },
        {
          id: 'neander',
          left: 'Neandertaler',
          leftSub: 'Parallel zu Homo sapiens',
          right: 'Entwickelte sich in Europa',
          rightSub: 'Aus Homo erectus hervorgegangen',
        },
        {
          id: 'faustkeil',
          left: 'Faustkeil',
          leftSub: 'Aus Stein geschlagen',
          right: 'Typisches Universalwerkzeug',
          rightSub: 'Namensgebend für die Steinzeit',
        },
        {
          id: 'feuer',
          left: 'Element Feuer',
          leftSub: 'Paläolithikum',
          right: 'In der Altsteinzeit gezähmt',
          rightSub: 'Wärme, Schutz, Kochen & Höhlenlicht',
        },
      ],
    },
    {
      id: 'sz-timeline-settlement',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'timeline-sort',
      prompt:
        'Bringe die vier Entwicklungsstufen vom mobilen Leben bis zur ersten Metropole in die richtige Reihenfolge:',
      explanation:
        'Mobile Jäger & Sammler → erste kleine Bauerndörfer (ab ~10.000 v. Chr.) → Großsiedlung Çatalhöyük (vor ~9.500 Jahren) → erste echte Stadt Uruk (ab ca. 4.000 v. Chr.).',
      items: [
        {
          id: 's1',
          label: 'Mobile Jäger und Sammler in Höhlen & einfachen Hütten',
          sublabel: 'Altsteinzeit (Paläolithikum)',
          revealLabel: 'Stufe 1 · bis ~10.000 v. Chr.',
          order: 0,
        },
        {
          id: 's2',
          label: 'Erste kleine Dörfer durch Weizenanbau im Nahen Osten',
          sublabel: 'Beginn der Neolithischen Revolution',
          revealLabel: 'Stufe 2 · ab ~10.000 v. Chr.',
          order: 1,
        },
        {
          id: 's3',
          label: 'Großsiedlung Çatalhöyük in der heutigen Türkei',
          sublabel: 'Tausende Menschen in engen Lehmhäusern',
          revealLabel: 'Stufe 3 · vor ~9.500 Jahren',
          order: 2,
        },
        {
          id: 's4',
          label: 'Erste echte Stadt Uruk in Mesopotamien',
          sublabel: 'Tempel, Arbeitsteilung & Beginn der Metropolen',
          revealLabel: 'Stufe 4 · ab ca. 4.000 v. Chr.',
          order: 3,
        },
      ],
    },
    {
      id: 'sz-ar-neolithic-impact',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'active-recall',
      prompt:
        'Erkläre kurz: Was versteht man unter der „Neolithischen Revolution“ — und warum führte sie zur Entstehung von Zivilisation?',
      answerSummary:
        'Die Neolithische Revolution bezeichnet die Sesshaftwerdung des Menschen in der Jungsteinzeit (vor ~12.000 Jahren im Vorderen Orient): Aus Jägern und Sammlern wurden Bauern, die Weizen anbauten, Vorräte anlegten und erstmals Dörfer gründeten — daraus erwuchsen Großsiedlungen (Çatalhöyük) und Städte (Uruk).',
      keyPoints: [
        'Zeit & Ort: Jungsteinzeit (Neolithikum), vor ~12.000 Jahren / ab ~10.000 v. Chr. im Vorderen Orient.',
        'Wandel: Jäger & Sammler → sesshafte Bauern mit Weizenanbau & festen Häusern.',
        'Folge: Erste Dörfer, Bevölkerungswachstum, Großsiedlung Çatalhöyük (Türkei) & erste Stadt Uruk (Mesopotamien).',
      ],
      explanation:
        'Ohne die Neolithische Revolution gäbe es weder Dörfer noch Städte, Schrift oder moderne Zivilisation.',
    },
    {
      id: 'sz-ar-alt-vs-jung',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'active-recall',
      prompt:
        'Nenne mindestens 4 klare Unterschiede zwischen der Altsteinzeit (Paläolithikum) und der Jungsteinzeit (Neolithikum)!',
      answerSummary:
        'Altsteinzeit: mobil als Jäger & Sammler, Höhlen/einfache Hütten, Faustkeil, Zähmung des Feuers, mehrere Menschenarten & Höhlenmalerei. Jungsteinzeit: sesshaft durch Neolithische Revolution, Weizenanbau, feste Dörfer/Großsiedlungen (Çatalhöyük) & Entstehung der Zivilisation.',
      keyPoints: [
        'Ernährung: Jagen & Sammeln vs. Ackerbau (Weizen) & Vorräte.',
        'Wohnen: Höhlen & einfache Hütten (mobil) vs. feste Dörfer & Großsiedlungen (sesshaft).',
        'Zeitraum: ab ~2,6 Mio. Jahren (>99 % der Steinzeit) vs. ab ~10.000 v. Chr.',
        'Meilensteine: Faustkeil, Feuer & 65.000 J. alte Felsbilder vs. Neolithische Revolution, Çatalhöyük & Weg nach Uruk.',
      ],
      explanation:
        'Der direkte Vergleich Altsteinzeit vs. Jungsteinzeit macht den gewaltigsten Lebenswandel der Menschheitsgeschichte sofort greifbar.',
    },
  ],
}
