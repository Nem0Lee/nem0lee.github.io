<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PlaceholderText from '@/components/PlaceholderText.vue'

useHead({
  title: '',
  meta: [{ name: 'description', content: 'Nem0Lee 的个人博客与数字花园。记录网络安全、技术研究与持续学习。' }],
})
</script>

<template>
  <main class="cover-page lemon-cover">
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
        <RouterLink class="lemon-trigger" to="/blog" aria-label="进入博客">
          <img class="lemon-photo" src="/images/lemon.png" alt="" />
        </RouterLink>
      </div>
    </section>

    <footer class="cover-footer lemon-footer">
      <span>EST. 2026</span>
      <span>KEEP IT SIMPLE</span>
    </footer>
  </main>
</template>
