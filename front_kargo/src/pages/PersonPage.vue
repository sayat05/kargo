<template>
    <div class="w-6/8 !mx-auto p-4 h-screen bg-gray-200">
        <h1 class="text-2xl mb-4">Личный Кабинет пользователя</h1>
        <div v-if="userStore.user" class="mb-4">
            <p><strong>Email:</strong> {{ userStore.user.email }}</p>
            <p v-if="userStore.user.name"><strong>Имя:</strong> {{ userStore.user.name }}</p>
            <p v-if="userStore.user.role"><strong>Роль:</strong> {{ userStore.user.role }}</p>
        </div>
        <my-button @click="signOut">Выйти</my-button>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";
import MyButton from "@/components/MyUI/MyButton.vue";

export default {
    name: 'PersonPage',
    components: { MyButton },
    setup() {
        const userStore = useUserStore();
        return { userStore };
    },
    methods: {
        async signOut() {
            this.userStore.signOut();
            await this.$router.push('/login');
        }
    }
}
</script>
