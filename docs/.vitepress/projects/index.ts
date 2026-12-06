// プロジェクトの走査（Node 側専用。config.mts から使う）
//
// docs/ 直下の、_project/project.ts を持つディレクトリをプロジェクトとして扱い、
// ナビ・サイドバー・トップページの一覧・用語スコープを組み立てる。
// プロジェクトを足すときに、config.mts や terms/ を編集する必要はない。
//
//   docs/<プロジェクト>/
//   ├── _project/
//   │   ├── project.ts   # 名前・説明・並び順・サイドバーのグループ順など（ProjectConfig）
//   │   └── terms.ts     # このプロジェクトの用語（任意。スコープ名はディレクトリ名）
//   ├── index.md         # プロジェクトのトップ
//   └── *.md             # frontmatter に menu を書いたページがサイドバーに載る

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import matter from 'gray-matter'
import type { Plugin } from 'vite'
import type { DefaultTheme } from 'vitepress'
import {
  defaultScopes,
  globalTermSets,
  labelsOf,
  mergeTermSets,
  type ScopeRule,
  type TermSet,
  type TermsRegistry
} from '../terms'
import type { MenuFrontmatter, ProjectConfig, ProjectSummary } from './types'

export type { MenuFrontmatter, ProjectConfig, ProjectSummary, ThemeConfig } from './types'

/** プロジェクトの設定を置くディレクトリ名 */
export const PROJECT_DIR = '_project'

/** 走査しないディレクトリ（_parts/ や _project/ などの部品・設定、隠しディレクトリ） */
const SKIP_DIR = /^[._]|^node_modules$/

export interface LoadedProjects {
  projects: ProjectSummary[]
  nav: DefaultTheme.NavItem[]
  sidebar: DefaultTheme.SidebarMulti
  terms: TermsRegistry
}

/** docs/（srcDir）を走査して、プロジェクトの構成を組み立てる */
export async function loadProjects(srcDir: string): Promise<LoadedProjects> {
  const dirs = fs
    .readdirSync(srcDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !SKIP_DIR.test(d.name))
    .map((d) => d.name)
    .filter((dir) => fs.existsSync(path.join(srcDir, dir, PROJECT_DIR, 'project.ts')))
    .sort()

  const termSets: Record<string, TermSet> = { ...globalTermSets }
  const scopeRules: ScopeRule[] = []
  const loaded: { dir: string; config: ProjectConfig; scopes: string[] }[] = []

  for (const dir of dirs) {
    const base = path.join(srcDir, dir, PROJECT_DIR)
    const config = await importFresh<ProjectConfig>(path.join(base, 'project.ts'))
    const termsFile = path.join(base, 'terms.ts')
    let hasTerms = fs.existsSync(termsFile)
    if (hasTerms && dir in globalTermSets) {
      console.warn(`[projects] ${dir}: グローバルのスコープと同じ名前なので、_project/terms.ts を無視します`)
      hasTerms = false
    }
    if (hasTerms) termSets[dir] = await importFresh<TermSet>(termsFile)

    const scopes = config.scopes ?? [...defaultScopes, ...(hasTerms ? [dir] : [])]
    scopeRules.push({ path: `${dir}/`, scopes })
    loaded.push({ dir, config, scopes })
  }

  loaded.sort((a, b) => byOrder(a.config.order, b.config.order) || a.dir.localeCompare(b.dir))

  const sidebar: DefaultTheme.SidebarMulti = {}
  for (const { dir, config, scopes } of loaded) {
    for (const scope of scopes) {
      if (!termSets[scope]) console.warn(`[projects] ${dir}: 登録されていないスコープです: ${scope}`)
    }
    const labels = labelsOf(
      mergeTermSets(scopes.filter((s) => termSets[s]).map((s): [string, TermSet] => [s, termSets[s]]))
    )
    sidebar[`/${dir}/`] = buildSidebar(srcDir, dir, config.groups ?? [], labels)
  }

  const projects: ProjectSummary[] = loaded.map(({ dir, config }) => ({
    dir,
    title: config.title,
    ...(config.description ? { description: config.description } : {}),
    link: `/${dir}/`
  }))

  const nav: DefaultTheme.NavItem[] = [
    { text: 'ホーム', link: '/' },
    ...projects.map((p) => ({ text: p.title, link: p.link, activeMatch: `^/${p.dir}/` }))
  ]

  return { projects, nav, sidebar, terms: { termSets, scopeRules } }
}

