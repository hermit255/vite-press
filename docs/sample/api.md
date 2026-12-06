---
menu: { group: サンプルプロダクト1：TaskBoard, order: 4, text: API 仕様書 }
---

# API 仕様書：TaskBoard

::: info サンプル
これは [API 仕様書テンプレート](../templates/api) の記入例です。
:::

| 項目 | 内容 |
| --- | --- |
| ステータス | 確定 |
| 更新日 | 2026-11-02 |
| 関連文書 | [機能仕様書](./features) / [DB 設計書](./database) |

## 共通仕様

| 項目 | 内容 |
| --- | --- |
| ベース URL | `/api` |
| 形式 | JSON（`Content-Type: application/json`） |
| 認証 | Cookie によるセッション（`HttpOnly`、`Secure`、`SameSite=Lax`）。更新系（POST / PATCH / DELETE）は `X-CSRF-Token` ヘッダーが必須 |
| 文字コード・日時 | UTF-8 / ISO 8601（例：`2026-12-06T10:00:00+09:00`）。日付は `YYYY-MM-DD` |
| ページング | クエリ `page`（1 始まり）。1 ページ 50 件。レスポンスの `meta` に総件数を返す |
| 同時更新 | 更新系はリクエストに `version` を含め、DB の値と違えば 409 を返す |

