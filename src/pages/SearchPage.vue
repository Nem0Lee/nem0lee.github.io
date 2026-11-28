<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { allContent } from '@/lib/content'
import type { SearchItem } from '@/types/content'

const route = useRoute()
const router = useRouter()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const submittedQuery = ref('')
const results = ref<SearchItem[]>([])
const loading = ref(false)
const searched = ref(false)
const input = ref<HTMLInputElement>()
let searchTimer: ReturnType<typeof setTimeout> | undefined
let pagefindReady = false

const resultLabel = computed(() => `找到 ${results.value.length} 条与“${submittedQuery.value}”相关的内容`)

async function initPagefind() {
  if (pagefindReady || !import.meta.env.PROD) return
  try {
    const script = document.createElement('script')
    script.src = '/pagefind/pagefind.js'
    script.async = true
    script.onload = async () => {
      await window.pagefind?.init()
      pagefindReady = true
    }
    document.head.appendChild(script)
  } catch (_) {
    pagefindReady = false
  }
}

function localSearch(keyword: string) {
  const lower = keyword.toLowerCase()
  return allContent.filter((entry) => `${entry.title} ${entry.description} ${entry.text} ${entry.tags.join(' ')}`.toLowerCase().includes(lower)).map((entry) => {
    const index = entry.text.toLowerCase().indexOf(lower)
    const start = Math.max(0, index - 45)
    const excerpt = index >= 0 ? `${start > 0 ? '…' : ''}${entry.text.slice(start, start + 150)}…` : entry.description
    return { title: entry.title, url: entry.path, excerpt, kind: entry.kind }
  })
}

async function performSearch() {
  const keyword = query.value.trim()
  if (!keyword) {
    results.value = []
    searched.value = false
    return
  }
  loading.value = true
  searched.value = true
  submittedQuery.value = keyword
  await router.replace({ query: { q: keyword } })
  await initPagefind()
  if (pagefindReady && window.pagefind) {
    const response = await window.pagefind.search(keyword)
    const indexedResults = await Promise.all(response.results.slice(0, 30).map(async (result) => {
      const data = await result.data()
      return { title: data.meta.title ?? data.url, url: data.url, excerpt: data.excerpt.replace(/<[^>]*>/g, '') }
    }))
    results.value = indexedResults.length ? indexedResults : localSearch(keyword)
  } else {
    results.value = localSearch(keyword)
  }
  loading.value = false
}

function onInput() {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(performSearch, 280)
}

function onShortcut(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    input.value?.focus()
  }
}

watch(() => route.query.q, (value) => {
  if (typeof value === 'string' && value !== query.value) {
    query.value = value
    performSearch()
  }
})
onMounted(async () => {
  await nextTick()
  input.value?.focus()
  window.addEventListener('keydown', onShortcut)
  if (query.value) performSearch()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onShortcut)
  if (searchTimer) clearTimeout(searchTimer)
})
useHead({ title: '站内搜索' })
</script>

<template>
  <main id="main-content" class="page-main search-page container-narrow">
    <header>
      <p class="eyebrow"><span>SEARCH</span> FIND YOUR NEXT IDEA</p>
      <h1>寻找一些<span class="title-dot">…</span></h1>
      <p>搜索全部文章、笔记、标题与正文内容。</p>
    </header>
    <label class="search-input-large">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
      <input ref="input" v-model="query" type="search" placeholder="输入关键词，例如：Redis、Dirty COW、Agent" aria-label="搜索全部内容" @input="onInput" @keydown.enter="performSearch" />
      <kbd>Ctrl K</kbd>
    </label>
    <div class="search-suggestions">
      <span>试试：</span>
      <button v-for="keyword in ['网络安全', 'Dirty COW', 'Vue', 'Agent']" :key="keyword" type="button" @click="query = keyword; performSearch()">{{ keyword }}</button>
    </div>

    <section class="search-results" aria-live="polite">
      <div v-if="loading" class="search-status"><i></i>正在检索内容…</div>
      <template v-else-if="searched">
        <p class="results-heading">{{ resultLabel }}</p>
        <div v-if="results.length">
          <RouterLink v-for="result in results" :key="result.url" :to="result.url" class="search-result">
            <span>{{ result.kind === 'note' ? '笔记' : result.kind === 'post' ? '文章' : '内容' }}</span>
            <h2>{{ result.title }}</h2>
            <p>{{ result.excerpt }}</p>
            <strong>继续阅读 →</strong>
          </RouterLink>
        </div>
        <div v-else class="empty-state"><span>0 RESULTS</span><h2>没有找到相关内容</h2><p>尝试缩短关键词或换一个搜索方向。</p></div>
      </template>
      <div v-else class="search-placeholder"><span>⌘</span><p>输入关键词开始探索这座数字花园。</p><small>生产环境使用 Pagefind 全文索引；开发环境使用本地内容检索。</small></div>
    </section>
  </main>
</template>
