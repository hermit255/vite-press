---
menu: { group: 運用サンプル集, order: 1, text: 概要 }
---

# VitePress 活用

VitePress は「Markdown を HTML にする」だけでなく、**ビルド時に Markdown を組み立てる仕組み**を持っています。
これを使うと、Word や Excel の設計書でつらかった「同じことを何か所にも書く」「表記がばらつく」問題を、仕組みで防げます。

このセクションでは、架空の配送管理サービス「{{ $terms.product }}」のドキュメントを題材に、運用で役立つ機能を紹介します。

## 機能と解決する課題

| 機能 | 解決する課題 | ページ |
|---|---|---|
| 変数（用語辞書） | サービス名・用語の表記ゆれ、名称変更時の一括修正など | [変数で用語を統一する](./variables) |
| 用語集 | 変数設定が表として可視化される | [用語集（自動生成）](./glossary) |
| ホバーポップアップ | 用語の説明・リンク先の概要をページ移動せずに確認できる | [用語の説明とリンクプレビュー](./hover-popup) |
| `@include` | 一つの資料を複数の場面で引用できる | [include で表を共有する](./include) |
| コード取り込み `<<<` | 常に最新の状態のソースコードを引用できる | [ソースコードを取り込む](./code-import) |
| データローダー | CSV / JSON ファイルを表として表示 | [データから表を生成する](./data-loader) |
| frontmatter + テーマ | ページ内データ定義 | [文書情報を frontmatter で管理する](./frontmatter) |
| `createContentLoader` | ADR・議事録の一覧ページの更新漏れ防止 | [ADR 一覧](./adr/) |
| 記法の拡張 | よりテクニカルなコード表記 | [記法の拡張](./markdown-extensions) |

## 実例：ドキュメント一式

上の機能を組み合わせた、実際の運用に近いページです。

- [DB 定義書](./db) … テーブル定義の部品を `@include` して全テーブルを並べたページ
- [設計書：{{ $terms.order }}機能](./design-order) … 同じ部品から必要な部分だけを引用した設計書
- [ADR 一覧](./adr/) … 個別の ADR ページから一覧を自動生成

## ファイル構成

```
docs/
├── .vitepress/
│   ├── config.mts            # srcExclude と markdown プラグインの登録
│   ├── terms/                # 用語辞書（表記の唯一の定義元。スコープごとにファイルを分ける）
│   ├── plugins/
│   │   ├── terms.ts          # {{ $terms.xxx }} をビルド時に置換する markdown-it プラグイン
│   │   └── termTooltip.ts    # 本文中の用語にホバーで説明を出す markdown-it プラグイン
│   └── theme/
│       ├── index.ts          # $terms の登録、文書情報・ポップアップの差し込み
│       └── components/       # DocStatus.vue / HoverPopup.vue
└── techniques/
    ├── _parts/               # 部品置き場（ページとしては公開しない）
    │   ├── db/*.md           # テーブル定義の部品
    │   ├── code/             # 取り込み元のソースコード
    │   └── error-codes.csv   # データローダーの入力
    ├── *.md                  # 各サンプルページ
    └── adr/                  # ADR と一覧の自動生成
```

::: tip _parts/ はページにならない
`config.mts` で `srcExclude: ['**/_parts/**']` を指定しているので、部品ファイルが単独のページとして公開されたり、検索結果に出たりすることはありません。
:::
