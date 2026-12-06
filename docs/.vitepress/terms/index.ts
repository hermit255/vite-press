// 用語辞書（サイト全体の表記の唯一の定義元）
//
// 用語はスコープごとにファイルを分けて定義し（global.ts など）、
// ページのパスに応じて複数のスコープを統合して使う。
//
// - Markdown からは {{ $terms.product }} のように参照する
// - 用語はグループで階層にまとめられる。{{ $terms.plan.express }} のようにドットでたどる
// - 本文中の用語の自動検出（ホバーで説明）も、そのページのスコープの用語だけが対象になる
// - 用語集ページ（/techniques/glossary, /sample/glossary）もここから自動生成される
//
// スコープは 2 種類ある。
//   - グローバルのスコープ：このディレクトリのファイル（global.ts など）。globalTermSets に登録する
//   - プロジェクトのスコープ：各プロジェクトの _project/terms.ts。スコープ名はディレクトリ名
//     （docs/guide/_project/terms.ts → guide スコープ）。登録は不要で、config の起動時に走査される
//
// 走査の結果（全スコープの辞書と、パスごとのスコープ設定）は registerTerms() で登録する。
// Node 側は config.mts が、ブラウザ側はテーマが（themeConfig.terms 経由で受け取って）登録する。

import type { LabelTree, RelationKey, ScopedTerm, Term, TermRef, TermSet } from './types'
import global from './global'
import vitaPress from './vitaPress'

export type { Term, ScopedTerm, TermSet, LabelTree, TermRef, RelationKey } from './types'

/** グローバルのスコープ名 → 用語辞書（プロジェクトに属さない、サイト全体の用語） */
export const globalTermSets: Record<string, TermSet> = {
  global,
  vitaPress
}

export type ScopeName = string

export interface ScopeRule {
  /** 対象ページの接頭辞（docs/ からの相対パス。例：'foo/'） */
  path: string
  /** 使うスコープ。後に書いたものほど優先し、同じキーは後のスコープで上書きされる */
  scopes: ScopeName[]
}

/** 用語辞書の登録内容（themeConfig.terms としてブラウザにも渡す） */
export interface TermsRegistry {
  /** スコープ名 → 用語辞書（グローバルとプロジェクトの両方） */
  termSets: Record<ScopeName, TermSet>
  /** パスごとのスコープ設定。複数当てはまるときは path が最も長いルールを使う */
  scopeRules: ScopeRule[]
}

/** どのルールにも当てはまらないページで使うスコープ。プロジェクトも既定ではこれを継承する */
export const defaultScopes: ScopeName[] = ['global']

/** スコープ名 → 用語辞書（registerTerms で中身が入れ替わる） */
export const termSets: Record<ScopeName, TermSet> = { ...globalTermSets }

/** パスごとのスコープ設定（registerTerms で中身が入れ替わる） */
export const scopeRules: ScopeRule[] = []

let registered: TermsRegistry | undefined

/** 走査した用語辞書を登録する（同じものを何度登録しても作り直さない） */
export function registerTerms(registry: TermsRegistry) {
  if (registry === registered) return
  registered = registry
  for (const key of Object.keys(termSets)) delete termSets[key]
  Object.assign(termSets, registry.termSets)
  scopeRules.splice(0, scopeRules.length, ...registry.scopeRules)
  cache.clear()
}

/** ページ（docs/ からの相対パス。例：'foo/bar.md'）で使うスコープ */
export function scopesFor(relativePath = ''): ScopeName[] {
  const path = relativePath.replace(/^\/+/, '')
  let best: ScopeRule | undefined
  for (const rule of scopeRules) {
    if (path.startsWith(rule.path) && (!best || rule.path.length > best.path.length)) {
      best = rule
    }
  }
  return best?.scopes ?? defaultScopes
}

/** label を持つノードは用語、持たないノードはグループ */
export function isTerm(node: Term | TermSet): node is Term {
  return typeof node.label === 'string'
}

const KEY_PATTERN = /^\w+$/

/**
 * 階層のある辞書を「ドット区切りのキー → 用語」に平らにする。
 *   { dog: {...}, product: { bread: {...} } } → { 'dog': ..., 'product.bread': ... }
 */
export function flattenTermSet(set: TermSet, prefix = ''): Record<string, Term> {
  const flat: Record<string, Term> = {}
  for (const [key, node] of Object.entries(set)) {
    if (!KEY_PATTERN.test(key)) {
      console.warn(`[terms] 用語キーに使えない文字が含まれています: ${prefix}${key}`)
      continue
    }
    const path = prefix + key
    if (isTerm(node)) flat[path] = node
    else Object.assign(flat, flattenTermSet(node, path + '.'))
  }
  return flat
}

/**
 * 用語集の並び順。階層を読みより優先する。
 *   1. 階層を持つ用語（グループに属する用語）を、階層を持たない用語より先にする。
 *      グループの中でも同じで、子グループの用語をそのグループ直下の用語より先にする
 *      （plan.sub.* → plan.* → グループに属さない用語）
 *   2. 同じ階層のグループどうしはキーの順
 *   3. 同じグループの中では読みの五十音順
 */
export function compareTerms(
  a: { key: string; reading: string },
  b: { key: string; reading: string }
): number {
  const ga = a.key.split('.').slice(0, -1)
  const gb = b.key.split('.').slice(0, -1)
  for (let i = 0; i < Math.max(ga.length, gb.length); i++) {
    // 一方だけがこの階層で終わる（直下の用語）なら、さらに階層を持つ側を先にする
    if (i === ga.length) return 1
    if (i === gb.length) return -1
    if (ga[i] !== gb[i]) return ga[i] < gb[i] ? -1 : 1
  }
  return a.reading.localeCompare(b.reading, 'ja')
}

