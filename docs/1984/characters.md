---
menu: { group: 資料, order: 1, text: 登場人物 }
---

<script setup lang="ts">
import { terms1984 } from './_project/terms'

// 用語辞書のうち、分類が「人物」のものを登場順（辞書に書いた順）に並べる
const people = Object.entries(terms1984)
  .filter(([, term]) => term.category === '人物')
  .map(([key, term]) => ({ key, ...term }))
</script>

# 登場人物

物語が始まる時点での、主な登場人物を紹介します。人物の説明は、用語のホバー説明や[用語集](./glossary)と同じ用語辞書（`docs/1984/_project/terms.ts`）から生成しています。

::: info ネタバレについて
ここで紹介するのは、物語の序盤で読者が知ることのできる範囲です。人物の本心や、その後の運命には触れません。
:::

<div class="people">
  <section v-for="p in people" :key="p.key" :id="p.key" class="person">
    <p class="name">{{ p.label }}</p>
    <p class="original">{{ p.original }}</p>
    <p class="desc">{{ p.description }}</p>
  </section>
</div>

## 人物の関係 {#relations}

```mermaid
flowchart TB
  BB(["ビッグ・ブラザー<br>党の指導者"])
  G(["ゴールドスタイン<br>人民の敵"])
  BB ---|宿敵| G

  subgraph IP [党中枢]
    O["オブライエン"]
  end
  subgraph OP [党外郭・真理省]
    W["ウィンストン"]
    J["ジュリア"]
    S["サイム"]
    PA["パーソンズ"]
  end
  subgraph PR [プロールの地区]
    C["チャリントン<br>古道具屋"]
  end

  W -.->|"同志では？と期待"| O
  W <-->|密かな関係| J
  W ---|同僚| S
  W ---|隣人・同僚| PA
  W -->|部屋を借りる| C
  BB -.->|見ている| W
```

## 主人公の目に映る人々 {#through-winston}

ウィンストン・スミスの物語は、彼が出会う人々との関係を通して進みます。

- **ジュリア**とは、最初はお互いを疑い合う関係から始まります。ウィンストンは当初、彼女を思考警察のスパイではないかと恐れていました。
- **オブライエン**は、二分間憎悪の場でウィンストンと一瞬目を合わせた人物です。その視線に、ウィンストンは「同じことを考えている」というメッセージを読み取ります。
- **サイム**は、ニュースピークの狙いを誰よりも理解し、誰よりも率直に語る同僚です。ウィンストンは、彼がいずれ蒸発させられるだろうと予感しています。
- **パーソンズ**は、党が求める「考えない党員」そのものです。
- **チャリントン**の店は、党の手が届かない「革命前」の名残に触れられる、数少ない場所です。

::: tip ウィンストンの予感 — 第1部 第5章
> One of these days, thought Winston with sudden deep conviction, Syme will be vaporized. He is too intelligent.

いつの日か ── ウィンストンは突然、深い確信とともに思った ── サイムは蒸発させられるだろう。頭が良すぎるのだ。
:::

ビッグ・ブラザーとエマニュエル・ゴールドスタインは、物語に直接は姿を現しません。ポスターやスクリーンの中にだけいる二人は、それぞれ「愛すべき指導者」と「憎むべき敵」という役割を、国民の感情の受け皿として担っています。

<style scoped>
.people {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
  margin: 16px 0 24px;
}
.person {
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.person p {
  margin: 0;
}
.name {
  font-weight: 600;
}
.original {
  font-size: 12px;
  font-style: italic;
  color: var(--vp-c-text-3);
}
.desc {
  margin-top: 8px !important;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
</style>
