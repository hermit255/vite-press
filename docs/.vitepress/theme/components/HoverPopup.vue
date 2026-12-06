<script setup lang="ts">
/**
 * 本文（.vp-doc）の上にホバー・フォーカスしたとき、ポップアップを 1 つだけ表示する。
 *   - 用語（.term[data-term]）    → 表示中のページのスコープの用語辞書の表記・読み・説明・関係（分類・原語があれば添える）
 *   - サイト内リンク（a[href]）   → リンク先ページ（#見出し付きならその節）のタイトルと冒頭文
 * イベントは document でまとめて受けるので、ページごとの準備は要らない。
 */
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { relationsOf, termsFor } from '../../terms'
import { data as previews } from '../pagePreviews.data'
import { normalizePagePath } from '../previewPath'

type Content =
  | {
      kind: 'term'
      label: string
      reading: string
      description: string
      category?: string
      original?: string
      relations: ReturnType<typeof relationsOf>
    }
  | { kind: 'link'; page: string; section?: string; excerpt: string }

const SHOW_DELAY = 300
const HIDE_DELAY = 150
const GAP = 8
const POPUP_ID = 'hover-popup'

const { site, page: currentPage } = useData()
const route = useRoute()

const content = ref<Content | null>(null)
const pos = ref({ top: 0, left: 0 })
const placement = ref<'below' | 'above'>('below')
const popupEl = ref<HTMLElement | null>(null)

let target: HTMLElement | null = null
let showTimer: number | undefined
let hideTimer: number | undefined

/** 読みは漢字を含む表記のときだけ出す（カタカナ語の読みは表記の繰り返しになるため） */
function hasKanji(s: string) {
  return /\p{Script=Han}/u.test(s)
}

function findTarget(el: EventTarget | null): HTMLElement | null {
  if (!(el instanceof Element)) return null
  const found = el.closest<HTMLElement>('.vp-doc .term[data-term], .vp-doc a[href]')
  if (!found || found.classList.contains('header-anchor')) return null
  return found
}

function resolve(el: HTMLElement): Content | null {
  if (el.matches('.term')) {
    const dict = termsFor(currentPage.value.relativePath)
    const term = dict[el.dataset.term ?? '']
    return term
      ? {
          kind: 'term',
          label: term.label,
          reading: term.reading,
          description: term.description,
          category: term.category,
          original: term.original,
          relations: relationsOf(term, dict)
        }
      : null
  }

  const url = new URL((el as HTMLAnchorElement).href, location.href)
  if (url.origin !== location.origin) return null

  const base = site.value.base
  let path = url.pathname
  if (path.startsWith(base)) path = '/' + path.slice(base.length)
  path = normalizePagePath(path)

  const page = previews[path]
  if (!page) return null

  const hash = decodeURIComponent(url.hash.slice(1))
  const isSamePage = path === normalizePagePath(route.path.replace(base, '/'))
  if (hash) {
    const section = page.sections[hash]
    if (!section) return null
    return { kind: 'link', page: page.title, section: section.title, excerpt: section.excerpt }
  }
  if (isSamePage || !page.excerpt) return null
  return { kind: 'link', page: page.title, excerpt: page.excerpt }
}

function show(el: HTMLElement) {
  clearTimeout(hideTimer)
  if (el === target && content.value) return
  clearTimeout(showTimer)
  showTimer = window.setTimeout(async () => {
    const next = resolve(el)
    if (!next) return
    detach()
    target = el
    target.setAttribute('aria-describedby', POPUP_ID)
    content.value = next
    await nextTick()
    place()
  }, SHOW_DELAY)
}

function scheduleHide() {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  hideTimer = window.setTimeout(hide, HIDE_DELAY)
}

function hide() {
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  detach()
  content.value = null
}

function detach() {
  target?.removeAttribute('aria-describedby')
  target = null
}

/** 対象の下に出す。下に収まらなければ上に出す。左右は画面内に収める */
function place() {
  if (!target || !popupEl.value) return
  const r = target.getBoundingClientRect()
  const { offsetWidth: w, offsetHeight: h } = popupEl.value
  const vw = document.documentElement.clientWidth
  const fitsBelow = r.bottom + GAP + h <= window.innerHeight || r.top - GAP - h < 0
  placement.value = fitsBelow ? 'below' : 'above'
  pos.value = {
    top: fitsBelow ? r.bottom + GAP : r.top - GAP - h,
    left: Math.min(Math.max(GAP, r.left), vw - w - GAP)
  }
}

