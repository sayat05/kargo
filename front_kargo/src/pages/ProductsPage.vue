<template>
    <div class="flex h-[calc(100vh-5rem)] overflow-hidden bg-gray-50">
        
        <div class="w-[12.5vw] shrink-0 h-full z-20">
            <my-aside>
                <div class="space-y-8">
                    <div>
                        <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 !mb-4">Категории</h3>
                        <ul class="space-y-3">
                            <li class="text-sm text-gray-200 hover:text-white cursor-pointer flex items-center gap-2">
                                <span class="w-1.5 h-1.5 bg-blue-400 rounded-full"></span> Все товары
                            </li>
                            <li class="text-sm text-gray-400 hover:text-white cursor-pointer transition-colors">Электроника</li>
                            <li class="text-sm text-gray-400 hover:text-white cursor-pointer transition-colors">Одежда и обувь</li>
                            <li class="text-sm text-gray-400 hover:text-white cursor-pointer transition-colors">Дом и сад</li>
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 !mb-4">Цена</h3>
                        <div class="flex items-center gap-2">
                            <input type="text" placeholder="от" class="w-full bg-gray-600 border-none rounded !p-2 text-xs text-white">
                            <input type="text" placeholder="до" class="w-full bg-gray-600 border-none rounded !p-2 text-xs text-white">
                        </div>
                    </div>

                    <button class="w-full !py-3 bg-blue-600 hover:bg-blue-700 rounded text-xs font-bold uppercase tracking-widest transition-colors !mt-4">
                        Применить
                    </button>
                </div>
            </my-aside>
        </div>

        <main class="w-[75vw] shrink-0 h-full overflow-y-auto bg-white border-x border-gray-100">
            <div class="!px-10 !py-12">
                <div class="flex flex-col md:flex-row justify-between items-center !mb-12 gap-6">
                    <div class="w-full max-w-xl relative">
                        <my-input 
                            v-model="search" 
                            type="text" 
                            placeholder="Найти на Kargo..." 
                            class="!w-full !pl-4 !pr-10 !py-4 shadow-sm border-gray-200 focus:border-blue-500 transition-all"/>
                        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                    </div>
                    
                    <div class="flex gap-4 shrink-0">
                        <select class="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 !p-2.5">
                            <option>Сначала дешевые</option>
                            <option>Сначала дорогие</option>
                            <option>По рейтингу</option>
                        </select>
                    </div>
                </div>

                <div class="flex items-baseline gap-4 !mb-8">
                    <h2 class="text-3xl font-black text-gray-900 uppercase">Все товары</h2>
                    <span class="text-gray-400 font-medium">1,240 позиций</span>
                </div>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                    <product-card v-for="i in 12" :key="i" class="transform hover:-translate-y-2 transition-transform duration-300"/>
                </div>

                <div class="!mt-20 flex justify-center gap-2">
                    <button class="w-10 h-10 flex items-center justify-center rounded border !bg-gray-800 text-white font-bold text-sm">1</button>
                    <button class="w-10 h-10 flex items-center justify-center rounded border hover:bg-gray-100 text-gray-600 font-bold text-sm">2</button>
                    <button class="w-10 h-10 flex items-center justify-center rounded border hover:bg-gray-100 text-gray-600 font-bold text-sm">3</button>
                    <span class="!mx-2 text-gray-400">...</span>
                    <button class="w-10 h-10 flex items-center justify-center rounded border hover:bg-gray-100 text-gray-600 font-bold text-sm">12</button>
                </div>
            </div>
        </main>

        <div class="w-[12.5vw] shrink-0 h-full bg-gray-50/50"></div>

    </div>
</template>

<script>
import ProductCard from "@/components/ProductCard.vue";
import MyInput from "@/components/myUI/MyInput.vue";
import MyAside from "@/components/myUI/MyAside.vue";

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
main::-webkit-scrollbar {
    width: 8px;
}
main::-webkit-scrollbar-track {
    background: #f1f1f1;
}
main::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 4px;
}
main::-webkit-scrollbar-thumb:hover {
    background: #aaa;
}
</style>
