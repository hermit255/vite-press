// 用語辞書（サイト全体の表記の唯一の定義元）
//
// 用語はスコープごとにファイルを分けて定義し（global.ts など）、
// ページのパスに応じて複数のスコープを統合して使う。
//
// - Markdown からは {{ $terms.product }} のように参照する
// - 本文中の用語の自動検出（ホバーで説明）も、そのページのスコープの用語だけが対象になる
// - 用語集ページ（/guide/glossary）もここから自動生成される
//
// スコープを増やすときは、
//   1. このディレクトリに <scope>.ts を作り、termSets に登録する
//   2. scopeRules に「どのパス配下で、どのスコープを使うか」を足す

import type { ScopedTerm, TermSet } from './types'
import global from './global'
import guide from './guide'

export type { Term, ScopedTerm, TermSet } from './types'

/** スコープ名 → 用語辞書 */
export const termSets = {
  global,
  guide
} satisfies Record<string, TermSet>

export type ScopeName = keyof typeof termSets

export interface ScopeRule {
  /** 対象ページの接頭辞（docs/ からの相対パス。例：'foo/'） */
  path: string
  /** 使うスコープ。後に書いたものほど優先し、同じキーは後のスコープで上書きされる */
  scopes: ScopeName[]
}

/** どのルールにも当てはまらないページで使うスコープ */
export const defaultScopes: ScopeName[] = ['global']

/**
 * パスごとのスコープ設定。複数当てはまるときは path が最も長いルールを使う
 * 例：{ path: 'foo/', scopes: ['global', 'foo'] }
 */
export const scopeRules: ScopeRule[] = [
  { path: 'guide/', scopes: ['global', 'guide'] }
]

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

const cache = new Map<string, Record<string, ScopedTerm>>()

/** 指定したスコープを順に統合した辞書（後のスコープが同じキーを上書きする） */
export function mergeScopes(scopes: readonly ScopeName[]): Record<string, ScopedTerm> {
  const cacheKey = scopes.join(',')
  let merged = cache.get(cacheKey)
  if (!merged) {
    merged = {}
    for (const scope of scopes) {
      for (const [key, term] of Object.entries(termSets[scope] as TermSet)) {
        merged[key] = { ...term, scope }
      }
    }
    cache.set(cacheKey, merged)
  }
  return merged
}

/** ページで使う統合済みの用語辞書 */
export function termsFor(relativePath?: string): Record<string, ScopedTerm> {
  return mergeScopes(scopesFor(relativePath))
}

const labelCache = new WeakMap<object, Record<string, string>>()

/** キー → 正式表記 のフラットな辞書（$terms として公開する） */
export function labelsOf(dict: Record<string, ScopedTerm>): Record<string, string> {
  let labels = labelCache.get(dict)
  if (!labels) {
    labels = Object.fromEntries(Object.entries(dict).map(([key, term]) => [key, term.label]))
    labelCache.set(dict, labels)
  }
  return labels
}

/** ページで使う キー → 正式表記 の辞書 */
export function labelsFor(relativePath?: string): Record<string, string> {
  return labelsOf(termsFor(relativePath))
}
