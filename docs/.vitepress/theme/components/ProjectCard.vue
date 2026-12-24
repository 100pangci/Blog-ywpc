<script setup lang="ts">
import { useI18n } from '../composables/useI18n'
import type { Project } from '../projects'
import ProjectIcon from './ProjectIcon.vue'

defineProps<{ project: Project }>()
const { locale, t } = useI18n()
</script>

<template>
  <article class="project-card" :data-category="project.category" :data-compact="!project.screenshot || undefined">
    <div class="project-body">
      <div class="project-heading">
        <span class="project-icon"><ProjectIcon :name="project.name" :category="project.category" /></span>
        <h3>
          <a :href="'https://github.com/' + project.repo" target="_blank" rel="noopener noreferrer">
            {{ project.name }}
            <span class="visually-hidden"> · GitHub</span>
            <svg class="project-external" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 15 15 5M5 5h10v10" />
            </svg>
          </a>
        </h3>
      </div>
      <p>{{ project.description[locale] }}</p>
      <ul class="project-stack">
        <li v-if="project.repo.startsWith('GalGame-Work/')" class="project-label">GalGame-Work</li>
        <li v-if="project.upstream" class="project-label">Fork<span class="visually-hidden"> · {{ project.upstream }}</span></li>
        <li v-if="project.archived" class="project-label">{{ t('projects.archived') }}</li>
        <li v-for="term in project.stack" :key="term">{{ term }}</li>
      </ul>
    </div>
    <slot />
  </article>
</template>
