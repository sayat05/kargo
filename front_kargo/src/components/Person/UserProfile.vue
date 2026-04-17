<template>
    <div class="p-4 bg-white rounded-lg shadow">
        <h2 class="text-xl font-bold !mb-4">Настройки профиля</h2>
        <div v-if="userStore.user" class="space-y-2">
            <p><strong>ID:</strong> {{ userStore.user.id }}</p>
            <p><strong>Имя:</strong> {{ userStore.user.name }}</p>
            <p><strong>Email:</strong> {{ userStore.user.email }}</p>
            <p><strong>Роль:</strong> {{ userStore.user.role }}</p>
        </div>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";

export default {
    name: "UserProfile",
    setup() {
        const userStore = useUserStore();
        return { userStore };
    }
}
</script>
