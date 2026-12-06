// guide スコープの用語辞書（/guide/ 配下のガイドで、説明用の題材として使う用語）
//
// Markdown からは {{ $terms.product }} のように参照する。
// ここの label を変えるだけで、このスコープを使う全ページの表記が一括で変わる。
// プロジェクトの _project/terms.ts なので、スコープ名はディレクトリ名（guide）になり、
// /guide/ 配下のページで global スコープの後に統合される（_project/project.ts の scopes で変えられる）。

import type { TermSet } from '../../.vitepress/terms/types'

export default {
  product: {
    label: 'ハコブネ',
    reading: 'はこぶね',
    description: '本ドキュメントで扱う配送管理サービスの名称。'
  },
  company: {
    label: '株式会社サンプル物流',
    reading: 'さんぷるぶつりゅう',
    description: 'サービスの提供元。'
  },
  member: {
    label: '会員',
    reading: 'かいいん',
    description: 'サービスに登録済みの利用者。',
    synonyms: ['利用者']
  },
  order: {
    label: '注文',
    reading: 'ちゅうもん',
    description: '会員が配送を依頼する単位。1 件の注文は複数の出荷を持つ。',
    // 関係の相手は、用語に登録していない語（文字列）でも、登録済みの用語（{ term: キー }）でもよい
    parts: ['注文明細', '届け先', { term: 'shipment' }]
  },
  shipment: {
    label: '出荷',
    reading: 'しゅっか',
    description: '倉庫から荷物を送り出す単位。',
    antonyms: ['入荷']
  },
  warehouse: {
    label: '倉庫',
    reading: 'そうこ',
    description: '荷物を保管し、出荷する拠点。',
    instances: ['東京倉庫', '大阪倉庫']
  },
  delivery_plan: {
    label: '配送プラン',
    reading: 'はいそうぷらん',
    description: '会員が注文ごとに選ぶ、出荷までの速さの区分。',
    narrower: [{ term: 'plan.standard' }, { term: 'plan.express' }]
  },
  console: {
    label: '管理コンソール',
    reading: 'かんりこんそーる',
    description: '社内のオペレーターが使う管理画面。'
  },
  // 階層の例：関連する用語をグループにまとめる（{{ $terms.plan.express }} のように参照する）
  plan: {
    standard: {
      label: '通常便',
      reading: 'つうじょうびん',
      description: '注文から 3 営業日以内に出荷する配送プラン。',
      broader: [{ term: 'delivery_plan' }]
    },
    express: {
      label: '速達便',
      reading: 'そくたつびん',
      description: '当日 14 時までの注文を当日中に出荷する配送プラン。',
      broader: [{ term: 'delivery_plan' }],
      synonyms: ['当日便']
    }
  }
} satisfies TermSet
