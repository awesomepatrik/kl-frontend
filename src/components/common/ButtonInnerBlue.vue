<template>
    <template v-if="props.to === ''">
        <button @click="props.handleClick" :class="btnClass" :type="props.type" :disabled="props.disabled  || props.showSpinner">
            <template v-if="!props.showSpinner">
                <slot/>
            </template>
            
            <template v-else>
                <Spinner :show-text="false" size="5"/> Processing...
            </template>
        </button>
    </template>

    <template v-else>
        <router-link :to="{name: props.to}" :class="btnClass">
            <template v-if="!props.showSpinner">
                <slot/>
            </template>

            <template v-else>
               <Spinner :show-text="false" size="5"/> Processing...
            </template>
        </router-link>
    </template>

</template>

<script setup>
    import {computed} from 'vue'
    import { useRouter } from 'vue-router'
    import Spinner from '@/components/Spinner.vue'

    const props = defineProps({
        handleClick:{
            type:Function,
            default: () =>{
            }
        },
        addClass:{
            type:String,
            default:''
        },
        to:{
            type:String,
            default:''
        },
        type:{
            type:String,
            default:'button'
        },
        disabled:{
            type:Boolean,
            default:false
        },
        showSpinner:{
            type:Boolean,
            default:false
        }
    })

    const btnClass = computed(() => {
        const overRideClass = {
            height: props.addClass.includes('h-') ? '' : 'h-[50px]',
            font: props.addClass.includes('font-') ? '' : 'font-semibold'
        }
        
        return [
            'flex items-center justify-center gap-1 text-[11px] md:text-[13px] tracking-[0.05em] text-white rounded-lg relative focus:outline-none bg-btn-blue',
            props.disabled ? 'opacity-50' : 'opacity-100',
            props.addClass,
            Object.keys(overRideClass).map((key) => overRideClass[key])
        ]
    })
</script>

<style scoped>
   
</style>