<template>
    <div class="flex min-h-[calc(100vh-5rem)] bg-gray-100">
        <my-aside>
            <nav class="flex flex-col gap-2">
                <router-link
                    v-for="item in userStore.menuItems"
                    :key="item.path"
                    :to="item.path"
                    class="p-3 hover:bg-gray-600 rounded transition-colors flex items-center gap-3 border-l-4 border-transparent"
                    active-class="bg-gray-700 font-bold border-blue-400 text-white text-md">
                    <span>{{ item.icon }}</span>
                    <span>{{ item.name }}</span>
                </router-link>
                
                <hr class="border-gray-400 !my-4">
                
                <button
                    @click="handleLogout"
                    class="p-3 hover:bg-red-600 hover:text-white rounded transition-colors text-left flex items-center gap-3 border-l-4 border-transparent">
                    <span>🚪</span>
                    <span>Выйти</span>
                </button>
            </nav>
        </my-aside>

        <main class="flex-1 !overflow-y-auto">
            <div class="w-6/8  !mx-auto !py-8">
                <header class="!mb-8 flex justify-between items-center border-b !pb-4">
                    <h1 class="text-2xl font-bold text-gray-800 uppercase">
                        {{ currentSectionName }}
                    </h1>
                    <div class="flex items-center gap-3">
                        <span class="text-sm text-gray-500 italic">Добро пожаловать, {{ userStore.user?.name }}</span>
                        <span class="!px-2 !py-1 bg-green-100 text-green-700 rounded-md text-[10px] font-bold uppercase">{{ userStore.userRole }}</span>
                    </div>
                </header>

                <router-view></router-view>
                
                <div v-if="$route.name === 'PersonPage'" class="text-center !py-20 bg-white shadow-sm rounded-xl">
                    <div class="text-6xl !mb-4">🚢</div>
                    <h2 class="text-xl font-medium text-gray-600">Выберите раздел в меню слева</h2>
                </div>
            </div>
        </main>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";
import MyAside from "@/components/myUI/MyAside.vue";

export default {
    name: 'PersonPage',
    components: { MyAside },
    data() {
        return {
            userStore: useUserStore()
        };
    },
    computed: {
        currentSectionName() {
            const currentItem = this.userStore.menuItems.find(item => this.$route.path.includes(item.path));
            return currentItem ? currentItem.name : 'Личный кабинет';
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
