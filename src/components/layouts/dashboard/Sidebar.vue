<template>
    <!--Desktop Sidebar-->
    <aside v-if="user" class="sticky top-0 h-screen hidden md:block flex-shrink-0 w-[256px] bg-gray-900 z-40">
        <SideBarContent/>
    </aside>

    <!--Mobile Sidebar-->
    <aside
        v-if="user" 
        class="fixed top-0 right-0 h-screen flex-shrink-0 h-full md:hidden bg-gray-900 w-[256px] z-40 transition duration-150 ease-in-out"
        :class="[{'translate-x-0': isSidebarOpen}, {'translate-x-full': !isSidebarOpen}]"
    >
        <SideBarContent/>
    </aside>
    
</template>

<script setup>
    import { useStore } from 'vuex'
    import { computed } from 'vue'
    import SideBarContent from '@/components/layouts/dashboard/SidebarContent.vue'

    const store = useStore()
    const isSidebarOpen = computed(() => store.state.global.isSidebarOpen)
    const user = computed(() => store.state.global.user)

</script>