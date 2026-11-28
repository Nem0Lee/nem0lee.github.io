<script setup lang="ts">
import { useHead } from '@unhead/vue'
import aboutRaw from '/content/pages/about.md?raw'
import { renderMarkdown } from '@/lib/content'

const { html } = renderMarkdown(aboutRaw)
useHead({ title: '关于我' })
</script>

<template>
  <main id="main-content" class="page-main about-page">
    <div class="container">
      <header class="about-hero">
        <div class="about-portrait" role="img" aria-label="Nem0Lee 的抽象头像占位">
          <span>N0</span><i></i><i></i><i></i>
        </div>
        <div>
          <p class="eyebrow"><span>ABOUT</span> THE PERSON BEHIND THE NOTES</p>
          <h1>你好，我是<br />Nem0Lee<span class="title-dot">.</span></h1>
          <p>在未知的领域里探索，在已知的世界里求证。</p>
          <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="text-link">在 GitHub 上找到我 ↗</a>
        </div>
      </header>
      <div class="about-content article-body" v-html="html"></div>
      <section class="about-contact">
        <span class="aside-label">A CONVERSATION STARTS HERE</span>
        <h2>有问题、有想法，<br />或者只是想打个招呼？</h2>
        <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="primary-button">通过 GitHub 联系我 <span>↗</span></a>
      </section>
    </div>
  </main>
</template>
