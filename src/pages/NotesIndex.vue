<script setup lang="ts">
import { useHead } from '@unhead/vue'
import NoteCard from '@/components/NoteCard.vue'
import { notes } from '@/lib/content'

useHead({ title: '笔记' })
</script>

<template>
  <main id="main-content" class="page-main simple-listing-page">
    <div class="container">
      <header class="simple-listing-header">
        <p class="eyebrow"><span>NOTES</span> LEARNING RECORDS</p>
        <h1>笔记</h1>
        <p>保留学习过程中的问题、实验与阶段性理解。</p>
      </header>
      <section class="simple-note-list">
        <NoteCard v-for="entry in notes" :key="entry.path" :entry="entry" />
      </section>
    </div>
  </main>
</template>
