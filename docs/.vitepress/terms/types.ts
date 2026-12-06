export interface Term {
  /** 正式な表記 */
  label: string
  /** 読み（用語集の並び順・ふりがな用） */
  reading: string
  /** 説明 */
  description: string
  /** 使わない表記（言い換え前の揺れ） */
  avoid?: string[]
  /** 分類（用語集の見出し・ポップアップの見出しに使う。例：人物） */
  category?: string
  /** 原語の表記（翻訳作品の固有名詞など） */
  original?: string

  // ---- 用語どうしの関係（キーの階層とは独立。相手は用語に登録されていなくてもよい） ----
  /** 上位語：この用語を一種として含む、より広い概念（犬 → 動物） */
  broader?: TermRef[]
  /** 下位語：この用語の一種である、より狭い概念（動物 → 犬、猫） */
  narrower?: TermRef[]
  /** 部分：この用語を構成する部分（注文 → 注文明細） */
  parts?: TermRef[]
  /** 実例：この概念に当てはまる個別のもの（倉庫 → 東京倉庫） */
  instances?: TermRef[]
  /** 類義語：意味が近い語（言い換えに使ってよいもの。使わない表記は avoid に書く） */
  synonyms?: TermRef[]
  /** 対義語：意味が対になる語（出荷 ↔ 入荷） */
  antonyms?: TermRef[]
}

/**
 * 関係の相手。
 *   '入荷'                  … 用語に登録していない語（表記をそのまま書く）
 *   { term: 'plan.express' } … 登録済みの用語（ドット区切りのキー）。表記は辞書から引く
 */
export type TermRef = string | { term: string }

/** 関係を表すプロパティ名（用語集では avoid も「使わない表記」として関係の 1 つに並べる） */
export type RelationKey =
  | 'broader'
  | 'narrower'
  | 'parts'
  | 'instances'
  | 'synonyms'
  | 'antonyms'
  | 'avoid'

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
