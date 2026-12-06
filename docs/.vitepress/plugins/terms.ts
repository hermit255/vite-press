import type { MarkdownRenderer } from 'vitepress'

// {{ $terms.dog }} も、階層をたどる {{ $terms.product.bread }} も受け付ける
const PATTERN = /\{\{\s*\$terms\.(\w+(?:\.\w+)*)\s*\}\}/g

/**
 * Markdown 本文中の {{ $terms.xxx }} をビルド時に用語辞書の値へ置き換える。
 * 使う辞書はページごとに決まる（terms/index.ts の scopeRules）。
 *
 * Vue の補間（globalProperties の $terms）だけでも表示はできるが、
 * それだと見出しのアンカー・ページタイトル・ローカル検索のインデックスに
 * "{{ $terms.product }}" という生の文字列が残ってしまう。
 * markdown-it の段階で置換しておけば、それらにも正しい表記が入る。
 *
 * コードブロック・インラインコード・<code> タグの中は置換しない（記法の説明を書けるように）。
 * ただしインラインコードの中は Vue の補間が効くため、記法をそのまま見せたいときは
 * <code v-pre>{{ $terms.xxx }}</code> と書く。
 */
export function termsPlugin(
  md: MarkdownRenderer,
  /** ページ（docs/ からの相対パス）ごとの ドット区切りのキー → 正式表記 の辞書を返す */
  dictFor: (relativePath?: string) => Record<string, string>
) {
  md.core.ruler.after('text_join', 'terms', (state) => {
    const dict = dictFor(state.env.relativePath)
    const replace = (text: string, warn: boolean) =>
      text.replace(PATTERN, (raw, key: string) => {
        if (key in dict) return dict[key]
        if (warn) console.warn(`[terms] 未定義の用語キー: ${key} (${state.env.relativePath ?? ''})`)
        return raw
      })

    for (const token of state.tokens) {
      if (token.type !== 'inline' || !token.children) continue
      // <code v-pre>{{ $terms.xxx }}</code> と書いた部分は、記法の説明として置換しない
      let inCode = false
      for (const child of token.children) {
        if (child.type === 'html_inline') {
          if (/^<code[\s>]/i.test(child.content)) inCode = true
          else if (/^<\/code>/i.test(child.content)) inCode = false
        } else if (child.type === 'text' && !inCode) {
          child.content = replace(child.content, true)
        }
      }
      // 見出しのパーマリンクの aria-label などは inline トークンの content（生テキスト）から作られる
      token.content = replace(token.content, false)
    }
  })
}
