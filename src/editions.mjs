import { projects } from './catalogue.mjs'
import { studio } from './en.mjs'
import en from './locales/en.mjs'
import it from './locales/it.mjs'
import fr from './locales/fr.mjs'
import de from './locales/de.mjs'
import italian from './locales/it-projects.mjs'
import french from './locales/fr-projects.mjs'
import german from './locales/de-projects.mjs'

export const languages = [
  { code: 'en', name: 'English', social: 'en_GB', messages: en },
  { code: 'it', name: 'Italiano', social: 'it_IT', messages: it, translations: italian },
  { code: 'fr', name: 'Français', social: 'fr_FR', messages: fr, translations: french },
  { code: 'de', name: 'Deutsch', social: 'de_DE', messages: de, translations: german },
].map((language) => ({ ...language, base: language.code === studio.locale ? '' : '/' + language.code }))

// Share URLs, screen IDs, image geometry and deployment settings across languages.
export function edition(language) {
  const { code, base, messages: m, translations } = language
  function translate(p) {
    if (!translations) return p
    const { screens, lenses, area, ...copy } = translations[p.layout]
    function localizeScene({ image }) {
      const [title, alt, text] = screens[image]
      return { image, title, alt, text }
    }
    const cover = localizeScene(p.cover)
    const steps = p.steps.map(localizeScene)
    return {
      ...p,
      ...copy,
      path: base + p.path,
      cover,
      steps,
      assets: [cover, ...steps].map(({ image, alt }) => ({
        path: '/screens/' + image + '.webp',
        description: alt,
      })),
      lenses: p.lenses.map((lens, i) => ({ ...lens, title: lenses[i][0], text: lenses[i][1] })),
    }
  }
  const areas = studio.areas.map(([name, text, id]) =>
    translations ? [...translations[id].area, id] : [name, text, id],
  )
  return { language, base, code, m, areas, projects: projects.map(translate) }
}
export const editions = languages.map(edition)
export const alternates = (path) => [
  ...languages.map(({ code, base }) => [code, base + path]),
  ['x-default', path],
]
