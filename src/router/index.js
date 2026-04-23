import Vue from 'vue'
import Router from 'vue-router'
import Info from '@/components/info'
import Home from '@/components/default'
import H5 from '@/components/h5'
import Performance from '@/components/performance'
import Recommendation from '@/components/recommendation'
import Dashboard from '@/components/dashboard'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/info',
      name: 'Info',
      component: Info
    },
    {
      path: '/h5',
      name: 'H5',
      component: H5
    },
    {
      path: '/performance',
      name: 'Performance',
      component: Performance
    },
    {
      path: '/recommendation',
      name: 'Recommendation',
      component: Recommendation
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: Dashboard
    }
  ]
})
