<template>
    <div class="w-full h-20 bg-emerald-100">
        <div class="w-6/8 h-full !mx-auto bg-emerald-300 flex items-center justify-between ">
            <div class="uppercase">
                <router-link to="/home">logo</router-link>
            </div>
            <div class="uppercase duration-300 hover:-translate-y-1 active:translate-y-1">
                <router-link to="/productsPage">
                    Products
                </router-link>
            </div>
            <div class="flex gap-4">
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg"
                         fill="none"
                         viewBox="0 0 24 24"
                         stroke-width="1.5"
                         stroke="currentColor"
                         class="size-6 cursor-pointer">
                        <path stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
                    </svg>
                </div>
                <div>
                    <router-link to="/login">
                        <svg xmlns="http://www.w3.org/2000/svg"
                             fill="none"
                             viewBox="0 0 24 24"
                             stroke-width="1.5"
                             stroke="currentColor"
                             class="size-6 cursor-pointer">
                            <path stroke-linecap="round"
                                  stroke-linejoin="round"
                                  d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                        </svg>
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import MyInput from "@/components/MyUI/MyInput.vue";
export default {
    name: 'MyHeader',
    components: {
        MyInput
    },
    data() {
        return {
            search: ''
        }
    }
}
</script>

<style scoped>
</style>