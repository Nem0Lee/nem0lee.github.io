<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({ title: '关于我' })

const skills = ['Web 渗透测试', 'LLM Agent', '自动化安全测试', 'Linux / Docker', 'Vue / TypeScript', 'Python']
const projects = [
  { name: '个人博客与数字花园', detail: 'Vue 3 + ViteSSG 静态网站，收录小记、笔记和个人简历，通过 GitHub Pages 自动部署。' },
  { name: 'AI 安全研究实践', detail: '围绕 CyberStrikeAI、Cairn 等项目开展部署与实验，关注 LLM 驱动的安全测试流程。' },
  { name: '漏洞复现与 CTF 建设', detail: '复现 Redis 相关实验、Dirty COW 等经典漏洞，参与 CTF 题目的构建和验证。' },
]
function printAbout() {
  window.print()
}
</script>

<template>
  <main id="main-content" class="page-main simple-about-page">
    <div class="container">
      <header class="about-simple-header">
        <div class="lemon-portrait" aria-hidden="true"><span>N</span></div>
        <div>
          <p class="eyebrow"><span>ABOUT</span> NEMO · NEM0LEE</p>
          <h1>你好，我是 Nemo。</h1>
          <p>网络安全专业学生，关注 Web 安全、LLM Agent 与自动化安全测试。这里同时保留我的简短介绍、技能与项目经历。</p>
          <div class="about-actions">
            <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>
            <button type="button" class="text-link as-button" @click="printAbout">打印 / 保存 PDF</button>
          </div>
        </div>
      </header>

      <section class="about-simple-section">
        <h2>简介</h2>
        <p>我习惯把学习过程记录下来：先验证，再整理成可读的内容。文章、笔记和简历都放在同一处，方便回顾，也方便持续修正。</p>
      </section>

      <section class="about-simple-section">
        <h2>技能</h2>
        <div class="about-skill-list"><span v-for="skill in skills" :key="skill">{{ skill }}</span></div>
      </section>

      <section class="about-simple-section">
        <h2>项目与实践</h2>
        <div class="about-project-list">
          <div v-for="project in projects" :key="project.name" class="about-project">
            <h3>{{ project.name }}</h3>
            <p>{{ project.detail }}</p>
          </div>
        </div>
      </section>

      <section class="about-simple-section about-contact-simple">
        <h2>联系</h2>
        <p>目前公开联系方式主要保留 GitHub；更详细的简历信息会在补充真实资料后更新。</p>
      </section>
    </div>
  </main>
</template>
