---
menu: { group: 『一九八四年』の世界, order: 4, text: ニュースピーク }
---

<script setup lang="ts">
import { computed, ref } from 'vue'
import { data as words } from './newspeak.data'

const filter = ref('')
const vocab = ref<'' | 'A' | 'B'>('')
const filtered = computed(() =>
  words.filter(
    (w) =>
      (!vocab.value || w.vocab === vocab.value) &&
      [w.newspeak, w.oldspeak, w.meaning].some((v) => v.toLowerCase().includes(filter.value.toLowerCase()))
  )
)
</script>

# ニュースピーク

ニュースピークは、オセアニアの公用語として党が作っている新しい言語です。ふつうの言語は語彙が増えていきますが、ニュースピークは**年ごとに語彙が減っていきます**。それこそが目的です。

::: tip サイムの言葉 — 第1部 第5章
> Don't you see that the whole aim of Newspeak is to narrow the range of thought? In the end we shall make thoughtcrime literally impossible, because there will be no words in which to express it.

わからないかい、ニュースピークの目的はすべて、思考の幅を狭めることにあるんだ。最後には思考犯罪を文字どおり不可能にしてみせる。それを言い表す言葉がなくなるんだからね。
:::

これは、ニュースピーク辞典第 11 版 <Badge type="tip" text="決定版" /> の編纂に携わる言語学者サイムが、食堂でウィンストン・スミスに語った言葉です。

## 言葉を削る {#destruction}

::: tip サイムの言葉 — 第1部 第5章
> It's a beautiful thing, the destruction of words.

美しいものだよ、言葉の破壊というのは。
:::

「よい」という語があるなら、「悪い」という語は要りません。「よくない（ungood）」と言えば済むからです。「すばらしい」「見事な」も要りません。「もっとよい（plusgood）」「二倍もっとよい（doubleplusgood）」で足ります。

```yaml
# 「よい・わるい」を表す言葉
good             # 残す
bad              # [!code --]
excellent        # [!code --]
splendid         # [!code --]
terrible         # [!code --]
ungood           # [!code ++]
plusgood         # [!code ++]
doubleplusgood   # [!code ++]
doubleplusungood # [!code ++]
```

語彙を削れば、言葉の組み立ては単純になり、言い表せる考えの種類も減っていきます。古い英語、オールドスピークで書かれた文章は、いずれ誰にも読めなくなります。

## 翻訳できない文章 {#untranslatable}

ニュースピークの解説（小説の付録）によれば、たとえばアメリカ独立宣言の一節をニュースピークに訳すことはできません。最も近い訳は、たった 1 語になってしまうからです。

::: code-group

```text [オールドスピーク]
We hold these truths to be self-evident, that all men are
created equal, that they are endowed by their Creator with
certain unalienable Rights, that among these are Life,
Liberty and the pursuit of Happiness.
```

```text [ニュースピーク]
crimethink
```

:::

「自由」「平等」「権利」といった言葉は、すべて crimethink（思考犯罪）という 1 語に吸収されています。言葉がなければ、それについて考えることもできません。

## 辞典を引く {#dictionary}

ニュースピークの語彙は、日常の語彙（A 語彙）と、政治的な目的で作られた合成語（B 語彙）などに分かれています。下の表は辞典の抜粋です（全 {{ words.length }} 語）。

<div class="ns-filter">
  <input v-model="filter" placeholder="単語・意味で絞り込み（例：good, 思考）" />
  <label><input v-model="vocab" type="radio" value="" /> すべて</label>
  <label><input v-model="vocab" type="radio" value="A" /> A 語彙</label>
  <label><input v-model="vocab" type="radio" value="B" /> B 語彙</label>
</div>

<table>
  <thead>
    <tr><th>ニュースピーク</th><th>オールドスピーク</th><th>語彙</th><th>意味</th></tr>
  </thead>
  <tbody>
    <tr v-for="w in filtered" :key="w.newspeak">
      <td><code>{{ w.newspeak }}</code></td>
      <td>{{ w.oldspeak }}</td>
      <td><Badge :type="w.vocab === 'A' ? 'info' : 'warning'" :text="w.vocab" /></td>
      <td>{{ w.meaning }}</td>
    </tr>
    <tr v-if="!filtered.length">
      <td colspan="4">該当する語はありません ── ニュースピークでは、それは考える必要のないことです。</td>
    </tr>
  </tbody>
</table>

::: details この表の作り方
表はデータローダーで生成しています。辞典の中身は `docs/1984/_parts/newspeak-dictionary.csv` にあり、`docs/1984/newspeak.data.ts` がビルド時に読み込みます。CSV に 1 行足せば、表にも 1 行増えます。仕組みは[データから表を生成する](/guide/data-loader)を参照してください。
:::

## 言葉で考えを縛る {#orthodoxy}

ニュースピークが完成すれば、党に忠実であるために「考える」必要すらなくなります。正しい言葉しかなければ、正しくない考えは浮かびようがないからです。

::: tip サイムの言葉 — 第1部 第5章
> Orthodoxy means not thinking—not needing to think. Orthodoxy is unconsciousness.

正統とは、考えないこと ── 考える必要がないことだ。正統とは無意識なのさ。
:::

ニュースピークは、党の思想イングソックを支える柱の一つです。もう一つの柱、[二重思考](./doublethink)もあわせて読んでみてください。

<style scoped>
.ns-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  align-items: center;
  margin: 16px 0;
}
.ns-filter input[type='text'],
.ns-filter input:not([type]) {
  flex: 1 1 260px;
  max-width: 360px;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
}
.ns-filter label {
  font-size: 14px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
</style>
