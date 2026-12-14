import { studio } from './en.mjs'
import en from './locales/en.mjs'

// Stable identifiers keep the submitted topic consistent across languages.
export function topics({ m, areas }) {
  return [
    ['custom', m.custom, 'inspection'],
    ...areas.map(([name, , id]) => [id, name, id]),
    ['automation', m.automation, 'documents'],
  ]
}

export const salesTopics = new Map(
  topics({ areas: studio.areas, m: en })
    .map(([id, name]) => [id, name]),
)
