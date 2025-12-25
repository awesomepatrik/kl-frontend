<template>
    <template v-if="props.to === ''">
        <button @click="props.handleClick" :class="btnClass" :type="props.type" :disabled="props.disabled || props.showSpinner">
             <template v-if="!props.showSpinner">
                <slot/>
            </template>
            
            <template v-else>
                <Spinner :show-text="false" spinner-color="#1F70D2"/> Processing...
            </template>
        </button>
    </template>

    <template v-else>
        <router-link :to="{name: props.to}" :class="btnClass">
             <template v-if="!props.showSpinner">
                <slot/>
            </template>
            
            <template v-else>
                <Spinner :show-text="false" spinner-color="#1F70D2"/> Processing...
            </template>
        </router-link>
    </template>
</template>

<script setup>
    import {computed} from 'vue'
    import Spinner from '@/components/Spinner.vue'

    const props = defineProps({
        handleClick:{
            type:Function,
            default: () =>{

            }
        },
        addClass:{
            type:String,
            default: ''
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
            'flex items-center justify-center gap-1 text-[11px] md:text-[13px] tracking-[0.05em] text-red-600 bg-white border border-red-600 rounded-lg relative focus:outline-none focus:opacity-70',
            props.disabled ? 'opacity-50' : 'opacity-100',
            props.addClass,
            Object.keys(overRideClass).map((key) => overRideClass[key])
        ]
    })

</script>

<style scoped>

</style>