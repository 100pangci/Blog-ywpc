<script setup lang="ts">
import { categories, projects } from '../projects'
import { useI18n } from '../composables/useI18n'

const { locale, t } = useI18n()
const remaining = projects.filter(p => !p.inBiography)
const groups = categories.map(category => ({
  category,
  items: remaining.filter(p => p.category === category),
})).filter(group => group.items.length)
</script>

<template>
  <details v-if="remaining.length" class="project-links">
    <summary>{{ t('projects.more', { count: remaining.length }) }}</summary>
    <section v-for="group in groups" :key="group.category">
      <strong>{{ t('projects.' + group.category) }}</strong>
      <ul>
        <li v-for="project in group.items" :key="project.repo">
          <a :href="'https://github.com/' + project.repo" target="_blank" rel="noopener noreferrer">{{ project.name }}</a>
          <small v-if="project.repo.startsWith('GalGame-Work/')">GalGame-Work</small>
          <small v-if="project.upstream">Fork</small>
          <small v-if="project.archived">{{ t('projects.archived') }}</small>
          <span>{{ project.description[locale] }}</span>
        </li>
      </ul>
    </section>
  </details>
</template>
