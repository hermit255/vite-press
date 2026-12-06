import type { MarkdownRenderer } from 'vitepress'

type Token = ReturnType<MarkdownRenderer['parse']>[number]

/**
 * 本文に出てくる用語（terms.ts の label）を自動で検出し、
 * <span class="term" data-term="キー"> で囲む。説明の表示はテーマの HoverPopup が行う。
 *
 * - 付けるのは各ページで「最初に出てきた 1 箇所」だけ（どこにでも付くと読みにくいため）
 * - 見出し・リンク・インラインコード・<code> / <a> タグの中は対象外
 * - ページ単位で止めたいときは frontmatter に `terms: false` と書く
 */
export function termTooltipPlugin(
  md: MarkdownRenderer,
  terms: Record<string, { label: string }>
) {
  const keyByLabel = new Map(Object.entries(terms).map(([key, term]) => [term.label, key]))
  if (keyByLabel.size === 0) return

  // 長い表記から先に照合する（「管理コンソール」を「管理」より優先する、など）
  const labels = [...keyByLabel.keys()].sort((a, b) => b.length - a.length)
  const pattern = new RegExp(labels.map(escapeRegExp).join('|'), 'g')

  // コアルールの最後に実行する。{{ $terms.xxx }} の置換（plugins/terms.ts）など、
  // 本文を書き換える他のルールが終わった後のテキストから用語を探すため
  md.core.ruler.push('term_tooltip', (state) => {
    if (state.env?.frontmatter?.terms === false) return

    const used = new Set<string>()

    state.tokens.forEach((token, i) => {
      if (token.type !== 'inline' || !token.children) return
      if (state.tokens[i - 1]?.type === 'heading_open') return

      let skipDepth = 0 // リンク・<code> などの内側にいる間は 1 以上
      const children: Token[] = []

      for (const child of token.children) {
        if (child.type === 'link_open') skipDepth++
        else if (child.type === 'link_close') skipDepth--
        else if (child.type === 'html_inline') {
          if (/^<(a|code)[\s>]/i.test(child.content)) skipDepth++
          else if (/^<\/(a|code)>/i.test(child.content)) skipDepth--
        }

        if (child.type !== 'text' || skipDepth > 0) {
          children.push(child)
          continue
        }
        children.push(...wrapFirstOccurrences(child.content, state, used))
      }

      token.children = children
    })
  })

  function wrapFirstOccurrences(
    text: string,
    state: { Token: new (type: string, tag: string, nesting: number) => Token },
    used: Set<string>
  ): Token[] {
    const out: Token[] = []
    let last = 0
    const push = (type: 'text' | 'html_inline', content: string) => {
      const t = new state.Token(type, '', 0)
      t.content = content
      out.push(t)
    }

    for (const match of text.matchAll(pattern)) {
      const key = keyByLabel.get(match[0])!
      if (used.has(key)) continue
      used.add(key)

      if (match.index > last) push('text', text.slice(last, match.index))
      push(
        'html_inline',
        `<span class="term" data-term="${md.utils.escapeHtml(key)}" tabindex="0">` +
          `${md.utils.escapeHtml(match[0])}</span>`
      )
      last = match.index + match[0].length
    }

    if (last === 0) {
      push('text', text)
    } else if (last < text.length) {
      push('text', text.slice(last))
    }
    return out
  }
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
