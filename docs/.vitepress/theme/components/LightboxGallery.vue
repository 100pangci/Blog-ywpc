<script setup lang="ts">
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'
import { useI18n } from '../composables/useI18n'

// ========== 类型与属性 ==========
interface GalleryItem {
  src: string
  title: string
  desc: string
  alt?: string
}

const props = defineProps<{ items: readonly GalleryItem[] }>()
const { t } = useI18n()

// ========== 状态 ==========
const dialog = ref<HTMLDialogElement>()
const isOpen = ref(false)
const activeIndex = ref(0)
const current = computed(() => props.items[activeIndex.value])

// 轮播动画
const prevIndex = ref(-1)
const direction = ref(1)
const isTransitioning = ref(false)

// 缩放与拖拽
const zoom = ref(1)
const panX = ref(0)
const panY = ref(0)
const isZoomed = computed(() => zoom.value > 1)
const isPanning = ref(false)
let panStartX = 0
let panStartY = 0
let panOriginX = 0
let panOriginY = 0
let panMoved = false

// 触摸滑动
let touchStartX = 0
let touchStartY = 0
let touchMoveX = 0
let touchMoveY = 0
let isSwiping = false
const touchOffset = ref(0)
const SWIPE_THRESHOLD = 50

// ========== 计算属性 ==========
const hasPrev = computed(() => activeIndex.value > 0)
const hasNext = computed(() => activeIndex.value < props.items.length - 1)

const imgStyle = computed(() => {
  if (isTransitioning.value) return {}
  return {
    transform: `translate(${panX.value + touchOffset.value}px, ${panY.value}px) scale(${zoom.value})`,
    cursor: isZoomed.value ? (isPanning.value ? 'grabbing' : 'grab') : 'zoom-in',
  }
})

// ========== 打开 / 关闭 ==========
async function open(index: number) {
  if (!props.items[index] || isOpen.value) return
  activeIndex.value = index
  resetZoom()
  isOpen.value = true
  await nextTick()
  if (!dialog.value) return close()
  dialog.value.showModal()
  preloadAdjacent(index)
}

function close() {
  dialog.value?.close()
  isOpen.value = false
  onTransitionEnd()
}

// ========== 轮播切换 ==========
function slideTo(newIndex: number, dir: number) {
  if (isTransitioning.value || !isOpen.value) return
  if (newIndex < 0 || newIndex >= props.items.length) return

  resetZoom()
  prevIndex.value = activeIndex.value
  direction.value = dir
  isTransitioning.value = true
  activeIndex.value = newIndex
  preloadAdjacent(newIndex)
}

function onTransitionEnd() {
  prevIndex.value = -1
  isTransitioning.value = false
}

function prev() {
  slideTo(activeIndex.value - 1, -1)
}

function next() {
  slideTo(activeIndex.value + 1, 1)
}

// ========== 缩放与平移 ==========
function resetZoom() {
  zoom.value = 1
  panX.value = 0
  panY.value = 0
  isPanning.value = false
  panMoved = false
  cancelSwipe()
}

function onWheel(e: WheelEvent) {
  if (!isOpen.value) return
  const delta = e.deltaY > 0 ? -0.1 : 0.1
  zoom.value = Math.max(0.5, Math.min(5, Math.round((zoom.value + delta) * 10) / 10))
  if (!isZoomed.value) panX.value = panY.value = 0
}

function onImageClick() {
  if (isSwiping || panMoved || isTransitioning.value) return
  if (isZoomed.value) {
    resetZoom()
  } else {
    zoom.value = 2
  }
}

function onPointerDown(e: PointerEvent) {
  panMoved = false
  if (!isZoomed.value || !e.isPrimary || e.button !== 0) return
  isPanning.value = true
  panStartX = e.clientX
  panStartY = e.clientY
  panOriginX = panX.value
  panOriginY = panY.value
  const el = e.currentTarget as HTMLElement
  el.setPointerCapture(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!isPanning.value || !e.isPrimary) return
  const dx = e.clientX - panStartX
  const dy = e.clientY - panStartY
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) panMoved = true
  const image = e.currentTarget as HTMLImageElement
  const limitX = image.clientWidth * (zoom.value - 1) / 2
  const limitY = image.clientHeight * (zoom.value - 1) / 2
  panX.value = Math.max(-limitX, Math.min(limitX, panOriginX + dx))
  panY.value = Math.max(-limitY, Math.min(limitY, panOriginY + dy))
}

function onPointerUp() {
  isPanning.value = false
}

// ========== 触摸滑动 ==========
function onTouchStart(e: TouchEvent) {
  if (!isOpen.value || isZoomed.value || isTransitioning.value) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchMoveX = 0
  touchMoveY = 0
  isSwiping = false
}

