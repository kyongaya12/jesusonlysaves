import { createRouter, createWebHistory } from 'vue-router'

// Core views
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import SupportView from '../views/SupportView.vue'
import TourMissionView from '../views/TourMissionView.vue'
import SalvationView from '../views/SalvationView.vue'
import SeminaryView from '../views/SeminaryView.vue'
import NewYorkView from '../views/NewYorkView.vue'
import CanadaView from '../views/CanadaView.vue'
import KoreaView from '../views/KoreaView.vue'
import HomelessView from '../views/HomelessView.vue'
import ContactView from '../views/ContactView.vue'
import InternationalTeamView from '../views/InternationalTeamView.vue'
import HolySpiritView from '../views/HolySpritView.vue'  

// NOTE: ThankYouView is intentionally NOT imported at the top.
// It is lazy-loaded inside its route below.

const PlaceholderView = {
  template:
    '<div class="p-8 text-center text-slate-600">Page under construction</div>',
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/salvation',
      name: 'salvation',
      component: SalvationView,
    },
     {
      path: '/salvation',
      name: 'salvation',
      component: SalvationView,
    },
    {
      path: '/Holy-Spirit',
      name: 'Holy-Spirit',
      component: HolySpiritView,
    },

    // --- Evangelism ---
    {
      path: '/evangelism/new-york',
      name: 'evangelism-new-york',
      component: NewYorkView,
    },
    {
      path: '/evangelism/usa',
      name: 'evangelism-usa',
      component: TourMissionView,
    },
    {
      path: '/evangelism/south-korea',
      name: 'evangelism-south-korea',
      component: KoreaView,
    },
    {
      path: '/evangelism/toronto',
      name: 'evangelism-toronto',
      component: CanadaView,
    },

    // --- Ministries ---
    {
      path: '/homeless-outreach',
      name: 'homeless-outreach',
      component: HomelessView,
    },
    {
      path: '/ministries/english',
      name: 'ministries-english',
      component: PlaceholderView,
    },
    {
      path: '/ministries/korean',
      name: 'ministries-korean',
      component: PlaceholderView,
    },
    {
      path: '/ministries/indonesian',
      name: 'ministries-indonesian',
      component: PlaceholderView,
    },
    {
      path: '/ministries/bangladeshi',
      name: 'ministries-bangladeshi',
      component: PlaceholderView,
    },
    {
      path: '/ministries/india',
      name: 'ministries-india',
      component: PlaceholderView,
    },
    {
      path: '/ministries/dominican',
      name: 'ministries-dominican',
      component: PlaceholderView,
    },
  {
      path: '/ministries/international-team',
      name: 'international-team',
      component: InternationalTeamView,
    },
    // --- Seminary ---
    {
      path: '/college',
      name: 'college',
      component: PlaceholderView,
    },
    {
      path: '/seminary',
      name: 'seminary',
      component: SeminaryView,
    },
    {
      path: '/seminary/prayer',
      name: 'seminary-prayer',
      component: PlaceholderView,
    },
    {
      path: '/seminary/evangelism',
      name: 'seminary-evangelism',
      component: PlaceholderView,
    },
    {
      path: '/seminary/leadership',
      name: 'seminary-leadership',
      component: PlaceholderView,
    },

    // --- General ---
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
    {
  path: '/support',
  name: 'support',
  component: () => import('@/views/SupportView.vue'),
},
{
  path: '/thank-you',
  name: 'thank-you',
  component: () => import('@/views/ThankYouView.vue'),
},
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

export default router
