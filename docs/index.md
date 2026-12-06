---
layout: home

hero:
  name: Web App Docs Kit
  text: 構築・改修のための設計書テンプレート
  tagline: 要件から DB・API・テスト・改修まで、そのまま使えるひな型と記入例
  actions:
    - theme: brand
      text: はじめに
      link: /guide/
    - theme: alt
      text: テンプレート一覧
      link: /templates/
    - theme: alt
      text: サンプルを見る
      link: /sample/

features:
  - icon: 📝
    title: テンプレート
    details: 要件定義・機能・画面・API・DB・テスト・改修設計・ADR の 8 種類。コピーして記入するだけで始められます。
    link: /templates/
    linkText: 一覧へ
  - icon: 🗂️
    title: 記入済みサンプル
    details: 小さなタスク管理アプリ「TaskBoard」を題材に、すべてのテンプレートを記入した例を収録しています。
    link: /sample/
    linkText: サンプルへ
  - icon: 🔁
    title: 改修にも対応
    details: 影響範囲のチェックリストと移行・ロールバック手順を含む改修設計書で、既存システムの変更を安全に進められます。
    link: /sample/changes/cr-001-task-tags
    linkText: 改修の記入例
  - icon: 👁️
    title: 機能の活用例：1984
    details: オーウェル『一九八四年』の世界観を題材に、用語のホバー説明・用語集の自動生成・引用・図・データ生成を使ったページ群を収録しています。
    link: /1984/
    linkText: 1984 へ
---

<!-- 一覧は docs/*/_project/project.ts から自動で作られる。プロジェクトを足してもこのページは編集しなくてよい -->
<ProjectList />
