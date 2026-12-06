import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { labelTreeFor } from '../terms'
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
  enhanceApp({ app, router }) {
    // Vue テンプレート（HTML ブロックやコンポーネント内）からも $terms で用語を参照できるようにする。
    // 中身は表示中のページのスコープで決まるので、ページを移動するたびに切り替わる。
    // 階層のある用語は $terms.product.bread のようにたどれる入れ子のオブジェクトにしている
    Object.defineProperty(app.config.globalProperties, '$terms', {
      get: () => labelTreeFor(router.route.data.relativePath)
    })
  }
} satisfies Theme
