<template>
    <div class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">Управление пользователями системы</h2>
        
        <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 !mb-6">
            <div class="flex">
                <div class="flex-shrink-0">⚠️</div>
                <div class="ml-3">
                    <p class="text-sm text-yellow-700">
                        Будьте осторожны при смене ролей или блокировке аккаунтов. Эти действия необратимы.
                    </p>
                </div>
            </div>
        </div>

        <div class="border rounded-lg divide-y">
            <div v-for="user in userStore.users" :key="user.id" class="p-4 flex justify-between items-center">
                <div>
                    <div class="font-bold">{{ user.name }}</div>
                    <div class="text-sm text-gray-500">{{ user.email }}</div>
                </div>
                <div class="flex items-center gap-4">
                    <span class="px-2 py-1 bg-gray-100 rounded text-xs uppercase font-bold text-gray-600">
                        {{ user.role }}
                    </span>
                    <button class="text-red-500 hover:underline text-sm">Блокировать</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";

export default {
    name: 'AdminUsers',
    data() {
        return {
            userStore: useUserStore()
        }
    }
}
</script>
