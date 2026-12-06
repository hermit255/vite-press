import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { labelTreeFor, registerTerms } from '../terms'
import type { ThemeConfig } from '../projects/types'
import DocStatus from './components/DocStatus.vue'
import HoverPopup from './components/HoverPopup.vue'
import Mermaid from './components/Mermaid.vue'
import ProjectList from './components/ProjectList.vue'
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
  enhanceApp({ app, router, siteData }) {
    // 用語辞書は config が各プロジェクトの _project/terms.ts を走査して組み立て、themeConfig で渡してくる。
    // ブラウザ側でもそれを登録して、$terms・ホバーの説明・用語集から同じ辞書を引けるようにする
    registerTerms((siteData.value.themeConfig as ThemeConfig).terms)

    // トップページで、走査したプロジェクトの一覧を出す
    app.component('ProjectList', ProjectList)

    // ```mermaid のコードブロックは config.mts で <Mermaid> に置き換えている
    app.component('Mermaid', Mermaid)


    // Vue テンプレート（HTML ブロックやコンポーネント内）からも $terms で用語を参照できるようにする。
    // 中身は表示中のページのスコープで決まるので、ページを移動するたびに切り替わる。
    // 階層のある用語は $terms.product.bread のようにたどれる入れ子のオブジェクトにしている
    Object.defineProperty(app.config.globalProperties, '$terms', {
      get: () => labelTreeFor(router.route.data.relativePath)
    })
  }
} satisfies Theme
