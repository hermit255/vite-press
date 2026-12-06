<!-- #region summary -->
| 項目 | 値 |
|---|---|
| 論理名 | {{ $terms.member }} |
| 物理名 | `members` |
| 概要 | {{ $terms.product }} に登録した{{ $terms.member }}の基本情報 |
<!-- #endregion summary -->

<!-- #region columns -->
| # | 論理名 | 物理名 | 型 | NULL | 既定値 | 備考 |
|---|---|---|---|---|---|---|
| 1 | {{ $terms.member }} ID | `id` | `bigint` | NO | 自動採番 | PK |
| 2 | メールアドレス | `email` | `varchar(255)` | NO | | UNIQUE |
| 3 | 氏名 | `name` | `varchar(100)` | NO | | |
| 4 | 状態 | `status` | `varchar(20)` | NO | `'active'` | `active` / `suspended` / `withdrawn` |
| 5 | 登録日時 | `created_at` | `timestamptz` | NO | `now()` | |
| 6 | 更新日時 | `updated_at` | `timestamptz` | NO | `now()` | |
<!-- #endregion columns -->

<!-- #region indexes -->
| インデックス名 | カラム | 種類 |
|---|---|---|
| `members_pkey` | `id` | PRIMARY KEY |
| `members_email_key` | `email` | UNIQUE |
<!-- #endregion indexes -->
