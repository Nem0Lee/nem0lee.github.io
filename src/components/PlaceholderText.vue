<script setup lang="ts">
defineProps<{ text: string }>()
</script>

<template>
  <span class="placeholder-hint">待填写 · {{ text }}</span>
</template>
