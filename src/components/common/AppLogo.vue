<template>
    <img v-if="demoEI.includes(user.email)" alt="App Logo" src="../../assets/el-logo.png">
    <img v-else alt="App Logo" src="../../assets/kredo-logo-sidebar.png">
</template>

<script setup>
    import { ref, computed, onMounted } from 'vue'
    import { useStore } from 'vuex'

    const store = useStore()
    
    const user = computed(() => store.state.global.user)

    const demoEI = ref([
        'demo-english-innovations@mail.com'
    ])
</script>