// global スコープの用語辞書（全ページで使う用語）
//
// Markdown からは {{ $terms.xxx }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// どのページでどのスコープを使うかは ./index.ts の scopeRules で決める。
//
// 特定のディレクトリ配下だけで使う用語は、そのスコープのファイル（guide.ts など）に書く。

import type { TermSet } from './types'

export default {
  vitaPress: {} satisfies TermSet
