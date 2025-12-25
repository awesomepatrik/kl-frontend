<template>
    <div class="w-full flex flex-col my-2" v-bind:style="'height:' + ((resources.length * 100) + 50)  + 'px;'">
        <Spinner v-if="loading" class="mt-8" spinner-color="#1F70D2"/>

        <!-- <div v-else-if="!loading && events.length === 0" class="flex w-full items-center justify-center control-label h-64">
            No Schedules
        </div> -->

        <div v-else class="relative flex justify-center items-center w-full overflow-x-auto scrollbar h-full">

            <!--Event Resources-->
            <div class="sticky left-0 z-20 flex w-24 lg:w-48 h-full flex-col">
                <div class="grid grid-cols-1 mt-[65px] lg:mt-[66px] h-full" :class="'grid-rows-' + resources.length" >
                    <div v-for="(item, index) in resources" :key="index" class="flex flex-col lg:flex-row gap-2 border-b border-r border-gray-200 w-full bg-white p-2 shadow-lg" :class="index === 0 ? 'border-t lg:-mt-[1px] ' : ''">
                        <div v-if="item.avatar" v-html="resizeAvatar(item.avatar,'28')"></div>
                        <label class="control-label opacity-70 lg:mt-1 truncate">{{ item.title  }}</label>
                    </div>
                </div>
            </div>
            <!--Event Resoures-->

            <!--Event Calendar-->
            <div class="h-full w-full oveflow-hidden">
                <div class="flex flex-col h-full w-[700%] md:w-[450%] lg:w-[300%] xl:w-[200%]">

                    <!--Event Calendar Header-->
                    <div class="grid w-full" v-bind:style="'grid-template-columns: repeat(' + timeSlots.length + ', minmax(0, 1fr));'">
                        <div v-for="(item, index) in timeSlots" :key="index" class="flex flex-col p-4 -ml-7">
                            <label class="font-[400] text-[11px] tracking-wide opacity-70">{{ moment(item).format('HH:mm') }}</label>
                            <label class="font-[400] text-[11px] tracking-wide opacity-70">{{ props.displayTimezone ? ' (' + props.displayTimezone + ')' : ' (PST)' }}</label>
                        </div>
                    </div>
                    <!--End Calendar Header-->

                    <!--Event Calendar Container-->
                    <div class="relative grid gap-px bg-gray-200 w-full h-full border-t border-b" 
                        v-bind:style="'grid-template-columns: repeat(' + timeSlots.length + ', minmax(0, 1fr)); grid-template-rows: repeat('+ resources.length +', minmax(0, 1fr));'"
                    >
                        <!--Event Time Slots-->
                        <div v-for="(i,index) in (resources.length * timeSlots.length)" :key="index" class="bg-white z-0"></div>
                        <!--End Event Time Slots-->

                        <!--Event Container-->
                        <div v-if="restructuredEvent.length > 0" class="absolute grid z-10 inset-0 h-full" 
                            v-bind:style="'grid-template-columns: repeat(' + timeSlots.length + ', minmax(0, 1fr)); grid-template-rows: repeat('+ resources.length +', minmax(0, 1fr));'"
                        >
                            <div v-for="(event, index1) in restructuredEvent" :key="index1" 
                                v-bind:style="'grid-column-start:' + event.column + '; grid-row-start:'+ event.row + '; z-index:' + (timeSlots.length - index1) + ';'"
                            >
                                <div class="relative flex w-full h-full">
                                    <div v-for="(data, index2) in event.data" :key="index2"
                                        @click="clickEvent(data)" 
                                        class="absolute flex flex-col p-1 justify-center cursor-pointer space-y-1"
                                        :class="eventClassCard(data)"
                                        v-bind:style="drawEvent(data)" 
                                    >
                                        <template v-if="data.allocated">
                                            <span class="font-[600] text-[13px] whitespace-nowrap tracking-wide truncate">{{ data.title }}</span>
                                            <span v-if="data.student_name" class="font-[400] text-[11px] tracking-wide truncate"> {{ data.student_name }}</span>
                                            <span class="font-[400] text-[11px] opacity-70">{{ moment(data.start).format('HH:mm') }} ~ {{ moment(data.end).format('HH:mm') }}</span>
                                        </template>
                                    </div>
                                </div>    
                            </div>
                        
                        </div>
                            <!--End Event Container-->
                    </div>
                </div>
            </div>
            <!--Event Calendar-->
        </div>
    </div>
