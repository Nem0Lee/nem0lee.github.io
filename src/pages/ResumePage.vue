<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({ title: '个人简历' })
function printResume() {
  window.print()
}

const skillGroups = [
  { name: '安全基础', skills: ['Web 渗透测试', '内网渗透基础', '漏洞原理分析', 'CTF 题目建设'] },
  { name: '技术方向', skills: ['LLM 自主 Agent', '自动化渗透测试', 'Redis 攻防实验', 'Kubernetes 安全'] },
  { name: '工具与环境', skills: ['Kali Linux', 'Docker / vulhub', 'Python', 'Git / WSL'] },
]
const projects = [
  { name: '个人博客与数字花园', type: 'Vue 3 · GitHub Pages', description: '设计并实现集技术文章、知识笔记与个人简历于一体的静态网站，通过 GitHub Actions 自动构建和发布。', tags: ['Vue 3', 'TypeScript', 'ViteSSG'] },
  { name: 'AI 安全研究实践', type: 'LLM Agent · 自动化安全', description: '围绕 CyberStrikeAI、Cairn 等项目开展本地部署与实验，关注 LLM 驱动的安全测试流程、模型接入与离线环境。', tags: ['LLM Agent', 'Ollama', 'Docker'] },
  { name: '漏洞复现与 CTF 建设', type: '安全实验 · 教学验证', description: '复现 Redis 主从复制利用、Dirty COW 等经典漏洞，参与 SQL 注入与反序列化题目的环境构建和操作验证。', tags: ['漏洞复现', 'CTF', 'Linux'] },
]
</script>

<template>
  <main id="main-content" class="page-main resume-page">
    <div class="container">
      <header class="resume-toolbar">
        <p class="eyebrow"><span>RÉSUMÉ</span> PROFILE & EXPERIENCE</p>
        <button type="button" class="outline-button" @click="printResume">打印 / 保存为 PDF <span>↗</span></button>
      </header>

      <article class="resume-sheet">
        <header class="resume-header">
          <div>
            <p class="resume-kicker">CYBERSECURITY STUDENT & EXPLORER</p>
            <h1>Nem0Lee<span>.</span></h1>
            <p>网络安全专业学生 · 关注 LLM Agent 与自动化安全测试</p>
          </div>
          <div class="resume-contact">
            <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer">github.com/Nem0Lee ↗</a>
            <a href="https://nem0lee.github.io/" target="_blank" rel="noopener noreferrer">nem0lee.github.io ↗</a>
            <span>中国 · 可补充所在城市</span>
          </div>
        </header>

        <section class="resume-section resume-summary">
          <h2><span>01</span> 个人简介</h2>
          <p>以网络安全为核心方向，持续关注 LLM 自主 Agent、自动化渗透测试与漏洞原理。重视真实实验和可验证结论，习惯将学习过程整理为可复现的操作步骤与技术笔记。</p>
        </section>

        <section class="resume-section">
          <h2><span>02</span> 核心能力</h2>
          <div class="resume-skills">
            <div v-for="group in skillGroups" :key="group.name">
              <h3>{{ group.name }}</h3>
              <ul><li v-for="skill in group.skills" :key="skill">{{ skill }}</li></ul>
            </div>
          </div>
        </section>

        <section class="resume-section">
          <h2><span>03</span> 项目与实践</h2>
          <div class="resume-projects">
            <div v-for="project in projects" :key="project.name" class="resume-project">
              <div class="resume-project-heading"><h3>{{ project.name }}</h3><span>{{ project.type }}</span></div>
              <p>{{ project.description }}</p>
              <div class="tag-list"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
            </div>
          </div>
        </section>

        <section class="resume-section resume-bottom-grid">
          <div>
            <h2><span>04</span> 教育背景</h2>
            <h3>网络安全专业 · 本科在读</h3>
            <p>主修网络安全，持续补充操作系统、网络协议与 Web 安全基础。</p>
          </div>
          <div>
            <h2><span>05</span> 学习与活动</h2>
            <h3>方班演武堂 · 安全测试实践</h3>
            <p>参与安全测试与成果整理，围绕靶场环境开展实操验证。</p>
          </div>
        </section>
      </article>
      <p class="resume-disclaimer">当前为可编辑的网页简历模板，请补充真实学校、时间、联系方式和项目成果后再公开使用。</p>
    </div>
  </main>
</template>
