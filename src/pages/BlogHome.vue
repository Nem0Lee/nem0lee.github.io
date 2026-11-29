<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import ArticleCard from '@/components/ArticleCard.vue'
import NoteCard from '@/components/NoteCard.vue'
import PlaceholderText from '@/components/PlaceholderText.vue'
import { notes, posts } from '@/lib/content'

const recentPosts = computed(() => posts.slice(0, 3))
const recentNotes = computed(() => notes.slice(0, 3))

useHead({
  title: '博客首页',
  meta: [{ name: 'description', content: 'Nem0Lee 的小记、学习笔记与个人简历。' }],
})
</script>

<template>
  <main id="main-content" class="page-main simple-home">
    <section class="simple-home-hero container">
      <p class="eyebrow"><span>NEMO</span> NOTES AND IDEAS</p>
      <h1>你好，我是 Nemo。</h1>
      <p><PlaceholderText text="一句话介绍这个博客，比如主要记什么内容" /></p>
    </section>

    <section class="simple-home-grid container">
      <div class="simple-section">
        <div class="simple-section-heading">
          <h2>最新小记</h2>
          <RouterLink to="/articles">全部小记 →</RouterLink>
        </div>
        <ArticleCard v-for="(entry, index) in recentPosts" :key="entry.path" :entry="entry" :index="index" />
      </div>

      <div class="simple-section">
        <div class="simple-section-heading">
          <h2>最新笔记</h2>
          <RouterLink to="/notes">全部笔记 →</RouterLink>
        </div>
        <div class="simple-note-list">
          <NoteCard v-for="entry in recentNotes" :key="entry.path" :entry="entry" />
        </div>
      </div>
    </section>

    <section class="simple-about container">
      <div>
        <span class="aside-label">ABOUT ME</span>
        <h2>关于我</h2>
      </div>
      <p><PlaceholderText text="两三句话写你是谁、在做什么" /></p>
      <RouterLink to="/about" class="text-link">了解更多 →</RouterLink>
    </section>
  </main>
</template>
