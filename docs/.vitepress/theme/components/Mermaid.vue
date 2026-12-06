<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { renderMermaid } from '../mermaid'

// code は Markdown の ```mermaid ブロックの中身を encodeURIComponent したもの
const props = defineProps<{ code: string }>()
const { isDark } = useData()
const svg = ref('')
const error = ref('')

async function draw() {
  try {
    svg.value = await renderMermaid(decodeURIComponent(props.code), isDark.value)
    error.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : String(e)
  }
}

onMounted(draw)
watch(isDark, draw)
</script>

<template>
  <div class="mermaid-diagram" v-html="svg" />
  <pre v-if="error" class="mermaid-error">Mermaid の図を描画できませんでした:
{{ error }}</pre>
</template>

<style scoped>
.mermaid-diagram {
  margin: 16px 0;
  overflow-x: auto;
  text-align: center;
}
.mermaid-error {
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--vp-c-danger-soft);
  color: var(--vp-c-danger-1);
  font-size: 13px;
  white-space: pre-wrap;
}
</style>
