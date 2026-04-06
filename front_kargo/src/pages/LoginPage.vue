<template>
    <div v-show="!isExistEmail">
        <sign-in-form v-if="!isNewUser" @haveNotAccount="isNewUser = !isNewUser"/>
        <sign-up-form v-else @haveAccount="isNewUser = !isNewUser"/>
    </div>
</template>

<script>
import MyInput from "@/components/MyUI/MyInput.vue";
import SignInForm from "@/components/SignInForm.vue";
import router from "@/router.js";
import SignUpForm from "@/components/SignUpForm.vue";

export default {
    name: "LoginPage",
    components: {
        SignUpForm,
        SignInForm,
        MyInput
    },
    data() {
        return {
            isNewUser: false,
            isExistEmail: false
        };
    },
    methods: {
        async getUserByEmail() {
            try {
                const user = sessionStorage.getItem('email');
                await router.push(`/personal/${user}`);
            } catch (error) {
                console.log(error.response)
            }
        }
    },
    mounted() {
        this.isExistEmail = sessionStorage.getItem('email');
        if (this.isExistEmail) {
            this.getUserByEmail();
        }
    }
}
</script>


<style scoped>

</style>