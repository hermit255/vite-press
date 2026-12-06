import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfigWithTheme } from 'vitepress'
import { labelsFor, registerTerms, termsFor } from './terms'
import { loadProjects, projectsWatcher, type ThemeConfig } from './projects'
import { termsPlugin } from './plugins/terms'
import { termTooltipPlugin } from './plugins/termTooltip'

// サイト全体（グローバル）の設定。
// プロジェクトごとの設定（ナビ・サイドバー・用語）は docs/<プロジェクト>/_project/ に置き、
// ここでは起動時に走査した結果を組み込むだけにする（./projects/index.ts）。
const configFile = fileURLToPath(import.meta.url)
const srcDir = path.resolve(path.dirname(configFile), '..')
const projects = await loadProjects(srcDir)
registerTerms(projects.terms)

// GitHub Pages（プロジェクトページ）では /<リポジトリ名>/ 配下に公開されるため、
// CI から VITEPRESS_BASE で base を渡す。ローカルでは '/'。
const base = process.env.VITEPRESS_BASE || '/'

export default defineConfigWithTheme<ThemeConfig>({
  base,
  lang: 'ja',
  // head のパスには base が自動で付かないので、自分で付ける（favicon は docs/public/ に置く）
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]],
  title: 'VitePress Docs',
  description: 'VitePress で作るドキュメントサイト',
  lastUpdated: true,
  // _parts/ 配下は include / コード取り込み専用の部品、_project/ 配下はプロジェクトの設定なので、ページとして公開しない
  srcExclude: ['**/_parts/**', '**/_project/**'],
  vite: {
    // プロジェクトの追加・設定の変更・サイドバーに関わる frontmatter の変更で dev サーバーを再起動する
    plugins: [projectsWatcher(srcDir, configFile, projects)]
  },
  markdown: {
    config(md) {
      // ```mermaid のコードブロックを <Mermaid> コンポーネント（theme/components/Mermaid.vue）に置き換える
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim() === 'mermaid') {
          return `<Mermaid code="${encodeURIComponent(token.content)}" />`
        }
        return fence(tokens, idx, options, env, self)
      }
      // {{ $terms.xxx }} を用語の正式表記に置き換える（辞書はページのパスで決まるスコープから作る）
      termsPlugin(md, labelsFor)
      // 本文中の用語を自動検出して、ホバーで説明を出せるようにする
      // （置換後の表記も対象にするため、termTooltip 側で最後に実行されるよう登録している）
      md.use(termTooltipPlugin, termsFor)
    }
  },
  themeConfig: {
    // ナビ・サイドバーは各プロジェクトの _project/project.ts とページの frontmatter（menu）から作る
    nav: projects.nav,
    sidebar: projects.sidebar,
    // トップページの一覧（<ProjectList />）と、ブラウザ側の用語辞書に使う
    projects: projects.projects,
    terms: projects.terms,
    outline: { level: [2, 3], label: '目次' },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
