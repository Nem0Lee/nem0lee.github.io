<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { formatDate, getNote, getPost, notes, posts, readingLabel } from '@/lib/content'
import type { ContentKind } from '@/types/content'

const props = defineProps<{ kind: ContentKind }>()
const route = useRoute()
const progress = ref(0)
const copied = ref(false)
const entry = computed(() => props.kind === 'post' ? getPost(String(route.params.slug)) : getNote(String(route.params.slug)))
const collection = computed(() => props.kind === 'post' ? posts : notes)
const currentIndex = computed(() => collection.value.findIndex((item) => item.path === entry.value?.path))
const previous = computed(() => currentIndex.value >= 0 ? collection.value[currentIndex.value + 1] : undefined)
const next = computed(() => currentIndex.value > 0 ? collection.value[currentIndex.value - 1] : undefined)
const backPath = computed(() => props.kind === 'post' ? '/articles' : '/notes')

useHead(() => ({
  title: entry.value?.title ?? '内容未找到',
  meta: [
    { name: 'description', content: entry.value?.description ?? '这篇内容不存在或已被移动。' },
    { property: 'og:type', content: 'article' },
  ],
}))

function updateProgress() {
  const article = document.querySelector('.article-body')
  if (!article) return
  const rect = article.getBoundingClientRect()
  const total = Math.max(1, rect.height - window.innerHeight + 200)
  progress.value = Math.min(100, Math.max(0, ((200 - rect.top) / total) * 100))
}

async function enhanceCodeBlocks() {
  await nextTick()
  document.querySelectorAll<HTMLElement>('.article-body pre').forEach((pre) => {
    if (pre.querySelector('.copy-code')) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-code'
    button.textContent = '复制'
    button.setAttribute('aria-label', '复制代码')
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? '')
      button.textContent = '已复制'
      window.setTimeout(() => { button.textContent = '复制' }, 1600)
    })
    pre.appendChild(button)
  })
}

async function copyLink() {
  await navigator.clipboard.writeText(window.location.href)
  copied.value = true
  window.setTimeout(() => { copied.value = false }, 1600)
}

watch(entry, enhanceCodeBlocks)
onMounted(() => {
  enhanceCodeBlocks()
  window.addEventListener('scroll', updateProgress, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', updateProgress))
</script>

<template>
  <main id="main-content" class="page-main detail-page">
    <div class="reading-progress" :style="{ transform: `scaleX(${progress / 100})` }"></div>
    <template v-if="entry">
      <article>
        <header class="article-hero container-narrow">
          <RouterLink :to="backPath" class="back-link">← 返回{{ kind === 'post' ? '文章列表' : '笔记花园' }}</RouterLink>
          <div class="article-hero-meta">
            <span>{{ entry.category }}</span>
            <span v-if="entry.series">{{ entry.series }}</span>
          </div>
          <h1>{{ entry.title }}</h1>
          <p class="article-deck">{{ entry.description }}</p>
          <div class="article-byline">
            <div class="author-monogram">N0</div>
            <div><strong>Nem0Lee</strong><span>作者</span></div>
            <div class="byline-separator"></div>
            <div><time :datetime="entry.date">{{ formatDate(entry.date) }}</time><span>{{ readingLabel(entry) }}</span></div>
            <button type="button" class="share-button" @click="copyLink">{{ copied ? '链接已复制' : '分享本文 ↗' }}</button>
          </div>
        </header>

        <div class="article-layout container">
          <aside class="article-toc">
            <div v-if="entry.headings.length">
              <span class="aside-label">ON THIS PAGE</span>
              <nav aria-label="本文目录">
                <a v-for="heading in entry.headings" :key="heading.id" :href="`#${encodeURIComponent(heading.id)}`" :class="{ nested: heading.level === 3 }">{{ heading.text }}</a>
              </nav>
            </div>
            <div class="toc-note">
              <span class="aside-label">LAST UPDATED</span>
              <time :datetime="entry.updated || entry.date">{{ formatDate(entry.updated || entry.date) }}</time>
            </div>
          </aside>

          <div class="article-content">
            <div class="article-body" v-html="entry.html"></div>
            <footer class="article-end">
              <span>END.</span>
              <p>感谢阅读。如果文中的观点可以进一步讨论，欢迎通过 GitHub 与我交流。</p>
              <div class="tag-list">
                <RouterLink v-for="tag in entry.tags" :key="tag" :to="`/articles?tag=${encodeURIComponent(tag)}`"># {{ tag }}</RouterLink>
              </div>
            </footer>
          </div>
        </div>
      </article>

      <nav class="article-pagination container-narrow" aria-label="相邻内容">
        <RouterLink v-if="previous" :to="previous.path" class="pagination-item previous">
          <span>← 较早一篇</span><strong>{{ previous.title }}</strong>
        </RouterLink>
        <span v-else></span>
        <RouterLink v-if="next" :to="next.path" class="pagination-item next">
          <span>较新一篇 →</span><strong>{{ next.title }}</strong>
        </RouterLink>
      </nav>
    </template>

    <section v-else class="not-found container-narrow">
      <p class="eyebrow">404 / LOST IN THE GARDEN</p>
      <h1>这篇内容暂时不在这里。</h1>
      <p>它可能仍是草稿、已经移动，或者链接输入有误。</p>
      <RouterLink :to="backPath" class="primary-button">返回内容列表 →</RouterLink>
    </section>
  </main>
</template>
