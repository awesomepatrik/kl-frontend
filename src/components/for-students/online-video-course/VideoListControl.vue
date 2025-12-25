<template>
    <h2 class="text-2xl font-medium text-gray-900 mb-2">Photoshop のレッスン一覧</h2>
    <p class="text-sm font-light text-gray-400 mb-3">ビデオの内容が理解できたら、次のチャプターに進もう！</p>
    <ul class="w-full overflow-hidden overflow-y-auto">
        <li class="flex w-full justify-between bg-white hover:bg-gray-100 items-center border-2 rounded-lg mb-3" v-for="item in videoListPerSubject" :key="item.id">
            <div class="flex w-full justify-center items-center px-4">
                <button v-if="item.status == 1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                    </svg>
                </button>
                <!-- <button v-if="item.status == 2">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                    </svg>
                </button> -->
                <button class="flex items-center justify-center bg-blue-300 rounded-full ml-0.5 mr-0.5" v-if="item.status == 2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-9 w-9 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                </button>
                <button class="flex items-center justify-center bg-blue-200 rounded-full ml-0.5 mr-0.5" v-if="item.status == 0">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-9 w-9 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                    </svg>
                </button>
                <div class="flex-1 flex items-center p-2">
                    <div class="flex-1">
                        <h4 class="text-sm font-medium text-gray-800">{{ item.title }}</h4>
                        <p class="text-xs font-light text-gray-500">{{ item.time }}</p>
                    </div>
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" v-if="item.status == 1">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <a href="#" class="text-white bg-blue-500 hover:bg-blue-600 px-8 py-2 rounded-md" v-if="item.status == 2">レッスンを予約する</a>
                    </div>
                </div>
            </div>
        </li>
    </ul>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, watch, onMounted } from 'vue'

const store = useStore()

const videoListPerSubject = ref([
    {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 1, // played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 1, // played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 1, // played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 2, // playing
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 0, // not played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 0, // not played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 0, // not played
    }, {
        title: 'HTMLをはじめる前に',
        time: '5:32',
        status: 0, // not played
    }, 
])

</script>