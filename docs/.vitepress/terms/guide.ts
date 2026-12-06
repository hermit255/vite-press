// guide スコープの用語辞書（/guide/ 配下のガイドで、説明用の題材として使う用語）
//
// Markdown からは {{ $terms.product }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// どのページでどのスコープを使うかは ./index.ts の scopeRules で決める。

import type { TermSet } from './types'

export default {
  product: {
    label: 'ハコブネ',
    reading: 'はこぶね',
    description: '本ドキュメントで扱う配送管理サービスの名称。',
    avoid: ['箱舟', 'HAKOBUNE', 'はこぶね']
  },
  company: {
    label: '株式会社サンプル物流',
    reading: 'さんぷるぶつりゅう',
    description: 'サービスの提供元。',
    avoid: ['サンプル物流', '(株)サンプル物流']
  },
  member: {
    label: '会員',
    reading: 'かいいん',
    description: 'サービスに登録済みの利用者。',
    avoid: ['ユーザー', '顧客', 'お客様']
  },
  order: {
    label: '注文',
    reading: 'ちゅうもん',
    description: '会員が配送を依頼する単位。1 件の注文は複数の出荷を持つ。',
    avoid: ['オーダー', '受注']
  },
  shipment: {
    label: '出荷',
    reading: 'しゅっか',
    description: '倉庫から荷物を送り出す単位。',
    avoid: ['発送', 'シップメント']
  },
  console: {
    label: '管理コンソール',
    reading: 'かんりこんそーる',
    description: '社内のオペレーターが使う管理画面。',
    avoid: ['管理画面', 'バックオフィス', 'admin']
  },
  // 階層の例：関連する用語をグループにまとめる（{{ $terms.plan.express }} のように参照する）
  plan: {
    standard: {
      label: '通常便',
      reading: 'つうじょうびん',
      description: '注文から 3 営業日以内に出荷する配送プラン。',
      avoid: ['普通便', 'スタンダード']
    },
    express: {
      label: '速達便',
      reading: 'そくたつびん',
      description: '当日 14 時までの注文を当日中に出荷する配送プラン。',
      avoid: ['特急便', 'エクスプレス']
    }
  }
} satisfies TermSet
