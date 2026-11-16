import { createRouter, createWebHistory } from 'vue-router'

// Import everything at the top (Standard Way)
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import SupportView from '../views/SupportView.vue'
import TourMissionView from '../views/TourMissionView.vue'
import WhyJesusOnlyView from '../views/WhyJesusOnlyView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
     {
      path: '/jesus',
      name: 'jesus',
      component: WhyJesusOnlyView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    {
      path: '/tour',
      name: 'tour',
      component: TourMissionView

    },
  
    {
      path: '/support',
      name: 'support',
      component: SupportView
    }
  ]

})

export default router