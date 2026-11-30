import { Eye, Feather, Layers, Ruler, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { RealGeoMap } from '../../components/geo/RealGeoMap'
import type { GeoMarker, GeoRoute } from '../../components/geo/RealGeoMap'
import { SmartMediaImage } from '../../components/media/SmartMediaImage'
import { SmartVideoPlayer } from '../../components/media/SmartVideoPlayer'
import { BeforeAfterCompare, ConceptNetworkGraph } from '../../components/visuals'
import type { LessonDefinition } from '../../types/yuno'

const IMG_LEONARDO_PORTRAIT =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Francesco_Melzi_-_Portrait_of_Leonardo_%28colour_correction%29.png/1280px-Francesco_Melzi_-_Portrait_of_Leonardo_%28colour_correction%29.png'
const IMG_MONA_LISA =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1280px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg'
const IMG_LAST_SUPPER =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg/1280px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg'
const IMG_VITRUVIAN =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Da_Vinci_Vitruve_Luc_Viatour.jpg/1280px-Da_Vinci_Vitruve_Luc_Viatour.jpg'
const IMG_FLYING_MACHINE =
  'https://upload.wikimedia.org/wikipedia/commons/d/d4/Design_for_a_Flying_Machine.jpg'

/* ============================================================================
 * SCREEN 1 — Renaissance & Leonardos Lebensroute (Option A)
 * ============================================================================ */
const LIFE_STATIONS = [
  {
    id: 'vinci',
    year: '1452',
    label: 'Vinci (Toskana)',
    lon: 10.927,
    lat: 43.783,
    color: '#D97706',
    headline: 'Geburt im toskanischen Dorf Vinci',
    detail:
      'Daher stammt sein Name: „Leonardo da Vinci“ bedeutet wörtlich „Leonardo aus Vinci“. Die Toskana ist eine berühmte Region in Mittelitalien.',
  },
  {
    id: 'florenz',
    year: 'ab ~1466',
    label: 'Florenz',
    lon: 11.2558,
    lat: 43.7696,
    color: '#E11D48',
    headline: 'Ausbildung: Kunst & Technik vereint',
    detail:
      'In Florenz — dem Herzen der italienischen Renaissance — begann Leonardo seine künstlerische Ausbildung und verband schon dort Malerei mit Technik.',
  },
  {
    id: 'mailand',
    year: '1490er',
    label: 'Mailand',
    lon: 9.19,
    lat: 45.4642,
    color: '#7C3AED',
    headline: 'Hochrenaissance & „Das letzte Abendmahl“',
    detail:
      'Auf dem Höhepunkt der Renaissance (Hochrenaissance 1490–1520) schuf Leonardo in Mailand das weltberühmte Wandbild „Das letzte Abendmahl“ und entwarf Maschinen.',
  },
  {
    id: 'paris',
    year: 'ab ~1503 / Heute',
    label: 'Louvre (Paris)',
    lon: 2.3376,
    lat: 48.8606,
    color: '#0071E3',
    headline: 'Heutige Heimat der „Mona Lisa“',
    detail:
      'Die um 1503 entstandene „Mona Lisa“ nahm Leonardo später mit nach Frankreich. Heute hängt sie weltberühmt und streng bewacht im Pariser Louvre.',
  },
  {
    id: 'amboise',
    year: '1519',
    label: 'Frankreich (Amboise)',
    lon: 0.984,
    lat: 47.412,
    color: '#15803D',
    headline: 'Letzte Jahre & Tod in Frankreich (1519)',
    detail:
      'Eingeladen vom französischen König verbrachte Leonardo seine letzten Lebensjahre in Frankreich, forschte weiter an Skizzen und starb dort 1519.',
  },
] as const

function Screen1RenaissanceAtlas() {
  const [stationIdx, setStationIdx] = useState(0)
  const active = LIFE_STATIONS[stationIdx]

  const markers: GeoMarker[] = LIFE_STATIONS.map((st, i) => ({
    id: st.id,
    label: st.label,
    sublabel: st.year,
    lon: st.lon,
    lat: st.lat,
    color: st.color,
    active: i === stationIdx,
    pulse: i === stationIdx,
  }))

  const route: GeoRoute = {
    id: 'leonardo-life-route',
    points: LIFE_STATIONS.map((s) => [s.lon, s.lat]),
    color: '#D97706',
    progress: (stationIdx + 1) / LIFE_STATIONS.length,
    strokeWidth: 3.5,
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <RealGeoMap
          center={[6.8, 46.2]}
          scale={1500}
          markers={markers}
          routes={[route]}
          onMarkerClick={(m) => {
            const idx = LIFE_STATIONS.findIndex((s) => s.id === m.id)
            if (idx >= 0) setStationIdx(idx)
          }}
          heightClass="h-[360px]"
          caption="Echte Europakarte (Natural Earth 50m) — zoome rein oder klicke eine Lebensstation an."
        />

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/[0.06] bg-white p-5 shadow-xs">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {LIFE_STATIONS.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStationIdx(idx)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    idx === stationIdx
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {st.year} · {st.label.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[#FAFAFC] p-4 ring-1 ring-black/[0.05]">
              <span
                style={{ color: active.color }}
                className="font-mono text-xs font-extrabold uppercase"
              >
                Station {stationIdx + 1}/5 · {active.year}
              </span>
              <h3 className="font-apple-display mt-1 text-xl text-[#1D1D1F]">{active.headline}</h3>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#515154]">
                {active.detail}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-2xl bg-[#FFFBEB] p-3 ring-1 ring-[#FDE68A]">
              <div className="font-apple-black text-lg text-[#B45309]">14.–16. Jh.</div>
              <div className="text-[11px] font-bold text-[#78350F]">Epoche: Renaissance</div>
            </div>
            <div className="rounded-2xl bg-[#FCE7F3] p-3 ring-1 ring-[#FBCFE8]">
              <div className="font-apple-black text-lg text-[#BE123C]">1490–1520</div>
              <div className="text-[11px] font-bold text-[#9F1239]">Hochrenaissance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored Visualization Engine: BeforeAfterCompare */}
      <div className="rounded-3xl border border-black/[0.06] bg-[#FAFAFC] p-5">
        <div className="mb-3">
          <span className="text-[11px] font-extrabold tracking-wide text-[#0071E3] uppercase">
            Epochen-Umbruch · Renaissance = „Wiedergeburt“
          </span>
          <h3 className="font-apple-display text-lg text-[#1D1D1F]">
            Vom Mittelalter zur Renaissance — ziehe den Weltbild-Regler
          </h3>
        </div>
        <BeforeAfterCompare
          sliderLabel="Übergang vom Mittelalter zur Neuzeit"
          left={{
            title: 'Mittelalter',
            badge: 'Vor dem 14. Jahrhundert',
            accent: '#64748B',
            summary: 'Gott steht absolut im Mittelpunkt — Kunst dient primär der Kirche und Symbolik.',
            bullets: [
              'Strenge religiöse Ordnung statt individueller Naturbeobachtung',
              'Flächigere Darstellung ohne exakte Zentralperspektive',
              'Wissen stützt sich auf überlieferte Autoritäten',
            ],
            metrics: [
              { label: 'Mensch im Mittelpunkt', value: 22 },
              { label: 'Natur- & Anatomieforschung', value: 25 },
            ],
          }}
          right={{
            title: 'Renaissance („Wiedergeburt“)',
            badge: '14.–16. Jh. · Start in Italien',
            accent: '#D97706',
            summary:
              'Wiederentdeckung der Antike: Nicht mehr nur Gott, sondern der Mensch selbst steht im Mittelpunkt.',
            bullets: [
              'Übergang vom Mittelalter zur Neuzeit (Höhepunkt: Hochrenaissance 1490–1520)',
              'Kunst, Anatomie, Mathematik und Technik verschmelzen',
              'Exakte Proportionen, Perspektive und eigener Forscherdrang',
            ],
            metrics: [
              { label: 'Mensch im Mittelpunkt', value: 96 },
              { label: 'Natur- & Anatomieforschung', value: 94 },
            ],
          }}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — Die Mona Lisa (~1503): Perspektiven-Test & Muse-Detektiv (Option C)
 * ============================================================================ */
const MONA_HOTSPOTS = [
  {
    id: 'eyes',
    label: 'Blick & Augen',
    note: 'Schaust du ihr direkt in die Augen, nehmen deine Randzellen (peripheres Sehen) die sanften Schatten an den Mundwinkeln wahr — das Lächeln wirkt deutlich breiter!',
  },
  {
    id: 'smile',
    label: 'Geheimnisvolles Lächeln',
    note: 'Schaust du hingegen direkt auf den Mund, verschwimmen die feinen Übergänge (Sfumato) — das Lächeln scheint sofort ernster oder fast zu verschwinden.',
  },
  {
    id: 'muse',
    label: 'Wer war sie? (Muse)',
    note: 'Bis heute wird gerätselt: Manche sehen in ihr eine Geliebte Leonardos — andere sogar eine männliche Muse (z. B. seinen Schüler Salai) oder Lisa del Giocondo.',
  },
] as const

function Screen2MonaLisaDetective() {
  const [gazeAngle, setGazeAngle] = useState(25) // 0 = Augenfokus (Lächeln wirkt stark), 100 = Mundfokus (Lächeln verblasst)
  const [focusId, setFocusId] = useState<string>('eyes')
  const [theory, setTheory] = useState<'geliebte' | 'muse'>('geliebte')

  const activeSpot = MONA_HOTSPOTS.find((h) => h.id === focusId) ?? MONA_HOTSPOTS[0]
  const perceivedSmile = Math.round(92 - gazeAngle * 0.62)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-3">
        <SmartMediaImage
          src={IMG_MONA_LISA}
          wikiTitle="Mona Lisa"
          wikiLang="en"
          alt="Mona Lisa von Leonardo da Vinci (um 1503, Louvre Paris)"
          caption="Mona Lisa (um 1503) — heute weltberühmt und streng bewacht im Louvre, Paris."
          credit="Leonardo da Vinci · C2RMF / Louvre (Wikimedia Commons)"
          sourceUrl="https://en.wikipedia.org/wiki/Mona_Lisa"
          fit="contain"
          aspectClass="aspect-[3/4]"
        />
      </div>

      <div className="space-y-4">
        {/* Interactive Perspective & Smile Illusion Slider */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D97706] uppercase">
              <Eye className="h-4 w-4" />
              Perspektiven-Test (ca. 1503)
            </span>
            <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1D1D1F]">
              Louvre · Paris
            </span>
          </div>

          <h3 className="font-apple-display mt-2 text-xl text-[#1D1D1F]">
            Warum verändert sich ihr Lächeln je nach Blick?
          </h3>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-[#0071E3]">Blick auf die Augen</span>
              <span className="text-[#7C3AED]">Direkt auf den Mund</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={gazeAngle}
              onChange={(e) => {
                const v = Number(e.target.value)
                setGazeAngle(v)
                setFocusId(v < 50 ? 'eyes' : 'smile')
              }}
              className="yuno-slider w-full"
            />
          </div>

          <div className="mt-4 space-y-1.5 rounded-2xl bg-[#F5F5F7] p-4">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#515154]">Wahrgenommene Stärke des Lächelns</span>
              <span className="font-mono text-[#D97706]">{perceivedSmile}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#D97706] transition-all duration-200"
                style={{ width: `${perceivedSmile}%` }}
              />
            </div>
            <p className="pt-1 text-xs leading-relaxed font-medium text-[#1D1D1F]">
              {gazeAngle < 45
                ? 'Aus dem Augenwinkel wirkt ihr Lächeln warm und deutlich — genau so funktioniert Leonardos Perspektiv-Effekt!'
                : 'Schaust du direkt auf die Lippen, wirkt der Ausdruck plötzlich zurückhaltend und rätselhaft.'}
            </p>
          </div>
        </div>

        {/* Clickable Detail Chips */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            {MONA_HOTSPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setFocusId(spot.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  focusId === spot.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {spot.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed font-medium text-[#1D1D1F]">
            {activeSpot.note}
          </p>
        </div>

        {/* Glossar Muse + Theory Toggle */}
        <div className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#B45309] uppercase">
              Glossar · Was ist eine Muse?
            </span>
            <div className="inline-flex rounded-full bg-white p-0.5 ring-1 ring-[#FDE68A]">
              <button
                type="button"
                onClick={() => setTheory('geliebte')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  theory === 'geliebte' ? 'bg-[#D97706] text-white' : 'text-[#78350F]'
                }`}
              >
                Theorie 1: Geliebte
              </button>
              <button
                type="button"
                onClick={() => setTheory('muse')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  theory === 'muse' ? 'bg-[#D97706] text-white' : 'text-[#78350F]'
                }`}
              >
                Theorie 2: Männliche Muse
              </button>
            </div>
          </div>
          <p className="mt-2 text-sm font-bold text-[#1D1D1F]">
            Eine <strong>Muse</strong> ist eine Person (oft eine Frau), die Künstler, Dichter oder
            Wissenschaftler zu kreativen Leistungen inspiriert.
          </p>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#78350F]">
            {theory === 'geliebte'
              ? 'Klassische Theorie: Das Porträt zeigt eine reale Frau oder Geliebte, die Leonardo über Jahre immer weiter verfeinerte.'
              : 'Gegentheorie: Manche Kunsthistoriker vermuten hinter den Gesichtszügen eine männliche Muse aus Leonardos engstem Umfeld.'}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — Das letzte Abendmahl: Fluchtpunkt- & Fresko-Scanner (Option B)
 * ============================================================================ */
function Screen3LastSupperScanner() {
  const [showPerspective, setShowPerspective] = useState(true)
  const [showGroups, setShowGroups] = useState(false)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowPerspective((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
              showPerspective
                ? 'bg-[#0071E3] text-white'
                : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{showPerspective ? '✓ Fluchtpunkt-Strahlen an' : 'Fluchtpunkt-Strahlen zeigen'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowGroups((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
              showGroups
                ? 'bg-[#D97706] text-white'
                : 'bg-white text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{showGroups ? '✓ 4 Jüngergruppen markiert' : '4 Jüngergruppen markieren'}</span>
          </button>
        </div>

        <span className="rounded-full bg-[#E8F2FC] px-3 py-1 text-xs font-extrabold text-[#0071E3]">
          Eingefrorener Moment: Jesus kündigt den Verrat an
        </span>
      </div>

      {/* High-Res Artwork with Toggleable SVG Perspective & Group Analysis */}
      <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-[#1D1D1F] shadow-sm">
        <img
          src={IMG_LAST_SUPPER}
          alt="Das letzte Abendmahl von Leonardo da Vinci"
          className="block h-auto w-full select-none"
        />

        <svg
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {showPerspective && (
            <g>
              {/* Perspective lines converging on Jesus' head at (500, 215) */}
              {[
                [0, 0],
                [260, 0],
                [740, 0],
                [1000, 0],
                [0, 125],
                [1000, 125],
                [0, 310],
                [1000, 310],
              ].map(([x1, y1], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={500}
                  y2={215}
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  strokeDasharray="8 6"
                  opacity={0.92}
                />
              ))}
              <circle cx={500} cy={215} r={18} fill="#0071E3" fillOpacity={0.35} stroke="#FFFFFF" strokeWidth={3} />
              <circle cx={500} cy={215} r={5} fill="#FFFFFF" />
            </g>
          )}

          {showGroups && (
            <g>
              {[
                { x: 95, w: 185, label: 'Gruppe 1 (Schock)' },
                { x: 285, w: 170, label: 'Gruppe 2 (Judas!)' },
                { x: 545, w: 175, label: 'Gruppe 3 (Entsetzen)' },
                { x: 725, w: 185, label: 'Gruppe 4 (Debatte)' },
              ].map((g) => (
                <g key={g.label}>
                  <rect
                    x={g.x}
                    y={190}
                    width={g.w}
                    height={155}
                    rx={14}
                    fill="#F59E0B"
                    fillOpacity={0.18}
                    stroke="#FBBF24"
                    strokeWidth={3}
                  />
                  <rect x={g.x + 8} y={352} width={g.w - 16} height={26} rx={13} fill="#1D1D1F" fillOpacity={0.85} />
                  <text
                    x={g.x + g.w / 2}
                    y={369}
                    textAnchor="middle"
                    fontSize={13}
                    fontWeight={800}
                    fill="#FFFFFF"
                  >
                    {g.label}
                  </text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-black/[0.06]">
          <span className="text-[11px] font-extrabold text-[#0071E3] uppercase">
            Dramaturgie wie ein Foto
          </span>
          <h4 className="font-apple-display mt-1 text-lg text-[#1D1D1F]">
            Ein eingefrorener Schock-Moment
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#515154]">
            Jesus hat gerade ausgesprochen: <em>„Einer von euch wird mich verraten.“</em> Alle
            Architekturlinien lenken deinen Blick direkt auf den ruhigen Jesus in der Mitte, während
            die 12 Jünger in vier Dreiergruppen vor Aufregung auseinanderstieben.
          </p>
        </div>

        <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-5">
          <span className="text-[11px] font-extrabold text-[#15803D] uppercase">
            Glossar · Was ist ein Fresko?
          </span>
          <h4 className="font-apple-display mt-1 text-lg text-[#1D1D1F]">
            Fresko = Wasserfarbe auf Putz
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#14532D]">
            Beim klassischen <strong>Fresko</strong> malt man mit Wasserfarbe auf noch feuchten
            Wandputz, sodass die Farbe fest mit der Wand verschmilzt. Leonardo arbeitete jedoch so
            detailverliebt und langsam, dass er auf trockenem Putz experimentierte — deshalb musste
            das Werk oft restauriert werden.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Vitruvianischer Mensch: Proportions-Vermesser & Anatomie (Option B)
 * ============================================================================ */
function Screen4VitruvianAnatomy() {
  const [layer, setLayer] = useState<'both' | 'square' | 'circle'>('both')
  const [showAnatomy, setShowAnatomy] = useState(false)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="relative overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-xs">
        <img
          src={IMG_VITRUVIAN}
          alt="Vitruvianischer Mensch von Leonardo da Vinci"
          className="block h-auto w-full select-none"
        />

        {/* Subtle Proportional Geometry Highlight Overlay */}
        <svg
          viewBox="0 0 100 135"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {(layer === 'circle' || layer === 'both') && (
            <circle
              cx={50}
              cy={68.5}
              r={36.5}
              fill="none"
              stroke="#0071E3"
              strokeWidth={1.3}
              strokeDasharray="3 2"
            />
          )}
          {(layer === 'square' || layer === 'both') && (
            <rect
              x={19.5}
              y={44.5}
              width={61}
              height={60.5}
              fill="none"
              stroke="#D97706"
              strokeWidth={1.3}
              strokeDasharray="3 2"
            />
          )}
        </svg>
      </div>

      <div className="space-y-4">
        <div className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0071E3] uppercase">
            <Ruler className="h-4 w-4" />
            <span>Proportions-Vermesser</span>
          </div>
          <h3 className="font-apple-display mt-1.5 text-xl text-[#1D1D1F]">
            Der Vitruvianische Mensch
          </h3>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {(
              [
                { id: 'both', label: 'Kreis & Quadrat' },
                { id: 'square', label: 'Nur Quadrat (Spannweite)' },
                { id: 'circle', label: 'Nur Kreis (Bauchnabel)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setLayer(btn.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  layer === btn.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-[#F5F5F7] p-4 text-sm leading-relaxed font-medium text-[#1D1D1F]">
            {layer === 'square' && (
              <>
                <strong className="text-[#D97706]">Das Quadrat:</strong> Die Spannweite der
                ausgestreckten Arme entspricht exakt der gesamten Körpergröße (Verhältnis 1:1).
              </>
            )}
            {layer === 'circle' && (
              <>
                <strong className="text-[#0071E3]">Der Kreis:</strong> Mit gespreizten Armen und
                Beinen liegt der Bauchnabel genau im Mittelpunkt des Kreises.
              </>
            )}
            {layer === 'both' && (
              <>
                <strong>Mensch &amp; Mathematik in Harmonie:</strong> Der Mensch passt zugleich in
                Kreis und Quadrat — ein Symbol für das Renaissance-Ideal, den Menschen wissenschaftlich
                zu vermessen.
              </>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-[#0071E3]/20 bg-[#F2F8FF] p-5">
          <span className="text-[11px] font-extrabold text-[#0071E3] uppercase">
            Glossar · Proportionen
          </span>
          <p className="mt-1 text-base font-extrabold text-[#1D1D1F]">
            Proportionen = Verhältnis verschiedener Längen zueinander.
          </p>
          <p className="mt-1 text-xs leading-relaxed font-medium text-[#515154]">
            Beispiele aus Leonardos Zeichnung: Kopflänge = 1/8 der Körpergröße, Fußlänge = 1/7,
            Handlänge = 1/10.
          </p>
        </div>

        <div className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-apple-display text-base text-[#1D1D1F]">
              Leonardos geheime Anatomie-Forschung
            </h4>
            <button
              type="button"
              onClick={() => setShowAnatomy((v) => !v)}
              className="rounded-full bg-[#1D1D1F] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0071E3]"
            >
              {showAnatomy ? 'Ausblenden' : 'Geheimnis aufdecken'}
            </button>
          </div>
          {showAnatomy ? (
            <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#515154]">
              Um nicht nur die Oberfläche zu malen, <strong>untersuchte Leonardo heimlich Leichen</strong>{' '}
              — obwohl das damals streng verpönt war. Nur so konnte er exakt verstehen, wie{' '}
              <strong>Knochen, Sehnen und Muskeln</strong> unter der Haut zusammenarbeiten.
            </p>
          ) : (
            <p className="mt-2 text-xs font-medium text-[#86868B]">
              Klicke auf „Geheimnis aufdecken“, um zu erfahren, wie Leonardo Knochen und Muskeln so
              präzise zeichnen konnte.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — Traum vom Fliegen: Vogelflug & Fluggeräte-Labor (Option B)
 * ============================================================================ */
function Screen5FlightLab() {
  const [wingspan, setWingspan] = useState(9) // meters 4..14
  const [flapPower, setFlapPower] = useState(45) // 10..100%

  const liftScore = Math.min(100, Math.round(wingspan * 4.5 + flapPower * 0.45))
  const humanLimit = 58
  const wingTilt = Math.round(((flapPower - 50) / 50) * 22)

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <SmartMediaImage
        src={IMG_FLYING_MACHINE}
        alt="Original-Skizze eines Fluggeräts (Ornithopter) von Leonardo da Vinci"
        caption="Leonardos originale Flugmaschinen-Skizze — inspiriert vom genauen Studium des Vogelflugs."
        credit="Leonardo da Vinci · Design for a Flying Machine (Wikimedia Commons)"
        sourceUrl="https://commons.wikimedia.org/wiki/File:Design_for_a_Flying_Machine.jpg"
        fit="contain"
        aspectClass="aspect-[4/3]"
      />

      <div className="space-y-4 rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#15803D] uppercase">
          <Feather className="h-4 w-4" />
          <span>Vogelflug- &amp; Fluggeräte-Labor</span>
        </div>
        <h3 className="font-apple-display text-xl text-[#1D1D1F]">
          Leonardos Traum vom Fliegen testen
        </h3>
        <p className="text-xs leading-relaxed font-medium text-[#515154]">
          Leonardo beobachtete Vögel, ihre Flügel und Flugbewegungen stundenlang und übertrug sie in
          technische Skizzen (Flügelschlag-Apparate). Teste hier das physikalische Problem:
        </p>

        {/* Live Animated Wing SVG */}
        <svg viewBox="0 0 300 110" className="h-28 w-full rounded-2xl bg-[#F5F5F7]">
          <line x1={150} y1={58} x2={150 - wingspan * 9} y2={58 - wingTilt} stroke="#15803D" strokeWidth={6} strokeLinecap="round" />
          <line x1={150} y1={58} x2={150 + wingspan * 9} y2={58 - wingTilt} stroke="#15803D" strokeWidth={6} strokeLinecap="round" />
          <circle cx={150} cy={58} r={10} fill="#1D1D1F" />
          <text x={150} y={96} textAnchor="middle" fontSize={11} fontWeight={800} fill="#515154">
            Spannweite: {wingspan} m · Schlagkraft: {flapPower}%
          </text>
        </svg>

        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="text-[#515154]">Flügelspannweite</span>
              <span className="font-mono text-[#15803D]">{wingspan} m</span>
            </div>
            <input
              type="range"
              min={4}
              max={14}
              value={wingspan}
              onChange={(e) => setWingspan(Number(e.target.value))}
              className="yuno-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-bold">
              <span className="text-[#515154]">Flügelschlag-Energie</span>
              <span className="font-mono text-[#0071E3]">{flapPower}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={flapPower}
              onChange={(e) => setFlapPower(Number(e.target.value))}
              className="yuno-slider w-full"
            />
          </div>
        </div>

        <div
          className={`rounded-2xl p-4 text-xs leading-relaxed font-bold ${
            liftScore > humanLimit
              ? 'bg-[#FFFBEB] text-[#78350F] ring-1 ring-[#FDE68A]'
              : 'bg-[#F0FDF4] text-[#14532D] ring-1 ring-[#BBF7D0]'
          }`}
        >
          Auftriebs-Index: <span className="font-mono">{liftScore}%</span> —{' '}
          {liftScore > humanLimit
            ? 'Genug Auftrieb für die Luft — aber reine menschliche Muskelkraft reicht für so große Schlagflügel noch nicht aus! Erst leichte Gleiter & Motoren machten den Traum Jahrhunderte später wahr.'
            : 'Leicht zu bewegen, aber noch zu wenig Auftrieb zum Abheben. Leonardo erkannte bereits, wie entscheidend das Verhältnis aus Gewicht und Flügelfläche ist.'}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — Hochrenaissance: Rivalen & Vorbilder + Museums-Videos (Option C)
 * ============================================================================ */
function Screen6RivalsAndVideos() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.07] bg-[#FAFAFC] p-5">
        <div className="mb-3">
          <span className="text-[11px] font-extrabold text-[#7C3AED] uppercase">
            Hochrenaissance (1490–1520) · Das große Dreieck
          </span>
          <h3 className="font-apple-display text-lg text-[#1D1D1F]">
            Rivalen &amp; Vorbilder: Leonardo, Michelangelo &amp; Raffael
          </h3>
          <p className="text-xs font-medium text-[#6E6E73]">
            Klicke jeden Künstler im Netzwerk an, um Rivalitäten und Einflüsse zu entdecken.
          </p>
        </div>

        <ConceptNetworkGraph
          nodes={[
            {
              id: 'leonardo',
              label: 'Leonardo',
              sublabel: '1452–1519 · Universalgenie',
              description:
                'Maler, Anatom und Erfinder zugleich. Perfektionierte weiche Übergänge (Sfumato), Zentralperspektive und Naturbeobachtung.',
              accent: '#D97706',
            },
            {
              id: 'michelangelo',
              label: 'Michelangelo',
              sublabel: '1475–1564 · Rivale & Bildhauer',
              description:
                'Schöpfer des „David“ und der Sixtinischen Kapelle. Leidenschaftlicher Rivale Leonardos in Florenz — beide spornten sich gegenseitig zu Höchstleistungen an.',
              accent: '#DC2626',
            },
            {
              id: 'raffael',
              label: 'Raffael',
              sublabel: '1483–1520 · Bewunderer & Meister',
              description:
                'Der jüngste der drei Großmeister der Hochrenaissance. Studierte Leonardos Kompositionen intensiv und entwickelte daraus harmonische Meisterwerke.',
              accent: '#0071E3',
            },
          ]}
          edges={[
            {
              from: 'leonardo',
              to: 'michelangelo',
              label: 'Harte künstlerische Rivalität in Florenz',
              kind: 'conflict',
            },
            {
              from: 'leonardo',
              to: 'raffael',
              label: 'Vorbild für Komposition & Porträtkunst',
              kind: 'influence',
            },
            {
              from: 'michelangelo',
              to: 'raffael',
              label: 'Gegenseitiger Ansporn in Rom',
              kind: 'synergy',
            },
          ]}
        />
      </div>

      {/* Verified Smarthistory Museum Videos */}
      <div className="grid gap-5 md:grid-cols-2">
        <SmartVideoPlayer
          videoId="B06PK4yZwvY"
          start={0}
          end={180}
          title="Mona Lisa — Geheimnis & Wirkung im Louvre"
          channel="Smarthistory"
          segmentLabel="Kunst-Analyse · 3 Min."
        />
        <SmartVideoPlayer
          videoId="XCg7o4onjxs"
          start={0}
          end={180}
          title="Das letzte Abendmahl — Perspektive & Dramaturgie"
          channel="Smarthistory"
          segmentLabel="Werk-Analyse · 3 Min."
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * LESSON DEFINITION
 * ============================================================================ */
const leonardoDaVinciLesson: LessonDefinition = {
  id: 'kunst-leonardo-da-vinci',
  slug: 'leonardo-da-vinci',
  categoryId: 'kunst',
  title: 'Leonardo da Vinci — Kunst, Anatomie & Flugträume',
  subtitle:
    'Renaissance, Mona Lisa, Das letzte Abendmahl, Vitruvianischer Mensch und der Traum vom Fliegen — das Universalgenie aus Vinci.',
  eraOrContext: '1452–1519 · Renaissance',
  estimatedMinutes: 10,
  difficulty: 'Einstieg',
  xpReward: 160,
  heroMedia: {
    src: IMG_LEONARDO_PORTRAIT,
    wikiTitle: 'Leonardo da Vinci',
    wikiLang: 'en',
    alt: 'Porträt von Leonardo da Vinci (Francesco Melzi, Wikimedia Commons)',
    credit: 'Francesco Melzi · Wikimedia Commons',
    sourceUrl: 'https://en.wikipedia.org/wiki/Leonardo_da_Vinci',
  },
  keyTakeaways: [
    'Renaissance (14.–16. Jh., Hochrenaissance 1490–1520) = „Wiedergeburt“ der Antike; Mensch steht im Mittelpunkt.',
    'Geboren 1452 in Vinci (Toskana), Ausbildung in Florenz, gestorben 1519 in Frankreich.',
    'Mona Lisa (~1503, Louvre): geheimnisvolles Lächeln, Perspektiv-Wirkung & Rätsel um Geliebte/Muse.',
    'Das letzte Abendmahl (Fresko = Wasserfarbe auf Putz) friert den Moment der Verrats-Ankündigung ein.',
    'Vitruvianischer Mensch (exakte Proportionen), heimliche Leichen-Studien & Fluggeräte nach dem Vogelflug.',
  ],
  screens: [
    {
      id: 'renaissance-atlas',
      title: 'Renaissance & Lebensroute',
      subtitle: 'Von Vinci in der Toskana über Florenz und Mailand bis nach Frankreich',
      badge: '1 · Atlas & Epoche',
      component: Screen1RenaissanceAtlas,
    },
    {
      id: 'mona-lisa-detektiv',
      title: 'Die Mona Lisa (~1503)',
      subtitle: 'Perspektiven-Test, geheimnisvolles Lächeln, Muse & Louvre',
      badge: '2 · Perspektive',
      component: Screen2MonaLisaDetective,
    },
    {
      id: 'letztes-abendmahl',
      title: 'Das letzte Abendmahl',
      subtitle: 'Fluchtpunkt-Scanner, eingefrorener Verrats-Moment & Fresko-Technik',
      badge: '3 · Werk-Scanner',
      component: Screen3LastSupperScanner,
    },
    {
      id: 'vitruvianischer-mensch',
      title: 'Mensch, Maß & Anatomie',
      subtitle: 'Vitruvianischer Mensch, Proportionen & heimliche Leichen-Studien',
      badge: '4 · Proportionen',
      component: Screen4VitruvianAnatomy,
    },
    {
      id: 'traum-vom-fliegen',
      title: 'Traum vom Fliegen',
      subtitle: 'Vogelflug-Beobachtung und Fluggeräte-Skizzen im Live-Labor',
      badge: '5 · Erfinder-Labor',
      component: Screen5FlightLab,
    },
    {
      id: 'rivalen-und-doku',
      title: 'Rivalen, Vorbilder & Videos',
      subtitle: 'Michelangelo, Raffael & kuratierte Museums-Analysen',
      badge: '6 · Hochrenaissance',
      component: Screen6RivalsAndVideos,
    },
  ],
  quizzes: [
    {
      id: 'ldv-q-map-tuscany',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'map-pin',
      prompt:
        'Setze den Pin in die Toskana (Vinci / Florenz) — wo Leonardo da Vinci 1452 geboren wurde und seine Ausbildung begann:',
      hint: 'Die Toskana liegt in Mittelitalien, nördlich von Rom und südlich von Mailand.',
      explanation:
        'Leonardo wurde 1452 im toskanischen Dorf Vinci nahe Florenz geboren — daher der Name „Leonardo aus Vinci“.',
      target: {
        label: 'Vinci & Florenz (Toskana)',
        lon: 11.1,
        lat: 43.77,
      },
      toleranceKm: 130,
      mapView: {
        center: [12.0, 43.2],
        scale: 2100,
      },
      contextPins: [
        { label: 'Mailand', lon: 9.19, lat: 45.46, muted: true },
        { label: 'Rom', lon: 12.49, lat: 41.9, muted: true },
      ],
    },
    {
      id: 'ldv-q-hotspot-supper',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'image-hotspot',
      prompt:
        'Klicke im „Letzten Abendmahl“ exakt auf das Zentrum / den Fluchtpunkt, auf den alle Perspektivlinien zulaufen:',
      hint: 'Wer steht genau in der ruhigen Mitte, während links und rechts die Jünger aufschrecken?',
      explanation:
        'Alle Linien der Decke und Wände laufen exakt auf Jesus in der Bildmitte zu — den ruhigen Pol im Moment der Verrats-Ankündigung.',
      image: {
        src: IMG_LAST_SUPPER,
        wikiTitle: 'The Last Supper (Leonardo)',
        wikiLang: 'en',
        alt: 'Das letzte Abendmahl von Leonardo da Vinci',
        credit: 'Leonardo da Vinci · Wikimedia Commons',
      },
      target: {
        x: 50,
        y: 44,
        radiusPct: 11,
        label: 'Jesus (Fluchtpunkt in der Mitte)',
      },
    },
    {
      id: 'ldv-q-slider-monalisa',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt: 'Um welches Jahr malte Leonardo da Vinci sein berühmtestes Gemälde, die „Mona Lisa“?',
      hint: 'Es entstand mitten in der Hochrenaissance (1490–1520).',
      explanation:
        'Leonardo malte die „Mona Lisa“ um 1503 — mitten in der Hochrenaissance (1490–1520). Heute hängt sie im Louvre in Paris.',
      min: 1450,
      max: 1550,
      step: 1,
      unit: '',
      targetValue: 1503,
      tolerance: 8,
    },
    {
      id: 'ldv-q-connect-glossary',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die vier zentralen Fachbegriffe aus deinen Leonardo-Notizen mit ihrer genauen Bedeutung:',
      explanation:
        'Renaissance = Wiedergeburt (der Antike), Fresko = Wasserfarbe auf Putz, Muse = inspirierende Person für Kreative, Proportionen = Verhältnis verschiedener Längen.',
      leftColumnTitle: 'Fachbegriff',
      rightColumnTitle: 'Bedeutung',
      pairs: [
        {
          id: 'renaissance',
          left: 'Renaissance',
          leftSub: '14.–16. Jh.',
          right: '„Wiedergeburt“ der Antike',
          rightSub: 'Mensch im Mittelpunkt',
        },
        {
          id: 'fresko',
          left: 'Fresko',
          leftSub: 'Wandmalerei',
          right: 'Wasserfarbe auf Putz',
          rightSub: 'z. B. Das letzte Abendmahl',
        },
        {
          id: 'muse',
          left: 'Muse',
          leftSub: 'Kunst & Literatur',
          right: 'Person, die Kreative inspiriert',
          rightSub: 'Oft eine Frau (oder männliche Muse)',
        },
        {
          id: 'proportionen',
          left: 'Proportionen',
          leftSub: 'Vitruvianischer Mensch',
          right: 'Verhältnis verschiedener Längen',
          rightSub: 'Maßstab für Anatomie',
        },
      ],
    },
    {
      id: 'ldv-q-timeline',
      lessonId: 'kunst-leonardo-da-vinci',
      categoryId: 'kunst',
      type: 'timeline-sort',
      prompt: 'Bringe die wichtigsten Stationen aus Leonardos Leben in die richtige zeitliche Reihenfolge:',
      explanation:
        '1452 Geburt in Vinci (Toskana) → ab ~1466 Ausbildung in Florenz → um 1503 Entstehung der Mona Lisa (Hochrenaissance) → 1519 Tod in Frankreich.',
      items: [
        {
          id: 'birth',
          label: 'Geburt im toskanischen Dorf Vinci',
          sublabel: 'Herkunft seines Namens',
          revealLabel: '1452',
          order: 0,
        },
        {
          id: 'florence',
          label: 'Künstlerische Ausbildung in Florenz',
          sublabel: 'Verbindung von Kunst und Technik',
          revealLabel: 'ab ca. 1466',
          order: 1,
        },
        {
          id: 'monalisa',
          label: 'Entstehung der „Mona Lisa“',
          sublabel: 'Höhepunkt der Hochrenaissance',
          revealLabel: 'um 1503',
          order: 2,
        },
        {
          id: 'death',
          label: 'Tod in Frankreich',
          sublabel: 'Ende seiner letzten Forschungsjahre',
          revealLabel: '1519',
          order: 3,
        },
      ],
    },
  ],
}

export default leonardoDaVinciLesson
