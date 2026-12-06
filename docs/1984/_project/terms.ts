// 1984 スコープの用語辞書（プロジェクト「1984」＝ /1984/ 配下のページだけで使う）
//
// ジョージ・オーウェル『一九八四年』の世界観を構成する用語と登場人物。
// 説明は未読の人向けに、物語の結末に触れない範囲で書く。
// 用語集ページ（/1984/glossary）と登場人物ページ（/1984/characters）はこのファイルから自動生成される。
//
// プロジェクトの _project/terms.ts なので、スコープ名はディレクトリ名（1984）になり、
// /1984/ 配下のページで global スコープの後に統合される。用語集・登場人物のページは、このファイルを直接 import して使う。

import type { Term } from '../../.vitepress/terms/types'

/** 用語集での分類の並び順 */
export const categories1984 = ['人物', '国家・組織', '場所', '思想・言葉', '暮らし'] as const

export const terms1984 = {
  // ---- 人物 ----
  bigBrother: {
    label: 'ビッグ・ブラザー',
    reading: 'びっぐぶらざー',
    original: 'Big Brother',
    category: '人物',
    description:
      '党の最高指導者とされる人物。黒い口ひげの男の顔がポスター・硬貨・テレスクリーンにあふれ、「ビッグ・ブラザーがあなたを見ている」という標語とともに国民を見下ろしている。実在するのかどうかは、誰にも確かめようがない。'
  },
  winston: {
    label: 'ウィンストン・スミス',
    reading: 'うぃんすとんすみす',
    original: 'Winston Smith',
    category: '人物',
    description:
      '主人公。39 歳の党外郭の党員で、真理省の記録局で過去の新聞記事を党の都合に合わせて書き換えている。体制への疑いを胸の内に抱え、禁じられた日記をつけ始めるところから物語が動き出す。'
  },
  julia: {
    label: 'ジュリア',
    reading: 'じゅりあ',
    original: 'Julia',
    category: '人物',
    description:
      '創作局で小説執筆機の整備をする 26 歳の女性。青年反セックス連盟の赤い飾り帯を締めた模範的な党員に見えるが、裏では規則破りを楽しむ現実主義者。ウィンストンと密かな関係を結ぶ。'
  },
  obrien: {
    label: 'オブライエン',
    reading: 'おぶらいえん',
    original: "O'Brien",
    category: '人物',
    description:
      '党中枢に属する高官。知的で落ち着いた物腰から、ウィンストンは「この男も体制に疑問を抱いているのではないか」と直感し、特別な期待を寄せている。'
  },
  goldstein: {
    label: 'エマニュエル・ゴールドスタイン',
    reading: 'えまにゅえるごーるどすたいん',
    original: 'Emmanuel Goldstein',
    category: '人物',
    description:
      '「人民の敵」。かつては党の指導者の一人だったが、反革命に転じて姿を消したとされる。地下組織「兄弟同盟」の首領と言われ、二分間憎悪では毎日その顔がスクリーンに映し出され、罵声を浴びる。'
  },
  syme: {
    label: 'サイム',
    reading: 'さいむ',
    original: 'Syme',
    category: '人物',
    description:
      'ウィンストンの同僚で、ニュースピーク辞典第 11 版の編纂に携わる言語学者。言葉を削る仕事に心からの喜びを感じており、その狙いを少し率直に語りすぎる。'
  },
  parsons: {
    label: 'パーソンズ',
    reading: 'ぱーそんず',
    original: 'Parsons',
    category: '人物',
    description:
      'ウィンストンの隣人で真理省の同僚。愚直で熱心な党員で、憎悪週間の準備に走り回る。子どもたちはスパイ団に入り、大人の言動を見張ることに夢中になっている。'
  },
  charrington: {
    label: 'チャリントン',
    reading: 'ちゃりんとん',
    original: 'Mr. Charrington',
    category: '人物',
    description:
      'プロールの住む地区で古道具屋を営む穏やかな老人。革命前の品々を扱い、ウィンストンに古いガラスの文鎮や、店の二階の部屋を貸す。'
  },

  // ---- 国家・組織 ----
  party: {
    label: '党',
    reading: 'とう',
    original: 'the Party',
    category: '国家・組織',
    description:
      'オセアニアを支配する唯一の政党。思想イングソックを掲げ、国民の行動だけでなく、記録・言葉・記憶・思考までを管理する。党中枢と党外郭からなる。'
  },
  ingsoc: {
    label: 'イングソック',
    reading: 'いんぐそっく',
    original: 'Ingsoc',
    category: '国家・組織',
    description:
      '党の思想。English Socialism（イギリス社会主義）をニュースピークで縮めた語。二重思考・ニュースピーク・過去の可変性がその柱とされる。'
  },
  innerParty: {
    label: '党中枢',
    reading: 'とうちゅうすう',
    original: 'Inner Party',
    category: '国家・組織',
    description:
      '人口の 2% に満たない支配層。国家の方針を実際に決める。広い住居や本物のワインを手にし、テレスクリーンをしばらく切ることさえ許されている。'
  },
  outerParty: {
    label: '党外郭',
    reading: 'とうがいかく',
    original: 'Outer Party',
    category: '国家・組織',
    description:
      '人口の約 13%。各省の実務を担う党員たち。住まいにも職場にもテレスクリーンがあり、24 時間監視されている。ウィンストンはここに属する。'
  },
  proles: {
    label: 'プロール',
    reading: 'ぷろーる',
    original: 'proles',
    category: '国家・組織',
    description:
      '人口の約 85% を占める労働者階級（プロレタリアの略）。党は彼らを「動物と同じ」と見なしてほとんど監視せず、酒・賭け事・安い娯楽を与えて政治から遠ざけている。'
  },
  minitrue: {
    label: '真理省',
    reading: 'しんりしょう',
    original: 'Ministry of Truth（Minitrue）',
    category: '国家・組織',
    description:
      '報道・娯楽・教育・芸術を司る省。主な仕事は、過去の記録を現在の党の主張に合わせて書き換えること。白く輝く巨大なピラミッド型の建物の壁に、党の三つのスローガンが刻まれている。'
  },
  minipax: {
    label: '平和省',
    reading: 'へいわしょう',
    original: 'Ministry of Peace（Minipax）',
    category: '国家・組織',
    description: '戦争を司る省。'
  },
  miniluv: {
    label: '愛情省',
    reading: 'あいじょうしょう',
    original: 'Ministry of Love（Miniluv）',
    category: '国家・組織',
    description:
      '法と秩序を司る省。窓が一つもなく、鉄条網と機関銃に囲まれている。党員でさえ、用もなく近づこうとはしない。'
  },
  miniplenty: {
    label: '豊富省',
    reading: 'ほうふしょう',
    original: 'Ministry of Plenty（Miniplenty）',
    category: '国家・組織',
    description:
      '経済と配給を司る省。生産目標の「超過達成」を毎日発表するが、実際の暮らしは慢性的なもの不足にあえいでいる。'
  },
  thoughtPolice: {
    label: '思考警察',
    reading: 'しこうけいさつ',
    original: 'Thought Police',
    category: '国家・組織',
    description:
      '思考犯罪を取り締まる秘密警察。テレスクリーンや密告を通じて、行動だけでなく表情や寝言からも「正しくない考え」を探し出す。'
  },
  brotherhood: {
    label: '兄弟同盟',
    reading: 'きょうだいどうめい',
    original: 'the Brotherhood',
    category: '国家・組織',
    description:
      'ゴールドスタインが率いるとされる地下の抵抗組織。党を倒すために活動していると噂されるが、本当に存在するのかは誰にもわからない。'
  },
  spies: {
    label: 'スパイ団',
    reading: 'すぱいだん',
    original: 'the Spies',
    category: '国家・組織',
    description:
      '子どもたちの組織。行進や太鼓、党への忠誠の歌で子どもを熱狂させ、親を含む大人の異端を密告させる。党員の多くは自分の子どもを恐れている。'
  },
  antiSexLeague: {
    label: '青年反セックス連盟',
    reading: 'せいねんはんせっくすれんめい',
    original: 'Junior Anti-Sex League',
    category: '国家・組織',
    description:
      '純潔を掲げる党の青年組織。党は党員どうしの恋愛や快楽を、党への忠誠と競合するものとして警戒している。'
  },

  // ---- 場所 ----
  oceania: {
    label: 'オセアニア',
    reading: 'おせあにあ',
    original: 'Oceania',
    category: '場所',
    description:
      '物語の舞台となる超大国。南北アメリカ・イギリス・オーストラリア・アフリカ南部などからなり、党が支配する。ユーラシア・イースタシアのどちらかと、常に戦争をしている。'
  },
  eurasia: {
    label: 'ユーラシア',
    reading: 'ゆーらしあ',
    original: 'Eurasia',
    category: '場所',
    description: 'ヨーロッパ大陸からロシア・シベリアにまたがる超大国。オセアニアの敵、あるいは同盟国。'
  },
  eastasia: {
    label: 'イースタシア',
    reading: 'いーすたしあ',
    original: 'Eastasia',
    category: '場所',
    description: '中国・日本・朝鮮半島などからなる超大国。オセアニアの敵、あるいは同盟国。'
  },
  airstripOne: {
    label: 'エアストリップ・ワン',
    reading: 'えあすとりっぷわん',
    original: 'Airstrip One',
    category: '場所',
    description:
      'かつてイギリスと呼ばれた土地。現在はオセアニアの一州で、中心都市はロンドン。崩れかけた 19 世紀の家並みと、そびえ立つ省庁の建物が並ぶ。'
  },
  room101: {
    label: '101号室',
    reading: 'いちまるいちごうしつ',
    original: 'Room 101',
    category: '場所',
    description: '愛情省の中にある部屋。誰もが恐れているが、その中で何が待っているのかを知る者はいない。'
  },

  // ---- 思想・言葉 ----
  doublethink: {
    label: '二重思考',
    reading: 'にじゅうしこう',
    original: 'doublethink',
    category: '思想・言葉',
    description:
      '矛盾する二つの考えを同時に信じ、その両方を受け入れる心の技術。嘘だと知りながら心から信じ、信じたことを忘れたことさえ忘れる。'
  },
  newspeak: {
    label: 'ニュースピーク',
    reading: 'にゅーすぴーく',
    original: 'Newspeak',
    category: '思想・言葉',
    description:
      'オセアニアの公用語として作られている新しい言語。語彙を年ごとに減らし、異端の考えを「言い表す言葉がない」状態にすることを目的とする。'
  },
  oldspeak: {
    label: 'オールドスピーク',
    reading: 'おーるどすぴーく',
    original: 'Oldspeak',
    category: '思想・言葉',
    description: 'ニュースピークに置き換えられる前の、ふつうの英語のこと。'
  },
  thoughtcrime: {
    label: '思考犯罪',
    reading: 'しこうはんざい',
    original: 'thoughtcrime',
    category: '思想・言葉',
    description:
      '党に反する考えを抱くこと。それ自体が犯罪で、行動に移すかどうかは関係ない。思考警察に気づかれれば、いずれ必ず捕まる。'
  },
  crimestop: {
    label: '犯罪中止',
    reading: 'はんざいちゅうし',
    original: 'crimestop',
    category: '思想・言葉',
    description:
      '危険な考えに行き着く手前で、本能的に考えるのをやめる能力。都合の悪い論理を理解できず、退屈に感じるようにする「防御的な愚かさ」。'
  },
  duckspeak: {
    label: 'ダックスピーク',
    reading: 'だっくすぴーく',
    original: 'duckspeak',
    category: '思想・言葉',
    description:
      'アヒルのように、頭を使わずに喉から言葉を出すこと。敵に使えば悪口、党員に使えば褒め言葉になる。'
  },
  ownlife: {
    label: 'オウンライフ',
    reading: 'おうんらいふ',
    original: 'ownlife',
    category: '思想・言葉',
    description:
      '個人主義・ひとりを好むこと。ひとりで散歩するだけでも、わずかに危険な兆候と見なされる。'
  },
  unperson: {
    label: 'アンパーソン',
    reading: 'あんぱーそん',
    original: 'unperson',
    category: '思想・言葉',
    description:
      '「存在しない人」。蒸発させられた人は、記録からも名前が消され、最初から存在しなかったことになる。'
  },

  // ---- 暮らし ----
  telescreen: {
    label: 'テレスクリーン',
    reading: 'てれすくりーん',
    original: 'telescreen',
    category: '暮らし',
    description:
      '受信と送信を同時に行う壁の装置。党の放送を流し続けると同時に、部屋の音と姿を監視する。音量は下げられても、完全に消すことはできない。'
  },
  twoMinutesHate: {
    label: '二分間憎悪',
    reading: 'にふんかんぞうお',
    original: 'Two Minutes Hate',
    category: '暮らし',
    description:
      '毎日職場で行われる集会。スクリーンに映るゴールドスタインや敵国の兵士に向かって、全員が叫び、罵り、憎しみをぶつける。'
  },
  hateWeek: {
    label: '憎悪週間',
    reading: 'ぞうおしゅうかん',
    original: 'Hate Week',
    category: '暮らし',
    description: '年に一度、一週間にわたって行われる敵国への憎悪の祭典。行進・演説・ポスター・処刑の見物が続く。'
  },
  memoryHole: {
    label: '記憶穴',
    reading: 'きおくけつ',
    original: 'memory hole',
    category: '暮らし',
    description:
      '真理省の壁のあちこちにある細長い投入口。書き換え済みの記録の原本はここに捨てられ、温風に乗って地下の炉で焼かれる。'
  },
  vaporized: {
    label: '蒸発',
    reading: 'じょうはつ',
    original: 'vaporized',
    category: '暮らし',
    description:
      '逮捕された人の行方。裁判も報道もなく、ある夜を境にいなくなる。その人がいた記録はすべて消され、アンパーソンになる。'
  },
  victoryGin: {
    label: 'ヴィクトリー・ジン',
    reading: 'ゔぃくとりーじん',
    original: 'Victory Gin',
    category: '暮らし',
    description:
      '党から支給される安いジン。油のような匂いのする代物だが、党外郭の党員にとっては一日を乗り切るための数少ない慰め。ほかにヴィクトリー・タバコ、ヴィクトリー・マンションなどがある。'
  }
} satisfies Record<string, Term>

export default terms1984
