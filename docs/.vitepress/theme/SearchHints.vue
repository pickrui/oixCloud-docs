<script setup>
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { useData } from 'vitepress'

// Keep VitePress's own index, keyboard handling, focus trap and result rendering.
// The local search dialog is teleported to body and has no empty-state slot.
const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const base = computed(() => en.value ? '/en/' : '/')
const popular = computed(() => en.value
  ? ['iPhone VPN', 'Android install', 'Subscription link', 'Login failed', 'No nodes']
  : ['苹果手机安装', '安卓安装', '订阅链接在哪里', '收不到验证码', '连不上'])
const shell = shallowRef()
const empty = ref(false)
const failed = ref(false)
const shorter = ref('')
const recent = ref([])
let bodyObserver
let resultsObserver
let input

function sync() {
  empty.value = !input?.value
  failed.value = !!shell.value?.querySelector('.no-results')
  const app = input?.value.match(/oixFlow|FlClash|oixClash|OpenClash|Shadowrocket|小火箭|Surge|Apple TV|iPhone|Android|Windows|macOS|Linux/i)?.[0]
  shorter.value = app && app !== input.value.trim() ? app : ''
}

function attach() {
  const target = document.querySelector('.VPLocalSearchBox .shell')
  if (target === shell.value) return
  input?.removeEventListener('input', sync)
  resultsObserver.disconnect()
  shell.value = target
  input = target?.querySelector('#localsearch-input')
  if (!input) return
  input.addEventListener('input', sync)
  resultsObserver.observe(target.querySelector('.results'), { childList: true })
  sync()
}

function query(term) {
  input.value = term
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.focus()
}

// Only remember selected guide titles and public paths in memory, never what
// someone typed (which can contain a private URL or an account identifier).
function remember(event) {
  const result = event.target.closest('.VPLocalSearchBox .result')
  if (!result) return
  const href = result.getAttribute('href')
  const title = result.getAttribute('aria-label')
  recent.value = [{ href, title, lang: lang.value }, ...recent.value.filter(item => item.href !== href)].slice(0, 6)
}
const history = computed(() => recent.value.filter(item => item.lang === lang.value).slice(0, 3))

function close() {
  shell.value.querySelector('.back-button').click()
}
onMounted(() => {
  resultsObserver = new MutationObserver(sync)
  bodyObserver = new MutationObserver(attach)
  bodyObserver.observe(document.body, { childList: true })
  document.addEventListener('click', remember, true)
  document.addEventListener('click', sync)
  attach()
})
onUnmounted(() => {
  resultsObserver.disconnect()
  bodyObserver.disconnect()
  input?.removeEventListener('input', sync)
  document.removeEventListener('click', remember, true)
  document.removeEventListener('click', sync)
})
</script>

<template>
  <Teleport v-if="shell" :to="shell">
    <div v-if="empty || failed" class="guide-search-hints">
      <p v-if="failed">{{ en ? 'Try the app name or a shorter phrase, such as “no nodes”.' : '试试客户端名称或更短的关键词，例如「连不上」' }}</p>
      <button v-if="failed && shorter" type="button" @click="query(shorter)">
        {{ en ? 'Search for' : '只搜' }} “{{ shorter }}”
      </button>
      <strong>{{ en ? 'Common searches' : '常用搜索' }}</strong>
      <div>
        <button v-for="term in popular" :key="term" type="button" @click="query(term)">{{ term }}</button>
      </div>
      <div>
        <a :href="base + 'clients/'" @click="close">{{ en ? 'Client guides' : '客户端教程' }}</a>
        <a :href="base + 'help/'" @click="close">{{ en ? 'Troubleshooting' : '故障排查' }}</a>
      </div>
      <template v-if="history.length">
        <strong>{{ en ? 'Recently opened' : '最近打开' }}</strong>
        <button type="button" @click="recent = []">{{ en ? 'Clear' : '清除' }}</button>
        <a v-for="item in history" :key="item.href" :href="item.href" @click="close">{{ item.title }}</a>
      </template>
    </div>
  </Teleport>
</template>