</template>

<script setup>
    import moment from 'moment-timezone'
    import { computed, onMounted, ref, watch } from 'vue'
    import { useStore } from 'vuex'
    import Spinner from '@/components/Spinner.vue'
    import { resizeAvatar } from '../../helpers/formats'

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

    const emit = defineEmits([ 'onClickEmptyCell', 'onClick' , 'onClickDelete'])

    const store = useStore()
    const role = computed(() => store.state.global.role)
 
    const slotMinTime = ref('09:00')
    const slotMaxTime = ref('23:00')
    const timeSlots = ref([])
    const datePickerRange = ref({
        from: null,
        to: null
    })
    const datePickerValue = ref(moment(new Date()).format('YYYY-MM-DD'))
    const dateRanges = ref({
        start: moment().format('YYYY-MM-DD'),
        end: moment().format('YYYY-MM-DD')
    })
    const restructuredEvent = ref([])
    const events = ref(props.events)
    const resources = ref(props.resources)
    const loading = ref(props.showSpinner)
    const availableTimeSlots = [
        '09:00 - 09:50',
        '10:00 - 10:50',
        '11:00 - 11:50',
        '12:00 - 12:50',
        '13:00 - 13:50',
        '14:00 - 14:50',
        '15:00 - 15:50',
        '16:00 - 16:50',
        '17:00 - 17:50',
        '18:30 - 19:20',
        '19:30 - 20:20',
        '20:30 - 21:20'
    ]

    //event handlers
    function clickEvent(event){
        if(!event.allocated)
            emit('onClickEmptyCell', event)
        else
            emit('onClick', event)
    }
    //end event handlers

    function generateTimeSlots(){
        let fromTime = moment(dateRanges.value.start + ' ' + slotMinTime.value, 'YYYY-MM-DD HH:mm');
        let toTime = moment(dateRanges.value.start + ' ' + slotMaxTime.value, 'YYYY-MM-DD HH:mm');
        let duration = moment.duration(toTime.diff(fromTime));
        let diff = duration.hours();

        timeSlots.value = []
        timeSlots.value.push(moment(fromTime).format('YYYY-MM-DD HH:mm'))
        for (let i = 0; diff >= i; i++) {
            if(i > 1 )
                timeSlots.value.push(moment(fromTime).add(i - 1, 'hours').format('YYYY-MM-DD HH:mm'))
        }
    }

    function drawEvent(data){
        let top = 'top: 2%;'
        let height = 'height: 95%;'
        let width = 'width:' + (((moment.duration(moment(data.end).diff(moment(data.start))).asMinutes() / 60) * 100) -3)  + '%;'
        let left = 'left:' + (100 / (60 / moment(data.start).format('mm')) + 1) + '%;'

        if(!data.hasOwnProperty('available')){
            top = 'top: 2%;'
            height = 'height: 95%;'
            width = 'width: 97%;'
            left = 'left: 1%;'
        }
        
        return top + height + width + left
    }

    function eventClassCard(data){
        if(!data.allocated)
            return 'hover:bg-blue-300 event-card-unallocated-slot'
        else if(data.available)
            return 'event-card-available-admin'
        else
            return 'event-card-confirmed-admin'
    }

    function getItemColumn(item){
        return timeSlots.value.findIndex((slot) => {
            return (moment(moment(item.start).format('YYYY-MM-DD HH:mm')) >= moment(slot) && moment(moment(item.start).format('YYYY-MM-DD HH:mm')) < moment(slot).add(1, 'hours'))
        }) + 1
    }

    function getItemRow(item){
        const itemHour = moment(item.start).format('HH')

        return resources.value.findIndex((resource) => {
            return resource.id === item.resourceId
        }) + 1
    }

    function generateRestructuredEvent(){
        //filter events out of date range
        const filterEvents = events.value
            .filter(x => (moment(moment(x.start).format('YYYY-MM-DD ')) >= moment(dateRanges.value.start) && moment(moment(x.start).format('YYYY-MM-DD')) <= moment(dateRanges.value.end)))

        resources.value = resources.value.sort((a,b) => {
            if (a.title < b.title) 
                return -1;
            
            if (a.title > b.title) 
                return 1;
            
            return 0;
        })

        restructuredEvent.value = []
        filterEvents.forEach((item) => {
            const column = getItemColumn(item)
            const row = getItemRow(item)
            const findItem = restructuredEvent.value.find(x => ((x.column === column) && (x.row === row)))
            
          
            if(findItem){
                item.allocated = true
                findItem.data.push(item)
            }else{
                const obj = {}
                Object.keys(item).forEach(key => {
                    obj[key] = item[key]
                })
                obj.allocated = true
                 
                restructuredEvent.value.push({
                    column: column,
                    row: row,
                    data: [obj]
                })
            }
        })
       
        resources.value.forEach((resource, row) => {
            availableTimeSlots.forEach((slot, column) => {

                const findTeacherTime = restructuredEvent.value.find(x => (x.row == (row + 1) && x.column === (column + 1))) 
                const startTime = dateRanges.value.start + ' ' + slot.split('-')[0]
                const endTime = dateRanges.value.start + ' ' + slot.split('-')[1]
                const newSchedule = {
                    multiple: 1,
                    date: dateRanges.value.start,
                    times: [slot],
                    user_id: resource.id,
                    start: startTime,
                    end: endTime,
                    allocated: false
                }

                if(!findTeacherTime ){
                    restructuredEvent.value.push({
                        column: column + 1,
                        row: row + 1,
                        data: [newSchedule]
                    })
                }
            })
        })   
    }

    onMounted(() => {
        if(props.initialDate){
            datePickerRange.value.from = moment(props.initialDate).format('MM/DD/YYYY')
            datePickerRange.value.to = moment(props.initialDate).format('MM/DD/YYYY')
            dateRanges.value.start = props.initialDate
            dateRanges.value.end = props.initialDate
        }else{
            datePickerRange.value.from = moment().format('MM/DD/YYYY')
            datePickerRange.value.to = moment().format('MM/DD/YYYY')
            dateRanges.value.start = moment().format('YYYY-MM-DD')
            dateRanges.value.end = moment().format('YYYY-MM-DD')
        }
        // datePickerRange.value.from = moment(props.initialDate).format('MM/DD/YYYY')
        // datePickerRange.value.to = moment(props.initialDate).add(6, 'days').format('MM/DD/YYYY')
        // dateRanges.value.start = props.initialDate
        // dateRanges.value.end = moment(props.initialDate).add(6, 'days').format('YYYY-MM-DD')
        generateTimeSlots()
        generateRestructuredEvent()
    })

    watch(() => props.events, (newVal, oldVal) =>{
        events.value = newVal
        generateRestructuredEvent()
    })

    watch(() => props.resources, (newVal, oldVal) => {
        resources.value = newVal
        generateRestructuredEvent()
    })

    watch(() => props.initialDate, (newVal, oldVal) => {
        datePickerRange.value.from = moment(newVal).format('MM/DD/YYYY')
        datePickerRange.value.to = moment(newVal).format('MM/DD/YYYY')
        dateRanges.value.start = newVal
        dateRanges.value.end = newVal
        datePickerValue.value = newVal
        generateTimeSlots()
    })

    watch(() => props.showSpinner, (newVal, oldVal) => {
        loading.value = newVal
    })
</script>