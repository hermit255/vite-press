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

/** スコープ名つきの用語（統合後の辞書の要素） */
export interface ScopedTerm extends Term {
  /** この用語を定義しているスコープ名 */
  scope: string
}

/**
 * 用語辞書。値は用語（label を持つ）か、用語をまとめるグループ（入れ子の TermSet）。
 *
 *   dog: { label: '犬', ... }                    → $terms.dog
 *   product: { bread: { label: 'パン', ... } }   → $terms.product.bread
 *
 * キーは英数字と _ だけにする（ドットは階層の区切りとして使う）。
 * グループそのもの（$terms.product）は表記を持たないので参照できない。
 */
export interface TermSet {
  [key: string]: Term | TermSet
}

/** キー → 正式表記 の入れ子の辞書（$terms として公開する） */
export interface LabelTree {
  [key: string]: string | LabelTree
}
