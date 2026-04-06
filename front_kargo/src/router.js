import {createRouter, createWebHistory} from "vue-router";

import LoginPage from "@/pages/LoginPage.vue";
import PersonPage from "@/pages/PersonPage.vue";
import ProductsPage from "@/pages/ProductsPage.vue";
import HomePage from "@/pages/HomePage.vue";

const routes = [
    {
        path: '/home',
        name: 'HomePage',
        component: HomePage
    },
    {
        path: '/login',
        name: 'LoginPage',
        component: LoginPage
    },
    {
        path: '/personal/:email',
        name: 'PersonPage',
        component: PersonPage,
    },
    {
        path: '/productsPage',
        name: 'ProductsPage',
        component: ProductsPage,
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;