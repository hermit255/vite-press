---
adr: 2
title: 設計書を VitePress で管理する
status: accepted
date: 2026-10-01
deciders: 山田
---

# ADR-0002: 設計書を VitePress で管理する

## 背景

Excel の設計書では、DB 定義を各設計書に転記するうちに内容がずれていた。また、用語の表記ゆれ（「{{ $terms.member }}」「ユーザー」「顧客」）が多かった。

## 決定

設計書を Markdown で書き、VitePress でサイトとして公開する。

## 理由

- [`@include`](../include) で DB 定義を 1 か所に集約できる。
- [用語変数](../variables) で表記を統一できる。
- git でレビュー・履歴管理ができる。

## 影響

- 非エンジニアのメンバー向けに、Markdown の書き方の勉強会を開く。
