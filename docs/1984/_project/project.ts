// 1984 プロジェクトの設定
//
// ジョージ・オーウェル『一九八四年』の世界観を未読者に紹介するサンプルプロジェクト。
// 専用の用語は _project/terms.ts（1984 スコープ。/1984/ 配下のページだけで自動検出される）。
// サイドバーに載せるページは、各ページの frontmatter に menu（group / order / text）を書く。

import type { ProjectConfig } from '../../.vitepress/projects/types'

export default {
  title: 'サンプル：1984',
  description: 'オーウェル『一九八四年』の世界観を題材にした、用語のホバー説明・用語集の自動生成・引用・図の活用例',
  order: 4,
  // サイドバーのグループの並び順
  groups: ['『一九八四年』の世界', '資料']
} satisfies ProjectConfig
