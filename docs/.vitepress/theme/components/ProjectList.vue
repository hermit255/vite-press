<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import type { ThemeConfig } from '../../projects/types'

// config の起動時に docs/*/_project/project.ts を走査した結果（並び順どおり）
const { theme } = useData<ThemeConfig>()
</script>

<template>
  <section class="project-list">
    <h2 class="project-list-title">プロジェクト</h2>
    <div class="project-list-items">
      <a v-for="p in theme.projects" :key="p.dir" class="project-card" :href="withBase(p.link)">
        <span class="project-card-title">{{ p.title }}</span>
        <span v-if="p.description" class="project-card-description">{{ p.description }}</span>
        <code class="project-card-path">{{ p.link }}</code>
      </a>
    </div>
  </section>
</template>

<style scoped>
.project-list-title {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  border-top: 0 !important;
  padding-top: 0 !important;
}
.project-list-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}
.project-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 24px;
  border: 1px solid var(--vp-c-bg-soft);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none !important;
  transition: border-color 0.25s;
}
.project-card:hover {
  border-color: var(--vp-c-brand-1);
}
.project-card-title {
  font-weight: 600;
  font-size: 16px;
}
.project-card-description {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.project-card-path {
  align-self: flex-start;
  font-size: 12px;
}
</style>
