<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

interface History {
  version: string
  date: string
  author: string
  note: string
}

const { frontmatter } = useData()

const statusLabel: Record<string, { text: string; type: 'tip' | 'warning' | 'danger' | 'info' }> = {
  draft: { text: '草案', type: 'warning' },
  review: { text: 'レビュー中', type: 'info' },
  approved: { text: '承認済み', type: 'tip' },
  obsolete: { text: '廃止', type: 'danger' }
}

const status = computed(() => statusLabel[frontmatter.value.status])
const history = computed<History[]>(() => frontmatter.value.history ?? [])
</script>

<template>
  <div v-if="status" class="doc-status">
    <table>
      <tbody>
        <tr>
          <th>文書番号</th>
          <td>{{ frontmatter.docId ?? '-' }}</td>
          <th>ステータス</th>
          <td><Badge :type="status.type" :text="status.text" /></td>
        </tr>
        <tr>
          <th>版</th>
          <td>{{ history.at(-1)?.version ?? '-' }}</td>
          <th>承認者</th>
          <td>{{ frontmatter.approver ?? '-' }}</td>
        </tr>
      </tbody>
    </table>
    <details v-if="history.length">
      <summary>改訂履歴（{{ history.length }} 件）</summary>
      <table>
        <thead>
          <tr><th>版</th><th>日付</th><th>作成者</th><th>内容</th></tr>
        </thead>
        <tbody>
          <tr v-for="h in [...history].reverse()" :key="h.version">
            <td>{{ h.version }}</td>
            <td>{{ h.date }}</td>
            <td>{{ h.author }}</td>
            <td>{{ h.note }}</td>
          </tr>
        </tbody>
      </table>
    </details>
  </div>
</template>

<style scoped>
.doc-status {
  margin-bottom: 24px;
  font-size: 14px;
}
.doc-status table {
  margin: 0;
}
.doc-status th {
  white-space: nowrap;
}
.doc-status details {
  margin-top: 8px;
}
.doc-status summary {
  cursor: pointer;
  color: var(--vp-c-text-2);
}
</style>
