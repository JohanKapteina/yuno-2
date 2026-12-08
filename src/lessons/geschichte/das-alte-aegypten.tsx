import { motion } from 'framer-motion'
import { Crown, Landmark, ScrollText, Sparkles, Sun, Waves } from 'lucide-react'
import { useState } from 'react'
import { RealGeoMap } from '../../components/geo/RealGeoMap'
import type { GeoMarker, GeoRoute } from '../../components/geo/RealGeoMap'
import { SmartMediaImage } from '../../components/media/SmartMediaImage'
import { SmartVideoPlayer } from '../../components/media/SmartVideoPlayer'
import {
  BeforeAfterCompare,
  CauseEffectFlow,
  DecisionTreePlaybook,
} from '../../components/visuals'
import type { LessonDefinition } from '../../types/yuno'

const IMG_GIZEH = 'https://upload.wikimedia.org/wikipedia/commons/a/af/All_Gizah_Pyramids.jpg'
const IMG_SPHINX =
  'https://upload.wikimedia.org/wikipedia/commons/f/f6/Great_Sphinx_of_Giza_-_20080716a.jpg'
const IMG_NOFRETETE =
  'https://upload.wikimedia.org/wikipedia/commons/1/1f/Nofretete_Neues_Museum.jpg'
const IMG_TUTANCHAMUN =
  'https://upload.wikimedia.org/wikipedia/commons/3/38/Tutanchamun_Maske.jpg'
const IMG_HATSCHEPSUT =
  'https://upload.wikimedia.org/wikipedia/commons/f/f4/Hatshepsut02-AltesMuseum-Berlin.png'
const IMG_TAL_DER_KOENIGE =
  'https://upload.wikimedia.org/wikipedia/commons/3/39/Flickr_-_Gaspa_-_Valle_dei_Re%2C_panorama_%284%29.jpg'
const IMG_HIEROGLYPHEN =
  'https://upload.wikimedia.org/wikipedia/commons/c/ce/Egypt_Hieroglyphe2.jpg'
const IMG_KLEOPATRA =
  'https://upload.wikimedia.org/wikipedia/commons/6/69/Berlin_-_Altes_Museum_7922.jpg'

/* ============================================================================
 * SCREEN 1 — Der Nil, Ober- & Unterägypten & Narmers Reichseinigung (Option A+B)
 * ============================================================================ */
const EGYPT_SITES = [
  {
    id: 'unteraegypten',
    label: 'Unterägypten (Nildelta)',
    sublabel: 'Norden · Mündung ins Mittelmeer',
    lon: 31.0,
    lat: 30.85,
    color: '#0071E3',
    headline: 'Warum liegt „Unterägypten“ im Norden?',
    detail:
      'Der Nil fließt von Süd nach Nord ins Mittelmeer! Deshalb liegt das flache, fruchtbare Nildelta „flussabwärts“ im Norden — vor 3000 v. Chr. ein eigenes Reich mit eigenen Herrschern, Kulturen und Symbolen.',
  },
  {
    id: 'gizeh',
    label: 'Gizeh (Pyramiden & Sphinx)',
    sublabel: 'ca. 2600 v. Chr.',
    lon: 31.134,
    lat: 29.979,
    color: '#B45309',
    headline: 'Das Plateau der gewaltigsten Pharaonengräber',
    detail:
      'Unweit der Grenze zwischen Ober- und Unterägypten ließen Pharao Cheops, sein Sohn Chephren und sein Enkel Mykerinos vor rund 4.500 Jahren die weltberühmten Pyramiden von Gizeh und die Große Sphinx errichten.',
  },
  {
    id: 'oberaegypten',
    label: 'Oberägypten (Niltal)',
    sublabel: 'Süden · flussaufwärts',
    lon: 32.65,
    lat: 26.2,
    color: '#9A3412',
    headline: 'Oberägypten — Ausgangspunkt der Reichseinigung',
    detail:
      'Flussaufwärts im Süden lag Oberägypten mit eigenen Herrschern und Symbolen. Um etwa 3000 v. Chr. vereinte Pharao Narmer (Menes) Ober- und Unterägypten zu einem einzigen Staat — die Geburtsstunde des Alten Ägypten!',
  },
  {
    id: 'tal-der-koenige',
    label: 'Tal der Könige (Luxor)',
    sublabel: 'Begräbnisort vieler Pharaonen',
    lon: 32.601,
    lat: 25.74,
    color: '#7C3AED',
    headline: 'Verborgene Felsengräber im Tal der Könige',
    detail:
      'Später ließen sich viele Pharaonen (wie Tutanchamun) nicht mehr in sichtbaren Pyramiden, sondern in gut versteckten Felsengräbern im Tal der Könige in Oberägypten bestatten.',
  },
  {
    id: 'alexandria',
    label: 'Alexandria (Mittelmeer)',
    sublabel: 'ab 332 v. Chr.',
    lon: 29.918,
    lat: 31.2,
    color: '#15803D',
    headline: 'Alexander der Große & Kleopatras Hauptstadt',
    detail:
      '332 v. Chr. eroberte Alexander der Große Ägypten — griechische und ägyptische Kultur verschmolzen. Hier regierte auch Kleopatra bis 30 v. Chr., als Ägypten römische Provinz wurde.',
  },
] as const

const NILE_SEASONS = [
  {
    phase: 0,
    name: '1 · Überschwemmung (Sommer)',
    waterLevelPct: 95,
    headline: 'Der Nil tritt über die Ufer & bringt fruchtbaren Schlamm',
    detail:
      'Jedes Jahr überflutete der Nil die Felder in Nordostafrika und hinterließ nährstoffreichen schwarzen Schlamm — die Lebensgrundlage einer der ersten Hochkulturen der Welt (ab ca. 3000 v. Chr.).',
    pyramidNote:
      'Während die Felder unter Wasser standen, konnten Tausende gut versorgte Bauern und Handwerker beim Pyramidenbau arbeiten!',
  },
  {
    phase: 1,
    name: '2 · Aussaat (Herbst / Winter)',
    waterLevelPct: 52,
    headline: 'Fruchtbarer Ackerbau mitten in der Wüste',
    detail:
      'Sobald das Hochwasser zurückging, säten die Bauern Getreide in den weichen, extrem fruchtbaren Nilschlamm — Bewässerungskanäle verteilten das Wasser zuverlässig.',
    pyramidNote:
      'Die reiche Ernte ernährte Handwerker, Schreiber, Priester, Künstler und den Hofstaat des Pharaos.',
  },
  {
    phase: 2,
    name: '3 · Ernte & Überschuss (Frühjahr)',
    waterLevelPct: 24,
    headline: 'Reiche Vorräte sichern Staat, Schrift & Monumente',
    detail:
      'Der stabile Ackerbau schuf Nahrungsüberschüsse, Steuern, Verwaltung und Schrift (Hieroglyphen auf Papyrus) — so konnte das Pharaonenreich über 3.000 Jahre bestehen.',
    pyramidNote:
      'Überschuss + straffe Organisation unter dem Pharao (Gott auf Erden) machten Mega-Projekte wie Gizeh erst möglich.',
  },
] as const