const cache = new Map<string, Record<string, ScopedTerm>>()

/**
 * 指定したスコープを順に統合した辞書（キーはドット区切り）。
 * 後のスコープが同じ位置のノードを上書きする。グループと用語がぶつかったときも、
 * 後のスコープのノードで丸ごと置き換える（例：前のスコープの product グループを、後のスコープの product 用語が置き換える）。
 */
export function mergeScopes(scopes: readonly ScopeName[]): Record<string, ScopedTerm> {
  const cacheKey = scopes.join(',')
  let merged = cache.get(cacheKey)
  if (!merged) {
    merged = mergeTermSets(
      scopes.flatMap((scope): [ScopeName, TermSet][] => {
        if (termSets[scope]) return [[scope, termSets[scope]]]
        console.warn(`[terms] 登録されていないスコープです: ${scope}`)
        return []
      })
    )
    cache.set(cacheKey, merged)
  }
  return merged
}

/** [スコープ名, 辞書] の並びを順に統合する（mergeScopes の本体。登録前の辞書にも使える） */
export function mergeTermSets(sets: [ScopeName, TermSet][]): Record<string, ScopedTerm> {
  const merged: Record<string, ScopedTerm> = {}
  for (const [scope, set] of sets) {
    const flat = flattenTermSet(set)
    // このスコープが定義するノードと、位置が重なる前のスコープの用語を取り除く
    for (const key of Object.keys(merged)) {
      if (Object.keys(flat).some((k) => overlaps(k, key))) delete merged[key]
    }
    for (const [key, term] of Object.entries(flat)) {
      merged[key] = { ...term, scope }
    }
  }
  return merged
}

/** 一方が他方と同じか、祖先・子孫の関係にあるキーか */
function overlaps(a: string, b: string) {
  return a === b || a.startsWith(b + '.') || b.startsWith(a + '.')
}

/** ページで使う統合済みの用語辞書（キーはドット区切り） */
export function termsFor(relativePath?: string): Record<string, ScopedTerm> {
  return mergeScopes(scopesFor(relativePath))
}

const labelCache = new WeakMap<object, Record<string, string>>()
const labelTreeCache = new WeakMap<object, LabelTree>()

/** ドット区切りのキー → 正式表記 のフラットな辞書（ビルド時の置換で使う） */
export function labelsOf(dict: Record<string, ScopedTerm>): Record<string, string> {
  let labels = labelCache.get(dict)
  if (!labels) {
    labels = Object.fromEntries(Object.entries(dict).map(([key, term]) => [key, term.label]))
    labelCache.set(dict, labels)
  }
  return labels
}

/** キー → 正式表記 の入れ子の辞書（$terms.product.bread のように引けるもの） */
export function labelTreeOf(dict: Record<string, ScopedTerm>): LabelTree {
  let tree = labelTreeCache.get(dict)
  if (!tree) {
    tree = {}
    for (const [key, term] of Object.entries(dict)) {
      const path = key.split('.')
      let node = tree
      for (const segment of path.slice(0, -1)) {
        node = (node[segment] ??= {}) as LabelTree
      }
      node[path[path.length - 1]] = term.label
    }
    labelTreeCache.set(dict, tree)
  }
  return tree
}

/** ページで使う ドット区切りのキー → 正式表記 の辞書 */
export function labelsFor(relativePath?: string): Record<string, string> {
  return labelsOf(termsFor(relativePath))
}

/** 用語どうしの関係の種類（用語集に表示する順） */
export const relationTypes: { key: RelationKey; label: string }[] = [
  { key: 'broader', label: '上位語' },
  { key: 'narrower', label: '下位語' },
  { key: 'parts', label: '部分' },
  { key: 'instances', label: '実例' },
  { key: 'synonyms', label: '類義語' },
  { key: 'antonyms', label: '対義語' },
  { key: 'avoid', label: '使わない表記' }
]

/** 関係の相手を解決したもの。key があれば辞書に登録された用語 */
export interface ResolvedRef {
  label: string
  key?: string
}

/**
 * 関係の相手を、ページの辞書（termsFor の結果）で表記に解決する。
 * { term: 'キー' } が辞書にないときは、キーをそのまま表記にして警告する。
 */
export function resolveRef(ref: TermRef, dict: Record<string, ScopedTerm>): ResolvedRef {
  if (typeof ref === 'string') return { label: ref }
  const term = dict[ref.term]
  if (!term) {
    console.warn(`[terms] 関係の参照先の用語がありません: ${ref.term}`)
    return { label: ref.term }
  }
  return { label: term.label, key: ref.term }
}

/** 用語の関係を、種類ごとに解決して並べる（値のない種類は含めない） */
export function relationsOf(term: Term, dict: Record<string, ScopedTerm>) {
  return relationTypes
    .filter(({ key }) => term[key]?.length)
    .map(({ key, label }) => ({
      key,
      label,
      refs: term[key]!.map((ref) => resolveRef(ref, dict))
    }))
}

/** ページで使う キー → 正式表記 の入れ子の辞書（$terms として公開する） */
export function labelTreeFor(relativePath?: string): LabelTree {
  return labelTreeOf(termsFor(relativePath))
}
