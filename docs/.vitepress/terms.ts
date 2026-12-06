// 用語辞書（サイト全体の表記の唯一の定義元）
//
// Markdown からは {{ $terms.product }} のように参照する。
// ここの label を変えるだけで、全ページの表記が一括で変わる。
// 用語集ページ（/guide/glossary）もこのファイルから自動生成される。

export interface Term {
  /** 正式な表記 */
  label: string
  /** 読み（用語集の並び順・ふりがな用） */
  reading: string
  /** 説明 */
  description: string
  /** 使わない表記（言い換え前の揺れ） */
  avoid?: string[]
}

export const terms = {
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
  }
} satisfies Record<string, Term>

export type TermKey = keyof typeof terms

/** キー → 正式表記 のフラットな辞書（$terms として公開する） */
export const t = Object.fromEntries(
  Object.entries(terms).map(([key, term]) => [key, term.label])
) as Record<TermKey, string>
