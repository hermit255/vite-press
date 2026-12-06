<!-- #region summary -->
| 項目 | 値 |
|---|---|
| 論理名 | {{ $terms.order }} |
| 物理名 | `orders` |
| 概要 | {{ $terms.member }}が依頼した{{ $terms.order }}のヘッダ情報 |
<!-- #endregion summary -->

<!-- #region columns -->
| # | 論理名 | 物理名 | 型 | NULL | 既定値 | 備考 |
|---|---|---|---|---|---|---|
| 1 | {{ $terms.order }} ID | `id` | `bigint` | NO | 自動採番 | PK |
| 2 | {{ $terms.member }} ID | `member_id` | `bigint` | NO | | FK → `members.id` |
| 3 | 状態 | `status` | `varchar(20)` | NO | `'received'` | `received` / `shipped` / `canceled` |
| 4 | 合計金額 | `total_amount` | `integer` | NO | `0` | 税込・円 |
| 5 | {{ $terms.order }}日時 | `ordered_at` | `timestamptz` | NO | `now()` | |
<!-- #endregion columns -->

<!-- #region indexes -->
| インデックス名 | カラム | 種類 |
|---|---|---|
| `orders_pkey` | `id` | PRIMARY KEY |
| `orders_member_id_idx` | `member_id` | INDEX |
<!-- #endregion indexes -->
