import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import CoverPage from '@/pages/CoverPage.vue'
import BlogHome from '@/pages/BlogHome.vue'
import ArticleIndex from '@/pages/ArticleIndex.vue'
import NotesIndex from '@/pages/NotesIndex.vue'
import ContentDetail from '@/pages/ContentDetail.vue'
import ResumePage from '@/pages/ResumePage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import SearchPage from '@/pages/SearchPage.vue'
import NotFound from '@/pages/NotFound.vue'
import { notes, posts } from '@/lib/content'
import './styles.css'

const routes = [
  { path: '/', name: 'cover', component: CoverPage, meta: { cover: true } },
  { path: '/blog', name: 'blog', component: BlogHome },
  { path: '/articles', name: 'articles', component: ArticleIndex },
  { path: '/posts/:slug', name: 'post', component: ContentDetail, props: { kind: 'post' } },
  { path: '/notes', name: 'notes', component: NotesIndex },
  { path: '/notes/:slug', name: 'note', component: ContentDetail, props: { kind: 'note' } },
  { path: '/resume', name: 'resume', component: ResumePage },
  { path: '/about', name: 'about', component: AboutPage },
  { path: '/search', name: 'search', component: SearchPage },
  { path: '/404', name: 'not-found-page', component: NotFound },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
]

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, top: 96 }
      return { top: 0 }
    },
  },
)

export function includedRoutes(paths: string[]) {
  const staticPaths = paths.filter((path) => !path.includes(':') && path !== '/404')
  return [...new Set([...staticPaths, ...posts.map((post) => post.path), ...notes.map((note) => note.path), '/404'])]
}
