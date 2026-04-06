<template>
    <form @submit.prevent="signUp"
          class="!mx-auto !my-10 flex flex-col gap-5 p-5 border rounded-lg w-100">
        <h3 class="text-center">Sign Up</h3>
        
        <div class="flex items-center justify-between">
            <label for="name">Name: </label>
            <my-input v-model="user.name" id="name" placeholder="name" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="email">Email: </label>
            <my-input v-model="user.email" id="email" type="email" placeholder="email" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="">Role: </label>
            <my-select v-model="user.role" :items="roles" :name="'role'"/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="password">Password: </label>
            <my-input v-model="user.password" id="password" type="password" placeholder="password" required/>
        </div>
        
        <div class="flex justify-end items-center gap-5 !mt-5">
            <p @click="$emit('haveAccount')"
               class="hover:text-[#1ED760] cursor-pointer">I've already an account</p>
            <my-button type="submit">Sign Up</my-button>
        </div>
    </form>
</template>

<script>
import MyInput from "@/components/MyUI/MyInput.vue";
import MySelect from "@/components/MyUI/MySelect.vue";
import router from "@/router.js";
import MyButton from "@/components/MyUI/MyButton.vue";

export default {
    name: "SignUpForm",
    components: {
        MyButton,
        MySelect,
        MyInput
    },
    data() {
        return {
            roles: [
                'Salesman',
                'Buyer',
                'Broker'
            ],
            user: {
                name: '',
                email: '',
                contacts: '',
                role: '',
                password: ''
            },
        };
    },
    methods: {
        async signUp() {
            sessionStorage.setItem('email', this.user.email);
            sessionStorage.setItem('password', this.user.password);
            await router.push(`/personal/${this.user.email}`);
        }
    }
    
}
</script>

<style scoped>

</style>