function Screen1NileAndUnification() {
  const [siteId, setSiteId] = useState<string>('oberaegypten')
  const [seasonIdx, setSeasonIdx] = useState<0 | 1 | 2>(0)

  const activeSite = EGYPT_SITES.find((s) => s.id === siteId) ?? EGYPT_SITES[0]
  const season = NILE_SEASONS[seasonIdx]

  const markers: GeoMarker[] = EGYPT_SITES.map((s) => ({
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
      id: 'nile-flow',
      points: [
        [32.601, 25.74],
        [32.65, 26.2],
        [31.134, 29.979],
        [31.0, 30.85],
      ],
      color: '#0071E3',
      dashed: false,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Echte Karte von Ägypten & dem Nil */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
              <Waves className="h-4 w-4" />
              Nordostafrika · Entlang des Nils (ab ca. 3000 v. Chr.)
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Klicke alle 5 historischen Orte an — und entdecke, warum <strong>Oberägypten</strong>{' '}
              im Süden liegt!
            </p>
          </div>
          <span className="rounded-full bg-[#FEF3C7] px-3 py-1 font-mono text-[11px] font-extrabold text-[#92400E]">
            Narmer (Menes) · ~3000 v. Chr.
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <RealGeoMap
            center={[31.3, 28.1]}
            scale={1750}
            markers={markers}
            routes={routes}
            onMarkerClick={(marker) => setSiteId(marker.id)}
            heightClass="h-[310px]"
          />

          <div className="flex flex-col justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {EGYPT_SITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSiteId(s.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    siteId === s.id
                      ? 'bg-[#1D1D1F] text-white'
                      : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                  }`}
                >
                  {s.label.split(' (')[0]}
                </button>
              ))}
            </div>

            <motion.div
              key={activeSite.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-black/[0.07] bg-[#F8FAFC] p-4"
            >
              <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: activeSite.color }}>
                {activeSite.label} · {activeSite.sublabel}
              </div>
              <h4 className="mt-1 text-sm font-extrabold text-[#1D1D1F]">{activeSite.headline}</h4>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
                {activeSite.detail}
              </p>
            </motion.div>

            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-xs leading-relaxed font-semibold text-[#78350F]">
              <strong>Geburtsstunde ~3000 v. Chr.:</strong> Vorher gab es zwei getrennte Reiche
              (Ober- &amp; Unterägypten). <strong>Pharao Narmer (Menes)</strong> vereinte beide zu
              einem Staat — damit begann das 3.000 Jahre alte Reich der Pharaonen!
            </div>
          </div>
        </div>
      </div>

      {/* Interaktiver Nil-Flut-Regler (Option B) */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-[#0071E3]">
              Interaktives Nil-Labor: Warum die Überschwemmung alles antrieb
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Schiebe den Jahres-Regler von der Flut bis zur Ernte:
            </p>
          </div>
          <span className="rounded-full bg-[#E8F2FC] px-3 py-1 font-mono text-[11px] font-extrabold text-[#0071E3]">
            Nil-Pegel: {season.waterLevelPct}%
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={seasonIdx}
          onChange={(e) => setSeasonIdx(Number(e.target.value) as 0 | 1 | 2)}
          style={{ ['--slider-accent' as string]: '#0071E3' }}
          className="yuno-slider mt-3 w-full"
        />

        <div className="mt-1.5 flex justify-between text-[11px] font-bold text-[#6E6E73]">
          {NILE_SEASONS.map((s) => (
            <button
              key={s.phase}
              type="button"
              onClick={() => setSeasonIdx(s.phase as 0 | 1 | 2)}
              className={seasonIdx === s.phase ? 'text-[#0071E3]' : 'hover:text-[#1D1D1F]'}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[#F0F9FF] p-4 ring-1 ring-[#BAE6FD]">
            <div className="text-xs font-extrabold text-[#0369A1]">{season.headline}</div>
            <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#1D1D1F]">
              {season.detail}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FFFBEB] p-4 ring-1 ring-[#FDE68A]">
            <div className="text-xs font-extrabold text-[#B45309]">Folge für Staat &amp; Bauwerke</div>
            <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#78350F]">
              {season.pyramidNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — Polytheismus, Jenseitsglaube & Mumifizierungs-Werkstatt (Option B)
 * ============================================================================ */
const MUMMIFICATION_STEPS = [
  {
    step: 1,
    title: 'Gehirn entfernen (Haken durch die Nase)',
    badge: 'Überraschender Fakt',
    detail:
      'Bei der Mumifizierung wurde das Gehirn mit einem langen Haken durch die Nase herausgezogen — die Ägypter hielten das Gehirn für unwichtig und glaubten, Verstand und Gefühle säßen im Herzen!',
  },
  {
    step: 2,
    title: 'Körper konservieren & einwickeln',
    badge: 'Für die Ewigkeit',
    detail:
      'Weil die Ägypter fest an ein Leben nach dem Tod glaubten, musste der Körper möglichst unversehrt erhalten bleiben: Er wurde getrocknet, einbalsamiert und in Leinenbinden gewickelt.',
  },
  {
    step: 3,
    title: 'Schätze & Nahrung als Grabbeigaben',
    badge: 'Versorgung im Jenseits',
    detail:
      'Den Verstorbenen wurden wertvolle Schätze, Alltagsgegenstände und Nahrung mit ins Grab gegeben, damit es ihnen im Jenseits an nichts fehlte.',
  },
  {
    step: 4,
    title: 'Pyramiden & das Tal der Könige',
    badge: 'Ewige Ruhestätte',
    detail:
      'Die gewaltigsten Gräber für die Pharaonen waren die Pyramiden. Später wurden viele Pharaonen im versteckten Tal der Könige beigesetzt, um ihre Schätze vor Grabräubern zu schützen.',
  },
] as const

function Screen2ReligionAndMummies() {
  const [stepNum, setStepNum] = useState<number>(1)
  const activeStep = MUMMIFICATION_STEPS.find((s) => s.step === stepNum) ?? MUMMIFICATION_STEPS[0]

  return (
    <div className="space-y-6">
      {/* Polytheismus & Götterkarten */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#B45309]">
            <Crown className="h-4 w-4" />
            Pharao = Gott auf Erden
          </div>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#78350F]">
            Die Herrscher Ägyptens waren nicht bloß Könige — sie galten als{' '}
            <strong>lebende Götter auf Erden</strong> und Garanten der kosmischen Ordnung.
          </p>
        </div>

        <div className="rounded-3xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#C2410C]">
            <Sun className="h-4 w-4" />
            Sonnengott Ra (Polytheismus)
          </div>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#7C2D12]">
            Die Ägypter glaubten an <strong>viele Götter (= Polytheismus)</strong>. Eine ganz
            besondere Stellung nahm der <strong>Sonnengott Ra</strong> ein.
          </p>
        </div>

        <div className="rounded-3xl border border-[#DDD6FE] bg-[#F5F3FF] p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#6D28D9]">
            <Sparkles className="h-4 w-4" />
            Totengott Osiris &amp; Jenseits
          </div>
          <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#4C1D95]">
            Der <strong>Gott der Toten hieß Osiris</strong>. Der feste Glaube an ein Leben nach dem
            Tod machte Mumifizierung und gigantische Grabbauten unverzichtbar.
          </p>
        </div>
      </div>

      {/* 4-Phasen-Mumifizierungs-Stepper + Tal der Könige Foto */}
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="text-xs font-extrabold text-[#1D1D1F]">
            Die 4-Phasen-Mumifizierungs- &amp; Jenseits-Werkstatt
          </div>
          <p className="mt-0.5 text-xs text-[#6E6E73]">
            Klicke alle 4 Schritte durch — vom Nasen-Haken bis ins Tal der Könige:
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {MUMMIFICATION_STEPS.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setStepNum(s.step)}
                className={`rounded-2xl border p-3 text-left transition ${
                  stepNum === s.step
                    ? 'border-[#B45309] bg-[#FFFBEB]'
                    : 'border-black/[0.07] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
                }`}
              >
                <div className="font-mono text-[10px] font-extrabold text-[#B45309]">
                  SCHRITT 0{s.step}
                </div>
                <div className="mt-0.5 text-xs font-extrabold text-[#1D1D1F]">
                  {s.title.split(' (')[0]}
                </div>
              </button>
            ))}
          </div>

          <motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl border border-[#FDE68A] bg-[#FFFDF5] p-4"
          >
            <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#92400E]">
              {activeStep.badge}
            </span>
            <h4 className="mt-2 text-sm font-extrabold text-[#1D1D1F]">{activeStep.title}</h4>
            <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
              {activeStep.detail}
            </p>
          </motion.div>
        </div>

        <SmartMediaImage
          src={IMG_TAL_DER_KOENIGE}
          wikiTitle="Tal_der_Könige"
          wikiLang="de"
          alt="Panorama des Tals der Könige in Ägypten"
          caption="Das Tal der Könige (Oberägypten): Begräbnisort vieler Pharaonen mit verborgenen Felsengräbern, Schätzen und Nahrung fürs Jenseits."
          credit="Wikimedia Commons · Gaspa"
          aspectClass="aspect-[4/3]"
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — Die Pyramiden von Gizeh, die Sphinx & Papyrus (Option A + B)
 * ============================================================================ */
const GIZEH_GENERATIONS = [
  {
    id: 'cheops',
    name: 'Cheops-Pyramide',
    relation: 'Großvater · Pharao Cheops (~2600 v. Chr.)',
    heightM: 140,
    fact: 'Größte Pyramide (~140 m, ursprünglich 146,6 m) — über 3.800 Jahre lang das höchste Bauwerk der Welt, erst im Mittelalter von Kathedralen übertroffen!',
  },
  {
    id: 'chephren',
    name: 'Chephren-Pyramide',
    relation: 'Sohn des Pharaos Cheops',
    heightM: 136,
    fact: 'Die mittlere Pyramide im Gizeh-Foto (erkennbar an der glatten Kalkstein-Spitze) steht etwas erhöht auf dem Plateau — direkt daneben wacht die Große Sphinx!',
  },
  {
    id: 'mykerinos',
    name: 'Mykerinos-Pyramide',
    relation: 'Enkel des Pharaos Cheops',
    heightM: 65,
    fact: 'Die kleinste der drei großen Pyramiden (im Süd-Foto im Vordergrund mit 3 kleinen Königinnen-Pyramiden) — zusammen das einzige erhaltene der 7 antiken Weltwunder.',
  },
] as const

function Screen3PyramidsAndSphinx() {
  const [pyrId, setPyrId] = useState<string>('cheops')
  const activePyr = GIZEH_GENERATIONS.find((p) => p.id === pyrId) ?? GIZEH_GENERATIONS[0]

  return (
    <div className="space-y-6">
      {/* 3-Generationen-Höhen-Atlas + Gizeh Foto */}
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
              <Landmark className="h-4 w-4" />
              Gizeh (vor ~4.500 Jahren) · Einziges erhaltenes antikes Weltwunder
            </div>
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#15803D]">
              3.800 Jahre Weltrekord
            </span>
          </div>

          {/* Interaktive Pyramiden-Balken */}
          <div className="mt-4 grid grid-cols-3 items-end gap-3 rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-black/[0.06]">
            {GIZEH_GENERATIONS.map((p) => {
              const isSel = p.id === pyrId
              const barH = Math.round((p.heightM / 145) * 110)
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPyrId(p.id)}
                  className="group flex flex-col items-center text-center"
                >
                  <span className="mb-1 font-mono text-[11px] font-extrabold text-[#1D1D1F]">
                    ~{p.heightM} m
                  </span>
                  <div
                    className={`w-full max-w-[96px] transition-all duration-300 ${
                      isSel ? 'scale-105' : 'opacity-70 group-hover:opacity-95'
                    }`}
                    style={{
                      height: `${barH}px`,
                      clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                      backgroundColor: isSel ? '#B45309' : '#D97706',
                    }}
                  />
                  <span className="mt-2 text-xs font-extrabold text-[#1D1D1F]">
                    {p.name.replace('-Pyramide', '')}
                  </span>
                  <span className="text-[10px] font-semibold text-[#6E6E73]">
                    {p.id === 'cheops' ? 'Vater' : p.id === 'chephren' ? 'Sohn' : 'Enkel'}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-3 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5">
            <div className="font-mono text-[10px] font-extrabold text-[#92400E] uppercase">
              {activePyr.name} · {activePyr.relation}
            </div>
            <p className="mt-1 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              {activePyr.fact}
            </p>
          </div>
        </div>

        <SmartMediaImage
          src={IMG_GIZEH}
          wikiTitle="Pyramiden_von_Gizeh"
          wikiLang="de"
          alt="Die drei großen Pyramiden von Gizeh: Mykerinos links, Chephren in der Mitte, Cheops rechts im Hintergrund"
          caption="Die drei Generationen von Gizeh (von rechts nach links): Cheops (hinten rechts, ~140 m), Sohn Chephren (Mitte mit glatter Spitze) und Enkel Mykerinos (links vorn)."
          credit="Wikimedia Commons · Ricardo Liberato"
          aspectClass="aspect-[4/3]"
        />
      </div>

      {/* Mythos vs. Forschung: Sklaven vs. Handwerker */}
      <BeforeAfterCompare
        sliderLabel="Wer baute die Pyramiden wirklich? (Sklaven-Mythos vs. Forschung)"
        left={{
          title: 'Altes Hollywood-Klischee',
          badge: 'Widerlegter Mythos',
          accent: '#DC2626',
          summary:
            'Jahrhundertelang glaubte man, zehntausende ausgepeitschte Sklaven hätten die riesigen Steinblöcke von Gizeh geschleppt.',
          bullets: [
            'Entspricht nicht den archäologischen Funden der Arbeiterdörfer bei Gizeh',
            'Unterschätzt die hochspezialisierte Handwerkskunst der Steinmetze',
          ],
          metrics: [
            { label: 'Historische Korrektheit', value: 12 },
            { label: 'Logistik-Realismus', value: 25 },
          ],
        }}
        right={{
          title: 'Neuere archäologische Forschung',
          badge: 'Belegte Fakten',
          accent: '#15803D',
          summary:
            'Die Pyramidenbauer waren gut versorgte Handwerker und Bauern — keine Sklaven!',
          bullets: [
            'Ausgrabungen zeigen Bäckereien, medizinische Versorgung & Fleischrationen',
            'Während der Nil-Überschwemmung arbeiteten Bauern als bezahlte/versorgte Bautrupps',
          ],
          metrics: [
            { label: 'Historische Korrektheit', value: 98 },
            { label: 'Logistik-Realismus', value: 96 },
          ],
        }}
      />

      {/* Große Sphinx, Hieroglyphen/Papyrus & Video */}
      <div className="grid gap-4 md:grid-cols-2">
        <SmartMediaImage
          src={IMG_SPHINX}
          wikiTitle="Große_Sphinx_von_Gizeh"
          wikiLang="de"
          alt="Die Große Sphinx von Gizeh — riesiger Löwe mit Menschenkopf ohne Nase"
          caption="Die Große Sphinx bei Gizeh: Ein riesiger Löwe mit Menschenkopf — ihr fehlt berühmterweise die Nase!"
          credit="Wikimedia Commons · Musicneo"
          aspectClass="aspect-[4/3]"
        />

        <div className="flex flex-col justify-between gap-3">
          <SmartMediaImage
            src={IMG_HIEROGLYPHEN}
            wikiTitle="Ägyptische_Hieroglyphen"
            wikiLang="de"
            alt="Altägyptische Hieroglyphen"
            caption="Bilderschrift der Hochkultur: Die Ägypter entwarfen die Hieroglyphen und schrieben im Alltag und in Tempeln auf Papyrus (aus der Papyruspflanze am Nil)."
            credit="Wikimedia Commons"
            aspectClass="aspect-[16/9]"
          />
          <SmartVideoPlayer
            videoId="3Oh-ZIc1ZeQ"
            start={0}
            end={120}
            title="5 Fakten über die Erfolgsstory der Alten Ägypter"
            channel="MrWissen2go Geschichte | Terra X"
            segmentLabel="Kompakter Überblick: Nil, Pyramiden & Alltag"
          />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Hatschepsut, Echnatons Monotheismus, Nofretete & Tutanchamun (A+B)
 * ============================================================================ */
type FaithMode = 'poly' | 'aton' | 'restore'

const FAITH_MODES: Record<
  FaithMode,
  {
    badge: string
    title: string
    accent: string
    bg: string
    border: string
    ruler: string
    summary: string
    bullets: string[]
  }
> = {
  poly: {
    badge: 'Klassische Ordnung',
    title: 'Polytheismus — Viele Götter (Ra, Osiris & Co.)',
    accent: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
    ruler: 'Narmer bis Hatschepsut',
    summary:
      'Über Jahrhunderte verehrten die Ägypter zahlreiche Götter mit festen Zuständigkeiten — allen voran Sonnengott Ra und Totengott Osiris.',
    bullets: [
      'Mächtige Priesterschaften verwalteten riesige Tempel im ganzen Land.',
      'Pharaonen galten als lebende Götter auf Erden und Bewahrer dieser Ordnung.',
    ],
  },
  aton: {
    badge: 'Religiöse Revolution',
    title: 'Monotheismus — Einziger Gott Aton',
    accent: '#0071E3',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    ruler: 'Echnaton & Königin Nofretete',
    summary:
      'Pharao Echnaton schuf kurzzeitig den Polytheismus ab und führte stattdessen die Verehrung eines einzigen Gottes (Sonnengott Aton) ein — den Monotheismus!',
    bullets: [
      'Seine Ehefrau Nofretete war eine einflussreiche Königin, unterstützte die Aton-Religion aktiv und wurde oft gleichberechtigt neben dem Pharao dargestellt.',
      'Die weltberühmte Büste der Nofretete kann man heute im „Neues Museum Berlin“ bewundern.',
    ],
  },
  restore: {
    badge: 'Kehrtwende',
    title: 'Restauration — Rückkehr zum alten Götterglauben',
    accent: '#15803D',
    bg: '#F0FDF4',
    border: '#BBF7D0',
    ruler: 'Pharao Tutanchamun (Sohn Echnatons)',
    summary:
      'Tutanchamun machte die radikalen religiösen Veränderungen seines Vaters Echnaton wieder rückgängig und stellte den alten Götterglauben (Polytheismus) wieder her.',
    bullets: [
      'Die alten Tempel wurden wieder geöffnet und das Land beruhigte sich religiös.',
      'Sein unberührtes Grab im Tal der Könige machte seine goldene Totenmaske weltberühmt.',
    ],
  },
}

function Screen4PharaohsAndFaith() {
  const [faith, setFaith] = useState<FaithMode>('aton')
  const activeFaith = FAITH_MODES[faith]

  return (
    <div className="space-y-6">
      {/* Glaubens-Umschalter */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-[#1D1D1F]">
              Religions-Umschalter: Polytheismus ↔ Echnatons Monotheismus ↔ Tutanchamun
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Schalte durch die dramatischste Glaubens-Wende im Alten Ägypten:
            </p>
          </div>
          <div className="inline-flex flex-wrap rounded-full bg-[#EFEFF4] p-1">
            {(
              [
                ['poly', '1 · Polytheismus'],
                ['aton', '2 · Echnaton (Aton)'],
                ['restore', '3 · Tutanchamun'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFaith(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  faith === key ? 'bg-[#1D1D1F] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={faith}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ backgroundColor: activeFaith.bg, borderColor: activeFaith.border }}
          className="mt-4 rounded-2xl border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="font-mono text-[10px] font-extrabold uppercase"
              style={{ color: activeFaith.accent }}
            >
              {activeFaith.badge} · {activeFaith.ruler}
            </span>
          </div>
          <h4 className="mt-1 text-base font-extrabold text-[#1D1D1F]">{activeFaith.title}</h4>
          <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
            {activeFaith.summary}
          </p>
          <ul className="mt-2.5 space-y-1 text-xs leading-relaxed font-medium text-[#515154]">
            {activeFaith.bullets.map((b) => (
              <li key={b}>• {b}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* 3 Ikonen-Porträts: Hatschepsut, Nofretete (Berlin), Tutanchamun */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_HATSCHEPSUT}
            wikiTitle="Hatschepsut"
            wikiLang="de"
            alt="Statue der Pharaonin Hatschepsut"
            caption="Hatschepsut — eine der wenigen weiblichen Pharaonen."
            credit="Wikimedia Commons"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
          <p className="mt-3 text-xs leading-relaxed font-medium text-[#515154]">
            <strong className="text-[#1D1D1F]">Macht-Trick:</strong> Hatschepsut ließ sich oft mit{' '}
            <strong>künstlichem Bart und in Männerkleidung</strong> darstellen, damit sie als
            Pharao ernst genommen wurde.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_NOFRETETE}
            wikiTitle="Büste_der_Nofretete"
            wikiLang="de"
            alt="Die berühmte Büste der Nofretete im Neuen Museum Berlin"
            caption="Büste der Nofretete — heute im „Neues Museum Berlin“."
            credit="Wikimedia Commons · Philip Pikart"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
          <p className="mt-3 text-xs leading-relaxed font-medium text-[#515154]">
            <strong className="text-[#1D1D1F]">Gleichberechtigt:</strong> Ehefrau von Echnaton,
            unterstützte den Sonnengott <strong>Aton</strong> und erschien oft gleichberechtigt
            neben dem Pharao.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_TUTANCHAMUN}
            wikiTitle="Tutanchamun"
            wikiLang="de"
            alt="Goldene Totenmaske des Pharao Tutanchamun"
            caption="Tutanchamun — stellte den alten Götterglauben wieder her."
            credit="Wikimedia Commons"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
          <p className="mt-3 text-xs leading-relaxed font-medium text-[#515154]">
            <strong className="text-[#1D1D1F]">Rückkehr zur Tradition:</strong> Machte die
            Aton-Reformen seines Vaters Echnaton rückgängig und kehrte zum Polytheismus zurück.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — WILDCARD (Option C): Kartuschen-Entschlüsseler & Macht-Simulator
 * ============================================================================ */
const CARTOUCHE_CODES = [
  {
    id: 'double-crown',
    glyph: '👑',
    label: 'Doppelkrone',
    ruler: 'Narmer (Menes) · ~3000 v. Chr.',
    meaning: 'Vereinigung von Oberägypten (Süden) & Unterägypten (Norden) zu einem einzigen Staat.',
  },
  {
    id: 'fake-beard',
    glyph: '🧔',
    label: 'Künstlicher Bart',
    ruler: 'Pharaonin Hatschepsut',
    meaning: 'Bewusste politische Inszenierung (Bart + Männerkleidung), um als weiblicher Pharao volle Autorität zu sichern.',
  },
  {
    id: 'aton-sun',
    glyph: '☀️',
    label: 'Sonnenscheibe Aton',
    ruler: 'Echnaton & Nofretete',
    meaning: 'Bruch mit dem Polytheismus: Einziger Gott Aton (Monotheismus) mit Nofretete gleichberechtigt an seiner Seite.',
  },
  {
    id: 'ankh',
    glyph: '☥',
    label: 'Jenseits & Osiris',
    ruler: 'Totenkult & Mumifizierung',
    meaning: 'Glaube an ein Leben nach dem Tod — deshalb Mumifizierung (Gehirn durch die Nase entfernt), Schätze & Nahrung im Grab.',
  },
  {
    id: 'papyrus',
    glyph: '📜',
    label: 'Hieroglyphen auf Papyrus',
    ruler: 'Wissen & Verwaltung',
    meaning: 'Die Ägypter entwarfen die Hieroglyphen und schrieben auf Papyrus — Basis für 3.000 Jahre Staat, Religion & Geschichte.',
  },
] as const

function Screen5CartoucheAndThroneSim() {
  const [codeId, setCodeId] = useState<string>('double-crown')
  const activeCode = CARTOUCHE_CODES.find((c) => c.id === codeId) ?? CARTOUCHE_CODES[0]

  return (
    <div className="space-y-6">
      {/* Papyrus-Kartuschen-Entschlüsseler */}
      <div className="rounded-3xl border border-[#FDE68A] bg-[#FFFDF5] p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#92400E]">
            <ScrollText className="h-4 w-4" />
            Wildcard · Die Pharaonen-Kartusche: Klicke jedes Macht-Symbol zum Entschlüsseln
          </div>
          <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#B45309]">
            Papyrus-Code-Scanner
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {CARTOUCHE_CODES.map((c) => {
            const isSel = c.id === codeId
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCodeId(c.id)}
                className={`flex flex-col items-center rounded-2xl border p-3 text-center transition ${
                  isSel
                    ? 'border-[#B45309] bg-white shadow-xs ring-2 ring-[#FDE68A]'
                    : 'border-black/[0.07] bg-white/70 hover:bg-white'
                }`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {c.glyph}
                </span>
                <span className="mt-1.5 text-[11px] font-extrabold text-[#1D1D1F]">{c.label}</span>
              </button>
            )
          })}
        </div>

        <motion.div
          key={activeCode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-black/[0.07]"
        >
          <div className="font-mono text-[10px] font-extrabold text-[#B45309] uppercase">
            Entschlüsselt · {activeCode.ruler}
          </div>
          <h4 className="mt-1 text-sm font-extrabold text-[#1D1D1F]">{activeCode.label}</h4>
          <p className="mt-1 text-xs leading-relaxed font-semibold text-[#515154]">
            {activeCode.meaning}
          </p>
        </motion.div>
      </div>

      {/* Spielbarer Entscheidungs-Simulator: 3 Entscheidungen für den Thron */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="mb-3">
          <div className="text-xs font-extrabold text-[#1D1D1F]">
            Macht-Simulator: Du sitzt auf dem Pharaonenthron!
          </div>
          <p className="mt-0.5 text-xs text-[#6E6E73]">
            Wähle eine historische Rolle (Hatschepsut, Tutanchamun oder Kleopatra) und teste deine
            Entscheidung:
          </p>
        </div>

        <DecisionTreePlaybook
          startNodeId="start"
          nodes={{
            start: {
              id: 'start',
              situation: 'Welchen Pharaonenthron möchtest du heute übernehmen?',
              detail:
                'Alle drei Herrscher standen vor einem entscheidenden Macht-Test im Alten Ägypten.',
              choices: [
                {
                  label: 'Pharaonin Hatschepsut (Macht als Frau sichern)',
                  hint: 'Eine der wenigen weiblichen Pharaonen',
                  nextNodeId: 'hatschepsut',
                },
                {
                  label: 'Pharao Tutanchamun (Nach Echnatons Aton-Reform)',
                  hint: 'Religiöse Krise nach dem Vater',
                  nextNodeId: 'tutanchamun',
                },
                {
                  label: 'Pharaonin Kleopatra (Rom steht vor der Tür)',
                  hint: 'Die letzte große Pharaonin Ägyptens',
                  nextNodeId: 'kleopatra',
                },
              ],
            },
            hatschepsut: {
              id: 'hatschepsut',
              situation:
                'Hofbeamte zweifeln an deiner Autorität, weil du eine Frau bist. Wie trittst du auf Statuen und Reliefs auf?',
              choices: [
                {
                  label: 'Mit künstlichem Pharaonen-Bart & Männerkleidung als offizielles Amtssymbol',
                  hint: 'Hatschepsuts historischer Schachzug',
                  nextNodeId: 'hatschepsut-win',
                },
                {
                  label: 'Nur zurückhaltend im Hintergrund ohne offizielle Herrschafts-Insignien',
                  hint: 'Risiko der Entmachtung',
                  nextNodeId: 'hatschepsut-weak',
                },
              ],
            },
            'hatschepsut-win': {
              id: 'hatschepsut-win',
              situation: 'Volle Anerkennung als Pharao!',
              outcomeTone: 'strong',
              detail:
                'Genau das tat Hatschepsut: Indem sie sich mit künstlichem Bart und Männerkleidung darstellen ließ, wurde sie als vollwertiger Pharao ernst genommen.',
              takeaway: 'Merksatz: Hatschepsut = weiblicher Pharao mit künstlichem Bart & Männerkleidung.',
            },
            'hatschepsut-weak': {
              id: 'hatschepsut-weak',
              situation: 'Deine Autorität bröckelt!',
              outcomeTone: 'risky',
              detail:
                'In der streng symbolischen Welt Ägyptens brauchte ein Pharao sichtbare göttliche Machtzeichen — deshalb nutzte Hatschepsut bewusst den künstlichen Bart.',
              takeaway: 'Klicke „Einen Schritt zurück“ und probiere Hatschepsuts echten Erfolgs-Move!',
            },
            tutanchamun: {
              id: 'tutanchamun',
              situation:
                'Dein Vater Echnaton hat den Polytheismus abgeschafft und nur noch Aton verehren lassen. Das Land ist tief verunsichert. Was tust du?',
              choices: [
                {
                  label: 'Die Reformen rückgängig machen und den alten Götterglauben wiederherstellen',
                  hint: 'Tutanchamuns historischer Kurs',
                  nextNodeId: 'tut-win',
                },
                {
                  label: 'Den ungeliebten Aton-Monotheismus noch härter erzwingen',
                  hint: 'Konflikt mit Priestern & Volk',
                  nextNodeId: 'tut-weak',
                },
              ],
            },
            'tut-win': {
              id: 'tut-win',
              situation: 'Stabilität im Reich wiederhergestellt!',
              outcomeTone: 'strong',
              detail:
                'Genau so handelte Tutanchamun: Er machte die religiösen Veränderungen seines Vaters Echnaton rückgängig und kehrte zum traditionellen Polytheismus (Ra, Osiris & Co.) zurück.',
              takeaway: 'Merksatz: Echnaton → Monotheismus (Aton) · Tutanchamun → Rückkehr zum alten Götterglauben.',
            },
            'tut-weak': {
              id: 'tut-weak',
              situation: 'Religiöser Aufruhr im Niltal!',
              outcomeTone: 'risky',
              detail:
                'Die mächtigen Priesterschaften und das Volk hingen tief an den alten Göttern — deshalb beendete Tutanchamun das kurze Monotheismus-Experiment seines Vaters.',
              takeaway: 'Merksatz: Echnatons Monotheismus blieb nur eine kurze Episode.',
            },
            kleopatra: {
              id: 'kleopatra',
              situation:
                'Das übermächtige Römische Reich umschließt das Mittelmeer. Wie sicherst du Ägyptens Macht?',
              choices: [
                {
                  label: 'Strategische Bündnisse mit Julius Caesar und später Marcus Antonius',
                  hint: 'Kleopatras reale Diplomatie',
                  nextNodeId: 'kleo-win',
                },
                {
                  label: 'Alleiniger offener Krieg gegen alle römischen Legionen',
                  hint: 'Militärisch aussichtslos',
                  nextNodeId: 'kleo-weak',
                },
              ],
            },
            'kleo-win': {
              id: 'kleo-win',
              situation: 'Macht über Jahre hinweg geschickt gesichert!',
              outcomeTone: 'strong',
              detail:
                'Kleopatra verbündete sich mit Julius Caesar und Marcus Antonius, um Ägypten eigenständig zu halten. Erst nach ihrem Tod 30 v. Chr. wurde Ägypten eine römische Provinz.',
              takeaway: 'Merksatz: Kleopatras Tod 30 v. Chr. = Ende des 3.000 Jahre alten Pharaonenreichs.',
            },
            'kleo-weak': {
              id: 'kleo-weak',
              situation: 'Sofortige Niederlage gegen Rom!',
              outcomeTone: 'risky',
              detail:
                'Militärisch war Ägypten Rom längst unterlegen — nur kluge politische Bündnisse (Caesar, Marcus Antonius) gaben Kleopatra Spielraum.',
              takeaway: 'Klicke „Einen Schritt zurück“ für Kleopatras echte Strategie!',
            },
          }}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — 3.000 Jahre bis Rom: Alexander der Große & Kleopatra (Option A)
 * ============================================================================ */
function Screen6AlexanderCleopatraEnd() {
  return (
    <div className="space-y-6">
      {/* 3.000-Jahre-Epochen-Kette */}
      <CauseEffectFlow
        primaryLabel="3.000 Jahre Pharaonenreich (ca. 3000 v. Chr. → 30 v. Chr.)"
        primarySteps={[
          {
            id: 'narmer',
            badge: '~3000 v. Chr.',
            title: 'Narmer (Menes) vereint Ägypten',
            summary: 'Ober- und Unterägypten werden ein Staat.',
            detail:
              'Beginn des Alten Ägypten und der Pharaonenherrschaft entlang des fruchtbaren Nils.',
            accent: '#B45309',
          },
          {
            id: 'cheops',
            badge: '~2600 v. Chr.',
            title: 'Cheops & die Pyramiden von Gizeh',
            summary: '140-m-Weltrekord für über 3.800 Jahre.',
            detail:
              'Cheops, Sohn Chephren und Enkel Mykerinos lassen das einzige noch erhaltene der 7 antiken Weltwunder errichten.',
            accent: '#D97706',
          },
          {
            id: 'new-kingdom',
            badge: 'Blütezeit',
            title: 'Hatschepsut, Echnaton, Nofretete & Tutanchamun',
            summary: 'Weiblicher Pharao, Aton-Monotheismus & Rückkehr.',
            detail:
              'Hatschepsuts Bart-Inszenierung, Echnatons & Nofretetes Aton-Kult und Tutanchamuns Wiederherstellung des alten Götterglaubens.',
            accent: '#0071E3',
          },
          {
            id: 'alexander',
            badge: '332 v. Chr.',
            title: 'Alexander der Große erobert Ägypten',
            summary: 'Griechische & ägyptische Kultur vermischen sich.',
            detail:
              'Der große Feldherr Alexander der Große übernimmt Ägypten — es entsteht eine neue griechisch-ägyptische Mischkultur.',
            accent: '#15803D',
          },
          {
            id: 'kleopatra',
            badge: '30 v. Chr.',
            title: 'Kleopatras Tod → Römische Provinz',
            summary: 'Ende des 3.000 Jahre alten Pharaonenreichs.',
            detail:
              'Die letzte große Pharaonin verbündete sich mit Julius Caesar und Marcus Antonius. Nach ihrem Tod 30 v. Chr. wurde Ägypten eine römische Provinz.',
            accent: '#DC2626',
          },
        ]}
      />

      {/* Kleopatra-Porträt + Pyramiden-Video */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_KLEOPATRA}
            wikiTitle="Kleopatra_VII."
            wikiLang="de"
            alt="Antike Marmorbüste der Kleopatra VII. im Alten Museum Berlin"
            caption="Kleopatra — die letzte große Pharaonin Ägyptens (starb 30 v. Chr.)."
            credit="Wikimedia Commons · Altes Museum Berlin"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
          <p className="mt-3 text-xs leading-relaxed font-semibold text-[#515154]">
            Mit Kleopatras Tod im Jahr <strong>30 v. Chr.</strong> fiel Ägypten als Provinz an Rom —
            damit ging ein rund <strong>3.000 Jahre altes Pharaonenreich</strong> zu Ende.
          </p>
        </div>

        <SmartVideoPlayer
          videoId="Mchp48vSaqU"
          start={0}
          end={150}
          title="Pyramiden im Alten Ägypten einfach erklärt"
          channel="Study History"
          segmentLabel="Vertiefung: Bauwerke, Pharaonen & Ewigkeit"
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * LESSON DEFINITION
 * ============================================================================ */
const dasAlteAegyptenLesson: LessonDefinition = {
  id: 'geschichte-das-alte-aegypten',
  slug: 'das-alte-aegypten',
  categoryId: 'geschichte',
  title: 'Das Alte Ägypten',
  subtitle: 'Vom Nil & den Pyramiden von Gizeh über Echnaton & Nofretete bis zu Kleopatra',
  eraOrContext: 'ca. 3000 v. Chr. – 30 v. Chr. · Nordostafrika am Nil',
  estimatedMinutes: 15,
  difficulty: 'Einstieg',
  xpReward: 160,
  heroMedia: {
    src: IMG_GIZEH,
    wikiTitle: 'Pyramiden_von_Gizeh',
    wikiLang: 'de',
    alt: 'Die Pyramiden von Gizeh im Sonnenlicht',
    credit: 'Wikimedia Commons · Ricardo Liberato',
  },
  keyTakeaways: [
    'Am fruchtbaren Nil vereinte Narmer (Menes) um ca. 3000 v. Chr. Oberägypten (Süden) und Unterägypten (Norden) zum Beginn des Alten Ägypten.',
    'Die Ägypter lebten im Polytheismus (Sonnengott Ra, Totengott Osiris), glaubten an ein Leben nach dem Tod und mumifizierten Tote (Gehirn per Haken durch die Nase entfernt).',
    'Die Cheops-Pyramide (~140 m, vor 4.500 Jahren) hielt über 3.800 Jahre den Höhen-Weltrekord; die Gizeh-Pyramiden (Cheops, Sohn Chephren, Enkel Mykerinos) wurden von gut versorgten Handwerkern & Bauern gebaut — nicht von Sklaven.',
    'Hatschepsut trug künstlichen Bart & Männerkleidung; Echnaton & Nofretete (Büste im Neuen Museum Berlin) führten kurzzeitig den Aton-Monotheismus ein, den Tutanchamun wieder abschaffte.',
    '332 v. Chr. eroberte Alexander der Große Ägypten; nach Kleopatras Tod 30 v. Chr. (Bündnisse mit Caesar & Marcus Antonius) wurde Ägypten römische Provinz.',
  ],
  screens: [
    {
      id: 'nil-und-reichseinigung',
      title: 'Der Nil & die Reichseinigung',
      subtitle: 'Ober- & Unterägypten, Nil-Flut-Labor & Narmer (~3000 v. Chr.)',
      badge: 'Raum & Fluss',
      component: Screen1NileAndUnification,
    },
    {
      id: 'goetter-und-mumifizierung',
      title: 'Götter, Jenseits & Mumifizierung',
      subtitle: 'Polytheismus (Ra & Osiris), Nasen-Haken & Tal der Könige',
      badge: 'Religion & Kult',
      component: Screen2ReligionAndMummies,
    },
    {
      id: 'pyramiden-sphinx-schrift',
      title: 'Pyramiden von Gizeh, Sphinx & Papyrus',
      subtitle: 'Cheops–Chephren–Mykerinos, Arbeiter-Faktencheck & Hieroglyphen',
      badge: 'Weltwunder',
      component: Screen3PyramidsAndSphinx,
    },
    {
      id: 'grosse-pharaonen-wandel',
      title: 'Hatschepsut, Echnaton, Nofretete & Tutanchamun',
      subtitle: 'Vom Polytheismus zum Aton-Monotheismus und zurück',
      badge: 'Pharaonen',
      component: Screen4PharaohsAndFaith,
    },
    {
      id: 'hieroglyphen-und-macht-simulator',
      title: 'Kartuschen-Scanner & Macht-Simulator',
      subtitle: 'Wildcard: Macht-Symbole entschlüsseln & am Thron entscheiden',
      badge: 'Wildcard',
      component: Screen5CartoucheAndThroneSim,
    },
    {
      id: 'alexander-kleopatra-untergang',
      title: 'Alexander, Kleopatra & das Ende des Reichs',
      subtitle: '3.000-Jahre-Zeitstrahl von 3000 v. Chr. bis zur römischen Provinz 30 v. Chr.',
      badge: '3.000 Jahre',
      component: Screen6AlexanderCleopatraEnd,
    },
  ],
  quizzes: [
    {
      id: 'aeg-map-gizeh',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt: 'Setze den Pin auf das Plateau von Gizeh (Standort der Cheops-Pyramide & Großen Sphinx)!',
      hint: 'Ganz im Norden Ägyptens, knapp südlich des Beginns des Nildeltas (bei Kairo).',
      target: { label: 'Gizeh (Pyramiden & Sphinx)', lon: 31.134, lat: 29.979 },
      toleranceKm: 220,
      mapView: { center: [31.3, 28.0], scale: 1700 },
      contextPins: [
        { label: 'Alexandria', lon: 29.918, lat: 31.2, muted: true },
        { label: 'Tal der Könige', lon: 32.601, lat: 25.74, muted: true },
      ],
      explanation:
        'Die Pyramiden von Gizeh liegen direkt am Übergang von Ober- zu Unterägypten (bei Kairo) — dort ließ Pharao Cheops vor 4.500 Jahren die 140 m hohe Cheops-Pyramide bauen.',
    },
    {
      id: 'aeg-map-tal-der-koenige',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt: 'Wo liegt das Tal der Könige — der berühmte Begräbnisort vieler Pharaonen in Oberägypten?',
      hint: 'Deutlich weiter südlich (flussaufwärts am Nil in Oberägypten, beim heutigen Luxor).',
      target: { label: 'Tal der Könige (Oberägypten)', lon: 32.601, lat: 25.74 },
      toleranceKm: 240,
      mapView: { center: [31.3, 28.0], scale: 1700 },
      contextPins: [
        { label: 'Gizeh', lon: 31.134, lat: 29.979, muted: true },
        { label: 'Nildelta (Unterägypten)', lon: 31.0, lat: 30.85, muted: true },
      ],
      explanation:
        'Das Tal der Könige liegt tief im Süden in Oberägypten — dort wurden viele Pharaonen (darunter Tutanchamun) in versteckten Felsengräbern bestattet.',
    },
    {
      id: 'aeg-hotspot-sphinx-nose',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'image-hotspot',
      prompt: 'Markiere auf dem Foto der Großen Sphinx von Gizeh das berühmte fehlende Gesichtsteil!',
      hint: 'Schau genau auf die Gesichtsmitte des riesigen Löwen mit Menschenkopf.',
      image: {
        src: IMG_SPHINX,
        wikiTitle: 'Große_Sphinx_von_Gizeh',
        wikiLang: 'de',
        alt: 'Die Große Sphinx von Gizeh',
        credit: 'Wikimedia Commons · Musicneo',
      },
      target: {
        x: 54.5,
        y: 24.5,
        radiusPct: 8,
        label: 'Fehlende Nase der Großen Sphinx',
      },
      explanation:
        'Treffer! Neben den Pyramiden von Gizeh sitzt die Große Sphinx — ein riesiger Löwe mit Menschenkopf, dem berühmterweise die Nase fehlt.',
    },
    {
      id: 'aeg-timeline-epochen',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'timeline-sort',
      prompt: 'Bringe diese 5 Meilensteine des Alten Ägypten in die richtige chronologische Reihenfolge (frühestes Ereignis zuerst)!',
      explanation:
        '3.000 Jahre auf einen Blick: Narmer (~3000 v. Chr.) → Cheops (~2600 v. Chr.) → Echnaton/Tutanchamun (Neues Reich) → Alexander der Große (332 v. Chr.) → Kleopatras Tod (30 v. Chr.).',
      items: [
        {
          id: 'tl-narmer',
          label: 'Narmer (Menes) vereint Ober- und Unterägypten',
          sublabel: 'Beginn der Pharaonenherrschaft',
          revealLabel: 'ca. 3000 v. Chr.',
          order: 0,
        },
        {
          id: 'tl-cheops',
          label: 'Pharao Cheops lässt die Große Pyramide bei Gizeh bauen',
          sublabel: 'Über 3.800 Jahre das höchste Bauwerk der Welt',
          revealLabel: 'ca. 2600 v. Chr.',
          order: 1,
        },
        {
          id: 'tl-echnaton',
          label: 'Echnaton führt den Aton-Monotheismus ein (Tutanchamun macht ihn rückgängig)',
          sublabel: 'Kurzer religiöser Umbruch im Neuen Reich',
          revealLabel: 'ca. 1350 v. Chr.',
          order: 2,
        },
        {
          id: 'tl-alexander',
          label: 'Alexander der Große erobert Ägypten',
          sublabel: 'Vermischung griechischer & ägyptischer Kultur',
          revealLabel: '332 v. Chr.',
          order: 3,
        },
        {
          id: 'tl-kleopatra',
          label: 'Kleopatras Tod — Ägypten wird eine römische Provinz',
          sublabel: 'Untergang des 3.000 Jahre alten Pharaonenreichs',
          revealLabel: '30 v. Chr.',
          order: 4,
        },
      ],
    },
    {
      id: 'aeg-slider-cheops-height',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'Wie hoch ist die Cheops-Pyramide bei Gizeh laut deinen Notizen (in Metern)?',
      hint: 'Sie war über 3.800 Jahre lang das höchste Bauwerk der Welt — erst im Mittelalter von Kathedralen übertroffen.',
      min: 60,
      max: 240,
      step: 5,
      unit: 'Meter',
      targetValue: 140,
      tolerance: 10,
      explanation:
        'Etwa 140 Meter! Damit hielt die Cheops-Pyramide über 3.800 Jahre lang den Weltrekord als höchstes Bauwerk der Erde.',
    },
    {
      id: 'aeg-slider-world-record',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'Über wie viele Jahre lang war die Cheops-Pyramide das höchste Bauwerk der Welt?',
      hint: 'Von der Erbauung vor 4.500 Jahren bis zu den großen Kathedralen im Mittelalter.',
      min: 1000,
      max: 5000,
      step: 100,
      unit: 'Jahre',
      targetValue: 3800,
      tolerance: 300,
      explanation:
        'Über 3.800 Jahre lang! Erst im Mittelalter wurde die Cheops-Pyramide von hohen gotischen Kathedralen übertroffen.',
    },
    {
      id: 'aeg-slider-alexander-year',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr v. Chr. eroberte der große Feldherr Alexander der Große Ägypten?',
      hint: 'Im 4. Jahrhundert v. Chr. — rund 300 Jahre vor Kleopatras Tod (30 v. Chr.).',
      min: 50,
      max: 600,
      step: 2,
      unit: 'v. Chr.',
      targetValue: 332,
      tolerance: 25,
      formatAsBCE: true,
      explanation:
        '332 v. Chr.! Durch Alexanders Eroberung vermischten sich die griechische und die ägyptische Kultur.',
    },
    {
      id: 'aeg-connect-pharaohs',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'visual-connect',
      prompt: 'Verknüpfe diese vier berühmten Herrscher des Alten Ägypten mit ihrem historischen Markenzeichen:',
      explanation:
        'Narmer (Reichseiniger), Hatschepsut (künstlicher Bart), Echnaton (Aton-Monotheismus) und Kleopatra (Bündnisse mit Caesar & Marcus Antonius) markieren vier Schlüsselkapitel Ägyptens.',
      leftColumnTitle: 'Pharao / Königin',
      rightColumnTitle: 'Historisches Markenzeichen',
      pairs: [
        {
          id: 'p-narmer',
          left: 'Narmer (Menes)',
          leftSub: 'ca. 3000 v. Chr.',
          right: 'Vereinte Ober- & Unterägypten',
          rightSub: 'Beginn der Pharaonenherrschaft',
        },
        {
          id: 'p-hatschepsut',
          left: 'Hatschepsut',
          leftSub: 'Weiblicher Pharao',
          right: 'Künstlicher Bart & Männerkleidung',
          rightSub: 'Um als Pharao ernst genommen zu werden',
        },
        {
          id: 'p-echnaton',
          left: 'Echnaton',
          leftSub: 'Ehemann von Nofretete',
          right: 'Führte Monotheismus (Aton) ein',
          rightSub: 'Schuf Polytheismus kurzzeitig ab',
        },
        {
          id: 'p-kleopatra',
          left: 'Kleopatra',
          leftSub: 'Letzte große Pharaonin',
          right: 'Verbündete sich mit Caesar & Antonius',
          rightSub: 'Tod 30 v. Chr. → römische Provinz',
        },
      ],
    },
    {
      id: 'aeg-tf-slaves-myth',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'true-false',
      contextBadge: 'Archäologie-Faktencheck',
      prompt: 'Fakt oder Mythos über die Erbauer der Pyramiden von Gizeh?',
      statement:
        'Neuere Forschungen zeigen, dass die Pyramiden von Gizeh von gut versorgten Handwerkern und Bauern erbaut wurden — nicht von Sklaven.',
      isTrue: true,
      explanation:
        'Fakt! Moderne Ausgrabungen widerlegen den alten Sklaven-Mythos: Es waren gut versorgte Handwerker und Bauern.',
    },
    {
      id: 'aeg-mc-nofretete-museum',
      lessonId: 'geschichte-das-alte-aegypten',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      contextLabel: 'Nofretete & Kunst',
      prompt: 'Wo kann man heute die berühmte Büste der ägyptischen Königin Nofretete bewundern?',
      options: [
        { id: 'a', label: 'Im „Neues Museum Berlin“', sublabel: 'Museumsinsel Berlin' },
        { id: 'b', label: 'Im Louvre in Paris', sublabel: 'Frankreich' },
        { id: 'c', label: 'Im British Museum in London', sublabel: 'Großbritannien' },
        { id: 'd', label: 'In der Cheops-Pyramide bei Gizeh', sublabel: 'Ägypten' },
      ],
      correctOptionId: 'a',
      explanation:
        'Die weltberühmte Büste der Nofretete — Ehefrau von Pharao Echnaton — steht im „Neues Museum Berlin“!',
    },
  ],
}

export default dasAlteAegyptenLesson
