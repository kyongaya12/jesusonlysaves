import { createRouter, createWebHistory } from 'vue-router'

// Import everything at the top (Standard Way)
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import SupportView from '../views/SupportView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    {
      path: '/support',
      name: 'support',
      component: SupportView
    }
  ]

})

export default router