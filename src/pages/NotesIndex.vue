<script setup lang="ts">
import { computed, ref } from 'vue'
import { useHead } from '@unhead/vue'
import NoteCard from '@/components/NoteCard.vue'
import { notes } from '@/lib/content'

const selectedCategory = ref('全部')
const query = ref('')
const categories = computed(() => ['全部', ...new Set(notes.map((note) => note.category))])
const filteredNotes = computed(() => notes.filter((note) => {
  const matchesCategory = selectedCategory.value === '全部' || note.category === selectedCategory.value
  const keyword = query.value.trim().toLowerCase()
  const matchesKeyword = !keyword || `${note.title} ${note.description} ${note.tags.join(' ')}`.toLowerCase().includes(keyword)
  return matchesCategory && matchesKeyword
}))

useHead({ title: '学习笔记' })
</script>

<template>
  <main id="main-content" class="page-main notes-page">
    <div class="container">
      <header class="notes-hero">
        <div>
          <p class="eyebrow"><span>NOTES</span> A DIGITAL GARDEN</p>
          <h1>知识不是收藏，<br />而是<em>持续生长。</em></h1>
        </div>
        <div class="notes-intro">
          <p>这里保留学习过程中的问题、实验与阶段性理解。内容可能随新的认知不断修订。</p>
          <div><span>{{ notes.length }} 篇笔记</span><span>{{ categories.length - 1 }} 个主题</span></div>
        </div>
      </header>

      <section class="notes-controls">
        <div class="category-tabs" role="group" aria-label="笔记分类">
          <button v-for="category in categories" :key="category" type="button" :class="{ active: selectedCategory === category }" @click="selectedCategory = category">
            {{ category }} <span>{{ category === '全部' ? notes.length : notes.filter((note) => note.category === category).length }}</span>
          </button>
        </div>
        <label class="filter-search compact">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
          <input v-model="query" type="search" placeholder="搜索笔记…" aria-label="筛选笔记" />
        </label>
      </section>

      <section v-if="filteredNotes.length" class="notes-grid notes-index-grid">
        <NoteCard v-for="entry in filteredNotes" :key="entry.path" :entry="entry" />
      </section>
      <div v-else class="empty-state">
        <span>0 RESULTS</span><h2>这个分支暂时还没有内容</h2><p>换一个分类或关键词试试。</p>
      </div>
    </div>
  </main>
</template>
