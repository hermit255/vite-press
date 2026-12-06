import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { t } from '../terms'
import DocStatus from './components/DocStatus.vue'
import './custom.css'
import './numbering.css'

export default {
  extends: DefaultTheme,
  // frontmatter に status があるページだけ、本文の先頭に文書情報を自動で差し込む
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(DocStatus)
    }),
  enhanceApp({ app }) {
    // Vue テンプレート（HTML ブロックやコンポーネント内）からも $t で用語を参照できるようにする
    app.config.globalProperties.$t = t
  }
} satisfies Theme
