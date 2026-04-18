<template>
    <div class="!p-6 bg-white rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">Панель брокера</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 !mb-8">
            <div class="bg-cyan-50 !p-5 rounded-lg border-l-4 border-cyan-400">
                <div class="text-cyan-600 text-xs font-bold uppercase !mb-1">Заявки в обработке</div>
                <div class="text-3xl font-black text-cyan-800">0</div>
            </div>
            <div class="bg-slate-50 !p-5 rounded-lg border-l-4 border-slate-400">
                <div class="text-slate-600 text-xs font-bold uppercase !mb-1">Мои клиенты</div>
                <div class="text-3xl font-black text-slate-800">0</div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'BrokerDashboard'
}
</script>
