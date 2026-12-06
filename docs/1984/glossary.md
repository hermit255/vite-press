---
menu: { group: 資料, order: 2, text: 用語集 }
---

<script setup lang="ts">
import { computed, ref } from 'vue'
import { categories1984, terms1984 } from './_project/terms'

const filter = ref('')

// 分類ごとに、読みの五十音順で並べる
const groups = computed(() =>
  categories1984
    .map((category) => ({
      category,
      items: Object.entries(terms1984)
        .map(([key, term]) => ({ key, ...term }))
        .filter((term) => term.category === category)
        .filter((term) =>
          [term.label, term.reading, term.original, term.description].some((v) =>
            v?.toLowerCase().includes(filter.value.toLowerCase())
          )
        )
        .sort((a, b) => a.reading.localeCompare(b.reading, 'ja'))
    }))
    .filter((group) => group.items.length)
)
const total = Object.keys(terms1984).length
</script>

# 用語集

『一九八四年』の世界を構成する用語の一覧です（全 {{ total }} 語）。このプロジェクトの各ページで点線の下線が付いた言葉の説明は、すべてここと同じデータから表示しています。

<p>
  <input v-model="filter" placeholder="用語・読み・原語・説明で絞り込み" class="glossary-filter" />
</p>

<section v-for="group in groups" :key="group.category">
  <h2 :id="group.category">{{ group.category }}</h2>
  <table>
    <thead>
      <tr><th>用語</th><th>原語</th><th>説明</th></tr>
    </thead>
    <tbody>
      <tr v-for="term in group.items" :key="term.key" :id="term.key">
        <td><strong>{{ term.label }}</strong><br><small>{{ term.reading }}</small></td>
        <td><small>{{ term.original }}</small></td>
        <td>{{ term.description }}</td>
      </tr>
    </tbody>
  </table>
</section>

<p v-if="!groups.length">該当する用語はありません。</p>

::: details 用語の追加のしかた
用語は `docs/1984/_project/terms.ts` に定義しています。1 件足すと、この用語集・[登場人物](./characters)（分類が「人物」の場合）・本文のホバー説明のすべてに反映されます。

```ts
export const terms1984 = {
  victoryMansions: {
    label: 'ヴィクトリー・マンション',
    reading: 'ゔぃくとりーまんしょん',
    original: 'Victory Mansions',
    category: '暮らし',
    description: 'ウィンストンが住む古いアパート。エレベーターはめったに動かない。'
  }
}
```

この辞書はプロジェクトの `_project/terms.ts`（`1984` スコープ）なので `/1984/` 配下のページだけに適用され、ほかのプロジェクトのページで「党」や「蒸発」に説明が付くことはありません。表記を本文に埋め込みたいときは <code v-pre>{{ $terms.bigBrother }}</code> のように変数で参照することもできます（例：{{ $terms.bigBrother }}）。
:::

<style scoped>
.glossary-filter {
  width: 100%;
  max-width: 360px;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}
</style>
