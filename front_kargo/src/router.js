import {createRouter, createWebHistory} from "vue-router";
import { useUserStore } from "@/stores/userStore";

import LoginPage from "@/pages/LoginPage.vue";
import PersonPage from "@/pages/PersonPage.vue";
import ProductsPage from "@/pages/ProductsPage.vue";
import HomePage from "@/pages/HomePage.vue";

// Импортируем (будущие) компоненты для подстраниц ЛК
// Пока можем использовать заглушки прямо в роутере или создать файлы
const routes = [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'HomePage', component: HomePage },
    { 
        path: '/login', 
        name: 'LoginPage', 
        component: LoginPage,
        meta: { hideForAuth: true }
    },
    { 
        path: '/personal/:id', 
        name: 'PersonPage', 
        component: PersonPage,
        meta: { requiresAuth: true },
        children: [
            {
                path: 'orders',
                name: 'UserOrders',
                component: () => import('@/components/Person/UserOrders.vue')
            },
            {
                path: 'tracking',
                name: 'UserTracking',
                component: () => import('@/components/Person/UserTracking.vue')
            },
            {
                path: 'favorites',
                name: 'UserFavorites',
                component: () => import('@/components/Person/UserFavorites.vue')
            },
            {
                path: 'profile',
                name: 'UserProfile',
                component: () => import('@/components/Person/UserProfile.vue')
            }
        ]
    },
    { 
        path: '/productsPage', 
        name: 'ProductsPage', 
        component: ProductsPage,
        meta: { requiresAuth: true }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const userStore = useUserStore();
    const isAuth = userStore.isAuthenticated;

    if (to.meta.requiresAuth && !isAuth) {
        return next('/login');
    }

    if (to.meta.hideForAuth && isAuth) {
        return next(`/personal/${userStore.userId}`);
    }

    if (to.path === '/personal' && isAuth) {
        return next(`/personal/${userStore.userId}`);
    }

    next();
});

export default router;
