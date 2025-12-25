<!--
    Author: Patrik Patal
    Created Date: 11/13/2024
-->
<template>
    <div class="w-full flex flex-col my-2 h-[500px] lg:h-[700px]">
        <Spinner v-if="loading" class="mt-8" spinner-color="#1F70D2"/>

        <div v-else class="flex justify-center items-center gap-4 h-full w-full">

            <!--Event Calendar-->
            <div class="h-full w-full overflow-hidden overflow-x-auto">
                <div class="flex flex-col h-full w-[300%] lg:w-[150%] xl:w-full overflow-hidden overflow-x-auto">

                    <!--Event Calendar Header-->
                    <div class="grid grid-cols-7">
                        <div v-for="(item, index) in days" :key="index" class="flex flex-col items-center p-4">
                            <label class="control-label tracking-wide opacity-70">{{ item }}</label>
                        </div>
                    </div>
                    <!--End Calendar Header-->

                    <!--Event Calendar Container-->
                    <div class="relative z-0 grid grid-cols-7 gap-px bg-gray-200 h-full border-t border-b" 
                        :class="'grid-rows-' + timeSlots.length"
                    >
                        <!--Event Time Slots-->
                        <div v-for="(i,index) in totalCells" :key="index"
                            class="bg-white p-3"
                        >
                        
                        </div>
                        <!--End Event Time Slots-->

                        <!--Event Container-->
                        <div v-if="restructuredEvent.length > 0" class="absolute z-10 inset-0 grid grid-cols-7 h-full" 
                            v-bind:style="'grid-template-rows: repeat('+ totalCells/7 +', minmax(0, 1fr));'"
                        >
                            <!--Events-->
                            <div v-for="(event, index1) in restructuredEvent" :key="index1" 
                                v-bind:style="'grid-column-start:' + event.column + '; grid-row-start:'+ event.row + '; z-index:' + (timeSlots.length - index1) + ';'"
                            >
                                <div class="relative flex w-full h-full">
                                    
                                    <!--Multiple schedule in one cell-->
                                    <template v-if="role === 'admin' && event.data.filter(x => x.allocated === true).length > 0">
                                        <div 
                                            @click="clickMultipleEvent(event)" 
                                            class="absolute flex flex-col p-1 justify-center h-8 w-full items-center cursor-pointer"
                                            :class="eventClassCard(event.data)"
                                            v-bind:style="drawEvent({data:[{}]}, event.data[0], 0)" 
                                        >
                                            <div class="relative w-full h-full flex justify-center items-center">
                                                <span class="absolute top-0 left-0">
                                                    {{ moment(event.data[0].start).format('D') }} 
                                                </span>
                                                <div class="flex flex-col w-full items-center justify-center">
                                                    <a class="font-[600] text-[10px] lg:text-[70%] whitespace-nowrap truncate text-blue-700">{{ event.data.length + '(items)' }}</a>
                                                </div>
                                            </div>
                                        </div>
                                    </template>

                                    <template v-else>
                                        <div v-for="(data, index2) in event.data" :key="index2"
                                            @click="clickEvent(data)" 
                                            class="absolute flex flex-col p-1 justify-center h-8 w-full cursor-pointer"
                                            :class="eventClassCard(data)"
                                            v-bind:style="drawEvent(event, data, index2)" 
                                        >
                                            <div v-if="!data.allocated" class="relative w-full h-full flex justify-center items-center">
                                                <span class="absolute top-0 left-0">
                                                    {{ moment(data.date).format('D') }} 
                                                </span>
                                            </div>
                                            <div v-if="data.extendedProps.status && data.extendedProps.status === 'available'" class="absolute z-10 flex w-full h-full items-center justify-center">
                                                <svg @click.stop="clickDelete(data)" width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg" class="cursor-pointer">
                                                    <circle cx="11" cy="11.5059" r="11" fill="#D64545"/>
                                                    <path d="M7.39996 7.60547L7.89996 15.6055C7.92371 16.0677 8.25996 16.4055 8.69996 16.4055H13.3C13.7417 16.4055 14.0717 16.0677 14.1 15.6055L14.6 7.60547" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                                                    <path d="M6.59998 7.60547H15.4H6.59998Z" fill="white"/>
                                                    <path d="M6.59998 7.60547H15.4" stroke="white" stroke-miterlimit="10" stroke-linecap="round"/>
                                                    <path d="M12.8 9.20586L12.6 14.8059M9.40001 7.60586V6.60586C9.39978 6.527 9.41514 6.44888 9.44521 6.37598C9.47529 6.30308 9.51947 6.23684 9.57523 6.18108C9.63099 6.12532 9.69723 6.08113 9.77013 6.05106C9.84303 6.02099 9.92115 6.00563 10 6.00586H12C12.0789 6.00563 12.157 6.02099 12.2299 6.05106C12.3028 6.08113 12.369 6.12532 12.4248 6.18108C12.4806 6.23684 12.5247 6.30308 12.5548 6.37598C12.5849 6.44888 12.6002 6.527 12.6 6.60586V7.60586H9.40001ZM11 9.20586V14.8059V9.20586ZM9.20001 9.20586L9.40001 14.8059L9.20001 9.20586Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                                                </svg> 
                                            </div>

                                            <template v-if="data.allocated && role === 'admin'">
                                                <span class="font-[400] text-[60%]">{{data.teacher_name}}</span>
                                                <span class="font-[600] text-[60%] whitespace-nowrap truncate">{{ data.title }}</span>
                                            </template>

                                            <template v-else-if="data.allocated">
                                                <span class="font-[600] text-[70%] whitespace-nowrap truncate">{{ data.title }}</span>
                                            </template>
                                        </div>
                                    </template>
                                    
                                </div>    
                            </div>
                            <!--End Events-->
                        </div>
                    </div>
                    <!--End Event Container-->
                </div>
            </div>
            <!--Event Calendar-->
        </div>
    </div>
    <ModalContainer :is-open="multipleEventModal" :close-click="closeMultipleEventModal" wrapper-class="w-full min-h-[620px] md:w-5/6 lg:w-4/6" content-class="h-full">
        <div v-if="multipleEvents" class="flex flex-col w-full px-4 lg:px-8 pb-8 gap-4">
            <h2 class="header-title">{{moment(multipleEvents.data[0].start).format('MMM D, Y')}}   ({{ multipleEvents.data.length }} items)</h2>
            <div class="flex flex-col gap-8">
                <div class="flex flex-col gap-2">
                    <h2 class="control-label-bold">Available Schedules {{ '(' + multipleEvents.data.filter(x => x.available === 1).length + ')' }}</h2>
                    <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        <div v-for="(data, index) in multipleEvents.data.filter(x => x.available === 1)" 
                            class="event-card-available-admin w-full h-full cursor-pointer flex gap-2 items-center py-2 px-4" 
                            :key="index"
                            @click="clickEvent(data)"
                        >
                            <div class="w-auto">
                                <div class="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[80%] text-white"> 
                                    {{ data.teacher_name.toUpperCase().replace('TEACHER','').trim().substring(0,2) }}
                                </div>
                            </div>
                            <div class="flex flex-col">
                                <span class="text-[80%]">{{ data.teacher_name }}</span>
                                <span class="font-[400] text-[60%]">{{ moment(data.start).format('HH:mm') }} ~ {{ moment(data.end).format('HH:mm') }} {{  props.displayTimezone ?  ' (' + props.displayTimezone + ')' : '' }}</span>
                            </div>
                        </div>

                        <div class="flex items-center">
                            <button @click="clickEvent(multipleEvents.payload)" class="w-8 h-8 rounded-full flex items-center justify-center text-[18px] text-white bg-btn-blue"> + </button>
                        </div>
                    </div>
                    
                   
                </div>
                <div class="flex flex-col gap-2">
                    <h2 class="control-label-bold">Reserved Schedules  {{ '(' + multipleEvents.data.filter(x => x.available === 0).length + ')' }}</h2>
                    <div class="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        <div v-for="(data, index) in multipleEvents.data.filter(x => x.available === 0)" 
                            class="event-card-confirmed-admin w-full h-full cursor-pointer flex gap-2 items-center py-2 px-4" 
                            :key="index"
                            @click="clickEvent(data)"
                        >
                            <div class="w-auto">
                                <div class="w-8 h-8 rounded-full bg-black flex items-center justify-center text-[80%] text-white"> 
                                    {{ data.teacher_name.toUpperCase().replace('TEACHER','').trim().substring(0,2) }}
                                </div>
                            </div>
                            <div class="flex flex-col">
                                <span class="text-[80%]">{{ data.teacher_name }}</span>
                                <span class="text-[60%]">{{ data.title }}</span>
                                <span class="font-[400] text-[50%]">{{ moment(data.start).format('HH:mm') }} ~ {{ moment(data.end).format('HH:mm') }} {{  props.displayTimezone ?  ' (' + props.displayTimezone + ')' : '' }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import moment from 'moment-timezone'
    import { computed, onMounted, ref, watch } from 'vue'
    import { useStore } from 'vuex'
    import Spinner from '@/components/Spinner.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    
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
        }
    })

    const emit = defineEmits(['onClickEmptyCell','onClick', 'onClickDelete'])

    const store = useStore()
    const role = computed(() => store.state.global.role)
    const days = ref([
        'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
    ])
    const timeSlots = ref([])
    const datePickerRange = ref({
        from: null,
        to: null
    })
    const dateRanges = ref({
        start: moment().startOf('week').format('YYYY-MM-DD'),
        end: moment().endOf('week').format('YYYY-MM-DD')
    })
    const restructuredEvent = ref([])
    const events = ref(props.events)
    const resources = ref(props.resources)
    const loading = ref(props.showSpinner)
    const originalEventKeys = [
        'id', 'title', 'start', 'end'
    ]
    const multipleEventModal = ref(false)
    const multipleEvents = ref(null)
    const totalCells = ref(35)

    //event handlers
    function clickEvent(event){
        if(!event.allocated)
            emit('onClickEmptyCell', event)
        else
            emit('onClick', event)
    }

    function notASubjectTitle(title) {
        if(['Available','Not Reserved'].includes(title)) {
            return true
        }
        return false
    }

    function clickDelete(event){
        emit('onClickDelete', event)
    }
    //end event handlers

    function drawEvent(event, data, index){
        //compute when to start in particular belonged hour and day (one or more event)
        const top = 'top:5px;'

        //compute how much move to left (one or more event)
        const left = 'left: 5px;';

        //compute how much width need to draw (one or more event)
        const width = 'width:95%;'

        //compute how much height need to draw (60min per cell)
        const height = 'height:95%;'

        return top + left + width + height
    }

    function eventClassCard(event){
        if (Array.isArray(event)) return 'event-card-bg-waiting-for-feedback-teacher'
     
        if(role.value === 'admin'){
            if(!event.allocated)
                return 'hover:bg-blue-300 event-card-unallocated-slot'
            else if(event.extendedProps.available)
                return 'event-card-available-admin'
            else
                return 'event-card-confirmed-admin'
        }else{
            if(!event.allocated)
                return 'hover:bg-blue-300 event-card-unallocated-slot'

            else if(event.extendedProps.hasOwnProperty('attendance_status_id') && (event.extendedProps.attendance_status_id === 2 || event.extendedProps.attendance_status_id === 3 || event.extendedProps.attendance_status_id  === 4))
                return 'event-card-bg-attended'

            else if((( (!event.extendedProps.attendance_status_id || !event.extendedProps.hasOwnProperty('attendance_status_id')) && role.value === 'student') && (moment(event.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE) < moment(new Date()) )))
                return 'event-card-bg-waiting-for-feedback-student'

            else if((( (!event.extendedProps.attendance_status_id || !event.extendedProps.hasOwnProperty('attendance_status_id')) && role.value === 'teacher') && (moment(event.start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE) < moment(new Date()) )))
                return 'event-card-bg-waiting-for-feedback-teacher'

            else if(event.extendedProps.hasOwnProperty('attendance_status_id') && event.extendedProps.attendance_status_id === 1)
                return 'event-card-bg-noshow'

            else if(event.extendedProps.status === 'attended') 
                return 'event-card-bg-attended'

            else if(event.extendedProps.status === 'confirmed')
                return 'event-card-bg-confirm'

            else if(event.extendedProps.status === 'no show')
                return ['event-card-bg-noshow']

            else if(event.extendedProps.status === 'cancelled')
                return 'event-card-bg-cancel'

            else if(event.extendedProps.status === 'available')
                return 'event-card-bg-available'
            
            else if(event.extendedProps.status === 'available_student')
                return 'event-card-bg-available-student'

            else if(event.extendedProps.status === 'attended_student')
                return 'event-card-bg-attended-disabled'
            
            else if(event.extendedProps.status === 'available_student_disabled')
                return 'event-card-bg-available-student-disabled'

            else if(event.extendedProps.status === 'disabled')
                return 'event-card-bg-disabled'

            else if(event.extendedProps.status === 'confirmed_disabled')
                return 'event-card-bg-confirm-disabled'

            else if(event.extendedProps.status === 'noshow_disabled')
                return 'event-card-bg-noshow-disabled'
        }
    }

    function getItemColumn(item){
        const itemDayOfWeek  = moment(item.start).format('ddd')

        return days.value.findIndex((day, index) => {
            return itemDayOfWeek === day
        }) + 1
    }

    function getItemRow(item){
        const itemDay = parseInt(moment(item.start).format('DD'))
        const skippedColumns = getItemColumn(dateRanges.value)
        let row = 1;
        let count = 0;
    
        for(let i = 1; i <= (itemDay + (skippedColumns-1));  i++){
            count++;
           if (count == 8) {
                row++;
                count = 1
            }
        }    
        
        return row;

    }

    function generateRestructuredEvent(){
        //filter events out of date range and sort ascending
        const filterEvents =  events.value
            .filter(x => (moment(moment(x.start).format('YYYY-MM-DD')) >= moment(dateRanges.value.start) && moment(moment(x.start).format('YYYY-MM-DD')) <= moment(dateRanges.value.end)))
            .sort((a, b) => {
                return moment(a.start) - moment(b.start)
            })

        restructuredEvent.value = []
        filterEvents.forEach((item) => {
            const column = getItemColumn(item)
            const row = getItemRow(item)
            const findItem = restructuredEvent.value.find(x => ((x.column === column) && (x.row === row)))
            
            //Adaptation of extended properties from fullcalendar implementation
            Object.keys(item).forEach((key) => {
                if(!originalEventKeys.find(x => x === key)){
                    if(item.hasOwnProperty('extendedProps'))
                        item.extendedProps[key] = item[key]
                    else{
                        item.extendedProps = {}
                        item['extendedProps'][key] = item[key]
                    }
                }
                return item
            })

            if(findItem){
                item.allocated = true
                findItem.data.push(item)
            }else{
                item.allocated = true
                restructuredEvent.value.push({
                    column: column,
                    row: row,
                    data: [item]
                })
            }
        })

        if (restructuredEvent.value.length){
            if (multipleEvents.value) multipleEvents.value.data = restructuredEvent.value.find(x => x.row === multipleEvents.value.row && x.column === multipleEvents.value.column ).data
        }

        if(role.value === 'admin'){
            const skippedColumns = getItemColumn(dateRanges.value)
           
            //fill unallocated slots
            for(let i =0; i <= moment(props.initialDate).endOf('month').format('D') - 1; i++){
                let item = {
                    start: moment(dateRanges.value.start).add(i,'days').format('YYYY-MM-DD')
                }
                const column = getItemColumn(item)
                const row = getItemRow(item)
                const exists = restructuredEvent.value.find(x => x.row == row && x.column === column) 
                const newSchedule = {
                    multiple: 1,
                    date: item.start,
                    times: [],
                    user_id: null,
                    start: null,
                    end: null,
                    extendedProps: {},
                    allocated:false
                }

                if(!exists ){
                    restructuredEvent.value.push({
                        column: column,
                        row: row,
                        data: [newSchedule]
                    })
                }

            }
        }
    }

    async function clickMultipleEvent(event){
        const newSchedule = {
            multiple: 1,
            date: moment(event.data[0].start).format('YYYY-MM-DD'),
            times: [],
            user_id: null,
            start: null,
            end: null,
            extendedProps: {}
        }
        multipleEvents.value = []
        multipleEvents.value = {
            payload: newSchedule,
            row: event.row,
            column: event.column,
            data: event.data
        }
        multipleEventModal.value = true
    }

    function closeMultipleEventModal(){
        multipleEventModal.value = false
    }
    
    onMounted(() => {
        datePickerRange.value.from = moment(props.initialDate).format('MM/DD/YYYY')
        datePickerRange.value.to = moment(props.initialDate).endOf('month').format('MM/DD/YYYY')
        dateRanges.value.start = props.initialDate
        dateRanges.value.end = moment(props.initialDate).endOf('month').format('YYYY-MM-DD')
        totalCells.value = ((getItemColumn(dateRanges.value) - 1) + parseInt(moment(props.initialDate).endOf('month').format('D'))) > 35 ? 42 : 35
        generateRestructuredEvent()
    })

    watch(() => props.events, (newVal, oldVal) =>{
        events.value = newVal
        generateRestructuredEvent()
    })

    watch(() => props.resources, (newVal, oldVal) => {
        resources.value = newVal
    })

    watch(() => props.initialDate, (newVal, oldVal) => {
        datePickerRange.value.from = moment(newVal).format('MM/DD/YYYY')
        datePickerRange.value.to = moment(newVal).endOf('month').format('MM/DD/YYYY')
        dateRanges.value.start = newVal
        dateRanges.value.end = moment(newVal).endOf('month').format('YYYY-MM-DD')
        totalCells.value = ((getItemColumn(dateRanges.value) - 1) + parseInt(moment(props.initialDate).endOf('month').format('D'))) > 35 ? 42 : 35
        generateRestructuredEvent()
    })

    watch(() => props.showSpinner, (newVal, oldVal) => {
        loading.value = newVal
    })
</script>