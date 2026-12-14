import { motion } from 'framer-motion'
import { Building2, Columns3, Crown, Landmark, Shield, Swords } from 'lucide-react'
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

const IMG_COLOSSEUM = 'https://upload.wikimedia.org/wikipedia/commons/d/de/Colosseo_2020.jpg'
const IMG_WOLF = 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Lupa_Capitolina%2C_Rome.jpg'
const IMG_AQUAEDUKT = 'https://upload.wikimedia.org/wikipedia/commons/0/02/Pontdugard.jpg'
const IMG_VIA_APPIA = 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Via_appia.jpg'
const IMG_CAESAR =
  'https://upload.wikimedia.org/wikipedia/commons/6/62/Retrato_de_Julio_C%C3%A9sar_%2826724093101%29_%28cropped%29.jpg'
const IMG_AUGUSTUS =
  'https://upload.wikimedia.org/wikipedia/commons/0/04/Glyptothek_M%C3%BCnchen_%E2%80%93_18.04.2022_%E2%80%93_Augustus_Bevilacqua_%284%29.jpg'
const IMG_KONSTANTIN =
  'https://upload.wikimedia.org/wikipedia/commons/f/f9/Statua_di_Costantino_ai_musei_capitolini_%28cropped_4to3%29.jpg'
const IMG_TRAJAN_MAP =
  'https://upload.wikimedia.org/wikipedia/commons/0/00/Roman_Empire_Trajan_117AD.png'

/* ============================================================================
 * SCREEN 1 — 753 v. Chr.: Entstehung Roms, Königszeit, Republik & Jupiter
 * ============================================================================ */
type GovMode = 'kingdom' | 'republic' | 'empire'

const GOV_MODES: Record<
  GovMode,
  {
    period: string
    title: string
    accent: string
    bg: string
    border: string
    summary: string
    bullets: string[]
  }
> = {
  kingdom: {
    period: '753 – 509 v. Chr.',
    title: 'Die römische Königszeit',
    accent: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
    summary:
      'Der Legende nach gründete Romulus im Jahr 753 v. Chr. die Stadt Rom am Fluss Tiber — zunächst wurde Rom von Königen regiert.',
    bullets: [
      'Eselsbrücke: „753 – Rom kroch aus dem Ei.“',
      'Gründungssage: Die Zwillinge Romulus und Remus wurden von einer Wölfin aufgezogen.',
      '509 v. Chr. vertrieben die Römer den letzten König — Schluss mit der Königsherrschaft!',
    ],
  },
  republic: {
    period: '509 – 27 v. Chr.',
    title: 'Die Römische Republik („res publica“)',
    accent: '#0071E3',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    summary:
      '„Res publica“ bedeutet lateinisch „Sache des Volkes“ — Politik im Namen der Bürger. In Wahrheit hatten aber vor allem reiche Adelsfamilien das Sagen.',
    bullets: [
      'Patrizier: Die reiche adlige Oberschicht, die den Ton angab.',
      'Senat: Das wichtigste politische Organ der Römischen Republik.',
      'In dieser Epoche stieg Rom durch die Punischen Kriege zur Weltmacht auf.',
    ],
  },
  empire: {
    period: '27 v. Chr. – 476 n. Chr. (West) / Byzanz (Ost)',
    title: 'Das Römische Kaiserreich',
    accent: '#991B1B',
    bg: '#FEF2F2',
    border: '#FECACA',
    summary:
      'Nach Julius Caesars Ermordung (44 v. Chr.) setzte sich sein Großneffe Octavian durch und wurde 27 v. Chr. als Augustus der erste römische Kaiser.',
    bullets: [
      'Damit endete die Römische Republik endgültig.',
      'Größte Ausdehnung unter Kaiser Trajan um 117 n. Chr.',
      '395 Teilung in West & Ost; 476 n. Chr. Untergang Westroms durch Germanen.',
    ],
  },
}

