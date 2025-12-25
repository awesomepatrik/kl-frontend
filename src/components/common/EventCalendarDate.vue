<template>
     <div v-if="dateValue" class="flex flex-col min-w-[80px]">
        <div class="flex justify-center item-center bg-gray-100 rounded-t-lg py-1 px-3">
            <h2 
                class="font-[600] text-[24px]"
                :class="moment(new Date()).format('MM/DD/YYYY') === moment(dateValue).format('MM/DD/YYYY') ? 'text-lime-600' : 'text-btn-blue'"
            > 
                {{ moment(dateValue).format('MM/DD') }}
            </h2>
        </div>
        <div 
            class="px-2 py-1 font-[600] text-[13px] tracking-wider text-white text-center w-full rounded-b-lg uppercase"
            :class="moment(new Date()).format('MM/DD/YYYY') === moment(dateValue).format('MM/DD/YYYY') ? 'bg-lime-600' : 'bg-btn-blue'"
        >
            {{ moment(new Date()).format('MM/DD/YYYY') === moment(dateValue).format('MM/DD/YYYY') ? 'Today' : moment(dateValue).format('YYYY') }}
        </div>
    </div>
</template>

<script setup>
    import moment from 'moment-timezone'
    import { ref, watch } from 'vue'

    const props = defineProps({
        date: {
            type: [String, Date],
            default: new Date()
        }
    })

    const dateValue = ref(props.date)

    watch(() => props.date, (newVal, oldVal) => {
        dateValue.value = newVal
    })
</script>