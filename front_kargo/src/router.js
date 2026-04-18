import {createRouter, createWebHistory} from "vue-router";
import { useUserStore } from "@/stores/userStore";

import LoginPage from "@/pages/LoginPage.vue";
import PersonPage from "@/pages/PersonPage.vue";
import ProductsPage from "@/pages/ProductsPage.vue";
import HomePage from "@/pages/HomePage.vue";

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
            // Общие
            { path: 'profile', component: () => import('@/components/person/UserProfile.vue') },
            
            // Для Buyer
            { path: 'orders', component: () => import('@/components/person/UserOrders.vue') },
            { path: 'tracking', component: () => import('@/components/person/UserTracking.vue') },
            { path: 'favorites', component: () => import('@/components/person/UserFavorites.vue') },
            
            // Для Salesman
            { path: 'my-products', component: () => import('@/compots/person/SalesProducts.vue') },
            { path: 'sales', component: () => import('@/components/person/SalesOrders.vue') },
            { path: 'warehouse', component: () => import('@/components/person/SalesWarehouse.vue') },

            // Для Broker
            { path: 'broker-requests', component: () => import('@/components/person/BrokerRequests.vue') },
            { path: 'broker-clients', component: () => import('@/components/person/BrokerClients.vue') },

            // Для Supplier
            { path: 'logistics-cargo', component: () => import('@/components/person/LogisticsCargo.vue') },
            { path: 'logistics-orders', component: () => import('@/components/person/LogisticsOrders.vue') },

            // Для Admin
            { path: 'admin-moderation', component: () => import('@/components/person/AdminModeration.vue') },
            { path: 'admin-users', component: () => import('@/components/person/AdminUsers.vue') }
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
