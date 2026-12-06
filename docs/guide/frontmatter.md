---
menu: { group: 運用サンプル集, order: 8 }
docId: SMP-007
status: draft
approver: 未定
history:
  - { version: '0.1', date: '2026-12-01', author: '佐藤', note: '草案' }
  - { version: '0.2', date: '2026-12-06', author: '佐藤', note: '改訂履歴の書き方を追記' }
---

# 文書情報を frontmatter で管理する

設計書には文書番号・版数・ステータス・承認者・改訂履歴といった「表紙」の情報が付きものです。
これを本文に表で書くと、ページごとに書式がばらつきます。

VitePress では、**frontmatter にデータとして書き、テーマ側で決まった形に描画**できます。
このページの先頭に出ている文書情報の表も、下の frontmatter から自動で作られています。

## 書き方

ページの先頭に YAML で書きます。

```yaml
---
docId: SMP-007
status: draft        # draft / review / approved / obsolete
approver: 未定
history:
  - { version: '0.1', date: '2026-12-01', author: '佐藤', note: '草案' }
  - { version: '0.2', date: '2026-12-06', author: '佐藤', note: '改訂履歴の書き方を追記' }
---
```

- 版数は改訂履歴の最後の行から自動で決まるので、二重管理になりません。
- `status` がないページ（このサイトのガイドなど）には何も表示されません。

## 仕組み

`DocStatus.vue` が `useData()` で frontmatter を読み、表を描画します。

```vue [.vitepress/theme/components/DocStatus.vue]
<script setup lang="ts">
import { useData } from 'vitepress'
const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.status">
    <table>…文書番号・ステータス・版・承認者…</table>
    <details>…改訂履歴…</details>
  </div>
</template>
```

テーマの `doc-before` スロットに差し込んでいるので、各ページで呼び出す必要はありません。

```ts [.vitepress/theme/index.ts]
export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(DocStatus) // [!code focus]
    })
} satisfies Theme
```

## 本文から frontmatter を参照する

本文中では `$frontmatter` で値を参照できます。

```md
この文書の番号は {{ $frontmatter.docId }} です。
```

> この文書の番号は {{ $frontmatter.docId }} です。

## 運用のポイント

- **ステータスで一覧を作れる**：frontmatter はデータなので、`createContentLoader` で「レビュー中の設計書一覧」のようなページも作れます（[ADR 一覧](./adr/) がその例です）。
- **テンプレートを用意する**：新しい設計書を作るときにコピーする雛形ファイルに、frontmatter の項目を揃えておくと抜け漏れを防げます。
- **改訂履歴と git の履歴**：細かな変更は git に任せ、frontmatter の改訂履歴には「レビューを通した版」だけを書く、と決めておくと運用が軽くなります。最終更新日時は `lastUpdated: true` により git のコミット日時から自動で表示されます（ページ下部）。
