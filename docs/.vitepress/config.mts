import { defineConfig } from 'vitepress'
import { t } from './terms'
import { termsPlugin } from './plugins/terms'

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
      termsPlugin(md, t)
    }
  },
  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'ガイド', link: '/guide/getting-started' },
      { text: '運用サンプル', link: '/sample/' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'ガイド',
          items: [
            { text: 'はじめに', link: '/guide/getting-started' },
            { text: 'Markdown の例', link: '/guide/markdown-examples' }
          ]
        }
      ],
      '/sample/': [
        {
          text: '運用サンプル集',
          items: [
            { text: '概要', link: '/sample/' },
            { text: '変数で用語を統一する', link: '/sample/variables' },
            { text: '用語集（自動生成）', link: '/sample/glossary' },
            { text: 'include で表を共有する', link: '/sample/include' },
            { text: 'ソースコードを取り込む', link: '/sample/code-import' },
            { text: 'データから表を生成する', link: '/sample/data-loader' },
            { text: '文書情報を frontmatter で管理する', link: '/sample/frontmatter' },
            { text: '記法の拡張', link: '/sample/markdown-extensions' }
          ]
        },
        {
          text: '実例：ドキュメント一式',
          items: [
            { text: 'DB 定義書', link: '/sample/db' },
            { text: '設計書：注文機能', link: '/sample/design-order' },
            { text: 'ADR 一覧', link: '/sample/adr/' }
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
