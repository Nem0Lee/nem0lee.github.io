<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: '',
  meta: [{ name: 'description', content: 'Nem0Lee 的个人博客与数字花园。记录网络安全、技术研究与持续学习。' }],
})
</script>

<template>
  <main id="main-content" class="cover-page">
    <div class="cover-background" aria-hidden="true"></div>
    <div class="cover-grain" aria-hidden="true"></div>

    <header class="cover-header">
      <RouterLink to="/" class="cover-logo">N0<span>.</span></RouterLink>
      <div class="cover-header-meta">
        <span>PERSONAL BLOG & DIGITAL GARDEN</span>
        <span>CHINA · {{ new Date().getFullYear() }}</span>
      </div>
      <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="cover-github">
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </header>

    <section class="cover-content">
      <p class="cover-eyebrow"><span></span> SECURITY RESEARCH · LEARNING NOTES</p>
      <h1><span>NEM</span><span>0LEE</span></h1>
      <div class="cover-intro">
        <p>记录探索，<br />保持好奇。</p>
        <p class="cover-description">一名网络安全学习者，在这里整理技术文章、研究笔记与成长轨迹。不追求标准答案，只保留真实思考。</p>
      </div>
      <RouterLink to="/blog" class="enter-button">
        <span>进入我的博客</span>
        <span class="enter-arrow" aria-hidden="true">→</span>
      </RouterLink>
    </section>

    <footer class="cover-footer">
      <span>EST. 2026</span>
      <span class="cover-scroll">ENTER TO EXPLORE <i></i></span>
      <span>PHOTO · UNSPLASH</span>
    </footer>
  </main>
</template>
