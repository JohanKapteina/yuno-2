import { AnimatePresence, motion } from 'framer-motion'
import { Eye, Layers, Palette, Sparkles, Sun, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import { RealGeoMap } from '../../components/geo/RealGeoMap'
import type { GeoMarker, GeoRoute } from '../../components/geo/RealGeoMap'
import { SmartMediaImage } from '../../components/media/SmartMediaImage'
import { SmartVideoPlayer } from '../../components/media/SmartVideoPlayer'
import { BeforeAfterCompare, ConceptNetworkGraph } from '../../components/visuals'
import type { LessonDefinition } from '../../types/yuno'

const IMG_MONET_PORTRAIT =
  'https://upload.wikimedia.org/wikipedia/commons/a/a4/Claude_Monet_1899_Nadar_crop.jpg'
const IMG_IMPRESSION_SUNRISE =
  'https://upload.wikimedia.org/wikipedia/commons/5/54/Claude_Monet%2C_Impression%2C_soleil_levant.jpg'
const IMG_GRAINSTACKS_SUNSET =
  'https://upload.wikimedia.org/wikipedia/commons/f/fb/Monet_grainstacks-at-giverny-sunset_W1213.jpg'
const IMG_ROUEN_MORNING =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Claude_Monet_-_The_Portal_of_Rouen_Cathedral_in_Morning_Light_%281894%29_-_Getty_Center_2001.33.jpg/960px-Claude_Monet_-_The_Portal_of_Rouen_Cathedral_in_Morning_Light_%281894%29_-_Getty_Center_2001.33.jpg'
const IMG_ROUEN_SUNLIGHT =
  'https://upload.wikimedia.org/wikipedia/commons/3/30/RouenCathedral_Monet_1894.jpg'
const IMG_ROUEN_SUNSET =
  'https://upload.wikimedia.org/wikipedia/commons/8/8c/Claude_Monet_-_The_Rouen_Cathedral_at_Sunset_-_Pushkin_museum.jpg'
const IMG_GIVERNY_POND =
  'https://upload.wikimedia.org/wikipedia/commons/1/10/Giverny_nympheas.jpg'
const IMG_WATER_LILIES_MOMA =
  'https://upload.wikimedia.org/wikipedia/commons/4/4b/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg'

/* ============================================================================
 * SCREEN 1 — Frankreich-Atlas: Paris, Le Havre, Rouen & Giverny
 * ============================================================================ */
const MONET_STATIONS = [
  {
    id: 'paris',
    year: '1840 & 1860er',
    label: 'Paris',
    lon: 2.3522,
    lat: 48.8566,
    color: '#0071E3',
    headline: 'Geburt (1840) & Aufbruch mit Künstlerfreunden',
    detail:
      'Claude Monet wurde 1840 in Paris geboren. Später traf er hier andere junge Maler, die die Malerei komplett neu denken wollten: Raus aus dem dunklen Atelier, hinein in das echte Tageslicht — die Geburtsstunde des Impressionismus.',
  },
  {
    id: 'le-havre',
    year: 'Jugend & 1872',
    label: 'Le Havre',
    lon: 0.1079,
    lat: 49.4944,
    color: '#EA580C',
    headline: 'Karikaturen am Meer & „Impression, Sonnenaufgang“',
    detail:
      'Monet wuchs in der normannischen Hafenstadt Le Havre auf und verdiente sich als Jugendlicher mit scharfen Karikaturen sein erstes Geld. 1872 malte er hier am Hafen „Impression, Sonnenaufgang“ — das Bild, das einer ganzen Epoche ihren Namen gab.',
  },
  {
    id: 'rouen',
    year: '1892–1894',
    label: 'Rouen',
    lon: 1.0993,
    lat: 49.4432,
    color: '#7C3AED',
    headline: 'Kathedrale von Rouen — Malen in Licht-Serien',
    detail:
      'In Rouen malte Monet immer wieder dieselbe gotische Kathedralen-Fassade zu verschiedenen Tageszeiten: Morgennebel, greller Mittag, glühende Dämmerung. Nicht der Stein war sein Motiv — sondern das flüchtige Licht dazwischen.',
  },
  {
    id: 'giverny',
    year: '1883–1926',
    label: 'Giverny',
    lon: 1.533,
    lat: 49.076,
    color: '#15803D',
    headline: 'Seerosen-Garten, Japanische Brücke & letzte Heimat (1926)',
    detail:
      'In Giverny legte Monet seinen weltberühmten Garten mit Seerosenteich und japanischer Brücke an. Hier malte er die Getreideschober und seine gigantischen, fast abstrakten Seerosenbilder — und starb hier 1926.',
  },
] as const

function Screen1Atlas() {
  const [activeId, setActiveId] = useState<string>('le-havre')
  const activeIdx = MONET_STATIONS.findIndex((s) => s.id === activeId)
  const active = MONET_STATIONS[activeIdx] ?? MONET_STATIONS[0]

  const markers: GeoMarker[] = MONET_STATIONS.map((s) => ({
    id: s.id,
    label: s.label,
    sublabel: s.year,
    lon: s.lon,
    lat: s.lat,
    color: s.color,
    active: s.id === activeId,
    pulse: s.id === activeId,
  }))

  const routes: GeoRoute[] = [
    {
      id: 'seine-route',
      points: MONET_STATIONS.map((s) => [s.lon, s.lat]),
      color: '#0071E3',
      progress: (activeIdx + 1) / MONET_STATIONS.length,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {MONET_STATIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  activeId === s.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-white text-[#515154] ring-1 ring-black/[0.08] hover:bg-[#EFEFF4]'
                }`}
              >
                {s.label} · {s.year}
              </button>
            ))}
          </div>

          <RealGeoMap
            center={[1.35, 49.18]}
            scale={7800}
            markers={markers}
            routes={routes}
            onMarkerClick={(m) => setActiveId(m.id)}
            caption="Entlang der Seine: Von Paris über Le Havre und Rouen bis nach Giverny — alle Stationen von Claude Monet (klickbar)."
          />
        </div>

        <div className="flex flex-col justify-between gap-4">
          <SmartMediaImage
            src={IMG_MONET_PORTRAIT}
            wikiTitle="Claude_Monet"
            wikiLang="de"
            alt="Claude Monet (Fotografie von Nadar, 1899)"
            caption="Claude Monet (1840–1926), Mitbegründer des Impressionismus."
            credit="Wikimedia · Nadar 1899"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-black/[0.07] bg-white p-5 shadow-xs"
          >
            <span
              style={{ color: active.color }}
              className="font-mono text-[11px] font-extrabold uppercase"
            >
              {active.label} · {active.year}
            </span>
            <h3 className="mt-1 font-apple-display text-lg text-[#1D1D1F]">{active.headline}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3A3A3C]">{active.detail}</p>
          </motion.div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#F5F5F7] p-4">
          <div className="text-[11px] font-extrabold tracking-wide text-[#0071E3] uppercase">
            „Impression“ = Eindruck
          </div>
          <p className="mt-1 text-xs leading-relaxed font-medium text-[#3A3A3C]">
            Monet wollte kein starres Foto malen, sondern den flüchtigen{' '}
            <strong>Eindruck eines Augenblicks</strong> einfangen.
          </p>
        </div>
        <div className="rounded-2xl bg-[#F5F5F7] p-4">
          <div className="text-[11px] font-extrabold tracking-wide text-[#EA580C] uppercase">
            Raus ins Freie (Pleinair)
          </div>
          <p className="mt-1 text-xs leading-relaxed font-medium text-[#3A3A3C]">
            Bruch mit der klassischen Atelier-Malerei: Staffelei direkt an den Hafen, ins Feld und
            an den Teich tragen.
          </p>
        </div>
        <div className="rounded-2xl bg-[#F5F5F7] p-4">
          <div className="text-[11px] font-extrabold tracking-wide text-[#15803D] uppercase">
            Vom Spott zur Revolution
          </div>
          <p className="mt-1 text-xs leading-relaxed font-medium text-[#3A3A3C]">
            Kritiker benutzten das Wort <strong>„Impressionist“</strong> zuerst als Beleidigung —
            heute ist es eine der berühmtesten Epochen der Kunst.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — „Impression, Sonnenaufgang“: Nah-vs.-Fern-Labor & Atelier-Bruch
 * ============================================================================ */
const SUNRISE_HOTSPOTS = [
  {
    id: 'sun',
    x: 61.3,
    y: 31.0,
    title: 'Die leuchtend orange Sonne (x=61 %, y=31 %)',
    detail:
      'Obwohl die Sonne knallorange leuchtet, hat sie in Schwarz-Weiß fast dieselbe Helligkeit wie der blau-graue Himmel! Genau dieser reine Farbkontrast lässt sie für unser Auge flimmern und schweben.',
  },
  {
    id: 'reflection',
    x: 61.0,
    y: 65.0,
    title: 'Flüchtige Pinselstriche auf dem Wasser',
    detail:
      'Keine glatt gemalten Wellen, sondern schnelle, dicke horizontale Farbtupfer. Aus 30 cm Abstand wirken sie wie unfertige Striche — erst aus der Entfernung entsteht glitzerndes Hafenwasser.',
  },
  {
    id: 'cranes',
    x: 28.0,
    y: 44.0,
    title: 'Schornsteine & Hafen-Silhouetten (Le Havre)',
    detail:
      'Rauchende Dampfschiffe und Kräne lösen sich im blaugrauen Morgennebel auf. Kritiker verspotteten das Werk 1874 als „unfertige Tapete“ und erfanden das Spottwort „Impressionisten“.',
  },
] as const

function Screen2ImpressionLab() {
  const [distanceCm, setDistanceCm] = useState<number>(320)
  const [selectedSpotId, setSelectedSpotId] = useState<string>('sun')

  const activeSpot = SUNRISE_HOTSPOTS.find((s) => s.id === selectedSpotId) ?? SUNRISE_HOTSPOTS[0]

  // Close distance (30 cm) -> zoomed into raw brush strokes around sun/reflection; far (400 cm) -> full crisp impression
  const closeness = Math.max(0, Math.min(1, (400 - distanceCm) / 370))
  const zoomFactor = 1 + closeness * 1.95

  return (
    <div className="space-y-6">
      {/* Interactive Nah-vs.-Fern Brushstroke Distance Lab */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#EA580C]">
              <ZoomIn className="h-4 w-4" />
              Nah-vs.-Fern-Labor · „Impression, Sonnenaufgang“ (1872)
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Bewege den Abstands-Regler — erlebe, wie aus groben Pinselstrichen erst aus der Ferne
              ein ganzes Bild entsteht!
            </p>
          </div>
          <span className="rounded-full bg-[#FFF3E6] px-3 py-1 font-mono text-xs font-extrabold text-[#C2410C]">
            Abstand: {distanceCm >= 100 ? `${(distanceCm / 100).toFixed(1)} m` : `${distanceCm} cm`}
          </span>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={30}
            max={400}
            step={10}
            value={distanceCm}
            onChange={(e) => setDistanceCm(Number(e.target.value))}
            style={{ ['--slider-accent' as string]: '#EA580C' }}
            className="yuno-slider w-full"
          />
          <div className="mt-1 flex justify-between text-[11px] font-bold text-[#86868B]">
            <button type="button" onClick={() => setDistanceCm(30)} className="hover:text-[#1D1D1F]">
              30 cm · Pure Pinselstriche
            </button>
            <button type="button" onClick={() => setDistanceCm(180)} className="hover:text-[#1D1D1F]">
              1,8 m · Übergang
            </button>
            <button type="button" onClick={() => setDistanceCm(400)} className="hover:text-[#1D1D1F]">
              4,0 m · Gesamteindruck
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F2F2F7]">
            <div
              className="relative aspect-[1600/1245] w-full overflow-hidden transition-transform duration-300 ease-out"
              style={{
                transform: `scale(${zoomFactor})`,
                transformOrigin: '61% 45%',
              }}
            >
              <img
                src={IMG_IMPRESSION_SUNRISE}
                alt="Claude Monet: Impression, Sonnenaufgang (1872)"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              {distanceCm >= 240 &&
                SUNRISE_HOTSPOTS.map((spot) => {
                  const isSel = spot.id === selectedSpotId
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedSpotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition ${
                        isSel
                          ? 'h-7 w-7 scale-110 bg-[#EA580C]'
                          : 'h-5 w-5 bg-[#1D1D1F]/80 hover:scale-110 hover:bg-[#EA580C]'
                      }`}
                      title={spot.title}
                    />
                  )
                })}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3">
            <div className="rounded-2xl bg-[#FFF7ED] p-4 ring-1 ring-[#FED7AA]">
              <div className="text-[11px] font-extrabold text-[#C2410C] uppercase">
                {distanceCm < 120
                  ? 'Nahaufnahme: Reine Farbflecken'
                  : distanceCm < 240
                    ? 'Mittlere Distanz: Das Auge mischt mit'
                    : 'Galerie-Abstand: Der Eindruck entsteht!'}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#7C2D12]">
                {distanceCm < 120
                  ? 'Aus dieser Nähe siehst du schnelle, ungemischte Striche nebeneinander — genau das schockierte die Kritiker 1874.'
                  : distanceCm < 240
                    ? 'Dein Gehirn beginnt, die getrennten Farbtupfer optisch zu verschmelzen — Wasser und Morgendunst erwachen.'
                    : 'Aus der Ferne fügen sich die Pinselstriche zu einem flirrenden Sonnenaufgang zusammen — klicke die Marker im Bild an!'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.07] bg-[#FAFAFC] p-4">
              <div className="flex flex-wrap gap-1.5">
                {SUNRISE_HOTSPOTS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setDistanceCm(360)
                      setSelectedSpotId(s.id)
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      selectedSpotId === s.id
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-white text-[#515154] ring-1 ring-black/[0.08]'
                    }`}
                  >
                    {s.id === 'sun' ? 'Sonne' : s.id === 'reflection' ? 'Wasser-Striche' : 'Hafen-Nebel'}
                  </button>
                ))}
              </div>
              <h4 className="mt-2.5 text-sm font-extrabold text-[#1D1D1F]">{activeSpot.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#3A3A3C]">{activeSpot.detail}</p>
            </div>
          </div>
        </div>
      </div>

      {/* BeforeAfterCompare: Klassisches Atelier vs. Impressionismus */}
      <BeforeAfterCompare
        sliderLabel="Der Bruch mit der Tradition"
        left={{
          title: 'Klassische Atelier-Malerei',
          badge: 'Vor Monet · Perfektion & Studio',
          accent: '#64748B',
          summary:
            'Glatte Übergänge, feste Konturen und wochenlange Arbeit drinnen im kontrollierten Atelierlicht.',
          bullets: [
            'Motive nach strengen Akademie-Regeln konstruiert',
            'Kaum sichtbare Pinselstriche — polierte Oberfläche',
            'Ziel: zeitlose, fast fotografisch genaue Abbildung',
          ],
          metrics: [
            { label: 'Licht-Spontanität', value: 22 },
            { label: 'Sichtbare Pinselstriche', value: 15 },
          ],
        }}
        right={{
          title: 'Impressionismus (Monet)',
          badge: 'Ab 1872 · Im Freien & flüchtig',
          accent: '#EA580C',
          summary:
            'Direkt in der Natur gemalt — schnell, lichtdurchflutet und mit offenen Pinselstrichen.',
          bullets: [
            'Malt den vergänglichen Augenblick, nicht das starre Objekt',
            'Reine Farbtöne nebeneinander → mischen sich erst aus der Ferne',
            'Spottwort „Impressionist“ wird zum Ehrennamen der Moderne',
          ],
          metrics: [
            { label: 'Licht-Spontanität', value: 98 },
            { label: 'Sichtbare Pinselstriche', value: 95 },
          ],
        }}
      />
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — Monets Licht-Serien: Kathedrale von Rouen & Getreideschober
 * ============================================================================ */
const ROUEN_TIMES = [
  {
    id: 'morning',
    label: 'Morgennebel',
    time: '07:30 Uhr',
    img: IMG_ROUEN_MORNING,
    wikiTitle: 'Kathedrale_von_Rouen_(Monet)',
    wikiLang: 'de' as const,
    palette: ['#93A8C3', '#C9CDD4', '#6E7F99', '#D6B898'],
    note: 'Kühles Blau-Violett und silbriger Nebel lassen den schweren gotischen Stein fast schwerelos erscheinen.',
  },
  {
    id: 'noon',
    label: 'Volle Mittagssonne',
    time: '13:00 Uhr',
    img: IMG_ROUEN_SUNLIGHT,
    wikiTitle: 'Rouen_Cathedral_(Monet_series)',
    wikiLang: 'en' as const,
    palette: ['#E8D6B3', '#C8A575', '#5C7AA3', '#F5EFE2'],
    note: 'Grelles Sonnenlicht überflutet die Fassade in warmem Ocker, Cremeweiß und tiefblauen Schlagschatten.',
  },
  {
    id: 'sunset',
    label: 'Sonnenuntergang',
    time: '18:45 Uhr',
    img: IMG_ROUEN_SUNSET,
    wikiTitle: 'Rouen_Cathedral_(Monet_series)',
    wikiLang: 'en' as const,
    palette: ['#D97A4A', '#9A5B6B', '#4B5578', '#F2C078'],
    note: 'Die exakt gleiche Steinfassade glüht plötzlich in Orange, Rosa und tiefem Abendviolett!',
  },
] as const

function Screen3LightSeries() {
  const [timeIdx, setTimeIdx] = useState<number>(0)
  const activeTime = ROUEN_TIMES[timeIdx] ?? ROUEN_TIMES[0]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#7C3AED]">
              <Sun className="h-4 w-4" />
              Kathedrale-von-Rouen-Licht-Slider (1892–1894)
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Dasselbe Motiv, dreimal echtes Licht: Schiebe die Tageszeit von Morgennebel bis
              Dämmerung!
            </p>
          </div>
          <span className="rounded-full bg-[#F3E8FF] px-3 py-1 font-mono text-xs font-extrabold text-[#7C3AED]">
            {activeTime.label} · {activeTime.time}
          </span>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={timeIdx}
            onChange={(e) => setTimeIdx(Number(e.target.value))}
            style={{ ['--slider-accent' as string]: '#7C3AED' }}
            className="yuno-slider w-full"
          />
          <div className="mt-1.5 grid grid-cols-3 text-xs font-bold">
            {ROUEN_TIMES.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTimeIdx(i)}
                className={`text-center transition ${
                  timeIdx === i ? 'text-[#7C3AED]' : 'text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-5 md:grid-cols-[0.95fr_1.05fr] md:items-center">
          <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F2F2F7]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeTime.id}
                src={activeTime.img}
                alt={`Kathedrale von Rouen — ${activeTime.label}`}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.2, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2 }}
                transition={{ duration: 0.35 }}
                className="mx-auto max-h-[380px] w-full object-contain"
              />
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <blockquote className="rounded-2xl border-l-4 border-[#7C3AED] bg-[#FAF5FF] p-4 text-sm leading-relaxed font-bold text-[#3B0764]">
              „Ich will malen, was zwischen mir und dem Motiv passiert.“
              <span className="mt-1 block text-xs font-semibold text-[#6B21A8]">
                — Claude Monet über seine Licht-Serien
              </span>
            </blockquote>

            <div>
              <p className="text-[11px] font-extrabold tracking-wide text-[#86868B] uppercase">
                Dominante Licht-Palette ({activeTime.label})
              </p>
              <div className="mt-2 flex gap-2">
                {activeTime.palette.map((hex) => (
                  <div
                    key={hex}
                    className="flex flex-1 flex-col items-center gap-1 rounded-xl bg-[#FAFAFC] p-2 ring-1 ring-black/[0.06]"
                  >
                    <span
                      style={{ backgroundColor: hex }}
                      className="h-7 w-full rounded-lg shadow-inner"
                    />
                    <span className="font-mono text-[10px] font-bold text-[#515154]">{hex}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#3A3A3C]">{activeTime.note}</p>
          </div>
        </div>
      </div>

      {/* Grainstacks at Giverny Sunset + Smarthistory Video */}
      <div className="grid gap-5 lg:grid-cols-2">
        <SmartMediaImage
          src={IMG_GRAINSTACKS_SUNSET}
          wikiTitle="Haystacks_(Monet_series)"
          wikiLang="en"
          alt="Claude Monet: Getreideschober in Giverny bei Sonnenuntergang (1890/91)"
          caption="Getreideschober in Giverny bei Sonnenuntergang — genau wie bei der Kathedrale malte Monet einfache Heuhaufen zu allen Jahres- und Tageszeiten."
          credit="Wikimedia · Monet W1213"
          aspectClass="aspect-[16/11]"
          fit="contain"
        />

        <SmartVideoPlayer
          videoId="DWHJx0kFQCo"
          title="Monets Kathedrale-von-Rouen-Serie"
          channel="Smarthistory"
          segmentLabel="Warum malte Monet über 30 Bilder derselben Fassade?"
          start={12}
          end={115}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Giverny, Teich & der „Horizont-Auflöser“ (Perspektive → Abstraktion)
 * ============================================================================ */
const HORIZON_STAGES = [
  {
    step: 0,
    title: '1 · Klassischer Blick mit Horizont',
    badge: 'Raumtiefe & Perspektive',
    caption: 'Traditionelle Landschaften haben einen klaren Horizont: oben Himmel, unten Erde/Wasser.',
    desc: 'In Giverny legte Monet zunächst seinen Garten mit Teich und japanischer Brücke an — ein reales Stück Natur, das er jeden Tag beobachtete.',
  },
  {
    step: 1,
    title: '2 · Blick ins Wasser (Spiegelung)',
    badge: 'Himmel & Erde verschmelzen',
    caption: 'Wolken spiegeln sich direkt zwischen den Seerosen — oben und unten beginnen sich aufzulösen.',
    desc: 'Monet kippte den Blickwinkel steil nach unten direkt auf die Wasseroberfläche. Plötzlich liegt der Himmel im Teich — ohne sichtbares Ufer.',
  },
  {
    step: 2,
    title: '3 · Reine Seerosen — keine Perspektive mehr!',
    badge: 'Vorläufer der abstrakten Kunst',
    caption: 'Nur noch Farbe, Fläche und Spiegelung: Der direkte Weg zur modernen Abstraktion.',
    desc: 'In den großen Seerosenbildern verschwindet der Horizont komplett. Der Betrachter taucht in ein schwebendes Feld aus Licht, Farbe und Bewegung ein.',
  },
] as const

function Screen4GivernyHorizon() {
  const [stage, setStage] = useState<number>(2)
  const active = HORIZON_STAGES[stage] ?? HORIZON_STAGES[2]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D]">
              <Layers className="h-4 w-4" />
              Der Horizont-Auflöser: Von Giverny zur abstrakten Kunst
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Schiebe den Regler von der klassischen Landschaft bis zur vollkommenen Auflösung der
              Perspektive.
            </p>
          </div>
          <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#15803D]">
            {active.badge}
          </span>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={stage}
            onChange={(e) => setStage(Number(e.target.value))}
            style={{ ['--slider-accent' as string]: '#15803D' }}
            className="yuno-slider w-full"
          />
          <div className="mt-1.5 grid grid-cols-3 text-[11px] font-bold">
            {HORIZON_STAGES.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setStage(s.step)}
                className={`text-center ${
                  stage === s.step ? 'text-[#15803D]' : 'text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                Stufe {s.step + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <SmartMediaImage
            src={stage === 0 ? IMG_GIVERNY_POND : IMG_WATER_LILIES_MOMA}
            wikiTitle={stage === 0 ? 'Giverny' : 'Water_Lilies_(Monet_series)'}
            wikiLang="en"
            alt={stage === 0 ? 'Monets Seerosenteich in Giverny' : 'Claude Monet: Seerosen (Nymphéas)'}
            caption={active.caption}
            credit="Wikimedia Commons"
            aspectClass="aspect-[16/10]"
            fit={stage === 2 ? 'cover' : 'contain'}
          />

          <motion.div
            key={active.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-2xl bg-[#F0FDF4] p-5 ring-1 ring-[#BBF7D0]"
          >
            <div>
              <h3 className="font-apple-display text-lg text-[#14532D]">{active.title}</h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-[#166534]">
                {active.desc}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-[#6E6E73]">Perspektive</div>
                <div className="mt-0.5 font-mono text-sm font-black text-[#14532D]">
                  {stage === 0 ? '100 %' : stage === 1 ? '40 %' : '0 %'}
                </div>
              </div>
              <div className="rounded-xl bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-[#6E6E73]">Farbe &amp; Fläche</div>
                <div className="mt-0.5 font-mono text-sm font-black text-[#15803D]">
                  {stage === 0 ? '45 %' : stage === 1 ? '78 %' : '100 %'}
                </div>
              </div>
              <div className="rounded-xl bg-white/85 p-2.5">
                <div className="text-[10px] font-bold text-[#6E6E73]">Abstraktion</div>
                <div className="mt-0.5 font-mono text-sm font-black text-[#0071E3]">
                  {stage === 0 ? '15 %' : stage === 1 ? '62 %' : '95 %'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — WILDCARD: „Durch Monets Augen“ — Grauer-Star-Simulator (1900 → 1922)
 * ============================================================================ */
function Screen5CataractSimulator() {
  const [cataractPct, setCataractPct] = useState<number>(65)

  // Optically faithful cataract simulation: yellowing lens absorbs blue light, reduces sharpness, shifts palette warm/amber
  const sepia = (cataractPct / 100) * 0.78
  const saturate = 1 + (cataractPct / 100) * 0.45
  const hueRotate = -(cataractPct / 100) * 18
  const blurPx = (cataractPct / 100) * 2.2
  const brightness = 1 - (cataractPct / 100) * 0.14

  const phaseLabel =
    cataractPct < 25
      ? 'Um 1900 · Klares Sehen (Blau & Grün strahlen)'
      : cataractPct < 70
        ? 'Um 1916 · Beginnender Grauer Star (Blau verblasst, Gelb dominiert)'
        : '1920–1922 · Starker Grauer Star (Fast abstrakt, warm & traumhaft)'

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
              <Eye className="h-4 w-4" />
              Wildcard-Labor: Durch Monets Augen (Grauer Star)
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              In seinen letzten Jahren litt Monet an grauem Star (Katarakt). Schiebe den Regler und
              erlebe, wie die getrübte Augenlinse Blau schluckte und seine Farbpalette veränderte!
            </p>
          </div>
          <span className="rounded-full bg-[#FEF3C7] px-3 py-1 font-mono text-xs font-extrabold text-[#B45309]">
            Trübung: {cataractPct} %
          </span>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={cataractPct}
            onChange={(e) => setCataractPct(Number(e.target.value))}
            style={{ ['--slider-accent' as string]: '#D97706' }}
            className="yuno-slider w-full"
          />
          <div className="mt-1 flex justify-between text-[11px] font-bold text-[#86868B]">
            <button type="button" onClick={() => setCataractPct(0)} className="hover:text-[#1D1D1F]">
              0 % · Klares Auge (1899)
            </button>
            <button type="button" onClick={() => setCataractPct(55)} className="hover:text-[#1D1D1F]">
              55 % · Gelbstich (1916)
            </button>
            <button type="button" onClick={() => setCataractPct(100)} className="hover:text-[#1D1D1F]">
              100 % · Starker Grauer Star (1922)
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
          <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F2F2F7]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={IMG_GIVERNY_POND}
                alt="Monets Seerosenteich durch die Augen eines Grauer-Star-Patienten"
                referrerPolicy="no-referrer"
                style={{
                  filter: `sepia(${sepia.toFixed(2)}) saturate(${saturate.toFixed(2)}) hue-rotate(${hueRotate.toFixed(1)}deg) blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})`,
                  transition: 'filter 180ms ease-out',
                }}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-3 bottom-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                {phaseLabel}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl bg-[#FFFBEB] p-4 ring-1 ring-[#FDE68A]">
            <div className="space-y-2">
              <h4 className="text-sm font-extrabold text-[#78350F]">
                Trotzdem auf riesigen Leinwänden weitergemalt!
              </h4>
              <p className="text-xs leading-relaxed font-medium text-[#92400E]">
                Der graue Star trübte Monets Linse gelblich-braun: Er konnte kühle Blautöne kaum
                noch erkennen und sah die Welt wie durch bernsteinfarbenes Glas.
              </p>
              <p className="text-xs leading-relaxed font-medium text-[#92400E]">
                Doch Monet gab niemals auf: Er las die Farbnamen direkt von den Tuben ab und schuf
                auf gigantischen Leinwänden <strong>traumhafte, fast abstrakte Seerosen</strong>!
              </p>
            </div>

            <div className="rounded-xl bg-white/90 p-3 text-xs font-bold text-[#78350F]">
              <Palette className="mb-1 h-4 w-4 text-[#D97706]" />
              Blau-Wahrnehmung im Auge:{' '}
              <span className="font-mono text-[#B45309]">{Math.max(8, 100 - cataractPct)} %</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — Vermächtnis (1926) & Einfluss auf Rothko, Pollock & Richter
 * ============================================================================ */
function Screen6Legacy() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-[#0071E3]">
          <Sparkles className="h-4 w-4" />
          Vom Seerosenteich zur Kunst des 20. &amp; 21. Jahrhunderts
        </div>
        <ConceptNetworkGraph
          nodes={[
            {
              id: 'monet',
              label: 'Claude Monet',
              sublabel: '1840–1926 · Giverny',
              accent: '#0071E3',
              description:
                'Mitbegründer des Impressionismus. Löste in seinen späten Seerosenbildern die Perspektive komplett auf — starb 1926 in Giverny, wo er auch begraben liegt.',
            },
            {
              id: 'rothko',
              label: 'Mark Rothko',
              sublabel: 'Farbfeldmalerei',
              accent: '#EA580C',
              description:
                'Übernahm Monets Idee riesiger, leuchtender Farbflächen, in denen der Betrachter emotional versinken kann.',
            },
            {
              id: 'pollock',
              label: 'Jackson Pollock',
              sublabel: 'Abstrakter Expressionismus',
              accent: '#7C3AED',
              description:
                'Monets späte Seerosen ohne Zentrum und ohne Horizont gelten als direkter Vorläufer von Pollocks „All-Over“-Gemälden.',
            },
            {
              id: 'richter',
              label: 'Gerhard Richter',
              sublabel: 'Zeitgenössische Kunst',
              accent: '#15803D',
              description:
                'Arbeitet wie Monet an der Grenze zwischen sichtbarem Eindruck, Unschärfe, Lichtstimmung und reiner Abstraktion.',
            },
            {
              id: 'impressionism',
              label: 'Impressionismus',
              sublabel: 'Ab 1872 · Pleinair',
              accent: '#0284C7',
              description:
                'Aus dem Spottwort der Kritiker wurde die wohl beliebteste Kunstbewegung der Welt: raus ins Freie, Licht & Moment einfangen.',
            },
          ]}
          edges={[
            { from: 'monet', to: 'rothko', label: 'Farbflächen', kind: 'influence' },
            { from: 'monet', to: 'pollock', label: 'All-Over', kind: 'influence' },
            { from: 'monet', to: 'richter', label: 'Licht & Abstraktion', kind: 'influence' },
            { from: 'monet', to: 'impressionism', label: 'Begründer', kind: 'synergy' },
          ]}
        />
      </div>

      <SmartVideoPlayer
        videoId="6fHorNn2zqQ"
        title="Monets riesige Seerosen im Musée de l’Orangerie"
        channel="Smarthistory"
        segmentLabel="Wie die monumentalen Seerosen den ganzen Raum umschließen"
        start={15}
        end={120}
      />
    </div>
  )
}

/* ============================================================================
 * LESSON EXPORT
 * ============================================================================ */
const claudeMonetLesson: LessonDefinition = {
  id: 'claude-monet',
  slug: 'claude-monet',
  categoryId: 'kunst',
  title: 'Claude Monet',
  subtitle: 'Vom Spottwort „Impressionist“ zu Licht-Serien, Seerosen & abstrakter Moderne',
  eraOrContext: '1840–1926 · Impressionismus · Frankreich',
  estimatedMinutes: 8,
  difficulty: 'Vertiefung',
  xpReward: 160,
  heroMedia: {
    src: IMG_IMPRESSION_SUNRISE,
    wikiTitle: 'Impression,_Sonnenaufgang',
    wikiLang: 'de',
    alt: 'Claude Monet: Impression, Sonnenaufgang (1872)',
    credit: 'Wikimedia Commons · Musée Marmottan Monet',
  },
  keyTakeaways: [
    'Claude Monet (1840–1926) brach mit der Atelier-Malerei, ging hinaus ins Freie und begründete den Impressionismus — benannt nach „Impression, Sonnenaufgang“ (1872).',
    'Seine flüchtigen Pinselstriche ergeben erst aus der Ferne ein Bild; in Licht-Serien (Kathedrale von Rouen, Getreideschober) malte er das Licht zwischen sich und dem Motiv.',
    'In Giverny lösten seine Seerosen die Perspektive auf (nur Farbe, Fläche, Spiegelung) — trotz grauem Star schuf er riesige, fast abstrakte Werke und prägte Rothko, Pollock & Richter.',
  ],
  screens: [
    {
      id: 'monet-atlas',
      title: 'Vom Karikaturisten zum Licht-Revolutionär',
      subtitle: 'Paris (1840), Le Havre, Rouen und Giverny entlang der Seine',
      badge: 'Atlas',
      component: Screen1Atlas,
    },
    {
      id: 'monet-impression',
      title: '„Impression, Sonnenaufgang“ & das Nah-Fern-Prinzip',
      subtitle: 'Warum Kritiker spotteten — und erst die Distanz das Bild zusammensetzt',
      badge: 'Labor',
      component: Screen2ImpressionLab,
    },
    {
      id: 'monet-series',
      title: 'Monets Licht-Serien: Kathedrale von Rouen & Heuhaufen',
      subtitle: 'Dasselbe Motiv bei Morgennebel, Mittagssonne und Sonnenuntergang',
      badge: 'Licht-Slider',
      component: Screen3LightSeries,
    },
    {
      id: 'monet-giverny',
      title: 'Giverny & der Horizont-Auflöser',
      subtitle: 'Wie Seerosen ohne Perspektive zum Vorläufer der abstrakten Kunst wurden',
      badge: 'Abstraktion',
      component: Screen4GivernyHorizon,
    },
    {
      id: 'monet-cataract',
      title: 'Durch Monets Augen: Grauer Star im Alter',
      subtitle: 'Wie die getrübte Augenlinse seine späten, traumhaften Farben veränderte',
      badge: 'Wildcard',
      component: Screen5CataractSimulator,
    },
    {
      id: 'monet-legacy',
      title: 'Vermächtnis (1926) & moderne Nachfolger',
      subtitle: 'Von Giverny direkt zu Mark Rothko, Jackson Pollock und Gerhard Richter',
      badge: 'Vermächtnis',
      component: Screen6Legacy,
    },
  ],
  quizzes: [
    {
      id: 'monet-q-giverny-map',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'map-pin',
      prompt:
        'Markiere Giverny auf der Frankreich-Karte — den Ort an der Seine (nordwestlich von Paris), wo Monet seinen Seerosengarten anlegte und 1926 starb!',
      hint: 'Giverny liegt ungefähr auf halber Strecke zwischen Paris und Rouen entlang der Seine.',
      target: {
        label: 'Giverny',
        lon: 1.533,
        lat: 49.076,
      },
      toleranceKm: 65,
      mapView: {
        center: [1.5, 48.9],
        scale: 5200,
      },
      contextPins: [
        { label: 'Paris', lon: 2.3522, lat: 48.8566, muted: true },
        { label: 'Le Havre', lon: 0.1079, lat: 49.4944, muted: true },
      ],
      explanation:
        'In Giverny (ca. 70 km nordwestlich von Paris) schuf Monet seinen berühmten Garten mit Teich und japanischer Brücke — hier entstanden die Seerosen und hier liegt er seit 1926 begraben.',
    },
    {
      id: 'monet-q-sunrise-hotspot',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'image-hotspot',
      prompt:
        'Tippe in „Impression, Sonnenaufgang“ genau auf den leuchtenden Farbakzent, der dem Gemälde seinen Titel gab und über dem nebligen Hafen von Le Havre schwebt!',
      hint: 'Suche den kleinen, kräftig orangefarbenen Kreis im oberen rechten Drittel des Bildes.',
      image: {
        src: IMG_IMPRESSION_SUNRISE,
        wikiTitle: 'Impression,_Sonnenaufgang',
        wikiLang: 'de',
        alt: 'Claude Monet: Impression, Sonnenaufgang (1872)',
        credit: 'Wikimedia Commons · Musée Marmottan Monet',
      },
      target: {
        x: 61.3,
        y: 31.0,
        radiusPct: 9.5,
        label: 'Die orangefarbene Morgensonne',
      },
      explanation:
        'Die orangefarbene Sonne bildet den reinen Farbkontrast zum blaugrauen Nebel — genau dieser flüchtige Lichteindruck gab dem gesamten Impressionismus seinen Namen.',
    },
    {
      id: 'monet-q-timeline',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'timeline-sort',
      prompt:
        'Bringe Claude Monets vier prägende Lebens- und Schaffensphasen in die richtige zeitliche Reihenfolge:',
      explanation:
        'Von jugendlichen Karikaturen in Le Havre über das namensgebende Gemälde „Impression, Sonnenaufgang“ (1872) und seine Licht-Serien (1890er) bis zu den späten, fast abstrakten Seerosen bei grauem Star (bis 1926).',
      items: [
        {
          id: 'karikaturen',
          label: 'Jugend in Le Havre: Geld verdienen mit Karikaturen',
          sublabel: 'Nach Geburt 1840 in Paris',
          revealLabel: 'ca. 1855–1858',
          order: 0,
        },
        {
          id: 'impression-sunrise',
          label: '„Impression, Sonnenaufgang“ & Geburt des Impressionismus',
          sublabel: 'Hafen von Le Havre · Kritiker spotten',
          revealLabel: '1872 / 1874',
          order: 1,
        },
        {
          id: 'licht-serien',
          label: 'Licht-Serien: Getreideschober & Kathedrale von Rouen',
          sublabel: 'Gleiches Motiv zu verschiedenen Tageszeiten',
          revealLabel: '1890–1894',
          order: 2,
        },
        {
          id: 'spaete-seerosen',
          label: 'Riesige, fast abstrakte Seerosen trotz grauem Star',
          sublabel: 'Giverny bis zu seinem Tod',
          revealLabel: '1914–1926',
          order: 3,
        },
      ],
    },
    {
      id: 'monet-q-works-connect',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'visual-connect',
      prompt:
        'Verknüpfe diese vier Schlüsselwerke aus deinen Monet-Notizen mit dem jeweiligen künstlerischen Prinzip:',
      explanation:
        'Jedes dieser vier Werke steht für einen zentralen Baustein von Monets Revolution: Namensgebung (Sonnenaufgang), Abendlicht-Serie (Getreideschober), Tageszeiten-Serie (Rouen) und Auflösung der Perspektive (Seerosen).',
      leftColumnTitle: 'Gemälde von Claude Monet',
      rightColumnTitle: 'Künstlerisches Prinzip',
      pairs: [
        {
          id: 'sunrise',
          left: 'Impression, Sonnenaufgang',
          leftSub: 'Le Havre · 1872',
          right: 'Gab dem Impressionismus den Namen',
          rightSub: 'Zuerst als Beleidigung gemeint',
        },
        {
          id: 'grainstacks',
          left: 'Getreideschober in Giverny',
          leftSub: 'Bei Sonnenuntergang',
          right: 'Einfaches Motiv als Licht-Studie',
          rightSub: 'Serien über den flüchtigen Augenblick',
        },
        {
          id: 'rouen',
          left: 'Kathedrale von Rouen',
          leftSub: 'Über 30 Fassungen',
          right: '„Malen, was zwischen mir & Motiv passiert“',
          rightSub: 'Nebel, Mittag & Dämmerung an derselben Fassade',
        },
        {
          id: 'waterlilies',
          left: 'Seerosen (Nymphéas)',
          leftSub: 'Teich in Giverny',
          right: 'Keine Perspektive — Vorläufer der Abstraktion',
          rightSub: 'Nur noch Farbe, Fläche & Spiegelung',
        },
      ],
    },
    {
      id: 'monet-q-year-slider',
      lessonId: 'claude-monet',
      categoryId: 'kunst',
      type: 'slider-estimate',
      prompt:
        'In welchem Jahr malte Claude Monet „Impression, Sonnenaufgang“ im Hafen von Le Havre — das Gemälde, das den Impressionismus taufte?',
      hint: 'Monet lebte von 1840 bis 1926 — dieses Schlüsselwerk entstand kurz nach seinem 30. Geburtstag.',
      min: 1840,
      max: 1926,
      step: 1,
      unit: '',
      targetValue: 1872,
      tolerance: 5,
      explanation:
        '1872 (signiert „Claude Monet 72“) malte er „Impression, Sonnenaufgang“ in Le Havre; 1874 wurde es in Paris ausgestellt und löste den Spottbegriff „Impressionisten“ aus.',
    },
  ],
}

export default claudeMonetLesson
