<template>
    <div class="flex">
        <aside class="w-1/8 bg-gray-500 p-4 max-h-full   text-white">
            Меню
        </aside>
        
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
export default {
    name: "ProductsPage",
    components: {MyInput, ProductCard},
    data(){
        return{
            search:''
        }
    }
}
</script>


<style scoped>

</style>