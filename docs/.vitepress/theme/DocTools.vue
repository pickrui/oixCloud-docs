<script setup>
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { onContentUpdated, useData } from 'vitepress'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const bar = shallowRef()
const copied = ref('')
const progress = ref(0)
const showTop = ref(false)
let headings = []
let timer
let frame
let sidebar
let observer

function syncMenus() {
  if (sidebar) sidebar.inert = innerWidth < 960 && !sidebar.classList.contains('open')
  const outline = bar.value?.querySelector('.VPLocalNavOutlineDropdown > button')
  if (!outline?.querySelector('.menu-text')) return
  const open = outline.classList.contains('open')
  outline.setAttribute('aria-expanded', String(open))
  if (!open) return
  const items = outline.parentElement.querySelector('.items')
  if (!items || items.querySelector('[aria-current]')) return
  const id = current()?.id
  const active = [...items.querySelectorAll('.outline-link')].find(a => a.getAttribute('href') === '#' + id)
  if (!active) return
  active.setAttribute('aria-current', 'location')
  items.scrollTop += active.getBoundingClientRect().top - items.getBoundingClientRect().top - items.clientHeight / 3
}

function updateReading() {
  frame = 0
  const length = document.documentElement.scrollHeight - innerHeight
  progress.value = length > innerHeight ? Math.min(1, Math.max(0, scrollY / length)) : 0
  showTop.value = scrollY > innerHeight * 1.5
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(updateReading)
}

function current() {
  // Include the heading at VitePress's scroll offset, including fractional pixels.
  return headings.findLast(el => el.getBoundingClientRect().top <= 142)
}

function bind() {
  bar.value = document.querySelector('.VPLocalNav .container')
  headings = [...document.querySelectorAll('.vp-doc :is(h2,h3,h4)[id]')]
  sidebar = document.querySelector('.VPSidebar')
  observer?.disconnect()
  const dropdown = bar.value?.querySelector('.VPLocalNavOutlineDropdown')
  if (sidebar) observer?.observe(sidebar, { attributes: true, attributeFilter: ['class'] })
  // VitePress replaces the initial button when the outline becomes available.
  if (dropdown) observer?.observe(dropdown, { subtree: true, childList: true, attributeFilter: ['class'] })
  syncMenus()
  updateReading()
}

async function copySection() {
  const id = current()?.id
  const url = location.origin + location.pathname + (id ? '#' + encodeURIComponent(id) : '')
  try {
    await navigator.clipboard.writeText(url)
    copied.value = en.value ? 'Copied' : '已复制'
  } catch {
    window.prompt(en.value ? 'Copy this link' : '复制链接', url)
  }
  clearTimeout(timer)
  timer = setTimeout(() => { copied.value = '' }, 1600)
}

function top() {
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function search() {
  document.querySelector('#local-search button')?.click()
}

onContentUpdated(bind)
onMounted(() => {
  observer = new MutationObserver(syncMenus)
  bind()
  window.addEventListener('resize', bind)
  window.addEventListener('scroll', schedule, { passive: true })
})
onUnmounted(() => {
  clearTimeout(timer)
  cancelAnimationFrame(frame)
  observer.disconnect()
  window.removeEventListener('resize', bind)
  window.removeEventListener('scroll', schedule)
})
</script>

<template>
  <Teleport v-if="bar" :to="bar">
    <div class="reading-tools">
      <button :aria-label="en ? 'Search guides' : '搜索教程'" @click="search"><span class="vpi-search" /></button>
      <button :aria-label="en ? 'Copy section link' : '复制本节链接'" @click="copySection">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2"/>
        </svg>
      </button>
      <button v-if="showTop" class="reading-top" :aria-label="en ? 'Back to top' : '返回顶部'" @click="top">
        <span aria-hidden="true" class="vpi-arrow-up" />
      </button>
      <span v-if="copied" class="copy-status" role="status">{{ copied }}</span>
    </div>
    <div class="reading-progress" :style="{ transform: 'scaleX(' + progress + ')' }" />
  </Teleport>
</template>
