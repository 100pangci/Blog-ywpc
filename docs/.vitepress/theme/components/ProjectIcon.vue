<script setup lang="ts">
import type { Project } from '../projects'

defineProps<{ name: string, category: Project['category'] }>()
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    width="100%"
    height="100%"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g v-if="name === 'Chromorph'">
      <path d="M31 15v-4a5 5 0 0 0-5-5H14a5 5 0 0 0-5 5v26a5 5 0 0 0 5 5h12a5 5 0 0 0 5-5v-3M17 10h6M18 38h4" />
      <path class="accent" d="M20 19h6v-1.5a3 3 0 0 1 6 0V19h5v5h1.5a3 3 0 0 1 0 6H37v4H20v-5h1.5a3 3 0 0 0 0-6H20z" />
    </g>

    <g v-else-if="name === 'TeleVault'">
      <path class="accent" d="m11 15 25-9-6 17-7-5-4 3v-4zM19 17 36 6" />
      <path d="M14 22h-3l-4 8v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8l-4-8h-2M7 30h10l3 4h8l3-4h10" />
      <path d="M24 23v4m-3-3 3 3 3-3" />
    </g>

    <g v-else-if="name === 'Noxfold-Sync'">
      <path d="M7 23a17 17 0 0 1 30-10l1 1m0-7v7h-7M41 25a17 17 0 0 1-30 10l-1-1m0 7v-7h7" />
      <path class="accent" d="m24 14 9 5v10l-9 5-9-5V19zM15 19l9 5 9-5m-9 5v10" />
    </g>

    <g v-else-if="name === 'fnOS-Container-Edition'">
      <path class="accent" d="m6 15 22-7 14 6-22 7z" />
      <path d="M6 15v19l14 6 22-7V14M20 21v19M13 18v19m-3-14v6m6-4v6m10-7v9m5-11v9m5-11v9" />
    </g>

    <g v-else-if="name === 'XFS-for-Windows'">
      <path d="M6 31v6a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3Zm.2-1L11 11a4 4 0 0 1 4-3h18a4 4 0 0 1 4 3l4.8 19M12 34h7m16 0h1" />
      <path class="accent" d="M18 13h12l2 10H16zM24 13v10m-7-5h14" />
    </g>

    <g v-else-if="name === 'Lunavane'">
      <path class="accent" d="M23 7A17 17 0 0 0 9 32m12 9a17 17 0 0 0 20-16A15 15 0 0 1 23 7" fill="none" />
      <path d="m33 8 1.6 4.4L39 14l-4.4 1.6L33 20l-1.6-4.4L27 14l4.4-1.6zM14 35l5-6m5-1 5 3" />
      <circle cx="12" cy="37" r="3" />
      <circle cx="21" cy="26" r="3" />
      <circle cx="32" cy="32" r="3" />
    </g>

    <g v-else-if="name === 'PaperVaultQR'">
      <path d="M28 6H13a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V16zM28 6v8a2 2 0 0 0 2 2h8" />
      <path class="accent" d="M16 15h6v6h-6zM16 29h6v6h-6zM27 21h5v5h-5z" />
      <path d="M16 25h2m4 0h1m4 5h2m3 1v4h-2m-3 0h.1" />
    </g>

    <g v-else-if="name === 'vn_patch'">
      <path d="M22 13h-2l-4-4H9a3 3 0 0 0-3 3v24a3 3 0 0 0 3 3h30a3 3 0 0 0 3-3V21a3 3 0 0 0-3-3h-1M6 18h20" />
      <path class="accent" d="m6 34 10-10 9 9 7-7 10 10a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" />
      <path d="m33 6 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
    </g>

    <g v-else-if="name === 'VNDB-GUI-Rs'">
      <path d="M18 35a20 20 0 0 0-12 1V10q9-3 17 2 8-5 17-2v10M23 12v7m-12-3q3-1 7 1m-7 5q3-1 6 0m-6 6h4" />
      <circle class="accent" cx="29" cy="29" r="9" />
      <path d="m36 36 6 6M25 29a4 4 0 0 1 4-4" />
    </g>

    <g v-else-if="name === 'Binary-Patcher-Rs'">
      <path d="M21 14H10a3 3 0 0 0-3 3v19a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3V17a3 3 0 0 0-3-3ZM12 22h7m-7 5h5m-5 5h4" />
      <path class="accent" fill="none" d="M16 10a3 3 0 0 1 3-3h19a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H28M29 20h8m-4-4v8" />
    </g>

    <g v-else-if="category === 'games'">
      <path d="M16 12h16q7 0 9 11l2 11q-1 8-8 3l-6-7H19l-6 7q-7 5-8-3L7 23q2-11 9-11Z" />
      <path class="accent" d="M12 22h8m-4-4v8m14-3h1m3-4h1" stroke-width="3.5" />
    </g>
    <g v-else-if="category === 'vn'">
      <path d="M24 13Q15 7 5 10v27q10-3 19 3 9-6 19-3V10q-10-3-19 3v27" />
      <path class="accent" d="M12 18l6 1m-6 6 6 1M31 10v14l4-4 4 4V10" />
    </g>
    <g v-else-if="category === 'web'">
      <circle cx="24" cy="24" r="18" />
      <ellipse class="accent" cx="24" cy="24" rx="8" ry="18" />
      <path d="M7 18h34M7 30h34" />
    </g>
    <g v-else-if="category === 'android'">
      <rect x="12" y="5" width="24" height="38" rx="5" />
      <path d="M21 10h6m-6 28h6" />
      <path class="accent" d="M24 15l8 8-8 8-8-8z" />
    </g>
    <g v-else-if="category === 'nas'">
      <rect x="6" y="8" width="36" height="14" rx="4" />
      <rect x="6" y="26" width="36" height="14" rx="4" />
      <path class="accent" d="M13 15h1m-1 18h1m12-18h9m-9 18h9" stroke-width="3" />
    </g>
    <g v-else>
      <path d="m15 15-9 9 9 9m18-18 9 9-9 9" />
      <path class="accent" d="M28 8 20 40" />
    </g>
  </svg>
</template>

<style scoped>
.accent {
  stroke: var(--project-accent, currentColor);
  fill: var(--project-accent, currentColor);
  fill-opacity: 0.15;
}

.accent[fill='none'] {
  fill: none;
}
</style>
