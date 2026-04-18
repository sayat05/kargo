<template>
    <div class="flex h-[calc(100vh-5rem)] overflow-hidden bg-gray-100">
        
        <div class="w-[12.5vw] shrink-0 h-full">
            <my-aside>
                <nav class="flex flex-col !gap-2">
                    <router-link
                        v-for="item in userStore.menuItems"
                        :key="item.path"
                        :to="item.path"
                        class="!p-3 hover:bg-gray-600 rounded transition-colors flex items-center !gap-3 border-l-4 border-transparent text-gray-200"
                        active-class="!bg-gray-700 !font-bold !border-blue-400 !text-white">
                        <span>{{ item.icon }}</span>
                        <span class="text-sm uppercase font-medium">{{ item.name }}</span>
                    </router-link>
                    
                    <hr class="border-gray-600 !my-4">
                    
                    <button
                        @click="handleLogout"
                        class="!p-3 hover:bg-red-600 hover:text-white rounded transition-colors text-left flex items-center !gap-3 border-l-4 border-transparent text-gray-200">
                        <span>🚪</span>
                        <span class="text-sm uppercase font-medium">Выйти</span>
                    </button>
                </nav>
            </my-aside>
        </div>

        <main class="w-[75vw] shrink-0 h-full overflow-y-auto !bg-gray-100">
            <div class="!p-8 w-full">
                <header class="!mb-8 flex justify-between items-center border-b !pb-4">
                    <h1 class="text-2xl font-bold text-gray-800 uppercase tracking-tight">
                        {{ currentSectionName }}
                    </h1>
                    <div class="flex items-center !gap-3">
                        <span class="text-xs text-gray-500 italic">Пользователь: {{ userStore.user?.name }}</span>
                        <span class="!px-2 !py-1 bg-green-100 text-green-700 rounded text-[10px] font-bold uppercase">
                            {{ userStore.userRole }}
                        </span>
                    </div>
                </header>

                <router-view></router-view>
            </div>
        </main>

        <div class="w-[12.5vw] shrink-0 h-full"></div>

    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";
import MyAside from "@/components/myUI/MyAside.vue";

export default {
    name: 'PersonPage',
    components: { MyAside },
    setup() {
        const userStore = useUserStore();
        return { userStore };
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
main::-webkit-scrollbar {
    width: 6px;
}
main::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 10px;
}
</style>
