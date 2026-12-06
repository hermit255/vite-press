/**
 * ページの URL を、リンクプレビューの辞書のキーになる形にそろえる。
 * 例：'/guide/getting-started.html' → '/guide/getting-started'、'/guide/index.html' → '/guide/'
 * （ビルド時のデータローダーと、ブラウザ側のポップアップの両方で使う）
 */
export function normalizePagePath(path: string): string {
  let p = path.replace(/[?#].*$/, '')
  if (!p.startsWith('/')) p = '/' + p
  p = p.replace(/\.(html|md)$/, '')
  p = p.replace(/\/index$/, '/')
  return p
}
