<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { posts } from '@/lib/content'

const route = useRoute()
const router = useRouter()
const query = ref('')
const selectedCategory = ref('全部')
const selectedTag = ref('')
const selectedYear = ref('全部')
const categories = ['全部', ...new Set(posts.map((post) => post.category))]
const years = ['全部', ...new Set(posts.map((post) => post.date.slice(0, 4)))]
const tags = [...new Set(posts.flatMap((post) => post.tags))]

const filteredPosts = computed(() => posts.filter((post) => {
  const keyword = query.value.trim().toLowerCase()
  const matchesKeyword = !keyword || `${post.title} ${post.description} ${post.tags.join(' ')}`.toLowerCase().includes(keyword)
  const matchesCategory = selectedCategory.value === '全部' || post.category === selectedCategory.value
  const matchesTag = !selectedTag.value || post.tags.includes(selectedTag.value)
  const matchesYear = selectedYear.value === '全部' || post.date.startsWith(selectedYear.value)
  return matchesKeyword && matchesCategory && matchesTag && matchesYear
}))

function syncQuery() {
  selectedTag.value = typeof route.query.tag === 'string' ? route.query.tag : ''
  selectedCategory.value = typeof route.query.category === 'string' ? route.query.category : '全部'
}

function selectTag(tag: string) {
  selectedTag.value = selectedTag.value === tag ? '' : tag
  router.replace({ query: { ...route.query, tag: selectedTag.value || undefined } })
}

function clearFilters() {
  query.value = ''
  selectedCategory.value = '全部'
  selectedTag.value = ''
  selectedYear.value = '全部'
  router.replace({ query: {} })
}

watch(() => route.query, syncQuery, { immediate: true })
useHead({ title: '全部文章' })
</script>

<template>
  <main id="main-content" class="page-main container listing-page">
    <header class="listing-hero">
      <p class="eyebrow"><span>ARTICLES</span> LONG-FORM WRITING</p>
      <h1>文章<span class="title-dot">.</span></h1>
      <p>相对完整的思考、实践与复盘。每一篇都从一个真实问题开始。</p>
      <div class="listing-stats"><strong>{{ posts.length }}</strong><span>篇文章<br />持续更新中</span></div>
    </header>

    <section class="filter-panel" aria-label="文章筛选">
      <label class="filter-search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input v-model="query" type="search" placeholder="搜索标题、摘要或标签…" aria-label="筛选文章" />
      </label>
      <div class="category-tabs" role="group" aria-label="按分类筛选">
        <button v-for="category in categories" :key="category" type="button" :class="{ active: selectedCategory === category }" @click="selectedCategory = category">
          {{ category }}
        </button>
      </div>
      <div class="tag-filter">
        <div class="tag-list">
          <button v-for="tag in tags" :key="tag" type="button" :class="{ active: selectedTag === tag }" @click="selectTag(tag)"># {{ tag }}</button>
        </div>
        <select v-model="selectedYear" aria-label="按年份筛选">
          <option v-for="year in years" :key="year" :value="year">{{ year === '全部' ? '全部年份' : `${year} 年` }}</option>
        </select>
      </div>
    </section>

    <div class="results-heading">
      <span>显示 {{ filteredPosts.length }} 篇文章</span>
      <button v-if="query || selectedCategory !== '全部' || selectedTag || selectedYear !== '全部'" type="button" @click="clearFilters">清除筛选</button>
    </div>

    <section v-if="filteredPosts.length" class="article-list">
      <ArticleCard v-for="(entry, index) in filteredPosts" :key="entry.path" :entry="entry" :index="index" />
    </section>
    <div v-else class="empty-state">
      <span>0 RESULTS</span>
      <h2>没有找到匹配的文章</h2>
      <p>尝试更换关键词，或者清除当前筛选条件。</p>
      <button class="outline-button" type="button" @click="clearFilters">清除筛选</button>
    </div>
  </main>
</template>
