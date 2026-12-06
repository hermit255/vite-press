# Web App Docs Kit

Web アプリケーションの構築・改修のための設計書テンプレートと記入例を、[VitePress](https://vitepress.dev/) のサイトとしてまとめたものです。Node.js はコンテナ内だけで動かすので、ホストに必要なのは Docker だけです。

- 公開サイト：https://hermit255.github.io/vite-press/
- 収録内容：要件定義・機能・画面・API・DB・テスト・改修設計・ADR の 8 種類のテンプレートと、架空のタスク管理アプリ「TaskBoard」の記入例

## 用語

このアプリケーションでは、次の語を以下の意味で使います。Issue・コミットメッセージ・エージェントへの指示でも同じ意味で使ってください。

| 用語 | キー | 意味 |
| --- | --- | --- |
| プロジェクト | `projects` | `docs/` 直下の、`_project/` を持つディレクトリ（`docs/guide/` など）に属するドキュメント群。ナビの項目と画面左のサイドバーはプロジェクトごとに作られる |
| ドキュメント | `docs` | 1 つのページ、またはその元になる md ファイル |
| 用語 | `terms` | `docs/.vitepress/terms/` 配下で定義されたデータ、またはそれを描画した表（用語集） |

定義元は [`docs/.vitepress/terms/vitaPress.ts`](docs/.vitepress/terms/vitaPress.ts) です。意味を変えたときは、この表と `CLAUDE.md` の「用語」も合わせて更新してください。

## セットアップ

```bash
cp .env.example .env              # 必要に応じて UID / GID / DOCS_PORT を編集する
docker compose build
docker compose run --rm docs npm ci
```

## 開発サーバー

```bash
docker compose up -d
docker compose logs -f docs
```

ブラウザで http://localhost:5173 を開きます。`docs/` 配下の Markdown を編集すると自動で反映されます。

停止するとき：

```bash
docker compose down
```

## ビルドとプレビュー

```bash
docker compose run --rm docs npm run docs:build                                  # docs/.vitepress/dist に出力
docker compose run --rm -p 4173:4173 docs npm run docs:preview -- --host 0.0.0.0  # http://localhost:4173
```

## パッケージの追加

```bash
docker compose run --rm docs npm add -D <package>
```

## ディレクトリ構成

```
docs/
├── .vitepress/             # サイト全体（グローバル）の設定
│   ├── config.mts          # サイト設定。ナビ・サイドバーはプロジェクトの走査結果から作る。mermaid コードブロックの変換も行う
│   ├── projects/           # プロジェクトの走査（ナビ・サイドバー・用語スコープの組み立て）
│   ├── terms/              # グローバルの用語辞書と、用語スコープの統合の仕組み
│   ├── plugins/            # markdown-it プラグイン（用語の置換・用語ツールチップ）
│   └── theme/              # カスタムテーマ（Mermaid・文書情報の表示・ホバーポップアップ・プロジェクト一覧など）
├── index.md                # トップページ（プロジェクトの一覧は自動生成）
├── guide/                  # プロジェクト：テンプレートの使い方・進め方と、VitePress 活用例（変数・include・データローダーなど）
│   ├── _project/           # このプロジェクトの設定（ページとしては公開しない）
│   │   ├── project.ts      # 名前・説明・並び順・サイドバーのグループ順
│   │   └── terms.ts        # 用語（guide スコープ）
│   └── _parts/             # include / コード取り込み用の部品（ページとしては公開しない）
├── templates/              # プロジェクト：白紙のテンプレート
├── sample/                 # プロジェクト：記入例（TaskBoard）
└── 1984/                   # プロジェクト：オーウェル『一九八四年』の世界観紹介（用語・引用・図の活用例）
```

図は ```` ```mermaid ```` のコードブロックで書けます。

`docs/guide/` には、テンプレートの使い方に加えて、用語の変数化や `@include` による DB 定義の共有など、VitePress の機能を使ったドキュメント運用の例をまとめています。開発サーバーで http://localhost:5173/guide/ を開いてください。

## プロジェクトを追加する

`docs/` 直下にディレクトリを作り、`_project/project.ts` を置くだけです。`docs/.vitepress/` や `docs/index.md` は編集しません。

```
docs/<プロジェクト>/
├── _project/
│   ├── project.ts   # 必須。title / description / order / groups / scopes（型は ProjectConfig）
│   └── terms.ts     # 任意。このプロジェクトの用語（スコープ名はディレクトリ名）
├── index.md         # プロジェクトのトップ（ナビとトップページの一覧からのリンク先）
└── *.md
```

- ナビの項目とトップページの一覧は `project.ts` から自動で作られます。
- サイドバーには、frontmatter に `menu` を書いたページだけが載ります。

  ```md
  ---
  menu: { group: 運用サンプル集, order: 1, text: 概要 }
  ---
  ```

  `group` の並び順は `project.ts` の `groups` で決めます。`text` を省略すると frontmatter の `title`、それもなければ最初の `#` 見出しを使います。
- 開発サーバーの起動中にプロジェクトを足したり `_project/` や `menu` を変えたりすると、自動で再起動して反映されます。
- `_project/*.ts` は Node が型注釈を取り除いてそのまま読み込むので、`enum` などの型注釈を取り除くだけでは動かない構文は使えません（型の import は `import type` で書きます）。

詳しくは http://localhost:5173/guide/projects を参照してください。

## デプロイ（GitHub Pages）

`main` に push すると、`.github/workflows/deploy.yml` がサイトをビルドして GitHub Pages に公開します。

最初の一度だけ、GitHub の **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。

公開先の URL（`/<リポジトリ名>/`）は CI で自動的に判定し、`VITEPRESS_BASE` として `base` に渡します。
