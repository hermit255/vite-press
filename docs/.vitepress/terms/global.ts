// global スコープの用語辞書（全ページで使う用語）
//
// Markdown からは {{ $terms.xxx }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// プロジェクトは既定でこのスコープを継承する（terms/index.ts の defaultScopes）。
//
// 特定のプロジェクトだけで使う用語は、そのプロジェクトの _project/terms.ts に書く。

import type { TermSet } from './types'

export default {} satisfies TermSet
