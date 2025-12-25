<!--
    Author: Patrik Patal
    Created Date: 8/11/2023
-->
<template>
    <div class="flex flex-col w-full h-full">
        <div class="flex flex-col lg:flex-row w-full justify-between items-center relative gap-3 lg:gap-0">
            
            <div v-if="role === 'admin'" class="flex rounded-xl border border-gray-400 h-[35px] z-10 w-full justify-evenly lg:w-auto">
                <div v-for="(option, index) in calendarViewOptions" :key="index" 
                    class="w-full lg:w-auto h-full flex items-center"
                >
                    <button @click="selectView(option.value)" 
                        class="text-[10px] lg:text-[12px] font-[600] text-center p-1 w-full h-full px-2 border-l border-gray-400" 
                        :class="[
                            {'bg-blue-400 text-white shadow-inner' : dateSelectType === option.value}, 
                            {'bg-gray-100' : dateSelectType !== option.value}, 
                            {'rounded-l-xl border-none' : index === 0 }, 
                            {'rounded-r-xl' : (index + 1) === calendarViewOptions.length}
                        ]"
                        :disabled="loading"
                    >
                        {{ option.text }}
                    </button>
                </div>
            </div>
            <DatePickerInterval v-if="datePickerRange.from" class="w-full lg:absolute" v-model="datePickerRange" @onChange="onchangeDate" :type="dateSelectType" :disabled="loading"/>
            <DatePicker v-if="dateSelectType === 4" v-model="datePickerValue" @onChange="onChangeDatePicker" input-class="h-[40px]" class="w-[140px] hidden lg:flex" :clearable="false"/>
        </div>

        <EventCalendarViewWeek v-if="dateSelectType === 1" 
            :events="events"
            :resources="resources"
            :display-timezone="props.displayTimezone" 
            :initial-date="props.initialDate"
            :show-spinner="loading"
            @onClick="onClick"
            @onClickDelete="onClickDelete"
            @onClickEmptyCell="onClickEmptyCell"
        />
        
        <EventCalendarViewTimeline v-if="dateSelectType === 4"
            :events="events"
            :resources="resources"
            :display-timezone="props.displayTimezone" 
            :initial-date="props.initialDate"
            :show-spinner="loading"
            @onClick="onClick"
            @onClickDelete="onClickDelete"
            @onClickEmptyCell="onClickEmptyCell"
        />


        <EventCalendarViewMonth v-if="dateSelectType === 2"
            :events="events"
            :resources="resources"
            :display-timezone="props.displayTimezone" 
            :initial-date="props.initialDate"
            :show-spinner="loading"
            @onClick="onClick"
            @onClickDelete="onClickDelete"
            @onClickEmptyCell="onClickEmptyCell"
        />
    </div>
</template>

