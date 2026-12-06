<script setup lang="ts">
import { useData } from 'vitepress'
import { scopesFor, termsFor } from '../.vitepress/terms'

// このページのスコープの用語を、読みの五十音順に並べる
const { page } = useData()
const scopes = scopesFor(page.value.relativePath)
const list = Object.entries(termsFor(page.value.relativePath))
  .map(([key, term]) => ({ key, ...term }))
  .sort((a, b) => a.reading.localeCompare(b.reading, 'ja'))
</script>

# 用語集

このページの表は、[変数で用語を統一する](./variables)で使っている用語辞書 `docs/.vitepress/terms/` から**自動生成**しています。
辞書に用語を足せば、このページにも自動で行が増えます。

このページで使っているスコープ：<code v-for="s in scopes" :key="s" class="term-scope">{{ s }}</code>

<table>
  <thead>
    <tr>
      <th>用語</th>
      <th>読み</th>
      <th>説明</th>
      <th>使わない表記</th>
      <th>キー</th>
      <th>スコープ</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="term in list" :key="term.key">
      <td><strong>{{ term.label }}</strong></td>
      <td>{{ term.reading }}</td>
      <td>{{ term.description }}</td>
      <td><span v-for="a in term.avoid ?? []" :key="a" class="term-avoid">{{ a }}</span></td>
      <td><code>$terms.{{ term.key }}</code></td>
      <td>{{ term.scope }}</td>
    </tr>
  </tbody>
</table>

## スコープで辞書を分ける

用語はスコープごとにファイルを分けて定義し、ページのパスに応じて統合して使います。

```
docs/.vitepress/terms/
├── index.ts    # スコープの登録と、パスごとの使い分け（scopeRules）
├── types.ts    # Term の型
├── global.ts   # global スコープ：全ページで使う用語
└── guide.ts    # guide スコープ：/guide/ 配下だけで使う用語（この用語集の中身）
```

どのページでどのスコープを使うかは `index.ts` の `scopeRules` で決めます。

```ts
/** どのルールにも当てはまらないページで使うスコープ */
export const defaultScopes: ScopeName[] = ['global']

/** パスごとのスコープ設定。複数当てはまるときは path が最も長いルールを使う */
export const scopeRules: ScopeRule[] = [
  // /guide/ 配下では global と guide の用語を使う
  { path: 'guide/', scopes: ['global', 'guide'] }
]
```

- `scopes` は**後に書いたものほど優先**します。同じキーがあれば後のスコープで上書きされます（例：`global.ts` と `guide.ts` の両方に `product` があれば、`/guide/` 配下では `guide.ts` の表記になる）。
- スコープの設定は、<code v-pre>{{ $terms.xxx }}</code> の置換・本文の用語の自動検出（ホバーの説明）・用語集のすべてに同じように効きます。
- 新しいスコープを足すときは、`terms/<スコープ名>.ts` を作って `index.ts` の `termSets` に登録し、`scopeRules` にルールを足します。

## 仕組み

Markdown の中に `<script setup>` を書くと、ビルド時に TypeScript のモジュールを読み込んで Vue のテンプレートで描画できます。
`useData()` で表示中のページのパスを取り、そのページのスコープを統合した辞書を `termsFor()` で受け取ります。

```md
<script setup lang="ts">
import { useData } from 'vitepress'
import { termsFor } from '../.vitepress/terms'

const { page } = useData()
const list = Object.entries(termsFor(page.value.relativePath))
  .map(([key, term]) => ({ key, ...term }))
  .sort((a, b) => a.reading.localeCompare(b.reading, 'ja'))
</script>

<table>
  <tr v-for="term in list" :key="term.key">
    <td>{{ term.label }}</td>
    ...
  </tr>
</table>
```

## 運用のポイント

- 用語集と本文が**同じデータ**から作られるので、「用語集では『会員』、本文では『ユーザー』」というズレが起きません。
- 用語の追加・変更のレビューは `terms/` の差分だけを見れば済みます。
