<template>
    <div v-show="!isExistEmail">
        <sign-in-form v-if="!isNewUser" @haveNotAccount="isNewUser = !isNewUser"/>
        <sign-up-form v-else @haveAccount="isNewUser = !isNewUser"/>
    </div>
</template>

<script>
import MyInput from "@/components/myUI/MyInput.vue";
import SignInForm from "@/components/SignInForm.vue";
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
            isExistEmail: false,
        };
    },
    async mounted() {
    }
}
</script>


<style scoped>

</style>