import { createRouter, createWebHistory } from 'vue-router'
import First from '@/views/First.vue'
import Second from '@/views/Second.vue'
import Third from '@/views/Third.vue'
import Fourth from '@/views/Fourth.vue'
import Fifth from '@/views/Fifth.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'First',
      component: First,
    },
    {
      path: '/second',
      name: 'Second',
      component: Second,
    },
    {
      path: '/third',
      name: 'Thrid',
      component: Third,
    },
    {
      path: '/fourth',
      name: 'Fourth',
      component: Fourth,
    },
    {
      path: '/fifth',
      name: 'Fifth',
      component: Fifth,
    },
  ],
})

export default router
