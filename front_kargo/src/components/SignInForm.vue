<template>
    <form
        @submit.prevent="login"
        class="!mx-auto !my-10 flex flex-col gap-5 p-5 border rounded-lg w-100 ">
        <h3 class="text-center">Sign In</h3>
        
        <div class="flex items-center justify-between">
            <label for="email">Email: </label>
            <my-input v-model="user.email" id="email" type="email" placeholder="name" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="password">Password: </label>
            <my-input v-model="user.password" id="password" type="password" placeholder="password" required/>
        </div>
        
        <div class="flex justify-end items-center gap-5 !mt-5">
            <p @click="this.$emit('haveNotAccount')"
               class="hover:text-[#1ED760] cursor-pointer">I don't have an account</p>
            <my-button type="submit">Sign In</my-button>
        </div>
    </form>
</template>

<script>
import router from "@/router.js";
import MyInput from "@/components/MyUI/MyInput.vue";
import MyButton from "@/components/MyUI/MyButton.vue";

export default {
    name: "SignInForm",
    components: {
        MyButton,
        MyInput
    },
    data() {
        return {
            user: {
                email: '',
                password: ''
            },
        };
    },
    methods: {
        async login() {
            console.log('click')
            sessionStorage.setItem('email', this.user.email);
            sessionStorage.setItem('password', this.user.password);
            await router.push(`/personal/${this.user.email}`);
        }
    }
}
</script>

<style scoped>

</style>