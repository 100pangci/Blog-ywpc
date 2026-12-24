<script setup lang="ts">
import { withBase } from 'vitepress'
import { useContent } from '../composables/useContent'
import { useI18n } from '../composables/useI18n'
import { featuredProjects } from '../projects'
import ProjectCard from './ProjectCard.vue'

const { locale, t } = useI18n()
const { allPosts } = useContent('posts')
</script>

<template>
  <main class="home-highlights">
    <section>
      <div class="highlight-title">
        <h2>{{ t('projects.featured') }}</h2>
        <a :href="withBase('/' + locale + '/gallery/')">{{ t('projects.seeAll') }} <span aria-hidden="true">→</span></a>
      </div>
      <div class="project-grid">
        <ProjectCard v-for="project in featuredProjects" :key="project.repo" :project="project" />
      </div>
    </section>
    <section>
      <div class="highlight-title">
        <h2>{{ t('projects.recent') }}</h2>
        <a :href="withBase('/' + locale + '/posts/')">{{ t('nav.tech') }} <span aria-hidden="true">→</span></a>
        <a :href="withBase('/' + locale + '/life/')">{{ t('nav.life') }} <span aria-hidden="true">→</span></a>
      </div>
      <ul class="recent-posts">
        <li v-for="post in allPosts.slice(0, 2)" :key="post.url">
          <a :href="withBase(post.url)">
            <time v-if="post.date" :datetime="post.date">{{ post.date }}</time>
            <span>{{ post.title }}</span>
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>
