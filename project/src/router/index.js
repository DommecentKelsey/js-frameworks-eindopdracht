import { createRouter, createWebHistory } from 'vue-router'
import useProducts from '../composables/useProducts'

const { findProduct } = useProducts()

const routes = [
  {
    path: '/',
    name: 'overview',
    component: () => import('../views/OverviewView.vue'),
    meta: { title: 'Overzicht' },
  },
  {
    path: '/product/:id',
    name: 'product',
    component: () => import('../views/DetailView.vue'),
    // Onbekend product: toon de 404-pagina met de oorspronkelijke url
    beforeEnter: (to) =>
      findProduct(to.params.id)
        ? true
        : {
            name: 'not-found',
            params: { pathMatch: to.path.substring(1).split('/') },
            query: to.query,
            hash: to.hash,
          },
    meta: { title: 'Product', keepScroll: true },
  },
  {
    path: '/winkelmandje',
    name: 'cart',
    component: () => import('../views/CartView.vue'),
    meta: { title: 'Winkelmandje' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Pagina niet gevonden' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    // Andere box kiezen op de detailpagina: blijf waar je bent
    if (to.meta.keepScroll && from.name === to.name) return false
    // Alleen een filter in de url gewijzigd: blijf waar je bent
    if (from.name === to.name && from.hash === to.hash && from.path === to.path) return false
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} · Roast Roulette`
})

export default router
