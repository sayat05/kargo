<template>
    <div
        class="max-w-sm min-h-100 max-h-auto rounded-lg p-3 overflow-hidden hover:shadow-lg border border-black-200 duration-300 hover:-translate-y-1">
        <img class="w-full h-auto object-cover"
             src="https://s.alicdn.com/@sc04/kf/H55c06848615a4909aa0b2dcd5cf9daceV.jpg_960x960q80.jpg" alt="">
        
        <div class="px-6 py-4">
            <div class="font-bold text-xl mb-2 text-gray-900">Card Title</div>
            <p class="text-gray-700 text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
            </p>
        </div>
        
        <div class="flex justify-end">
            <my-button>
                Detail
            </my-button>
        </div>
    
    </div>
</template>

<script>
import MyButton from "@/components/MyUI/MyButton.vue";
export default {
    name: "ProductCard",
    components: {
        MyButton
    }
}
</script>

<style scoped>

</style>