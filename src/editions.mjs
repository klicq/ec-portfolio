import pt from './locales/pt.mjs'
import ptProjects from './locales/pt-projects.mjs'
import es from './locales/es.mjs'
import esProjects from './locales/es-projects.mjs'
import nl from './locales/nl.mjs'
import nlProjects from './locales/nl-projects.mjs'
import zh from './locales/zh.mjs'
import zhProjects from './locales/zh-projects.mjs'
import ja from './locales/ja.mjs'
import jaProjects from './locales/ja-projects.mjs'
import ru from './locales/ru.mjs'
import ruProjects from './locales/ru-projects.mjs'
import fil from './locales/fil.mjs'
import filProjects from './locales/fil-projects.mjs'
import sv from './locales/sv.mjs'
import svProjects from './locales/sv-projects.mjs'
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
  { code: 'pt', name: 'Português', social: 'pt_PT', messages: pt, translations: ptProjects },
  { code: 'es', name: 'Español', social: 'es_ES', messages: es, translations: esProjects },
  { code: 'nl', name: 'Nederlands', social: 'nl_NL', messages: nl, translations: nlProjects },
  { code: 'zh', name: '简体中文', social: 'zh_CN', messages: zh, translations: zhProjects },
  { code: 'ja', name: '日本語', social: 'ja_JP', messages: ja, translations: jaProjects },
  { code: 'ru', name: 'Русский', social: 'ru_RU', messages: ru, translations: ruProjects },
  { code: 'fil', name: 'Filipino', social: 'fil_PH', messages: fil, translations: filProjects },
  { code: 'sv', name: 'Svenska', social: 'sv_SE', messages: sv, translations: svProjects },
].map((language) => ({ ...language, base: language.code === studio.locale ? '' : '/' + language.code }))

// Share URLs, screen IDs, image geometry and public links across languages.
export function edition(language) {
  const { code, base, messages: m, translations } = language
  const brands = {
    inspection: 'FABXT',
    dispatch: 'OPSXT',
    receipt: 'STOXT',
    documents: 'DOCXT',
    interiors: 'SHOPXT',
    enquiry: 'CattoCraft',
  }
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
  const localized = projects.map(translate).map((p) => ({
    ...p,
    brand: brands[p.layout],
    label: brands[p.layout] + ' · ' + p.discipline,
  }))
  return { language, base, code, m, areas, projects: localized }
}
export const editions = languages.map(edition)
export const alternates = (path) => [
  ...languages.map(({ code, base }) => [code, base + path]),
  ['x-default', path],
]
