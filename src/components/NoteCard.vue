<script setup lang="ts">
import { formatDate } from '@/lib/content'
import type { ContentEntry } from '@/types/content'

defineProps<{ entry: ContentEntry }>()
</script>

<template>
  <RouterLink :to="entry.path" class="note-card">
    <div class="note-card-top">
      <span class="note-category">{{ entry.category }}</span>
      <span v-if="entry.status" class="status-pill" :class="{ growing: entry.status !== '已完成' }">{{ entry.status }}</span>
    </div>
    <h2>{{ entry.title }}</h2>
    <p>{{ entry.description }}</p>
    <div class="note-card-footer">
      <time :datetime="entry.date">{{ formatDate(entry.date) }}</time>
      <span>阅读笔记 <span aria-hidden="true">↗</span></span>
    </div>
  </RouterLink>
</template>
