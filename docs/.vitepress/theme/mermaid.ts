// Mermaid の描画を 1 つずつ順番に実行する。
// mermaid.render は同時に呼ぶと内部状態が競合し、正しい図でも構文エラーになることがあるため。
let queue: Promise<unknown> = Promise.resolve()
let seq = 0

export function renderMermaid(code: string, dark: boolean): Promise<string> {
  const task = queue.then(async () => {
    // ブラウザでだけ読み込む（SSR では呼ばれない）
    const { default: mermaid } = await import('mermaid')
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: dark ? 'dark' : 'default'
    })
    const { svg } = await mermaid.render(`mermaid-${++seq}`, code)
    return svg
  })
  queue = task.catch(() => undefined)
  return task
}
