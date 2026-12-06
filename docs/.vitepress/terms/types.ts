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

export type TermSet = Record<string, Term>
