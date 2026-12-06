import { useState } from 'react'
import { getBookById } from './books/registry'
import { BackupModal } from './components/backup/BackupModal'
import { DashboardView } from './components/dashboard/DashboardView'
import { TopNav } from './components/layout/TopNav'
import type { ActiveRoute } from './components/layout/TopNav'
import { LessonPlayerView } from './components/lesson/LessonPlayerView'
import { BookDetailView } from './components/library/BookDetailView'
import { BookshelfView } from './components/library/BookshelfView'
import { ReviewFolderView } from './components/review/ReviewFolderView'
import { StreakCalendarModal } from './components/ui/StreakCalendarModal'
import { StreakCelebration } from './components/ui/StreakCelebration'
import { getLessonById } from './lessons/registry'
import { YunoStoreProvider } from './store/useYunoStore'

function YunoShell() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'dashboard' })
  const [backupOpen, setBackupOpen] = useState(false)

  const activeLesson = route.view === 'lesson' ? getLessonById(route.lessonId) : undefined
  const activeBook = route.view === 'book' ? getBookById(route.bookId) : undefined

  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <TopNav
        route={route}
        onNavigate={setRoute}
        onOpenBackup={() => setBackupOpen(true)}
      />

      <main className="flex-1">
        {route.view === 'dashboard' && (
          <DashboardView
            onOpenLesson={(lessonId) => setRoute({ view: 'lesson', lessonId })}
            onOpenReview={() => setRoute({ view: 'review' })}
          />
        )}

        {route.view === 'library' && (
          <BookshelfView
            onOpenBook={(bookId) => setRoute({ view: 'book', bookId })}
            onQuizBook={(bookId) =>
              setRoute({
                view: 'review',
                preset: { scope: 'book', bookId, autoStart: true },
              })
            }
          />
        )}

        {route.view === 'book' && activeBook && (
          <BookDetailView
            key={activeBook.id}
            book={activeBook}
            onBackToShelf={() => setRoute({ view: 'library' })}
            onStartBookQuiz={({ bookId, chapterId, systemId }) =>
              setRoute({
                view: 'review',
                preset: { scope: 'book', bookId, chapterId, systemId, autoStart: true },
              })
            }
          />
        )}

        {route.view === 'review' && (
          <ReviewFolderView
            key={JSON.stringify(route.preset ?? 'default')}
            preset={route.preset}
            onBackToDashboard={() => setRoute({ view: 'dashboard' })}
            onOpenLesson={(lessonId) => setRoute({ view: 'lesson', lessonId })}
            onOpenBook={(bookId) => setRoute({ view: 'book', bookId })}
          />
        )}

        {route.view === 'lesson' && activeLesson && (
          <LessonPlayerView
            key={activeLesson.id}
            lesson={activeLesson}
            onBackToDashboard={() => setRoute({ view: 'dashboard' })}
            onOpenReviewFolder={() => setRoute({ view: 'review' })}
          />
        )}
      </main>

      <footer className="border-t border-black/[0.06] py-6 text-center text-xs font-medium text-[#86868B]">
        Yuno 2.0 · Persönlicher visueller Wissensatlas &amp; Bibliothek
      </footer>

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
      <StreakCalendarModal />
      <StreakCelebration />
    </div>
  )
}

export default function App() {
  return (
    <YunoStoreProvider>
      <YunoShell />
    </YunoStoreProvider>
  )
}
