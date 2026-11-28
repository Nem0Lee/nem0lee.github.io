<script setup lang="ts">
import { useHead } from '@unhead/vue'
useHead({ title: '页面未找到' })
</script>

<template>
  <main id="main-content" class="page-main not-found container-narrow">
    <div class="error-code">404<span>.</span></div>
    <p class="eyebrow">LOST IN THE GARDEN</p>
    <h1>这条小径暂时没有尽头。</h1>
    <p>你访问的页面可能已被移动，或者从未存在。回到首页，继续探索其他内容。</p>
    <div class="not-found-actions">
      <RouterLink to="/blog" class="primary-button">回到博客首页 →</RouterLink>
      <RouterLink to="/search" class="text-link">试试站内搜索</RouterLink>
    </div>
  </main>
</template>
