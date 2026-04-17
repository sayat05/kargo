<template>
    <div class="flex min-h-screen bg-gray-100">
        <my-aside class="w-1/8">
            <nav class="flex flex-col gap-2">
                <router-link
                    v-for="item in menuItems"
                    :key="item.path"
                    :to="item.path"
                    class="p-2 hover:bg-gray-600 rounded transition-colors flex items-center gap-3 border-l-4 border-transparent"
                    active-class="bg-gray-700 font-bold border-blue-400">
                    <span>{{ item.icon }}</span>
                    <span>{{ item.name }}</span>
                </router-link>
                
                <hr class="border-gray-400 my-4">
                
                <button
                    @click="handleLogout"
                    class="p-2 hover:bg-red-600 rounded transition-colors text-left flex items-center gap-3 border-l-4 border-transparent">
                    <span>🚪</span>
                    <span>Выйти</span>
                </button>
            </nav>
        </my-aside>

        <main class="flex-1 p-8">
            <header class="!mb-8 flex justify-between items-center">
                <h1 class="text-2xl font-bold text-gray-800">
                    Добро пожаловать, {{ userStore.user?.name || 'Пользователь' }}!
                </h1>
                <div class="text-sm text-gray-500 italic">
                    Роль: {{ userStore.user?.role }}
                </div>
            </header>

            <router-view></router-view>
            
            <div v-if="$route.name === 'PersonPage'" class="!mt-4">
                <p class="text-gray-600">Дефолтная страницы пользователя</p>
            </div>
        </main>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";
import MyAside from "@/components/MyUI/MyAside.vue";

export default {
    name: 'PersonPage',
    components: { MyAside },
    data() {
        return {
            userStore: useUserStore()
        };
    },
    computed: {
        menuItems() {
            const role = this.userStore.user?.role;
            const id = this.userStore.user?.id;
            
            if (role === 'Buyer') {
                return [
                    { name: 'Маркетплейс', path: '/productsPage', icon: '🛍️' },
                    { name: 'Мои заказы', path: `/personal/${id}/orders`, icon: '📦' },
                    { name: 'Отслеживание', path: `/personal/${id}/tracking`, icon: '🚚' },
                    { name: 'Избранное', path: `/personal/${id}/favorites`, icon: '⭐' },
                    { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
                ];
            }
            
            return [
                { name: 'Профиль', path: `/personal/${id}/profile`, icon: '👤' },
            ];
        }
    },
    methods: {
        async handleLogout() {
            this.userStore.signOut();
            await this.$router.push('/login');
        }
    }
}
</script>

<style scoped>
</style>
