---
menu: { group: 運用サンプル集, order: 9 }
---

# 記法の拡張

VitePress には、技術文書で役立つ Markdown の拡張記法が最初から入っています。設計書・手順書でよく使うものを紹介します。

## 差分を見せる

コードの変更点を `// [!code ++]` / `// [!code --]` で示せます。設計変更のレビューや移行手順に便利です。

````md
```sql
ALTER TABLE orders ADD COLUMN cancel_flag boolean;     -- [!code --]
ALTER TABLE orders ADD COLUMN canceled_at timestamptz; -- [!code ++]
```
````

```sql
ALTER TABLE orders ADD COLUMN cancel_flag boolean;     -- [!code --]
ALTER TABLE orders ADD COLUMN canceled_at timestamptz; -- [!code ++]
```

## 注目させる・警告する行

`// [!code focus]` で注目行以外をぼかし、`// [!code warning]` / `// [!code error]` で行に色を付けます。

```ts
const config = {
  timeout: 3000,
  retry: 0, // [!code warning]
  endpoint: 'https://api.example.com' // [!code focus]
}
```

## 行番号とハイライト

`{行番号}` でハイライト、`:line-numbers` で行番号を表示します。

````md
```ts:line-numbers {2,4-5}
...
```
````

```ts:line-numbers {2,4-5}
export function canTransition(from: OrderStatus, to: OrderStatus) {
  if (from === to) return false
  const allowed = transitions[from]
  // 遷移表に含まれていれば OK
  return allowed.includes(to)
}
```

## 環境ごとの手順をタブにする

OS や環境で手順が分かれる場合は `code-group` でタブにまとめます。

::: code-group

```bash [docker compose]
docker compose run --rm docs npm run docs:build
```

```bash [GitHub Actions]
# main に push すると .github/workflows/deploy.yml が実行される
git push origin main
```

:::

## 注意書き

::: tip ヒント
補足情報。
:::

::: warning 注意
誤操作につながる注意点。
:::

::: danger 危険
データが消えるなど、取り返しのつかない操作。
:::

::: details 詳細（クリックで開く）
長いログや、普段は読まなくてよい補足は折りたたんでおきます。
:::

GitHub と同じ書き方のアラートも使えます。GitHub 上でも同じように表示されるので、README と書き方を揃えたいときに便利です。

```md
> [!IMPORTANT]
> 本番 DB への接続情報は .env にのみ記載すること。
```

> [!IMPORTANT]
> 本番 DB への接続情報は .env にのみ記載すること。

## バッジ

見出しや表に状態を添えられます。

```md
### 注文 API <Badge type="tip" text="v2" /> <Badge type="danger" text="非推奨" />
```

### 注文 API <Badge type="tip" text="v2" /> <Badge type="danger" text="非推奨" />

## 目次を埋め込む

本文中に `[[toc]]` と書くと、そのページの目次が展開されます。長い設計書の冒頭に置くと便利です。

[[toc]]

## 見出しに固定のアンカーを付ける

`{#id}` で見出しのアンカーを固定できます。日本語の見出しを変えてもリンクが切れません。

```md
## {{ $terms.member }} {#members}
```

[DB 定義書](./db#members) ではこの方法で、見出しの文言（用語変数）が変わってもリンク先が変わらないようにしています。
