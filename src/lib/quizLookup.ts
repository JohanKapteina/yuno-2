import { getBookQuizCardById } from '../books/registry'
import { getQuizCardById as getLessonQuizCardById } from '../lessons/registry'
import type { BookDefinition, LessonDefinition, QuizCard } from '../types/yuno'

export type ResolvedQuizEntry =
  | {
      sourceType: 'lesson'
      card: QuizCard
      lesson: LessonDefinition
      sourceTitle: string
      sourceSubtitle?: string
    }
  | {
      sourceType: 'book'
      card: QuizCard
      book: BookDefinition
      sourceTitle: string
      sourceSubtitle?: string
    }

export function resolveQuizCardById(cardId: string): ResolvedQuizEntry | undefined {
  const lessonMatch = getLessonQuizCardById(cardId)
  if (lessonMatch) {
    return {
      sourceType: 'lesson',
      card: lessonMatch.card,
      lesson: lessonMatch.lesson,
      sourceTitle: lessonMatch.lesson.title,
    }
  }

  const bookMatch = getBookQuizCardById(cardId)
  if (bookMatch) {
    const chapter = bookMatch.card.chapterId
      ? bookMatch.book.chapters.find((c) => c.id === bookMatch.card.chapterId)
      : undefined
    const system = bookMatch.card.systemId
      ? bookMatch.book.systems.find((s) => s.id === bookMatch.card.systemId)
      : undefined
    const parts: string[] = []
    if (chapter) parts.push(`Kap. ${chapter.number}`)
    if (system) parts.push(system.title)
    return {
      sourceType: 'book',
      card: bookMatch.card,
      book: bookMatch.book,
      sourceTitle: bookMatch.book.title,
      sourceSubtitle: parts.length > 0 ? parts.join(' · ') : undefined,
    }
  }

  return undefined
}
