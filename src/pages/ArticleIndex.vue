<script setup lang="ts">
import { useHead } from '@unhead/vue'
import ArticleCard from '@/components/ArticleCard.vue'
import { posts } from '@/lib/content'

useHead({ title: '小记' })
</script>

<template>
  <main id="main-content" class="page-main container simple-listing-page">
    <header class="simple-listing-header">
      <p class="eyebrow"><span>NOTES</span> SHORT WRITING</p>
      <h1>小记</h1>
      <p>一些相对完整的想法、实践与复盘。</p>
    </header>

    <section class="article-list">
      <ArticleCard v-for="(entry, index) in posts" :key="entry.path" :entry="entry" :index="index" />
    </section>
  </main>
</template>
