<script setup lang="ts">
import { featuredProjects } from '../projects'
import { useI18n } from '../composables/useI18n'

const { locale } = useI18n()
</script>

<template>
  <ul class="project-links">
    <li v-for="project in featuredProjects" :key="project.repo">
      <a :href="'https://github.com/' + project.repo" target="_blank" rel="noopener noreferrer">{{ project.name }}</a>
      <span>{{ project.description[locale] }}</span>
    </li>
  </ul>
</template>
