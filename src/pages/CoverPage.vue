<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: '',
  meta: [{ name: 'description', content: 'Nem0Lee 的个人博客与数字花园。记录网络安全、技术研究与持续学习。' }],
})
</script>

<template>
  <main id="main-content" class="cover-page lemon-cover">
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
        <p class="cover-description">在这里保存我的小记、学习笔记，以及一些还在慢慢生长的想法。</p>
        <RouterLink to="/blog" class="enter-button lemon-enter">
          <span>进入我的博客</span>
          <span class="enter-arrow" aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="lemon-visual" aria-hidden="true">
        <div class="lemon-body">
          <i></i><i></i><i></i><i></i><i></i><i></i>
          <span>nemo</span>
        </div>
      </div>
    </section>

    <footer class="cover-footer lemon-footer">
      <span>EST. 2026</span>
      <span>KEEP IT SIMPLE</span>
    </footer>
  </main>
</template>
