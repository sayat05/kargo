<template>
    <div class="w-6/8 !mx-auto p-4 h-screen bg-gray-200">
        Личный Кабинет пользователя
        <my-button @click="logout">Выйти</my-button>
    
    </div>
</template>

<script>
import router from "@/router.js";
import {useRoute} from "vue-router";
import MyButton from "@/components/MyUI/MyButton.vue";

export default {
    name: 'PersonPage',
    components: {MyButton},
    data() {
        return {
            userEmail: ''
        };
    },
    methods: {
        async logout() {
            try {
                sessionStorage.removeItem('email');
                sessionStorage.removeItem('password');
                await router.push('/login');
            } catch (error) {
                alert(error.response.status);
                console.log(error.response);
            }
        }
    },
    mounted() {
        this.userEmail = useRoute().params.email;
        console.log(this.userEmail);
    }
}
</script>

<style scoped>

</style>