import { useState } from 'react'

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
