import { createRouter, createWebHashHistory } from 'vue-router';
import ContactUsView from '@/views/ContactUsView.vue';
import SignUpView from '@/views/SignUpView.vue';
import LogInView from '@/views/LogInView.vue';
import MainView from '@/views/MainView.vue';
import auth from "../auth";
import AddPostView from '@/views/AddPostView.vue';
import APostView from '@/views/APostView.vue';

const routes = [
  {
    path: '/',
    name: 'main',
    component: MainView,
    beforeEnter: async (to, from, next) => {
      let authResult = await auth.authenticated();
      if (!authResult) {
        next('/login')
      } else {
        next();
      }
    }
  },
  {
    path: '/addPost',
    name: 'addPost',
    component: AddPostView,
    beforeEnter: async (to, from, next) => {
      let authResult = await auth.authenticated();
      if (!authResult) {
        next('/login')
      } else {
        next();
      }
    }
  },
  {
    path: '/APost/:id',
    name: 'APost',
    component: APostView,
    beforeEnter: async (to, from, next) => {
      let authResult = await auth.authenticated();
      if (!authResult) {
        next('/login')
      } else {
        next();
      }
    }
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignUpView,
  },
  {
    path: '/login',
    name: 'login',
    component: LogInView,
  },
  {
    path: '/contacts',
    name: 'contacts',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: ContactUsView,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