/**
 * プロジェクトの構成が変わったら dev サーバーを再起動する Vite プラグイン。
 *
 * _project/ のファイルは config から動的に読み込んでいるので、VitePress の設定変更の監視に入らない。
 * そこで docs/ 配下の変更のたびに走査し直し、結果（ナビ・サイドバー・用語）が変わったときだけ
 * config.mts の更新日時を変えて、VitePress 自身の再起動を起こす。
 */
export function projectsWatcher(srcDir: string, configFile: string, initial: LoadedProjects): Plugin {
  let snapshot = JSON.stringify(initial)
  return {
    name: 'projects-watcher',
    apply: 'serve',
    configureServer(server) {
      let timer: ReturnType<typeof setTimeout> | undefined
      server.watcher.on('all', (event, file) => {
        const rel = path.relative(srcDir, file)
        if (rel.startsWith('..') || path.isAbsolute(rel)) return
        const relevant =
          rel.split(path.sep).includes(PROJECT_DIR) ||
          file.endsWith('.md') ||
          event === 'addDir' ||
          event === 'unlinkDir'
        if (!relevant) return
        clearTimeout(timer)
        timer = setTimeout(async () => {
          try {
            const next = JSON.stringify(await loadProjects(srcDir))
            if (next === snapshot) return
            snapshot = next
            const now = new Date()
            fs.utimesSync(configFile, now, now)
          } catch (err) {
            server.config.logger.error(`[projects] 走査に失敗しました: ${err}`)
          }
        }, 100)
      })
    }
  }
}

/**
 * TypeScript のモジュールを読み込む（Node の型注釈の除去で動く。enum など除去だけで動かない構文は使えない）。
 * 編集後に読み直せるよう、更新日時をクエリに付けて Node のモジュールキャッシュを避ける
 */
async function importFresh<T>(file: string): Promise<T> {
  const url = pathToFileURL(file)
  url.searchParams.set('t', String(fs.statSync(file).mtimeMs))
  return (await import(url.href)).default as T
}

/** 小さいほど先。省略したもの（undefined）は最後 */
function byOrder(a?: number, b?: number) {
  return (a ?? Infinity) - (b ?? Infinity) || 0
}

/** プロジェクトの Markdown のうち、frontmatter に menu を書いたものからサイドバーを作る */
function buildSidebar(
  srcDir: string,
  dir: string,
  groupOrder: string[],
  labels: Record<string, string>
): DefaultTheme.SidebarItem[] {
  const entries: { group?: string; order?: number; text: string; link: string }[] = []
  for (const file of walkMarkdown(path.join(srcDir, dir))) {
    const { data, content } = matter(fs.readFileSync(file, 'utf8'))
    if (!data.menu) continue
    const menu: MenuFrontmatter = data.menu === true ? {} : data.menu
    const rel = path.relative(srcDir, file).split(path.sep).join('/')
    const link = '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const text = replaceTerms(menu.text ?? data.title ?? firstHeading(content) ?? link, labels)
    entries.push({ group: menu.group, order: menu.order, text, link })
  }
  entries.sort((a, b) => byOrder(a.order, b.order) || a.text.localeCompare(b.text, 'ja'))

  const top: DefaultTheme.SidebarItem[] = []
  const groups = new Map<string, DefaultTheme.SidebarItem[]>(groupOrder.map((g) => [g, []]))
  for (const { group, text, link } of entries) {
    if (group === undefined) top.push({ text, link })
    else {
      if (!groups.has(group)) groups.set(group, [])
      groups.get(group)!.push({ text, link })
    }
  }
  return [
    ...top,
    ...[...groups].filter(([, items]) => items.length > 0).map(([text, items]) => ({ text, items }))
  ]
}

/** ディレクトリ配下の .md を再帰的に列挙する（_ や . で始まるディレクトリは除く） */
function* walkMarkdown(dir: string): Generator<string> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIR.test(entry.name)) yield* walkMarkdown(full)
    } else if (entry.name.endsWith('.md')) {
      yield full
    }
  }
}

/** 本文の最初の # 見出し（コードブロックと <script> / <style> の中は見ない） */
function firstHeading(content: string): string | undefined {
  const body = content
    .replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
  const match = body.match(/^#\s+(.+?)\s*#*\s*$/m)
  if (!match) return undefined
  return match[1]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`|\*\*|__/g, '')
}

/** {{ $terms.xxx }} を表記に置き換える（plugins/terms.ts と同じ記法） */
function replaceTerms(text: string, labels: Record<string, string>) {
  return text.replace(/\{\{\s*\$terms\.(\w+(?:\.\w+)*)\s*\}\}/g, (raw, key: string) => labels[key] ?? raw)
}
