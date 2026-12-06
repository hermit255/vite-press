// sample スコープの用語辞書（/sample/ 配下の設計書サンプル TaskBoard で使う用語）
//
// global と同じキーを定義すると、このスコープを使うページでは global の定義を上書きする。
// （例：product は /sample/ 配下では「TaskBoard」になる）
// プロジェクトの _project/terms.ts なので、スコープ名はディレクトリ名（sample）になり、
// /sample/ 配下のページで global スコープの後に統合される（_project/project.ts の scopes で変えられる）。

import type { TermSet } from '../../.vitepress/terms/types'

export default {
  actors: {
    we: {
      label: '甲',
      reading: 'こう',
      description: '請負側となる(株)ワレラ',
      synonyms: ['(株)ワレラ', '弊社']
    },
    you: {
      label: '乙',
      reading: 'おつ',
      description: '依頼側となるオンシャ（株）',
      synonyms: ['オンシャ（株）', '貴社', 'クライアント']
    }
  },
  task: {
    label: 'タスク',
    reading: 'たすく',
    description: 'プロジェクトに属する作業の単位。状態と担当者を持つ。',
    synonyms: ['チケット', '課題']
  },
  assignee: {
    label: '担当者',
    reading: 'たんとうしゃ',
    description: 'タスクを受け持つメンバー。未設定も可。',
    synonyms: ['担当', 'アサイン先']
  }
} satisfies TermSet