// ---- イベント（マウスはホバー、キーボード・タッチはフォーカスで開く） ----
function onPointerOver(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  if (popupEl.value?.contains(e.target as Node)) return clearTimeout(hideTimer)
  const el = findTarget(e.target)
  if (el) show(el)
}
function onPointerOut(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const from = findTarget(e.target) ?? (popupEl.value?.contains(e.target as Node) ? popupEl.value : null)
  if (!from) return
  // 同じ要素の内側での移動や、対象 ⇄ ポップアップ間の移動では閉じない
  const to = e.relatedTarget as Node | null
  if (to && (from.contains(to) || popupEl.value?.contains(to) || (target && target.contains(to)))) return
  scheduleHide()
}
function onFocusIn(e: FocusEvent) {
  const el = findTarget(e.target)
  if (el) show(el)
}
function onFocusOut(e: FocusEvent) {
  if (findTarget(e.target)) scheduleHide()
}
function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') hide()
}

onMounted(() => {
  document.addEventListener('pointerover', onPointerOver)
  document.addEventListener('pointerout', onPointerOut)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', hide, { passive: true })
  window.addEventListener('resize', hide)
})
onBeforeUnmount(() => {
  hide()
  document.removeEventListener('pointerover', onPointerOver)
  document.removeEventListener('pointerout', onPointerOut)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', hide)
  window.removeEventListener('resize', hide)
})
watch(() => route.path, hide)
</script>

<template>
  <div
    v-if="content"
    :id="POPUP_ID"
    ref="popupEl"
    class="hover-popup"
    :class="[`is-${content.kind}`, `is-${placement}`]"
    role="tooltip"
    :style="{ top: `${pos.top}px`, left: `${pos.left}px` }"
  >
    <template v-if="content.kind === 'term'">
      <p class="title">
        <span v-if="content.category" class="category">{{ content.category }}</span>
        {{ content.label }}<span v-if="content.reading && hasKanji(content.label)" class="reading">（{{ content.reading }}）</span>
      </p>
      <p v-if="content.original" class="original">{{ content.original }}</p>
      <p v-if="content.description" class="body">{{ content.description }}</p>
      <dl v-if="content.relations.length" class="relations">
        <template v-for="rel in content.relations" :key="rel.key">
          <dt>{{ rel.label }}</dt>
          <dd>
            <template v-for="(r, i) in rel.refs" :key="i">
              <template v-if="i > 0">、</template>
              <span :class="{ 'is-term': r.key, 'is-avoid': rel.key === 'avoid' }">{{ r.label }}</span>
            </template>
          </dd>
        </template>
      </dl>
    </template>
    <template v-else>
      <p class="title">
        {{ content.page }}<template v-if="content.section"><span class="sep">›</span>{{ content.section }}</template>
      </p>
      <p v-if="content.excerpt" class="body">{{ content.excerpt }}</p>
    </template>
  </div>
</template>

<style scoped>
.hover-popup {
  position: fixed;
  z-index: 100;
  max-width: min(360px, calc(100vw - 16px));
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-c-text-1);
  animation: hover-popup-in 0.12s ease-out;
}
.hover-popup.is-above {
  animation-name: hover-popup-in-above;
}
.title {
  margin: 0;
  font-weight: 600;
}
.category {
  display: inline-block;
  margin-right: 6px;
  padding: 0 6px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  font-size: 11px;
  font-weight: 500;
  vertical-align: 1px;
  color: var(--vp-c-text-2);
}
.original {
  margin: 0;
  font-size: 12px;
  font-style: italic;
  color: var(--vp-c-text-3);
}
.reading,
.sep {
  font-weight: 400;
  color: var(--vp-c-text-2);
}
.sep {
  margin: 0 0.4em;
}
.body {
  margin: 4px 0 0;
  color: var(--vp-c-text-2);
}
.is-link {
  border-top: 3px solid var(--vp-c-brand-1);
}
/* 用語の関係（上位語・下位語など）。種類を小さなラベルにして、相手の語を並べる */
.relations {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 8px;
  margin: 8px 0 0;
  padding-top: 8px;
  border-top: 1px solid var(--vp-c-divider);
}
.relations dt {
  padding: 0 0.4em;
  border-radius: 4px;
  font-size: 0.85em;
  line-height: 1.9;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  background: var(--vp-c-default-soft);
  justify-self: start;
}
.relations dd {
  margin: 0;
}
/* 辞書に登録された用語は強調、使わない表記は打ち消し線 */
.relations .is-term {
  font-weight: 600;
}
.relations .is-avoid {
  color: var(--vp-c-text-3);
  text-decoration: line-through;
}
@keyframes hover-popup-in {
  from { opacity: 0; transform: translateY(-4px); }
}
@keyframes hover-popup-in-above {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .hover-popup { animation: none; }
}
</style>
