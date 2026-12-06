---
menu: { group: 実例：ドキュメント一式, order: 1 }
docId: DB-001
status: approved
approver: 山田（テックリード）
history:
  - { version: '1.0', date: '2026-10-01', author: '佐藤', note: '初版' }
  - { version: '1.1', date: '2026-11-15', author: '鈴木', note: 'shipments テーブルを追加' }
---

# DB 定義書

{{ $terms.product }} で使うテーブルの定義です。各テーブルの定義は `techniques/_parts/db/` の部品を `@include` で取り込んでいます。

::: info このページの作り
テーブル定義を直接ここに書かず、部品を取り込んでいるだけです。同じ部品は[設計書：{{ $terms.order }}機能](./design-order)からも引用されています。
:::

## テーブル一覧

| 論理名 | 物理名 |
|---|---|
| {{ $terms.member }} | [`members`](#members) |
| {{ $terms.order }} | [`orders`](#orders) |
| {{ $terms.shipment }} | [`shipments`](#shipments) |

## {{ $terms.member }} {#members}

<!--@include: ./_parts/db/members.md#summary-->

### カラム {#members-columns}

<!--@include: ./_parts/db/members.md#columns-->

### インデックス {#members-indexes}

<!--@include: ./_parts/db/members.md#indexes-->

## {{ $terms.order }} {#orders}

<!--@include: ./_parts/db/orders.md#summary-->

### カラム {#orders-columns}

<!--@include: ./_parts/db/orders.md#columns-->

### インデックス {#orders-indexes}

<!--@include: ./_parts/db/orders.md#indexes-->

## {{ $terms.shipment }} {#shipments}

<!--@include: ./_parts/db/shipments.md#summary-->

### カラム {#shipments-columns}

<!--@include: ./_parts/db/shipments.md#columns-->

### インデックス {#shipments-indexes}

<!--@include: ./_parts/db/shipments.md#indexes-->
