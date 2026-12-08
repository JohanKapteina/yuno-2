import { useState } from 'react'
import { BeforeAfterCompare, DecisionTreePlaybook } from '../../components/visuals'

/* ============================================================================
 * 1. Der Kritik-Bumerang-Simulator (Pfad A: Kritik vs. Pfad B: Verstehen)
 * ============================================================================ */
interface BoomerangCase {
  id: string
  label: string
  trigger: string
  criticPath: {
    action: string
    reaction: string
    outcome: string
    cost: string
  }
  carnegiePath: {
    action: string
    reaction: string
    outcome: string
    principle: string
  }
}

const BOOMERANG_CASES: BoomerangCase[] = [
  {
    id: 'johnston',
    label: 'Baustelle (Helmpflicht)',
    trigger: 'Arbeiter auf der Baustelle tragen ihre vorgeschriebenen Schutzhelme nicht.',
    criticPath: {
      action: 'Strenger Ton, erhobener Zeigefinger, scharfer Verweis auf Vorschriften.',
      reaction: 'Muffiges Kopfnicken, gekränkter Stolz, innerer Trotz.',
      outcome: 'Sobald der Aufseher wegdreht, werden die Helme sofort wieder abgesetzt.',
      cost: 'Null echte Verhaltensänderung + schlechte Stimmung.',
    },
    carnegiePath: {
      action:
        'Freundliche Frage: „Sind die Helme unbequem oder passen sie nicht richtig?“ + ruhige Erinnerung an den eigenen Schutz.',
      reaction: 'Arbeiter fühlen sich ernst genommen statt gemaßregelt (Gesicht gewahrt).',
      outcome: 'Deutlich mehr Mitarbeitende tragen den Helm dauerhaft — ganz ohne Groll.',
      principle: 'Skinner & Selye: Wertschätzung & Nutzen schlagen Bestrafung.',
    },
  },
  {
    id: 'hoover',
    label: 'Flugplatz (Kerosin-Fehler)',
    trigger:
      'Ein junger Mechaniker betankt Bob Hoovers Flugzeug versehentlich mit Kerosin — beide Motoren fallen aus, knappe Notlandung.',
    criticPath: {
      action: 'Wutausbruch, Schuldzuweisung, öffentliche Bloßstellung vor der Crew.',
      reaction: 'Der ohnehin verzweifelte Mechaniker bricht innerlich zusammen oder geht in Abwehr.',
      outcome: 'Angst, Vertuschungskultur und zerstörtes Vertrauen im gesamten Team.',
      cost: 'Bumerang: Niemand meldet künftig noch ehrlich einen Fehler.',
    },
    carnegiePath: {
      action:
        'Hoover legt den Arm um ihn: „Um Ihnen zu zeigen, dass sich das nie wiederholt, möchte ich, dass Sie morgen meine F51 warten.“',
      reaction: 'Tiefste Erleichterung, enorme Loyalität und maximale Sorgfalt.',
      outcome: 'Ein verlässlicher, hochmotivierter Techniker fürs Leben.',
      principle: 'Carlyle: Ein großer Mensch zeigt Größe im Umgang mit dem „kleinen Mann“.',
    },
  },
  {
    id: 'taft',
    label: 'Politik (Roosevelt vs. Taft)',
    trigger: 'Theodore Roosevelt ist unzufrieden mit der Politik seines Nachfolgers William H. Taft.',
    criticPath: {
      action: 'Öffentliche, scharfe Angriffe und Spaltung der eigenen Partei (1912).',
      reaction: 'Taft rechtfertigt sich unter Tränen: „Ich sehe nicht, wie ich hätte anders handeln können.“',
      outcome: 'Verheerende Wahlniederlage (nur 2 US-Staaten gewonnen) und tiefer Graben.',
      cost: 'Kritik änderte nichts an Tafts Haltung — sie verhärtete sie nur.',
    },
    carnegiePath: {
      action: 'Persönliches Gespräch, Verständnis für Zwänge im Amt, gemeinsame Lösungssuche.',
      reaction: 'Kein Gesichtsverlust → Offenheit für Korrekturen bleibt erhalten.',
      outcome: 'Zusammenhalt und Einfluss bleiben bestehen, statt in Rechtfertigung zu ersticken.',
      principle: 'Bumerang-Regel: Kritik zwingt Menschen in die Defensive.',
    },
  },
  {
    id: 'father',
    label: 'Alltag („Vater vergisst“)',
    trigger: 'Ein kleines Kind kleckert beim Frühstück, hat schmutzige Schuhe und Löcher in den Strümpfen.',
    criticPath: {
      action: 'Dauerfeuer aus Nörgelei, strengen Blicken und Beschämung vor Freunden.',
      reaction: 'Das Kind wird schüchtern, traurig und verliert die unbeschwerte Freude.',
      outcome: 'Beziehungsdistanz und tiefe Reue am Abend am Kinderbett.',
      cost: 'Maßstäbe eines Erwachsenen an ein kleines Kind angelegt.',
    },
    carnegiePath: {
      action: 'Innehalten, die Welt aus den Augen des Kindes sehen, liebevoll anleiten statt tadeln.',
      reaction: 'Geborgenheit, Vertrauen und Freude am Lernen.',
      outcome: 'Starke Verbindung — „Alles verstehen heißt alles verzeihen“.',
      principle: 'Regel 1: Verstehen statt verurteilen.',
    },
  },
]

export function CriticismBoomerangLab() {
  const [caseId, setCaseId] = useState(BOOMERANG_CASES[0].id)
  const [path, setPath] = useState<'critic' | 'carnegie'>('critic')

  const activeCase = BOOMERANG_CASES.find((c) => c.id === caseId) ?? BOOMERANG_CASES[0]
  const isCritic = path === 'critic'

  return (
    <div className="space-y-4">
      {/* Case Selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        {BOOMERANG_CASES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCaseId(item.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              caseId === item.id
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Trigger Banner */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="text-[11px] font-extrabold tracking-wide text-[#6E6E73] uppercase">
          Auslöser aus dem Buch
        </div>
        <p className="mt-1 text-sm font-bold text-[#1D1D1F]">{activeCase.trigger}</p>
      </div>

      {/* Path Switch */}
      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setPath('critic')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            isCritic ? 'bg-[#DC2626] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Pfad A: Kritik &amp; Vorwurf (Bumerang)
        </button>
        <button
          type="button"
          onClick={() => setPath('carnegie')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            !isCritic ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Pfad B: Verstehen &amp; Bestärkung (Carnegie)
        </button>
      </div>

      {/* Visual 3-Step Flow */}
      <div className="grid gap-3 md:grid-cols-3">
        <div
          className={`rounded-2xl border p-4 ${
            isCritic ? 'border-[#FECACA] bg-[#FEF2F2]' : 'border-[#BBF7D0] bg-[#F0FDF4]'
          }`}
        >
          <span
            className={`font-mono text-[10px] font-extrabold uppercase ${
              isCritic ? 'text-[#DC2626]' : 'text-[#15803D]'
            }`}
          >
            1 · Deine Reaktion
          </span>
          <p className="mt-1.5 text-xs leading-relaxed font-bold text-[#1D1D1F]">
            {isCritic ? activeCase.criticPath.action : activeCase.carnegiePath.action}
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.07] bg-white p-4">
          <span className="font-mono text-[10px] font-extrabold text-[#6E6E73] uppercase">
            2 · Innere Wirkung beim Gegenüber
          </span>
          <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
            {isCritic ? activeCase.criticPath.reaction : activeCase.carnegiePath.reaction}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            isCritic ? 'border-[#FCA5A5] bg-white' : 'border-[#86EFAC] bg-white'
          }`}
        >
          <span
            className={`font-mono text-[10px] font-extrabold uppercase ${
              isCritic ? 'text-[#B91C1C]' : 'text-[#15803D]'
            }`}
          >
            3 · Ergebnis
          </span>
          <p className="mt-1.5 text-xs leading-relaxed font-bold text-[#1D1D1F]">
            {isCritic ? activeCase.criticPath.outcome : activeCase.carnegiePath.outcome}
          </p>
        </div>
      </div>

      <div
        className={`rounded-2xl px-4 py-3 text-xs font-bold ${
          isCritic ? 'bg-[#FEE2E2] text-[#991B1B]' : 'bg-[#DCFCE7] text-[#14532D]'
        }`}
      >
        {isCritic
          ? `Bumerang-Effekt: ${activeCase.criticPath.cost}`
          : `Psychologischer Hebel: ${activeCase.carnegiePath.principle}`}
      </div>
    </div>
  )
}

/* ============================================================================
 * 2. Überraschungs-Visualisierung: „Lincolns Schubladen-Filter“
 *    Regler von Impuls-Wutbrief → Perspektivwechsel → Carnegie-Move
 * ============================================================================ */
interface DrawerScenario {
  id: string
  title: string
  context: string
  stages: [
    {
      name: string
      message: string
      egoSafety: number
      cooperation: number
      note: string
    },
    {
      name: string
      message: string
      egoSafety: number
      cooperation: number
      note: string
    },
    {
      name: string
      message: string
      egoSafety: number
      cooperation: number
      note: string
    },
  ]
}

const DRAWER_SCENARIOS: DrawerScenario[] = [
  {
    id: 'gettysburg',
    title: 'Gettysburg-Brief (Lincoln → Meade)',
    context: 'General Meade lässt die Chance verstreichen, General Lee am Hochwasser führenden Potomac zu stellen.',
    stages: [
      {
        name: 'Stufe 1 · Wutbrief (Impuls)',
        message:
          '„Eine einmalige Gelegenheit ist vertan, und das betrübt mich über die Maßen. Wie konnten Sie nur zögern?!“',
        egoSafety: 12,
        cooperation: 18,
        note: 'Sofortiges Abschicken entlädt deinen Zorn, aber Meade würde sich nur rechtfertigen oder sein Amt niederlegen.',
      },
      {
        name: 'Stufe 2 · Schubladen-Pause (Perspektivwechsel)',
        message:
          'Brief NICHT abschicken. Aus dem Fenster schauen: „Ich sitze ruhig im Weißen Haus — hätte ich das Blut in Gettysburg gesehen, hätte ich vielleicht genauso gezögert.“',
        egoSafety: 68,
        cooperation: 62,
        note: 'Lincoln & Mark Twain nutzten dieses Ventil: Dampf ablassen auf Papier, aber nicht absenden.',
      },
      {
        name: 'Stufe 3 · Carnegie-Haltung (Verstehen)',
        message:
          '„Mit Bosheit gegen niemanden, mit Barmherzigkeit für alle.“ Statt Vorwürfe aus der Vergangenheit: Vertrauen erhalten und Blick nach vorn richten.',
        egoSafety: 94,
        cooperation: 89,
        note: '„Richtet nicht, damit ihr nicht gerichtet werdet.“ — Verstehen öffnet Handlungsfähigkeit.',
      },
    ],
  },
  {
    id: 'colleague',
    title: 'Teurer Fehler im Job (Hoover-Transfer)',
    context: 'Ein Teammitglied übersieht vor einer Kunden-Präsentation eine wichtige Zahl — es wird kurz brenzlig.',
    stages: [
      {
        name: 'Stufe 1 · Scharfe Kritik',
        message: '„Wie kann einem so ein Anfängerfehler passieren? Du hast die ganze Vorbereitung gefährdet!“',
        egoSafety: 10,
        cooperation: 20,
        note: 'Verletzt Stolz & Eitelkeit → Ausreden („Die Daten kamen zu spät!“) statt echtem Lernen.',
      },
      {
        name: 'Stufe 2 · Schubladen-Pause',
        message:
          'Tief durchatmen: „Wollte er mich sabotieren? Nein — er steht selbst unter Druck und ärgert sich gerade am meisten über sich.“',
        egoSafety: 64,
        cooperation: 66,
        note: 'Menschen sind emotionale Wesen — der andere bestraft sich innerlich meist längst selbst.',
      },
      {
        name: 'Stufe 3 · Bob-Hoover-Move',
        message:
          '„Gut, dass wir es gelöst haben. Weil ich weiß, dass dir das nie wieder passiert, übernimm bitte beim nächsten Termin direkt die finale Zahlen-Freigabe.“',
        egoSafety: 96,
        cooperation: 94,
        note: 'Schenkt Vertrauen statt Scham → maximale Sorgfalt und Eigenverantwortung beim nächsten Mal.',
      },
    ],
  },
  {
    id: 'everyday',
    title: 'Nervige Eigenart im Umfeld (Franklin-Filter)',
    context: 'Jemand aus deinem Umfeld reagiert oft impulsiv oder unzuverlässig — du willst die Person „endlich ändern“.',
    stages: [
      {
        name: 'Stufe 1 · Urteilen & Lästern',
        message: '„Der lernt es einfach nie — typisch! Da muss man ihm mal deutlich die Meinung geigen.“',
        egoSafety: 15,
        cooperation: 14,
        note: '„Jeder Narr kann kritisieren, verurteilen und sich beschweren — und genau das tun die meisten Narren.“',
      },
      {
        name: 'Stufe 2 · Schnee vor der eigenen Tür',
        message:
          'Stopp: „Warum fange ich nicht bei mir selbst an? Meine eigene Ruhe zu trainieren ist sinnvoller und ungefährlicher.“',
        egoSafety: 72,
        cooperation: 65,
        note: 'Konfuzius & Carnegie (S. 41–42): Selbstdisziplin wirkt sofort; andere umerziehen scheitert fast immer.',
      },
      {
        name: 'Stufe 3 · Benjamin Franklins Regel',
        message:
          '„Über niemanden werde ich schlecht sprechen und all das Gute über alle berichten.“ Erst verstehen, warum die Person so handelt, dann positiv bestärken.',
        egoSafety: 95,
        cooperation: 91,
        note: 'Daraus entstehen Sympathie, Toleranz und Freundlichkeit (S. 43 & 49).',
      },
    ],
  },
]

export function LincolnDrawerFilterLab() {
  const [scenarioId, setScenarioId] = useState(DRAWER_SCENARIOS[0].id)
  const [stageIdx, setStageIdx] = useState<0 | 1 | 2>(0)

  const scenario = DRAWER_SCENARIOS.find((s) => s.id === scenarioId) ?? DRAWER_SCENARIOS[0]
  const stage = scenario.stages[stageIdx]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {DRAWER_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setScenarioId(sc.id)
              setStageIdx(0)
            }}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              scenarioId === sc.id
                ? 'bg-[#15803D] text-white'
                : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            {sc.title}
          </button>
        ))}
      </div>

      <p className="text-xs font-semibold text-[#515154]">{scenario.context}</p>

      {/* 3-Stage Stepper / Slider */}
      <div className="rounded-2xl bg-white p-5 ring-1 ring-black/[0.07]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#1D1D1F]">{stage.name}</span>
          <span className="font-mono text-[11px] font-bold text-[#15803D]">
            Filter-Stufe {stageIdx + 1} / 3
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={stageIdx}
          onChange={(e) => setStageIdx(Number(e.target.value) as 0 | 1 | 2)}
          style={{ ['--slider-accent' as string]: '#15803D' }}
          className="yuno-slider w-full"
        />

        <div className="mt-2 flex justify-between text-[10px] font-bold text-[#86868B]">
          <button type="button" onClick={() => setStageIdx(0)} className="hover:text-[#1D1D1F]">
            1 · Impuls / Wutbrief
          </button>
          <button type="button" onClick={() => setStageIdx(1)} className="hover:text-[#1D1D1F]">
            2 · Schubladen-Pause
          </button>
          <button type="button" onClick={() => setStageIdx(2)} className="hover:text-[#1D1D1F]">
            3 · Carnegie-Move
          </button>
        </div>

        <blockquote
          className={`mt-4 rounded-2xl border p-4 text-sm leading-relaxed font-bold ${
            stageIdx === 0
              ? 'border-[#FECACA] bg-[#FEF2F2] text-[#7F1D1D]'
              : stageIdx === 1
                ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]'
                : 'border-[#BBF7D0] bg-[#F0FDF4] text-[#14532D]'
          }`}
        >
          {stage.message}
        </blockquote>

        {/* Live Gauges */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Stolz- &amp; Gesichtsschutz</span>
              <span className="font-mono text-[#1D1D1F]">{stage.egoSafety}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#EFEFF4]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${stage.egoSafety}%`,
                  backgroundColor: stageIdx === 0 ? '#DC2626' : stageIdx === 1 ? '#D97706' : '#15803D',
                }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Kooperations-Wahrscheinlichkeit</span>
              <span className="font-mono text-[#1D1D1F]">{stage.cooperation}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#EFEFF4]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${stage.cooperation}%`,
                  backgroundColor: stageIdx === 0 ? '#DC2626' : stageIdx === 1 ? '#0071E3' : '#15803D',
                }}
              />
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed font-medium text-[#515154]">{stage.note}</p>
      </div>
    </div>
  )
}

