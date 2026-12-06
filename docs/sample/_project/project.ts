// sample プロジェクトの設定
//
// このファイルがあることで docs/sample/ がプロジェクトとして走査され、ナビ・トップページの一覧・サイドバーに載る。
// サイドバーに載せるページは、各ページの frontmatter に menu（group / order / text）を書く。

import type { ProjectConfig } from '../../.vitepress/projects/types'

export default {
  title: '設計書サンプル',
  description: '設計書テンプレートの記入例（架空のアプリ TaskBoard）',
  order: 3,
  // サイドバーのグループの並び順
  groups: ['サンプルプロダクト1：TaskBoard']
} satisfies ProjectConfig
