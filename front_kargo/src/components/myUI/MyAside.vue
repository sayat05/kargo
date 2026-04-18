<template>
    <aside v-if="!isShow" class="p-4 bg-gray-500 min-h-screen text-white flex flex-col gap-5">
        <div class="flex justify-end">
            <option-icon @click="isShow = !isShow"/>
        </div>
        <slot/>
    </aside>
    
    <div v-else class="p-4">
        <option-icon @click="isShow = !isShow"/>
    </div>
</template>

<script>
import OptionIcon from "@/components/icons/OptionIcon.vue";

export default {
    name: "MyAside",
    components: {OptionIcon},
    data() {
        return {
            isShow: false
        }
    }
}
</script>

<style scoped>

</style>