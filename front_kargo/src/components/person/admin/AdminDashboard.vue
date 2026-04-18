<template>
    <div class="!p-6 bg-white rounded-xl shadow-sm border-t-8 border-red-600">
        <h2 class="text-xl font-bold text-gray-800 !mb-6 uppercase tracking-widest">Панель администратора</h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 !mb-8">
            <div class="bg-gray-800 !p-4 rounded text-white shadow-xl">
                <div class="text-gray-400 text-[10px] font-bold uppercase !mb-1">Всего юзеров</div>
                <div class="text-2xl font-black">{{ userStore.users.length }}</div>
            </div>
            <div class="bg-red-50 !p-4 rounded border border-red-200">
                <div class="text-red-600 text-[10px] font-bold uppercase !mb-1">На модерации</div>
                <div class="text-2xl font-black text-red-800">0</div>
            </div>
            <div class="bg-green-50 !p-4 rounded border border-green-200">
                <div class="text-green-600 text-[10px] font-bold uppercase !mb-1">Активные сделки</div>
                <div class="text-2xl font-black text-green-800">0</div>
            </div>
            <div class="bg-blue-50 !p-4 rounded border border-blue-200">
                <div class="text-blue-600 text-[10px] font-bold uppercase !mb-1">Тех-поддержка</div>
                <div class="text-2xl font-black text-blue-800">0</div>
            </div>
        </div>
    </div>
</template>

<script>
import {useUserStore} from "@/stores/userStore";
export default {
    name: 'AdminDashboard',
    data() {
        return {userStore: useUserStore()}
    }
}
</script>
