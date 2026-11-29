<script setup lang="ts">
import { useHead } from '@unhead/vue'
import PlaceholderText from '@/components/PlaceholderText.vue'
import { resumeMeta } from '@/generated/resume'

useHead({ title: '关于我' })

const resumeSizeKb = Math.max(1, Math.round((resumeMeta.size ?? 0) / 1024))
</script>

<template>
  <main id="main-content" class="page-main simple-about-page">
    <div class="container">
      <header class="about-simple-header">
        <div class="lemon-portrait" aria-hidden="true"><span>N</span></div>
        <div>
          <p class="eyebrow"><span>ABOUT</span> NEMO · NEM0LEE</p>
          <h1>你好，我是 Nemo。</h1>
          <p><PlaceholderText text="一两句话介绍你自己，例如方向、在学什么" /></p>
          <div class="about-actions">
            <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>
          </div>
        </div>
      </header>

      <section class="about-simple-section">
        <h2>简介</h2>
        <p><PlaceholderText text="写一段更长一点的自我介绍，比如学习路线、最近在关注什么" /></p>
      </section>

      <section class="about-simple-section">
        <h2>技能</h2>
        <div class="about-skill-list">
          <PlaceholderText text="技能 1" />
          <PlaceholderText text="技能 2" />
          <PlaceholderText text="技能 3" />
        </div>
      </section>

      <section class="about-simple-section">
        <h2>项目</h2>
        <p>做过的东西单独放在项目页，保持这里简洁。</p>
        <RouterLink to="/projects" class="text-link">查看项目 →</RouterLink>
      </section>

      <section class="about-simple-section">
        <h2>简历</h2>
        <div v-if="resumeMeta.exists" class="resume-ready">
          <p>简历文件已就位（PDF · {{ resumeSizeKb }} KB），点击即可下载。</p>
          <a href="/resume.pdf" download class="text-link">下载简历<span>↓</span></a>
        </div>
        <div v-else class="resume-missing">
          <PlaceholderText text="把简历 PDF 放到 public/resume.pdf（文件名固定），push 一次后这里自动变成下载按钮" />
        </div>
      </section>

      <section class="about-simple-section about-contact-simple">
        <h2>联系</h2>
        <p><PlaceholderText text="邮箱或其他联系方式；不想公开就删掉这一节" /></p>
      </section>
    </div>
  </main>
</template>
