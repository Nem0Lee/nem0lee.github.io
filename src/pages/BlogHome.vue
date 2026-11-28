<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import ArticleCard from '@/components/ArticleCard.vue'
import NoteCard from '@/components/NoteCard.vue'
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
      <p>这里保存我的小记、学习笔记，以及一些仍在慢慢生长的想法。</p>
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
      <p>网络安全专业学生，关注 Web 安全、LLM Agent 与自动化安全测试。简历与联系方式也已合并到关于页面。</p>
      <RouterLink to="/about" class="text-link">了解更多 →</RouterLink>
    </section>
  </main>
</template>
