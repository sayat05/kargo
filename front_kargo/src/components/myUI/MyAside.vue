<template>
    <div class="h-full flex flex-col overflow-hidden relative">
        
        <div v-if="!isOpen" class="!p-4 flex justify-end">
            <option-icon 
                @click="isOpen = true" 
                class="cursor-pointer text-black hover:scale-110"/>
        </div>

        <div v-else class="flex-1 flex flex-col bg-gray-500 h-full overflow-hidden shadow-2xl">
            <div class="!p-4 flex justify-end shrink-0">
                <option-icon 
                    @click="isOpen = false" 
                    class="cursor-pointer text-white"/>
            </div>

            <aside class="flex-1 !p-6 text-white overflow-y-auto">
                <slot/>
            </aside>
        </div>
    </div>
</template>

<script>
import OptionIcon from "@/components/icons/OptionIcon.vue";

export default {
    name: "MyAside",
    components: {OptionIcon},
    data() {
        return {
            isOpen: true
        }
    }
}
</script>

<style scoped>
aside::-webkit-scrollbar {
    width: 4px;
}
aside::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.2);
    border-radius: 10px;
}
</style>
