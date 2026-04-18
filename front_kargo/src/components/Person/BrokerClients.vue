<template>
    <div class="bg-white p-6 rounded-xl shadow-sm">
        <h2 class="text-xl font-bold text-gray-800 !mb-6">База клиентов</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="border p-4 rounded-lg flex items-center justify-center h-32 border-dashed text-gray-400">
                Нет активных договоров с клиентами
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'BrokerClients'
}
</script>
