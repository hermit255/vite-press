---
menu: { group: 実例：ドキュメント一式, order: 3 }
---

<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as adrs } from './adr.data'

const statusBadge = {
  proposed: { type: 'warning', text: '提案中' },
  accepted: { type: 'tip', text: '承認' },
  deprecated: { type: 'danger', text: '廃止' },
  superseded: { type: 'info', text: '置き換え' }
} as const
</script>

# ADR 一覧

アーキテクチャ上の決定記録（Architecture Decision Record）の一覧です。
この表は `techniques/adr/*.md` の frontmatter から**自動生成**しています。ADR を 1 ファイル追加すれば、この一覧にも自動で載ります。

<table>
  <thead>
    <tr><th>番号</th><th>タイトル</th><th>ステータス</th><th>日付</th></tr>
  </thead>
  <tbody>
    <tr v-for="adr in adrs" :key="adr.no">
      <td>{{ adr.no }}</td>
      <td><a :href="withBase(adr.url)">{{ adr.title }}</a></td>
      <td><Badge :type="statusBadge[adr.status].type" :text="statusBadge[adr.status].text" /></td>
      <td>{{ adr.date }}</td>
    </tr>
  </tbody>
</table>

## 仕組み

`createContentLoader` は、指定したパターンに合う Markdown を読み、URL と frontmatter をデータとして返すデータローダーです。

<<< ./adr.data.ts

各 ADR には、一覧に必要な情報を frontmatter で持たせます。

```yaml
---
adr: 3
title: 一部出荷済みの注文の部分キャンセル
status: proposed   # proposed / accepted / deprecated / superseded
date: 2026-12-02
---
```

## 運用のポイント

- **一覧ページを手で更新しない**：ADR・議事録・リリースノートのように「1 件 1 ファイルで増えていくもの」は、一覧を自動生成すると更新漏れがなくなります。
- **frontmatter の項目を揃える**：一覧に出したい項目は必ず frontmatter に書くルールにします。新規作成用の雛形ファイルを用意しておくと確実です。
- **本文も取れる**：`createContentLoader` に `{ excerpt: true }` や `{ render: true }` を渡すと、冒頭の抜粋や本文の HTML も取得できます（ブログの記事一覧などに使えます）。
