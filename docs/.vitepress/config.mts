import { defineConfig } from 'vitepress'

// GitHub Pages（プロジェクトページ）では /<リポジトリ名>/ 配下に公開されるため、
// CI から VITEPRESS_BASE で base を渡す。ローカルでは '/'。
export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  lang: 'ja',
  title: 'VitePress Docs',
  description: 'VitePress で作るドキュメントサイト',
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'ガイド', link: '/guide/getting-started' }
    ],
    sidebar: [
      {
        text: 'ガイド',
        items: [
          { text: 'はじめに', link: '/guide/getting-started' },
          { text: 'Markdown の例', link: '/guide/markdown-examples' }
        ]
      }
    ],
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
