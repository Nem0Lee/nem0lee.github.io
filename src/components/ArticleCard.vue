<script setup lang="ts">
import { formatDate, readingLabel } from '@/lib/content'
import type { ContentEntry } from '@/types/content'

defineProps<{ entry: ContentEntry; index?: number }>()
</script>

<template>
  <article class="article-card">
    <RouterLink :to="entry.path" class="article-card-link">
      <div class="article-card-meta">
        <span v-if="index !== undefined" class="article-number">{{ String(index + 1).padStart(2, '0') }}</span>
        <span>{{ entry.category }}</span>
        <time :datetime="entry.date">{{ formatDate(entry.date) }}</time>
      </div>
      <h2>{{ entry.title }}</h2>
      <p>{{ entry.description }}</p>
      <div class="article-card-bottom">
        <div class="tag-list">
          <span v-for="tag in entry.tags.slice(0, 3)" :key="tag"># {{ tag }}</span>
        </div>
        <span class="reading-time">{{ readingLabel(entry) }}</span>
      </div>
    </RouterLink>
  </article>
</template>
