<!-- 部品側（_parts/db/members.md）：region で区切っておく -->
<!-- #region columns -->
| # | 論理名 | 物理名 | 型 | ... |
|---|---|---|---|---|
| 1 | {{ $terms.member }} ID | `id` | `bigint` | ... |
<!-- #endregion columns -->

<!-- 引用側：#region 名を付けて、その範囲だけを取り込む -->
<!--@include: ./_parts/db/members.md#columns-->
