<template>
    <div class="flex min-h-screen w-full">
        <div class="flex flex-col flex-1">
            <my-header/>
            <main class="flex-1 bg-gray-100">
                <router-view/>
            </main>
        </div>
    </div>
</template>

<script>
import MyHeader from "@/components/myUI/MyHeader.vue";
import MyAside from "@/components/myUI/MyAside.vue";

export default {
    name: 'App',
    components: {
        MyHeader,
        MyAside
    },
}
</script>

<style>
* {
    margin: 0;
    box-sizing: border-box;
}
</style>
