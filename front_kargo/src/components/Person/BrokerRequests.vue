<template>
    <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center !mb-6">
            <h2 class="text-xl font-bold text-gray-800">Запросы на таможенное оформление</h2>
            <div class="flex gap-2">
                <span class="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">Всего: 0</span>
            </div>
        </div>

        <div class="border-2 border-dashed border-gray-200 rounded-lg py-12 text-center">
            <div class="text-5xl !mb-4">📋</div>
            <p class="text-gray-500 text-lg">Новых запросов пока нет</p>
            <p class="text-gray-400 text-sm !mt-1">Здесь будут отображаться заявки от покупателей на ваши услуги</p>
        </div>
    </div>
</template>

<script>
export default {
    name: 'BrokerRequests'
}
</script>
