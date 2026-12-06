---
menu: { group: はじめに, order: 1, text: プロジェクトとサイドバー }
---

# プロジェクトとサイドバー

ページは `docs/` 配下に Markdown で追加します。ファイルパスがそのまま URL になります。

| ファイル | URL |
| --- | --- |
| `docs/index.md` | `/` |
| `docs/techniques/index.md` | `/techniques/` |
| `docs/techniques/variables.md` | `/techniques/variables` |

## プロジェクト

`docs/` 直下の、`_project/` を持つディレクトリが 1 つのプロジェクトです（このページは `docs/techniques/`）。
プロジェクトごとの設定は `_project/` に閉じ込めてあり、プロジェクトを足すときに `docs/.vitepress/` の設定を編集する必要はありません。

```
docs/<プロジェクト>/
├── _project/
│   ├── project.ts   # 名前・説明・並び順・サイドバーのグループ順
│   └── terms.ts     # このプロジェクトの用語（任意）
├── index.md         # プロジェクトのトップ
└── *.md
```

```ts [techniques/_project/project.ts]
export default {
  title: 'VitePress 活用',         // ナビとトップページの一覧に出る名前
  description: 'VitePress を使ったドキュメント運用の機能と、その実例',
  order: 4,                         // ナビ・一覧の並び順
  groups: ['はじめに', '運用サンプル集', '実例：ドキュメント一式'] // サイドバーのグループの並び順
} satisfies ProjectConfig
```

- ナビの項目と、[トップページ](/)の一覧は `project.ts` から自動で作られます。
- `terms.ts` の用語は、このプロジェクトのページだけで使えます（スコープ名はディレクトリ名）。詳しくは[用語集のスコープの説明](./glossary#スコープで辞書を分ける)を参照してください。

## サイドバー

サイドバーは、ページの frontmatter の `menu` から自動で作られます。`menu` を書いたページだけが載ります。

```md
---
menu: { group: 運用サンプル集, order: 1, text: 概要 }
---
```

| キー | 意味 | 省略したとき |
| --- | --- | --- |
| `group` | 所属するグループ名（並び順は `project.ts` の `groups`） | グループの外（サイドバーの先頭）に並ぶ |
| `order` | グループ内の並び順（小さいほど先） | 最後に、表示名順で並ぶ |
| `text` | サイドバーの表示名 | frontmatter の `title`、それもなければ最初の `#` 見出し |

`project.ts` や `terms.ts`、`menu` を変えると、開発サーバーが自動で再起動して反映されます。
