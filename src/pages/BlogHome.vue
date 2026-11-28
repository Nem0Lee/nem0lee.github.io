<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import ArticleCard from '@/components/ArticleCard.vue'
import NoteCard from '@/components/NoteCard.vue'
import { featuredPost, notes, posts } from '@/lib/content'

const recentPosts = computed(() => posts.filter((post) => post.path !== featuredPost?.path).slice(0, 4))
const recentNotes = computed(() => notes.slice(0, 3))
const tags = computed(() => [...new Set(posts.flatMap((post) => post.tags))].slice(0, 10))

useHead({
  title: '博客首页',
  meta: [{ name: 'description', content: '阅读 Nem0Lee 的网络安全文章、学习笔记与研究记录。' }],
})
</script>

<template>
  <main id="main-content" class="page-main">
    <section class="home-hero container">
      <div class="home-hero-copy">
        <p class="eyebrow"><span>01</span> A LIVING COLLECTION OF IDEAS</p>
        <h1>在技术与世界之间，<br /><em>保持追问。</em></h1>
        <p>这里是一座持续生长的数字花园。记录网络安全的探索、偶尔冒出的想法，以及那些值得被长期保留的知识。</p>
        <div class="home-hero-actions">
          <RouterLink to="/articles" class="text-link">浏览全部文章 <span>→</span></RouterLink>
          <RouterLink to="/about" class="text-link muted">了解更多关于我</RouterLink>
        </div>
      </div>
      <aside class="home-hero-aside">
        <span class="aside-label">NOW / 现在</span>
        <p>持续学习网络安全、LLM Agent 与自动化渗透测试，整理知识，也整理自己。</p>
        <div class="availability"><i></i> 保持学习，持续更新</div>
      </aside>
    </section>

    <section v-if="featuredPost" class="featured-section container">
      <div class="section-heading">
        <p class="eyebrow"><span>02</span> FEATURED STORY</p>
        <span>精选文章</span>
      </div>
      <RouterLink :to="featuredPost.path" class="featured-story">
        <div class="featured-image">
          <img :src="featuredPost.cover || '/images/cover-forest.jpg'" :alt="featuredPost.title" />
          <span class="featured-index">FEATURE / 001</span>
        </div>
        <div class="featured-copy">
          <div class="featured-meta">{{ featuredPost.category }} · {{ featuredPost.date }}</div>
          <h2>{{ featuredPost.title }}</h2>
          <p>{{ featuredPost.description }}</p>
          <span class="circle-arrow" aria-hidden="true">↗</span>
        </div>
      </RouterLink>
    </section>

    <section class="recent-section container">
      <div class="section-heading">
        <p class="eyebrow"><span>03</span> LATEST WRITING</p>
        <RouterLink to="/articles">查看全部 {{ posts.length }} 篇 →</RouterLink>
      </div>
      <div class="recent-layout">
        <div class="recent-list">
          <ArticleCard v-for="(entry, index) in recentPosts" :key="entry.path" :entry="entry" :index="index" />
        </div>
        <aside class="garden-sidebar">
          <span class="aside-label">ABOUT THIS GARDEN</span>
          <h3>文章是结论，<br />笔记是生长过程。</h3>
          <p>正式文章记录相对完整的思考；笔记则保留探索中的问题、实验与阶段性理解。</p>
          <RouterLink to="/notes" class="text-link">进入数字花园 <span>→</span></RouterLink>
          <div class="sidebar-tags">
            <span class="aside-label">FREQUENT TOPICS</span>
            <div class="tag-list">
              <RouterLink v-for="tag in tags" :key="tag" :to="`/articles?tag=${encodeURIComponent(tag)}`"># {{ tag }}</RouterLink>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="notes-preview">
      <div class="container">
        <div class="section-heading">
          <p class="eyebrow"><span>04</span> FROM THE GARDEN</p>
          <RouterLink to="/notes">查看全部笔记 →</RouterLink>
        </div>
        <div class="notes-grid">
          <NoteCard v-for="entry in recentNotes" :key="entry.path" :entry="entry" />
        </div>
      </div>
    </section>

    <section class="rss-banner container">
      <div>
        <span class="aside-label">STAY CURIOUS</span>
        <h2>让下一次更新，<br />与你不期而遇。</h2>
      </div>
      <div>
        <p>没有算法推荐，也没有信息噪音。通过 RSS 订阅，按自己的节奏阅读。</p>
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer" class="outline-button">订阅 RSS <span>↗</span></a>
      </div>
    </section>
  </main>
</template>
