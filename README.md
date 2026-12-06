# vite-press

[VitePress](https://vitepress.dev/) で作るドキュメントサイトです。Node.js はコンテナ内だけで動かすので、ホストに必要なのは Docker だけです。

## 用語

このアプリケーションでは、次の語を以下の意味で使います。Issue・コミットメッセージ・エージェントへの指示でも同じ意味で使ってください。

| 用語 | キー | 意味 |
| --- | --- | --- |
| プロジェクト | `projects` | 画面左のサイドバー、すなわち `config.mts` の `themeConfig.sidebar` のキー（`/guide/` など）に属するドキュメント群 |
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
├── .vitepress/
│   ├── config.mts          # サイト設定（ナビ・サイドバーなど）
│   ├── terms/              # 用語辞書（{{ $terms.xxx }} の表記と、ホバーで出す説明の定義元。スコープごとにファイルを分ける）
│   ├── plugins/            # markdown-it プラグイン（用語の置換・用語ツールチップ）
│   └── theme/              # カスタムテーマ（文書情報の表示・ホバーポップアップなど）
├── index.md                # トップページ
└── guide/                  # ガイドページ・運用サンプル集（変数・include・データローダーなど）
    └── _parts/             # include / コード取り込み用の部品（ページとしては公開しない）
```

`docs/guide/` には、用語の変数化や `@include` による DB 定義の共有など、VitePress の機能を使ったドキュメント運用の例をまとめています。開発サーバーで http://localhost:5173/guide/sample を開いてください。

## デプロイ（GitHub Pages）

`main` に push すると、`.github/workflows/deploy.yml` がサイトをビルドして GitHub Pages に公開します。

最初の一度だけ、GitHub の **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。

公開先の URL（`/<リポジトリ名>/`）は CI で自動的に判定し、`VITEPRESS_BASE` として `base` に渡します。