### エラーレスポンス

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "入力内容に誤りがあります",
    "details": [{ "field": "title", "message": "200 文字以内で入力してください" }]
  }
}
```

| HTTP ステータス | code | 意味 |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | 入力チェックエラー |
| 401 | UNAUTHENTICATED | 未ログイン、またはセッション切れ |
| 403 | FORBIDDEN | 権限なし、または CSRF トークン不正 |
| 404 | NOT_FOUND | 対象が存在しない、または削除済み |
| 409 | CONFLICT | 同時更新、または一意制約の違反 |
| 429 | TOO_MANY_ATTEMPTS | ログインの連続失敗 |
| 500 | INTERNAL_ERROR | サーバー内部エラー |

## API 一覧

| ID | メソッド | パス | 概要 | 権限 | 関連機能 |
| --- | --- | --- | --- | --- | --- |
| API-01 | POST | `/api/auth/login` | ログイン | なし | F-01 |
| API-02 | POST | `/api/auth/logout` | ログアウト | ログイン済み | F-01 |
| API-03 | GET | `/api/me` | ログイン中のユーザー | ログイン済み | F-01 |
| API-04 | GET | `/api/projects` | プロジェクト一覧 | ログイン済み | F-05 |
| API-05 | POST | `/api/projects` | プロジェクト作成 | admin | F-05 |
| API-06 | PATCH | `/api/projects/{projectId}` | プロジェクト更新・アーカイブ | admin | F-05 |
| API-07 | GET | `/api/projects/{projectId}/tasks` | タスク一覧・絞り込み | ログイン済み | F-02 |
| API-08 | POST | `/api/projects/{projectId}/tasks` | タスク作成 | ログイン済み | F-03 |
| API-09 | GET | `/api/tasks/{taskId}` | タスク詳細 | ログイン済み | F-03 |
| API-10 | PATCH | `/api/tasks/{taskId}` | タスク更新 | ログイン済み | F-03 |
| API-11 | DELETE | `/api/tasks/{taskId}` | タスク削除 | 作成者, admin | F-04 |

## API-01 ログイン

`POST /api/auth/login`

### リクエスト

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| email | body | string | ○ | メールアドレス |
| password | body | string | ○ | パスワード |

### レスポンス（200）

セッション Cookie を設定し、ユーザーと CSRF トークンを返す。

```json
{
  "user": { "id": 1, "name": "山田 太郎", "email": "yamada@example.com", "role": "admin" },
  "csrfToken": "b1f0..."
}
```

### エラー

| ステータス | code | 条件 |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | 未入力、形式違い |
| 401 | UNAUTHENTICATED | メールアドレスまたはパスワードが違う |
| 429 | TOO_MANY_ATTEMPTS | 5 回続けて失敗してから 15 分以内 |

## API-02 ログアウト

`POST /api/auth/logout`

セッションを破棄し、204 を返す。

## API-03 ログイン中のユーザー

`GET /api/me`

API-01 のレスポンスと同じ形式で、ログイン中のユーザーと CSRF トークンを返す。未ログインなら 401。

## API-04 プロジェクト一覧

`GET /api/projects`

### リクエスト

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| archived | query | boolean | | `true` でアーカイブ済みだけを返す。既定は `false` |

### レスポンス（200）

```json
{
  "data": [
    { "id": 1, "name": "社内ポータル刷新", "description": "...", "openTaskCount": 12, "archivedAt": null, "version": 3 }
  ]
}
```

## API-05 プロジェクト作成

`POST /api/projects`

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| name | body | string | ○ | 1〜100 文字。重複不可 |
| description | body | string | | 1,000 文字以内 |

201 で作成したプロジェクトを返す（形式は API-04 の 1 件分）。同じ名前があれば 409。

## API-06 プロジェクト更新・アーカイブ

`PATCH /api/projects/{projectId}`

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| version | body | integer | ○ | 取得時の version |
| name | body | string | | 変更する場合のみ |
| description | body | string | | 変更する場合のみ |
| archived | body | boolean | | `true` でアーカイブ、`false` で戻す |

200 で更新後のプロジェクトを返す。

## API-07 タスク一覧・絞り込み

`GET /api/projects/{projectId}/tasks`

### リクエスト

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| projectId | path | integer | ○ | プロジェクト ID |
| status | query | string | | `todo` / `doing` / `done` |
| assigneeId | query | integer または `none` | | 担当者。`none` は未設定 |
| q | query | string | | キーワード（タイトル・説明の部分一致。100 文字以内） |
| page | query | integer | | 既定は 1 |

### レスポンス（200）

```json
{
  "data": [
    {
      "id": 42,
      "title": "ログイン画面を作る",
      "status": "doing",
      "priority": 1,
      "assignee": { "id": 1, "name": "山田 太郎" },
      "dueDate": "2026-12-10",
      "updatedAt": "2026-12-05T18:20:00+09:00"
    }
  ],
  "meta": { "page": 1, "perPage": 50, "total": 1 }
}
```

### エラー

| ステータス | code | 条件 |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | status が範囲外、q が 100 文字超 |
| 404 | NOT_FOUND | プロジェクトが存在しない |

## API-08 タスク作成

`POST /api/projects/{projectId}/tasks`

### リクエスト

| 名前 | 場所 | 型 | 必須 | 説明 |
| --- | --- | --- | :-: | --- |
| title | body | string | ○ | 1〜200 文字 |
| description | body | string | | 10,000 文字以内 |
| status | body | string | | 既定 `todo` |
| priority | body | integer | | 1（高）/ 2（中）/ 3（低）。既定 2 |
| assigneeId | body | integer または null | | 存在するユーザー |
| dueDate | body | string または null | | `YYYY-MM-DD` |

### レスポンス（201）

API-09 と同じ形式で、作成したタスクを返す。

### エラー

| ステータス | code | 条件 |
| --- | --- | --- |
| 400 | VALIDATION_ERROR | 入力チェックエラー、assigneeId のユーザーが存在しない |
| 403 | FORBIDDEN | プロジェクトがアーカイブされている |
| 404 | NOT_FOUND | プロジェクトが存在しない |

## API-09 タスク詳細

`GET /api/tasks/{taskId}`

### レスポンス（200）

```json
{
  "id": 42,
  "projectId": 1,
  "title": "ログイン画面を作る",
  "description": "SC-01 を実装する",
  "status": "doing",
  "priority": 1,
  "assignee": { "id": 1, "name": "山田 太郎" },
  "dueDate": "2026-12-10",
  "createdBy": { "id": 2, "name": "佐藤 花子" },
  "createdAt": "2026-12-01T09:00:00+09:00",
  "updatedAt": "2026-12-05T18:20:00+09:00",
  "version": 4,
  "canDelete": true
}
```

`canDelete` は、ログイン中のユーザーが削除できるかどうか（F-04）。

## API-10 タスク更新

`PATCH /api/tasks/{taskId}`

API-08 の項目のうち変更するものと、`version`（必須）を送る。200 で更新後のタスクを返す。`version` が一致しなければ 409、プロジェクトがアーカイブされていれば 403。

## API-11 タスク削除

`DELETE /api/tasks/{taskId}`

論理削除し、204 を返す。作成者でも admin でもなければ 403。
