<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { withBase, useData, useRouter } from 'vitepress'
import { categories, projects, type Project } from '../projects'
import { useI18n } from '../composables/useI18n'
import LightboxGallery from './LightboxGallery.vue'
import ProjectCard from './ProjectCard.vue'

const { frontmatter } = useData()
const router = useRouter()
const { t, locale } = useI18n()
const active = ref<Project['category'] | 'all'>('all')
const query = ref('')
const scopes = {
  all: () => true,
  personal: (p: Project) => p.repo.startsWith('100pangci/'),
  group: (p: Project) => p.repo.startsWith('GalGame-Work/'),
  fork: (p: Project) => !!p.upstream,
  archived: (p: Project) => !!p.archived,
}
const scope = ref<keyof typeof scopes>('all')
const filtered = computed(() => active.value !== 'all' || scope.value !== 'all' || !!query.value)
const results = computed(() => {
  const terms = query.value.toLowerCase().split(/\s+/).filter(Boolean)
  return projects.filter(p => {
    if (active.value !== 'all' && p.category !== active.value) return false
    if (!scopes[scope.value](p)) return false
    if (!terms.length) return true
    const text = [p.repo, p.upstream, ...p.stack, ...Object.values(p.description)].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })
})
const screens = computed(() => results.value.flatMap(({ name, screenshot }) => screenshot ? [{
  title: name,
  src: withBase('/images/projects/' + screenshot.file),
  desc: screenshot.caption[locale.value],
}] : []))

function resetFilters() {
  active.value = 'all'
  scope.value = 'all'
  query.value = ''
}

function clearAnchor() {
  // 再次搜索同一项目时也要能触发锚点跳转。
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
}

// VitePress 点击同页搜索结果触发 hashchange，按回车则调用 router.go。
async function revealProject() {
  const id = location.hash.slice(1)
  if (!filtered.value || !projects.some(p => p.name.toLowerCase() === id)) return
  resetFilters()
  await nextTick()
  document.getElementById(id)?.scrollIntoView()
}

const beforeLoad = router.onBeforePageLoad
function handlePageLoad(to: string) {
  if (new URL(to, location.href).pathname === location.pathname) resetFilters()
  return beforeLoad?.(to)
}
onMounted(() => {
  window.addEventListener('hashchange', revealProject)
  router.onBeforePageLoad = handlePageLoad
})
onUnmounted(() => {
  window.removeEventListener('hashchange', revealProject)
  if (router.onBeforePageLoad === handlePageLoad) router.onBeforePageLoad = beforeLoad
})
</script>

<template>
  <main class="project-gallery">
    <h1 id="projects">{{ frontmatter.title }}</h1>
    <p class="gallery-intro">{{ frontmatter.description }}</p>
    <div class="project-search" role="search" :aria-label="t('projects.search')">
      <label>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
        <input v-model="query" type="search" :placeholder="t('projects.search')" :aria-label="t('projects.search')" @input="clearAnchor" />
      </label>
      <select v-model="scope" :aria-label="t('projects.scope')" @change="clearAnchor">
        <option v-for="(matches, key) in scopes" :key="key" :value="key">
          {{ t('projects.' + key) }} ({{ projects.filter(matches).length }})
        </option>
      </select>
    </div>
    <div class="project-filters" role="group" :aria-label="t('projects.categories')">
      <button type="button" :aria-pressed="active === 'all'" @click="active = 'all'; clearAnchor()">{{ t('blogList.all') }}</button>
      <button
        v-for="category in categories" :key="category" type="button"
        :aria-pressed="active === category" @click="active = category; clearAnchor()"
      >{{ t('projects.' + category) }}</button>
    </div>
    <div class="project-summary">
      <span role="status">{{ t('projects.count', { count: results.length }) }}</span>
      <button v-if="filtered" type="button" class="project-reset" @click="resetFilters">{{ t('projects.reset') }}</button>
    </div>
    <p v-if="!results.length" class="project-empty">{{ t('projects.empty') }}</p>
    <h2 class="visually-hidden">{{ active === 'all' ? t('projects.seeAll') : t('projects.' + active) }}</h2>
    <LightboxGallery :items="screens" v-slot="{ open }">
      <div class="project-grid" :class="{ filtered }">
        <ProjectCard v-for="project in results" :key="project.repo" :id="project.name.toLowerCase()" :project="project">
          <button
            v-if="project.screenshot" type="button" class="project-preview"
            :class="{ portrait: project.screenshot.portrait }"
            :aria-label="t('projects.view', { name: project.name })"
            aria-haspopup="dialog" @click="open(screens.findIndex(s => s.title === project.name))"
          >
            <img :src="withBase('/images/projects/' + project.screenshot.file)"
              :alt="project.screenshot.caption[locale]" loading="lazy" />
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
            </svg>
          </button>
        </ProjectCard>
      </div>
    </LightboxGallery>
  </main>
</template>