function onTouchMove(e: TouchEvent) {
  if (!isOpen.value || isZoomed.value || isTransitioning.value) return

  touchMoveX = e.touches[0].clientX - touchStartX
  touchMoveY = e.touches[0].clientY - touchStartY

  if (!isSwiping && Math.abs(touchMoveX) > Math.abs(touchMoveY) && Math.abs(touchMoveX) > 10) {
    isSwiping = true
  }

  if (isSwiping) {
    e.preventDefault()
    const atLeft = touchMoveX > 0 && !hasPrev.value
    const atRight = touchMoveX < 0 && !hasNext.value
    touchOffset.value = (atLeft || atRight) ? touchMoveX * 0.25 : touchMoveX
  }
}

function cancelSwipe() {
  touchOffset.value = 0
  isSwiping = false
}

function onTouchEnd() {
  if (isSwiping && Math.abs(touchOffset.value) > SWIPE_THRESHOLD) {
    if (touchOffset.value > 0) prev()
    else next()
  }
  cancelSwipe()
}

// ========== 图片预加载 ==========
const preloaded = new Set<string>()
function preloadAdjacent(index: number) {
  for (const i of [index - 1, index + 1]) {
    if (i >= 0 && i < props.items.length) {
      const src = props.items[i].src
      if (!preloaded.has(src)) {
        const img = new Image()
        img.src = src
        preloaded.add(src)
      }
    }
  }
}

onBeforeUnmount(close)
</script>

<template>
  <slot :open="open">
    <div class="gallery-grid">
      <button
        v-for="(item, index) in props.items"
        :key="index"
        type="button"
        class="gallery-item"
        aria-haspopup="dialog"
        @click="open(index)"
      >
        <span class="gallery-media">
          <img :src="item.src" :alt="item.alt || item.title" loading="lazy" />
          <span class="gallery-overlay"></span>
        </span>
        <span class="gallery-caption">
          <strong class="gallery-title">{{ item.title }}</strong>
          <span class="gallery-desc">{{ item.desc }}</span>
        </span>
      </button>
    </div>
  </slot>

  <Teleport to="body">
    <dialog
      v-if="isOpen && current"
      ref="dialog"
      class="lightbox-overlay"
      :aria-label="current.title"
      @cancel.prevent="close"
      @click.self="close"
      @keydown.left.prevent="prev"
      @keydown.right.prevent="next"
    >
      <button type="button" class="lightbox-close" autofocus @click="close" :aria-label="t('lightbox.close')">✕</button>

      <div class="lightbox-main">
        <div
          class="lightbox-stage"
          @click.self="close"
          @wheel.prevent="onWheel"
          @touchstart.passive="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onTouchEnd"
          @touchcancel="cancelSwipe"
        >
          <img
            v-if="props.items[prevIndex]"
            :src="props.items[prevIndex].src"
            alt=""
            class="lightbox-img lightbox-img--leaving"
            :class="direction > 0 ? 'slide-out-left' : 'slide-out-right'"
            draggable="false"
          />
          <img
            :key="activeIndex"
            :src="current.src"
            :alt="current.alt || current.title"
            class="lightbox-img lightbox-img--current"
            :class="{
              'slide-in-right': isTransitioning && direction > 0,
              'slide-in-left': isTransitioning && direction < 0,
              'is-dragging': isPanning,
            }"
            :style="imgStyle"
            @click="onImageClick"
            @animationend="onTransitionEnd"
            @pointerdown="onPointerDown"
            @pointermove="onPointerMove"
            @pointerup="onPointerUp"
            @pointercancel="onPointerUp"
            draggable="false"
          />
        </div>

        <div class="lightbox-controls">
          <button type="button" class="lightbox-nav lightbox-prev" :aria-disabled="!hasPrev" @click="prev" :aria-label="t('lightbox.prev')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span class="lightbox-counter">{{ activeIndex + 1 }} / {{ props.items.length }}</span>
          <span class="lightbox-zoom-label">{{ Math.round(zoom * 100) }}%</span>
          <button type="button" class="lightbox-zoom-btn" @click="resetZoom" :aria-disabled="zoom === 1">{{ t('lightbox.reset') }}</button>
          <button type="button" class="lightbox-nav lightbox-next" :aria-disabled="!hasNext" @click="next" :aria-label="t('lightbox.next')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18" /></svg>
          </button>
        </div>
      </div>

      <div class="lightbox-info" aria-live="polite">
        <strong>{{ current.title }}</strong>
        <span>{{ current.desc }}</span>
      </div>
    </dialog>
  </Teleport>
</template>
