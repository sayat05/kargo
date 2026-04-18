<template>
    <div class="!p-6 bg-white rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">Панель управления продажами</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 !mb-8">
            <div class="bg-indigo-50 !p-5 rounded-lg border-l-4 border-indigo-400">
                <div class="text-indigo-600 text-xs font-bold uppercase !mb-1">Активные товары</div>
                <div class="text-3xl font-black text-indigo-800">0</div>
            </div>
            <div class="bg-emerald-50 !p-5 rounded-lg border-l-4 border-emerald-400">
                <div class="text-emerald-600 text-xs font-bold uppercase !mb-1">Продажи за месяц</div>
                <div class="text-3xl font-black text-emerald-800">0 $</div>
            </div>
            <div class="bg-purple-50 !p-5 rounded-lg border-l-4 border-purple-400">
                <div class="text-purple-600 text-xs font-bold uppercase !mb-1">Новые заказы</div>
                <div class="text-3xl font-black text-purple-800">0</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'SalesmanDashboard'
}
</script>
