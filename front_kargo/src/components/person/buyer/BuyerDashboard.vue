<template>
    <div class="!p-6 bg-white rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">Главная панель покупателя</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 !mb-8">
            <div class="bg-blue-50 !p-5 rounded-lg border-l-4 border-blue-400">
                <div class="text-blue-600 text-xs font-bold uppercase !mb-1">Мои заказы</div>
                <div class="text-3xl font-black text-blue-800">0</div>
            </div>
            <div class="bg-yellow-50 !p-5 rounded-lg border-l-4 border-yellow-400">
                <div class="text-yellow-600 text-xs font-bold uppercase !mb-1">В пути</div>
                <div class="text-3xl font-black text-yellow-800">0</div>
            </div>
            <div class="bg-green-50 !p-5 rounded-lg border-l-4 border-green-400">
                <div class="text-green-600 text-xs font-bold uppercase !mb-1">Избранное</div>
                <div class="text-3xl font-black text-green-800">0</div>
            </div>
        </div>
        <p class="text-gray-500 !mt-4">Добро пожаловать в ваш личный кабинет. Здесь вы можете управлять своими покупками.</p>
    </div>
</template>

<script>
export default {
    name: 'BuyerDashboard'
}
</script>
