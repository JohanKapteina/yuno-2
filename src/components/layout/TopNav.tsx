import { motion } from 'framer-motion'
import {
  BookMarked,
  Cloud,
  CloudOff,
  Compass,
  Flame,
  Layers,
  RefreshCw,
  Settings,
  Snowflake,
  Sparkles,
} from 'lucide-react'
import { WEEKDAY_FULL_DE } from '../../lib/streak'
import { useYunoStore } from '../../store/useYunoStore'

export interface ReviewFilterPreset {
  scope: 'all' | 'lessons' | 'books' | 'book'
  lessonId?: string
  bookId?: string
  chapterId?: string
  systemId?: string
  autoStart?: boolean
}

export type ActiveRoute =
  | { view: 'dashboard' }
  | { view: 'lesson'; lessonId: string }
  | { view: 'library' }
  | { view: 'book'; bookId: string }
  | { view: 'review'; preset?: ReviewFilterPreset }

interface TopNavProps {
  route: ActiveRoute
  onNavigate: (next: ActiveRoute) => void
  onOpenBackup: () => void
}

export function TopNav({ route, onNavigate, onOpenBackup }: TopNavProps) {
  const {
    state,
    dailyDose,
    streakSettings,
    freezesRemaining,
    isTodayCompleted,
    cloudStatus,
    openStreakCalendar,
  } = useYunoStore()
  const isMacElectron =
    typeof window !== 'undefined' &&
    Boolean(window.yunoDesktop?.isElectron && window.yunoDesktop?.platform === 'darwin')

  return (
    <header
      className={`sticky top-0 z-40 border-b border-black/[0.06] bg-white/88 backdrop-blur-2xl ${
        isMacElectron ? 'electron-drag-region' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 py-2.5 pr-3 sm:flex-nowrap sm:gap-3 sm:py-3 sm:pr-6 ${
          isMacElectron ? 'pl-22 sm:pl-24' : 'pl-3 sm:pl-6'
        }`}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate({ view: 'dashboard' })}
          className="electron-no-drag group flex items-center gap-2 text-left"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1D1D1F] text-white shadow-xs transition group-hover:scale-105 sm:h-9 sm:w-9 sm:rounded-2xl">
            <Compass className="h-4 w-4 text-white transition-transform duration-300 group-hover:rotate-45 sm:h-5 sm:w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-apple-black text-base text-[#1D1D1F] sm:text-lg">Yuno</span>
              <span className="rounded-full bg-[#F2F2F7] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#515154]">
                2.0
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-[#86868B] xl:block">
              Wissensatlas &amp; Bibliothek
            </p>
          </div>
        </button>

        {/* ALWAYS-VISIBLE Streak + Freezes + XP + Cloud Sync + Settings (mobile order 2, desktop order 3) */}
        <div className="electron-no-drag flex items-center gap-1.5 sm:order-3">
          <button
            type="button"
            onClick={openStreakCalendar}
            className="relative inline-flex items-center gap-1 rounded-full bg-[#FFF3E6] px-2.5 py-1.5 text-xs font-extrabold text-[#D95300] transition hover:bg-[#FFE6CC]"
            title={
              isTodayCompleted
                ? 'Streak-Kalender öffnen (heute erledigt ✓)'
                : 'Streak-Kalender öffnen (heute +1 Tag bereit!)'
            }
          >
            <motion.span
              animate={
                state.streakDays > 0
                  ? { scale: [1, 1.18, 0.96, 1.1, 1], rotate: [-3, 4, -2, 0] }
                  : undefined
              }
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Flame
                className={`h-3.5 w-3.5 ${
                  state.streakDays > 0 ? 'fill-[#FF6B00] text-[#FF6B00]' : 'text-[#FF9500]'
                }`}
              />
            </motion.span>
            <span className="tabular-nums">{state.streakDays}d</span>
            {!isTodayCompleted && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FF6B00] ring-2 ring-white"
                title="Heute noch offen"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2 py-1.5 text-xs font-extrabold text-[#0284C7] transition hover:bg-[#BAE6FD]"
            title={`${freezesRemaining} von ${streakSettings.weeklyFreezesMax} Streak-Freezes (Auffüllung jeden ${WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]})`}
          >
            <Snowflake className="h-3.5 w-3.5" />
            <span className="tabular-nums">{freezesRemaining}</span>
          </button>

          <div
            className="inline-flex items-center gap-1 rounded-full bg-[#E8F2FC] px-2.5 py-1.5 text-xs font-extrabold text-[#0071E3]"
            title="Gesammelte Erfahrungspunkte (Lektionen & Bibliothek)"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
            <span className="tabular-nums">{state.xp.toLocaleString('de-DE')} XP</span>
          </div>

          <button
            type="button"
            onClick={onOpenBackup}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
              cloudStatus === 'synced'
                ? 'bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]'
                : cloudStatus === 'syncing'
                  ? 'bg-[#E8F2FC] text-[#0071E3]'
                  : cloudStatus === 'offline' || cloudStatus === 'error'
                    ? 'bg-[#FEF3C7] text-[#B45309]'
                    : 'bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]'
            }`}
            title={
              cloudStatus === 'synced'
                ? 'Cloud-Sync aktiv (Mac, iPhone & iPad)'
                : cloudStatus === 'syncing'
                  ? 'Synchronisiere…'
                  : cloudStatus === 'offline'
                    ? 'Offline — wird automatisch synchronisiert sobald wieder online'
                    : 'Cloud-Sync einrichten (Mac, iPhone & iPad)'
            }
            aria-label="Cloud-Sync Status"
          >
            {cloudStatus === 'syncing' ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : cloudStatus === 'offline' || cloudStatus === 'error' ? (
              <CloudOff className="h-3.5 w-3.5" />
            ) : (
              <Cloud className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#515154] transition hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
            title="Einstellungen, Cloud-Sync & Backup"
            aria-label="Einstellungen & Cloud-Sync öffnen"
          >
            <Settings className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3-Area Segmented Control: Lektionen | Bibliothek | Wiederholung */}
        <nav className="electron-no-drag flex w-full items-center justify-center gap-1 rounded-full bg-[#EFEFF4] p-1 sm:order-2 sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'dashboard' })}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition sm:flex-none sm:px-3.5 sm:text-sm ${
              route.view === 'dashboard' || route.view === 'lesson'
                ? 'bg-white text-[#1D1D1F] shadow-xs'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Lektionen</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'library' })}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition sm:flex-none sm:px-3.5 sm:text-sm ${
              route.view === 'library' || route.view === 'book'
                ? 'bg-white text-[#1D1D1F] shadow-xs'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Bibliothek</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'review' })}
            className={`relative inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition sm:flex-none sm:px-3.5 sm:text-sm ${
              route.view === 'review'
                ? 'bg-white text-[#1D1D1F] shadow-xs'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Wiederholung</span>
            {!dailyDose.completedToday && dailyDose.remainingToday > 0 && dailyDose.recommended && (
              <span
                className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF3B30] px-1.5 font-mono text-[11px] font-bold text-white"
                title={`Deine Daily Dose heute: ${dailyDose.remainingToday} Karten`}
              >
                {dailyDose.remainingToday}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
