import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { t } from '../terms'
import DocStatus from './components/DocStatus.vue'
import HoverPopup from './components/HoverPopup.vue'
import './custom.css'
import './numbering.css'
import './term.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      // frontmatter に status があるページだけ、本文の先頭に文書情報を自動で差し込む
      'doc-before': () => h(DocStatus),
      // 用語の説明・リンク先のプレビューを出すポップアップを、全ページに 1 つだけ置く
      'layout-bottom': () => h(HoverPopup)
    }),
  enhanceApp({ app }) {
    // Vue テンプレート（HTML ブロックやコンポーネント内）からも $terms で用語を参照できるようにする
    app.config.globalProperties.$terms = t
  }
} satisfies Theme
