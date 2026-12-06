// guide プロジェクトの設定
//
// このファイルがあることで docs/guide/ がプロジェクトとして走査され、ナビ・トップページの一覧・サイドバーに載る。
// サイドバーに載せるページは、各ページの frontmatter に menu（group / order / text）を書く。

import type { ProjectConfig } from '../../.vitepress/projects/types'

export default {
  title: 'ガイド',
  description: 'テンプレートの使い方・進め方・記述ルール',
  order: 1,
  // サイドバーのグループの並び順
  groups: ['ガイド']
} satisfies ProjectConfig
