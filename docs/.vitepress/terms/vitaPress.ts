// vitaPress スコープの用語辞書（このドキュメントサイト自体の用語）
//
// Markdown からは {{ $terms.xxx }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// グローバルのスコープとして ./index.ts の globalTermSets に登録している。
// 使うプロジェクトは _project/project.ts の scopes に 'vitaPress' を足す。
//
// 特定のプロジェクトだけで使う用語は、そのプロジェクトの _project/terms.ts に書く。

import type { TermSet } from './types'

export default {
  projects: {
    label: 'プロジェクト',
    reading: 'ぷろじぇくと',
    description: '当サービスでは docs/ 直下の、_project/ を持つディレクトリに属するドキュメント群を指す。ナビの項目や画面左のサイドバーは、プロジェクトごとに作られる',
  },
  docs: {
    label: 'ドキュメント',
    reading: 'どきゅめんと',
    description: '当サービスではページないし mdファイル を指す',
  },
  terms: {
    label: '用語',
    reading: 'ようご',
    description: '当サービスでは terms/ 配下で定義されたデータまたはそれを描画した表を指す',
  },
} satisfies TermSet
