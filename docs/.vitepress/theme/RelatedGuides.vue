<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { ancestorsOf, hrefFor, isEnglish, linkFor, sectionsFor } from './sections.js'

const { page } = useData()
const en = computed(() => isEnglish(page.value.relativePath))
const related = computed(() => {
  const path = page.value.relativePath
  const link = linkFor(path)
  const sections = sectionsFor(path)
  const trail = ancestorsOf(sections, link)
  if (!trail?.length) return []
  const parent = trail.at(-1)
  const siblings = parent.items
  const i = siblings.findIndex(item => item.link === link)
  const base = en.value ? '/en/' : '/'
  const clientList = parent.link === base + 'clients/'
  const task = siblings[i]?.items?.[0] ?? (!clientList && siblings[i + 1])
  const help = sections.find(s => s.link === base + 'help/').items
  const support = help.find(item => item.link === base + 'help/support')
  const troubleshooting = help.find(item => item.link === base + 'help/troubleshooting')
  const next = task || (clientList
    ? sections.find(s => s.link === base + 'start/').items.find(item => item.link.endsWith('/verify-connection'))
    : siblings[0])
  const fallback = [next?.link, link].includes(troubleshooting.link) ? support : troubleshooting
  return [...new Set([next, fallback, parent])].filter(item => item && item.link !== link)
})
</script>

<template>
  <nav v-if="related.length" class="guide-related" :aria-label="en ? 'Related guides' : '相关教程'">
    <strong>{{ en ? 'Related guides' : '相关教程' }}</strong>
    <a v-for="item in related" :key="item.link" :href="hrefFor(item.link)">{{ item.text }} <span aria-hidden="true">→</span></a>
  </nav>
</template>
