<template>
    <div class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center !mb-6">
            <h2 class="text-xl font-bold text-gray-800">Управление грузами</h2>
            <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                + Добавить груз
            </button>
        </div>

        <!-- Таблица (заглушка) -->
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="border-b text-gray-400 text-sm uppercase">
                        <th class="py-3 px-4">ID Груза</th>
                        <th class="py-3 px-4">Отправитель</th>
                        <th class="py-3 px-4">Маршрут</th>
                        <th class="py-3 px-4">Статус</th>
                        <th class="py-3 px-4">Действие</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="text-gray-400">
                        <td colspan="5" class="py-10 text-center italic">Данных о текущих перевозках нет</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
export default {
    name: 'LogisticsCargo'
}
</script>
