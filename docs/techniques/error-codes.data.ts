import fs from 'node:fs'
import { defineLoader } from 'vitepress'

export interface ErrorCode {
  code: string
  level: 'info' | 'warning' | 'error' | 'fatal'
  message: string
  action: string
}

declare const data: ErrorCode[]
export { data }

// ビルド時（と dev サーバーで CSV が変わったとき）に実行され、結果が JSON としてページに埋め込まれる
export default defineLoader({
  watch: ['./_parts/error-codes.csv'],
  load(watchedFiles): ErrorCode[] {
    const [header, ...rows] = fs
      .readFileSync(watchedFiles[0], 'utf-8')
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split(','))
    return rows.map(
      (cols) => Object.fromEntries(header.map((h, i) => [h, cols[i]])) as unknown as ErrorCode
    )
  }
})
