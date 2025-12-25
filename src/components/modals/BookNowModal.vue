<template>
<div class="fixed transition duration-150 ease-in-out z-30 inset-0 overflow-y-auto" :class="!bookNowModal ? 'hidden' : ''" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm" aria-hidden="true"></div>
        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
            <button class="absolute right-0 pt-4 pb-4 px-5 text-white bg-blue-600 hover:bg-blue-700 rounded-bl-full" @click="toggleModal()">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            </button>
            
            <div class="bg-white p-8 pt-10 pb-4 items-center">
                <div class="text-center mt-4 mb-3">
                    <p class="text-2xl font-medium text-gray-900">予約しますか？</p>
                </div>
                <div class="flex mt-6 mb-1 border-t-2 border-b-2 p-3">
                    <p class="flex-1 text-sm font-medium text-gray-900">Course</p>
                    <p class="text-sm text-right font-medium text-gray-900">Frontend</p>
                </div>
                <div class="flex mb-1 border-b-2 p-3">
                    <p class="flex-1 text-sm font-medium text-gray-900">Subject</p>
                    <p class="text-sm text-right font-medium text-gray-900">HTML</p>
                </div>
                <div class="flex mb-1 border-b-2 p-3">
                    <p class="flex-1 text-sm font-medium text-gray-900">Date</p>
                    <p class="text-sm text-right font-medium text-gray-900">04/27/2020 - Monday</p>
                </div>
                <div class="flex mb-1 border-b-2 p-3">
                    <p class="flex-1 text-sm font-medium text-gray-900">Time</p>
                    <p class="text-sm text-right font-medium text-gray-900">13:00 ~ 14:00</p>
                </div>
                <div class="flex mb-1 border-b-2 p-3">
                    <p class="text-sm font-medium text-gray-900">Points Cost</p>
                    <div class="flex flex-1 justify-end items-center">
                        <div class="w-4 h-4 rounded-full bg-yellow-400 mr-1"></div>
                        <p class="text-sm text-right font-medium text-gray-900 mr-2">800</p>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                        <div class="w-4 h-4 rounded-full bg-yellow-400 ml-2 mr-1"></div>
                        <p class="text-sm text-right font-medium text-gray-900">700</p>
                    </div>
                </div>
                <div class="flex mb-1 border-b-2 p-3">
                    <p class="flex-1 text-sm font-medium text-gray-900">Student’s Memo</p>
                    <input type="text" placeholder="Place your notes here..">
                </div>
                <div class="mt-6 mb-4 grid grid-cols-2 gap-6">
                    <button ype="button" class="text-blue-600 bg-white border border-blue-600 hover:bg-blue-600 hover:text-white focus:ring-4 focus:ring-blue-300 font-medium rounded-md text-sm px-3 py-3 text-center">
                        Cancel
                    </button>
                    <button ype="button" class="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-md text-sm px-3 py-3 text-center">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, onMounted } from 'vue'
import useEmitter from '@/composables/useEmitter'
import { useRouter, RouterLink } from 'vue-router'

const store = useStore()
const emitter = useEmitter()
const router = useRouter()

const bookNowModal = ref(false)
const schema = {
    email: 'required|email'
}


function toggleModal() {
    bookNowModal.value = !bookNowModal.value
}

onMounted(() => {
    emitter.on('toggle-book-now-modal', () => {
        toggleModal()
    })
})

</script>