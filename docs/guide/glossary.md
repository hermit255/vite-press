<script setup lang="ts">
import { terms } from '../.vitepress/terms'

// 読みの五十音順に並べる
const list = Object.entries(terms)
  .map(([key, term]) => ({ key, ...term }))
  .sort((a, b) => a.reading.localeCompare(b.reading, 'ja'))
</script>

# 用語集

このページの表は、[変数で用語を統一する](./variables)で使っている用語辞書 `docs/.vitepress/terms.ts` から**自動生成**しています。
辞書に用語を足せば、このページにも自動で行が増えます。

<table>
  <thead>
    <tr>
      <th>用語</th>
      <th>読み</th>
      <th>説明</th>
      <th>使わない表記</th>
      <th>キー</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="term in list" :key="term.key">
      <td><strong>{{ term.label }}</strong></td>
      <td>{{ term.reading }}</td>
      <td>{{ term.description }}</td>
      <td><span v-for="a in term.avoid ?? []" :key="a" class="term-avoid">{{ a }}</span></td>
      <td><code>$terms.{{ term.key }}</code></td>
    </tr>
  </tbody>
</table>

## 仕組み

Markdown の中に `<script setup>` を書くと、ビルド時に TypeScript のモジュールを読み込んで Vue のテンプレートで描画できます。

```md
<script setup lang="ts">
import { terms } from '../.vitepress/terms'

const list = Object.entries(terms)
  .map(([key, term]) => ({ key, ...term }))
  .sort((a, b) => a.reading.localeCompare(b.reading, 'ja'))
</script>

<table>
  <tr v-for="term in list" :key="term.key">
    <td>{{ term.label }}</td>
    ...
  </tr>
</table>
```

## 運用のポイント

- 用語集と本文が**同じデータ**から作られるので、「用語集では『会員』、本文では『ユーザー』」というズレが起きません。
- 用語の追加・変更のレビューは `terms.ts` の差分だけを見れば済みます。
