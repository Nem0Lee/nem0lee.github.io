<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <div>
        <RouterLink class="footer-brand" to="/blog">nem0lee</RouterLink>
        <p class="footer-tagline">待填写 · 一句你自己的站标</p>
      </div>
      <div class="footer-links">
        <div>
          <span>探索</span>
          <RouterLink to="/articles">全部小记</RouterLink>
          <RouterLink to="/notes">学习笔记</RouterLink>
          <RouterLink to="/projects">项目</RouterLink>
          <RouterLink to="/about">关于我</RouterLink>
        </div>
        <div>
          <span>连接</span>
          <a href="https://github.com/Nem0Lee" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© {{ new Date().getFullYear() }} Nem0Lee</span>
      <span>Built with Vue · Deployed on GitHub Pages</span>
    </div>
  </footer>
</template>