function Screen1OriginAndRepublic() {
  const [gov, setGov] = useState<GovMode>('republic')
  const activeGov = GOV_MODES[gov]

  return (
    <div className="space-y-6">
      {/* Gründungssage + Wölfin */}
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#991B1B]">
              <Landmark className="h-4 w-4" />
              753 v. Chr. · Gründung am Fluss Tiber
            </div>
            <span className="rounded-full bg-[#FEF2F2] px-3 py-1 font-mono text-[11px] font-extrabold text-[#991B1B]">
              „753 – Rom kroch aus dem Ei“
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
            Der Sage nach wurden die Zwillinge <strong>Romulus und Remus</strong> von einer{' '}
            <strong>Wölfin</strong> aufgezogen, bevor Romulus am Fluss <strong>Tiber</strong> die
            Stadt Rom gründete.
          </p>

          {/* Interaktiver Staatsform-Umschalter */}
          <div className="mt-4">
            <div className="text-[11px] font-extrabold text-[#6E6E73]">
              Klicke durch die 3 Staatsformen Roms:
            </div>
            <div className="mt-2 inline-flex flex-wrap rounded-full bg-[#EFEFF4] p-1">
              {(
                [
                  ['kingdom', '1 · Königszeit (753)'],
                  ['republic', '2 · Republik (509)'],
                  ['empire', '3 · Kaiserreich (27)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setGov(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                    gov === key ? 'bg-[#1D1D1F] text-white' : 'text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={gov}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ backgroundColor: activeGov.bg, borderColor: activeGov.border }}
            className="mt-3 rounded-2xl border p-4"
          >
            <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: activeGov.accent }}>
              {activeGov.period}
            </div>
            <h4 className="mt-0.5 text-sm font-extrabold text-[#1D1D1F]">{activeGov.title}</h4>
            <p className="mt-1 text-xs leading-relaxed font-semibold text-[#1D1D1F]">
              {activeGov.summary}
            </p>
            <ul className="mt-2 space-y-1 text-xs leading-relaxed font-medium text-[#515154]">
              {activeGov.bullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <SmartMediaImage
            src={IMG_WOLF}
            wikiTitle="Kapitolinische_Wölfin"
            wikiLang="de"
            alt="Die Kapitolinische Wölfin mit den Zwillingen Romulus und Remus"
            caption="Gründungsmythos Roms: Die Kapitolinische Wölfin zieht die Zwillinge Romulus und Remus auf."
            credit="Wikimedia Commons"
            aspectClass="aspect-[4/3]"
          />
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-xs leading-relaxed font-medium text-[#78350F]">
            <strong className="text-[#92400E]">Römischer Polytheismus:</strong> Die Römer glaubten an
            viele Götter und übernahmen viele von den <strong>Griechen</strong>. Ihr oberster Gott
            hieß <strong>Jupiter</strong> — er herrschte über <strong>Himmel und Blitz</strong>!
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 2 — Römische Ingenieurskunst: Aquädukte, Via Appia & Kolosseum
 * ============================================================================ */
const ROMAN_WONDERS = [
  {
    id: 'kolosseum',
    label: 'Kolosseum (Amphitheater)',
    badge: 'Größtes Amphitheater der Antike',
    img: IMG_COLOSSEUM,
    wikiTitle: 'Colosseum',
    wikiLang: 'en' as const,
    caption: 'Das Kolosseum in Rom: größtes Amphitheater der Antike mit ovaler Arena für Gladiatorenkämpfe.',
    headline: 'Freilichttheater ohne Dach für Tausende Zuschauer',
    detail:
      'Ein Amphitheater ist ein antikes römisches Freilichttheater ohne Dach, meist mit einer ovalen Arena. Im Kolosseum fanden spektakuläre Gladiatorenkämpfe statt — es bot Platz für tausende Zuschauer und war das größte Amphitheater der Antike.',
  },
  {
    id: 'aquaedukt',
    label: 'Aquädukte (Wasser)',
    badge: 'Meister der Wasserversorgung',
    img: IMG_AQUAEDUKT,
    wikiTitle: 'Pont_du_Gard',
    wikiLang: 'de' as const,
    caption: 'Römisches Aquädukt (Pont du Gard): frisches Wasser über kilometerlange steinerne Bogenbrücken.',
    headline: 'Frischwasser bis mitten in die Städte',
    detail:
      'Die Römer konnten besonders gut Aquädukte bauen: Diese gewaltigen Wasserleitungen mit genau berechnetem Gefälle dienten der zuverlässigen Wasserversorgung für Thermen, Brunnen und Haushalte.',
  },
  {
    id: 'via-appia',
    label: 'Via Appia (Straßennetz)',
    badge: '„Alle Wege führen nach Rom“',
    img: IMG_VIA_APPIA,
    wikiTitle: 'Via_Appia',
    wikiLang: 'de' as const,
    caption: 'Die antike Via Appia — gepflasterte Fernstraße für Legionen, Handel und Nachrichten.',
    headline: 'Warum „alle Wege nach Rom“ führen',
    detail:
      'Die Via Appia war eine der wichtigsten gepflasterten Straßen des Reiches. Das dichte römische Straßennetz verband alle Provinzen mit der Hauptstadt — daher stammt der weltberühmte Spruch „Alle Wege führen nach Rom“.',
  },
] as const

function Screen2EngineeringAndColosseum() {
  const [wonderId, setWonderId] = useState<string>('kolosseum')
  const active = ROMAN_WONDERS.find((w) => w.id === wonderId) ?? ROMAN_WONDERS[0]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309]">
            <Building2 className="h-4 w-4" />
            Römische Bau- &amp; Ingenieurskunst — Klicke alle 3 Meisterwerke an
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ROMAN_WONDERS.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setWonderId(w.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  wonderId === w.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <SmartMediaImage
            src={active.img}
            wikiTitle={active.wikiTitle}
            wikiLang={active.wikiLang}
            alt={active.label}
            caption={active.caption}
            credit="Wikimedia Commons"
            aspectClass="aspect-[4/3]"
          />

          <div className="flex flex-col justify-between gap-3">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#FDE68A] bg-[#FFFDF5] p-4"
            >
              <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#92400E]">
                {active.badge}
              </span>
              <h4 className="mt-2 text-base font-extrabold text-[#1D1D1F]">{active.headline}</h4>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
                {active.detail}
              </p>
            </motion.div>

            <SmartVideoPlayer
              videoId="nQni_uqjJ5k"
              start={0}
              end={135}
              title="Römisches Reich: Darum war es so erfolgreich"
              channel="MrWissen2go Geschichte | Terra X"
              segmentLabel="Erfolgsgeheimnisse: Straßen, Aquädukte & Macht"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 3 — Punische Kriege, Karthago & Hannibals Alpen-Zug (Option A + B)
 * ============================================================================ */
const MED_SITES = [
  {
    id: 'rom',
    label: 'Rom (Tiber)',
    sublabel: '753 v. Chr. · Hauptstadt',
    lon: 12.496,
    lat: 41.902,
    color: '#991B1B',
    headline: 'Zentrum der Republik & des späteren Weltreichs',
    detail:
      'Am Fluss Tiber gelegen. Von hier aus führte der Senat die drei Punischen Kriege gegen Karthago und machte Rom zur stärksten Macht im gesamten Mittelmeerraum.',
  },
  {
    id: 'karthago',
    label: 'Karthago (Nordafrika)',
    sublabel: '264–146 v. Chr.',
    lon: 10.323,
    lat: 36.853,
    color: '#B45309',
    headline: 'Roms größter Konkurrent im Mittelmeerraum',
    detail:
      'Zwischen 264 und 146 v. Chr. kämpften Rom und Karthago in den drei Punischen Kriegen um die Vorherrschaft. Am Ende gewann Rom alle drei Kriege und zerstörte Karthago vollständig.',
  },
  {
    id: 'alpen',
    label: 'Alpen-Übergang (Hannibal)',
    sublabel: 'Mit Kriegselefanten!',
    lon: 6.85,
    lat: 45.15,
    color: '#0071E3',
    headline: 'Hannibals spektakulärer Marsch über die Alpen',
    detail:
      'Der berühmte karthagische Feldherr Hannibal überraschte Rom, indem er mit einem ganzen Heer und Kriegselefanten über die vereisten Alpen nach Italien zog!',
  },
  {
    id: 'konstantinopel',
    label: 'Konstantinopel (Istanbul)',
    sublabel: 'Neue Hauptstadt (4. Jh.)',
    lon: 28.978,
    lat: 41.008,
    color: '#7C3AED',
    headline: 'Kaiser Konstantins neue Hauptstadt im Osten',
    detail:
      'Im 4. Jahrhundert machte Kaiser Konstantin Konstantinopel (heute Istanbul) zur neuen Hauptstadt des Reiches — später Zentrum des Oströmischen / Byzantinischen Reiches.',
  },
] as const

function Screen3PunicWarsAndMap() {
  const [siteId, setSiteId] = useState<string>('alpen')
  const active = MED_SITES.find((s) => s.id === siteId) ?? MED_SITES[0]

  const markers: GeoMarker[] = MED_SITES.map((s) => ({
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
      id: 'hannibal-route',
      points: [
        [10.323, 36.853],
        [-0.5, 38.5],
        [4.8, 43.9],
        [6.85, 45.15],
        [12.496, 41.902],
      ],
      color: '#0071E3',
      dashed: true,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0071E3]">
              <Swords className="h-4 w-4" />
              Die 3 Punischen Kriege (264 – 146 v. Chr.) &amp; der Mittelmeer-Atlas
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Verfolge <strong>Hannibals Route mit Elefanten über die Alpen</strong> (gestrichelt)
              und klicke alle 4 Schlüsselorte an!
            </p>
          </div>
          <span className="rounded-full bg-[#E8F2FC] px-3 py-1 font-mono text-[11px] font-extrabold text-[#0071E3]">
            Rom vs. Karthago
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <RealGeoMap
            center={[13.5, 41.5]}
            scale={1050}
            markers={markers}
            routes={routes}
            onMarkerClick={(m) => setSiteId(m.id)}
            heightClass="h-[320px]"
          />

          <div className="flex flex-col justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {MED_SITES.map((s) => (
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
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-black/[0.07] bg-[#F8FAFC] p-4"
            >
              <div className="font-mono text-[10px] font-extrabold uppercase" style={{ color: active.color }}>
                {active.label} · {active.sublabel}
              </div>
              <h4 className="mt-1 text-sm font-extrabold text-[#1D1D1F]">{active.headline}</h4>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#515154]">
                {active.detail}
              </p>
            </motion.div>

            <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5 text-xs leading-relaxed font-semibold text-[#14532D]">
              <strong>Ergebnis nach 146 v. Chr.:</strong> Rom gewann alle drei Punischen Kriege,
              zerstörte Karthago vollständig und stieg zur{' '}
              <strong>stärksten Macht im Mittelmeerraum</strong> auf!
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 4 — Julius Caesar, Iden des März (44 v. Chr.) & Augustus (27 v. Chr.)
 * ============================================================================ */
const CAESAR_STAGES = [
  {
    step: 1,
    badge: 'Aufstieg & Zitate',
    title: 'Julius Caesar wird Alleinherrscher',
    detail:
      'Durch militärische Erfolge und geschickte politische Bündnisse stieg Julius Caesar zum Alleinherrscher Roms auf. Von ihm stammt das berühmte „Veni, vidi, vici.“ (Ich kam, ich sah, ich siegte.) — und der Monat Juli ist nach ihm benannt!',
  },
  {
    step: 2,
    badge: '15. März 44 v. Chr.',
    title: 'Die „Iden des März“ & Attentäter Brutus',
    detail:
      'Am 15. März 44 v. Chr. fiel Caesar im Senat einem Attentat zum Opfer (u. a. durch Brutus). „Iden“ stand im römischen Kalender für die Monatsmitte — heute warnt man damit vor einer drohenden Gefahr! Der Satz „Auch du, Brutus?“ stammt wahrscheinlich nicht von Caesar selbst, sondern wurde durch Shakespeare berühmt.',
  },
  {
    step: 3,
    badge: 'Machtkämpfe → 27 v. Chr.',
    title: 'Octavian wird erster Kaiser: Augustus!',
    detail:
      'Nach Caesars Tod siegte in den Machtkämpfen sein Großneffe und Haupterbe Octavian. Im Jahr 27 v. Chr. wurde er als Augustus zum ersten Kaiser Roms (regierte gut 40 Jahre lang) — die Römische Republik endete endgültig!',
  },
] as const

function Screen4CaesarAndAugustus() {
  const [stageNum, setStageNum] = useState<number>(2)
  const active = CAESAR_STAGES.find((s) => s.step === stageNum) ?? CAESAR_STAGES[0]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#991B1B]">
            <Crown className="h-4 w-4" />
            Vom Ende der Republik zum ersten Kaiser (44 v. Chr. → 27 v. Chr.)
          </div>
          <span className="rounded-full bg-[#FEF2F2] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#B91C1C]">
            „Veni, vidi, vici“ · Monat Juli
          </span>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {CAESAR_STAGES.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStageNum(s.step)}
              className={`rounded-2xl border p-3 text-left transition ${
                stageNum === s.step
                  ? 'border-[#991B1B] bg-[#FEF2F2]'
                  : 'border-black/[0.07] bg-[#FAFAFC] hover:bg-[#F2F2F7]'
              }`}
            >
              <div className="font-mono text-[10px] font-extrabold text-[#B91C1C]">{s.badge}</div>
              <div className="mt-0.5 text-xs font-extrabold text-[#1D1D1F]">{s.title}</div>
            </button>
          ))}
        </div>

        <motion.div
          key={active.step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-[#FECACA] bg-[#FFF5F5] p-4"
        >
          <h4 className="text-sm font-extrabold text-[#1D1D1F]">{active.title}</h4>
          <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#515154]">
            {active.detail}
          </p>
        </motion.div>
      </div>

      {/* Caesar & Augustus Porträts */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_CAESAR}
            wikiTitle="Gaius_Iulius_Caesar"
            wikiLang="de"
            alt="Marmorbüste von Julius Caesar"
            caption="Julius Caesar — Alleinherrscher, Namensgeber des Monats Juli, ermordet an den Iden des März (15. März 44 v. Chr.)."
            credit="Wikimedia Commons"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
        </div>

        <div className="rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_AUGUSTUS}
            wikiTitle="Augustus"
            wikiLang="de"
            alt="Büste des ersten römischen Kaisers Augustus"
            caption="Octavian / Augustus — Großneffe & Haupterbe Caesars, ab 27 v. Chr. erster Kaiser Roms (regierte gut 40 Jahre lang)."
            credit="Wikimedia Commons · Glyptothek München"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 5 — WILDCARD: Trajan (117), Konstantin (313) & Römischer Macht-Simulator
 * ============================================================================ */
function Screen5TrajanKonstantinAndSim() {
  return (
    <div className="space-y-6">
      {/* Trajan 117 n. Chr. Karte + Kaiser Konstantin */}
      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_TRAJAN_MAP}
            wikiTitle="Roman_Empire"
            wikiLang="en"
            alt="Größte Ausdehnung des Römischen Reiches unter Kaiser Trajan im Jahr 117 n. Chr."
            caption="Um 117 n. Chr. erreichte das Römische Reich unter Kaiser Trajan seine größte Ausdehnung rund um das Mittelmeer!"
            credit="Wikimedia Commons · Tataryn"
            aspectClass="aspect-[16/10]"
            fit="contain"
          />
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <SmartMediaImage
            src={IMG_KONSTANTIN}
            wikiTitle="Konstantin_der_Große"
            wikiLang="de"
            alt="Statue Kaiser Konstantins des Großen"
            caption="Kaiser Konstantin (4. Jh.): Glaubensfreiheit für Christen (313 n. Chr.) & neue Hauptstadt Konstantinopel."
            credit="Wikimedia Commons · Musei Capitolini"
            aspectClass="aspect-[4/3]"
            fit="contain"
          />
          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-xs leading-relaxed font-semibold text-[#1E3A8A]">
            <strong>Doppel-Wende im 4. Jahrhundert:</strong> <strong>313 n. Chr.</strong> erlaubte
            Konstantin den Christen erstmals die freie Glaubensausübung (Durchbruch des Christentums!)
            und machte <strong>Konstantinopel</strong> (heute <strong>Istanbul</strong>) zur neuen
            Hauptstadt!
          </div>
        </div>
      </div>

      {/* Wildcard: Spielbarer Entscheidungs-Simulator */}
      <div className="rounded-3xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center gap-2 text-xs font-extrabold text-[#1D1D1F]">
          <Columns3 className="h-4 w-4 text-[#0071E3]" />
          Wildcard · Römischer Entscheidungs-Simulator: Wie veränderst du die Weltgeschichte?
        </div>

        <DecisionTreePlaybook
          startNodeId="start"
          nodes={{
            start: {
              id: 'start',
              situation: 'Wähle eine historische Schlüssel-Entscheidung im Römischen Reich:',
              choices: [
                {
                  label: '509 v. Chr. · Rom vertreibt den letzten König — welche Ordnung folgt?',
                  hint: 'Geburt der „res publica“',
                  nextNodeId: 'q-republic',
                },
                {
                  label: '15. März 44 v. Chr. · Caesars Ermordung — wer erbt die Macht?',
                  hint: 'Iden des März & Nachfolge',
                  nextNodeId: 'q-caesar',
                },
                {
                  label: '313 n. Chr. · Du bist Kaiser Konstantin — wie gehst du mit dem Christentum um?',
                  hint: 'Wende im 4. Jahrhundert',
                  nextNodeId: 'q-konstantin',
                },
              ],
            },
            'q-republic': {
              id: 'q-republic',
              situation: 'Der letzte König ist fort. Wer übernimmt das wichtigste politische Organ?',
              choices: [
                {
                  label: 'Republik („res publica“) mit Senat & mächtigen Patrizier-Familien',
                  hint: 'Historischer Weg Roms (509 v. Chr.)',
                  nextNodeId: 'win-republic',
                },
                {
                  label: 'Sofort einen neuen Erb-Kaiser ausrufen',
                  hint: 'Zu früh für das Kaiserreich!',
                  nextNodeId: 'weak-republic',
                },
              ],
            },
            'win-republic': {
              id: 'win-republic',
              situation: 'Treffer! Die Römische Republik entsteht (509 v. Chr.)',
              outcomeTone: 'strong',
              detail:
                '„Res publica“ = Sache des Volkes. Das wichtigste politische Organ wurde der Senat, dominiert von den reichen adligen Patriziern — bis 27 v. Chr.!',
              takeaway: 'Merksatz: 509 v. Chr. → Republik („res publica“), Senat & Patrizier.',
            },
            'weak-republic': {
              id: 'weak-republic',
              situation: 'Historisch verfrüht!',
              outcomeTone: 'risky',
              detail:
                'Die Römer hassten nach 509 v. Chr. jede Alleinherrschaft — erst fast 500 Jahre später (27 v. Chr.) wurde Augustus der erste Kaiser!',
              takeaway: 'Klicke „Einen Schritt zurück“ für den echten Weg der Republik.',
            },
            'q-caesar': {
              id: 'q-caesar',
              situation:
                'Brutus und Mitverschwörer haben Caesar an den Iden des März ermordet. Wer gewinnt den Machtkampf?',
              choices: [
                {
                  label: 'Caesars Großneffe & Haupterbe Octavian — wird 27 v. Chr. Kaiser Augustus',
                  hint: 'Historischer Sieger',
                  nextNodeId: 'win-caesar',
                },
                {
                  label: 'Die alte Republik kehrt für weitere 500 Jahre friedlich zurück',
                  hint: 'Hoffnung der Attentäter',
                  nextNodeId: 'weak-caesar',
                },
              ],
            },
            'win-caesar': {
              id: 'win-caesar',
              situation: 'Genau so kam es! 27 v. Chr. beginnt das Kaiserreich.',
              outcomeTone: 'strong',
              detail:
                'Octavian (später Augustus) setzte sich durch, wurde 27 v. Chr. erster römischer Kaiser und regierte gut 40 Jahre lang.',
              takeaway: 'Merksatz: 44 v. Chr. Iden des März → 27 v. Chr. Augustus = 1. Kaiser.',
            },
            'weak-caesar': {
              id: 'weak-caesar',
              situation: 'Die Rechnung der Attentäter ging nicht auf!',
              outcomeTone: 'risky',
              detail:
                'Statt die Republik zu retten, löste das Attentat neue Machtkämpfe aus, an deren Ende mit Augustus das Kaiserreich begann.',
              takeaway: 'Klicke „Einen Schritt zurück“ für den historischen Verlauf.',
            },
            'q-konstantin': {
              id: 'q-konstantin',
              situation: 'Wie prägst du im 4. Jahrhundert Religion und Hauptstadt des Römischen Reiches?',
              choices: [
                {
                  label: '313 n. Chr. freie Glaubensausübung für Christen + neue Hauptstadt Konstantinopel',
                  hint: 'Konstantins historische Doppel-Wende',
                  nextNodeId: 'win-konstantin',
                },
                {
                  label: 'Christentum dauerhaft verbieten und nur Rom als Hauptstadt zulassen',
                  hint: 'Alter Kurs',
                  nextNodeId: 'weak-konstantin',
                },
              ],
            },
            'win-konstantin': {
              id: 'win-konstantin',
              situation: 'Durchbruch des Christentums & Geburt Konstantinopels!',
              outcomeTone: 'strong',
              detail:
                '313 n. Chr. erlaubte Konstantin den Christen erstmals freie Glaubensausübung — und seine neue Hauptstadt Konstantinopel (heute Istanbul) überlebte als Zentrum von Byzanz noch rund 1.000 Jahre!',
              takeaway: 'Merksatz: Konstantin → 313 n. Chr. Christentum + Konstantinopel (Istanbul).',
            },
            'weak-konstantin': {
              id: 'weak-konstantin',
              situation: 'So verlief die Geschichte nicht!',
              outcomeTone: 'risky',
              detail:
                'Gerade Konstantins Entscheidung 313 n. Chr. verhalf dem Christentum zum historischen Durchbruch.',
              takeaway: 'Klicke „Einen Schritt zurück“ für Konstantins echte Entscheidung.',
            },
          }}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * SCREEN 6 — 395 Teilung & 476 n. Chr. Untergang Westroms vs. Byzanz
 * ============================================================================ */
function Screen6SplitAndFall() {
  return (
    <div className="space-y-6">
      {/* Westrom vs. Ostrom */}
      <BeforeAfterCompare
        sliderLabel="395 n. Chr.: Das Römische Reich wird in West & Ost geteilt"
        left={{
          title: 'Weströmisches Reich',
          badge: 'Untergang 476 n. Chr.',
          accent: '#DC2626',
          summary:
            'Das Weströmische Reich hielt dem Druck von außen nicht mehr stand und ging im Jahr 476 n. Chr. endgültig unter.',
          bullets: [
            'Hauptstadt im Westen: Rom',
            '476 n. Chr.: Germanen erobern Rom und setzen den letzten weströmischen Kaiser ab',
            'Gilt als symbolisches Ende der Antike in Westeuropa',
          ],
          metrics: [
            { label: 'Stabilität nach 395', value: 25 },
            { label: 'Überlebensdauer nach Teilung', value: 18 },
          ],
        }}
        right={{
          title: 'Oströmisches Reich (Byzanz)',
          badge: 'Bestand weiter!',
          accent: '#7C3AED',
          summary:
            'Das Oströmische Reich überstand das Jahr 476 problemlos und bestand als Byzantinisches Reich weiter.',
          bullets: [
            'Hauptstadt: Konstantinopel (heute Istanbul)',
            'Wurde auch „Byzantinisches Reich“ genannt',
            'Bewahrte römisches Recht, griechische Kultur & Christentum über Jahrhunderte',
          ],
          metrics: [
            { label: 'Stabilität nach 395', value: 88 },
            { label: 'Überlebensdauer nach Teilung', value: 96 },
          ],
        }}
      />

      {/* Gesamt-Zeitstrahl 753 v. Chr. -> 476 n. Chr. */}
      <CauseEffectFlow
        primaryLabel="Über 1.200 Jahre Rom auf einen Blick (753 v. Chr. → 476 n. Chr.)"
        primarySteps={[
          {
            id: 'r-753',
            badge: '753 v. Chr.',
            title: 'Gründung Roms am Tiber',
            summary: 'Romulus & Remus · Königszeit.',
            detail: '„753 – Rom kroch aus dem Ei.“ Zunächst regierten Könige.',
            accent: '#B45309',
          },
          {
            id: 'r-509',
            badge: '509 v. Chr.',
            title: 'Beginn der Republik („res publica“)',
            summary: 'Letzter König vertrieben · Senat & Patrizier.',
            detail: '264–146 v. Chr.: Sieg in den 3 Punischen Kriegen gegen Karthago & Hannibal.',
            accent: '#0071E3',
          },
          {
            id: 'r-44-27',
            badge: '44 → 27 v. Chr.',
            title: 'Caesars Tod → Kaiser Augustus',
            summary: 'Iden des März (15. März 44) · 27 v. Chr. 1. Kaiser.',
            detail: 'Republik endet; Augustus regiert gut 40 Jahre; 117 n. Chr. größte Ausdehnung unter Trajan.',
            accent: '#991B1B',
          },
          {
            id: 'r-313-395',
            badge: '313 & 395 n. Chr.',
            title: 'Konstantin & Reichsteilung',
            summary: 'Christentum erlaubt · Konstantinopel · West/Ost-Teilung.',
            detail: '313 Durchbruch des Christentums; 395 Teilung in West- und Ostrom.',
            accent: '#7C3AED',
          },
          {
            id: 'r-476',
            badge: '476 n. Chr.',
            title: 'Untergang Westroms · Byzanz lebt weiter',
            summary: 'Germanen erobern Rom & setzen letzten Kaiser ab.',
            detail: 'Das Oströmische Reich überlebt als Byzantinisches Reich.',
            accent: '#DC2626',
          },
        ]}
      />

      <div className="rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xs">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#1D1D1F]">
          <Shield className="h-4 w-4 text-[#7C3AED]" />
          Video-Vertiefung: Teilung des Römischen Reichs &amp; Byzanz
        </div>
        <SmartVideoPlayer
          videoId="37vW5I4p6H0"
          start={0}
          end={140}
          title="Teilung des Römischen Reichs"
          channel="MrWissen2go Geschichte | Terra X"
          segmentLabel="Warum 395 geteilt wurde & warum Ostrom überlebte"
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * LESSON DEFINITION
 * ============================================================================ */
const dasRoemischeReichLesson: LessonDefinition = {
  id: 'geschichte-das-roemische-reich',
  slug: 'das-roemische-reich',
  categoryId: 'geschichte',
  title: 'Das Römische Reich',
  subtitle: 'Von Romulus & der Republik über Hannibal, Caesar & Augustus bis zu Konstantin & 476 n. Chr.',
  eraOrContext: '753 v. Chr. – 476 n. Chr. (West) · Mittelmeerraum',
  estimatedMinutes: 16,
  difficulty: 'Einstieg',
  xpReward: 170,
  heroMedia: {
    src: IMG_COLOSSEUM,
    wikiTitle: 'Colosseum',
    wikiLang: 'en',
    alt: 'Das Kolosseum in Rom — größtes Amphitheater der Antike',
    credit: 'Wikimedia Commons · Jebulon',
  },
  keyTakeaways: [
    'Gründung Roms der Legende nach 753 v. Chr. am Tiber („753 – Rom kroch aus dem Ei“, Romulus & Remus); 509 v. Chr. Vertreibung des letzten Königs → Republik („res publica“ = Sache des Volkes, dominiert von Patriziern & Senat).',
    'Polytheismus mit oberstem Gott Jupiter (Himmel & Blitz); Meister der Baukunst: Aquädukte (Wasser), Via Appia („Alle Wege führen nach Rom“) & das Kolosseum (größtes Amphitheater der Antike für Gladiatorenkämpfe).',
    '264–146 v. Chr.: Sieg in den drei Punischen Kriegen gegen Karthago (trotz Hannibals Elefanten-Zug über die Alpen) → Rom zerstört Karthago und wird stärkste Macht im Mittelmeerraum.',
    'Julius Caesar („Veni, vidi, vici“, Monat Juli) wird Alleinherrscher und am 15. März 44 v. Chr. („Iden des März“, u. a. Brutus) ermordet; sein Großneffe Octavian wird 27 v. Chr. als Augustus erster Kaiser (regiert gut 40 Jahre).',
    'Größte Ausdehnung unter Trajan (um 117 n. Chr.); Konstantin erlaubt 313 n. Chr. das Christentum und macht Konstantinopel (heute Istanbul) zur Hauptstadt; 395 Teilung in West & Ost; 476 n. Chr. geht Westrom durch Germanen unter, Ostrom lebt als Byzantinisches Reich weiter.',
  ],
  screens: [
    {
      id: 'entstehung-und-republik',
      title: 'Entstehung Roms & die Republik',
      subtitle: '753 v. Chr. am Tiber, Romulus & Remus, 509 Republik (Patrizier, Senat) & Jupiter',
      badge: 'Ursprung',
      component: Screen1OriginAndRepublic,
    },
    {
      id: 'ingenieurskunst-und-kolosseum',
      title: 'Aquädukte, Via Appia & Kolosseum',
      subtitle: 'Römische Baukunst, Amphitheater & „Alle Wege führen nach Rom“',
      badge: 'Baukunst',
      component: Screen2EngineeringAndColosseum,
    },
    {
      id: 'punische-kriege-und-hannibal',
      title: 'Karthago, Hannibal & die Weltmacht',
      subtitle: 'Die 3 Punischen Kriege (264–146 v. Chr.) & Elefanten über die Alpen',
      badge: 'Weltmacht',
      component: Screen3PunicWarsAndMap,
    },
    {
      id: 'caesar-und-augustus',
      title: 'Julius Caesar & Kaiser Augustus',
      subtitle: 'Iden des März (15. März 44 v. Chr.), Brutus, „Veni, vidi, vici“ & 27 v. Chr.',
      badge: 'Machtwechsel',
      component: Screen4CaesarAndAugustus,
    },
    {
      id: 'trajan-konstantin-simulator',
      title: 'Trajan, Konstantin & Macht-Simulator',
      subtitle: 'Wildcard: Weltreich 117 n. Chr., Christentum 313, Konstantinopel & 3 Entscheidungen',
      badge: 'Wildcard',
      component: Screen5TrajanKonstantinAndSim,
    },
    {
      id: 'teilung-und-untergang',
      title: 'Teilung 395 & Untergang 476 n. Chr.',
      subtitle: 'Westrom fällt an Germanen · Ostrom überlebt als Byzantinisches Reich',
      badge: 'Ende & Erbe',
      component: Screen6SplitAndFall,
    },
  ],
  quizzes: [
    {
      id: 'rom-map-rom',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt: 'Setze den Pin auf die Hauptstadt Rom am Fluss Tiber (Mittelitalien)!',
      hint: 'An der Westküste in der Mitte des italienischen Stiefels.',
      target: { label: 'Rom (am Fluss Tiber)', lon: 12.496, lat: 41.902 },
      toleranceKm: 200,
      mapView: { center: [13.5, 41.5], scale: 1050 },
      contextPins: [
        { label: 'Karthago', lon: 10.323, lat: 36.853, muted: true },
        { label: 'Konstantinopel (Istanbul)', lon: 28.978, lat: 41.008, muted: true },
      ],
      explanation:
        'Rom wurde der Legende nach 753 v. Chr. am Fluss Tiber gegründet und wuchs von hier zum Weltreich rund ums Mittelmeer.',
    },
    {
      id: 'rom-map-karthago',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt: 'Wo lag Karthago — Roms mächtigster Konkurrent in den drei Punischen Kriegen?',
      hint: 'An der nordafrikanischen Küste (heutiges Tunesien), direkt gegenüber von Sizilien.',
      target: { label: 'Karthago (Nordafrika)', lon: 10.323, lat: 36.853 },
      toleranceKm: 260,
      mapView: { center: [13.5, 41.5], scale: 1050 },
      contextPins: [
        { label: 'Rom', lon: 12.496, lat: 41.902, muted: true },
        { label: 'Alpen-Übergang', lon: 6.85, lat: 45.15, muted: true },
      ],
      explanation:
        'Karthago lag an der Küste Nordafrikas. Nach drei Punischen Kriegen (264–146 v. Chr.) zerstörte Rom Karthago vollständig.',
    },
    {
      id: 'rom-map-konstantinopel',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'map-pin',
      prompt: 'Markiere Konstantinopel (heute Istanbul) — die neue Hauptstadt unter Kaiser Konstantin!',
      hint: 'Ganz im Osten am Übergang zwischen Europa und Asien (Bosporus / heutige Türkei).',
      target: { label: 'Konstantinopel (heute Istanbul)', lon: 28.978, lat: 41.008 },
      toleranceKm: 260,
      mapView: { center: [16.5, 41.0], scale: 980 },
      contextPins: [
        { label: 'Rom', lon: 12.496, lat: 41.902, muted: true },
        { label: 'Karthago', lon: 10.323, lat: 36.853, muted: true },
      ],
      explanation:
        'Kaiser Konstantin machte im 4. Jahrhundert Konstantinopel (heute Istanbul) zur neuen Hauptstadt — später Zentrum des Byzantinischen Reiches!',
    },
    {
      id: 'rom-timeline-full',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'timeline-sort',
      prompt: 'Bringe diese 5 Meilensteine des Römischen Reiches in die exakte zeitliche Reihenfolge!',
      explanation:
        '753 v. Chr. Gründung → 509 v. Chr. Republik → 44 v. Chr. Caesars Ermordung → 27 v. Chr. Augustus 1. Kaiser → 476 n. Chr. Untergang Westroms.',
      items: [
        {
          id: 'tl-753',
          label: 'Gründung Roms am Tiber (Romulus & Remus)',
          sublabel: 'Beginn der Königszeit',
          revealLabel: '753 v. Chr.',
          order: 0,
        },
        {
          id: 'tl-509',
          label: 'Vertreibung des letzten Königs → Römische Republik',
          sublabel: '„res publica“ · Senat & Patrizier',
          revealLabel: '509 v. Chr.',
          order: 1,
        },
        {
          id: 'tl-44',
          label: 'Attentat auf Julius Caesar an den „Iden des März“',
          sublabel: '15. März · u. a. Brutus',
          revealLabel: '44 v. Chr.',
          order: 2,
        },
        {
          id: 'tl-27',
          label: 'Augustus (Octavian) wird erster Kaiser Roms',
          sublabel: 'Ende der Republik · Beginn Kaiserreich',
          revealLabel: '27 v. Chr.',
          order: 3,
        },
        {
          id: 'tl-476',
          label: 'Germanen erobern Rom → Untergang des Weströmischen Reiches',
          sublabel: 'Ostrom besteht als Byzanz weiter',
          revealLabel: '476 n. Chr.',
          order: 4,
        },
      ],
    },
    {
      id: 'rom-slider-753',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr v. Chr. wurde Rom der Legende nach gegründet? (Denke an die Eselsbrücke!)',
      hint: '„… – Rom kroch aus dem Ei!“',
      min: 400,
      max: 1000,
      step: 1,
      unit: 'v. Chr.',
      targetValue: 753,
      tolerance: 15,
      formatAsBCE: true,
      explanation: '753 v. Chr.! Mit der berühmten Eselsbrücke: „753 – Rom kroch aus dem Ei.“',
    },
    {
      id: 'rom-slider-trajan-117',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'Um welches Jahr n. Chr. erreichte das Römische Reich unter Kaiser Trajan seine größte Ausdehnung?',
      hint: 'Im frühen 2. Jahrhundert nach Christus — knapp 100 Jahre nach Augustus.',
      min: 0,
      max: 400,
      step: 1,
      unit: 'n. Chr.',
      targetValue: 117,
      tolerance: 18,
      explanation:
        'Um das Jahr 117 n. Chr. erreichte das Römische Reich unter Kaiser Trajan seine maximale Ausdehnung rund um das Mittelmeer!',
    },
    {
      id: 'rom-slider-fall-476',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'slider-estimate',
      prompt: 'In welchem Jahr n. Chr. ging das Weströmische Reich unter, als Germanen Rom eroberten?',
      hint: 'Rund 80 Jahre nach der Reichsteilung von 395 n. Chr.',
      min: 300,
      max: 600,
      step: 1,
      unit: 'n. Chr.',
      targetValue: 476,
      tolerance: 15,
      explanation:
        'Im Jahr 476 n. Chr.! Germanen eroberten Rom und setzten den letzten weströmischen Kaiser ab, während Ostrom als Byzantinisches Reich weiterbestand.',
    },
    {
      id: 'rom-connect-key-figures',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'visual-connect',
      prompt: 'Verknüpfe diese vier Schlüsselpersönlichkeiten der römischen Geschichte mit ihrer historischen Rolle:',
      explanation:
        'Hannibal (Alpen-Elefanten), Julius Caesar (Iden des März), Augustus (erster Kaiser) und Konstantin (313 Christentum & Konstantinopel) prägen die vier großen Epochen.',
      leftColumnTitle: 'Persönlichkeit',
      rightColumnTitle: 'Historische Bedeutung',
      pairs: [
        {
          id: 'rf-hannibal',
          left: 'Hannibal (Karthago)',
          right: 'Zog mit Elefanten über die Alpen gegen Rom',
        },
        {
          id: 'rf-caesar',
          left: 'Julius Caesar',
          right: 'Alleinherrscher · „Veni, vidi, vici“ · 44 v. Chr. ermordet',
        },
        {
          id: 'rf-augustus',
          left: 'Augustus (Octavian)',
          right: 'Ab 27 v. Chr. erster römischer Kaiser (regierte ~40 J.)',
        },
        {
          id: 'rf-konstantin',
          left: 'Kaiser Konstantin',
          right: '313 n. Chr. Christentum erlaubt & Konstantinopel',
        },
      ],
    },
    {
      id: 'rom-tf-shakespeare-brutus',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'true-false',
      contextBadge: 'Quellenkritik',
      prompt: 'Fakt oder Mythos zu Julius Caesars berühmtem letzten Satz?',
      statement:
        'Der berühmte Satz „Auch du, Brutus?“ stammt wahrscheinlich nicht von Caesar selbst, sondern wurde erst durch William Shakespeare weltberühmt.',
      isTrue: true,
      explanation:
        'Fakt! Brutus war zwar einer der Attentäter an den Iden des März (15. März 44 v. Chr.), doch der Satz „Auch du, Brutus?“ wurde erst durch Shakespeare berühmt.',
    },
    {
      id: 'rom-mc-res-publica',
      lessonId: 'geschichte-das-roemische-reich',
      categoryId: 'geschichte',
      type: 'multiple-choice',
      contextLabel: 'Römische Republik (ab 509 v. Chr.)',
      prompt: 'Was bedeutet der lateinische Begriff „res publica“, von dem das Wort „Republik“ stammt?',
      options: [
        { id: 'a', label: '„Sache des Volkes“ — Politik im Namen der Bürger' },
        { id: 'b', label: '„Herrschaft der Könige“' },
        { id: 'c', label: '„Gesetz der Götter“' },
        { id: 'd', label: '„Alle Wege nach Rom“' },
      ],
      correctOptionId: 'a',
      explanation:
        '„Res publica“ heißt „Sache des Volkes“ — praktisch dominierten in der Römischen Republik aber vor allem die reichen adligen Patrizier und der Senat.',
    },
  ],
}

export default dasRoemischeReichLesson
