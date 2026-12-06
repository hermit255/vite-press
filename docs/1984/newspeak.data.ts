import fs from 'node:fs'
import { defineLoader } from 'vitepress'

export interface NewspeakWord {
  newspeak: string
  oldspeak: string
  /** A：日常語彙 / B：政治的な合成語 */
  vocab: 'A' | 'B'
  meaning: string
}

declare const data: NewspeakWord[]
export { data }

// ニュースピーク辞典（抜粋）。ビルド時に CSV を読み込み、JSON としてページに埋め込む
export default defineLoader({
  watch: ['./_parts/newspeak-dictionary.csv'],
  load(watchedFiles): NewspeakWord[] {
    const [header, ...rows] = fs
      .readFileSync(watchedFiles[0], 'utf-8')
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split(','))
    return rows.map(
      (cols) => Object.fromEntries(header.map((h, i) => [h, cols[i]])) as unknown as NewspeakWord
    )
  }
})
