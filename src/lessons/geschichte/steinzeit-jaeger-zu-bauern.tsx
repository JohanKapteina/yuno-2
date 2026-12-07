import { motion } from 'framer-motion'
import { Building2, Flame, Hammer, Lightbulb, Sparkles, Sprout, Users } from 'lucide-react'
import { useState } from 'react'
import type { PointerEvent } from 'react'
import { RealGeoMap } from '../../components/geo/RealGeoMap'
import type { GeoMarker, GeoRoute } from '../../components/geo/RealGeoMap'
import { SmartMediaImage } from '../../components/media/SmartMediaImage'
import { SmartVideoPlayer } from '../../components/media/SmartVideoPlayer'
import {
  BeforeAfterCompare,
  CauseEffectFlow,
  ConceptNetworkGraph,
  DecisionTreePlaybook,
} from '../../components/visuals'
import type { LessonDefinition } from '../../types/yuno'

const IMG_LASCAUX = 'https://upload.wikimedia.org/wikipedia/commons/0/07/Lascaux2.jpg'
const IMG_FAUSTKEIL =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Biface_Cintegabelle_MHNT_PRE_2009.0.201.1_V2.fond.jpg/1280px-Biface_Cintegabelle_MHNT_PRE_2009.0.201.1_V2.fond.jpg'
const IMG_NEANDERTALER = 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Neanderthalensis.jpg'
const IMG_CATALHOYUK =
  'https://upload.wikimedia.org/wikipedia/commons/8/87/%C3%87atalh%C3%B6y%C3%BCk%2C_7400_BC%2C_Konya%2C_Turkey_-_UNESCO_World_Heritage_Site%2C_08.jpg'
const IMG_URUK =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Uruk%2C_erste_Metropole_der_Weltgeschichte_%28CC_BY_4.0%29.webm/1280px-Uruk%2C_erste_Metropole_der_Weltgeschichte_%28CC_BY_4.0%29.webm.jpg'

/* ============================================================================
 * SCREEN 1 — Die 3 Perioden & der 2,6-Millionen-Jahre-Maßstab (Option A)
 * ============================================================================ */
const STONE_PERIODS = [
  {
    id: 'palaeo',
    num: '01',
    name: 'Altsteinzeit',
    greek: 'Paläolithikum',
    span: 'vor ca. 2,6 Mio. – 12.000 Jahren',
    sharePct: 99.5,
    color: '#9A3412',
    bg: '#FFEDD5',
    headline: 'Jäger & Sammler, Faustkeil & das gezähmte Feuer',
    bullets: [
      'Mit Abstand die längste Epoche der Menschheit — über 99 % der gesamten Steinzeit!',
      'Menschen lebten mobil als Jäger und Sammler in Höhlen und einfachen Hütten.',
      'Typisches Universalwerkzeug: der geschlagene Faustkeil aus Stein.',
      'Meilenstein: Das Element Feuer wurde unter Kontrolle gebracht + erste Höhlenmalerei (bis 65.000 Jahre alt).',
    ],
  },
  {
    id: 'meso',
    num: '02',
    name: 'Mittelsteinzeit',
    greek: 'Mesolithikum',
    span: 'Übergangszeit nach der letzten Eiszeit',
    sharePct: 0.25,
    color: '#B45309',
    bg: '#FEF3C7',
    headline: 'Die große Übergangsphase nach der Eiszeit',
    bullets: [
      'Klima wurde wärmer, riesige Gletscher zogen sich zurück und Wälder breiteten sich aus.',
      'Werkzeuge wurden feiner (kleine Steinklingen, Pfeil und Bogen, Angelhaken).',
      'Jäger und Sammler wurden allmählich weniger mobil und blieben länger an fruchtbaren Orten.',
    ],
  },
  {
    id: 'neo',
    num: '03',
    name: 'Jungsteinzeit',
    greek: 'Neolithikum',
    span: 'ab ca. 10.000 v. Chr. (vor ~12.000 Jahren)',
    sharePct: 0.25,
    color: '#15803D',
    bg: '#DCFCE7',
    headline: 'Die Neolithische Revolution — sesshafte Bauern & erste Dörfer',
    bullets: [
      'Im Vorderen Orient entdeckte der Mensch die Landwirtschaft (Weizenanbau) und wurde sesshaft.',
      'Aus mobilen Jägern & Sammlern wurden Bauern — es entstanden die ersten Dörfer und damit die Zivilisation.',
      'Großsiedlungen wie Çatalhöyük (vor ~9.500 Jahren) und später Uruk (erste Stadt der Menschheit).',
    ],
  },
] as const

