import { createContentLoader } from 'vitepress'

export interface Adr {
  no: string
  title: string
  status: 'proposed' | 'accepted' | 'deprecated' | 'superseded'
  date: string
  url: string
}

declare const data: Adr[]
export { data }

// techniques/adr/ 配下の Markdown の frontmatter を集めて、一覧用のデータにする。
// パターンはソースディレクトリ（docs/）からの相対パス。
export default createContentLoader('techniques/adr/*.md', {
  transform(pages): Adr[] {
    return pages
      .filter((page) => page.frontmatter.adr) // 一覧ページ自身（index.md）を除く
      .map((page) => ({
        no: `ADR-${String(page.frontmatter.adr).padStart(4, '0')}`,
        title: page.frontmatter.title,
        status: page.frontmatter.status,
        date: new Date(page.frontmatter.date).toISOString().slice(0, 10),
        url: page.url
      }))
      .sort((a, b) => b.no.localeCompare(a.no)) // 新しい順
  }
})
