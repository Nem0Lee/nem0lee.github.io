<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const menuOpen = ref(false)
const { isDark, toggleTheme } = useTheme()
const navItems = [
  { label: '首页', to: '/blog', match: '/blog' },
  { label: '文章', to: '/articles', match: '/articles|/posts' },
  { label: '笔记', to: '/notes', match: '/notes' },
  { label: '简历', to: '/resume', match: '/resume' },
  { label: '关于', to: '/about', match: '/about' },
]

function isActive(match: string) {
  return match.split('|').some((path) => route.path.startsWith(path))
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

watch(() => route.fullPath, () => { menuOpen.value = false })
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/blog" aria-label="Nem0Lee 博客首页">
        <span class="brand-mark">N0<span>.</span></span>
        <span class="brand-copy">nem0lee<small>digital garden</small></span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="主导航">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" :class="{ active: isActive(item.match) }">
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink class="icon-button" to="/search" aria-label="搜索文章和笔记" title="搜索">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        </RouterLink>
        <button class="icon-button" type="button" :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'" :title="isDark ? '浅色模式' : '深色模式'" @click="toggleTheme">
          <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"/></svg>
        </button>
        <button class="menu-button" type="button" :aria-expanded="menuOpen" aria-controls="mobile-menu" aria-label="打开导航菜单" @click="menuOpen = !menuOpen">
          <span :class="{ open: menuOpen }"></span><span :class="{ open: menuOpen }"></span>
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav" aria-label="移动端导航">
        <RouterLink v-for="(item, index) in navItems" :key="item.to" :to="item.to">
          <span>0{{ index + 1 }}</span>{{ item.label }}
        </RouterLink>
        <RouterLink class="mobile-cover-link" to="/">返回个人封面</RouterLink>
      </nav>
    </Transition>
  </header>
</template>
