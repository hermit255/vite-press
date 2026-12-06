---
menu: { group: サンプルプロダクト1：TaskBoard, order: 0, text: 用語集 }
---

<script setup lang="ts">
import { useData } from 'vitepress'
import {
  compareTerms,
  flattenTermSet,
  relationsOf,
  scopesFor,
  termsFor,
  termSets,
  type TermSet
} from '../.vitepress/terms'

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
      overriddenBy: merged[key]?.scope === scope ? undefined : winnerScope(key),
      // 上位語・下位語などの関係。{ term: キー } の参照は、このページの辞書で表記に解決する
      relations: relationsOf(term, merged)
    }))
    .sort(compareTerms)
}))
</script>

# 用語集

このページの表は、[変数で用語を統一する](../techniques/variables)で使っている用語辞書 `docs/.vitepress/terms/` から**自動生成**しています。
辞書に用語を足せば、このページにも自動で行が増えます。

このページで使っているスコープ：<code v-for="s in scopes" :key="s" class="term-scope">{{ s }}</code>（後のスコープほど優先）

表の「キー」は、本文では <code v-pre>{{ $terms.キー }}</code> の形で参照します（例：キーが `plan.express` なら <code v-pre>{{ $terms.plan.express }}</code>）。

<template v-for="group in groups" :key="group.scope">
  <h3 :id="`scope-${group.scope}`">スコープ：{{ group.scope }}</h3>
  <p v-if="group.terms.length === 0" class="term-empty">このスコープに定義された用語はありません。</p>
  <table v-else>
    <thead>
      <tr>
        <th>用語</th>
        <th>読み</th>
        <th>説明</th>
        <th>関係</th>
        <th>キー</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="term in group.terms"
        :key="term.key"
        :id="term.overriddenBy ? undefined : `term-${term.key}`"
        :class="{ 'term-overridden': term.overriddenBy }"
      >
        <td><strong>{{ term.label }}</strong></td>
        <td>{{ term.reading }}</td>
        <td>
          {{ term.description }}
          <span v-if="term.overriddenBy" class="term-note">（このページでは {{ term.overriddenBy }} スコープの定義で上書き）</span>
        </td>
        <td>
          <div v-for="rel in term.relations" :key="rel.key" class="term-relation">
            <span class="term-relation-type">{{ rel.label }}</span>
            <template v-for="(ref, i) in rel.refs" :key="i">
              <template v-if="i > 0">、</template>
              <span v-if="ref.key" class="term" :data-term="ref.key" tabindex="0">{{ ref.label }}</span>
              <span v-else :class="{ 'term-avoid': rel.key === 'avoid' }">{{ ref.label }}</span>
            </template>
          </div>
        </td>
        <td><code>{{ term.key }}</code></td>
      </tr>
    </tbody>
  </table>
</template>

## 用語どうしの関係

用語には、ほかの語との関係を書けます。用語集の「関係」列に、次の表の順で表示されます。

| プロパティ | 関係 | 例 |
|---|---|---|
| `broader` | 上位語：この用語を一種として含む、より広い概念 | 速達便 → 配送プラン |
| `narrower` | 下位語：この用語の一種である、より狭い概念 | 配送プラン → 通常便、速達便 |
| `parts` | 部分：この用語を構成する部分 | 注文 → 注文明細、届け先、出荷 |
| `instances` | 実例：この概念に当てはまる個別のもの | 倉庫 → 東京倉庫、大阪倉庫 |
| `synonyms` | 類義語：意味が近く、言い換えに使ってよい語 | 会員 → 利用者 |
| `antonyms` | 対義語：意味が対になる語 | 出荷 ↔ 入荷 |
| `avoid` | 使わない表記：表記ゆれとして避ける語（打ち消し線で表示） | 会員 → ~~ユーザー~~、~~顧客~~ |

```ts [guide/_project/terms.ts]
order: {
  label: '注文',
  ...
  parts: ['注文明細', '届け先', { term: 'shipment' }]
},
```

- 関係の相手は、**用語に登録していない語**（`'注文明細'` のような文字列）でも、**登録済みの用語**（`{ term: 'shipment' }` のようにキーで指定）でもかまいません。
- キーで指定した相手は、このページで使われている辞書から表記を引き、本文の用語と同じく点線の下線付きで表示されます。マウスを乗せると、その用語の説明と関係がポップアップで出ます。辞書にないキーを指定すると、ビルドログに `[terms] 関係の参照先の用語がありません` という警告が出ます。
- 関係はキーの階層（`plan.express` のようなグループ）とは独立しています。グループに属していなくても上位語・下位語を書けます。
- 逆向きの関係は自動では補いません。上位語と下位語の両方を表示したいときは、それぞれの用語に書きます。
- 類義語は「言い換えに使ってよい語」、`avoid` は「使わない表記」です。表記ゆれとして避けたい語は `avoid` に書きます。

## スコープで辞書を分ける

用語はスコープごとにファイルを分けて定義し、ページのパスに応じて統合して使います。スコープには 2 種類あります。

```
docs/
├── .vitepress/terms/       # グローバルのスコープ
│   ├── index.ts            # 統合の仕組みと、グローバルのスコープの登録（globalTermSets）
│   ├── types.ts            # Term の型
│   └── global.ts           # global スコープ：全ページで使う用語
└── guide/_project/
    └── terms.ts            # guide スコープ：/guide/ 配下だけで使う用語（この用語集の中身）
```

- **プロジェクトのスコープ**は、各プロジェクトの `_project/terms.ts` です。スコープ名はディレクトリ名で、登録は要りません（起動時に走査されます）。
- プロジェクトのページでは、既定で `global` → プロジェクトのスコープ の順に統合されます（`/guide/` 配下なら `['global', 'guide']`）。
- 変えたいときは `_project/project.ts` に `scopes` を書きます。たとえば `scopes: ['global', 'vitaPress', 'guide']` とすれば、グローバルの `vitaPress` スコープも使えます。
- プロジェクトに属さないページ（トップページなど）は `global` だけを使います。

`scopes` は**後に書いたものほど優先**します。同じキーがあれば後のスコープで上書きされます（例：`global.ts` と `guide/_project/terms.ts` の両方に `product` があれば、`/guide/` 配下では `guide` スコープの表記になる）。
スコープの設定は、<code v-pre>{{ $terms.xxx }}</code> の置換・本文の用語の自動検出（ホバーの説明）・用語集のすべてに同じように効きます。

## 仕組み

Markdown の中に `<script setup>` を書くと、ビルド時に TypeScript のモジュールを読み込んで Vue のテンプレートで描画できます。
`useData()` で表示中のページのパスを取り、`scopesFor()` でそのページのスコープを、`termSets` で各スコープの用語を受け取って、スコープごとに表を作ります。
統合後の辞書（`termsFor()`）と見比べれば、後のスコープに上書きされている用語もわかります。

表の並び順は `compareTerms()` で決めていて、**階層を読みより優先**します。

1. **階層を持つ用語**（グループに属する用語。`plan.express` など）が先、階層を持たない用語（`member` など）が後。
   グループの中でも同じで、子グループの用語をそのグループ直下の用語より先にします（`plan.sub.*` → `plan.*` → `member` など）
2. 同じ階層のグループどうしはキーの順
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
