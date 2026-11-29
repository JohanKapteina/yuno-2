import type { BookDefinition, QuizCard } from '../types/yuno'

interface BookModule {
  default?: BookDefinition
  book?: BookDefinition
}

/**
 * Automatically discovers every book under /src/books/<slug>/index.tsx or index.ts
 * so newly added or incrementally expanded books appear on the Bookshelf automatically.
 */
const bookModules = import.meta.glob<BookModule>('./*/index.{ts,tsx}', {
  eager: true,
})

export const BOOKS: BookDefinition[] = Object.values(bookModules)
  .map((mod) => mod.default ?? mod.book)
  .filter((b): b is BookDefinition => Boolean(b))
  .sort((a, b) => a.title.localeCompare(b.title, 'de'))

export function getBookById(id: string): BookDefinition | undefined {
  return BOOKS.find((b) => b.id === id || b.slug === id)
}

export function getBookQuizCardById(
  cardId: string,
): { book: BookDefinition; card: QuizCard } | undefined {
  for (const book of BOOKS) {
    const card = book.quizzes.find((q) => q.id === cardId)
    if (card) return { book, card }
  }
  return undefined
}
