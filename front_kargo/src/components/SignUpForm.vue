<template>
    <form @submit.prevent="signUp"
          class="!mx-auto !my-10 flex flex-col gap-5 p-5 border rounded-lg w-100">
        <h3 class="text-center">Sign Up</h3>
        
        <p v-if="userStore.error" class="text-red-500 text-sm text-center">{{ userStore.error }}</p>
        
        <div class="flex items-center justify-between">
            <label for="name">Name: </label>
            <my-input v-model="userStore.name" id="name" placeholder="name" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="email">Email: </label>
            <my-input v-model="userStore.email" id="email" type="email" placeholder="email" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="">Role: </label>
            <my-select v-model="userStore.role" :items="useEnumStore.roles" :name="'role'"/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="password">Password: </label>
            <my-input v-model="userStore.password" id="password" type="password" placeholder="password" required/>
        </div>
        
        <div class="flex justify-end items-center gap-5 !mt-5">
            <p @click="$emit('haveAccount')"
               class="hover:text-[#1ED760] cursor-pointer">I've already an account</p>
            <my-button type="submit">Sign Up</my-button>
        </div>
    </form>
</template>

<script>
import MyInput from "@/components/myUI/MyInput.vue";
import MySelect from "@/components/myUI/MySelect.vue";
import MyButton from "@/components/myUI/MyButton.vue";
import {useUserStore} from "@/stores/userStore";
import {useEnumStore} from "@/stores/enumStore.js";

export default {
    name: "SignUpForm",
    components: {
        MyButton,
        MySelect,
        MyInput
    },
    data() {
        return {
            userStore: useUserStore(),
            useEnumStore: useEnumStore()
        };
    },
    methods: {
        async signUp() {
            try {
                const newUser = await this.userStore.signUp();
                if (newUser) {
                    await this.$router.push(`/personal/${newUser.id}`);
                }
            } catch (e) {
                console.error('Registration failed');
            }
        }
    },
    mounted() {
        this.useEnumStore.getRoles();
    }
}
</script>

<style scoped>

</style>