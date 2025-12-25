<template>
    <div class="flex flex-col w-full">        
        <div class="content-section w-full bg-white mt-6">
            <MentoringManagement :show-container="false"/>
        </div>
    </div>
</template>

<script setup>
    import {computed, onMounted, ref} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import MentoringManagement from '@/components/for-students/MentoringManagements.vue'

    const route = useRoute()
    const store = useStore()
    const user = computed(() => store.state.global.user)

    const howToUseAMentoringTab = false

    onMounted(async () => {
    })

</script>

<style scoped>

</style>