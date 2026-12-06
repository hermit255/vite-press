---
menu: { group: テンプレート, order: 6, text: API 仕様書 }
---

# API 仕様書：〇〇システム

| 項目 | 内容 |
| --- | --- |
| ステータス | 下書き |
| 更新日 | YYYY-MM-DD |
| 関連文書 | [機能仕様書](./features) / [DB 設計書](./database) |

## 共通仕様

| 項目 | 内容 |
| --- | --- |
| ベース URL | |
| 形式 | JSON（`Content-Type: application/json`） |
| 認証 | |
| 文字コード・日時 | UTF-8 / ISO 8601 |
| ページング | |

### エラーレスポンス

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "入力内容に誤りがあります",
    "details": [{ "field": "name", "message": "必須です" }]
  }
}
```

| HTTP ステータス | code | 意味 |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | 入力チェックエラー |
| 401 | UNAUTHENTICATED | 未ログイン |
| 403 | FORBIDDEN | 権限なし |
| 404 | NOT_FOUND | 対象が存在しない |
| 500 | INTERNAL_ERROR | サーバー内部エラー |

## API 一覧

| ID | メソッド | パス | 概要 | 権限 | 関連機能 |
| --- | --- | --- | --- | --- | --- |
| API-01 | GET | | | | F-xx |

## API-01 〇〇

::: tip 記入ガイド
API ごとにこの節を複製します。共通仕様と同じ部分（認証・エラー形式など）は書かず、その API 固有のことだけを書きます。
:::

`GET /api/〇〇`

### リクエスト

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| | path / query / body | | | |

### レスポンス（200）

```json
{}
```

### エラー

| ステータス | code | 条件 |
| --- | --- | --- |
| | | |
