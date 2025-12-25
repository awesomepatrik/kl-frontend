<template>
    <transition name="toast">
        <div v-if="props.isOpen" :class="wrapperClass">
            <span v-if="props.message" class="text-[11px] md:text-[13px] font-semibold tracking-[0.1em] text-white">{{props.message}}</span>
            <div v-else v-html="props.html"></div>
        </div>
    </transition>
</template>

<script setup>
    import {computed} from 'vue'
    const props = defineProps({
        isOpen:{
            type: Boolean,
            default: false
        },
        type:{
            type:String,
            default: 'success'
        },
        message:{
            type: String,
            default: null
        },
        html: {
            type: String,
            default: null
        }
    })
    const wrapperClass = computed(() =>{
        return [
            'absolute top-5 flex w-full lg:w-[500px] rounded-lg py-3 px-10 justify-center z-40',
            props.type
        ]
    })
</script>

<style scoped>
    .toast-enter-from{
        opacity: 0;
        transform: translateY(-60px);
    }
    .toast-enter-to{
        opacity: 1;
        transform: translateY(0);
    }
    .toast-enter-active{
        transition: all 0.3s ease
    }

    .toast-leave-from{
        opacity: 1;
        transform: translateY(0);
    }
    .toast-leave-to{
        opacity: 0;
        transform: translateY(-60px);
    }
    .toast-leave-active{
        transition: all 0.3s ease
    }
    .success{
        background-color: #20C98C;
        color:#FFFFFF
    }
    .error{
        background-color: #D64545;
        color:#FFFFFF;
    }
</style>