/* ============================================================================
 * 3. Das 8-Wünsche- & Geltungsdrang-Radar (Kapitel 2 · S. 50–53 & 59)
 * ============================================================================ */
const EIGHT_DESIRES = [
  { num: 1, label: 'Gesundheit & langes Leben', satisfiedPct: 78, note: 'Im Alltag meist bewusst verfolgt.' },
  { num: 2, label: 'Essen', satisfiedPct: 92, note: 'Physisch fast täglich gestillt — anders als Hunger nach Wertschätzung.' },
  { num: 3, label: 'Schlaf', satisfiedPct: 80, note: 'Biologisches Grundbedürfnis.' },
  { num: 4, label: 'Geld & was man kaufen kann', satisfiedPct: 68, note: 'Dient oft heimlich Status & Bedeutung.' },
  { num: 5, label: 'Glaube an Leben nach dem Tod', satisfiedPct: 70, note: 'Sinn- und Hoffnungsebene.' },
  { num: 6, label: 'Sexuelle Befriedigung', satisfiedPct: 72, note: 'Eines von Sigmund Freuds zwei Hauptmotiven.' },
  { num: 7, label: 'Wohlergehen der eigenen Kinder', satisfiedPct: 84, note: 'Starker familiärer Schutzantrieb.' },
  {
    num: 8,
    label: 'Das Gefühl, wichtig zu sein',
    satisfiedPct: 16,
    highlight: true,
    note: 'John Dewey & William James: Das tiefste, aber am seltensten gestillte Bedürfnis des Menschen — der Schlüssel zu echter Kooperation!',
  },
] as const

