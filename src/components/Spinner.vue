<template>
    <div class="flex flex-col items-center gap-2 w-auto justify-center font-[600] text-[11px] md:text-[13px]">
        <div :class="spinnerClass">
            <div id="loading" :class="spinnerClass" v-bind:style="'--spin-color:' + spinnerColor"></div>
        </div>
        <template v-if="showText">
            Loading...
        </template>
       
    </div>
</template>
<script setup>
    import { computed } from 'vue';
    const props = defineProps({
        size:{
            type:[String,Number],
            default:8
        },
        spinnerColor:{
            type:String,
            default:'#fff'
        },
        showText: {
            type: Boolean,
            default: true
        }
    })

    const spinnerClass = computed(() =>{
        return 'flex items-center w-'+props.size + ' h-'+ props.size
    })

</script>
<style scoped>
    #loading {
        display: inline-block;
        width:100%;
        height:100%;
        border: 3px solid rgba(255,255,255,.3);
        border-radius: 50%;
        border-top-color: var(--spin-color);
        animation: spin 1s ease-in-out infinite;
        -webkit-animation: spin 1s ease-in-out infinite;
    }

    @keyframes spin {
        to { -webkit-transform: rotate(360deg); }
    }
    @-webkit-keyframes spin {
        to { -webkit-transform: rotate(360deg); }
    }
</style>