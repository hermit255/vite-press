// techniques プロジェクトの設定
//
// このファイルがあることで docs/techniques/ がプロジェクトとして走査され、ナビ・トップページの一覧・サイドバーに載る。
// サイドバーに載せるページは、各ページの frontmatter に menu（group / order / text）を書く。

import type { ProjectConfig } from '../../.vitepress/projects/types'

export default {
  title: 'VitePress 活用',
  description: 'VitePress を使ったドキュメント運用の機能と、その実例',
  order: 4,
  // サイドバーのグループの並び順
  groups: ['はじめに', '運用サンプル集', '実例：ドキュメント一式'],
  // 説明用の題材の用語は guide スコープ（docs/guide/_project/terms.ts）にある
  scopes: ['global', 'guide']
} satisfies ProjectConfig
