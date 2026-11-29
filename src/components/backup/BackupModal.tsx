import {
  CheckCircle2,
  Cloud,
  Copy,
  Download,
  Flame,
  FolderOpen,
  PlaySquare,
  RefreshCw,
  Smartphone,
  Snowflake,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import QRCode from 'qrcode'
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { VERCEL_APP_URL } from '../../lib/cloudSync'
import { ALL_WEEKDAYS, WEEKDAY_FULL_DE, WEEKDAY_SHORT_DE } from '../../lib/streak'
import { useYunoStore } from '../../store/useYunoStore'

interface BackupModalProps {
  open: boolean
  onClose: () => void
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const {
    isDesktopApp,
    desktopDataPath,
    cloudStatus,
    cloudLastSyncedAt,
    cloudError,
    syncNow,
    streakSettings,
    freezesRemaining,
    updateStreakSettings,
    exportBackupJson,
    importBackupJson,
    resetAllProgress,
  } = useYunoStore()

  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    QRCode.toDataURL(VERCEL_APP_URL, {
      width: 220,
      margin: 1,
      color: { dark: '#1D1D1F', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url)
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl(null)
      })
    return () => {
      cancelled = true
    }
  }, [open])

  if (!open) return null

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(VERCEL_APP_URL)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      setStatus({ type: 'err', text: 'Kopieren fehlgeschlagen.' })
    }
  }

  const handleDownload = async () => {
    const json = exportBackupJson()
    if (window.yunoDesktop?.exportBackupDialog) {
      const res = await window.yunoDesktop.exportBackupDialog(json)
      if (res.ok) {
        setStatus({ type: 'ok', text: `Backup gespeichert: ${res.filePath ?? ''}` })
      }
      return
    }

    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStamp = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `yuno-2-backup-${dateStamp}.json`
    a.click()
    URL.revokeObjectURL(url)
    setStatus({ type: 'ok', text: 'Backup-Datei erfolgreich heruntergeladen.' })
  }

  const handleImportClick = async () => {
    if (window.yunoDesktop?.importBackupDialog) {
      const res = await window.yunoDesktop.importBackupDialog()
      if (res.ok && res.content) {
        const result = importBackupJson(res.content)
        if (result.ok) {
          setStatus({ type: 'ok', text: 'Backup erfolgreich wiederhergestellt!' })
        } else {
          setStatus({ type: 'err', text: result.error ?? 'Import fehlgeschlagen.' })
        }
      }
      return
    }
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const result = importBackupJson(String(reader.result ?? ''))
      if (result.ok) {
        setStatus({ type: 'ok', text: 'Backup erfolgreich wiederhergestellt!' })
      } else {
        setStatus({ type: 'err', text: result.error ?? 'Import fehlgeschlagen.' })
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-md">
      <div className="apple-card max-h-[92dvh] w-full max-w-lg space-y-5 overflow-y-auto rounded-[28px] p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-apple-display text-lg text-[#1D1D1F]">
              Einstellungen, Vercel-Sync &amp; Backup
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Automatischer Echtzeit-Sync für Mac, iPhone &amp; iPad.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#515154] hover:bg-[#E5E5EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ============================================================
            1. ZERO-CONFIG AUTOMATIC VERCEL CLOUD SYNC
           ============================================================ */}
        <div className="space-y-3.5 rounded-2xl border border-[#0071E3]/20 bg-[#F2F8FF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D1D1F]">
              <Cloud className="h-4 w-4 text-[#0071E3]" />
              <span>Vercel Cloud-Sync (Mac, iPhone &amp; iPad)</span>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                cloudStatus === 'synced'
                  ? 'bg-[#DCFCE7] text-[#15803D]'
                  : cloudStatus === 'syncing'
                    ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
              }`}
            >
              {cloudStatus === 'synced'
                ? 'Automatisch synchron'
                : cloudStatus === 'syncing'
                  ? 'Synchronisiere…'
                  : cloudStatus === 'offline'
                    ? 'Offline'
                    : 'Fehler'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#515154]">
              {cloudLastSyncedAt
                ? `Zuletzt synchronisiert: ${new Date(cloudLastSyncedAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr`
                : 'Synchronisiert automatisch XP, Streak, Freezes, Lektionen & Bücher'}
            </span>
            <button
              type="button"
              onClick={() => void syncNow()}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#0071E3] ring-1 ring-black/[0.06] hover:bg-[#E8F2FC]"
            >
              <RefreshCw className={`h-3 w-3 ${cloudStatus === 'syncing' ? 'animate-spin' : ''}`} />
              <span>Jetzt syncen</span>
            </button>
          </div>

          {/* Direct QR Code to https://yuno-2.vercel.app for iPhone & iPad */}
          <div className="grid items-center gap-4 rounded-2xl bg-white p-3.5 ring-1 ring-black/[0.06] sm:grid-cols-[132px_1fr]">
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt="QR-Code zu https://yuno-2.vercel.app"
                className="mx-auto h-32 w-32 rounded-xl border border-black/[0.06]"
              />
            )}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#1D1D1F]">
                <Smartphone className="h-3.5 w-3.5 text-[#0071E3]" />
                <span>Auf iPhone &amp; iPad öffnen</span>
              </div>
              <p className="text-[11px] leading-relaxed font-medium text-[#515154]">
                Scanne den QR-Code oder öffne <strong>yuno-2.vercel.app</strong> in Safari. Alles
                synchronisiert sich <strong>sofort &amp; ohne Anmeldung</strong>. Über{' '}
                <strong>Teilen → Zum Home-Bildschirm</strong> hast du es wie eine echte App.
              </p>
              <button
                type="button"
                onClick={() => void handleCopyUrl()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F2F7] px-3 py-1.5 text-[11px] font-bold text-[#1D1D1F] hover:bg-[#E5E5EA]"
              >
                <Copy className="h-3 w-3" />
                <span>{copiedLink ? 'Link kopiert!' : 'yuno-2.vercel.app kopieren'}</span>
              </button>
            </div>
          </div>

          {cloudError && <p className="text-[11px] font-bold text-[#DC2626]">{cloudError}</p>}
        </div>

        {/* ============================================================
            2. STREAK & WEEKLY FREEZE SETTINGS
           ============================================================ */}
        <div className="space-y-4 rounded-2xl border border-black/[0.07] bg-[#FAFAFC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D1D1F]">
              <Flame className="h-4 w-4 text-[#FF6B00]" />
              <span>Lernserie &amp; 2 Streak-Freezes / Woche</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0284C7]">
              <Snowflake className="h-3 w-3" />
              {freezesRemaining}/{streakSettings.weeklyFreezesMax} verfügbar
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#1D1D1F]">
              <span>Wochenstart</span>
              <span className="text-[#0071E3]">{WEEKDAY_FULL_DE[streakSettings.weekStartDay]}</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {ALL_WEEKDAYS.map((day) => {
                const active = streakSettings.weekStartDay === day
                return (
                  <button
                    key={`start-${day}`}
                    type="button"
                    onClick={() => updateStreakSettings({ weekStartDay: day })}
                    className={`rounded-xl py-1.5 text-xs font-extrabold transition ${
                      active
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-white text-[#515154] ring-1 ring-black/[0.06] hover:bg-[#EFEFF4]'
                    }`}
                  >
                    {WEEKDAY_SHORT_DE[day]}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#1D1D1F]">
              <span>2 Streak-Freezes auffüllen am</span>
              <span className="text-[#0284C7]">
                jeden {WEEKDAY_FULL_DE[streakSettings.freezeRefillDay]}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {ALL_WEEKDAYS.map((day) => {
                const active = streakSettings.freezeRefillDay === day
                return (
                  <button
                    key={`refill-${day}`}
                    type="button"
                    onClick={() => updateStreakSettings({ freezeRefillDay: day })}
                    className={`rounded-xl py-1.5 text-xs font-extrabold transition ${
                      active
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-white text-[#515154] ring-1 ring-black/[0.06] hover:bg-[#EFEFF4]'
                    }`}
                  >
                    {WEEKDAY_SHORT_DE[day]}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ============================================================
            3. DESKTOP APP & LOCAL BACKUP
           ============================================================ */}
        {isDesktopApp && (
          <div className="space-y-2.5 rounded-2xl border border-black/[0.06] bg-[#F5F5F7] p-3.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-extrabold text-[#1D1D1F]">Lokale Desktop-Datenbank</span>
              <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-extrabold text-[#15803D]">
                Update-sicher
              </span>
            </div>
            {desktopDataPath && (
              <p className="break-all font-mono text-[10px] text-[#6E6E73]">{desktopDataPath}</p>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => void window.yunoDesktop?.revealDataFile()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#1D1D1F] shadow-2xs ring-1 ring-black/[0.06] hover:bg-[#EFEFF4]"
              >
                <FolderOpen className="h-3.5 w-3.5 text-[#0071E3]" />
                <span>Im Finder zeigen</span>
              </button>
              <button
                type="button"
                onClick={() => void window.yunoDesktop?.openYouTubeLogin()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#1D1D1F] shadow-2xs ring-1 ring-black/[0.06] hover:bg-[#EFEFF4]"
              >
                <PlaySquare className="h-3.5 w-3.5 text-[#DC2626]" />
                <span>YouTube Premium anmelden</span>
              </button>
            </div>
          </div>
        )}

        <div className="grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void handleDownload()}
            className="flex items-center justify-center gap-2 rounded-full bg-[#0071E3] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0077ED]"
          >
            <Download className="h-4 w-4" />
            <span>JSON exportieren</span>
          </button>

          <button
            type="button"
            onClick={() => void handleImportClick()}
            className="flex items-center justify-center gap-2 rounded-full bg-[#F2F2F7] px-4 py-3 text-xs font-bold text-[#1D1D1F] transition hover:bg-[#E5E5EA]"
          >
            <Upload className="h-4 w-4" />
            <span>JSON importieren</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {status && (
          <div
            className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${
              status.type === 'ok'
                ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                : 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status.text}</span>
          </div>
        )}

        <div className="border-t border-black/[0.06] pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Gesamten Lernstand zurücksetzen</span>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FEF2F2] p-3 text-xs">
              <span className="font-semibold text-[#7F1D1D]">Wirklich alles löschen?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full bg-white px-3 py-1 font-bold text-[#1D1D1F]"
                >
                  Abbrechen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetAllProgress()
                    setConfirmReset(false)
                    setStatus({ type: 'ok', text: 'Lernstand wurde zurückgesetzt.' })
                  }}
                  className="rounded-full bg-[#DC2626] px-3 py-1 font-bold text-white"
                >
                  Löschen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
