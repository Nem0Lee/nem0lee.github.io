<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { initTheme } = useTheme()
const isCover = computed(() => route.meta.cover === true)

useHead({
  htmlAttrs: { lang: 'zh-CN' },
  titleTemplate: (title) => title ? `${title} · Nem0Lee` : 'Nem0Lee · 记录探索，保持好奇',
  meta: [
    { property: 'og:site_name', content: 'Nem0Lee' },
    { property: 'og:type', content: 'website' },
  ],
})

onMounted(initTheme)
</script>

<template>
  <a class="skip-link" href="#main-content">跳到正文</a>
  <SiteHeader v-if="!isCover" />
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.fullPath" />
    </Transition>
  </RouterView>
  <SiteFooter v-if="!isCover" />
</template>