function Screen1PeriodsScale() {
  const [selectedId, setSelectedId] = useState<string>('palaeo')
  const [trueScale, setTrueScale] = useState<boolean>(true)
  const active = STONE_PERIODS.find((p) => p.id === selectedId) ?? STONE_PERIODS[0]

  return (
    <div className="space-y-6">
      {/* Maßstabs-Visualisierung */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-[#9A3412]">
              2,6 Millionen Jahre Steinzeit — Die 3 Hauptperioden
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Schalte zwischen echtem Zeitmaßstab und Detailansicht um und klicke alle 3 Perioden
              an!
            </p>
          </div>
          <div className="inline-flex rounded-full bg-[#EFEFF4] p-0.5">
            <button
              type="button"
              onClick={() => setTrueScale(true)}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                trueScale ? 'bg-[#9A3412] text-white' : 'text-[#515154]'
              }`}
            >
              Echter Maßstab
            </button>
            <button
              type="button"
              onClick={() => setTrueScale(false)}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                !trueScale ? 'bg-[#1D1D1F] text-white' : 'text-[#515154]'
              }`}
            >
              Gleich verteilt
            </button>
          </div>
        </div>

        <div className="mt-4 flex h-11 overflow-hidden rounded-2xl bg-[#F2F2F7] p-1">
          {STONE_PERIODS.map((p) => {
            const widthStyle = trueScale
              ? p.id === 'palaeo'
                ? '91%'
                : p.id === 'meso'
                  ? '4.5%'
                  : '4.5%'
              : '33.33%'
            const isSel = p.id === selectedId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                style={{
                  width: widthStyle,
                  backgroundColor: p.color,
                  opacity: isSel ? 1 : 0.62,
                }}
                className="flex h-full items-center justify-center truncate rounded-xl px-2 text-xs font-extrabold text-white transition-all duration-500 first:rounded-l-xl last:rounded-r-xl"
                title={`${p.name} (${p.greek})`}
              >
                {trueScale && p.id !== 'palaeo' ? p.num : `${p.name} (${p.greek})`}
              </button>
            )
          })}
        </div>

        <p className="mt-2 text-[11px] font-semibold text-[#6E6E73]">
          {trueScale
            ? 'Aha-Effekt: Selbst leicht vergrößert sichtbar gemacht, nimmt die Altsteinzeit über 99 % der gesamten Steinzeit ein — die Jungsteinzeit ist nur der winzige Funken am Ende!'
            : 'Detailansicht: Alle 3 Hauptperioden (Paläolithikum, Mesolithikum, Neolithikum) anklickbar.'}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {STONE_PERIODS.map((p) => {
            const isSel = p.id === selectedId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                style={
                  isSel ? { borderColor: p.color, backgroundColor: p.bg } : undefined
                }
                className={`rounded-2xl border p-3.5 text-left transition ${
                  isSel
                    ? 'shadow-xs'
                    : 'border-black/[0.07] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: p.color }} className="font-mono text-[11px] font-black">
                    PERIODE {p.num}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#6E6E73]">{p.greek}</span>
                </div>
                <div className="mt-1 text-sm font-extrabold text-[#1D1D1F]">{p.name}</div>
                <div className="mt-0.5 text-[11px] font-medium text-[#515154]">{p.span}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Period Detail + Real Faustkeil Photo */}
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between rounded-3xl border border-black/[0.07] bg-white p-6 shadow-xs"
        >
          <div>
            <span
              style={{ backgroundColor: active.bg, color: active.color }}
              className="inline-block rounded-full px-3 py-1 text-xs font-extrabold"
            >
              {active.name} · {active.greek}
            </span>
            <h3 className="mt-3 font-apple-display text-xl text-[#1D1D1F]">{active.headline}</h3>
            <ul className="mt-3 space-y-2.5">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3A3C]">
                  <Hammer
                    style={{ color: active.color }}
                    className="mt-1 h-3.5 w-3.5 shrink-0"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-2xl bg-[#F5F5F7] p-3.5 text-xs font-semibold text-[#1D1D1F]">
            <strong>Warum „Steinzeit“?</strong> Weil die entscheidenden Werkzeuge der Menschen vor
            allem aus <strong>Stein</strong> (z. B. dem Faustkeil) hergestellt wurden — lange vor
            Bronze oder Eisen.
          </div>
        </motion.div>

        <SmartMediaImage
          src={IMG_FAUSTKEIL}
          wikiTitle="Faustkeil"
          wikiLang="de"
          alt="Altsteinzeitlicher Faustkeil (beidseitig bearbeitetes Steinwerkzeug)"
          caption="Typisches Werkzeug der Altsteinzeit: der Faustkeil — das „Schweizer Taschenmesser“ zum Schneiden, Schaben und Hacken."
          credit="Wikimedia Commons · MHNT"
          aspectClass="aspect-[4/3]"
          fit="contain"
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — Out of Africa & Menschenarten der Gattung Homo (Option A + B)
 * ============================================================================ */
const ORIGIN_SITES = [
  {
    id: 'africa',
    label: 'Ostafrika (Ursprung)',
    sublabel: 'Homo & Homo sapiens',
    lon: 36.8,
    lat: -1.2,
    color: '#EA580C',
    headline: 'Ursprung der Menschheit in Afrika (vor ~2,6 Mio. Jahren)',
    detail:
      'Mit Beginn der Steinzeit traten die ersten Arten der Gattung Homo („Mensch“) in Afrika auf. Auch unser direkter Vorfahre, der moderne Homo sapiens, entwickelte sich in Afrika!',
  },
  {
    id: 'europe',
    label: 'Europa (Neandertaler & Lascaux)',
    sublabel: 'Aus Homo erectus',
    lon: 1.17,
    lat: 45.05,
    color: '#0071E3',
    headline: 'Neandertaler in Europa & frühe Höhlenkunst',
    detail:
      'In der Steinzeit lebten zunächst viele verschiedene Menschenarten parallel! In Europa entwickelte sich aus dem eingewanderten Homo erectus der eiszeitfeste Neandertaler.',
  },
  {
    id: 'catalhoyuk',
    label: 'Çatalhöyük (Türkei)',
    sublabel: 'vor ~9.500 Jahren',
    lon: 32.828,
    lat: 37.667,
    color: '#15803D',
    headline: 'Eine der ersten Großsiedlungen der Menschheit',
    detail:
      'Im Vorderen Orient / Nahen Osten begannen Menschen ab ~10.000 v. Chr. sesshaft zu werden. Çatalhöyük (heutige Türkei) entstand vor rund 9.500 Jahren als dicht gebaute Großsiedlung.',
  },
  {
    id: 'uruk',
    label: 'Uruk (Mesopotamien)',
    sublabel: 'ab ca. 4.000 v. Chr.',
    lon: 45.636,
    lat: 31.322,
    color: '#7C3AED',
    headline: 'Uruk — die erste echte Stadt der Menschheit',
    detail:
      'Zwischen Euphrat und Tigris in Mesopotamien (heutiger Irak) wuchs Uruk ab etwa 4.000 v. Chr. zur ersten richtigen Metropole mit Tempeln, Verwaltung und Schrift.',
  },
] as const

function Screen2OutOfAfrica() {
  const [siteId, setSiteId] = useState<string>('africa')
  const activeIdx = ORIGIN_SITES.findIndex((s) => s.id === siteId)
  const active = ORIGIN_SITES[activeIdx] ?? ORIGIN_SITES[0]

  const markers: GeoMarker[] = ORIGIN_SITES.map((s) => ({
    id: s.id,
    label: s.label,
    sublabel: s.sublabel,
    lon: s.lon,
    lat: s.lat,
    color: s.color,
    active: s.id === siteId,
    pulse: s.id === siteId,
  }))

  const routes: GeoRoute[] = [
    {
      id: 'out-of-africa-eu',
      points: [
        [36.8, -1.2],
        [32.828, 37.667],
        [1.17, 45.05],
      ],
      color: '#EA580C',
      progress: 1,
    },
    {
      id: 'fertile-crescent',
      points: [
        [32.828, 37.667],
        [45.636, 31.322],
      ],
      color: '#15803D',
      progress: 1,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {ORIGIN_SITES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSiteId(s.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                siteId === s.id
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <RealGeoMap
          center={[24, 27]}
          scale={560}
          markers={markers}
          routes={routes}
          onMarkerClick={(m) => setSiteId(m.id)}
          caption="Von Afrika nach Europa & in den Vorderen Orient: Ursprung der Gattung Homo, Neandertaler, Çatalhöyük und Uruk (klickbar)."
        />

        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs"
        >
          <span style={{ color: active.color }} className="font-mono text-[11px] font-extrabold uppercase">
            {active.label} · {active.sublabel}
          </span>
          <h3 className="mt-1 font-apple-display text-lg text-[#1D1D1F]">{active.headline}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3A3A3C]">{active.detail}</p>
        </motion.div>
      </div>

      {/* Hominid Network + Neanderthal Archive Image */}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-[#9A3412]">
            <Users className="h-4 w-4" />
            Gattung „Homo“ (= Mensch): Viele Menschenarten nebeneinander
          </div>
          <ConceptNetworkGraph
            nodes={[
              {
                id: 'homo',
                label: 'Gattung Homo',
                sublabel: '„Mensch“ · ab ~2,6 Mio. J.',
                accent: '#9A3412',
                description:
                  'Mit Beginn der Steinzeit entstanden in Afrika die ersten Menschenarten der Gattung Homo (lateinisch für „Mensch“) mit ersten Steinwerkzeugen.',
              },
              {
                id: 'erectus',
                label: 'Homo erectus',
                sublabel: 'Breitete sich aus',
                accent: '#D97706',
                description:
                  'Wanderte früh aus Afrika nach Eurasien aus, nutzte Faustkeile und Feuer — und wurde in Europa zum Vorläufer des Neandertalers.',
              },
              {
                id: 'neanderthal',
                label: 'Neandertaler',
                sublabel: 'Entwickelte sich in Europa',
                accent: '#0071E3',
                description:
                  'Entwickelte sich in Europa aus Homo erectus: kräftig gebaut, perfekt an das Eiszeitklima angepasst, lebte lange parallel zum Homo sapiens.',
              },
              {
                id: 'sapiens',
                label: 'Homo sapiens',
                sublabel: 'Entwickelte sich in Afrika',
                accent: '#15803D',
                description:
                  'Entwickelte sich in Afrika, breitete sich über die ganze Erde aus, schuf kunstvolle Höhlenmalerei und erfand schließlich die Landwirtschaft.',
              },
            ]}
            edges={[
              { from: 'homo', to: 'erectus', label: 'frühe Art', kind: 'influence' },
              { from: 'erectus', to: 'neanderthal', label: 'in Europa', kind: 'influence' },
              { from: 'homo', to: 'sapiens', label: 'in Afrika', kind: 'influence' },
              { from: 'neanderthal', to: 'sapiens', label: 'lebten parallel', kind: 'synergy' },
            ]}
          />
        </div>

        <SmartMediaImage
          src={IMG_NEANDERTALER}
          wikiTitle="Neandertaler"
          wikiLang="de"
          alt="Schädel eines Neandertalers (Homo neanderthalensis)"
          caption="Neandertaler (Europa): Entstand aus Homo erectus und teilte sich zehntausende Jahre lang die Erde mit anderen Menschenarten."
          credit="Wikimedia Commons"
          aspectClass="aspect-[4/3]"
          fit="contain"
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — WILDCARD: Interaktiver Fackel-Höhlen-Scanner & Feuer (Option C)
 * ============================================================================ */
const CAVE_HOTSPOTS = [
  {
    id: 'head',
    x: 80,
    y: 30,
    title: 'Schwarze Mähne & Umriss (Holzkohle & Mangan)',
    detail:
      'Für die ausdrucksstarken Tierkonturen und die dunkle Mähne des Wildpferds nutzten die Steinzeit-Künstler Holzkohle und fein zerriebenes Manganoxid.',
  },
  {
    id: 'body',
    x: 45,
    y: 48,
    title: 'Warmer Ocker-Körper (Naturfarben)',
    detail:
      'Die leuchtenden Gelb-, Rot- und Brauntöne bestehen aus eisenhaltiger Ocker-Erde — vermischt mit Wasser oder Fett, hielten sie zehntausende Jahre lang!',
  },
  {
    id: 'signs',
    x: 62,
    y: 12,
    title: 'Geometrische Zeichen & Jagdszenen',
    detail:
      'Die ältesten bekannten Felsbilder sind bis zu 65.000 Jahre alt. Zu sehen sind vor allem Tiere (Wildpferde, Auerochsen, Hirsche) und Jagdszenen.',
  },
] as const

function Screen3TorchCaveScanner() {
  const [torch, setTorch] = useState<{ x: number; y: number }>({ x: 52, y: 45 })
  const [lightsOn, setLightsOn] = useState<boolean>(false)
  const [activeSpotId, setActiveSpotId] = useState<string>('body')

  const activeSpot = CAVE_HOTSPOTS.find((s) => s.id === activeSpotId) ?? CAVE_HOTSPOTS[0]

  const updateTorch = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
    setTorch({ x, y })
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#EA580C]">
              <Flame className="h-4 w-4 fill-[#FF6B00] text-[#FF6B00]" />
              Wildcard: Fackel-Höhlen-Scanner (Höhle von Lascaux)
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Bewege deine Fackel (Maus oder Finger) über die dunkle Höhlenwand — erst im Licht des
              Feuers werden die Steinzeit-Tiere sichtbar!
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLightsOn((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              lightsOn
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-[#FFF3E6] text-[#C2410C] ring-1 ring-[#FF6B00]/30 hover:bg-[#FFE6CC]'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            {lightsOn ? 'Fackel-Modus aktivieren' : 'Höhle voll ausleuchten'}
          </button>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
          <div
            onPointerMove={updateTorch}
            onPointerDown={updateTorch}
            className="relative aspect-[598/450] w-full cursor-none overflow-hidden rounded-2xl border border-black/[0.1] bg-[#140F0B] select-none touch-none"
          >
            <img
              src={IMG_LASCAUX}
              alt="Höhlenmalerei von Lascaux (Wildpferd in Ocker und Holzkohle)"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />

            {/* Dynamic Torch Spotlight Darkness Overlay */}
            {!lightsOn && (
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle 125px at ${torch.x}% ${torch.y}%, rgba(255,168,64,0.10) 0%, rgba(28,16,8,0.45) 48%, rgba(12,8,5,0.95) 85%)`,
                }}
              />
            )}

            {/* Interactive Hotspots revealed in torchlight */}
            {CAVE_HOTSPOTS.map((spot) => {
              const dist = Math.hypot(spot.x - torch.x, spot.y - torch.y)
              const visible = lightsOn || dist < 28
              const isSel = spot.id === activeSpotId
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveSpotId(spot.id)
                    setTorch({ x: spot.x, y: spot.y })
                  }}
                  style={{
                    left: `${spot.x}%`,
                    top: `${spot.y}%`,
                    opacity: visible ? 1 : 0.18,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-white shadow-md transition-all ${
                    isSel
                      ? 'h-7 w-7 scale-110 bg-[#FF6B00]'
                      : 'h-5 w-5 bg-[#1D1D1F]/85 hover:scale-110 hover:bg-[#FF6B00]'
                  }`}
                  title={spot.title}
                />
              )
            })}

            {/* Flickering Torch Cursor Ring */}
            {!lightsOn && (
              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${torch.x}%`, top: `${torch.y}%` }}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF6B00]/30 ring-2 ring-[#FFCC00]/80">
                  <Flame className="h-4 w-4 fill-[#FFCC00] text-[#FF6B00]" />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between gap-3">
            <div className="rounded-2xl border border-black/[0.07] bg-[#FAFAFC] p-4">
              <div className="flex flex-wrap gap-1.5">
                {CAVE_HOTSPOTS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveSpotId(s.id)
                      setTorch({ x: s.x, y: s.y })
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      activeSpotId === s.id
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-white text-[#515154] ring-1 ring-black/[0.08]'
                    }`}
                  >
                    {s.id === 'head' ? 'Mähne & Kohle' : s.id === 'body' ? 'Ocker-Farbe' : '65.000 Jahre'}
                  </button>
                ))}
              </div>
              <h4 className="mt-3 text-sm font-extrabold text-[#1D1D1F]">{activeSpot.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3A3A3C]">{activeSpot.detail}</p>
            </div>

            <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#C2410C]">
                <Flame className="h-4 w-4 text-[#FF6B00]" />
                Schlüssel-Entdeckung der Altsteinzeit: Das Feuer!
              </div>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#7C2D12]">
                In der <strong>Altsteinzeit (Paläolithikum)</strong> brachten Menschen erstmals das
                Element <strong>Feuer</strong> unter Kontrolle: Schutz vor Raubtieren, Wärme in der
                Eiszeit, gekochte Nahrung (mehr Energie fürs Gehirn!) — und Fackellicht für
                Höhlenmalerei tief im Berg.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Die Neolithische Revolution: Vergleich & Kausalkette (Option B)
 * ============================================================================ */
function Screen4NeolithicRevolution() {
  return (
    <div className="space-y-6">
      <BeforeAfterCompare
        sliderLabel="Die erste Revolution der Menschheit (vor ~12.000 Jahren)"
        left={{
          title: 'Altsteinzeit (Paläolithikum)',
          badge: 'Jäger & Sammler · Mobil',
          accent: '#9A3412',
          summary:
            'Kleine Gruppen ziehen den Tierherden hinterher, sammeln Wildpflanzen und wohnen in Höhlen & einfachen Hütten.',
          bullets: [
            'Kein fester Wohnsitz — ständige Suche nach Nahrung',
            'Werkzeuge: Faustkeil, Speere, Feuer unter Kontrolle',
            'Kleine Sippen, kaum Vorräte, kein Landbesitz',
          ],
          metrics: [
            { label: 'Sesshaftigkeit', value: 8 },
            { label: 'Vorrats-Sicherheit', value: 22 },
          ],
        }}
        right={{
          title: 'Jungsteinzeit (Neolithikum)',
          badge: 'Neolithische Revolution · Bauern',
          accent: '#15803D',
          summary:
            'Im Vorderen Orient (ab ca. 10.000 v. Chr.) entdecken Menschen den Weizenanbau, werden sesshaft und gründen Dörfer.',
          bullets: [
            'Feste Häuser, Äcker & planbare Ernten (v. a. Weizen)',
            'Erste Dörfer → Beginn der menschlichen Zivilisation',
            'Bevölkerung wächst stark → Großsiedlungen & später Städte',
          ],
          metrics: [
            { label: 'Sesshaftigkeit', value: 96 },
            { label: 'Vorrats-Sicherheit', value: 85 },
          ],
        }}
      />

      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-[#15803D]">
          <Sprout className="h-4 w-4" />
          Kausalkette: Wie ein Weizenkorn die Zivilisation auslöste
        </div>
        <CauseEffectFlow
          primaryLabel="Mit Neolithischer Revolution (Realverlauf)"
          primarySteps={[
            {
              id: 'c1',
              badge: 'Auslöser · ca. 10.000 v. Chr.',
              title: 'Entdeckung der Landwirtschaft',
              summary: 'Wildweizen im Vorderen Orient',
              detail:
                'Im Vorderen Orient (Naher Osten) beginnen Menschen gezielt Wildweizen auszusäen und zu ernten.',
              accent: '#15803D',
            },
            {
              id: 'c2',
              badge: 'Umbruch',
              title: 'Sesshaftwerdung',
              summary: 'Neolithische Revolution',
              detail:
                'Wer Felder bestellt und Vorräte bewachen muss, zieht nicht mehr umher — feste Häuser ersetzen Höhlen & Zelte.',
              accent: '#0F766E',
            },
            {
              id: 'c3',
              badge: 'Folge',
              title: 'Erste Dörfer & Großsiedlungen',
              summary: 'Çatalhöyük (vor ~9.500 J.)',
              detail:
                'Mehr Nahrung ernährt mehr Kinder: Erste Dörfer und Großsiedlungen wie Çatalhöyük in der heutigen Türkei entstehen.',
              accent: '#0071E3',
            },
            {
              id: 'c4',
              badge: 'Zivilisation',
              title: 'Erste Stadt Uruk',
              summary: 'Mesopotamien · ab ca. 4.000 v. Chr.',
              detail:
                'Überschüsse ermöglichen Handwerker, Händler, Tempel und Verwaltung — in Mesopotamien entsteht Uruk als erste Stadt.',
              accent: '#7C3AED',
            },
          ]}
          alternateLabel="Was wäre ohne Landwirtschaft passiert?"
          alternateSteps={[
            {
              id: 'a1',
              badge: 'Alternative',
              title: 'Weiter Jäger & Sammler',
              summary: 'Kleine mobile Sippen',
              detail:
                'Ohne Weizenanbau bleiben Menschen in kleinen Gruppen von 20–50 Personen mobil unterwegs.',
              accent: '#9A3412',
            },
            {
              id: 'a2',
              badge: 'Grenze',
              title: 'Kaum haltbare Vorräte',
              summary: 'Wenig Bevölkerungswachstum',
              detail:
                'Ohne Getreidespeicher lässt sich Nahrung kaum über das Jahr lagern — Gruppen bleiben dauerhaft klein.',
              accent: '#B45309',
            },
            {
              id: 'a3',
              badge: 'Folge',
              title: 'Keine Städte, keine Schrift',
              summary: 'Keine klassische Zivilisation',
              detail:
                'Ohne Überschüsse entstehen weder Großsiedlungen wie Çatalhöyük noch Metropolen wie Uruk.',
              accent: '#64748B',
            },
          ]}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — WILDCARD: Spielbarer Sippen-Simulator vor 12.000 Jahren (Option C)
 * ============================================================================ */
function Screen5TribeSimulator() {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-[#9A3412]">
          <Sparkles className="h-4 w-4" />
          Entscheidungs-Simulator: Du führst eine Sippe im Vorderen Orient (ca. 10.000 v. Chr.)
        </div>

        <DecisionTreePlaybook
          startNodeId="start"
          nodes={{
            start: {
              id: 'start',
              situation:
                'Es ist 10.000 v. Chr. im Nahen Osten. Das Klima nach der Eiszeit ist mild, und an einem Fluss wächst üppiger Wildweizen. Deine 35-köpfige Sippe fragt dich: Was tun wir?',
              detail: 'Welche Lebensweise wählst du für deine Gruppe?',
              choices: [
                {
                  label: 'Weiterziehen als Jäger & Sammler',
                  hint: 'Bewährt seit 2,6 Millionen Jahren — flexibel & frei',
                  nextNodeId: 'nomad',
                },
                {
                  label: 'Hierbleiben, Weizen aussäen & feste Hütten bauen',
                  hint: 'Das große Experiment: Neolithische Revolution!',
                  nextNodeId: 'settle',
                },
              ],
            },
            nomad: {
              id: 'nomad',
              situation:
                'Deine Sippe bleibt mobil und weicht Dürren aus — aber ihr könnt nur wenige Kinder & kaum Vorräte tragen.',
              detail:
                'Die Bevölkerung bleibt über Jahrtausende klein. Nachbarsippen, die am Fluss Getreide anbauen, wachsen zehnmal schneller und gründen feste Dörfer.',
              outcomeTone: 'neutral',
              takeaway:
                'Jäger und Sammler hatten oft abwechslungsreiche Nahrung und viel Bewegung — doch ohne Vorräte und Sesshaftigkeit entstanden weder Dörfer noch Städte.',
            },
            settle: {
              id: 'settle',
              situation:
                'Die erste Weizenernte füllt eure Vorratsgruben! Doch jetzt müsst ihr das Land das ganze Jahr bewachen.',
              detail:
                'Immer mehr Familien schließen sich an. Wie organisierst du die wachsende Siedlung?',
              choices: [
                {
                  label: 'Häuser eng aneinanderbauen & Gemeinschaft organisieren',
                  hint: 'Schutz, Vorratshaltung & erste Arbeitsteilung',
                  nextNodeId: 'civilization',
                },
                {
                  label: 'Keine Vorräte anlegen & alles sofort verbrauchen',
                  hint: 'Kurzfristig bequem, aber riskant bei Missernte',
                  nextNodeId: 'famine',
                },
              ],
            },
            famine: {
              id: 'famine',
              situation:
                'Ein trockener Sommer vernichtet die Ernte — ohne gespeicherten Weizen droht Hunger!',
              detail:
                'Genau deshalb wurden Vorratsspeicher, Bewässerung und gemeinsame Organisation überlebenswichtig für frühe Bauern.',
              outcomeTone: 'risky',
              takeaway:
                'Landwirtschaft bedeutete harte Arbeit und Abhängigkeit vom Wetter — nur mit Planung und Vorräten konnte eine Siedlung überleben.',
            },
            civilization: {
              id: 'civilization',
              situation:
                'Glückwunsch! Aus deinem kleinen Weizenlager wächst über Generationen eine blühende Großsiedlung wie Çatalhöyük — und später Metropolen wie Uruk!',
              detail:
                'Weil nicht mehr jeder nur nach Essen suchen muss, entstehen Töpfer, Baumeister, Händler, Tempel und schließlich sogar die Schrift.',
              outcomeTone: 'strong',
              takeaway:
                'Genau das ist die Neolithische Revolution: Sesshaftigkeit + Weizenanbau → Dörfer → Zivilisation → erste Städte der Menschheit!',
            },
          }}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — Çatalhöyük & Uruk: Vom ersten Dorf zur ersten Stadt (Option A)
 * ============================================================================ */
function Screen6FirstCities() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#15803D]">
              <Building2 className="h-3.5 w-3.5" />
              Erste Großsiedlung · vor ca. 9.500 Jahren
            </span>
            <h3 className="font-apple-display text-2xl text-[#1D1D1F]">
              Çatalhöyük (heutige Türkei)
            </h3>
            <p className="text-sm leading-relaxed text-[#3A3A3C]">
              <strong>Çatalhöyük</strong> in Anatolien (heutige Türkei) gilt als eine der allerersten{' '}
              <strong>Großsiedlungen der Menschheit</strong> (entstanden vor rund 9.500 Jahren).
              Tausende Menschen lebten hier in dicht aneinander gebauten Lehmhäusern — ganz ohne
              Straßen, man stieg über Leitern durch die Dächer hinein!
            </p>
          </div>
          <SmartMediaImage
            src={IMG_CATALHOYUK}
            wikiTitle="Çatalhöyük"
            wikiLang="en"
            alt="Ausgrabungsstätte Çatalhöyük in der Türkei (UNESCO-Welterbe)"
            caption="Ausgrabungen von Çatalhöyük in der heutigen Türkei — vor ~9.500 Jahren lebten hier tausende frühe Bauern."
            credit="Wikimedia Commons · UNESCO"
            aspectClass="aspect-[16/10]"
            fit="cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3E8FF] px-3 py-1 text-xs font-extrabold text-[#7C3AED]">
              <Building2 className="h-3.5 w-3.5" />
              Erste Stadt der Menschheit · ab ca. 4.000 v. Chr.
            </span>
            <h3 className="font-apple-display text-2xl text-[#1D1D1F]">
              Uruk (Mesopotamien)
            </h3>
            <p className="text-sm leading-relaxed text-[#3A3A3C]">
              <strong>Uruk</strong> in <strong>Mesopotamien</strong> (Zweistromland zwischen Euphrat
              und Tigris, heutiger Irak) entstand ab etwa <strong>4.000 v. Chr.</strong> und gilt
              als die <strong>erste echte Stadt der Menschheit</strong> — mit monumentalen Tempeln,
              Stadtmauer, Arbeitsteilung und den ersten Anfängen der Keilschrift!
            </p>
          </div>
          <SmartMediaImage
            src={IMG_URUK}
            wikiTitle="Uruk"
            wikiLang="de"
            alt="Uruk — erste Metropole der Weltgeschichte in Mesopotamien"
            caption="Uruk in Mesopotamien (ab ca. 4.000 v. Chr.): Von den ersten neolithischen Dörfern zur ersten Metropole der Weltgeschichte."
            credit="Wikimedia Commons · CC BY 4.0"
            aspectClass="aspect-[16/10]"
            fit="cover"
          />
        </div>
      </div>

      <SmartVideoPlayer
        videoId="Yocja_N5s1I"
        title="The Agricultural Revolution (Neolithische Revolution)"
        channel="CrashCourse World History #1"
        segmentLabel="Wie aus Jägern & Sammlern Bauern, Dörfer und Zivilisationen wurden"
        start={65}
        end={195}
      />
    </div>
  )
}

/* ============================================================================
 * LESSON EXPORT (6 core visual/interactive quizzes + 34 deep pool quizzes in questionBanks.ts = 40 TOTAL!)
 * ============================================================================ */
const steinzeitLesson: LessonDefinition = {
  id: 'geschichte-steinzeit-jaeger-zu-bauern',
  slug: 'steinzeit-jaeger-zu-bauern',
  categoryId: 'geschichte',
  title: 'Steinzeit: Vom Jäger und Sammler zum Bauern',
  subtitle: '2,6 Millionen Jahre von Afrika & Faustkeil bis zur Neolithischen Revolution, Çatalhöyük & Uruk',
  eraOrContext: 'vor 2,6 Mio. Jahren – ca. 4.000 v. Chr. · Ur- & Frühgeschichte',
  estimatedMinutes: 10,
  difficulty: 'Einstieg',
  xpReward: 170,
  heroMedia: {
    src: IMG_LASCAUX,
    wikiTitle: 'Höhle_von_Lascaux',
    wikiLang: 'de',
    alt: 'Steinzeitliche Höhlenmalerei von Lascaux',
    credit: 'Wikimedia Commons · Lascaux',
  },
  keyTakeaways: [
    'Die Steinzeit begann vor rund 2,6 Millionen Jahren und gliedert sich in Altsteinzeit (Paläolithikum), Mittelsteinzeit (Mesolithikum) und Jungsteinzeit (Neolithikum).',
    'Die ersten Menschen der Gattung Homo („Mensch“) stammen aus Afrika: Aus Homo erectus entstand in Europa der Neandertaler, in Afrika der Homo sapiens; in der Altsteinzeit nutzten Jäger & Sammler Faustkeil, Feuer und schufen bis zu 65.000 Jahre alte Höhlenmalerei.',
    'In der Jungsteinzeit machte die Neolithische Revolution (vor ~12.000 Jahren im Vorderen Orient, ab ~10.000 v. Chr.) aus Jägern sesshafte Weizenbauern → erste Dörfer, Großsiedlung Çatalhöyük (Türkei, vor ~9.500 J.) und erste Stadt Uruk (Mesopotamien, ab ca. 4.000 v. Chr.).',
  ],
  screens: [
    {
      id: 'steinzeit-perioden',
      title: '2,6 Millionen Jahre: Die 3 Perioden der Steinzeit',
      subtitle: 'Paläolithikum, Mesolithikum, Neolithikum — und warum der Faustkeil alles prägte',
      badge: 'Maßstab',
      component: Screen1PeriodsScale,
    },
    {
      id: 'steinzeit-out-of-africa',
      title: 'Out of Africa: Homo erectus, Neandertaler & Homo sapiens',
      subtitle: 'Wo die ersten Menschen entstanden und wie verschiedene Menschenarten parallel lebten',
      badge: 'Urzeit-Atlas',
      component: Screen2OutOfAfrica,
    },
    {
      id: 'steinzeit-fackel-hoehle',
      title: 'Feuer & Höhlenmalerei: Der Fackel-Scanner',
      subtitle: 'Leuchte mit der virtuellen Fackel in die Höhle von Lascaux (älteste Felsbilder: 65.000 Jahre)',
      badge: 'Wildcard',
      component: Screen3TorchCaveScanner,
    },
    {
      id: 'steinzeit-neolithische-revolution',
      title: 'Die Neolithische Revolution: Jäger vs. Bauern',
      subtitle: 'Wie Weizenanbau und Sesshaftigkeit vor ~12.000 Jahren die Zivilisation auslösten',
      badge: 'Transformation',
      component: Screen4NeolithicRevolution,
    },
    {
      id: 'steinzeit-sippen-simulator',
      title: 'Sippen-Simulator: Deine Entscheidung vor 12.000 Jahren',
      subtitle: 'Weiterziehen als Jäger & Sammler — oder Weizen aussäen und ein Dorf gründen?',
      badge: 'Simulator',
      component: Screen5TribeSimulator,
    },
    {
      id: 'steinzeit-erste-staedte',
      title: 'Çatalhöyük & Uruk: Vom Dorf zur ersten Stadt',
      subtitle: 'Von der Großsiedlung in der heutigen Türkei zur ersten Metropole in Mesopotamien',
      badge: 'Zivilisation',
      component: Screen6FirstCities,
    },
  ],
  quizzes: [
    {
      id: 'sz-q-catalhoyuk-map',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt:
        'Markiere auf der Karte ungefähr die Lage von Çatalhöyük (heutige Türkei) — einer der ersten Großsiedlungen der Menschheit (vor ~9.500 Jahren)!',
      hint: 'Suche im Herzen Anatoliens (Zentral-Türkei), nordwestlich von Mesopotamien.',
      target: {
        label: 'Çatalhöyük (Türkei)',
        lon: 32.828,
        lat: 37.667,
      },
      toleranceKm: 320,
      mapView: {
        center: [34, 35],
        scale: 1300,
      },
      contextPins: [
        { label: 'Uruk (Mesopotamien)', lon: 45.636, lat: 31.322, muted: true },
        { label: 'Athen', lon: 23.7275, lat: 37.9838, muted: true },
      ],
      explanation:
        'Çatalhöyük liegt in Zentralanatolien in der heutigen Türkei und entstand vor rund 9.500 Jahren als eine der ersten großen Bauernsiedlungen der Welt.',
    },
    {
      id: 'sz-q-uruk-map',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt:
        'Markiere auf der Karte die Lage von Uruk in Mesopotamien — der ersten echten Stadt der Menschheit (ab ca. 4.000 v. Chr.)!',
      hint: 'Uruk liegt im südlichen Zweistromland (heutiger Irak), südöstlich von Çatalhöyük nahe dem Persischen Golf.',
      target: {
        label: 'Uruk (Mesopotamien)',
        lon: 45.636,
        lat: 31.322,
      },
      toleranceKm: 340,
      mapView: {
        center: [38, 33],
        scale: 1200,
      },
      contextPins: [
        { label: 'Çatalhöyük (Türkei)', lon: 32.828, lat: 37.667, muted: true },
      ],
      explanation:
        'Uruk lag am Euphrat im südlichen Mesopotamien (heutiger Irak) und wuchs ab ca. 4.000 v. Chr. zur ersten richtigen Stadt der Menschheitsgeschichte.',
    },
    {
      id: 'sz-q-lascaux-hotspot',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'image-hotspot',
      prompt:
        'Tippe in der berühmten Lascaux-Höhlenmalerei auf den Kopf mit der dunklen Holzkohle-Mähne des Wildpferds!',
      hint: 'Das Wildpferd blickt nach rechts — suche seinen Kopf und die dunkle Mähne im rechten oberen Drittel.',
      image: {
        src: IMG_LASCAUX,
        wikiTitle: 'Höhle_von_Lascaux',
        wikiLang: 'de',
        alt: 'Höhlenmalerei von Lascaux (Wildpferd)',
        credit: 'Wikimedia Commons · Lascaux',
      },
      target: {
        x: 80,
        y: 30,
        radiusPct: 14,
        label: 'Kopf & Holzkohle-Mähne des Wildpferds',
      },
      explanation:
        'Steinzeitliche Künstler malten vor allem Tiere und Jagdszenen mit Naturpigmenten wie Ocker und Holzkohle — die ältesten bekannten Felsbilder sind sogar rund 65.000 Jahre alt.',
    },
    {
      id: 'sz-q-timeline-main',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'timeline-sort',
      prompt:
        'Bringe diese vier großen Meilensteine der Steinzeit in die richtige zeitliche Reihenfolge (vom ältesten zum jüngsten):',
      explanation:
        'Beginn der Steinzeit (vor 2,6 Mio. J.) → älteste Felsbilder (vor 65.000 J.) → Neolithische Revolution & erste Siedlungen (ab ~10.000 v. Chr.) → erste Stadt Uruk in Mesopotamien (ab ca. 4.000 v. Chr.).',
      items: [
        {
          id: 'begin',
          label: 'Beginn der Altsteinzeit & erste Gattung Homo in Afrika',
          sublabel: 'Steinwerkzeuge (Faustkeil) & Jäger und Sammler',
          revealLabel: 'vor ca. 2,6 Mio. Jahren',
          order: 0,
        },
        {
          id: 'caveart',
          label: 'Älteste bekannte Felsbilder & Höhlenmalerei',
          sublabel: 'Vor allem Tiere und Jagdszenen',
          revealLabel: 'vor ca. 65.000 Jahren',
          order: 1,
        },
        {
          id: 'neolithic',
          label: 'Neolithische Revolution im Vorderen Orient',
          sublabel: 'Weizenanbau, Sesshaftwerdung & erste Dörfer',
          revealLabel: 'vor ~12.000 J. (ab ~10.000 v. Chr.)',
          order: 2,
        },
        {
          id: 'uruk',
          label: 'Uruk entsteht als erste Stadt der Menschheit',
          sublabel: 'Mesopotamien (Zweistromland)',
          revealLabel: 'ab ca. 4.000 v. Chr.',
          order: 3,
        },
      ],
    },
    {
      id: 'sz-q-connect-periods',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'visual-connect',
      prompt:
        'Verknüpfe die zentralen Fachbegriffe und Orte der Steinzeit mit ihrer jeweiligen Bedeutung:',
      explanation:
        'Paläolithikum = Altsteinzeit (Jäger, Faustkeil, Feuer), Neolithikum = Jungsteinzeit (Sesshaftwerdung), Çatalhöyük = frühe Großsiedlung in der Türkei, Uruk = erste Stadt in Mesopotamien.',
      leftColumnTitle: 'Begriff / Ort',
      rightColumnTitle: 'Bedeutung',
      pairs: [
        {
          id: 'palaeo',
          left: 'Paläolithikum',
          leftSub: 'Altsteinzeit',
          right: 'Jäger & Sammler, Faustkeil & Feuer',
          rightSub: 'Längste Periode ab 2,6 Mio. Jahren',
        },
        {
          id: 'neo',
          left: 'Neolithikum',
          leftSub: 'Jungsteinzeit',
          right: 'Neolithische Revolution & Bauern',
          rightSub: 'Sesshaftwerdung & Weizenanbau',
        },
        {
          id: 'catal',
          left: 'Çatalhöyük',
          leftSub: 'Heutige Türkei',
          right: 'Eine der ersten Großsiedlungen',
          rightSub: 'Entstand vor etwa 9.500 Jahren',
        },
        {
          id: 'uruk',
          left: 'Uruk',
          leftSub: 'Mesopotamien',
          right: 'Erste Stadt der Menschheit',
          rightSub: 'Entstand ab ca. 4.000 v. Chr.',
        },
      ],
    },
    {
      id: 'sz-q-slider-caveart',
      lessonId: 'geschichte-steinzeit-jaeger-zu-bauern',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt:
        'Wie alt sind laut deinen Steinzeit-Notizen die ältesten bekannten Felsbilder / Höhlenmalereien der Menschheit?',
      hint: 'Deutlich älter als die Neolithische Revolution (12.000 Jahre), aber viel jünger als der Beginn der Steinzeit.',
      min: 10000,
      max: 120000,
      step: 5000,
      unit: 'Jahre',
      targetValue: 65000,
      tolerance: 10000,
      explanation:
        'Die ältesten bekannten Felsbilder sind rund 65.000 Jahre alt — dargestellt wurden vor allem Tiere und Jagdszenen.',
    },
  ],
}

export default steinzeitLesson
