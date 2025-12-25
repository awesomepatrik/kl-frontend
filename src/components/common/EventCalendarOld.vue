<!--
    Author: Patrik Patal
    Created Date: 8/11/2023
-->
<template>
    <div class="flex flex-col w-full">
        <DatePickerInterval v-model="datePickerRange" @onChange="onchangeDate"/>
        <EventCalendarViewWeek 
            :event="events" 
            :display-timezone="props.displayTimezone" 
            :initial-date="initialDate" 
            :show-spinner="loading"
            @onClick="onClick"
            @onClickDelete="onClickDelete"
            @getDateRange="getDateRange"
        />
    </div>
</template>

<script setup>
    import moment from 'moment-timezone'
    import { computed, onMounted, ref, watch } from 'vue'
    import { useStore } from 'vuex'
    import DatePickerInterval from '@/components/common/DatePickerInterval.vue'
    import EventCalendarViewWeek from '@/components/common/EventCalendarViewWeek.vue'
    import Spinner from '@/components/Spinner.vue'

    const props = defineProps({
        events: {
            type: Array,
            default: []
        },
        displayTimezone: {
            type: String,
            default: null
        },
        initialDate: {
            tye: String,
            default: null
        },
        showSpinner:{
            type: Boolean,
            default: false
        }
    })

    
    const emit = defineEmits(['onClick', 'onClickDelete', 'initialDateRange', 'getDateRange'])

    const dateRanges = ref({
        start: moment().startOf('week').format('YYYY-MM-DD'),
        end: moment().endOf('week').format('YYYY-MM-DD')
    })
    const datePickerRange = ref({
        from: null,
        to: null
    })
    const initialDate = ref(props.initialDate)
    const loading = ref(props.showSpinner)

    function onClick(e){
        emit('onClick', e)
    }

    function onClickDelete(e){
        emit('onClickDelete', e)
    }

    function getDateRange(e){
        emit('getDateRange', e)
    }

    function onchangeDate(event){
        dateRanges.value.start = moment(new Date(event.from)).format('YYYY-MM-DD')
        dateRanges.value.end = moment(new Date(event.to)).format('YYYY-MM-DD')
        initialDate.value = event.from
        emit('getDateRange', dateRanges.value)
    }
    

    watch(() => props.initialDate, (newVal, oldVal) => {
        datePickerRange.value.from = moment(newVal).format('MM/DD/YYYY')
        datePickerRange.value.to = moment(newVal).add(6, 'days').format('MM/DD/YYYY')
    })

    watch(() => props.showSpinner, (newVal, oldVal) => {
        loading.value = newVal
    })


</script>

<style scoped>
    .event-card-bg-available {
        @apply bg-green-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-green-500;
    }

    .event-card-bg-available-student {
        @apply bg-white text-black border-l-[0.3rem] border-blue-500;
        @apply border-r-[0.1rem] border-blue-500;
        @apply border-t-[0.1rem] border-blue-500;
        @apply border-b-[0.1rem] border-blue-500;
    }

    .event-card-bg-available-student-disabled {
        @apply bg-white text-black border-l-[0.3rem] border-green-500 opacity-70;
        @apply border-r-[0.1rem] border-blue-500;
        @apply border-t-[0.1rem] border-blue-500;
        @apply border-b-[0.1rem] border-blue-500;
        pointer-events: none;
    }

    .event-card-bg-attended {
        @apply bg-green-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-green-500;
    }

    .event-card-bg-confirm {
        @apply bg-blue-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-blue-500;
    }

    .event-card-bg-noshow {
        @apply bg-yellow-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-yellow-500;
    }

    .event-card-bg-cancel {
        @apply bg-red-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-red-500;
    }

    .event-card-bg-disabled {
        @apply bg-green-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-green-500 opacity-70 cursor-none;
    }

    .event-card-bg-attended-disabled {
        @apply bg-green-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-green-500;
        pointer-events: none;
    }

    .event-card-bg-confirm-disabled{
        @apply bg-blue-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-blue-500;
        pointer-events: none;
    }

    .event-card-bg-noshow-disabled{
        @apply bg-yellow-100 text-black border-l-[0.3rem] border-t-0 border-b-0 border-r-0 border-yellow-500;
        pointer-events: none;
    }

    .event-card-bg-waiting-for-feedback-student {
        @apply bg-[#EDEDED] text-black border-l-[0.3rem] border-black border-black;
        pointer-events: none;
    }

    .event-card-bg-waiting-for-feedback-teacher {
        @apply bg-[#EDEDED] text-black border-l-[0.3rem] border-black border-black;
    }
</style>