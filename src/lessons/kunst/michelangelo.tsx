import { Building2, Hammer, Layers, Ruler, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { RealGeoMap } from '../../components/geo/RealGeoMap'
import type { GeoMarker, GeoRoute } from '../../components/geo/RealGeoMap'
import { SmartMediaImage } from '../../components/media/SmartMediaImage'
import { SmartVideoPlayer } from '../../components/media/SmartVideoPlayer'
import { BeforeAfterCompare } from '../../components/visuals'
import type { LessonDefinition } from '../../types/yuno'

const IMG_MICHELANGELO =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Michelangelo_Daniele_da_Volterra_%28dettaglio%29.jpg/1280px-Michelangelo_Daniele_da_Volterra_%28dettaglio%29.jpg'
const IMG_DAVID =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Michelangelo%27s_David_-_right_view_2.jpg/1280px-Michelangelo%27s_David_-_right_view_2.jpg'
const IMG_PIETA =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Pieta_de_Michelangelo_-_Vaticano.jpg/1280px-Pieta_de_Michelangelo_-_Vaticano.jpg'
const IMG_CREATION_ADAM =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/1280px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg'
const IMG_ST_PETERS =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/1280px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg'

/* ============================================================================
 * SCREEN 1 — Italien-Atlas, Herkunft & die Medici (Option A)
 * ============================================================================ */
const MICHELANGELO_STATIONS = [
  {
    id: 'toskana',
    year: '1475',
    label: 'Toskana (Caprese)',
    lon: 11.985,
    lat: 43.64,
    color: '#D97706',
    headline: 'Geburt in der Toskana (1475)',
    detail:
      'Michelangelo Buonarroti wurde 1475 in der Toskana geboren — genau in der Region, die das Epizentrum der italienischen Renaissance war.',
  },
  {
    id: 'florenz',
    year: 'Jugend & 1501–1504',
    label: 'Florenz',
    lon: 11.2558,
    lat: 43.7696,
    color: '#DC2626',
    headline: 'Ausbildung, Medici-Förderung & „David“',
    detail:
      'In Florenz lernte er früh das Zeichnen und Bildhauen, studierte antike Kunst und wurde von den mächtigen Medici gefördert. Sein „David“ wurde zum Symbol für Mut, Freiheit und Stolz von Florenz.',
  },
  {
    id: 'carrara',
    year: 'Rohstoff',
    label: 'Carrara',
    lon: 10.097,
    lat: 44.079,
    color: '#64748B',
    headline: 'Marmorbrüche von Carrara',
    detail:
      'Aus den berühmten weißen Marmorbrüchen von Carrara stammte der gigantische einzelne Marmorblock, aus dem Michelangelo den über fünf Meter hohen „David“ meißelte.',
  },
  {
    id: 'rom',
    year: '1499 · 1508 · 1564',
    label: 'Rom (Vatikan)',
    lon: 12.4534,
    lat: 41.9022,
    color: '#0071E3',
    headline: 'Pietà, Sixtinische Kapelle, Petersdom & Tod (1564)',
    detail:
      'In Rom gelang ihm mit der „Pietà“ der Durchbruch; ab 1508 malte er vier Jahre lang die Sixtinische Kapelle, entwarf später die Kuppel des Petersdoms und starb dort 1564.',
  },
] as const

function Screen1ItalyAndMedici() {
  const [stationIdx, setStationIdx] = useState(0)
  const active = MICHELANGELO_STATIONS[stationIdx]

  const markers: GeoMarker[] = MICHELANGELO_STATIONS.map((s, i) => ({
    id: s.id,
    label: s.label,
    sublabel: s.year,
    lon: s.lon,
    lat: s.lat,
    color: s.color,
    active: i === stationIdx,
    pulse: i === stationIdx,
  }))

  const route: GeoRoute = {
    id: 'michelangelo-route',
    points: MICHELANGELO_STATIONS.map((s) => [s.lon, s.lat]),
    color: '#DC2626',
    progress: (stationIdx + 1) / MICHELANGELO_STATIONS.length,
    strokeWidth: 3.5,
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <RealGeoMap
          center={[11.5, 43.1]}
          scale={2700}
          markers={markers}
          routes={[route]}
          onMarkerClick={(m) => {
            const idx = MICHELANGELO_STATIONS.findIndex((s) => s.id === m.id)
            if (idx >= 0) setStationIdx(idx)
          }}
          heightClass="h-[360px]"
          caption="Echte Italienkarte (Natural Earth 50m) — klicke Stationen an oder zoome bis 8× rein."
        />

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/[0.06] bg-white p-5 shadow-xs">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {MICHELANGELO_STATIONS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStationIdx(idx)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    idx === stationIdx
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {s.label.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[#FAFAFC] p-4 ring-1 ring-black/[0.05]">
              <span
                style={{ color: active.color }}
                className="font-mono text-xs font-extrabold uppercase"
              >
                {active.year}
              </span>
              <h3 className="font-apple-display mt-1 text-xl text-[#1D1D1F]">{active.headline}</h3>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#515154]">
                {active.detail}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
            <span className="text-[11px] font-extrabold text-[#B45309] uppercase">
              Glossar · Wer waren die Medici?
            </span>
            <p className="mt-1 text-sm font-bold text-[#1D1D1F]">
              Die <strong>Medici</strong> waren eine mächtige Florentiner{' '}
              <strong>Bankiers- und Herrscherfamilie</strong> — und Michelangelos wichtigste frühe
              Förderer.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Disciplines of the High Renaissance Titan */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            role: '1 · Bildhauer',
            works: 'Pietà & David',
            desc: 'Für ihn war der menschliche Körper ein Zeichen göttlicher Schönheit, das er aus Marmor befreite.',
            accent: '#DC2626',
            bg: '#FEF2F2',
          },
          {
            role: '2 · Maler',
            works: 'Sixtinische Kapelle',
            desc: 'Malte als Erster Körper so plastisch und lebendig, dass sie wie Skulpturen wirken.',
            accent: '#0071E3',
            bg: '#F2F8FF',
          },
          {
            role: '3 · Architekt',
            works: 'Kuppel des Petersdoms',
            desc: 'Schuf im späten Wirken in Rom eines der berühmtesten Bauwerke der Weltgeschichte.',
            accent: '#15803D',
            bg: '#F0FDF4',
          },
        ].map((item) => (
          <div
            key={item.role}
            style={{ backgroundColor: item.bg }}
            className="rounded-2xl border border-black/[0.06] p-4"
          >
            <span style={{ color: item.accent }} className="text-xs font-extrabold uppercase">
              {item.role}
            </span>
            <h4 className="font-apple-display mt-1 text-lg text-[#1D1D1F]">{item.works}</h4>
            <p className="mt-1 text-xs leading-relaxed font-medium text-[#515154]">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — Durchbruch Pietà & David: Meißel-Enthüller + 5-Meter-Maßstab
 * ============================================================================ */
function Screen2PietaAndDavidLab() {
  const [chiselPct, setChiselPct] = useState(100) // 0 = raw Carrara block, 100 = finished David
  const [activeWork, setActiveWork] = useState<'david' | 'pieta'>('david')

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-black/[0.08]">
          <button
            type="button"
            onClick={() => setActiveWork('david')}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
              activeWork === 'david' ? 'bg-[#1D1D1F] text-white' : 'text-[#515154]'
            }`}
          >
            David (Skulptur · über 5 m)
          </button>
          <button
            type="button"
            onClick={() => setActiveWork('pieta')}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
              activeWork === 'pieta' ? 'bg-[#1D1D1F] text-white' : 'text-[#515154]'
            }`}
          >
            Pietà (Skulptur · Durchbruch)
          </button>
        </div>

        <span className="rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-extrabold text-[#DC2626]">
          Aus einem einzigen Marmorblock aus Carrara
        </span>
      </div>

      {activeWork === 'david' ? (
        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Interactive Carrara Marble Chisel Reveal */}
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-[#E5E5EA] shadow-xs">
              <img
                src={IMG_DAVID}
                alt="Michelangelos David (Florenz)"
                style={{
                  filter: `grayscale(${100 - chiselPct}%) contrast(${100 + (100 - chiselPct) * 0.2}%) blur(${((100 - chiselPct) / 100) * 6}px)`,
                }}
                className="mx-auto max-h-[430px] w-full object-contain bg-[#F5F5F7] transition-all duration-150"
              />
              {chiselPct < 95 && (
                <div
                  style={{ opacity: ((100 - chiselPct) / 100) * 0.72 }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#D6D3CD]"
                >
                  <span className="rounded-full bg-[#1D1D1F]/85 px-4 py-1.5 font-mono text-xs font-extrabold text-white">
                    Roher 5-Meter-Carrara-Marmorblock ({chiselPct}% freigelegt)
                  </span>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
              <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                <span className="inline-flex items-center gap-1.5 text-[#1D1D1F]">
                  <Hammer className="h-3.5 w-3.5 text-[#DC2626]" />
                  Meißel-Modus (Figur aus dem Block befreien)
                </span>
                <span className="font-mono text-[#DC2626]">{chiselPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={chiselPct}
                onChange={(e) => setChiselPct(Number(e.target.value))}
                style={{ ['--slider-accent' as string]: '#DC2626' }}
                className="yuno-slider w-full"
              />
            </div>
          </div>

          {/* 5-Meter Scale Comparison + Before vs. After Battle */}
          <div className="space-y-4">
            <div className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0071E3] uppercase">
                <Ruler className="h-4 w-4" />
                <span>Echter Höhenvergleich: über 5 Meter hoch!</span>
              </div>

              <svg viewBox="0 0 360 175" className="mt-3 h-40 w-full rounded-2xl bg-[#F5F5F7]">
                {/* Ground line */}
                <line x1={20} y1={152} x2={340} y2={152} stroke="#AEAEB2" strokeWidth={2} />
                {/* Human 1.75 m */}
                <rect x={76} y={108} width={28} height={44} rx={10} fill="#0071E3" />
                <circle cx={90} cy={96} r={9} fill="#0071E3" />
                <text x={90} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0071E3">
                  Mensch (1,75 m)
                </text>

                {/* David 5.17 m (nearly 3x taller!) */}
                <rect x={218} y={24} width={54} height={128} rx={16} fill="#DC2626" fillOpacity={0.14} stroke="#DC2626" strokeWidth={3} />
                <text x={245} y={84} textAnchor="middle" fontSize={15} fontWeight={900} fill="#DC2626">
                  5,17 m
                </text>
                <text x={245} y={102} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7F1D1D">
                  1 Block Carrara-Marmor
                </text>
                <text x={245} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill="#DC2626">
                  Michelangelos David (~3× größer!)
                </text>
              </svg>
            </div>

            <BeforeAfterCompare
              sliderLabel="Was macht Michelangelos David einzigartig?"
              left={{
                title: 'Alle anderen Künstler',
                badge: 'NACH dem Kampf',
                accent: '#64748B',
                summary:
                  'Andere Bildhauer (wie Donatello) zeigten David entspannt nach dem Sieg — mit dem abgeschlagenen Kopf Goliaths zu seinen Füßen.',
                bullets: [
                  'Sieg ist bereits entschieden',
                  'Triumphierende, entspannte Pose',
                ],
              }}
              right={{
                title: 'Michelangelos David',
                badge: 'Einziger Künstler VOR dem Kampf!',
                accent: '#DC2626',
                summary:
                  'Bibel-Story Klein vs. Groß (junger Hirte gegen Riese Goliath): Michelangelo wählt die spannungsgeladene Sekunde vor dem Wurf.',
                bullets: [
                  'Konzentrierter Blick, angespannte Muskeln, Schleuder über der Schulter',
                  'Wurde zum Symbol für Mut, Freiheit und den Stolz der Stadt Florenz',
                ],
              }}
            />
          </div>
        </div>
      ) : (
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr]">
          <SmartMediaImage
            src={IMG_PIETA}
            wikiTitle="Pietà (Michelangelo)"
            wikiLang="en"
            alt="Pietà von Michelangelo im Petersdom (Vatikan)"
            caption="Pietà (Skulptur) — Michelangelos großer Durchbruch: Maria hält den toten Jesus."
            credit="Michelangelo · Petersdom, Vatikan (Wikimedia Commons)"
            sourceUrl="https://en.wikipedia.org/wiki/Piet%C3%A0_(Michelangelo)"
            fit="contain"
            aspectClass="aspect-[4/3]"
          />
          <div className="space-y-3 rounded-3xl border border-black/[0.07] bg-white p-6 shadow-xs">
            <span className="rounded-full bg-[#E8F2FC] px-3 py-1 text-xs font-extrabold text-[#0071E3]">
              Michelangelos Durchbruch · Skulptur
            </span>
            <h3 className="font-apple-black text-2xl text-[#1D1D1F]">Die „Pietà“</h3>
            <p className="text-sm leading-relaxed font-medium text-[#515154]">
              Die Skulptur zeigt die trauernde <strong>Maria, die den toten Jesus</strong> in ihren
              Armen hält. Der junge Michelangelo meißelte Faltenwurf, Haut und stillen Schmerz so
              vollkommen aus dem Marmor, dass die „Pietà“ über Nacht seinen Ruhm begründete.
            </p>
            <div className="rounded-2xl bg-[#F5F5F7] p-4 text-xs font-bold text-[#1D1D1F]">
              Merk-Check: Sowohl <strong>Pietà</strong> als auch <strong>David</strong> sind{' '}
              <span className="text-[#DC2626]">Skulpturen</span> — <em>Die Erschaffung Adams</em>{' '}
              ist hingegen ein <span className="text-[#0071E3]">Deckenfresko</span>!
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — Die Sixtinische Kapelle (1508–1512): Decken-Simulator & Fresko
 * ============================================================================ */
const SISTINE_SCENES = [
  {
    id: 'creation',
    year: '1508–1512 · Schöpfung',
    title: 'Die Erschaffung Adams',
    desc: 'Weltberühmt durch die zwei Finger (Gott und Adam), die sich fast berühren — der göttliche Lebensfunke im Moment der Entstehung.',
  },
  {
    id: 'fall',
    year: 'Bibel-Zyklus · Sündenfall',
    title: 'Der Sündenfall & Vertreibung',
    desc: 'Die Decke erzählt die großen Szenen der Bibel: von der Schöpfung über den Sündenfall bis zur großen Flut.',
  },
  {
    id: 'flood',
    year: 'Bibel-Zyklus · Sintflut',
    title: 'Die Sintflut',
    desc: 'Michelangelo malte als Erster menschliche Körper so kraftvoll, plastisch und lebendig, dass sie wie gemalte Skulpturen wirken.',
  },
] as const

function Screen3SistineChapel() {
  const [yearProgress, setYearProgress] = useState(4) // 1..4 years (1508..1512)
  const [highlightFingers, setHighlightFingers] = useState(true)
  const [sceneIdx, setSceneIdx] = useState(0)

  const scene = SISTINE_SCENES[sceneIdx]

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setHighlightFingers((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
            highlightFingers
              ? 'bg-[#D97706] text-white'
              : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.08]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{highlightFingers ? '✓ Finger-Funke markiert' : 'Finger-Funke markieren'}</span>
        </button>

        <span className="rounded-full bg-[#E8F2FC] px-3 py-1 font-mono text-xs font-extrabold text-[#0071E3]">
          Auftrag vom Papst: 1508 · 4 Jahre Arbeit in Rom
        </span>
      </div>

      {/* Creation of Adam with Toggleable Finger-Spark Focus */}
      <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-[#1D1D1F] shadow-sm">
        <img
          src={IMG_CREATION_ADAM}
          alt="Die Erschaffung Adams — Deckenfresko der Sixtinischen Kapelle in Rom"
          className="block h-auto w-full select-none"
        />
        {highlightFingers && (
          <svg
            viewBox="0 0 1280 581"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <circle
              cx={486}
              cy={263}
              r={46}
              fill="#F59E0B"
              fillOpacity={0.18}
              stroke="#FBBF24"
              strokeWidth={4.5}
              strokeDasharray="10 7"
            />
            <rect
              x={316}
              y={324}
              width={340}
              height={40}
              rx={20}
              fill="#1D1D1F"
              fillOpacity={0.88}
            />
            <text
              x={486}
              y={350}
              textAnchor="middle"
              fontSize={18}
              fontWeight={800}
              fill="#FFFFFF"
            >
              Die zwei fast sich berührenden Finger
            </text>
          </svg>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 4-Year Ceiling Endurance Slider + Bible Scenes */}
        <div className="space-y-4 rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#1D1D1F]">4 Jahre Arbeit auf dem Rücken liegend</span>
              <span className="font-mono text-[#0071E3]">
                Jahr {yearProgress}/4 ({1507 + yearProgress})
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={yearProgress}
              onChange={(e) => setYearProgress(Number(e.target.value))}
              className="yuno-slider w-full"
            />
            <p className="mt-1.5 text-xs font-medium text-[#515154]">
              Unter enormer körperlicher Belastung — hoch oben auf dem Gerüst mit Farbe, die ins
              Gesicht tropfte — schuf Michelangelo in vier Jahren das berühmteste Deckenfresko der
              Welt.
            </p>
          </div>

          <div className="border-t border-black/[0.06] pt-3">
            <div className="flex flex-wrap gap-1.5">
              {SISTINE_SCENES.map((sc, i) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSceneIdx(i)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    sceneIdx === i
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {sc.title}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              {scene.desc}
            </p>
          </div>
        </div>

        {/* Fresko Glossar + Sculptural Bodies */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] uppercase">
              <Layers className="h-4 w-4" />
              <span>Glossar · Was sind Fresken?</span>
            </div>
            <h4 className="font-apple-display mt-1.5 text-xl text-[#1D1D1F]">
              Wandmalerei direkt auf frisch verputzter Wand
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#14532D]">
              <strong>Fresken</strong> werden mit Farbe direkt auf den noch feuchten, frischen Putz
              aufgetragen. Beim Trocknen verbindet sich die Farbe dauerhaft mit der Wand — deshalb
              leuchten die Farben der Sixtinischen Kapelle noch nach über 500 Jahren.
            </p>
          </div>

          <div className="rounded-2xl bg-white/85 p-4 text-xs leading-relaxed font-bold text-[#1D1D1F]">
            Revolution in der Malerei: Michelangelo malte als Erster menschliche Körper so plastisch
            und lebendig, dass sie <strong>wie dreidimensionale Skulpturen</strong> wirken.
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Architektur & Spätes Wirken: Kuppel des Petersdoms
 * ============================================================================ */
const DOME_TABS = [
  {
    id: 'dome',
    label: 'Kuppel des Petersdoms',
    detail:
      'Im späten Alter wurde Michelangelo auch Architekt und entwarf sein berühmtestes Bauwerk: die gewaltige Kuppel des Petersdoms in Rom — bis heute das Wahrzeichen der Stadt.',
  },
  {
    id: 'character',
    label: 'Charakter & Kollegen',
    detail:
      'Unter seinen Künstler-Kollegen Leonardo da Vinci und Raffael war Michelangelo zugleich bewundert und gefürchtet. Er galt als streng, zurückgezogen und extrem kritisch.',
  },
  {
    id: 'legacy',
    label: 'Tod in Rom (1564)',
    detail:
      'Bis ins hohe Alter (88 Jahre!) arbeitete er unermüdlich an Skulpturen und Architekturplänen. Michelangelo starb 1564 in Rom.',
  },
] as const

function Screen4ArchitectureAndLateWork() {
  const [tabId, setTabId] = useState<string>('dome')
  const activeTab = DOME_TABS.find((t) => t.id === tabId) ?? DOME_TABS[0]

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <SmartMediaImage
        src={IMG_ST_PETERS}
        wikiTitle="St. Peter's Basilica"
        wikiLang="en"
        alt="Petersdom in Rom mit Michelangelos weltberühmter Kuppel"
        caption="Der Petersdom in Rom — Michelangelos berühmtestes Bauwerk als Architekt."
        credit="Petersdom, Vatikanstadt · Wikimedia Commons"
        sourceUrl="https://en.wikipedia.org/wiki/St._Peter%27s_Basilica"
        fit="contain"
        aspectClass="aspect-[16/10]"
      />

      <div className="space-y-4 rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] uppercase">
          <Building2 className="h-4 w-4" />
          <span>Architektur &amp; Spätes Wirken</span>
        </div>
        <h3 className="font-apple-display text-xl text-[#1D1D1F]">
          Vom Bildhauer zum Architekten Roms
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {DOME_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTabId(t.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                tabId === t.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="rounded-2xl bg-[#F5F5F7] p-4 text-sm leading-relaxed font-semibold text-[#1D1D1F]">
          {activeTab.detail}
        </p>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — Das große Hochrenaissance-Duell: Leonardo vs. Michelangelo
 * ============================================================================ */
function Screen5LeonardoVsMichelangelo() {
  return (
    <div className="space-y-5">
      <BeforeAfterCompare
        sliderLabel="Die zwei Titanen der Hochrenaissance (Schieberegler)"
        left={{
          title: 'Leonardo da Vinci (1452–1519)',
          badge: 'Maler, Anatom & Erfinder',
          accent: '#D97706',
          summary:
            'Beobachtete Natur, Vögel und Technik — berühmt für weiche Übergänge, Perspektive und wissenschaftliche Neugier.',
          bullets: [
            'Mona Lisa (~1503, Louvre), Das letzte Abendmahl, Vitruvianischer Mensch',
            'Entwarf Fluggeräte & forschte heimlich an Anatomie',
            'Starb 1519 in Frankreich',
          ],
          metrics: [
            { label: 'Fokus Malerei & Forschung', value: 96 },
            { label: 'Fokus Bildhauerei & Architektur', value: 45 },
          ],
        }}
        right={{
          title: 'Michelangelo (1475–1564)',
          badge: 'Bildhauer, Maler & Architekt',
          accent: '#DC2626',
          summary:
            'Dachte selbst beim Malen als Bildhauer — streng, zurückgezogen, kritisch und von Leonardo & Raffael bewundert wie gefürchtet.',
          bullets: [
            'Pietà (Durchbruch) & David (über 5 m, Carrara-Marmor, vor dem Kampf)',
            'Sixtinische Kapelle (ab 1508, 4 Jahre, Erschaffung Adams) & Petersdom-Kuppel',
            'Starb 1564 in Rom',
          ],
          metrics: [
            { label: 'Fokus Malerei & Forschung', value: 84 },
            { label: 'Fokus Bildhauerei & Architektur', value: 98 },
          ],
        }}
      />
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — Kuratierte Museums-Videos & Werk-Check
 * ============================================================================ */
function Screen6VideosAndSummary() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <SmartVideoPlayer
          videoId="EbFrBcY9KLY"
          start={0}
          end={180}
          title="Michelangelos Frühwerk — Medici, Florenz & Pietà"
          channel="Smarthistory"
          segmentLabel="Kunst-Analyse · 3 Min."
        />
        <SmartVideoPlayer
          videoId="juCcPKpBzCs"
          start={0}
          end={180}
          title="Michelangelos David — Geschichte & Wirkung"
          channel="Kunstgeschichte"
          segmentLabel="Werk-Fokus · 3 Min."
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'David', type: 'Skulptur', note: 'Über 5 m · Carrara-Marmor · vor dem Kampf' },
          { title: 'Pietà', type: 'Skulptur', note: 'Durchbruch · Maria hält toten Jesus' },
          { title: 'Erschaffung Adams', type: 'Deckenfresko', note: 'Sixtinische Kapelle Rom · ab 1508' },
          { title: 'Petersdom-Kuppel', type: 'Architektur', note: 'Berühmtestes Bauwerk · spätes Wirken' },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.06]">
            <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#0071E3]">
              {card.type}
            </span>
            <h4 className="font-apple-display mt-2 text-base text-[#1D1D1F]">{card.title}</h4>
            <p className="mt-1 text-xs font-medium text-[#515154]">{card.note}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * LESSON DEFINITION
 * ============================================================================ */
const michelangeloLesson: LessonDefinition = {
  id: 'kunst-michelangelo',
  slug: 'michelangelo',
  categoryId: 'kunst',
  title: 'Michelangelo — Marmor, Sixtinische Kapelle & Petersdom',
  subtitle:
    'Bildhauer, Maler und Architekt der Hochrenaissance: Medici, Pietà, David vor dem Kampf, Erschaffung Adams und die Kuppel des Petersdoms.',
  eraOrContext: '1475–1564 · Hochrenaissance',
  estimatedMinutes: 10,
  difficulty: 'Einstieg',
  xpReward: 160,
  heroMedia: {
    src: IMG_MICHELANGELO,
    wikiTitle: 'Michelangelo',
    wikiLang: 'en',
    alt: 'Porträt von Michelangelo Buonarroti (Daniele da Volterra)',
    credit: 'Daniele da Volterra · Wikimedia Commons',
    sourceUrl: 'https://en.wikipedia.org/wiki/Michelangelo',
  },
  keyTakeaways: [
    'Bildhauer, Maler und Architekt der Hochrenaissance (1475 in der Toskana geboren, 1564 in Rom gestorben).',
    'Förderer in Florenz: die Medici (mächtige Florentiner Bankiers- und Herrscherfamilie); Durchbruch mit der Skulptur „Pietà“.',
    '„David“ (Skulptur): über 5 m hoch, aus 1 Carrara-Marmorblock, als einziger Künstler VOR dem Kampf gegen Goliath gezeigt.',
    'Sixtinische Kapelle (Rom, Auftrag 1508): 4 Jahre auf dem Rücken liegend; Deckenfresko (auf frischem Putz) mit „Die Erschaffung Adams“.',
    'Später Architekt der Kuppel des Petersdoms; unter Leonardo da Vinci und Raffael bewundert und gefürchtet.',
  ],
  screens: [
    {
      id: 'italy-medici-atlas',
      title: 'Toskana, Florenz, Carrara & Rom',
      subtitle: 'Lebensroute, die Medici als Förderer und Michelangelos 3 Disziplinen',
      badge: '1 · Atlas & Medici',
      component: Screen1ItalyAndMedici,
    },
    {
      id: 'pieta-david-lab',
      title: 'Pietà & David — Ein Held aus Marmor',
      subtitle: 'Meißel-Enthüller, 5-Meter-Höhenvergleich & das Geheimnis „vor dem Kampf“',
      badge: '2 · Skulpturen',
      component: Screen2PietaAndDavidLab,
    },
    {
      id: 'sistine-chapel',
      title: 'Die Sixtinische Kapelle (1508–1512)',
      subtitle: '4 Jahre auf dem Rücken, Fresko-Technik & Die Erschaffung Adams',
      badge: '3 · Deckenfresko',
      component: Screen3SistineChapel,
    },
    {
      id: 'architecture-st-peters',
      title: 'Architektur & Spätes Wirken',
      subtitle: 'Die Kuppel des Petersdoms in Rom und Michelangelos Charakter',
      badge: '4 · Architektur',
      component: Screen4ArchitectureAndLateWork,
    },
    {
      id: 'leonardo-vs-michelangelo',
      title: 'Duell: Leonardo vs. Michelangelo',
      subtitle: 'Zwei Genies der Hochrenaissance im direkten Vergleich',
      badge: '5 · Rivalen-Duell',
      component: Screen5LeonardoVsMichelangelo,
    },
    {
      id: 'videos-and-check',
      title: 'Museums-Videos & Werk-Überblick',
      subtitle: 'Kuratierte Kunst-Analysen und Skulptur-vs.-Fresko-Check',
      badge: '6 · Vertiefung',
      component: Screen6VideosAndSummary,
    },
  ],
  quizzes: [
    {
      id: 'mich-q-map-rome',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'map-pin',
      prompt:
        'Setze den Pin auf Rom — wo Michelangelo die Sixtinische Kapelle malte, die Kuppel des Petersdoms entwarf und 1564 starb:',
      hint: 'Rom liegt in Mittelitalien südlich von Florenz und der Toskana nahe der Westküste.',
      explanation:
        'In Rom schuf Michelangelo die Sixtinische Kapelle (ab 1508) und die Kuppel des Petersdoms; dort starb er 1564.',
      target: {
        label: 'Rom (Vatikan)',
        lon: 12.48,
        lat: 41.9,
      },
      toleranceKm: 120,
      mapView: {
        center: [12.0, 42.8],
        scale: 2200,
      },
      contextPins: [
        { label: 'Florenz', lon: 11.2558, lat: 43.7696, muted: true },
        { label: 'Carrara', lon: 10.097, lat: 44.079, muted: true },
      ],
    },
    {
      id: 'mich-q-hotspot-adam',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'image-hotspot',
      prompt:
        'Klicke in „Die Erschaffung Adams“ exakt auf die weltberühmte Stelle mit den zwei Fingern, die sich fast berühren:',
      hint: 'Schau genau zwischen die ausgestreckte Hand Adams links und Gottes Hand rechts in der Bildmitte.',
      explanation:
        'Die zwei fast sich berührenden Finger von Gott und Adam machten das Deckenfresko der Sixtinischen Kapelle (1508–1512) weltberühmt.',
      image: {
        src: IMG_CREATION_ADAM,
        wikiTitle: 'The Creation of Adam',
        wikiLang: 'en',
        alt: 'Die Erschaffung Adams von Michelangelo',
        credit: 'Michelangelo · Sixtinische Kapelle (Wikimedia Commons)',
      },
      target: {
        x: 38,
        y: 45,
        radiusPct: 9,
        label: 'Die zwei fast sich berührenden Finger',
      },
    },
    {
      id: 'mich-q-slider-sistine',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt:
        'In welchem Jahr beauftragte der Papst Michelangelo, die Decke der Sixtinischen Kapelle in Rom zu gestalten?',
      hint: 'Es war mitten in der Hochrenaissance — er arbeitete danach 4 Jahre daran.',
      explanation:
        '1508 erhielt Michelangelo vom Papst den Auftrag für die Decke der Sixtinischen Kapelle und malte vier Jahre lang (bis 1512) auf dem Rücken liegend daran.',
      min: 1475,
      max: 1564,
      step: 1,
      unit: '',
      targetValue: 1508,
      tolerance: 6,
    },
    {
      id: 'mich-q-connect-works',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'visual-connect',
      prompt:
        'Verknüpfe diese vier Schlüsselbegriffe und Werke aus deinen Michelangelo-Notizen mit ihrer genauen Bedeutung:',
      explanation:
        'Pietà = Skulptur (Durchbruch), David = über 5 m hohe Skulptur vor dem Kampf, Erschaffung Adams = Deckenfresko auf frischem Putz, Medici = mächtige Florentiner Bankiers- und Herrscherfamilie.',
      leftColumnTitle: 'Werk / Begriff',
      rightColumnTitle: 'Einordnung',
      pairs: [
        {
          id: 'pieta',
          left: 'Pietà',
          leftSub: 'Skulptur',
          right: 'Durchbruch · Maria hält toten Jesus',
          rightSub: 'Frühes Meisterwerk',
        },
        {
          id: 'david',
          left: 'David',
          leftSub: 'Skulptur (> 5 m)',
          right: '1 Block Carrara-Marmor · VOR dem Kampf',
          rightSub: 'Symbol für Mut & Freiheit von Florenz',
        },
        {
          id: 'adam',
          left: 'Die Erschaffung Adams',
          leftSub: 'Deckenfresko',
          right: 'Sixtinische Kapelle · 2 fast berührende Finger',
          rightSub: 'Frisch verputzte Wand (Rom)',
        },
        {
          id: 'medici',
          left: 'Die Medici',
          leftSub: 'Förderer in Florenz',
          right: 'Mächtige Bankiers- & Herrscherfamilie',
          rightSub: 'Unterstützten Michelangelos Ausbildung',
        },
      ],
    },
    {
      id: 'mich-q-timeline',
      lessonId: 'kunst-michelangelo',
      categoryId: 'kunst',
      type: 'timeline-sort',
      prompt:
        'Bringe die wichtigsten Stationen aus Michelangelos Leben spoilerfrei in die richtige zeitliche Reihenfolge:',
      explanation:
        '1475 Geburt in der Toskana → Durchbruch mit der Pietà (ca. 1499) → 1508 Beginn der Sixtinischen Kapelle (4 Jahre) → 1564 Tod in Rom nach seinem späten Wirken als Architekt des Petersdoms.',
      items: [
        {
          id: 'birth',
          label: 'Geburt in der Toskana',
          sublabel: 'Frühe Ausbildung in Florenz unter den Medici',
          revealLabel: '1475',
          order: 0,
        },
        {
          id: 'pieta',
          label: 'Durchbruch mit der Skulptur „Pietà“',
          sublabel: 'Maria hält den toten Jesus',
          revealLabel: 'ca. 1499',
          order: 1,
        },
        {
          id: 'sistine',
          label: 'Papst-Auftrag für die Sixtinische Kapelle',
          sublabel: '4 Jahre Deckenfresko in Rom',
          revealLabel: '1508–1512',
          order: 2,
        },
        {
          id: 'death',
          label: 'Tod in Rom nach spätem Wirken als Architekt',
          sublabel: 'Kuppel des Petersdoms',
          revealLabel: '1564',
          order: 3,
        },
      ],
    },
  ],
}

export default michelangeloLesson
