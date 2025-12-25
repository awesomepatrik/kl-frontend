<template>
    <!-- Changed "absolute" class to "fixed" to fix modal scroll issue -->
    <div :class="hidden" class="fixed z-40 inset-0 flex flex-col items-center justify-center bg-gray-700 bg-opacity-50 backdrop-blur-sm px-4 lg:px-0">
        <div v-if="props.showThumbnail && props.isOpen" class="z-10 -mb-10 lg:-mb-14 flex items-center justify-center text-center w-[80px] lg:w-[120px] h-[80px] lg:h-[120px] rounded-full bg-[#8737D8] text-[30px] lg:text-[60px] text-white border-4 border-white">
            <Avatar
                v-model="user"
                :size="113"
            />
        </div>
        <div class="mx-4 bg-white rounded-3xl shadow-xl transition-opacity transition-transform duration-300 max-h-[calc(100vh-60px)] overflow-hidden" :class="wrapperClass">
            <div class="flex w-full justify-end items-start">
                <svg v-if="!props.hideClose" width="93" height="77" viewBox="0 0 93 77" fill="none" xmlns="http://www.w3.org/2000/svg" class="cursor-pointer rounded-tr-3xl" @click="closeClick">
                    <mask id="mask0_2418_38045" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="93" height="77">
                        <rect width="93" height="77" rx="20" fill="white"/>
                    </mask>
                    <g mask="url(#mask0_2418_38045)">
                        <circle cx="77.5" cy="15.5" r="46.5" fill="#1F70D2"/>
                        <path d="M70.3844 22.0706L56.2423 36.2128" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M56.243 22.0706L70.3852 36.2128" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                </svg>
            </div>
            <div :class="contentClass">
                <slot/> 
            </div>

        </div>
    </div>
</template>

<script setup>
    import Avatar from '@/components/common/Avatar.vue'
    import {ref, computed, watch} from 'vue'
    import { useStore } from 'vuex'
    const props = defineProps({
        isOpen:Boolean,
        wrapperClass:{
            type:String,
            default:''
        },
        contentClass:{
            type:String,
            default:''
        },
        closeClick:{
            type: Function,
            default: () =>{

            }
        },
        hideClose:{
            type:Boolean,
            default:false
        },
        showThumbnail:{
            type: Boolean,
            default: false
        },
        userDetails: {
            type: Object,
            default: {}
        }
    })

    const store = useStore()
    const user = computed(
        () => Object.keys(props.userDetails).length === 0 ? 
        store.state.global.user : props.userDetails
    )
    const opacity = ref('')
    const translateY = ref('-translate-y-full')
    const hidden = ref('hidden')

    watch(()=> props.isOpen, (newVal, oldVal) => {
        if(newVal){
            hidden.value = ''
            setTimeout(() =>{
                opacity.value = ''
                translateY.value = ''
            },100);
            
        }else{
            translateY.value = '-translate-y-full'
            setTimeout(() => opacity.value = 'opacity-0', 100 );
            setTimeout(() => hidden.value = 'hidden' , 300 );
        }
    })

    const wrapperClass = computed(() =>{
        return [
            props.wrapperClass !== '' ? props.wrapperClass : 'w-full md:w-3/6 lg:w-2/6' ,
            opacity.value.toString(),
            translateY.value.toString()
        ]
    })

    const contentClass = computed(() =>{
        return [
            'w-full max-h-[calc(100vh-120px)] overflow-hidden overflow-y-auto',
            props.contentClass
        ]
    })
</script>

<style scoped>
    .scrollbar::-webkit-scrollbar-track {
        /* background: #f7f4ed; */
        background-color: rgb(17 24 39 )
    }

    .scrollbar::-webkit-scrollbar-thumb {
        @apply bg-blue-500;
        border-radius: 10px;
    }

    .scrollbar::-webkit-scrollbar-thumb:hover {
        /* background: #c0a0b9; */
        background: white;
    }
</style>