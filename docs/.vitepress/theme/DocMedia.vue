<script setup>
import { onContentUpdated, useData } from 'vitepress'
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'

const { lang } = useData()
const text = computed(() => lang.value.startsWith('en')
  ? { title: 'Illustration', close: 'Close', fit: 'Fit', actual: 'Actual size', hint: 'Double-tap to zoom. Drag to pan.', detail: 'Show detail' }
  : { title: '示意图', close: '关闭', fit: '全图', actual: '原始大小', hint: '双击放大或缩小，滑动查看细节', detail: '查看标注' })
const dialog = ref()
const stage = ref()
const image = ref()
const scale = ref(1)
const minimum = ref(1)
const selected = ref('')
let originURL
let articleState
let pinch
let tap
let observer
let opener

function updateTables() {
  document.querySelectorAll('.table-block').forEach(block => {
    const region = block.querySelector('.table-scroll')
    const overflow = region.scrollWidth > region.clientWidth + 1
    block.classList.toggle('is-scrollable', overflow)
    region.tabIndex = overflow ? 0 : -1
  })
}

// Steps taller than one line get a connector down to the next number (content.css)
function updateSteps() {
  document.querySelectorAll('.vp-doc ol:not(li ol) > li').forEach(li => {
    li.classList.toggle('is-tall', li.offsetHeight > parseFloat(getComputedStyle(li).lineHeight) * 1.5)
  })
}

function updateLayout() {
  updateTables()
  updateSteps()
  document.querySelectorAll('.vp-doc pre').forEach(pre => {
    pre.parentElement.classList.toggle('code-wide', pre.scrollWidth > pre.clientWidth + 1)
  })
}

function observeLayout() {
  observer?.disconnect()
  document.querySelectorAll('.table-scroll, .table-scroll table, .vp-doc ol:not(li ol), .vp-doc pre').forEach(el => observer?.observe(el))
  updateLayout()
}

function center(x, y, zoom = 1, label = '') {
  selected.value = label
  scale.value = Math.max(minimum.value, Math.min(zoom, 3))
  nextTick(() => {
    const el = stage.value
    if (el) el.scrollTo(x * scale.value - el.clientWidth / 2, y * scale.value - el.clientHeight / 2)
  })
}

function overview() {
  const el = stage.value
  if (!dialog.value?.open) return
  minimum.value = Math.min(1, el.clientWidth / image.value.width, el.clientHeight / image.value.height)
  center(0, 0, minimum.value)
}

function focusNote(note) {
  center(note.x, note.y, 1, note.label)
}

function actual() {
  const { width, height, notes } = image.value
  if (notes.length) focusNote(notes[0])
  else center(width / 2, height / 2)
}

function toggleZoom(event) {
  if (scale.value > minimum.value + 0.01) return overview()
  const rect = stage.value.querySelector('img').getBoundingClientRect()
  center((event.clientX - rect.left) / scale.value, (event.clientY - rect.top) / scale.value, Math.max(1, minimum.value * 2))
}

function touchStart(event) {
  const [a, b] = event.touches
  if (!b) return
  tap = null
  const rect = stage.value.querySelector('img').getBoundingClientRect()
  pinch = {
    ratio: scale.value / Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    x: ((a.clientX + b.clientX) / 2 - rect.left) / scale.value,
    y: ((a.clientY + b.clientY) / 2 - rect.top) / scale.value
  }
}

function touchMove(event) {
  tap = null
  const [a, b] = event.touches
  if (!pinch || !b) return
  event.preventDefault()
  center(pinch.x, pinch.y, pinch.ratio * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY))
}

function touchEnd(event) {
  if (pinch || event.touches.length) {
    if (!event.touches.length) pinch = null
    return
  }
  const { clientX, clientY } = event.changedTouches[0]
  if (tap && event.timeStamp - tap.time < 320 && Math.hypot(clientX - tap.x, clientY - tap.y) < 32) {
    event.preventDefault()
    toggleZoom({ clientX, clientY })
    tap = null
  } else tap = { x: clientX, y: clientY, time: event.timeStamp }
}

