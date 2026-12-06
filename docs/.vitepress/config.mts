import { defineConfig } from 'vitepress'
import { t, terms } from './terms'
import { termsPlugin } from './plugins/terms'
import { termTooltipPlugin } from './plugins/termTooltip'

// GitHub Pages（プロジェクトページ）では /<リポジトリ名>/ 配下に公開されるため、
// CI から VITEPRESS_BASE で base を渡す。ローカルでは '/'。
export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'ja',
  title: 'VitePress Docs',
  description: 'VitePress で作るドキュメントサイト',
  lastUpdated: true,
  // _parts/ 配下は include / コード取り込み専用の部品なので、ページとして公開しない
  srcExclude: ['**/_parts/**'],
  markdown: {
    config(md) {
      // {{ $terms.xxx }} を用語の正式表記に置き換える
      termsPlugin(md, t)
      // 本文中の用語を自動検出して、ホバーで説明を出せるようにする
      // （置換後の表記も対象にするため、termTooltip 側で最後に実行されるよう登録している）
      md.use(termTooltipPlugin, terms)
    }
  },
  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'ガイド', link: '/guide/getting-started' },
      { text: '運用サンプル', link: '/guide/sample' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'ガイド',
          items: [
            { text: 'はじめに', link: '/guide/getting-started' },
            { text: 'Markdown の例', link: '/guide/markdown-examples' },
            { text: '用語の説明とリンクプレビュー', link: '/guide/hover-popup' }
          ]
        },
        {
          text: '運用サンプル集',
          items: [
            { text: '概要', link: '/guide/sample' },
            { text: '変数で用語を統一する', link: '/guide/variables' },
            { text: '用語集（自動生成）', link: '/guide/glossary' },
            { text: 'include で表を共有する', link: '/guide/include' },
            { text: 'ソースコードを取り込む', link: '/guide/code-import' },
            { text: 'データから表を生成する', link: '/guide/data-loader' },
            { text: '文書情報を frontmatter で管理する', link: '/guide/frontmatter' },
            { text: '記法の拡張', link: '/guide/markdown-extensions' }
          ]
        },
        {
          text: '実例：ドキュメント一式',
          items: [
            { text: 'DB 定義書', link: '/guide/db' },
            { text: '設計書：注文機能', link: '/guide/design-order' },
            { text: 'ADR 一覧', link: '/guide/adr/' }
          ]
        }
      ]
    },
    outline: { level: [2, 3], label: '目次' },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
