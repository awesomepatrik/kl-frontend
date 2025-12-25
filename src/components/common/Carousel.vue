<template>
    <div v-if="showFeature" class="flex flex-col w-full gap-4 bg-white pb-4">
        <div class="relative w-full flex flex-shrink-0 overflow-hidden">
            
            <div class="flex relative h-[100px] md:h-[150px] lg:h-[400px] w-full ">
                <template v-for="(image, index) in images" :key="index">
                    <Transition v-if="image.to == 'url'">
                        <img v-if="currentIndex == index + 1" :src="getImageUrl(image.src)" :alt="image.alt" class="animate-fade absolute left-0 top-0 h-full w-full object-fit lg:object-contain rounded-lg cursor-pointer" @click="gotoUrl(image.url)"/>
                    </Transition>
                    <Transition v-else>
                        <img v-if="currentIndex == index + 1" :src="getImageUrl(image.src)" :alt="image.alt" class="animate-fade absolute left-0 top-0 h-full w-full object-fit lg:object-contain rounded-lg cursor-pointer" @click="gotoPlan"/>
                    </Transition>
                </template>
            </div>
           
            <button @click="back()"
                class="absolute left-7 lg:left-14 top-1/2 -translate-y-1/2 w-7 lg:w-11 h-7 lg:h-11 flex justify-center items-center rounded-full shadow-md z-10 bg-gray-100 hover:bg-gray-200">
                <svg class="w-4 lg:w-8 h-4 lg:h-8 font-bold transition duration-500 ease-in-out transform motion-reduce:transform-none text-gray-500 hover:text-gray-600 hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7">
                    </path>
                </svg>
            </button>

            <button @click="next()"
                class="absolute right-7 lg:right-14 top-1/2 -translate-y-1/2 w-7 lg:w-11 h-7 lg:h-11 flex justify-center items-center rounded-full shadow-md z-10 bg-gray-100 hover:bg-gray-200">
                <svg class="w-4 lg:w-8 h-4 lg:h-8 font-bold transition duration-500 ease-in-out transform motion-reduce:transform-none text-gray-500 hover:text-gray-600 hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        </div>

        <div class="flex w-full items-center justify-center gap-3">
            <template v-for="(n, index) in images.length" :key="index">
                <div class="bg-btn-blue cursor-pointer" 
                    :class="currentIndex == index + 1 ? 'w-6 h-2 rounded-lg' : 'w-2 h-2 opacity-40 rounded-full'"
                    @click="selectIndex(index + 1)"
                ></div>
            </template>
        </div>
    </div>
    
</template>

<script setup>
    import { onMounted, ref, computed } from 'vue'
    import { hasFeature } from '../../helpers/feature-flag'
    import { useRouter } from 'vue-router'
    import { useStore } from 'vuex'

    const router = useRouter()
    const store = useStore()

    const user = computed(() => store.state.global.user)
    const images = ref([])
    const currentIndex = ref(1)
    const interval = ref(null)
    const showFeature = ref(false)

    function getImageUrl(name) {
        return new URL(`../../assets/images/carousel/${name}`, import.meta.url).href
    }

    function backIndex(){
        if (currentIndex.value > 1) {
            currentIndex.value = currentIndex.value - 1;
        }
    }

    function nextIndex(){
        if (currentIndex.value < images.value.length) {
            currentIndex.value = currentIndex.value + 1;
        } else if (currentIndex.value <= images.value.length){
            currentIndex.value = images.value.length - currentIndex.value + 1
        }
    }

    function back(){
        backIndex()
        clearInterval(interval.value)
        interval.value = setInterval(nextIndex, 5000)
    }

    function next(){
        nextIndex()
        clearInterval(interval.value)
        interval.value = setInterval(nextIndex, 5000)
    }

    function selectIndex(index){
        currentIndex.value = index
        clearInterval(interval.value)
        interval.value = setInterval(next, 5000)
    }

    function gotoPlan() {
        router.push({
            name: 'student_upgrade_plan'
        })
    }

    function gotoUrl(url) {
        window.location.href = url
    }

    onMounted(() => {
        if(!import.meta.env.PROD || hasFeature('CAROUSEL')){

            if(user.value.account_type.is_subscription_based){
                images.value.push(
                    {
                        src : 'banner2.jpg',
                        alt: 'Picture 1',
                        to: 'url',
                        url: 'https://kredo.jp/online/'
                    },
                    {
                        src : 'banner1.png',
                        alt: 'Picture 2',
                        to: 'plan'
                    }
                )
            }else
                images.value.push(
                    {
                        src: 'non_subscribe.png',
                        alt: 'Picture 1',
                        to: 'plan'
                    }
                )
                
            showFeature.value = true
            interval.value = setInterval(next, 5000)
        }
    })
</script>

<style scoped>
    .v-enter-active,
    .v-leave-active {
        transition: opacity 0.5s ease;
    }

    .v-enter-from,
    .v-leave-to {
        opacity: 0;
    }
</style>