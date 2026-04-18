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
            { path: 'profile', component: () => import('@/components/Person/UserProfile.vue') },
            
            // Для Buyer
            { path: 'orders', component: () => import('@/components/Person/UserOrders.vue') },
            { path: 'tracking', component: () => import('@/components/Person/UserTracking.vue') },
            { path: 'favorites', component: () => import('@/components/Person/UserFavorites.vue') },
            
            // Для Salesman
            { path: 'my-products', component: () => import('@/components/Person/SalesProducts.vue') },
            { path: 'sales', component: () => import('@/components/Person/SalesOrders.vue') },
            { path: 'warehouse', component: () => import('@/components/Person/SalesWarehouse.vue') },

            // Для Broker
            { path: 'broker-requests', component: () => import('@/components/Person/BrokerRequests.vue') },
            { path: 'broker-clients', component: () => import('@/components/Person/BrokerClients.vue') },

            // Для Supplier
            { path: 'logistics-cargo', component: () => import('@/components/Person/LogisticsCargo.vue') },
            { path: 'logistics-orders', component: () => import('@/components/Person/LogisticsOrders.vue') },

            // Для Admin
            { path: 'admin-moderation', component: () => import('@/components/Person/AdminModeration.vue') },
            { path: 'admin-users', component: () => import('@/components/Person/AdminUsers.vue') }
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
