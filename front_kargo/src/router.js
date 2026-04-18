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
            { path: '', redirect: to => `${to.path}/profile` },
            { path: 'profile', component: () => import('@/components/person/UserProfile.vue') },
            
            // Группа Покупателя (Buyer)
            { 
                path: 'buyer', 
                children: [
                    { path: '', redirect: 'buyer/dashboard' },
                    { path: 'dashboard', component: () => import('@/components/person/buyer/BuyerDashboard.vue') },
                    { path: 'orders', component: () => import('@/components/person/buyer/UserOrders.vue') },
                    { path: 'tracking', component: () => import('@/components/person/buyer/UserTracking.vue') },
                    { path: 'favorites', component: () => import('@/components/person/buyer/UserFavorites.vue') },
                ]
            },
            
            // Группа Продавца (Salesman)
            { 
                path: 'salesman', 
                children: [
                    { path: '', redirect: 'salesman/dashboard' },
                    { path: 'dashboard', component: () => import('@/components/person/salesman/SalesmanDashboard.vue') },
                    { path: 'products', component: () => import('@/components/person/salesman/SalesProducts.vue') },
                    { path: 'orders', component: () => import('@/components/person/salesman/SalesOrders.vue') },
                    { path: 'warehouse', component: () => import('@/components/person/salesman/SalesWarehouse.vue') },
                ]
            },

            // Группа Брокера (Broker)
            { 
                path: 'broker', 
                children: [
                    { path: '', redirect: 'broker/dashboard' },
                    { path: 'dashboard', component: () => import('@/components/person/broker/BrokerDashboard.vue') },
                    { path: 'requests', component: () => import('@/components/person/broker/BrokerRequests.vue') },
                    { path: 'clients', component: () => import('@/components/person/broker/BrokerClients.vue') },
                ]
            },

            // Группа Поставщика (Supplier)
            { 
                path: 'supplier', 
                children: [
                    { path: '', redirect: 'supplier/dashboard' },
                    { path: 'dashboard', component: () => import('@/components/person/supplier/SupplierDashboard.vue') },
                    { path: 'cargo', component: () => import('@/components/person/supplier/LogisticsCargo.vue') },
                    { path: 'orders', component: () => import('@/components/person/supplier/LogisticsOrders.vue') },
                ]
            },

            // Группа Админа (Admin)
            { 
                path: 'admin', 
                children: [
                    { path: '', redirect: 'admin/dashboard' },
                    { path: 'dashboard', component: () => import('@/components/person/admin/AdminDashboard.vue') },
                    { path: 'moderation', component: () => import('@/components/person/admin/AdminModeration.vue') },
                    { path: 'users', component: () => import('@/components/person/admin/AdminUsers.vue') },
                ]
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
