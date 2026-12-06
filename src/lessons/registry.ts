import type { CategoryId, LessonDefinition, QuizCard } from '../types/yuno'
import { EXTRA_LESSON_QUIZZES } from './questionBanks'

interface LessonModule {
  default?: LessonDefinition
  lesson?: LessonDefinition
}

function attachDeepQuestionPool(lesson: LessonDefinition): LessonDefinition {
  const extra = EXTRA_LESSON_QUIZZES[lesson.id] ?? []
  if (extra.length === 0) return lesson

  const seen = new Set(lesson.quizzes.map((q) => q.id))
  const merged: QuizCard[] = [...lesson.quizzes]
  for (const q of extra) {
    if (!seen.has(q.id)) {
      seen.add(q.id)
      merged.push(q)
    }
  }
  return {
    ...lesson,
    quizzes: merged,
  }
}

/**
 * Automatic lesson discovery: every file under /src/lessons/<kategorie>/<slug>.tsx
 * exporting a LessonDefinition as default (or named `lesson`) is automatically registered
 * and enriched with its deep multi-format question pool.
 */
const discoveredModules = import.meta.glob<LessonModule>('./*/*.tsx', { eager: true })

export const LESSONS: LessonDefinition[] = Object.values(discoveredModules)
  .map((mod) => mod.default ?? mod.lesson)
  .filter((item): item is LessonDefinition => Boolean(item && item.id))
  .map(attachDeepQuestionPool)
  .sort((a, b) => a.title.localeCompare(b.title, 'de'))

export function getLessonById(id: string): LessonDefinition | undefined {
  return LESSONS.find((l) => l.id === id)
}

export function getLessonsByCategory(categoryId: CategoryId): LessonDefinition[] {
  return LESSONS.filter((l) => l.categoryId === categoryId)
}

export function getQuizCardById(cardId: string): { card: QuizCard; lesson: LessonDefinition } | undefined {
  for (const lesson of LESSONS) {
    const card = lesson.quizzes.find((q) => q.id === cardId)
    if (card) return { card, lesson }
  }
  return undefined
}
