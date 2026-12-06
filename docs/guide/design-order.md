---
menu: { group: 実例：ドキュメント一式, order: 2 }
docId: DES-012
status: review
approver: 未定
history:
  - { version: '0.1', date: '2026-11-20', author: '鈴木', note: '草案' }
  - { version: '0.2', date: '2026-12-01', author: '鈴木', note: 'キャンセル条件を追記' }
---

# 設計書：{{ $terms.order }}機能

## 概要

{{ $terms.member }}が {{ $terms.product }} 上で{{ $terms.order }}を作成し、{{ $terms.shipment }}されるまでの状態を管理する。
{{ $terms.console }}のオペレーターは、{{ $terms.shipment }}前の{{ $terms.order }}をキャンセルできる。

## 状態遷移

アプリの実装（`_parts/code/order-status.ts`）から遷移ルールを直接取り込んでいる。実装を変えればこの設計書も変わる。

<<< ./_parts/code/order-status.ts#transitions{ts}

| 現在の状態 | 遷移できる状態 | 備考 |
|---|---|---|
| `received`（受付済み） | `shipped` / `canceled` | |
| `shipped`（{{ $terms.shipment }}済み） | なし | キャンセル不可（エラーコード [E2002](./data-loader#E2002)） |
| `canceled`（キャンセル） | なし | |

## 関連テーブル

DB 定義書と同じ部品から、カラム定義だけを引用している。全体は [DB 定義書](./db) を参照。

### orders（{{ $terms.order }}）

<!--@include: ./_parts/db/orders.md#columns-->

### shipments（{{ $terms.shipment }}）

<!--@include: ./_parts/db/shipments.md#columns-->

## 処理仕様

### キャンセル

1. {{ $terms.console }}で対象の{{ $terms.order }}を開き、「キャンセル」を押す。
2. `orders.status` が `received` であることを確認する。それ以外ならエラー E2002 を返す。
3. `orders.status` を `canceled` に更新する。
4. {{ $terms.member }}にキャンセル完了メールを送る。

::: warning 未決事項
一部だけ{{ $terms.shipment }}済みの{{ $terms.order }}を部分キャンセルできるようにするかは、[ADR-0003](./adr/0003-partial-cancel) で検討中。
:::
