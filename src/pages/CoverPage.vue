<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import PlaceholderText from '@/components/PlaceholderText.vue'

useHead({
  title: '',
  meta: [{ name: 'description', content: 'Nem0Lee 的个人博客与数字花园。记录网络安全、技术研究与持续学习。' }],
})

const router = useRouter()
const lemonEl = ref<HTMLAnchorElement | null>(null)
const coverEl = ref<HTMLElement | null>(null)
const flying = ref(false)

const LEMON_RATIO = 405 / 483

function computeTarget() {
  const mobile = window.innerWidth <= 800
  const headerH = mobile ? 70 : 82
  const innerW = mobile ? window.innerWidth - 32 : Math.min(1360, window.innerWidth - 64)
  const innerLeft = (window.innerWidth - innerW) / 2
  const width = mobile ? 30 : 36
  return { left: innerLeft, top: (headerH - width * LEMON_RATIO) / 2, width }
}

function enter(event: MouseEvent) {
  if (flying.value) return
  const anchor = lemonEl.value
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !anchor) {
    void router.push('/blog')
    return
  }
  event.preventDefault()
  flying.value = true

  const rect = anchor.getBoundingClientRect()
  const target = computeTarget()

  const flyer = document.createElement('div')
  flyer.className = 'lemon-flyer'
  flyer.setAttribute('aria-hidden', 'true')
  const img = document.createElement('img')
  img.src = '/images/lemon.png'
  img.alt = ''
  flyer.appendChild(img)
  Object.assign(flyer.style, {
    position: 'fixed',
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    zIndex: '300',
    pointerEvents: 'none',
    transition: 'transform 620ms cubic-bezier(.22,.61,.36,1)',
  })
  document.body.appendChild(flyer)

  coverEl.value?.classList.add('is-leaving')
  requestAnimationFrame(() => {
    const scale = target.width / rect.width
    const dx = target.left - rect.left
    const dy = target.top - rect.top
    flyer.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
  })

  window.setTimeout(() => { void router.push('/blog') }, 540)
  window.setTimeout(() => { flyer.remove(); flying.value = false }, 900)
}
</script>

<template>
  <main class="cover-page lemon-cover" :class="{ flying }">
    <div class="lemon-dots" aria-hidden="true"></div>

    <header class="cover-header lemon-header">
      <RouterLink to="/" class="cover-logo lemon-logo">nemo<span>.</span></RouterLink>
      <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="cover-github">
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </header>

    <section class="cover-content lemon-content">
      <div class="lemon-copy">
        <p class="cover-eyebrow lemon-eyebrow"><span></span> NEMO · LEMON NOTES</p>
        <h1>NEMO<span>.</span></h1>
        <p class="lemon-subtitle">你好，我是 Nem0Lee。</p>
        <p class="cover-description"><PlaceholderText text="一两句话写清楚这个博客是干什么的" /></p>
      </div>

      <div class="lemon-visual">
        <a ref="lemonEl" class="lemon-trigger" href="/blog" aria-label="进入博客" @click="enter">
          <img class="lemon-photo" src="/images/lemon.png" alt="" />
        </a>
      </div>
    </section>

    <footer class="cover-footer lemon-footer">
      <span>EST. 2026</span>
      <span>KEEP IT SIMPLE</span>
    </footer>
  </main>
</template>
