<template>
    <div class="!p-6 bg-white rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">Панель логиста / поставщика</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-8">
            <div class="bg-orange-50 !p-5 rounded-lg border-l-4 border-orange-400">
                <div class="text-orange-600 text-xs font-bold uppercase !mb-1">Грузов на складе</div>
                <div class="text-3xl font-black text-orange-800">0</div>
            </div>
            <div class="bg-blue-50 !p-5 rounded-lg border-l-4 border-blue-400">
                <div class="text-blue-600 text-xs font-bold uppercase !mb-1">Активных рейсов</div>
                <div class="text-3xl font-black text-blue-800">0</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'SupplierDashboard'
}
</script>