export function DesiresAndImportanceRadar() {
  const [selectedNum, setSelectedNum] = useState<number>(8)
  const [direction, setDirection] = useState<'constructive' | 'destructive'>('constructive')

  const activeDesire = EIGHT_DESIRES.find((d) => d.num === selectedNum) ?? EIGHT_DESIRES[7]

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#1D1D1F]">
            Die 8 menschlichen Grundwünsche (S. 50–51) — welcher bleibt fast immer hungrig?
          </span>
          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold text-[#B45309]">
            Klicken zum Prüfen
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {EIGHT_DESIRES.map((d) => {
            const isSelected = d.num === selectedNum
            const isEight = d.num === 8
            return (
              <button
                key={d.num}
                type="button"
                onClick={() => setSelectedNum(d.num)}
                className={`rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? isEight
                      ? 'border-[#D97706] bg-[#FFFBEB]'
                      : 'border-[#0071E3] bg-[#E8F2FC]'
                    : isEight
                      ? 'border-[#FDE68A] bg-[#FFFDF5] hover:bg-[#FFFBEB]'
                      : 'border-black/[0.06] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#1D1D1F]">
                    {d.num}. {d.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-extrabold ${
                      isEight ? 'text-[#DC2626]' : 'text-[#6E6E73]'
                    }`}
                  >
                    {d.satisfiedPct}% gestillt
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/[0.07]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${d.satisfiedPct}%`,
                      backgroundColor: isEight ? '#DC2626' : '#15803D',
                    }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <p className="mt-3 rounded-xl bg-[#F5F5F7] p-3 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
          <strong>
            {activeDesire.num}. {activeDesire.label}:
          </strong>{' '}
          {activeDesire.note}
        </p>
      </div>

      {/* Constructive vs. Destructive Channeling of the Desire to be Important */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#1D1D1F]">
            Zwei Wege desselben Geltungsdrangs (S. 52–53 &amp; 59)
          </span>
          <div className="inline-flex rounded-full bg-[#EFEFF4] p-0.5">
            <button
              type="button"
              onClick={() => setDirection('constructive')}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                direction === 'constructive' ? 'bg-[#15803D] text-white' : 'text-[#515154]'
              }`}
            >
              Konstruktiv (Größe &amp; Ziegfeld)
            </button>
            <button
              type="button"
              onClick={() => setDirection('destructive')}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                direction === 'destructive' ? 'bg-[#DC2626] text-white' : 'text-[#515154]'
              }`}
            >
              Destruktiv (Gangs &amp; Ego)
            </button>
          </div>
        </div>

        <div
          className={`mt-3 rounded-xl p-3.5 text-xs leading-relaxed font-medium ${
            direction === 'constructive'
              ? 'bg-[#F0FDF4] text-[#14532D]'
              : 'bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          {direction === 'constructive' ? (
            <>
              <strong>Spitzenleistung &amp; Selbstvertrauen:</strong> Derselbe Wunsch nach
              Bedeutung inspirierte <strong>Charles Dickens</strong> (Romane),{' '}
              <strong>Amelia Earhart</strong> (Atlantik-Soloflug), <strong>Marie Curie</strong>{' '}
              (Radioaktivität) und <strong>John D. Rockefeller</strong> (Krankenhaus in Peking).
              Und <strong>Florenz Ziegfeld</strong> nutzte die <em>Wechselwirkung von Anerkennung und Selbstvertrauen</em>, um gewöhnliche Darstellerinnen zu Broadway-Stars zu machen!
            </>
          ) : (
            <>
              <strong>Fehlgeleiteter Hunger nach Bedeutung:</strong> Wenn Anerkennung fehlt,
              schließen sich laut Ex-Polizeipräsident <strong>E.P. Mulrooney</strong> junge Leute
              Gangs an — nach der Verhaftung fragen sie als Erstes nach Boulevardblättern, um sich
              neben Sportlern, Stars und Politikern als „Held“ zu sehen (wie Bankräuber John
              Dillinger).
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. Wertschätzung vs. Schmeichelei — Detektor & Praxis-Beispiele (S. 55–63)
 * ============================================================================ */
const APPRECIATION_CASES = [
  {
    id: 'job',
    label: 'Führung (Schwab & Rockefeller)',
    flattery: '„Du bist sowieso das größte Genie in der ganzen Firma!“ (hohl & pauschal)',
    appreciation:
      '„Hervorragend, dass du trotz des schwierigen Abschlusses 60 % des Kapitals retten konntest — das gelingt selbst dem Vorstand nicht immer.“ (Rockefeller an Bedford, S. 56)',
  },
  {
    id: 'partner',
    label: 'Partnerschaft (6-Rosen-Karte)',
    flattery: '„Klar, du bist perfekt, lass uns einfach nicht drüber reden.“ (abwiegelnd)',
    appreciation:
      '6 Rosen am nächsten Morgen mit Karte: „Mir fallen keine sechs Dinge ein, die du ändern sollst. Ich liebe dich so, wie du bist.“ (S. 56–57)',
  },
  {
    id: 'everyday',
    label: 'Alltag (Emerson & Dankbarkeit)',
    flattery: '„Super Service, wie immer!“ (automatische Floskel beim Rausgehen)',
    appreciation:
      'Der Küche im Restaurant konkret sagen, wie gut das Essen war — oder einer müden Verkäuferin für ihre besondere Höflichkeit danken (S. 62).',
  },
] as const

export function AppreciationVsFlatteryLab() {
  const [caseId, setCaseId] = useState<string>(APPRECIATION_CASES[0].id)
  const active = APPRECIATION_CASES.find((c) => c.id === caseId) ?? APPRECIATION_CASES[0]

  return (
    <div className="space-y-4">
      <BeforeAfterCompare
        sliderLabel="Die klare Grenze (S. 60–61)"
        left={{
          title: 'Billige Schmeichelei',
          badge: '„Falschgeld“ · Eigennützig',
          accent: '#DC2626',
          summary:
            'Schmeichelei sind nur hohle Worte — sie sagt dem anderen bloß, was er von sich selbst denkt.',
          bullets: [
            'Geistlos, aufgesetzt und eigennützig — intelligente Menschen durchschauen sie sofort',
            'Álvaro Obregón: „Fürchte dich vor Freunden, die dir schmeicheln“',
            'Richtet auf lange Sicht mehr Schaden an als Nutzen',
          ],
          metrics: [
            { label: 'Glaubwürdigkeit', value: 18 },
            { label: 'Langfristiges Vertrauen', value: 14 },
          ],
        }}
        right={{
          title: 'Aufrichtige Wertschätzung',
          badge: 'Regel 2 · Kommt aus dem Herzen',
          accent: '#15803D',
          summary:
            'Ehrliches, konkretes Lob aus einer Haltung echter Neugier (Emerson: „Jeder Mensch ist mir auf irgendeine Weise überlegen“).',
          bullets: [
            'Nicht selbstbezogen — 95 % Denken über sich selbst kurz abschalten',
            'Charles Schwab: „Tiefempfundenen Beifall spenden und nicht mit Lob sparen“',
            'Wird vom Gegenüber noch Jahre später in Ehren gehalten (S. 63)',
          ],
          metrics: [
            { label: 'Glaubwürdigkeit', value: 96 },
            { label: 'Langfristiges Vertrauen', value: 95 },
          ],
        }}
      />

      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="flex flex-wrap items-center gap-1.5">
          {APPRECIATION_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                caseId === c.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs">
            <div className="font-extrabold text-[#DC2626]">× Hohle Schmeichelei</div>
            <p className="mt-1 leading-relaxed font-semibold text-[#7F1D1D]">{active.flattery}</p>
          </div>
          <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5 text-xs">
            <div className="font-extrabold text-[#15803D]">✓ Aufrichtige Wertschätzung</div>
            <p className="mt-1 leading-relaxed font-semibold text-[#14532D]">
              {active.appreciation}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 5. Der „Ich-Modus → Fisch-Köder“-Umschreiber (Kapitel 3 · S. 64–81)
 * ============================================================================ */
interface BaitCase {
  id: string
  label: string
  egoVersion: {
    title: string
    quote: string
    reaction: string
    result: string
  }
  baitVersion: {
    title: string
    quote: string
    reaction: string
    result: string
  }
}

const BAIT_CASES: BaitCase[] = [
  {
    id: 'hotel',
    label: 'Hotel-Ballsaal (+300 % Miete)',
    egoVersion: {
      title: 'Erdbeeren mit Sahne (Eigene Empörung)',
      quote:
        '„Was soll das heißen, Sie verdreifachen die Miete?! Meine Tickets sind gedruckt und die Termine angekündigt! Das kommt gar nicht in Frage!“',
      reaction: 'Stolz des Managers verletzt → erhitzter Streit, niemand gibt nach.',
      result: 'Verlust des Ballsaals oder volle 300 % Preiserhöhung.',
    },
    baitVersion: {
      title: 'Wurm am Haken (Vorteile/Nachteile des Managers)',
      quote:
        '„In Ihrer Position hätte ich genauso gehandelt. Lassen Sie uns kurz Ihre Vor- und Nachteile notieren: Ohne meine 20 Abende verdienen Sie gar nichts — und verlieren gebildete Gäste im Wert von 5.000 $ Werbung.“',
      reaction: 'Manager wägt in Ruhe seinen eigenen geschäftlichen Nutzen ab.',
      result: 'Miete steigt nur um 50 % statt 300 % — ohne ein Wort über Carnegies Wünsche! (S. 68–69)',
    },
  },
  {
    id: 'vermylen',
    label: 'Speditions-Brief (Vermylen)',
    egoVersion: {
      title: 'Ich-Fokus (Probleme der Spedition zuerst)',
      quote:
        '„Unsere Abläufe im Frachtzentrum leiden, unsere Mitarbeiter machen Überstunden… Bitte liefern Sie früher. (PS: Ganz am Ende: Ihre Lkw werden schneller entladen.)“',
      reaction: 'Edward Vermylen: „Das, woran wir interessiert sind, kommt als Letztes → ich will eher widersprechen als kooperieren.“',
      result: 'Trotz & abgelehnte Kooperation (S. 73–74).',
    },
    baitVersion: {
      title: 'Fisch-Köder (Nutzen des Kunden zuerst)',
      quote:
        '„Vielen Dank für 14 Jahre Partnerschaft! Wenn Ihre Lkw morgens liefern, fahren sie ohne Verzögerung weiter und Ihre Ware wird sofort abgefertigt — egal wann Sie liefern, wir tun unser Bestes.“',
      reaction: 'Kunde spürt Respekt & erkennt sofort seinen eigenen Zeit- und Frachtvorteil.',
      result: 'Win-Win: Beide Seiten profitieren (S. 75 & 78).',
    },
  },
  {
    id: 'anderson',
    label: 'Bewerbung (Barbara Anderson)',
    egoVersion: {
      title: 'Standard-Bewerbung (Was ICH brauche)',
      quote:
        '„Ich ziehe wegen meines Sohnes nach Phoenix und suche dringend eine gute Stelle mit Entwicklungsmöglichkeiten für mich.“',
      reaction: 'Personalabteilung: „Interessiert mich nicht — wir haben genug eigene Probleme.“',
      result: 'Standard-Absage im Papierkorb.',
    },
    baitVersion: {
      title: 'Fisch-Köder (Wie ich IHRER Bank helfe)',
      quote:
        '„Zehn Jahre Bankerfahrung bei Bankers Trust könnten für eine schnell expandierende Bank wie die Ihre interessant sein. Ich zeige Ihnen gern, wie ich zum Wachstum und Gewinn Ihres Hauses beitragen kann.“',
      reaction: 'Die Bank erkennt sofort eine Lösung für ihre eigenen Wachstumsziele.',
      result: '11 von 12 angeschriebenen Banken laden Barbara Anderson ein! (S. 75–76)',
    },
  },
  {
    id: 'basketball',
    label: 'Pause (Basketball-Kollege)',
    egoVersion: {
      title: 'Ich-Fokus („Ich will Körbe werfen“)',
      quote:
        '„Ich möchte, dass ihr mitkommt, weil letztes Mal zu wenig Leute da waren und ich ein blaues Auge bekam. Ich möchte Basketball spielen.“',
      reaction: 'Kollegen denken: „Weder interessiere ich mich für dein Hobby noch will ich ein blaues Auge.“',
      result: 'Niemand kommt in die Sporthalle (S. 80).',
    },
    baitVersion: {
      title: 'Fisch-Köder (Spaß & Abschalten für alle)',
      quote:
        '„Wer hat Lust, nach dem Arbeitstag beim Sport den Kopf freizubekommen — lockere Bewegung, Spaß im Team und ein kleiner freundschaftlicher Wettbewerb?“',
      reaction: 'Kollegen spüren den eigenen Nutzen (Ausgleich, Spaß, Teamgefühl).',
      result: 'Andere bekommen selbst Lust mitzuspielen (S. 80–81).',
    },
  },
]

export function BaitRewriterLab() {
  const [caseId, setCaseId] = useState(BAIT_CASES[0].id)
  const [mode, setMode] = useState<'ego' | 'bait'>('bait')

  const active = BAIT_CASES.find((c) => c.id === caseId) ?? BAIT_CASES[0]
  const isBait = mode === 'bait'
  const view = isBait ? active.baitVersion : active.egoVersion

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {BAIT_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCaseId(c.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              caseId === c.id
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setMode('ego')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            !isBait ? 'bg-[#DC2626] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          🍓 Erdbeeren (Ich-Modus)
        </button>
        <button
          type="button"
          onClick={() => setMode('bait')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            isBait ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          🎣 Fisch-Köder (Win-Win-Nutzen)
        </button>
      </div>

      <div
        className={`space-y-3 rounded-2xl border p-5 ${
          isBait ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#FECACA] bg-[#FEF2F2]'
        }`}
      >
        <div
          className={`text-xs font-extrabold uppercase ${
            isBait ? 'text-[#15803D]' : 'text-[#DC2626]'
          }`}
        >
          {view.title}
        </div>
        <blockquote className="rounded-xl bg-white/90 p-3.5 text-sm leading-relaxed font-bold text-[#1D1D1F]">
          {view.quote}
        </blockquote>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl bg-white/80 p-3 text-xs">
            <span className="font-extrabold text-[#6E6E73]">Reaktion beim Gegenüber:</span>
            <p className="mt-0.5 font-semibold text-[#1D1D1F]">{view.reaction}</p>
          </div>
          <div className="rounded-xl bg-white/80 p-3 text-xs">
            <span className="font-extrabold text-[#6E6E73]">Ergebnis:</span>
            <p className="mt-0.5 font-bold text-[#1D1D1F]">{view.result}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 6. Überraschungs-Visualisierung: „Der Wunsch-Wecker“ (DecisionTreePlaybook)
 * ============================================================================ */
export function DesireAwakenerTree() {
  const [scenario, setScenario] = useState<'shell' | 'breakfast'>('shell')

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setScenario('shell')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
            scenario === 'shell'
              ? 'bg-[#15803D] text-white'
              : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
          }`}
        >
          Fall 1: Störrischer Shell-Tankstellenpächter (S. 79)
        </button>
        <button
          type="button"
          onClick={() => setScenario('breakfast')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
            scenario === 'breakfast'
              ? 'bg-[#15803D] text-white'
              : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
          }`}
        >
          Fall 2: Kind verweigert Frühstück / Kindergarten (S. 67 &amp; 81)
        </button>
      </div>

      {scenario === 'shell' ? (
        <DecisionTreePlaybook
          key="shell-tree"
          startNodeId="start"
          nodes={{
            start: {
              id: 'start',
              situation:
                'Du bist Michael Whidden (Shell). Eine heruntergewirtschaftete Tankstelle ruiniert deinen Bezirk — der alte Pächter ist störrisch und will nichts ändern.',
              detail: 'Wie versuchst du, ihn zum Aufräumen und Modernisieren zu bewegen?',
              choices: [
                {
                  label: 'Rationale Ratschläge, Schmeichelei & Flehen',
                  hint: 'Erklären, warum er aufräumen muss',
                  nextNodeId: 'push',
                },
                {
                  label: 'Neugier wecken: Ausflug zur modernsten Tankstelle',
                  hint: 'Lass ihn selbst sehen, was die Konkurrenz macht',
                  nextNodeId: 'visit',
                },
              ],
            },
            push: {
              id: 'push',
              situation: 'Der Pächter blockt komplett ab („störrisch wie ein Maulesel“).',
              detail:
                'Weder rationale Argumente noch vertrauliche Gespräche oder flehentliches Bitten erzeugen in ihm einen eigenen Wunsch.',
              outcomeTone: 'risky',
              takeaway:
                'Überredungsversuche fruchten nicht, solange der andere keinen eigenen dringenden Wunsch verspürt (S. 79–80). Geh 1 Schritt zurück und teste den Köder!',
            },
            visit: {
              id: 'visit',
              situation:
                'Der Pächter ist neugierig auf die Konkurrenz und kommt mit — die topmoderne Anlage beeindruckt ihn tief!',
              detail:
                'Beim nächsten Besuch erkennst du seine Tankstelle kaum wieder: blitzsauber, aufgeräumt — und die Verkaufszahlen steigen sofort.',
              outcomeTone: 'strong',
              takeaway:
                'Win-Win durch eigenen Wunsch: Erst als der Pächter selbst eine attraktive Tankstelle betreiben wollte, veränderte er alles freiwillig (Regel 3).',
            },
          }}
        />
      ) : (
        <DecisionTreePlaybook
          key="breakfast-tree"
          startNodeId="start"
          nodes={{
            start: {
              id: 'start',
              situation:
                'Deine 3-jährige Tochter weigert sich hartnäckig, ihr Frühstück zu essen (oder dein Sohn Tim will nicht in den Kindergarten).',
              detail: 'Welche Strategie wählst du nach Kapitel 3?',
              choices: [
                {
                  label: 'Schimpfen, diskutieren & gut zureden',
                  hint: '„Du musst jetzt essen / gehen!“',
                  nextNodeId: 'scold',
                },
                {
                  label: 'Eigenverantwortung & Vorfreude wecken',
                  hint: 'Sie darf das Frühstück selbst zubereiten / Fingerstempeln nur im Kindergarten',
                  nextNodeId: 'empower',
                },
              ],
            },
            scold: {
              id: 'scold',
              situation: 'Widerstand, Tränen und Machtkampf am Frühstückstisch.',
              detail:
                'Wie bei Emersons Kälbchen gilt: Wer zieht und schiebt, stößt auf instinktive Gegenwehr.',
              outcomeTone: 'risky',
              takeaway:
                'Vorträge und Diskussionen wecken keinen Wunsch. Stopp-Frage (S. 67): „Wie schaffe ich es, dass die Person es selbst will?“',
            },
            empower: {
              id: 'empower',
              situation:
                '„Guck mal, Daddy, heute mach ich das Frühstück!“ — Ohne jedes Zureden isst sie stolz ZWEI Schüsseln!',
              detail:
                'Und beim Kindergarten (Stan Novak): Tim schläft am nächsten Morgen schon im Sessel, um das Fingerstempeln bloß nicht zu verpassen.',
              outcomeTone: 'strong',
              takeaway:
                'William Winter (S. 81): „Selbstentfaltung ist ein grundlegendes Bedürfnis.“ Lass andere spüren, es sei ihre eigene Idee — dann essen sie zwei Schüsseln davon!',
            },
          }}
        />
      )}
    </div>
  )
}

/* ============================================================================
 * 7. Der Namens- & Beziehungs-Tresor (Teil 2 · Kap. 1 & 3 · S. 87–91 & 106–114)
 *    Napoleon III. 4-Schritte-Technik, Jim Farley (50.000) & Geburtstags-System
 * ============================================================================ */
const NAPOLEON_STEPS = [
  {
    step: 1,
    title: 'Sofort klar nachfragen',
    action: '„Entschuldigung, ich habe Ihren Namen akustisch nicht ganz verstanden — wie sprechen Sie ihn genau aus?“',
    why: 'Schützt vor peinlichem Raten und signalisiert sofort aufrichtiges Interesse.',
    anchor: 'Napoleon III. · S. 113',
  },
  {
    step: 2,
    title: 'Buchstabieren lassen',
    action: 'Bei ungewöhnlichen Namen freundlich nach der Schreibweise fragen — wie Sid Levy bei „Nicodemus Papadopoulos“.',
    why: 'Einen Namen falsch zu schreiben ist ein deutlicher Minuspunkt; ihn richtig zu merken ein subtiles Kompliment (S. 108).',
    anchor: 'Napoleon III. & Sid Levy · S. 108–113',
  },
  {
    step: 3,
    title: 'Wiederholen & verknüpfen',
    action: 'Namen im Gespräch mehrfach natürlich verwenden und mit Gesicht, Tätigkeit, Familie & Interessen verknüpfen.',
    why: 'So merkte sich Jim Farley 50.000 Personen mit Vornamen — und fragte Jahre später gezielt nach Frau & Kindern!',
    anchor: 'Jim Farley · S. 106–107',
  },
  {
    step: 4,
    title: 'Aufschreiben, einprägen, zerreißen',
    action: 'Sobald du allein bist: Namen aufschreiben, konzentriert anschauen (Auge + Ohr nutzen) und den Zettel zerreißen.',
    why: 'Doppelte Speicherung im Gedächtnis — der Name brennt sich dauerhaft ein.',
    anchor: 'Napoleon III. · S. 113',
  },
] as const

const NAME_PROOF_CASES = [
  {
    id: 'carnegie-steel',
    label: 'Andrew Carnegie (Kaninchen & Stahlwerk)',
    text: 'Schon als Junge benannte er Kaninchen nach Nachbarskindern — sofort sammelten alle begeistert Klee & Löwenzahn. Später taufte er sein riesiges Hüttenwerk „Edgar Thomson Stahlwerk“ nach dem Chef der Pennsylvania Railroad und gewann den Riesenauftrag (S. 109–110).',
  },
  {
    id: 'eunice',
    label: 'GM-Kantine („Hallo Eunice“)',
    text: 'Ken Nottingham las das Namensschild einer mürrischen Kantinen-Mitarbeiterin, lächelte und sagte „Hallo Eunice“ — ab sofort strahlte sie und lud ihm eine riesige Portion auf den Teller (S. 113–114).',
  },
  {
    id: 'fdr',
    label: 'Franklin D. Roosevelt (Mechaniker)',
    text: 'FDR merkte sich die Namen von Lieferanten, Kofferträgern und einem schüchternen Mechaniker — gab ihm die Hand, sprach ihn beim Namen an und schrieb ihm später sogar persönlich einen Dankesbrief (S. 111–112).',
  },
] as const

const BIRTHDAY_STEPS = [
  {
    step: '01',
    title: 'Im Gespräch erfragen',
    detail: 'Interessiere dich aufrichtig und frage nebenbei nach dem Geburtstag (oder wichtigen Anlässen).',
  },
  {
    step: '02',
    title: 'Sofort notieren',
    detail: 'Nach dem Treffen Namen + Geburtsdatum + 1 persönliches Detail (Familie, Hobby) festhalten.',
  },
  {
    step: '03',
    title: 'Januar-Übertrag',
    detail: 'Jeden Januar alle Geburtstage geschlossen in den neuen Jahreskalender übertragen (S. 91).',
  },
  {
    step: '04',
    title: 'Pünktlich gratulieren',
    detail: 'Kurze, persönliche Nachricht oder Anruf — „Häufig bin ich der einzige Mensch, der an diesen Geburtstag gedacht hat!“',
  },
] as const

export function NameAndBirthdayVaultLab() {
  const [tab, setTab] = useState<'names' | 'birthdays'>('names')
  const [activeStep, setActiveStep] = useState<number>(1)
  const [proofId, setProofId] = useState<string>(NAME_PROOF_CASES[0].id)

  const currentStep = NAPOLEON_STEPS.find((s) => s.step === activeStep) ?? NAPOLEON_STEPS[0]
  const currentProof = NAME_PROOF_CASES.find((p) => p.id === proofId) ?? NAME_PROOF_CASES[0]

  return (
    <div className="space-y-4">
      {/* Main Tab Switch */}
      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setTab('names')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'names' ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Namens-Tresor (Napoleon III. &amp; Farley)
        </button>
        <button
          type="button"
          onClick={() => setTab('birthdays')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'birthdays' ? 'bg-[#0071E3] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Geburtstags-System (S. 91)
        </button>
      </div>

      {tab === 'names' ? (
        <div className="space-y-4">
          {/* 4-Step Interactive Trainer */}
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#1D1D1F]">
                4-Schritte-Protokoll: Namen dauerhaft merken (Regel 3 · Teil 2)
              </span>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#15803D]">
                Schritt {currentStep.step} / 4
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {NAPOLEON_STEPS.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(s.step)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    activeStep === s.step
                      ? 'border-[#15803D] bg-[#F0FDF4]'
                      : 'border-black/[0.06] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                  }`}
                >
                  <div className="font-mono text-[10px] font-extrabold text-[#15803D]">
                    0{s.step}
                  </div>
                  <div className="mt-0.5 text-xs font-extrabold text-[#1D1D1F]">{s.title}</div>
                </button>
              ))}
            </div>

            <div className="mt-3.5 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
              <div className="text-[11px] font-extrabold tracking-wide text-[#15803D] uppercase">
                {currentStep.anchor}
              </div>
              <p className="mt-1 text-sm leading-relaxed font-bold text-[#14532D]">
                {currentStep.action}
              </p>
              <p className="mt-2 text-xs leading-relaxed font-medium text-[#1D1D1F]">
                <strong>Wirkung:</strong> {currentStep.why}
              </p>
            </div>
          </div>

          {/* Proof Cards */}
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
            <div className="text-[11px] font-extrabold tracking-wide text-[#6E6E73] uppercase">
              Beweise aus dem Buch — „Musik in den Ohren“
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {NAME_PROOF_CASES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProofId(p.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    proofId === p.id
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <p className="mt-3 rounded-xl bg-[#F5F5F7] p-3.5 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              {currentProof.text}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
            <div className="text-xs font-extrabold text-[#1D1D1F]">
              Carnegies Jahres-Workflow für aufrichtiges Interesse (deine gelbe Markierung · S. 91)
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {BIRTHDAY_STEPS.map((b) => (
                <div
                  key={b.step}
                  className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5"
                >
                  <span className="font-mono text-[10px] font-extrabold text-[#0071E3]">
                    SCHRITT {b.step}
                  </span>
                  <div className="mt-1 text-xs font-extrabold text-[#1D1D1F]">{b.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed font-medium text-[#1E3A8A]">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-xs">
              <div className="font-extrabold text-[#15803D]">
                Theodore Roosevelt &amp; die Virginiawachtel (S. 87–88)
              </div>
              <p className="mt-1 leading-relaxed font-medium text-[#14532D]">
                Roosevelt rief persönlich beim Kammerdiener James Amos an, um dessen Frau auf eine
                seltene Virginiawachtel vor dem Fenster hinzuweisen — und grüßte selbst Küchenmädchen
                mit Namen. Kleine Aufmerksamkeiten machen überall willkommen!
              </p>
            </div>
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-xs">
              <div className="font-extrabold text-[#B45309]">
                Duke of Windsor &amp; Hund Tippy (S. 84 &amp; 90)
              </div>
              <p className="mt-1 leading-relaxed font-medium text-[#78350F]">
                Der Herzog lernte monatelang Spanisch, um in der Landessprache zu reden — und ein
                Hund schließt in 2 Monaten mehr Freundschaften als Menschen in 2 Jahren, weil er
                aufrichtig an anderen interessiert ist statt an sich selbst.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 8. William James' „Handlung → Gefühl“-Schleife & Phone Power (Teil 2 · Kap. 2)
 * ============================================================================ */
export function SmileActionEmotionLab() {
  const [loopMode, setLoopMode] = useState<'body-first' | 'wait-mood'>('body-first')
  const isBodyFirst = loopMode === 'body-first'

  return (
    <div className="space-y-4">
      {/* William James Body-First Control Loop */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-[#1D1D1F]">
              William James' Regelkreis: Handlung reguliert Gefühl (S. 101–102)
            </div>
            <div className="text-[11px] font-medium text-[#6E6E73]">
              Gefühle lassen sich nicht direkt befehlen — aber deine Handlung &amp; Haltung schon!
            </div>
          </div>
          <div className="inline-flex rounded-full bg-[#EFEFF4] p-0.5">
            <button
              type="button"
              onClick={() => setLoopMode('wait-mood')}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                !isBodyFirst ? 'bg-[#DC2626] text-white' : 'text-[#515154]'
              }`}
            >
              × Auf Laune warten
            </button>
            <button
              type="button"
              onClick={() => setLoopMode('body-first')}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                isBodyFirst ? 'bg-[#15803D] text-white' : 'text-[#515154]'
              }`}
            >
              ✓ Handlung zuerst (James)
            </button>
          </div>
        </div>

        <div className="mt-3.5 grid gap-2.5 md:grid-cols-3">
          <div
            className={`rounded-xl border p-3.5 ${
              isBodyFirst ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#FECACA] bg-[#FEF2F2]'
            }`}
          >
            <span
              className={`font-mono text-[10px] font-extrabold uppercase ${
                isBodyFirst ? 'text-[#15803D]' : 'text-[#DC2626]'
              }`}
            >
              1 · Willens-Hebel (Kontrollierbar)
            </span>
            <p className="mt-1 text-xs leading-relaxed font-bold text-[#1D1D1F]">
              {isBodyFirst
                ? 'Fröhlich aufrecht hinsetzen, bewusst lächeln, pfeifen oder so sprechen, als wärst du schon gut gelaunt.'
                : 'Finster dreinschauen, zusammengesunken sitzen und denken: „Ich bin heute einfach schlecht drauf.“'}
            </p>
          </div>

          <div className="rounded-xl border border-black/[0.07] bg-[#FAFAFC] p-3.5">
            <span className="font-mono text-[10px] font-extrabold text-[#6E6E73] uppercase">
              2 · Innere &amp; äußere Resonanz
            </span>
            <p className="mt-1 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              {isBodyFirst
                ? 'Körper & Stimme ziehen das Gefühl nach — und Menschen lächeln reflexartig zurück (Baby im Wartezimmer · S. 97–98).'
                : 'Dein Umfeld spiegelt die Kälte zurück → Stress und Ablehnung bestätigen deine schlechte Stimmung.'}
            </p>
          </div>

          <div
            className={`rounded-xl border p-3.5 ${
              isBodyFirst ? 'border-[#86EFAC] bg-white' : 'border-[#FCA5A5] bg-white'
            }`}
          >
            <span
              className={`font-mono text-[10px] font-extrabold uppercase ${
                isBodyFirst ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              3 · Ergebnis (Shakespeare · S. 102)
            </span>
            <p className="mt-1 text-xs leading-relaxed font-bold text-[#1D1D1F]">
              {isBodyFirst
                ? 'Echte gute Laune & spürbare Ausstrahlung — „Denn an sich ist nichts gut oder schlecht, das Denken macht es erst dazu.“'
                : 'Abwärtsspirale aus Frust — selbst hohe Qualifikation verliert gegen finstere Ausstrahlung.'}
            </p>
          </div>
        </div>
      </div>

      {/* Before/After Compare for Smile & Phone Power */}
      <BeforeAfterCompare
        sliderLabel="Erster Eindruck & Phone Power (S. 97–104)"
        left={{
          title: 'Finsterer Blick & Druck',
          badge: 'Verschließt Türen',
          accent: '#DC2626',
          summary:
            'Selbst fachliche Top-Qualifikation scheitert, wenn Ausstrahlung und Stimme Ablehnung senden.',
          bullets: [
            'Kaufhaus-Personalchefin (S. 98): Kein Job für den Philosophie-Doktor mit finsterer Miene',
            'Börsenmakler Steinhardt: 18 Jahre Morgenmuffel → distanzierte Kunden & Ehe',
            'Aufgesetztes Grinsen wird durchschaut — es braucht Wärme von innen',
          ],
          metrics: [
            { label: 'Sympathie-Wirkung', value: 19 },
            { label: 'Telefon-Resonanz', value: 24 },
          ],
        }}
        right={{
          title: 'Echtes Lächeln & Phone Power',
          badge: 'Regel 2 · „Ich mag Sie“',
          accent: '#15803D',
          summary:
            'Ein aufrichtiges Lächeln sagt ohne Worte: „Ich mag Sie. Ich freue mich, Sie zu sehen.“',
          bullets: [
            'Charles Schwab: Sein Lächeln war „eine Million Dollar wert“ (S. 97)',
            'Phone Power (Robert Cryer, S. 98): Man hört ein Lächeln sofort in der Stimme am Telefon!',
            'Steinhardts 1-Wochen-Experiment: Lächeln verwandelt Büro, Kunden und Zuhause',
          ],
          metrics: [
            { label: 'Sympathie-Wirkung', value: 96 },
            { label: 'Telefon-Resonanz', value: 94 },
          ],
        }}
      />
    </div>
  )
}

/* ============================================================================
 * 9. Überraschungs-Visualisierung: Der „Ich-vs.-Du“-Gesprächs-Radar
 *    3.900× „Ich“-Studie (S. 84), 100×-Prinzip (S. 125) & Zuhör-Deeskalation
 * ============================================================================ */
interface ListeningCase {
  id: string
  label: string
  context: string
  egoPath: {
    action: string
    iSharePct: number
    sympathyPct: number
    result: string
  }
  listenPath: {
    action: string
    iSharePct: number
    sympathyPct: number
    result: string
  }
}

const LISTENING_CASES: ListeningCase[] = [
  {
    id: 'botanist',
    label: 'Botaniker-Dinner (S. 115–116)',
    context: 'Du triffst beim Abendessen einen berühmten Botaniker und weißt selbst fast nichts über Pflanzen.',
    egoPath: {
      action: 'Du versuchst mit eigenen Geschichten zu glänzen, wechselst das Thema oder unterbrichst ihn.',
      iSharePct: 78,
      sympathyPct: 22,
      result: 'Er langweilt sich höflich — niemand merkt sich das Gespräch positiv.',
    },
    listenPath: {
      action:
        'Du hörst stundenlang gebannt zu, stellst neugierige Fragen zu seinen Experimenten und ermunterst ihn weiterzuerzählen.',
      iSharePct: 12,
      sympathyPct: 98,
      result:
        'Er lobt dich beim Gastgeber als „einen der interessantesten und gewandtesten Gesprächspartner“ — obwohl du fast nichts gesagt hast! (Jack Woodford: implizites Kompliment)',
    },
  },
  {
    id: 'detmer',
    label: 'Wütender Kunde Detmer (S. 120–122)',
    context: 'Ein großer Kunde stürmt kochend vor Wut ins Büro — es geht um eine strittige 15-Dollar-Rechnung.',
    egoPath: {
      action: 'Du rechtfertigst sofort deine Firma, beweist ihm seinen Fehler und unterbrichst seine Tirade.',
      iSharePct: 68,
      sympathyPct: 11,
      result: 'Eskalation: Stolz verletzt, Kunde bricht die Geschäftsbeziehung ab.',
    },
    listenPath: {
      action:
        'Julian Detmer hört ohne ein einziges Gegenwort ruhig zu, lässt ihn komplett Dampf ablassen und fragt gelassen nach.',
      iSharePct: 15,
      sympathyPct: 96,
      result:
        'Der Zorn verpufft komplett — der Kunde gibt die größte Bestellung seiner Geschichte auf und benennt später sogar seinen Sohn nach Detmer!',
    },
  },
  {
    id: 'querulant',
    label: 'NY-Telephone-Querulant & Lincoln (S. 119 & 123)',
    context: 'Ein verbitterter Kunde beschimpft dein Unternehmen seit Monaten — oder ein Freund steckt in einer schweren Krise.',
    egoPath: {
      action: 'Du belehrst ihn mit Paragrafen, gibst vorschnelle Ratschläge und wehrst Beschwerden ab.',
      iSharePct: 72,
      sympathyPct: 16,
      result: 'Er fühlt sich unverstanden und kämpft aus Prinzip immer verbissener weiter.',
    },
    listenPath: {
      action:
        'Vier Treffen lang einfach nur freundlich, wohlgesonnen und ungeteilt zuhören (wie Charles W. Eliot & Lincoln bei seinem Nachbarn).',
      iSharePct: 10,
      sympathyPct: 95,
      result:
        'Der Querulant zahlt freiwillig die gesamte Rechnung und entschuldigt sich! Denn in schwierigen Situationen will man sich vor allem aussprechen (S. 123–124).',
    },
  },
]

export function IvsYouConversationRadar() {
  const [caseId, setCaseId] = useState(LISTENING_CASES[0].id)
  const [mode, setMode] = useState<'ego' | 'listen'>('listen')

  const active = LISTENING_CASES.find((c) => c.id === caseId) ?? LISTENING_CASES[0]
  const isListen = mode === 'listen'
  const view = isListen ? active.listenPath : active.egoPath

  return (
    <div className="space-y-4">
      {/* Data Banner: 3.900x "Ich" + 100x-Prinzip */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[10px] font-extrabold text-[#DC2626] uppercase">
              NY Telephone Studie · S. 84
            </span>
            <span className="font-mono text-lg font-black text-[#B91C1C]">3.900× „Ich“</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed font-semibold text-[#7F1D1D]">
            In nur <strong>500 Telefonaten</strong> war „Ich“ das mit Abstand häufigste Wort (~8×
            pro Anruf!). Auch auf einem Gruppenfoto suchen wir alle zuerst unser eigenes Gesicht.
          </p>
        </div>

        <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-[10px] font-extrabold text-[#15803D] uppercase">
              Das 100×-Prinzip · S. 125
            </span>
            <span className="font-mono text-lg font-black text-[#14532D]">100× Fokus</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed font-semibold text-[#14532D]">
            Dein Gegenüber interessiert sich <strong>hundertmal mehr</strong> für sich, seine
            Wünsche &amp; Probleme (Zahnschmerzen) als für deine (Hungersnot in China).
          </p>
        </div>
      </div>

      {/* Interactive Listening Simulator */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="flex flex-wrap items-center gap-1.5">
          {LISTENING_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                caseId === c.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs font-semibold text-[#515154]">{active.context}</p>

        <div className="mt-3 inline-flex rounded-full bg-[#EFEFF4] p-1">
          <button
            type="button"
            onClick={() => setMode('ego')}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
              !isListen ? 'bg-[#DC2626] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
            }`}
          >
            Ego-Modus (Selber reden)
          </button>
          <button
            type="button"
            onClick={() => setMode('listen')}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
              isListen ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
            }`}
          >
            Zuhör-Modus (Regel 4 · Eliot &amp; Freud)
          </button>
        </div>

        <div
          className={`mt-3.5 space-y-3 rounded-2xl border p-4 ${
            isListen ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#FECACA] bg-[#FEF2F2]'
          }`}
        >
          <p className="text-xs leading-relaxed font-bold text-[#1D1D1F]">
            <span className={isListen ? 'text-[#15803D]' : 'text-[#DC2626]'}>Verhalten: </span>
            {view.action}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-[#515154]">
                <span>Eigener „Ich“-Redeanteil</span>
                <span className="font-mono text-[#1D1D1F]">{view.iSharePct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${view.iSharePct}%`,
                    backgroundColor: isListen ? '#0071E3' : '#DC2626',
                  }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-[#515154]">
                <span>Sympathie &amp; Gesprächs-Erfolg</span>
                <span className="font-mono text-[#1D1D1F]">{view.sympathyPct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/80">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${view.sympathyPct}%`,
                    backgroundColor: isListen ? '#15803D' : '#DC2626',
                  }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/90 p-3 text-xs leading-relaxed font-bold text-[#1D1D1F]">
            <span className="text-[#6E6E73]">Ergebnis im Buch: </span>
            {view.result}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 10. Der 9-Punkte-Deeskalations- & „Weiße-Magie“-Konfliktlöser
 *     (Teil 3 · Kap. 1–4 · S. 145–181 · SYS 07)
 * ============================================================================ */
const ECONOMIC_PRESS_STEPS = [
  {
    num: 1,
    title: 'Widerspruch positiv bewerten',
    detail: 'Eine andere Meinung schützt dich vor blinden Flecken — freue dich über neue Perspektiven statt sie abzuwehren.',
  },
  {
    num: 2,
    title: 'Der ersten spontanen Reaktion misstrauen',
    detail: 'Unser erster Reflex im Streit ist fast immer defensiv — bleib ruhig und misstraue dem Ego-Impuls.',
  },
  {
    num: 3,
    title: 'Sich selbst beherrschen',
    detail: 'Die Größe eines Menschen zeigt sich daran, was ihn aus der Fassung bringt.',
  },
  {
    num: 4,
    title: 'Zuerst komplett zuhören',
    detail: 'Lass dein Gegenüber ohne Unterbrechung ausreden — Widerstand baut nur Mauern.',
  },
  {
    num: 5,
    title: 'Übereinstimmungen suchen',
    detail: 'Hebe nach dem Zuhören zuerst alles hervor, worin ihr euch bereits einig seid.',
  },
  {
    num: 6,
    title: 'Ehrlich einen eigenen Irrtum zugeben',
    detail: 'Entschuldige dich für Punkte, in denen du dich geirrt hast — das entwaffnet den Gegner sofort.',
  },
  {
    num: 7,
    title: 'Versprechen, die Ideen eingehend zu prüfen',
    detail: 'Nimm die Argumente des anderen ernst und prüfe sie sorgfältig — vielleicht hat er tatsächlich recht.',
  },
  {
    num: 8,
    title: 'Aufrichtig für das Interesse danken',
    detail: 'Jemand, der sich die Zeit nimmt zu widersprechen, interessiert sich für dasselbe Thema wie du.',
  },
  {
    num: 9,
    title: 'Nicht sofort reagieren & Reflexionsfragen stellen',
    detail: 'Bedenkzeit nehmen und fragen: „Könnte mein Gegenüber zumindest teilweise recht haben? Hilft meine Reaktion dem Problem oder nur meinem Ego?“',
  },
] as const

interface DisarmCase {
  id: string
  label: string
  rule: string
  trigger: string
  attackPath: {
    quote: string
    egoDefense: number
    goodwill: number
    outcome: string
  }
  disarmPath: {
    quote: string
    egoDefense: number
    goodwill: number
    outcome: string
  }
}

const DISARM_CASES: DisarmCase[] = [
  {
    id: 'white-magic',
    label: '„Weiße Magie“ (Kap. 2)',
    rule: 'Regel 2 · Nie „Das ist falsch“ sagen (S. 155 & 160)',
    trigger: 'Jemand behauptet in einer Diskussion etwas Offensichtlich Falsches — dein innerer Besserwisser will korrigieren.',
    attackPath: {
      quote: '„Das ist schlicht falsch! Ich kann Ihnen zweifelsohne beweisen, dass Sie sich irren.“',
      egoDefense: 94,
      goodwill: 10,
      outcome: 'Trifft Intellekt, Stolz & Selbstrespekt → der andere schlägt zurück und klammert sich stur an seinen Irrtum (Franklins dogmatische Wörter).',
    },
    disarmPath: {
      quote: '„Zurzeit stellt es sich mir etwas anders dar — vielleicht liege ich falsch. Ich irre mich häufig. Schauen wir uns gemeinsam die Tatsachen an.“',
      egoDefense: 14,
      goodwill: 92,
      outcome: 'Niemand kann gegen „Vielleicht liege ich falsch“ kämpfen! Beide prüfen sachlich die Fakten — ganz ohne Gesichtsverlust.',
    },
  },
  {
    id: 'rex',
    label: 'Hund Rex & Polizist (Kap. 3)',
    rule: 'Regel 3 · Irrtum sofort & vehement zugeben (S. 166–167)',
    trigger: 'Carnegie wird im Forest Park erneut mit unangeleintem Hund Rex von einem wütenden Polizisten erwischt.',
    attackPath: {
      quote: '„Ach kommen Sie, hier ist doch niemand! Er tut keiner Fliege etwas, seien Sie nicht so kleinlich!“',
      egoDefense: 91,
      goodwill: 8,
      outcome: 'Der Polizist fühlt sich provoziert, pocht auf seine Autorität und stellt sofort eine Anzeige aus.',
    },
    disarmPath: {
      quote: '„Sie haben mich auf frischer Tat ertappt, ich bin schuldig! Keine Ausrede — Sie hatten mich letzte Woche gewarnt.“',
      egoDefense: 12,
      goodwill: 96,
      outcome: 'Indem Carnegie sich selbst scharf verurteilt, kann der Polizist seine Wichtigkeit nur noch durch Großherzigkeit zeigen: „Lassen Sie ihn hinter dem Hügel laufen!“',
    },
  },
  {
    id: 'warren',
    label: 'Grafiker Warren (Kap. 3)',
    rule: 'Regel 3 · Wind aus den Segeln nehmen (S. 168–170)',
    trigger: 'Ein gefürchteter, extrem kritischer Art Director ruft Ferdinand E. Warren wegen eines Fehlers in einer Zeichnung herbei.',
    attackPath: {
      quote: '„Das Briefing war aber unklar — unter dem Zeitdruck konnte man das gar nicht anders zeichnen!“',
      egoDefense: 88,
      goodwill: 15,
      outcome: 'Heftige Standpauke, verhärtete Fronten und drohender Verlust des Auftraggebers.',
    },
    disarmPath: {
      quote: '„Sie haben völlig recht, das ist unentschuldbar! Ich zeichne seit Jahren für Sie und hätte es besser wissen müssen. Es tut mir aufrichtig leid.“',
      egoDefense: 15,
      goodwill: 94,
      outcome: 'Der Kritiker schaltet sofort auf Verteidiger um („Ach, so schlimm war es gar nicht“), lädt Warren zum Essen ein und gibt ihm neue Aufträge!',
    },
  },
  {
    id: 'sun-wind',
    label: 'Sonne vs. Wind & Streik (Kap. 4)',
    rule: 'Regel 4 · Mit Freundlichkeit ans Ziel (S. 174–180)',
    trigger: '2.500 Arbeiter streiken bei White Motor Company (Robert F. Black) — oder ein Gegner versteckt sich hinter Wut.',
    attackPath: {
      quote: 'Geballte Fäuste, öffentliche Drohungen, Streikbrecher und ein Eimer Galle (Woodrow Wilson & Äsops Wind).',
      egoDefense: 96,
      goodwill: 9,
      outcome: 'Je stärker der Wind bläst, desto fester hält der Wanderer seinen Mantel zu — Gewalt & Zorn erzeugen endlose Eskalation.',
    },
    disarmPath: {
      quote: 'Ein Tropfen Honig (Lincoln): Black lobt den friedlichen Streik, kauft Baseballschläger & mietet Bowlingbahnen für die Streikenden.',
      egoDefense: 16,
      goodwill: 95,
      outcome: 'Die Streikenden fegen freiwillig den Werkshof sauber und beenden den Streik binnen einer Woche ohne böses Blut! Sanftmut schlägt Gewalt.',
    },
  },
]

export function ConflictDeescalationWhiteMagicLab() {
  const [tab, setTab] = useState<'checklist' | 'disarm'>('checklist')
  const [checkedSteps, setCheckedSteps] = useState<number[]>([1, 2, 4])
  const [caseId, setCaseId] = useState<string>(DISARM_CASES[0].id)
  const [mode, setMode] = useState<'attack' | 'disarm'>('disarm')

  const toggleStep = (num: number) => {
    setCheckedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num],
    )
  }

  const heatTemp = Math.max(18, Math.round(96 - (checkedSteps.length / 9) * 78))
  const activeCase = DISARM_CASES.find((c) => c.id === caseId) ?? DISARM_CASES[0]
  const view = mode === 'disarm' ? activeCase.disarmPath : activeCase.attackPath

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setTab('checklist')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'checklist' ? 'bg-[#1D1D1F] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          9-Punkte-Notfallplan (S. 151–152)
        </button>
        <button
          type="button"
          onClick={() => setTab('disarm')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'disarm' ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Weiße Magie, Rex &amp; Sonne vs. Wind
        </button>
      </div>

      {tab === 'checklist' ? (
        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-extrabold text-[#1D1D1F]">
                Economic-Press-Deeskalations-Checkliste (komplett markiert · S. 151–152)
              </div>
              <p className="text-[11px] font-medium text-[#6E6E73]">
                Klicke die Schritte ab, um einen drohenden Streit von 96 °C auf 18 °C abzukühlen:
              </p>
            </div>
            <div
              className={`rounded-full px-3 py-1 font-mono text-xs font-extrabold ${
                heatTemp > 60
                  ? 'bg-[#FEE2E2] text-[#B91C1C]'
                  : heatTemp > 35
                    ? 'bg-[#FEF3C7] text-[#B45309]'
                    : 'bg-[#DCFCE7] text-[#15803D]'
              }`}
            >
              Konflikt-Hitze: {heatTemp} °C ({checkedSteps.length}/9)
            </div>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#EFEFF4]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${(checkedSteps.length / 9) * 100}%`,
                backgroundColor: heatTemp > 60 ? '#DC2626' : heatTemp > 35 ? '#D97706' : '#15803D',
              }}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {ECONOMIC_PRESS_STEPS.map((step) => {
              const done = checkedSteps.includes(step.num)
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => toggleStep(step.num)}
                  className={`rounded-xl border p-3 text-left transition ${
                    done
                      ? 'border-[#86EFAC] bg-[#F0FDF4]'
                      : 'border-black/[0.07] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`font-mono text-[10px] font-extrabold ${
                        done ? 'text-[#15803D]' : 'text-[#86868B]'
                      }`}
                    >
                      SCHRITT 0{step.num}
                    </span>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-black ${
                        done ? 'bg-[#15803D] text-white' : 'bg-black/[0.08] text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-extrabold text-[#1D1D1F]">{step.title}</div>
                  <p className="mt-1 text-[11px] leading-snug font-medium text-[#515154]">
                    {step.detail}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-xs font-semibold text-[#1D1D1F]">
            <span>
              <strong>Regel 1 (Teil 3):</strong> „Ein Mensch, der überzeugt wird gegen seinen Willen,
              bleibt seiner Meinung treu im Stillen.“ (S. 147)
            </span>
            <button
              type="button"
              onClick={() =>
                setCheckedSteps(checkedSteps.length === 9 ? [] : ECONOMIC_PRESS_STEPS.map((s) => s.num))
              }
              className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0071E3] ring-1 ring-black/[0.08] hover:bg-[#E8F2FC]"
            >
              {checkedSteps.length === 9 ? 'Zurücksetzen' : 'Alle 9 aktivieren'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {DISARM_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCaseId(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  caseId === c.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#F5F5F7] p-3">
            <div className="font-mono text-[10px] font-extrabold text-[#15803D] uppercase">
              {activeCase.rule}
            </div>
            <p className="mt-0.5 text-xs font-bold text-[#1D1D1F]">{activeCase.trigger}</p>
          </div>

          <div className="inline-flex rounded-full bg-[#EFEFF4] p-1">
            <button
              type="button"
              onClick={() => setMode('attack')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                mode === 'attack' ? 'bg-[#DC2626] text-white' : 'text-[#515154]'
              }`}
            >
              × Rechthaberei &amp; Druck
            </button>
            <button
              type="button"
              onClick={() => setMode('disarm')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                mode === 'disarm' ? 'bg-[#15803D] text-white' : 'text-[#515154]'
              }`}
            >
              ✓ Diplomatische Entwaffnung
            </button>
          </div>

          <div
            className={`space-y-3 rounded-2xl border p-4 ${
              mode === 'disarm'
                ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                : 'border-[#FECACA] bg-[#FEF2F2]'
            }`}
          >
            <blockquote className="text-sm leading-relaxed font-extrabold text-[#1D1D1F]">
              {view.quote}
            </blockquote>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-[#515154]">
                  <span>Trotz &amp; Ego-Blockade</span>
                  <span className="font-mono text-[#1D1D1F]">{view.egoDefense}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${view.egoDefense}%`,
                      backgroundColor: view.egoDefense > 50 ? '#DC2626' : '#15803D',
                    }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-[#515154]">
                  <span>Wohlwollen &amp; Einsicht</span>
                  <span className="font-mono text-[#1D1D1F]">{view.goodwill}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${view.goodwill}%`,
                      backgroundColor: view.goodwill > 50 ? '#15803D' : '#DC2626',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white/90 p-3 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              <strong>Wirkung im Buch:</strong> {view.outcome}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 11. Die Sokratische „Ja-Kette“ & Ideen-Eigentum-Werkstatt
 *     (Teil 3 · Kap. 5–9 · S. 182–214 · SYS 08)
 * ============================================================================ */
const YES_CHAIN_CASES = [
  {
    id: 'westinghouse',
    label: 'Westinghouse-Motoren (47 °C)',
    noStart: '„Ihre Vorgaben stimmen nicht — unser Motor ist absolut sicher!“ → Einkäufer sagt sofort NEIN, Stolz blockiert jede Logik.',
    yesSteps: [
      '„Sie wollen Motoren, die jahrzehntelang verlässlich laufen?“ → JA!',
      '„Eine maximale Erwärmung von 40 °C über Raumtemperatur wäre ideal?“ → JA!',
      '„Bei 22 °C Raumtemperatur liegen 47 °C sogar 15 °C unter dem Grenzwert?“ → JA! (Auftrag gewonnen!)',
    ],
    takeaway: 'Joseph Allison drehte das Gespräch über 3 unstrittige „Ja“-Fragen um — ohne ein einziges Mal zu widersprechen (S. 184–185).',
  },
  {
    id: 'bank',
    label: 'Bankkonto (James Eberson)',
    noStart: '„Ohne diese Formular-Antworten kann ich Ihnen kein Konto eröffnen!“ → Kunde steht wütend auf und geht.',
    yesSteps: [
      '„Sie möchten, dass Ihr Geld im Todesfall direkt an Ihre nächsten Angehörigen geht?“ → JA!',
      '„Und es ist gut, wenn wir genau wissen, wer Ihre nächsten Angehörigen sind?“ → JA!',
      '„Dann hilft uns dieser kurze Eintrag, genau das für Sie abzusichern.“ → JA! (Kunde füllt alles freiwillig aus)',
    ],
    takeaway: 'Harry Overstreet (Billardkugel-Prinzip): Ein „Nein“ versetzt den gesamten Organismus in Ablehnung — ein „Ja, ja“ hält ihn offen (S. 182–184).',
  },
  {
    id: 'gospels',
    label: 'Reden lassen (Kehlkopf & Hühner)',
    noStart: 'Verkäufer redet 40 Minuten ununterbrochen über die eigenen Produktvorteile → Kunde fühlt sich überredet und kauft nichts.',
    yesSteps: [
      'G.B.R. verliert vor dem 1,5-Mio.-$-Termin durch Kehlkopfentzündung die Stimme und schreibt nur Fragen auf einen Zettel.',
      'Der Kunde redet eine volle Stunde lang über seine Wünsche — und verkauft sich das Produkt praktisch selbst.',
      'Mrs. Druckenbrods Hühner: Fragen stellen statt dozieren → „Menschen lassen sich nicht kaufen, sie müssen selbst kaufen!“ (S. 189–192).',
    ],
    takeaway: 'Regel 6: Überlassen Sie es Ihrem Gegenüber, viel zu reden — unterbrechen ist gefährlich (S. 189).',
  },
] as const

const MAGIC_SPELL_CASES = [
  {
    id: 'alcott',
    label: 'Wütende Radio-Hörerin (Alcott)',
    situation: 'Eine Zuhörerin aus Philadelphia schickt Dale Carnegie einen wütenden Beschwerdebrief wegen eines Fehlers über Louisa May Alcott.',
    spellResponse:
      '„Ich kann es Ihnen kein bisschen verdenken, dass Sie verärgert sind. Wäre ich an Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt. Danke, dass Sie sich die Zeit genommen haben, mir zu schreiben.“',
    result: 'Aus Zorn wurde sofortige Entschuldigung und warme Sympathie — „mit einem einzigen Satz schmolz die Wut“ (S. 208–210).',
  },
  {
    id: 'wesson',
    label: 'Wessons unfertige Skizzen (Kap. 7)',
    situation: 'Designer Eugene Wesson hatte 3 Jahre lang vergeblich fertige Stoffmuster bei einem Top-Stylisten in New York gepitcht.',
    spellResponse:
      'Er brachte absichtlich unfertige Skizzen mit: „Ich brauche Ihren Rat — wie würden Sie diese Entwürfe zu Ende gestalten?“',
    result: 'Der Stylist gab Tipps, machte die Entwürfe zu seiner EIGENEN Idee — und kaufte danach regelmäßig für tausende Dollar (S. 196–197)!',
  },
  {
    id: 'schaljapin',
    label: 'Opernstar Schaljapin & Aufzug (Kap. 9)',
    situation: 'Opernstar Fjodor Schaljapin droht 2 Stunden vor der Aufführung abzusagen; oder ein Hotelgast tobt wegen eines defekten Aufzugs (Jay Mangum).',
    spellResponse:
      'Kein Gegenargument, sondern echtes Mitgefühl: „Es tut mir so leid, wie belastend das gerade für Sie ist — an Ihrer Stelle wäre ich genauso besorgt / verärgert.“',
    result: 'Sol Hurok: „Nichts geht über Anteilnahme an Befindlichkeiten.“ Schaljapin sang brillant — und der Hotelgast beruhigte sich sofort (S. 211–213).',
  },
] as const

export function YesChainAndOwnershipLab() {
  const [tab, setTab] = useState<'yes-chain' | 'ownership'>('yes-chain')
  const [yesCaseId, setYesCaseId] = useState<string>(YES_CHAIN_CASES[0].id)
  const [ballPath, setBallPath] = useState<'no' | 'yes'>('yes')
  const [spellId, setSpellId] = useState<string>(MAGIC_SPELL_CASES[0].id)

  const activeYes = YES_CHAIN_CASES.find((c) => c.id === yesCaseId) ?? YES_CHAIN_CASES[0]
  const activeSpell = MAGIC_SPELL_CASES.find((c) => c.id === spellId) ?? MAGIC_SPELL_CASES[0]

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setTab('yes-chain')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'yes-chain' ? 'bg-[#0071E3] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Billardkugel &amp; Ja-Kette (Kap. 5–6)
        </button>
        <button
          type="button"
          onClick={() => setTab('ownership')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            tab === 'ownership' ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          Ideen-Eigentum &amp; Zauberspruch (Kap. 7–9)
        </button>
      </div>

      {tab === 'yes-chain' ? (
        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
          <div className="flex flex-wrap gap-1.5">
            {YES_CHAIN_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setYesCaseId(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  yesCaseId === c.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-full bg-[#EFEFF4] p-1">
            <button
              type="button"
              onClick={() => setBallPath('no')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                ballPath === 'no' ? 'bg-[#DC2626] text-white' : 'text-[#515154]'
              }`}
            >
              × Start mit „Nein“ (Blockade)
            </button>
            <button
              type="button"
              onClick={() => setBallPath('yes')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                ballPath === 'yes' ? 'bg-[#15803D] text-white' : 'text-[#515154]'
              }`}
            >
              ✓ Sokratische „Ja, ja“-Kette
            </button>
          </div>

          {ballPath === 'no' ? (
            <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DC2626] text-xs font-black text-white">
                  ×
                </span>
                <span className="text-xs font-extrabold text-[#991B1B]">
                  Organismus in Ablehnung (Harry Overstreet, S. 182)
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-bold text-[#7F1D1D]">
                {activeYes.noStart}
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#991B1B]">
                Ein ausgesprochenes „Nein“ lässt sich schwer rückgängig machen — der Stolz verlangt
                Konsistenz!
              </p>
            </div>
          ) : (
            <div className="space-y-2.5 rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
              <div className="grid gap-2 sm:grid-cols-3">
                {activeYes.yesSteps.map((step, idx) => (
                  <div key={step} className="rounded-xl bg-white p-3 ring-1 ring-[#BBF7D0]">
                    <span className="inline-flex h-5 items-center rounded-full bg-[#DCFCE7] px-2 font-mono text-[10px] font-extrabold text-[#15803D]">
                      IMPULS {idx + 1} · JA ✓
                    </span>
                    <p className="mt-1.5 text-xs leading-relaxed font-bold text-[#1D1D1F]">{step}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-[#14532D]">
                <strong>Psychologischer Hebel:</strong> {activeYes.takeaway}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
          <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
            <div className="font-mono text-[10px] font-extrabold text-[#0071E3] uppercase">
              Carnegies Zauberspruch (Kap. 9 · S. 207) &amp; Goodes Zauberformel (Kap. 8 · S. 203)
            </div>
            <p className="mt-1 text-xs leading-relaxed font-extrabold text-[#1D1D1F]">
              „Ich kann es Ihnen kein bisschen verdenken, dass Sie dieser Meinung sind. Wäre ich an
              Ihrer Stelle, würde ich mich genauso fühlen wie Sie jetzt.“
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MAGIC_SPELL_CASES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSpellId(c.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  spellId === c.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl bg-[#F5F5F7] p-3.5">
              <div className="font-mono text-[10px] font-extrabold text-[#6E6E73] uppercase">
                1 · Ausgangslage
              </div>
              <p className="mt-1 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
                {activeSpell.situation}
              </p>
            </div>
            <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
              <div className="font-mono text-[10px] font-extrabold text-[#15803D] uppercase">
                2 · Carnegie-Move
              </div>
              <p className="mt-1 text-xs leading-relaxed font-bold text-[#14532D]">
                {activeSpell.spellResponse}
              </p>
            </div>
            <div className="rounded-xl border border-[#BFDBFE] bg-white p-3.5">
              <div className="font-mono text-[10px] font-extrabold text-[#0071E3] uppercase">
                3 · Ergebnis im Buch
              </div>
              <p className="mt-1 text-xs leading-relaxed font-bold text-[#1D1D1F]">
                {activeSpell.result}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 12. Die „Inszenierung & Kreide-6“-Motivations-Bühne
 *     (Teil 3 · Kap. 10–12 · S. 215–230 · SYS 09)
 * ============================================================================ */
const DRAMATIZATION_CASES = [
  {
    id: 'creme',
    label: '32 Creme-Dosen (Boynton)',
    dry: '„Unsere Umfrage zeigt, dass Frauen von zu vielen Hautcreme-Marken verwirrt sind.“ → Entscheider schaltet innerlich ab.',
    staged:
      'James B. Boynton stellt 32 echte Cremedosen direkt auf den Konferenztisch — jede beklebt mit einem Umfrage-Zitat. Ergebnis: Auftrag nach kurzer Vorführung gewonnen (S. 224–225)!',
  },
  {
    id: 'coins',
    label: 'Münzen auf dem Boden (Yeamans)',
    dry: '„Mit Ihrer veralteten Registrierkasse verlieren Sie täglich Kleingeld und Gewinn.“ → Klingt wie Standard-Verkaufsgerede.',
    staged:
      'Jim Yeamans wirft mitten im Laden eine Handvoll Münzen klirrend auf den Boden: „So verlieren Sie jedes Mal Geld, wenn ein Kunde zahlt!“ → Sofortige Bestellung (S. 223)!',
  },
  {
    id: 'rats',
    label: '2 lebende Ratten im Fenster',
    dry: 'Ein Schild im Schaufenster: „Hochwirksames Rattengift — jetzt im Angebot.“ → Passanten laufen vorbei.',
    staged:
      'Zwei lebende Ratten im Käfig direkt neben dem Produkt im Schaufenster → der Umsatz verfünffachte sich schlagartig (S. 222)!',
  },
  {
    id: 'autohaus',
    label: 'Edlere Motive: Autohaus (5/6)',
    dry: '„Zahlen Sie sofort Ihre Reparaturrechnung, sonst klagen wir!“ → Trotz, Streit und verlorener Kunde.',
    staged:
      'James L. Thomas (Kap. 10): Behandelt strittige Kunden als ehrlich & fair und überlässt ihnen die Entscheidung → 5 von 6 zahlen den vollen Betrag, 6 von 6 kaufen später einen Neuwagen (S. 218–220)!',
  },
] as const

const CHALK_STAGES = [
  {
    number: '6',
    shift: 'Tagesschicht (Start)',
    outputPct: 58,
    story:
      'Charles Schwab fragt am Ende der Tagesschicht im leistungsschwächsten Stahlwerk: „Wie viele Schmelzen heute?“ — „Sechs.“ Er malt wortlos eine riesige „6“ mit Kreide auf den Hallenboden.',
  },
  {
    number: '7',
    shift: 'Nachtschicht antwortet',
    outputPct: 74,
    story:
      'Die Nachtschicht sieht die große „6“, fragt nach ihrer Bedeutung — und wischt sie am nächsten Morgen stolz weg, um eine große „7“ auf den Boden zu schreiben!',
  },
  {
    number: '10',
    shift: 'Tagesschicht kontert',
    outputPct: 100,
    story:
      'Gepackt am Ehrgeiz legt die Tagesschicht mit voller Energie los und malt am Abend eine stolze „10“ auf den Boden. Ohne ein Wort der Kritik wurde das Schlusslicht zum Rekord-Werk (S. 226–227)!',
  },
] as const

export function DramatizationAndChallengeLab() {
  const [stageCaseId, setStageCaseId] = useState<string>(DRAMATIZATION_CASES[0].id)
  const [chalkIdx, setChalkIdx] = useState<0 | 1 | 2>(0)

  const activeStage =
    DRAMATIZATION_CASES.find((c) => c.id === stageCaseId) ?? DRAMATIZATION_CASES[0]
  const chalk = CHALK_STAGES[chalkIdx]

  return (
    <div className="space-y-4">
      {/* Top: Dramatization & Noble Motives */}
      <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#1D1D1F]">
            Regel 10 &amp; 11 · Edlere Motive &amp; Inszenierung statt trockener Fakten
          </span>
          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#B45309]">
            S. 215–225
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DRAMATIZATION_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setStageCaseId(c.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                stageCaseId === c.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs">
            <div className="font-extrabold text-[#DC2626]">× Trockene Fakten / Druck</div>
            <p className="mt-1 leading-relaxed font-semibold text-[#7F1D1D]">{activeStage.dry}</p>
          </div>
          <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5 text-xs">
            <div className="font-extrabold text-[#15803D]">✓ Inszenierung / Edler Appell</div>
            <p className="mt-1 leading-relaxed font-semibold text-[#14532D]">
              {activeStage.staged}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom: Schwab Chalkboard Simulator */}
      <div className="rounded-2xl bg-[#1D1D1F] p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] font-extrabold tracking-wide text-[#86EFAC] uppercase">
              Regel 12 · Die Herausforderung als letztes Mittel (S. 226–229)
            </div>
            <div className="mt-0.5 text-sm font-extrabold">
              Charles Schwabs Kreide-Tafel im Stahlwerk — klicke die Schichten durch
            </div>
          </div>
          <div className="inline-flex rounded-full bg-white/10 p-1">
            {CHALK_STAGES.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                onClick={() => setChalkIdx(idx as 0 | 1 | 2)}
                className={`rounded-full px-3 py-1 font-mono text-xs font-extrabold transition ${
                  chalkIdx === idx ? 'bg-[#86EFAC] text-[#14532D]' : 'text-white/75 hover:text-white'
                }`}
              >
                Kreide „{s.number}“
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[110px_1fr]">
          <div className="flex h-24 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/30 bg-white/[0.06]">
            <span className="font-mono text-4xl font-black tracking-tight text-white">
              {chalk.number}
            </span>
            <span className="text-[10px] font-bold text-[#86EFAC]">Schmelzen</span>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-[#86EFAC]">{chalk.shift}</div>
            <p className="text-xs leading-relaxed font-medium text-white/90">{chalk.story}</p>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#4ADE80] transition-all duration-300"
                style={{ width: `${chalk.outputPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 13. Wildcard: Der „Aber“-Killer & Führungs-Kritik-Transformer
 *     (Teil 4 · Kap. 1–6 · S. 231–255 · SYS 10)
 * ============================================================================ */
interface LeadershipScenario {
  id: string
  label: string
  badDraft: string
  ruleVersions: Array<{
    ruleNum: number
    shortLabel: string
    anchor: string
    snippet: string
  }>
  finalMasterpiece: string
}

const LEADERSHIP_SCENARIOS: LeadershipScenario[] = [
  {
    id: 'quality',
    label: 'Fehler im Projektbericht',
    badDraft:
      '„Dein Bericht war ordentlich, ABER die Zahlen auf Seite 4 sind schon wieder falsch! Korrigiere das bis 15 Uhr, das darf nicht passieren.“',
    ruleVersions: [
      {
        ruleNum: 1,
        shortLabel: 'Erst Lob (Zahnärztin)',
        anchor: 'Lincoln an Hooker · S. 231–236',
        snippet: '„Deine Analyse der Kundenbedürfnisse auf den ersten drei Seiten ist richtig stark!“',
      },
      {
        ruleNum: 2,
        shortLabel: '„Aber“ → „Und“ + indirekt',
        anchor: 'Toxisches „Aber“ & Schwabs Zigarren · S. 238–239',
        snippet: '„… UND wenn wir die Tabelle auf Seite 4 noch angleichen, wird die Präsentation absolut rund.“',
      },
      {
        ruleNum: 3,
        shortLabel: 'Eigene Fehler zuerst',
        anchor: 'Josephine Carnegie & Fürst von Bülow · S. 241–244',
        snippet: '„Mir sind bei genau solchen Tabellen anfangs selbst oft Zahlendreher passiert.“',
      },
      {
        ruleNum: 4,
        shortLabel: 'Frage statt Befehl',
        anchor: 'Owen D. Young (RCA) & Ian Macdonald · S. 245–247',
        snippet: '„Meinst du, wir bekommen die aktualisierten Zahlen noch vor dem 15-Uhr-Termin rein?“',
      },
      {
        ruleNum: 5,
        shortLabel: 'Gesicht wahren',
        anchor: 'Charles Steinmetz & Dwight Morrow · S. 248–250',
        snippet: 'Besprechen unter vier Augen statt vor dem Team — Würde und Stolz bleiben 100 % intakt.',
      },
      {
        ruleNum: 6,
        shortLabel: 'Präzises Mikro-Lob',
        anchor: 'B.F. Skinner & Keith Roper (Druckerei) · S. 251–255',
        snippet: 'Danach genau benennen, was exzellent korrigiert wurde — konkretes Lob statt hohler Schmeichelei.',
      },
    ],
    finalMasterpiece:
      '„Deine Kundenanalyse auf den ersten drei Seiten ist richtig stark — mir sind bei solchen Zahlentabellen anfangs selbst oft Dreher passiert — UND wenn wir Seite 4 noch kurz abgleichen, ist der Bericht perfekt. Meinst du, das schaffen wir bis 15 Uhr?“ (+ danach konkretes Roper-Lob!)',
  },
  {
    id: 'rush-order',
    label: 'Dringender Zusatzauftrag',
    badDraft:
      '„Wir haben einen Eilauftrag bekommen! Lassen Sie alles stehen und liegen und liefern Sie das bis morgen früh — keine Ausreden!“',
    ruleVersions: [
      {
        ruleNum: 1,
        shortLabel: 'Erst Lob (Zahnärztin)',
        anchor: 'Kap. 1 · S. 231–236',
        snippet: '„Ihr habt diese Woche bereits ein unglaubliches Tempo bei den Maschinen-Teilen vorgelegt.“',
      },
      {
        ruleNum: 2,
        shortLabel: 'Kein „Aber“',
        anchor: 'Kap. 2 · S. 238–239',
        snippet: 'Kein „ABER jetzt müsst ihr trotzdem Überstunden machen“ — stattdessen nahtlos verbinden mit „UND“.',
      },
      {
        ruleNum: 3,
        shortLabel: 'Eigene Grenzen zeigen',
        anchor: 'Kap. 3 · S. 241–244',
        snippet: '„Ich weiß selbst, wie eng unser Zeitplan ist — ich hätte den Auftrag allein nicht zusagen können.“',
      },
      {
        ruleNum: 4,
        shortLabel: 'Frage statt Befehl',
        anchor: 'Ian Macdonald (Johannesburg) · S. 246–247',
        snippet: '„Wie schaffen wir es gemeinsam, diesen wichtigen Kundenauftrag trotzdem abzuwickeln?“',
      },
      {
        ruleNum: 5,
        shortLabel: 'Gesicht wahren',
        anchor: 'Saint-Exupéry · S. 248–250',
        snippet: 'Eigenverantwortung der Profis respektieren — niemand wird wie ein Befehlsempfänger behandelt.',
      },
      {
        ruleNum: 6,
        shortLabel: 'Präzises Mikro-Lob',
        anchor: 'Keith Roper & William James · S. 253–255',
        snippet: 'Jeden kreativen Lösungsvorschlag und jeden Zwischenschritt sofort konkret würdigen!',
      },
    ],
    finalMasterpiece:
      '„Ihr habt diese Woche schon ein starkes Tempo vorgelegt — und genau wegen eurer Verlässlichkeit kam jetzt dieser Eilauftrag. Ich weiß selbst, wie voll der Plan ist: Habt ihr eine Idee, wie wir das gemeinsam gewuppt bekommen?“',
  },
]

export function LeadershipCritiqueTransformerLab() {
  const [scenarioId, setScenarioId] = useState<string>(LEADERSHIP_SCENARIOS[0].id)
  const [activeRules, setActiveRules] = useState<number[]>([1, 2, 4])

  const scenario =
    LEADERSHIP_SCENARIOS.find((s) => s.id === scenarioId) ?? LEADERSHIP_SCENARIOS[0]

  const toggleRule = (num: number) => {
    setActiveRules((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num].sort((a, b) => a - b),
    )
  }

  const hasButKiller = activeRules.includes(2)
  const dignityScore = Math.min(98, 16 + activeRules.length * 14)
  const motivationScore = Math.min(97, 14 + activeRules.length * 14)

  return (
    <div className="space-y-4">
      {/* Scenario Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {LEADERSHIP_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioId(sc.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                scenarioId === sc.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveRules(activeRules.length === 6 ? [] : [1, 2, 3, 4, 5, 6])}
          className="rounded-full bg-[#E8F2FC] px-3 py-1 text-[11px] font-extrabold text-[#0071E3] hover:bg-[#D6E9FA]"
        >
          {activeRules.length === 6 ? 'Alle ausschalten (Roh-Befehl)' : 'Alle 6 Führungsregeln aktivieren'}
        </button>
      </div>

      {/* 6 Toggle Pills */}
      <div className="grid gap-2 sm:grid-cols-3">
        {scenario.ruleVersions.map((rv) => {
          const isOn = activeRules.includes(rv.ruleNum)
          return (
            <button
              key={rv.ruleNum}
              type="button"
              onClick={() => toggleRule(rv.ruleNum)}
              className={`rounded-xl border p-3 text-left transition ${
                isOn
                  ? 'border-[#86EFAC] bg-[#F0FDF4]'
                  : 'border-black/[0.07] bg-white hover:bg-[#F5F5F7]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono text-[10px] font-extrabold ${
                    isOn ? 'text-[#15803D]' : 'text-[#86868B]'
                  }`}
                >
                  REGEL {rv.ruleNum}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    isOn ? 'bg-[#15803D] text-white' : 'bg-[#EFEFF4] text-[#6E6E73]'
                  }`}
                >
                  {isOn ? 'AN' : 'AUS'}
                </span>
              </div>
              <div className="mt-1 text-xs font-extrabold text-[#1D1D1F]">{rv.shortLabel}</div>
              <div className="mt-0.5 text-[10px] font-semibold text-[#6E6E73]">{rv.anchor}</div>
            </button>
          )
        })}
      </div>

      {/* Live Output Box */}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#1D1D1F]">
            Live-Führungs-Formulierung ({activeRules.length}/6 Regeln aktiv)
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
              hasButKiller
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-[#FEE2E2] text-[#DC2626]'
            }`}
          >
            {hasButKiller
              ? '✓ Toxisches „ABER“ eliminiert'
              : '⚠ „ABER“-Alarm: Kompliment wirkt unehrlich!'}
          </span>
        </div>

        {activeRules.length === 0 ? (
          <blockquote className="mt-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs leading-relaxed font-bold text-[#7F1D1D]">
            {scenario.badDraft}
          </blockquote>
        ) : activeRules.length === 6 ? (
          <blockquote className="mt-3 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] p-3.5 text-xs leading-relaxed font-bold text-[#14532D]">
            {scenario.finalMasterpiece}
          </blockquote>
        ) : (
          <div className="mt-3 space-y-1.5 rounded-xl border border-[#BFDBFE] bg-[#F8FAFC] p-3.5">
            {scenario.ruleVersions
              .filter((rv) => activeRules.includes(rv.ruleNum))
              .map((rv) => (
                <p key={rv.ruleNum} className="text-xs leading-relaxed font-semibold text-[#1D1D1F]">
                  <span className="mr-1.5 font-mono text-[10px] font-extrabold text-[#15803D]">
                    [R{rv.ruleNum}]
                  </span>
                  {rv.snippet}
                </p>
              ))}
          </div>
        )}

        {/* Gauges */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Gesichtsschutz &amp; Würde</span>
              <span className="font-mono text-[#1D1D1F]">{dignityScore}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#EFEFF4]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${dignityScore}%`,
                  backgroundColor: dignityScore > 70 ? '#15803D' : dignityScore > 40 ? '#D97706' : '#DC2626',
                }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Lern- &amp; Kooperations-Energie</span>
              <span className="font-mono text-[#1D1D1F]">{motivationScore}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#EFEFF4]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${motivationScore}%`,
                  backgroundColor: motivationScore > 70 ? '#0071E3' : motivationScore > 40 ? '#D97706' : '#DC2626',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 14. Der „Ruf-Spiegel“ — Etikettierungs- & Erwartungs-Effekt (Teil 4 · Kap. 7)
 *     S. 256–259 · Regel 7: Nomen est omen
 * ============================================================================ */
interface ReputationCase {
  id: string
  label: string
  context: string
  badLabel: {
    tag: string
    quote: string
    selfImagePct: number
    effortPct: number
    outcome: string
  }
  highRep: {
    tag: string
    quote: string
    selfImagePct: number
    effortPct: number
    outcome: string
  }
}

const REPUTATION_CASES: ReputationCase[] = [
  {
    id: 'tommy',
    label: '„Terror-Tommy“ (Mrs. Hopkins)',
    context:
      'Brooklyn, 4. Klasse: Der 9-jährige Tommy ist an der gesamten Schule als frecher „Störenfried“ verschrien — hat aber eine schnelle Auffassungsgabe.',
    badLabel: {
      tag: 'Etikett: „Störenfried / Problemkind“',
      quote:
        '„Ich habe schon gehört, was du für ein Unruhestifter bist! Wenn du wieder Ärger machst, fliegst du raus!“',
      selfImagePct: 14,
      effortPct: 12,
      outcome:
        '„Ist der Ruf erst ruiniert, lebt es sich ganz ungeniert.“ Wer nichts mehr zu verlieren hat, erfüllt genau das negative Etikett (S. 256).',
    },
    highRep: {
      tag: 'Verliehener Ruf: „Geborener Anführer“',
      quote:
        '„Tommy, wie ich hörte, bist du der geborene Anführer. Ich verlasse mich auf deine Hilfe, damit diese Klasse in diesem Jahr die Beste im Jahrgang wird.“',
      selfImagePct: 95,
      effortPct: 94,
      outcome:
        'Mrs. Ruth Hopkins lobte in den nächsten Tagen konsequent seine Stärken — selbst ein Neunjähriger wollte diesen hohen Ruf nicht enttäuschen und wurde zum Vorbild (S. 256–257)!',
    },
  },
  {
    id: 'exchange-buffet',
    label: 'Exchange Buffet (26 Filialen · 50 J.)',
    context:
      'Eine Restaurantkette mit 26 Filialen verzichtet seit 50 Jahren komplett auf Rechnungen und Kontrollen — Gäste nennen beim Gehen selbst, was sie gegessen haben.',
    badLabel: {
      tag: 'Etikett: „Potenzieller Betrüger“',
      quote:
        'Misstrauen, strenge Taschenkontrollen und kühle Überwachung an jedem Ausgang — die Botschaft: „Wir trauen euch nicht.“',
      selfImagePct: 22,
      effortPct: 20,
      outcome:
        'Misstrauen tötet Fairness — wer wie ein Dieb behandelt wird, fühlt keine innere Verpflichtung zu besonderer Ehrlichkeit.',
    },
    highRep: {
      tag: 'Verliehener Ruf: „Ehrlicher Gast“',
      quote:
        'Das Exchange Buffet macht keinen Hehl daraus, dass es jeden Gast — arm oder reich — für aufrichtig und ehrlich hält.',
      selfImagePct: 94,
      effortPct: 92,
      outcome:
        '50 Jahre lang erfolgreich in 26 Filialen ohne eine einzige Rechnung! Alle Gäste streben danach, diesem ehrlichen Ruf zu genügen (S. 257).',
    },
  },
  {
    id: 'bill',
    label: 'Mechaniker Bill (Henry Henke)',
    context:
      'Ein sonst zuverlässiger Lkw-Mechaniker in Lowell, Indiana liefert plötzlich schlampige Arbeit ab und verpasst Termine.',
    badLabel: {
      tag: 'Etikett: „Schlampiger Mitarbeiter“',
      quote:
        '„Was ist los mit dir?! Deine Arbeit ist miserabel geworden — noch ein Patzer und du kannst dir einen neuen Job suchen!“',
      selfImagePct: 16,
      effortPct: 18,
      outcome:
        'Unmut, gekränkter Stolz und innere Kündigung — Zurechtweisungen oder Kündigung lösen das Problem fast nie konstruktiv (S. 258).',
    },
    highRep: {
      tag: 'Verliehener Ruf: „Ausgezeichneter Profi“',
      quote:
        '„Bill, du bist ein guter Mechaniker mit großen Komplimenten von Kunden. Deine letzten Arbeiten entsprechen nicht deinen eigenen Ansprüchen — vielleicht finden wir zusammen eine Lösung.“',
      selfImagePct: 96,
      effortPct: 95,
      outcome:
        'Weil Henry Henke ihm seinen glänzenden Ruf vor Augen führte, konnte Bill gar nicht anders, als diesem Bild wieder gerecht zu werden — Top-Qualität sofort zurück (S. 258)!',
    },
  },
  {
    id: 'martin',
    label: 'Reinigungsmann Martin (Dublin)',
    context:
      'Eine Patientin weist Zahnarzt Dr. Martin Fitzhugh auf einen nicht ganz sauberen Pappbecher-Halter im Behandlungszimmer hin.',
    badLabel: {
      tag: 'Etikett: „Nachlässiger Putzmann“',
      quote:
        '„Martin, eine Patientin hat sich beschwert! Der Becherhalter war dreckig — arbeiten Sie endlich gründlicher!“',
      selfImagePct: 18,
      effortPct: 24,
      outcome:
        'Pflichterfüllung mit Widerwillen — vielleicht wird der eine Halter abgewischt, aber Begeisterung und Stolz auf die Arbeit gehen verloren.',
    },
    highRep: {
      tag: 'Verliehener Ruf: „Geschätzter Qualitäts-Partner“',
      quote:
        'Wertschätzende Notiz: „Danke für Ihre Arbeit! Falls eine halbe Stunde extra nötig ist für Dinge wie die Becherhalter, sagen Sie Bescheid — selbstverständlich vergüte ich Ihnen diese Extrazeit.“',
      selfImagePct: 98,
      effortPct: 99,
      outcome:
        'Am nächsten Morgen konnte sich Dr. Fitzhugh in seinem Schreibtisch spiegeln und der verchromte Becherhalter glänzte wie nie zuvor — Martin hatte sich selbst übertroffen (S. 259)!',
    },
  },
]

export function ReputationMirrorLab() {
  const [caseId, setCaseId] = useState<string>(REPUTATION_CASES[0].id)
  const [mode, setMode] = useState<'bad' | 'high'>('high')

  const active = REPUTATION_CASES.find((c) => c.id === caseId) ?? REPUTATION_CASES[0]
  const isHigh = mode === 'high'
  const view = isHigh ? active.highRep : active.badLabel

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {REPUTATION_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCaseId(c.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              caseId === c.id
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
        <div className="text-[11px] font-extrabold tracking-wide text-[#6E6E73] uppercase">
          Ausgangslage · Teil 4 · Kap. 7 (S. 256–259)
        </div>
        <p className="mt-1 text-xs leading-relaxed font-bold text-[#1D1D1F]">{active.context}</p>
      </div>

      <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
        <button
          type="button"
          onClick={() => setMode('bad')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            !isHigh ? 'bg-[#DC2626] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          × Negativ-Etikett („Nichts zu verlieren“)
        </button>
        <button
          type="button"
          onClick={() => setMode('high')}
          className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
            isHigh ? 'bg-[#15803D] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
          }`}
        >
          ✓ Regel 7: Hohen Ruf verleihen
        </button>
      </div>

      <div
        className={`space-y-3 rounded-2xl border p-4 ${
          isHigh ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#FECACA] bg-[#FEF2F2]'
        }`}
      >
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase ${
            isHigh ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEE2E2] text-[#B91C1C]'
          }`}
        >
          {view.tag}
        </span>

        <blockquote className="text-sm leading-relaxed font-extrabold text-[#1D1D1F]">
          {view.quote}
        </blockquote>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Positives Selbstbild</span>
              <span className="font-mono text-[#1D1D1F]">{view.selfImagePct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/80">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${view.selfImagePct}%`,
                  backgroundColor: isHigh ? '#15803D' : '#DC2626',
                }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-[#515154]">
              <span>Einsatz &amp; Erwartungs-Erfüllung</span>
              <span className="font-mono text-[#1D1D1F]">{view.effortPct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/80">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${view.effortPct}%`,
                  backgroundColor: isHigh ? '#0071E3' : '#DC2626',
                }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white/90 p-3 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
          <strong>Ergebnis im Buch:</strong> {view.outcome}
        </div>
      </div>
    </div>
  )
}