async function showImage() {
  await nextTick()
  dialog.value.showModal()
  document.documentElement.classList.add('guide-image-open')
  overview()
  const note = image.value.notes.find(note => note.trigger === opener)
  if (note) focusNote(note)
}

function openImage(event) {
  const trigger = event.target.closest('.guide-figure > a, .guide-figure button')
  if (!trigger || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const figure = trigger.closest('figure')
  const img = figure.querySelector('img')
  const notes = [...figure.querySelectorAll('[data-point]')].map(button => {
    const [x, y] = button.dataset.point.split(',').map(Number)
    return { x, y, label: button.querySelector('b').textContent, title: button.querySelector('strong').textContent, trigger: button }
  })
  opener = trigger
  image.value = { src: img.currentSrc || img.src, alt: img.alt, width: +img.getAttribute('width'), height: +img.getAttribute('height'), notes }
  originURL = location.href
  articleState = { ...history.state, scrollPosition: scrollY }
  // VitePress ignores null popstate entries. Restore the article state on return.
  history.replaceState(null, '')
  history.pushState({ guideImage: true }, '')
  showImage()
}

function onHistory(event) {
  if (originURL !== location.href || !opener?.isConnected) return
  if (event.state?.guideImage) {
    event.stopImmediatePropagation()
    showImage()
  } else if (articleState && event.state === null) {
    history.replaceState(articleState, '')
    articleState = null
    dialog.value.close()
  } else if (dialog.value.open) {
    event.stopImmediatePropagation()
    dialog.value.close()
  }
}

function closeImage() {
  document.documentElement.classList.remove('guide-image-open')
  if (history.state?.guideImage && originURL === location.href) history.back()
  opener?.focus({ preventScroll: true })
  pinch = tap = null
}

onMounted(() => {
  observer = new ResizeObserver(updateLayout)
  observeLayout()
  document.addEventListener('click', openImage)
  window.addEventListener('popstate', onHistory, true)
  window.addEventListener('resize', overview)
})
onContentUpdated(() => {
  dialog.value?.close()
  observeLayout()
})
onUnmounted(() => {
  observer?.disconnect()
  document.removeEventListener('click', openImage)
  window.removeEventListener('popstate', onHistory, true)
  window.removeEventListener('resize', overview)
  document.documentElement.classList.remove('guide-image-open')
})
</script>

<template>
  <dialog ref="dialog" class="guide-image-viewer" aria-labelledby="guide-image-title" aria-describedby="guide-image-hint" @close="closeImage">
    <header class="guide-image-toolbar">
      <h2 id="guide-image-title">{{ image?.alt || text.title }}</h2>
      <div class="guide-image-actions">
        <button :aria-pressed="scale === minimum" @click="overview">{{ text.fit }}</button>
        <button :aria-pressed="scale === 1" @click="actual">{{ text.actual }}</button>
        <button autofocus @click="dialog.close()">{{ text.close }}</button>
      </div>
    </header>
    <div ref="stage" class="guide-image-stage" role="region" tabindex="0" :aria-label="text.title"
      @dblclick="toggleZoom" @touchstart="touchStart" @touchmove="touchMove" @touchend="touchEnd" @touchcancel="pinch = tap = null">
      <img v-if="image" :src="image.src" :alt="image.alt" :style="{ width: image.width * scale + 'px' }">
    </div>
    <div class="guide-image-actions guide-image-notes">
      <button v-for="note in image?.notes" :key="note.label" :aria-pressed="selected === note.label"
        :aria-label="text.detail + ' ' + note.label + ' · ' + note.title" @click="focusNote(note)">{{ note.label }}</button>
      <p id="guide-image-hint" aria-live="polite">{{ image?.notes.find(n => n.label === selected)?.title || text.hint }}</p>
    </div>
  </dialog>
</template>
