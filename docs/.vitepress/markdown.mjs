import { readFileSync } from 'node:fs'
import { illustrations } from '../../scripts/render-illustrations.mjs'

const scenes = { zh: illustrations(false), en: illustrations(true) }

// VitePress carries the original fragment to the translated page. Give both
// headings a target at the same position, including when JS hasn't loaded.
function headingAliases(md) {
  const headings = tokens => tokens.filter(t => t.type === 'heading_open')
  md.core.ruler.push('guide-translations', state => {
    const { relativePath, readingTranslation, frontmatter } = state.env
    if (readingTranslation || !relativePath || frontmatter?.search === false) return
    const own = headings(state.tokens)
    if (!own.length) return
    const other = relativePath.startsWith('en/') ? relativePath.slice(3) : 'en/' + relativePath
    const file = new URL('../' + other, import.meta.url)
    const paired = headings(md.parse(readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, ''), {
      relativePath: other, path: file.pathname, readingTranslation: true
    }))
    const existing = new Set([...state.src.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]))
    own.forEach((heading, i) => {
      const id = paired[i]?.attrGet('id')
      if (!id || heading.attrGet('id') === id) return
      heading.attrSet('data-translation', id)
      if (!existing.has(id)) heading.meta = { ...heading.meta, alias: id }
    })
  })
  const open = md.renderer.rules.heading_open ?? ((tokens, i, opts, env, self) => self.renderToken(tokens, i, opts))
  md.renderer.rules.heading_open = (tokens, i, ...args) => {
    const alias = tokens[i].meta?.alias
    return open(tokens, i, ...args) + (alias ? `<span class="heading-alias" id="${md.utils.escapeHtml(alias)}"></span>` : '')
  }
}

function figureLegends(md) {
  const render = md.renderer.rules.html_block
  const escape = md.utils.escapeHtml
  md.renderer.rules.html_block = (...args) => {
    const html = render(...args)
    if (!html.startsWith('<figure class="guide-figure">')) return html
    const [, name, locale] = html.match(/src="\/illustrations\/([\w-]+)-(zh|en)\.svg/) ?? []
    const scene = scenes[locale]?.get(name)
    if (!scene) throw new Error('Unknown guide figure: ' + name)
    const zoom = locale === 'en' ? 'Enlarge' : '查看大图'
    const notes = scene.notes.map(({ label, point, title, body }) => {
      const content = `<b>${label}</b><span><strong>${escape(title)}</strong> ${escape(body)}</span>`
      return point
        ? `<button type="button" aria-haspopup="dialog" data-point="${point}">${content}</button>`
        : `<span>${content}</span>`
    }).join('')
    return html.replace('<a ', `<a aria-haspopup="dialog" class="${scene.phone ? 'phone' : 'wide'}" `)
      .replace('<figcaption>', `<figcaption><div class="figure-description"><span>${escape(scene.title)} · `)
      .replace('</figcaption>', `</span><button class="figure-zoom" type="button" aria-haspopup="dialog">${zoom}</button></div>
        <div class="figure-notes"><div>${escape(scene.route)}</div>${notes}</div></figcaption>`)
  }
}

// Tables render inside a scrollable region with a localized swipe hint.
// On the homepage and section indexes, "task → article" tables are marked .table-links and shown as cards

// True when every body row's second cell holds exactly one link and nothing else
function linksOnly(tokens, from) {
  let rows = 0
  let cell = 0
  for (let i = from; tokens[i].type !== 'table_close'; i++) {
    if (tokens[i].type === 'tr_open') cell = 0
    if (tokens[i].type !== 'td_open' || ++cell !== 2) continue
    const parts = (tokens[i + 1].children ?? []).filter(t => t.type !== 'text' || t.content.trim())
    if (parts[0]?.type !== 'link_open' || parts.at(-1)?.type !== 'link_close') return false
    if (parts.filter(t => t.type === 'link_open').length !== 1) return false
    rows++
  }
  return rows > 0
}

export function guideMarkdown(md) {
  headingAliases(md)
  figureLegends(md)
  md.renderer.rules.table_open = (tokens, index, options, env) => {
    const labels = []
    let i = index + 1
    for (; tokens[i].type !== 'thead_close'; i++) {
      if (tokens[i].type === 'th_open') labels.push(tokens[i + 1].content.replaceAll('`', ''))
    }
    const columns = labels.length
    const frontmatter = env.frontmatter ?? {}
    const indexPage = frontmatter.layout === 'home' || /\bguide-index\b/.test(frontmatter.pageClass ?? '')
    const classes = ['table-block']
    if (columns > 2) classes.push('table-wide')
    if (indexPage && columns === 2 && linksOnly(tokens, i)) classes.push('table-links')
    const comparison = columns > 2 && /^(?:en\/)?account\/(nodes|fair-use)\.md$/.test(env.relativePath)
    if (comparison) classes.push('table-comparison')
    else if (!classes.includes('table-links')) {
      classes.push('table-stack')
      if (env.relativePath.endsWith('clients/index.md')) classes.push('table-tasks')
      let col = 0
      for (; tokens[i].type !== 'table_close'; i++) {
        if (tokens[i].type === 'tr_open') col = 0
        if (tokens[i].type !== 'td_open') continue
        tokens[i].attrSet('data-label', labels[col++])
        if (!classes.includes('table-tasks')) continue
        for (const part of tokens[i + 1].children ?? []) {
          if (part.type === 'text' && /^\s*[·、,]\s*$/.test(part.content)) {
            part.type = 'html_inline'
            part.content = `<span class="link-separator">${part.content}</span>`
          }
        }
      }
    }
    const english = env.relativePath.startsWith('en/')
    const hint = english ? 'Swipe left or right to see all columns' : '左右滑动，查看完整表格'
    const label = english ? 'Table' : '表格'
    return `<div class="${classes.join(' ')}"><p class="table-hint">↔ ${hint}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${label}"><table>\n`
  }
  md.renderer.rules.table_close = () => '</table></div></div>\n'
}
