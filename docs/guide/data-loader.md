---
menu: { group: 運用サンプル集, order: 7 }
---

<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as errorCodes } from './error-codes.data'

const levelBadge = {
  info: 'info',
  warning: 'warning',
  error: 'danger',
  fatal: 'danger'
} as const

const filter = ref('')
const filtered = computed(() =>
  errorCodes.filter((e) =>
    [e.code, e.message, e.action].some((v) => v.includes(filter.value))
  )
)
</script>

# データから表を生成する

エラーコード一覧・権限マトリクス・設定値一覧のような表は、スプレッドシートや CSV で管理されていることがよくあります。
**データローダー**を使うと、そのファイルをビルド時に読み込んで表を生成できます。

## 例：エラーコード一覧

入力は `_parts/error-codes.csv` です（全 {{ errorCodes.length }} 件）。

<p>
  <input v-model="filter" placeholder="コード・メッセージで絞り込み" class="filter" />
</p>

<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>メッセージ</th><th>画面での対応</th></tr>
  </thead>
  <tbody>
    <tr v-for="e in filtered" :key="e.code" :id="e.code">
      <td><code>{{ e.code }}</code></td>
      <td><Badge :type="levelBadge[e.level]" :text="e.level" /></td>
      <td>{{ e.message }}</td>
      <td>{{ e.action }}</td>
    </tr>
  </tbody>
</table>

検索ボックスのように、**静的なドキュメントに小さな操作を付けられる**のも Vue で描画している利点です。

## 仕組み

### 1. 入力データ

<<< ./_parts/error-codes.csv

### 2. データローダー（`*.data.ts`）

ファイル名を `.data.ts`（または `.data.js`）で終わらせると、データローダーとして扱われます。`load()` の戻り値がビルド時に JSON 化され、ページに埋め込まれます。

<<< ./error-codes.data.ts

`watch` に指定したファイルが変わると、dev サーバーで自動的に再読み込みされます。

### 3. ページから使う

```md
<script setup lang="ts">
import { data as errorCodes } from './error-codes.data'
</script>

<table>
  <tr v-for="e in errorCodes" :key="e.code">
    <td>{{ e.code }}</td>
    <td>{{ e.message }}</td>
  </tr>
</table>
```

## 運用のポイント

- **編集者を選ばない**：エンジニア以外のメンバーにはスプレッドシートで編集してもらい、CSV を書き出してコミットするだけで反映できます。
- **他のシステムと共有できる**：同じ CSV / JSON をアプリのコード生成や、テストのフィクスチャにも使えます。
- **読み込みはビルド時だけ**：`load()` は Node.js 上で 1 回だけ実行され、ブラウザには結果の JSON だけが届きます。DB や API から取得することもできますが、ビルドのたびにアクセスが発生する点に注意してください。
- **CSV のパース**：この例は簡易的な `split(',')` です。値にカンマや改行が入る場合は `csv-parse` などのライブラリを使ってください（`docker compose run --rm docs npm add -D csv-parse`）。

<style scoped>
.filter {
  width: 100%;
  max-width: 360px;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}
</style>
