<template>
    <form
        @submit.prevent="signIn"
        class="!mx-auto !my-10 flex flex-col gap-5 p-5 border rounded-lg w-100 ">
        <h3 class="text-center">Sign In</h3>
        
        <p v-if="userStore.error" class="text-red-500 text-sm text-center">{{ userStore.error }}</p>
        
        <div class="flex items-center justify-between">
            <label for="email">Email: </label>
            <my-input v-model="userStore.email" id="email" type="email" placeholder="name" required/>
        </div>
        
        <div class="flex items-center justify-between">
            <label for="password">Password: </label>
            <my-input v-model="userStore.password" id="password" type="password" placeholder="password" required/>
        </div>
        
        <div class="flex justify-end items-center gap-5 !mt-5">
            <p @click="this.$emit('haveNotAccount')"
               class="hover:text-[#1ED760] cursor-pointer">I don't have an account</p>
            <my-button type="submit">Sign In</my-button>
        </div>
    </form>
</template>

<script>
import {useUserStore} from "@/stores/userStore";
import MyInput from "@/components/myUI/MyInput.vue";
import MyButton from "@/components/myUI/MyButton.vue";

export default {
    name: "SignInForm",
    components: {
        MyButton,
        MyInput
    },
    data() {
        return {
            userStore: useUserStore()
        }
    },
    methods: {
        async signIn() {
            try {
                const loggedInUser = await this.userStore.signIn();
                if (loggedInUser) {
                    await this.$router.push(`/personal/${loggedInUser.id}`);
                }
            } catch (e) {
                console.error('Login failed');
            }
        }
    }
}
</script>

<style scoped>

</style>