---
layout: home

hero:
  name: VitePress Docs
  text: ドキュメントサイト
  tagline: Markdown で書いて、docker compose だけで動かす

features:
  - title: ホストを汚さない
    details: Node.js はコンテナ内だけで動きます。
  - title: ホットリロード
    details: docs/ 配下の Markdown を編集すると即座に反映されます。
  - title: 自動デプロイ
    details: main に push すると GitHub Pages に公開されます。
---

<!-- 一覧は docs/*/_project/project.ts から自動で作られる。プロジェクトを足してもこのページは編集しなくてよい -->
<ProjectList />
