---
menu: { group: 運用サンプル集, order: 2 }
---

# 変数で用語を統一する

サービス名や業務用語を Markdown に直接書かず、**用語辞書のキーで参照**します。
表記を変えたくなったら辞書の 1 行を直すだけで、サイト全体に反映されます。

## 使い方

本文中に `$terms.キー` を二重の波かっこで囲んで書きます。

```md
{{ $terms.product }} は、{{ $terms.member }}からの{{ $terms.order }}を受け付けて{{ $terms.shipment }}までを管理します。
```

表示結果：

> {{ $terms.product }} は、{{ $terms.member }}からの{{ $terms.order }}を受け付けて{{ $terms.shipment }}までを管理します。

見出し・表・リンクのテキストの中でも使えます。

### {{ $terms.console }}の操作

この見出しも変数で書いています。右の目次やローカル検索にも、置換後の「{{ $terms.console }}」が入ります。

## 用語辞書

用語はスコープごとのファイルで定義します。全ページで使う用語は `docs/.vitepress/terms/global.ts` に、このガイド（`/guide/` 配下）だけで使う用語はプロジェクトの `docs/guide/_project/terms.ts` に書きます。

```ts [guide/_project/terms.ts]
export default {
  product: {
    label: 'ハコブネ',           // 正式な表記
    reading: 'はこぶね',         // 用語集の並び順に使う
    description: '本ドキュメントで扱う配送管理サービスの名称。',
    avoid: ['箱舟', 'HAKOBUNE']  // 使わない表記
  },
  member: {
    label: '会員',
    reading: 'かいいん',
    description: 'サービスに登録済みの利用者。',
    avoid: ['ユーザー', '顧客', 'お客様']
  },
  // ...
} satisfies TermSet
```

特定のディレクトリ配下だけで使う用語や、そこでだけ表記を変えたい用語は、別のスコープ（各プロジェクトの `_project/terms.ts` など）に分けて、パスごとに統合して使えます。詳しくは[用語集のスコープの説明](./glossary#スコープで辞書を分ける)を参照してください。

`label` だけでなく読みや説明、「使わない表記」も一緒に持たせておくと、同じデータから[用語集](./glossary)を自動生成できます。

### 階層で用語をまとめる

関連する用語は、グループ（`label` を持たないオブジェクト）でまとめて階層にできます。
参照するときはドットでたどります。階層のない用語（`$terms.member`）と、同じ辞書の中で混在させてかまいません。

```ts [guide/_project/terms.ts]
export default {
  member: { label: '会員', ... },       // → $terms.member
  plan: {                                // グループ（label を持たない）
    standard: { label: '通常便', ... },  // → $terms.plan.standard
    express: { label: '速達便', ... }    // → $terms.plan.express
  }
} satisfies TermSet
```

```md
{{ $terms.member }}は、{{ $terms.plan.standard }}と{{ $terms.plan.express }}から配送プランを選べます。
```

表示結果：

> {{ $terms.member }}は、{{ $terms.plan.standard }}と{{ $terms.plan.express }}から配送プランを選べます。

- `label`（文字列）を持つオブジェクトが**用語**、持たないオブジェクトが**グループ**です。グループはさらに入れ子にできます。
- グループそのもの（<code v-pre>{{ $terms.plan }}</code>）は表記を持たないので参照できません（未定義の用語キーとして警告が出ます）。
- キーには英数字と `_` だけを使います（`.` は階層の区切りです）。
- スコープの統合では、後のスコープが同じ位置のノードを丸ごと置き換えます。たとえば前のスコープの `plan` グループに対して、後のスコープで `plan.express` だけを定義すると、`plan.express` だけが差し替わり `plan.standard` は残ります。後のスコープで `plan` を用語として定義すると、`plan` グループ全体が置き換わります。

## 仕組み

2 段構えで置換しています。

| 段階 | 場所 | 効く範囲 |
|---|---|---|
| ビルド時 | `.vitepress/plugins/terms.ts`（markdown-it プラグイン） | Markdown の本文・見出し・表。ページタイトル・目次・検索インデックスにも反映される |
| 描画時 | `.vitepress/theme/index.ts`（`app.config.globalProperties.$terms`） | HTML ブロックや Vue コンポーネントの中 |

```ts [.vitepress/config.mts]
import { labelsFor } from './terms'
import { termsPlugin } from './plugins/terms'

export default defineConfig({
  markdown: {
    config(md) {
      // ページのパスから、そのページのスコープを統合した辞書を引く
      termsPlugin(md, labelsFor) // [!code focus]
    }
  }
})
```

::: details なぜ Vue の補間だけでは足りないのか
VitePress の Markdown は Vue テンプレートとしてコンパイルされるので、`app.config.globalProperties.$terms` を登録するだけでも本文には正しい表記が表示されます。

ただし Vue の補間は**ブラウザで描画するとき**に評価されるため、ビルド時に作られる次のものには <code v-pre>{{ $terms.product }}</code> という生の文字列が残ります。

- 見出しのアンカー ID と、ページの `<title>`
- ローカル検索のインデックス（「ハコブネ」で検索してもヒットしない）

そこで markdown-it の段階で先に置換し、Markdown の外（HTML ブロックやコンポーネント）だけを Vue の補間に任せています。
:::

HTML ブロックの中では Vue の補間が効きます。

```html
<div class="custom-block info">
  <p>お問い合わせは {{ $terms.company }} サポート窓口まで。</p>
</div>
```

<div class="custom-block info">
  <p>お問い合わせは {{ $terms.company }} サポート窓口まで。</p>
</div>

階層のある用語も、同じようにドットでたどれます。

```html
<div class="custom-block tip">
  <p>お急ぎの場合は {{ $terms.plan.express }} をご利用ください。</p>
</div>
```

<div class="custom-block tip">
  <p>お急ぎの場合は {{ $terms.plan.express }} をご利用ください。</p>
</div>

## ページ単位の変数

そのページだけで使う値は frontmatter に書き、`$frontmatter` で参照できます。

```md
---
apiVersion: v2
---

この API の現行バージョンは {{ $frontmatter.apiVersion }} です。
```

サイト全体の設定（`config.mts` の `title` など）を使いたいときは、`<script setup>` で `useData()` から取り出します。

```md
<script setup>
import { useData } from 'vitepress'
const { site } = useData()
</script>

このサイトの名前は {{ site.title }} です。
```

## 運用のポイント

- **辞書にない用語を書かない**：未定義のキーを使うと、ビルドログに `[terms] 未定義の用語キー` という警告が出ます。
- **「使わない表記」を grep で検出する**：辞書の `avoid` を使って、レビュー時に表記ゆれを機械的に見つけられます。
  ```bash
  grep -rn -e 'ユーザー' -e '顧客' -e 'オーダー' docs/ --include='*.md'
  ```
- **コードブロックは置換されない**：コードブロックの中はビルド時の置換も Vue の補間も効かないので、記法そのものをそのまま説明できます。
  ただし**インラインコード**（バッククォート 1 つ）の中は Vue の補間が効いてしまいます。記法をそのまま見せたいときは、バッククォートの代わりに `<code v-pre>` タグで囲みます（例：<code v-pre>{{ $terms.product }}</code>）。
- **名称変更の影響範囲がわかる**：`grep -rn '\$terms.product' docs/` で、その用語を使っている箇所を一覧できます。
