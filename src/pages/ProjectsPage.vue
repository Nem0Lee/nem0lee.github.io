<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PlaceholderText from '@/components/PlaceholderText.vue'
import { projects } from '@/lib/content'

useHead({
  title: '项目',
  meta: [{ name: 'description', content: 'Nem0Lee 的项目与实践记录。' }],
})
</script>

<template>
  <main id="main-content" class="page-main container simple-listing-page">
    <header class="simple-listing-header">
      <p class="eyebrow"><span>PROJECTS</span> BUILD &amp; VERIFY</p>
      <h1>项目</h1>
      <p>做过的东西，先跑起来，再写清楚。</p>
    </header>

    <section v-if="projects.length" class="project-list">
      <article v-for="project in projects" :key="project.slug" class="project-row">
        <div class="project-row-main">
          <div class="project-row-heading">
            <h2>
              <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer">{{ project.title }} ↗</a>
              <a v-else-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer">{{ project.title }} ↗</a>
              <template v-else>{{ project.title }}</template>
            </h2>
            <span v-if="project.period" class="project-period">{{ project.period }}</span>
          </div>
          <p class="project-summary">{{ project.summary }}</p>
          <div v-if="project.stack.length" class="project-stack">
            <span v-for="item in project.stack" :key="item">{{ item }}</span>
          </div>
        </div>
      </article>
    </section>

    <section v-else class="project-empty">
      <p class="placeholder">待填写 · 还没有项目</p>
      <p class="project-empty-hint">在 <code>content/projects/</code> 目录下新建一个 <code>.md</code> 文件即可添加，frontmatter 参考：<code>title / summary / period / stack / link</code></p>
    </section>
  </main>
</template>
