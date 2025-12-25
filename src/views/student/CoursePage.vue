<template>
<div class="mb-2">
	<div class="w-full">
        <div class="w-full p-8 bg-white rounded-lg border border-gray-200 shadow-md">
            <div class="text-center">
                <p>Web ベーシック</p>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, watch, onMounted } from 'vue'
import useEmitter from '@/composables/useEmitter'

const store = useStore()
const emitter = useEmitter()

const videoList = computed(() => store.state.student.videoList)

const category = ref(1)
const subject = ref(1)

const videoListPerSubject = ref([
    {
        title: 'HTML&CSS (Webベーシックコース)',
        time: '5:32',
        status: 1
    }, {
        title: 'HTMLをはじめる前に',
        time: '10:32',
        status: 1
    }
])

onMounted(() => {
    // Get getVideoList
	store.dispatch('getVideoList')
})

</script>