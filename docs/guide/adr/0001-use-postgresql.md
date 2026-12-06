---
adr: 1
title: DB に PostgreSQL を採用する
status: accepted
date: 2026-09-10
deciders: 山田, 佐藤
---

# ADR-0001: DB に PostgreSQL を採用する

## 背景

{{ $terms.product }} の{{ $terms.order }}・{{ $terms.shipment }}データを保存する RDBMS を選ぶ必要がある。

## 決定

PostgreSQL 17 を採用する。

## 理由

- `timestamptz` で日時をタイムゾーン付きで扱える。
- チームに運用経験がある。

## 影響

- テーブル定義は [DB 定義書](../db) にまとめる。
