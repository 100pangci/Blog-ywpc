<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { withBase, useData, useRouter } from 'vitepress'
import { projects, type Project } from '../projects'
import { useI18n } from '../composables/useI18n'
import LightboxGallery from './LightboxGallery.vue'
import ProjectCard from './ProjectCard.vue'

const { frontmatter } = useData()
const router = useRouter()
const { t, locale } = useI18n()
const categories = [...new Set(projects.map(p => p.category))]
const active = ref<Project['category'] | 'all'>('all')
const results = computed(() => projects.filter(p => active.value === 'all' || p.category === active.value))
const screens = computed(() => results.value.flatMap(({ name, screenshot }) => screenshot ? [{
  title: name,
  src: withBase('/images/projects/' + screenshot.file),
  desc: screenshot.caption[locale.value],
}] : []))

function filterBy(category: typeof active.value) {
  active.value = category
  // 再次搜索同一项目时也要能触发锚点跳转。
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
}

// VitePress 点击同页搜索结果触发 hashchange，按回车则调用 router.go。
async function revealProject() {
  const id = location.hash.slice(1)
  if (active.value === 'all' || !projects.some(p => p.name.toLowerCase() === id)) return
  active.value = 'all'
  await nextTick()
  document.getElementById(id)?.scrollIntoView()
}

const beforeLoad = router.onBeforePageLoad
function handlePageLoad(to: string) {
  if (new URL(to, location.href).pathname === location.pathname) active.value = 'all'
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
    <div class="project-filters" role="group" :aria-label="t('projects.categories')">
      <button type="button" :aria-pressed="active === 'all'" @click="filterBy('all')">{{ t('blogList.all') }}</button>
      <button
        v-for="category in categories" :key="category" type="button"
        :aria-pressed="active === category" @click="filterBy(category)"
      >{{ t('projects.' + category) }}</button>
      <span role="status">{{ t('projects.count', { count: results.length }) }}</span>
    </div>
    <h2 class="visually-hidden">{{ active === 'all' ? t('projects.seeAll') : t('projects.' + active) }}</h2>
    <LightboxGallery :items="screens" v-slot="{ open }">
      <div class="project-grid" :class="{ filtered: active !== 'all' }">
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
