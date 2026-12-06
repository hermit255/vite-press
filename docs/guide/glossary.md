<script setup lang="ts">
import { useData } from 'vitepress'
import { compareTerms, flattenTermSet, scopesFor, termsFor, termSets, type TermSet } from '../.vitepress/terms'

// このページのスコープごとに、そのスコープで定義された用語を並べる。
// 並び順は 階層（グループ）→ 読みの五十音順（compareTerms）
const { page } = useData()
const scopes = scopesFor(page.value.relativePath)
const merged = termsFor(page.value.relativePath)
// このページで key の位置を占めている用語のスコープ（グループごと置き換えられた場合は、置き換えた側）
const winnerScope = (key: string) =>
  merged[key]?.scope ??
  Object.entries(merged).find(([k]) => k.startsWith(key + '.') || key.startsWith(k + '.'))?.[1].scope
const groups = scopes.map((scope) => ({
  scope,
  terms: Object.entries(flattenTermSet(termSets[scope] as TermSet))
    .map(([key, term]) => ({
      key,
      ...term,
      // 後のスコープに同じキー（または重なるグループ）があると、このページではそちらが使われる
      overriddenBy: merged[key]?.scope === scope ? undefined : winnerScope(key)
    }))
    .sort(compareTerms)
}))
</script>

# 用語集

このページの表は、[変数で用語を統一する](./variables)で使っている用語辞書 `docs/.vitepress/terms/` から**自動生成**しています。
辞書に用語を足せば、このページにも自動で行が増えます。

このページで使っているスコープ：<code v-for="s in scopes" :key="s" class="term-scope">{{ s }}</code>（後のスコープほど優先）

<template v-for="group in groups" :key="group.scope">
  <h3 :id="`scope-${group.scope}`">スコープ：{{ group.scope }}</h3>
  <p v-if="group.terms.length === 0" class="term-empty">このスコープに定義された用語はありません。</p>
  <table v-else>
    <thead>
      <tr>
        <th>用語</th>
        <th>読み</th>
        <th>説明</th>
        <th>使わない表記</th>
        <th>キー</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="term in group.terms" :key="term.key" :class="{ 'term-overridden': term.overriddenBy }">
        <td><strong>{{ term.label }}</strong></td>
        <td>{{ term.reading }}</td>
        <td>
          {{ term.description }}
          <span v-if="term.overriddenBy" class="term-note">（このページでは {{ term.overriddenBy }} スコープの定義で上書き）</span>
        </td>
        <td><span v-for="a in term.avoid ?? []" :key="a" class="term-avoid">{{ a }}</span></td>
        <td><code>$terms.{{ term.key }}</code></td>
      </tr>
    </tbody>
  </table>
</template>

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
`useData()` で表示中のページのパスを取り、`scopesFor()` でそのページのスコープを、`termSets` で各スコープの用語を受け取って、スコープごとに表を作ります。
統合後の辞書（`termsFor()`）と見比べれば、後のスコープに上書きされている用語もわかります。

表の並び順は `compareTerms()` で決めていて、**階層を読みより優先**します。

1. どのグループにも属さない用語（`$terms.member` など）が先、グループに属する用語が後
2. グループどうしはキーの順。親グループの用語は子グループの用語より先（`plan.*` → `plan.sub.*`）
3. 同じグループの中では読みの五十音順

```md
<script setup lang="ts">
import { useData } from 'vitepress'
import { compareTerms, flattenTermSet, scopesFor, termSets } from '../.vitepress/terms'

const { page } = useData()
const groups = scopesFor(page.value.relativePath).map((scope) => ({
  scope,
  // 階層のある用語は 'plan.express' のようなドット区切りのキーに平らにする
  terms: Object.entries(flattenTermSet(termSets[scope]))
    .map(([key, term]) => ({ key, ...term }))
    .sort(compareTerms) // 階層 → 読みの五十音順
}))
</script>

<template v-for="group in groups" :key="group.scope">
  <h3>スコープ：{{ group.scope }}</h3>
  <table>
    <tr v-for="term in group.terms" :key="term.key">
      <td>{{ term.label }}</td>
      ...
    </tr>
  </table>
</template>
```

## 運用のポイント

- 用語集と本文が**同じデータ**から作られるので、「用語集では『会員』、本文では『ユーザー』」というズレが起きません。
- 用語の追加・変更のレビューは `terms/` の差分だけを見れば済みます。
