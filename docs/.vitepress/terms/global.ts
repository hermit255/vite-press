// global スコープの用語辞書（全ページで使う用語）
//
// Markdown からは {{ $terms.xxx }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// どのページでどのスコープを使うかは ./index.ts の scopeRules で決める。
//
// 特定のディレクトリ配下だけで使う用語は、そのスコープのファイル（guide.ts など）に書く。

import type { TermSet } from './types'

export default {
  vitaPress: {
    projects: {
      label: 'プロジェクト',
      reading: 'ぷろじぇくと',
      description: '当サービスでは画面左のサイドバー、すなわち config.mts の themeConfig.sidebar のキーに属するドキュメント群を指す',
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
  }
} satisfies TermSet
