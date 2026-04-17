<template>
    <div class="bg-white p-6 rounded-lg shadow-sm">
        <h2 class="text-xl font-bold mb-6">Складской учет</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
                <div class="text-sm text-blue-600 uppercase font-bold">Всего позиций</div>
                <div class="text-2xl font-bold">0</div>
            </div>
            <div class="p-4 bg-green-50 border border-green-100 rounded-lg text-center">
                <div class="text-sm text-green-600 uppercase font-bold">В наличии</div>
                <div class="text-2xl font-bold">0</div>
            </div>
            <div class="p-4 bg-red-50 border border-red-100 rounded-lg text-center">
                <div class="text-sm text-red-600 uppercase font-bold">Мало на складе</div>
                <div class="text-2xl font-bold">0</div>
            </div>
        </div>
        <div class="text-center py-10 text-gray-400 italic">
            Данные о складских остатках пока отсутствуют.
        </div>
    </div>
</template>

<script>
export default {
    name: "SalesWarehouse"
}
</script>
