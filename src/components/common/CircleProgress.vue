<template>
     <div :class="'relative w-'+ props.size + ' h-'+ props.size" v-bind:style="'--percentage:' + currentPercentage">
        <svg
            x="0px"
            y="0px"
            viewBox="0 0 397.6 435.3"
            enable-background="new 0 0 397.6 435.3"
            xml:space="preserve"
            class="absolute left-0"
        >
        <circle
            class="circle-bg"
            cx="198.3"
            cy="217.3"
            r="139.2"
            transform="rotate(270 198.3 217.3)"
            />    

        <circle
            class="circle"
            cx="198.3"
            cy="217.3"
            r="139.2"
            transform="rotate(270 198.3 217.3)"
            />               
    </svg>
    </div>
</template>

<script setup>
    import { watch, ref } from 'vue'
    const props = defineProps({
        percent:{
            type:[Number, String],
            default:0
        },
        size:{
            default:{
                type: [String,Number],
                default:9
            }
        }
    })

    const currentPercentage = ref(props.percent ? props.percent : 1)

    watch(() => props.percent, (newVal, oldVal) =>{
        currentPercentage.value = newVal
    })
</script>

<style lang="scss" scoped>
    $pi: 3.14159265358979;
    $Twopi: $pi * 2;

    $circumference: calc(#{$Twopi} * 139);
    $arc-length-percent: var(--percentage);
    
    .circle {
        fill: none;
        stroke-width: 25px;
        stroke: lightgrey;
        //0.5 - 50% 
        stroke-dasharray: calc(#{$arc-length-percent} * #{$circumference}) $circumference;
        z-index: 1;
    }

    .circle-bg {
        fill: none;
        stroke-width: 20px;
        stroke: rgba(31, 112, 210);
        z-index: 0;
    }
</style>