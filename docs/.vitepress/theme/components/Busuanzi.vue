<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { useI18n } from '../composables/useI18n'

const { frontmatter, site, theme } = useData()
const { t } = useI18n()
const mounted = ref(false)
const showFooter = computed(() => mounted.value && frontmatter.value.layout === 'home'
  && frontmatter.value.footer !== false && !!theme.value.footer)
const counts = ref<{ pv: number; uv: number }>()
let cancel: (() => void) | undefined

function validCount(value: unknown): number | undefined {
  const n = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value
  if (typeof n === 'number' && Number.isSafeInteger(n) && n > 0) return n
}

type CounterResponse = { site_pv?: unknown; site_uv?: unknown } | null

function accept(data: CounterResponse) {
  const pv = validCount(data?.site_pv)
  const uv = validCount(data?.site_uv)
  if (!mounted.value || !pv || !uv) return false
  counts.value = { pv, uv }
  return true
}

function loadBusuanzi() {
  const name = 'BusuanziCallback_' + Math.floor(1099511627776 * Math.random())
  const script = document.createElement('script')
  const timeout = window.setTimeout(cleanup, 8000)
  function cleanup() {
    window.clearTimeout(timeout)
    Reflect.deleteProperty(window, name)
    script.remove()
  }

  cancel = cleanup
  Reflect.set(window, name, (data: CounterResponse) => {
    cleanup()
    accept(data)
  })
  script.onerror = cleanup
  script.referrerPolicy = 'no-referrer-when-downgrade'
  script.src = `https://busuanzi.ibruce.info/busuanzi?jsonpCallback=${name}`
  document.head.appendChild(script)
}

async function loadCounts() {
  const endpoint = theme.value.counterEndpoint?.trim()
  if (endpoint) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 5000)
    cancel = () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
    try {
      const url = new URL(endpoint, window.location.href)
      const path = window.location.pathname
      const base = site.value.base
      url.searchParams.set('page', path.startsWith(base) ? path.slice(base.length - 1) : path)
      const res = await fetch(url, { signal: controller.signal })
      if (res.ok && accept(await res.json())) return
    } catch {
      // Worker 无响应或返回了无效数据时，回退到公共服务。
    } finally {
      window.clearTimeout(timeout)
    }
  }
  if (mounted.value) loadBusuanzi()
}

// 首次进入首页才请求，之后站内切页与语言切换共用同一份计数。
watch(showFooter, loadCounts, { once: true, flush: 'post' })
onMounted(() => { mounted.value = true })
onBeforeUnmount(() => {
  mounted.value = false
  cancel?.()
})
</script>

<template>
  <Teleport v-if="showFooter && counts" defer to=".VPFooter .container">
    <div class="busuanzi-in-footer">
      {{ t('busuanzi.sitePV', { count: counts.pv }) }} |
      {{ t('busuanzi.siteUV', { count: counts.uv }) }}
    </div>
  </Teleport>
</template>
