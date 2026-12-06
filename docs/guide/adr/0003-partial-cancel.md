---
adr: 3
title: 一部出荷済みの注文の部分キャンセル
status: proposed
date: 2026-12-02
deciders: 未定
---

# ADR-0003: 一部{{ $terms.shipment }}済みの{{ $terms.order }}の部分キャンセル

## 背景

1 件の{{ $terms.order }}に複数の{{ $terms.shipment }}がある場合、一部だけ{{ $terms.shipment }}済みの状態でキャンセル依頼が来ることがある。現状は[設計書](../design-order)のとおり、`received` 以外はキャンセルできない。

## 選択肢

1. 部分キャンセルを認めない（現状維持）
2. 未{{ $terms.shipment }}分だけキャンセルできるようにする

## 決定

未定（次回の設計レビューで決める）。
