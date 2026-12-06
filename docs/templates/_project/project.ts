// templates プロジェクトの設定
//
// このファイルがあることで docs/templates/ がプロジェクトとして走査され、ナビ・トップページの一覧・サイドバーに載る。
// サイドバーに載せるページは、各ページの frontmatter に menu（group / order / text）を書く。

import type { ProjectConfig } from '../../.vitepress/projects/types'

export default {
  title: '設計書テンプレート',
  description: 'コピーして使う白紙の設計書テンプレート一式',
  order: 2,
  // サイドバーのグループの並び順
  groups: ['テンプレート']
} satisfies ProjectConfig
