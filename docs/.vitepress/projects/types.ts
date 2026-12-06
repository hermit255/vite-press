import type { DefaultTheme } from 'vitepress'
import type { TermsRegistry } from '../terms'

/**
 * プロジェクトの設定（docs/<プロジェクト>/_project/project.ts の default export）。
 * このファイルがあるディレクトリが、プロジェクトとして走査される。
 */
export interface ProjectConfig {
  /** ナビ・トップページの一覧に出す名前 */
  title: string
  /** トップページの一覧に出す説明 */
  description?: string
  /** ナビ・トップページの一覧での並び順（小さいほど先。省略したものは最後に、ディレクトリ名順） */
  order?: number
  /**
   * サイドバーのグループの並び順。ページの frontmatter の menu.group に書いた名前を並べる。
   * ここにないグループは、ここに書いたグループの後に並ぶ
   */
  groups?: string[]
  /**
   * このプロジェクトで使う用語スコープ（後のものほど優先）。
   * 省略時は defaultScopes（global）に、_project/terms.ts があればこのプロジェクトのスコープを足したもの
   */
  scopes?: string[]
}

/** ページの frontmatter の menu（サイドバーに載せるページだけに書く） */
export interface MenuFrontmatter {
  /** 所属するグループ名。省略するとグループの外（サイドバーの先頭）に並ぶ */
  group?: string
  /** グループ内の並び順（小さいほど先。省略したものは最後に、表示名順） */
  order?: number
  /** サイドバーの表示名。省略時は frontmatter の title、それもなければ最初の # 見出し */
  text?: string
}

/** トップページの一覧などに使う、プロジェクトの要約 */
export interface ProjectSummary {
  /** ディレクトリ名（= 用語スコープ名） */
  dir: string
  title: string
  description?: string
  /** プロジェクトのトップ（/<dir>/） */
  link: string
}

/** このサイトの themeConfig（デフォルトテーマの設定に、走査結果を足したもの） */
export interface ThemeConfig extends DefaultTheme.Config {
  /** 走査したプロジェクトの一覧（並び順どおり） */
  projects: ProjectSummary[]
  /** 用語辞書の登録内容（ブラウザ側で registerTerms に渡す） */
  terms: TermsRegistry
}