<script setup>
    import moment from 'moment-timezone'
    import {onMounted, ref, watch, computed } from 'vue'
    import { useStore } from 'vuex'
    import DatePickerInterval from '@/components/common/DatePickerInterval.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import EventCalendarViewWeek from '@/components/common/EventCalendarViewWeek.vue'
    import EventCalendarViewTimeline from '@/components/common/EventCalendarViewTimeline.vue'
    import EventCalendarViewMonth from '@/components/common/EventCalendarViewMonth.vue'

    const props = defineProps({
        events: {
            type: Array,
            default: []
        },
        resources: {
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
        },
        view: {
            type: Number,
            default: 1
        }
    })

    const store = useStore()
    const role = computed(() => store.state.global.role)

    const emit = defineEmits(['getDateRange', 'onClickEmptyCell', 'onClick', 'onClickDelete'])
 
    const datePickerRange = ref({
        from: null,
        to: null
    })
    const datePickerValue = ref(moment(new Date()).format('YYYY-MM-DD'))
    const dateRanges = ref({
        start: moment().format('YYYY-MM-DD'),
        end: moment().format('YYYY-MM-DD')
    })
    const events = ref(props.events)
    const resources = ref(props.resources)
    const loading = ref(props.showSpinner)
    const calendarView = ref(parseInt(props.view))
    const calendarViewOptions = ref([
        { value: 4, text: 'Daily' },
        { value: 1, text: 'Weekly' },
        { value: 2, text: 'Monthly' },
    ])
    const dateSelectType = ref(props.view)

    //event handlers
    function onClick(e){
        emit('onClick', e)
    }

    function onClickDelete(e){
        emit('onClickDelete', e)
    }

    function onClickEmptyCell(e){
        emit('onClickEmptyCell', e)
    }

    function onchangeDate(event){
        dateRanges.value.start = moment(new Date(event.from)).format('YYYY-MM-DD')
        dateRanges.value.end = moment(new Date(event.to)).format('YYYY-MM-DD')
        datePickerValue.value = moment(new Date(event.from)).format('YYYY-MM-DD')
        dateRanges.value.calendar_view = dateSelectType.value
        emit('getDateRange', dateRanges.value)
    }

    function onChangeDatePicker(event){
        dateRanges.value.start = moment(new Date(event)).format('YYYY-MM-DD')
        dateRanges.value.end = moment(new Date(event)).format('YYYY-MM-DD')
        dateRanges.value.calendar_view = dateSelectType.value
        datePickerRange.value = {
            from:  moment(event).format('MM/DD/YYYY'),
            to: moment(event).format('MM/DD/YYYY')
        }
        emit('getDateRange', dateRanges.value)
    }
    //end event handlers

    function initializeDateRanges(){
        switch(dateSelectType.value){
            case 1:
                dateRanges.value.start  = moment(dateRanges.value.start).startOf('week').format('YYYY-MM-DD').toString()
                dateRanges.value.end = moment(dateRanges.value.start).endOf('week').format('YYYY-MM-DD').toString()
                datePickerRange.value.from = moment(dateRanges.value.start).startOf('week').format('MM/DD/YYYY')
                datePickerRange.value.to = moment(dateRanges.value.start).endOf('week').format('MM/DD/YYYY')
                break
            case 2:
                dateRanges.value.start  = moment(dateRanges.value.start).startOf('month').format('YYYY-MM-DD').toString()
                dateRanges.value.end = moment(dateRanges.value.start).endOf('month').format('YYYY-MM-DD').toString()
                datePickerRange.value.from = moment(dateRanges.value.start).startOf('month').format('MM/DD/YYYY')
                datePickerRange.value.to = moment(dateRanges.value.start).endOf('month').format('MM/DD/YYYY')
                break
            case 4:
                dateRanges.value.start  = moment(dateRanges.value.start).format('YYYY-MM-DD').toString()
                dateRanges.value.end = moment(dateRanges.value.start).format('YYYY-MM-DD').toString()
                datePickerRange.value.from = moment(dateRanges.value.start).format('MM/DD/YYYY')
                datePickerRange.value.to = moment(dateRanges.value.start).format('MM/DD/YYYY')
                break
            default :
                dateRanges.value.start  = moment(dateRanges.value.start).startOf('week').format('YYYY-MM-DD').toString()
                dateRanges.value.end = moment(dateRanges.value.start).endOf('week').format('YYYY-MM-DD').toString()
                datePickerRange.value.from = moment(dateRanges.value.start).startOf('week').format('MM/DD/YYYY')
                datePickerRange.value.to = moment(dateRanges.value.start).endOf('week').format('MM/DD/YYYY')
                break
        }
    }

    function selectView(view){
        dateSelectType.value = view
        dateRanges.value.calendar_view = view
        initializeDateRanges()
        emit('getDateRange', dateRanges.value)
    }

    onMounted(() => {
        if(props.initialDate){
            datePickerRange.value.from = moment(props.initialDate).format('MM/DD/YYYY')
            datePickerRange.value.to = moment(props.initialDate).format('MM/DD/YYYY')
            dateRanges.value.start = props.initialDate
            dateRanges.value.end = props.initialDate
            datePickerValue.value = props.initialDate
            dateSelectType.value = parseInt(props.view)
        }else{
            datePickerRange.value.from = moment().format('MM/DD/YYYY')
            datePickerRange.value.to = moment().format('MM/DD/YYYY')
            dateRanges.value.start = moment().format('YYYY-MM-DD')
            dateRanges.value.end = moment().format('YYYY-MM-DD')
        }
        initializeDateRanges()
    
    })

    watch(() => props.events, (newVal, oldVal) =>{
        const schedules = newVal.map((item) => {
            if(role.value === 'teacher'){
                item.start = moment(item.start).tz('Asia/Manila').format('YYYY-MM-DD HH:mm:ss')
                item.end = moment(item.end).tz('Asia/Manila').format('YYYY-MM-DD HH:mm:ss')
            }else if(role.value === 'student'){
                //event case
                if(item.type && item.type === 'event'){
                    item.start = moment(item.start).tz('Asia/Manila').format('YYYY-MM-DD HH:mm:ss')
                    item.end = moment(item.end).tz('Asia/Manila').format('YYYY-MM-DD HH:mm:ss')
                }else{
                    item.start = moment(item.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm:ss')
                    item.end = moment(item.end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm:ss')
                }   
            }else if(role.value === 'admin'){
                item.start = moment(item.start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('YYYY-MM-DD HH:mm:ss')
                item.end = moment(item.end).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('YYYY-MM-DD HH:mm:ss')
            }
                
            return item
        })
       
        events.value = schedules
    })

    watch(() => props.resources, (newVal, oldVal) => {
        resources.value = newVal
    })

    watch(() => props.initialDate, (newVal, oldVal) => {
        datePickerRange.value = {
            from : moment(newVal).format('MM/DD/YYYY'),
            to : moment(newVal).format('MM/DD/YYYY')
        }
        dateRanges.value.start = newVal
        dateRanges.value.end = newVal
        datePickerValue.value = newVal
        initializeDateRanges()
    })

    watch(() => props.showSpinner, (newVal, oldVal) => {
        loading.value = newVal
    })

    watch(() => props.view, (newVal, oldVal) => {
        dateSelectType.value = parseInt(newVal)
        calendarView.value  = newVal
    })
</script>

<style scoped>
    .event-card-unallocated-slot{
        @apply h-full w-full;
    }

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

    .event-card-available-admin {
        @apply bg-lime-100 text-black
    }

    .event-card-confirmed-admin {
        @apply bg-blue-200 text-black
    }
</style>

<style>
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

    .event-card-available-admin {
        @apply bg-lime-100 text-black
    }

    .event-card-confirmed-admin {
        @apply bg-blue-200 text-black
    }
</style>