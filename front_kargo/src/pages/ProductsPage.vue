<template>
    <div class="flex">
        <my-aside class="w-1/8">
            Меню
        </my-aside>
        
        <div class="w-6/8 flex bg-red-100 flex-col !py-5">
            <div class="text-center">
                <my-input v-model="search" type="text" placeholder="Search"/>
            </div>
            
            <div class="flex flex-wrap justify-between">
                <product-card class="!m-5"/>
                <product-card class="!m-5"/>
                <product-card class="!m-5"/>
                <product-card class="!m-5"/>
                <product-card class="!m-5"/>
                <product-card class="!m-5"/>
            </div>
        </div>
    </div>
</template>

<script>
import ProductCard from "@/components/ProductCard.vue";
import MyInput from "@/components/MyUI/MyInput.vue";
import MyAside from "@/components/MyUI/MyAside.vue";
export default {
    name: "ProductsPage",
    components: {
        MyAside,
        MyInput,
        ProductCard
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