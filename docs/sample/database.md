---
menu: { group: サンプルプロダクト1：TaskBoard, order: 5, text: DB 設計書 }
---

# DB 設計書：TaskBoard

::: info サンプル
これは [DB 設計書テンプレート](../templates/database) の記入例です。
:::

| 項目 | 内容 |
| --- | --- |
| ステータス | 確定 |
| 更新日 | 2026-11-02 |
| DBMS | PostgreSQL 17（選定理由は [ADR-0001](./adr/0001-use-postgresql)） |

## 設計方針

| 項目 | 方針 |
| --- | --- |
| 命名 | テーブル名は英小文字・複数形のスネークケース、カラム名は英小文字のスネークケース |
| 主キー | `id bigint GENERATED ALWAYS AS IDENTITY` |
| 共通カラム | `created_at` / `updated_at`（`timestamptz`、アプリで設定） |
| 同時更新 | 更新するテーブルに `version integer` を持ち、更新のたびに 1 増やす |
| 削除 | tasks は論理削除（`deleted_at`）。projects はアーカイブ（`archived_at`）。users は削除しない |
| 列挙値 | `varchar` + `CHECK` 制約（値の追加をマイグレーションで管理しやすくするため） |
| マイグレーション | アプリのフレームワークのマイグレーション機能。`docker compose run --rm app <migrate コマンド>` で実行 |

## ER 図

```mermaid
erDiagram
  users ||--o{ projects : "作成する"
  users ||--o{ tasks : "作成する"
  users |o--o{ tasks : "担当する"
  projects ||--o{ tasks : "持つ"

  users {
    bigint id PK
    varchar email UK
    varchar name
    varchar password_hash
    varchar role
  }
  projects {
    bigint id PK
    varchar name UK
    text description
    bigint created_by FK
    timestamptz archived_at
    integer version
  }
  tasks {
    bigint id PK
    bigint project_id FK
    varchar title
    text description
    varchar status
    smallint priority
    bigint assignee_id FK
    date due_date
    bigint created_by FK
    timestamptz deleted_at
    integer version
  }
```

## テーブル一覧

| テーブル | 論理名 | 概要 |
| --- | --- | --- |
| users | ユーザー | ログインする利用者とロール |
| projects | プロジェクト | タスクをまとめる単位 |
| tasks | タスク | 作業 1 件 |

## テーブル定義

### users

| カラム | 型 | NULL | 既定値 | 制約 | 説明 |
| --- | --- | :-: | --- | --- | --- |
| id | bigint | × | IDENTITY | PK | |
| email | varchar(255) | × | | UNIQUE | ログイン ID。小文字に正規化して保存 |
| name | varchar(100) | × | | | 表示名 |
| password_hash | varchar(255) | × | | | bcrypt などのハッシュ |
| role | varchar(20) | × | `'member'` | CHECK (`member`, `admin`) | ロール |
| created_at | timestamptz | × | `now()` | | 作成日時 |
| updated_at | timestamptz | × | `now()` | | 更新日時 |

**インデックス**

| 名前 | カラム | 種類 | 目的 |
| --- | --- | --- | --- |
| users_email_key | email | UNIQUE | ログイン時の検索と重複防止 |

### projects

| カラム | 型 | NULL | 既定値 | 制約 | 説明 |
| --- | --- | :-: | --- | --- | --- |
| id | bigint | × | IDENTITY | PK | |
| name | varchar(100) | × | | UNIQUE | プロジェクト名 |
| description | text | ○ | | | 説明 |
| created_by | bigint | × | | FK → users.id（ON DELETE RESTRICT） | 作成者 |
| archived_at | timestamptz | ○ | | | アーカイブした日時。NULL なら進行中 |
| version | integer | × | `1` | | 楽観的ロック用 |
| created_at | timestamptz | × | `now()` | | 作成日時 |
| updated_at | timestamptz | × | `now()` | | 更新日時 |

**インデックス**

| 名前 | カラム | 種類 | 目的 |
| --- | --- | --- | --- |
| projects_name_key | name | UNIQUE | 重複防止 |

### tasks

| カラム | 型 | NULL | 既定値 | 制約 | 説明 |
| --- | --- | :-: | --- | --- | --- |
| id | bigint | × | IDENTITY | PK | |
| project_id | bigint | × | | FK → projects.id（ON DELETE RESTRICT） | 所属プロジェクト |
| title | varchar(200) | × | | | タイトル |
| description | text | ○ | | | 説明 |
| status | varchar(20) | × | `'todo'` | CHECK (`todo`, `doing`, `done`) | 状態 |
| priority | smallint | × | `2` | CHECK (1〜3) | 1:高 2:中 3:低 |
| assignee_id | bigint | ○ | | FK → users.id（ON DELETE SET NULL） | 担当者 |
| due_date | date | ○ | | | 期限 |
| created_by | bigint | × | | FK → users.id（ON DELETE RESTRICT） | 作成者（削除権限の判定に使う） |
| deleted_at | timestamptz | ○ | | | 論理削除した日時 |
| version | integer | × | `1` | | 楽観的ロック用 |
| created_at | timestamptz | × | `now()` | | 作成日時 |
| updated_at | timestamptz | × | `now()` | | 更新日時 |

**インデックス**

| 名前 | カラム | 種類 | 目的 |
| --- | --- | --- | --- |
| tasks_project_status_idx | (project_id, status) WHERE deleted_at IS NULL | 部分インデックス | 一覧・状態での絞り込み（API-07、NFR-01） |
| tasks_assignee_idx | assignee_id WHERE deleted_at IS NULL | 部分インデックス | 担当者での絞り込み |

## 初期データ

| テーブル | 内容 | 投入方法 |
| --- | --- | --- |
| users | 最初の admin 1 人 | シード（`docker compose run --rm app <seed コマンド>`） |
| users, projects, tasks | 開発用のダミーデータ | 開発環境のシードのみ |
