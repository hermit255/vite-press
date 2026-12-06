---
menu: { group: 運用サンプル集, order: 6 }
---

# ソースコードを取り込む

ドキュメントに貼ったサンプルコードは、実装が変わると簡単に古くなります。
`<<<` 記法を使うと、**リポジトリ内の実ファイルをビルド時にコードブロックとして取り込めます**。

## ファイル全体を取り込む

```md
<<< ./_parts/code/schema.sql
```

<<< ./_parts/code/schema.sql

## 一部だけを取り込む（region）

ソースコード側に、その言語のコメントで `#region` / `#endregion` を書いておきます。

```sql
-- #region orders
CREATE TABLE orders ( ... );
-- #endregion orders
```

取り込む側で `#region名` を付けます。

```md
<<< ./_parts/code/schema.sql#orders
```

<<< ./_parts/code/schema.sql#orders

region を区切るコメント行そのものは表示されません。

## 行のハイライト・言語・タイトル

`{}` で行のハイライトと言語を、`[]` でタイトルを指定できます。

```md
<<< ./_parts/code/order-status.ts#transitions{2 ts} [order-status.ts]
```

<<< ./_parts/code/order-status.ts#transitions{2 ts} [order-status.ts]

## タブで並べる（code-group）

関連するコードをタブにまとめて見せられます。

```md
::: code-group
<<< ./_parts/code/schema.sql#orders [DDL]
<<< ./_parts/code/order-status.ts#type [型定義]
:::
```

::: code-group
<<< ./_parts/code/schema.sql#orders [DDL]
<<< ./_parts/code/order-status.ts#type [型定義]
:::

## パスの書き方

| 書き方 | 起点 |
|---|---|
| `<<< ./foo.sql` | この Markdown ファイルのあるディレクトリ |
| `<<< @/techniques/foo.sql` | ソースディレクトリ（`docs/`） |

## 運用のポイント

- **正本はコード側に置く**：DDL・設定ファイル・OpenAPI 定義など、アプリが実際に読むファイルを取り込めば、ドキュメントと実装がずれません。
  リポジトリ直下の `db/schema.sql` のような `docs/` の外のファイルも、相対パス（`<<< ../../db/schema.sql`）で取り込めます。
- **region 名は意味で付ける**：行番号ではなく `#orders` のような名前で指定すれば、ファイルの前後が編集されても壊れません。
- **@include との使い分け**：`@include` は Markdown として**解釈して**埋め込み、`<<<` はコードとして**そのまま表示**します。
