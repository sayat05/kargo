<template>
    <div class="bg-white p-6 rounded-xl shadow-sm border-t-4 border-red-500">
        <h2 class="text-xl font-bold text-gray-800 !mb-6 flex items-center gap-2">
            <span>🛡️</span> Панель модерации (Админ)
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 !mb-8">
            <div class="bg-orange-50 p-4 rounded-lg">
                <div class="text-orange-600 text-sm font-bold uppercase !mb-1">Товары на проверку</div>
                <div class="text-3xl font-black text-orange-700">0</div>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg">
                <div class="text-blue-600 text-sm font-bold uppercase !mb-1">Новые продавцы</div>
                <div class="text-3xl font-black text-blue-700">0</div>
            </div>
            <div class="bg-green-50 p-4 rounded-lg">
                <div class="text-green-600 text-sm font-bold uppercase !mb-1">Жалобы</div>
                <div class="text-3xl font-black text-green-700">0</div>
            </div>
        </div>
        
        <div class="text-center py-10 border-2 border-dashed rounded-xl text-gray-400">
            Все запросы обработаны. Очередь пуста.
        </div>
    </div>
</template>

<script>
export default {
    name: 'AdminModeration'
}
</script>
