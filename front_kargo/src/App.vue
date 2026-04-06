<template>
    <div class="w-full h-full ">
        <my-header/>
        
        <router-view/>
        
    
    </div>
</template>

<script>
import MyHeader from "@/components/MyHeader.vue";
import ProductCard from "@/components/ProductCard.vue";
export default {
    name: 'App',
    components: {ProductCard, MyHeader}
}
</script>

<style>

* {
    margin: 0;
    box-sizing: border-box;
}

</style>