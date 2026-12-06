import path from 'node:path'
import { createContentLoader, createMarkdownRenderer, type SiteConfig } from 'vitepress'
import { normalizePagePath } from './previewPath'

/**
 * リンクのホバープレビュー用に、全ページの「タイトル・冒頭文」と
 * 「見出しごとの節の冒頭文」をビルド時に集めるデータローダー。
 * dev サーバーでは Markdown を保存すると自動で作り直される。
 *
 * 注意：このデータはクライアントのバンドルに含まれる。
 * ページ数が数百を超えて重くなったら、EXCERPT_LENGTH を短くするなどして調整する。
 */

const EXCERPT_LENGTH = 140

export interface PreviewSection {
  title: string
  excerpt: string
}

export interface PagePreview {
  title: string
  excerpt: string
  /** 見出しの id（#以降）→ 節 */
  sections: Record<string, PreviewSection>
}

export type PagePreviews = Record<string, PagePreview>

declare const data: PagePreviews
export { data }

const config: SiteConfig = (globalThis as any).VITEPRESS_CONFIG

export default createContentLoader('**/*.md', {
  // render: true だと env.path なしで描画され、@include や <<< のコード取り込みが失敗する。
  // ソースだけ受け取り、ページのパスを渡して自前で描画する
  includeSrc: true,
  async transform(pages): Promise<PagePreviews> {
    const md = await createMarkdownRenderer(config.srcDir, config.markdown, config.site.base, config.logger)
    // srcExclude（_parts/ など）を除いた公開ページの一覧。
    // createContentLoader の glob は絶対パスで照合するため、ignore に srcExclude を渡しても効かない
    const publicPages = new Set(config.pages)
    const result: PagePreviews = {}
    for (const page of pages) {
      const relativePath = urlToRelativePath(page.url)
      if (!publicPages.has(relativePath)) continue
      const html = md.render(page.src ?? '', {
        path: path.join(config.srcDir, relativePath),
        relativePath,
        cleanUrls: config.cleanUrls
      })
      result[normalizePagePath(page.url)] = toPreview(html, page.frontmatter)
    }
    return result
  }
})

/** createContentLoader が作る URL を、srcDir からの Markdown ファイルの相対パスに戻す */
function urlToRelativePath(url: string): string {
  const p = url.replace(/^\//, '')
  if (p === '' || p.endsWith('/')) return p + 'index.md'
  return p.replace(/\.html$/, '') + '.md'
}

function toPreview(html: string, frontmatter: Record<string, any>): PagePreview {
  // トップページ（layout: home）は本文がないので hero から作る
  if (frontmatter.layout === 'home') {
    const hero = frontmatter.hero ?? {}
    return {
      title: frontmatter.title ?? hero.name ?? '',
      excerpt: [hero.text, hero.tagline].filter(Boolean).join(' — '),
      sections: {}
    }
  }

  const cleaned = html
    .replace(/<a class="header-anchor"[^>]*>[\s\S]*?<\/a>/g, '') // 見出しの「#」リンク
    .replace(/<div class="language-[\s\S]*?<\/pre>\s*<\/div>/g, ' ') // コードブロック
    .replace(/<table[\s\S]*?<\/table>/g, ' ') // 表（セルを並べても文章にならないため）

  // 見出し（h1〜h6）で本文を区切る
  const headingRe = /<h([1-6])[^>]*\bid="([^"]*)"[^>]*>([\s\S]*?)<\/h\1>/g
  const parts: { id: string; level: number; title: string; start: number; end: number }[] = []
  for (const m of cleaned.matchAll(headingRe)) {
    parts.push({
      id: decodeEntities(m[2]),
      level: Number(m[1]),
      title: toText(m[3]),
      start: m.index + m[0].length,
      end: m.index
    })
  }

  const sections: Record<string, PreviewSection> = {}
  parts.forEach((part, i) => {
    const body = cleaned.slice(part.start, parts[i + 1]?.end ?? cleaned.length)
    sections[part.id] = { title: part.title, excerpt: truncate(toText(body)) }
  })

  const h1 = parts.find((p) => p.level === 1)
  const title = frontmatter.title ?? h1?.title ?? ''
  // ページの冒頭文：h1 直後の本文。h1 の直後がすぐ見出しなら、最初の節の本文を使う
  const lead = h1 ? sections[h1.id]?.excerpt : truncate(toText(cleaned.slice(0, parts[0]?.end)))
  const excerpt =
    frontmatter.description ?? (lead || Object.values(sections).find((s) => s.excerpt)?.excerpt || '')

  return { title, excerpt, sections }
}

// 区切りとして空白を入れるタグ（段落・リスト・表のセルなど）。それ以外のタグ（span, a, strong…）は単に取り除く
const BLOCK_TAG = /<\/?(p|div|li|ul|ol|table|thead|tbody|tr|td|th|br|hr|h[1-6]|blockquote|pre|dl|dt|dd)\b[^>]*>/gi

function toText(html: string): string {
  return decodeEntities(html.replace(BLOCK_TAG, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim()
}

function truncate(text: string): string {
  const chars = [...text]
  return chars.length > EXCERPT_LENGTH ? chars.slice(0, EXCERPT_LENGTH).join('') + '…' : text
}

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/​/g, '')
}
