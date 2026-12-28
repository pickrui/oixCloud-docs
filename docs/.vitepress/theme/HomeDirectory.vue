<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { hrefFor, iconFor, isEnglish, sectionsFor } from './sections.js'

// Homepage directory: every section with its articles, in sidebar order.
// Preserve the same reading order for keyboard and touch navigation.
const { page } = useData()
const english = computed(() => isEnglish(page.value.relativePath))
const articleCount = (items = []) => items.reduce((count, item) => count + 1 + articleCount(item.items), 0)
const sections = computed(() => sectionsFor(page.value.relativePath).map((section, order) => {
  const entries = (section.items ?? []).map(item => ({
    text: item.text,
    href: hrefFor(item.link),
    icon: iconFor(item.link),
    count: articleCount(item.items)
  }))
  return { order, title: section.text, href: hrefFor(section.link), icon: iconFor(section.link), entries, marked: entries.some(e => e.icon) }
}))
const expanded = ref({})
const device = ref('')
onMounted(() => {
  if (/iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) device.value = 'iPhone / iPad'
  else if (/Android/.test(navigator.userAgent)) device.value = 'Android'
})
const base = computed(() => english.value ? '/en/' : '/')
const countLabel = count => english.value ? `${count} ${count === 1 ? 'guide' : 'guides'}` : `${count} 篇`
</script>

<template>
  <nav class="home-directory" :aria-label="english ? 'All guides' : '全部教程'">
    <div class="home-shortcuts">
      <a v-if="device" :href="base + (device === 'Android' ? 'flclash/connect.html#downloads' : 'oixflow/connect.html#self-sign')">{{ device }} {{ english ? 'setup' : '安装' }}</a>
      <a :href="base + 'clients/'">{{ english ? 'All clients' : '全部客户端' }}</a>
      <a :href="base + 'start/verify-connection.html'">{{ english ? 'Check connection' : '验证连接' }}</a>
    </div>
    <div class="home-directory-grid">
      <section
        v-for="section in sections"
        :key="section.href"
        :class="['home-section', { 'is-long': section.entries.length > 8 }]"
      >
        <h2 class="home-section-title">
          <a :href="section.href">
            <span class="home-section-icon" aria-hidden="true"><span :class="['gi', 'gi-' + section.icon]" /></span>
            <span class="home-section-name">{{ section.title }}</span>
          </a>
        </h2>
        <ul :id="'directory-' + section.order" class="home-section-list" :class="{ expanded: expanded[section.href] }">
          <li v-for="entry in section.entries" :key="entry.href">
            <a :href="entry.href">
              <span v-if="section.marked" class="home-entry-mark" aria-hidden="true">
                <span v-if="entry.icon" :class="['gi', 'gi-' + entry.icon]" />
              </span>
              <span class="home-entry-text">{{ entry.text }}</span>
              <span v-if="entry.count" class="home-entry-count">{{ countLabel(entry.count) }}</span>
            </a>
          </li>
        </ul>
        <button v-if="section.entries.length > 4" class="home-expand" :aria-expanded="!!expanded[section.href]"
          :aria-controls="'directory-' + section.order" @click="expanded[section.href] = !expanded[section.href]">
          {{ expanded[section.href] ? (english ? 'Show less' : '收起') : (english ? 'Show all' : '展开全部') + ' (' + section.entries.length + ')' }}
        </button>
      </section>
    </div>
  </nav>
</template>
