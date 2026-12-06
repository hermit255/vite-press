<!-- #region summary -->
| 項目 | 値 |
|---|---|
| 論理名 | {{ $terms.shipment }} |
| 物理名 | `shipments` |
| 概要 | 1 件の{{ $terms.order }}に紐づく{{ $terms.shipment }}の単位 |
<!-- #endregion summary -->

<!-- #region columns -->
| # | 論理名 | 物理名 | 型 | NULL | 既定値 | 備考 |
|---|---|---|---|---|---|---|
| 1 | {{ $terms.shipment }} ID | `id` | `bigint` | NO | 自動採番 | PK |
| 2 | {{ $terms.order }} ID | `order_id` | `bigint` | NO | | FK → `orders.id` |
| 3 | 追跡番号 | `tracking_no` | `varchar(30)` | YES | | 運送会社から払い出し |
| 4 | {{ $terms.shipment }}日時 | `shipped_at` | `timestamptz` | YES | | 未{{ $terms.shipment }}なら NULL |
<!-- #endregion columns -->

<!-- #region indexes -->
| インデックス名 | カラム | 種類 |
|---|---|---|
| `shipments_pkey` | `id` | PRIMARY KEY |
| `shipments_order_id_idx` | `order_id` | INDEX |
<!-- #endregion indexes -->
