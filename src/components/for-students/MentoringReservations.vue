<template>
    <div :class="containerClass">
        <div class="flex flex-col lg:flex-row w-full pb-5">
            <div class="flex flex-col w-full items-end">
                <div class="flex flex-row items-center">
                    <img class="flex mr-1" alt="Ticket" src="../../assets/ticket-1.png">
                    <span class="font-semibold text-[13px] pr-1">{{refs.tickets}}</span>
                    <span class="text-[13px]">Ticket/s left</span>
                </div>
            </div>

        </div>
        
        <EventCalendar
            :initial-date="form.start_date"
            :show-spinner="spinnerSchedule"
            :events="events"
            @getDateRange="getDateRange"
            @onClick="onClickEvent"
            display-timezone="JST"
        />

        <ModalContainer :is-open="createReservationModal" :close-click="closeReservation" wrapper-class="w-full md:w-3/6 lg:w-2/6">
            <div class="flex flex-col w-full items-center">
                <h2 class="header-title text-center mb-3">メンタリングを予約しますか？</h2>

                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex w-full lg:flex-row justify-between px-10">
                    <span class="control-label-bold">Date</span>
                    <span class="control-label">{{ scheduleDate }}</span>
                </div>
                
                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex w-full lg:flex-row justify-between px-10">
                    <span class="control-label-bold">Time</span>
                    <span class="control-label">{{ scheduleTime }}</span>
                </div>           

                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex flex-col w-full px-10">
                    <span class="control-label-bold flex w-full flex-row mb-3">
                        メンタリングで話したいこと
                    </span>
                    <span class="flex w-full">
                        <textarea
                            class="bg-control-blue p-2 text-[11px] md:text-[13px] tracking-[0.1em] rounded-lg resize-none w-full items-center"
                            placeholder="メンターと話したいことや聞きたいことをお書きください。"
                            style="border-width: 1px; border-color: #A6BBC7;"
                            :rows="3"
                            v-model="createReservationForm.topic"
                        ></textarea>
                    </span>                
                </div>            

                <hr class="w-full my-8 h-0.5 bg-gray-100 dark:bg-gray-300">            
                <div class="flex flex-col lg:flex-row px-10 w-full gap-4 mb-8">
                    <ButtonOuterBlue add-class="w-full" :handle-click="closeReservation">キャンセル</ButtonOuterBlue>
                    <ButtonInnerBlue :show-spinner="spinnerConfirmReservation" add-class="w-full" :handle-click="saveReservation">予約する</ButtonInnerBlue>
                </div>            

            </div>
        </ModalContainer>
        
        <ModalContainer :is-open="viewReservationModal" :close-click="closeReservation" wrapper-class="w-full md:w-3/6 lg:w-2/6">
            <div class="flex flex-col w-full items-center">
                <h2 class="header-title text-center mb-3">メンタリング詳細</h2>

                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex w-full lg:flex-row justify-between px-10">
                    <span class="control-label-bold">Date</span>
                    <span class="control-label">{{ scheduleDate }}</span>
                </div>
                
                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex w-full lg:flex-row justify-between px-10">
                    <span class="control-label-bold">Time</span>
                    <span class="control-label">{{ scheduleTime }}</span>
                </div>           

                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex flex-row justify-between w-full px-10">
                    <span class="control-label-bold flex w-full flex-row mb-3">
                        メンタリングで話したいこと
                    </span>
                    <span class="flex w-full">
                        <textarea
                            class="bg-white p-2 text-[11px] md:text-[13px] tracking-[0.1em] rounded-lg resize-none w-full items-center text-right"
                            :rows="3"
                            :value="scheduleTopic"
                            :disabled="true"
                        ></textarea>
                    </span>                
                </div>

                <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
                <div class="flex w-full lg:flex-row justify-between px-10">
                    <span class="control-label-bold">Zoom Link</span>
                    <span class="font-[400] text-[11px] md:text-[13px] text-btn-blue text-right">
                        <a :href="scheduleLink" target="_blank">{{ scheduleLink }}</a>
                    </span>
                </div> 

                <hr class="w-full my-8 h-0.5 bg-gray-100 dark:bg-gray-300">            
                <div class="flex flex-col lg:flex-row px-10 w-full gap-4 mb-8">
                    <ButtonInnerRed :show-spinner="showCancelSpinner" add-class="w-full" :handle-click="cancelReservation">
                        Cancel Mentoring Schedule
                    </ButtonInnerRed>
                </div>            

            </div>
        </ModalContainer>         
        
    </div>
</template>

<script setup>
    import EventCalendar from '@/components/common/EventCalendar.vue'
    
    import {computed, ref, onMounted, watch} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import momentTimezone from 'moment-timezone'

    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue' 
    import ButtonInnerRed from '@/components/common/ButtonInnerRed.vue'       

    const props = defineProps({
        showContainer: {
            type: Boolean,
            default: true
        }
    })

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const form = ref({
        start_date: null,
        end_date: null
    })

    const refs = ref({
        date: [],
        tickets: 0
    })

    const createReservationForm = ref({}); 

    const events = ref([])
    const scheduleList = ref([])
    const isDateRangeChange = ref(false)

    const user = computed(() => store.state.global.user)
    const containerClass = computed(() => {
        return props.showContainer ? 'content-container' : 'flex flex-col w-full'
    })
    const spinnerSchedule = ref(false)

    const spinnerConfirmReservation = ref(false)
    const showCancelSpinner = ref(false)

    const createReservationModal = ref(false)
    const viewReservationModal = ref(false)
    const closeReservationModal = ref(false)
    const scheduleDate = ref(null)
    const scheduleTime = ref()
    const scheduleTopic = ref(null)
    const scheduleLink = ref(null)
    const scheduleId = ref(null) 
    
    function onClickEvent(e){
        const originalScheduleTimezone = scheduleList.value.find(x => x.id === parseInt(e.id)).start_origin
        passEventsData(e)
        if(e.extendedProps.status === 'confirmed')
            viewReservationModal.value = true
        else{
            createReservationModal.value = true
            createReservationForm.value = {
                reservation_date: momentTimezone(originalScheduleTimezone).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('YYYY-MM-DD HH:mm'),
                timezone: momentTimezone.tz.guess(),
                for_mentoring: 1
            }
        }
    }

    function passEventsData(data) {
        scheduleDate.value = momentTimezone(data.start).format('MM/DD/YYYY')
        scheduleTime.value = momentTimezone(data.start).format('HH:mm') + ' ~ ' + momentTimezone(data.end).format('HH:mm') + ' (JST)'
        scheduleTopic.value = data.extendedProps.topic
        scheduleLink.value = data.extendedProps.zoom_link
        scheduleId.value = data.id
    }

    function closeReservation() {
        viewReservationModal.value = false
        createReservationModal.value = false
        createReservationForm.value = {}
    }

    async function cancelReservation() {
        try {
            let schedule = scheduleList.value.find((x) => { return x.id == scheduleId.value; });

            const payload = {
                reservation_uuid: schedule.reservation_uuid,
                should_refund: true,
                cancelled_by_admin: false,
                cancelled_by: user.value.name_en,
                for_mentoring: true,
            }

            showCancelSpinner.value = true
            await axios.post('/v2/reservations/cancel', payload).then(async(response) =>{

                store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'Reservation cancelled successfully'
                })

                showCancelSpinner.value = false;
                viewReservationModal.value = false
                await showCalendarDetails()

            }).catch((error) =>{
                showCancelSpinner.value = false
            })
        } catch(e) {
            console.log(e)
        }
    }

    async function saveReservation() {
        if(refs.value.tickets > 0) {
            spinnerConfirmReservation.value = true
            await axios.post('/v2/reservations/make',createReservationForm.value).then(async(response) =>{
                await store.dispatch('getUser')
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: 'Successfully made a reservation'
                })

                spinnerConfirmReservation.value = false
                createReservationModal.value = false
                await showCalendarDetails()

            }).catch(async (error) =>{
                spinnerConfirmReservation.value = false
            })
        } else {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: 'Insufficient tickets'
            })
        }
    }        

    function getPayload(){
        let payload = {}

        Object.keys(form.value).forEach((key) => {
            if(form.value[key])
                payload[key] = form.value[key]
        })

        return payload
    }

    async function getDateRange(e){
        isDateRangeChange.value = true
        form.value.start_date = e.start
        form.value.end_date = e.end

        router.push({
            name:'mentoring_reservation',
            query: getPayload()
        })
    }

    async function getOwnTickets() {
        await axios.get('/v2/students/'+ user.value.uuid + '/tickets').then(async (response) => {
            refs.value.tickets = response.data
        })
    }

    async function showSchedules(){
        events.value = []        
        let queryParams = {
            available: 1,
            present_schedules: 1,
            for_mentoring: 1
        }

        if(form.value.start_date) queryParams.start_date = form.value.start_date 
        if(form.value.end_date) queryParams.end_date = form.value.end_date

        await axios.get('/v2/schedules', {params: queryParams}).then(async (response) => {
            if(response.data.schedules.length > 0){

                let mergedResult = []

                response.data.schedules.forEach((item, index) =>{
                    if(index === 0){
                        item.forEach((itemResult) => {
                            mergedResult.push(itemResult)
                        })

                    }else{
                        Object.keys(item).forEach((key) => {
                            mergedResult.push(item[key])
                        })
                    }
                })

                const schedules = mergedResult.map(item =>{
                    const schedule = {}
            
                    schedule.id = item.id
                    schedule.title = item.is_reserved ? 'Reserved 1 on 1' : 'Available Slot'
                    schedule.start = item.start
                    schedule.end = item.end
                    schedule.start_origin = item.start
                    schedule.end_origin = item.end
                    schedule.allDay = false
                    
                    if(item.reservation && item.is_reserved) {
                        schedule.attendance_status_id = item.reservation.attendance_status_id
                        schedule.reservation_uuid = item.reservation.uuid
                        schedule.zoom_link = item.teacher.zoom_link ? item.teacher.zoom_link : null
                        schedule.status = 'confirmed'
                    } else {
                        schedule.reservation_uuid = null
                        schedule.status = 'available_student'
                    }

                    return schedule
                })

                scheduleList.value = schedules
                events.value = scheduleList.value
            }
        })
    }

    async function showCalendarDetails() {
        await getOwnTickets()
        await showSchedules()
    }

    async function loadData(queryParam){
        spinnerSchedule.value = true

        var date = new Date(), y = date.getFullYear(), m = date.getMonth(); 
        refs.value.date = []

        if(queryParam.start_date){
            form.value.start_date = queryParam.start_date
        }else{
            form.value.start_date = momentTimezone().tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).startOf('isoweek').subtract(1, 'd').format('YYYY-MM-DD')
        }

        if(queryParam.end_date){
            form.value.end_date = queryParam.end_date
        }else{
            form.value.end_date =  momentTimezone().tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).endOf('week').format('YYYY-MM-DD')
        }

        await showCalendarDetails()

        spinnerSchedule.value = false
    }

    onMounted(async () =>{
        loadData(route.query)
    })

    watch(() => route.query, (newVal, oldVal)=>{
        if(route.name === 'mentoring_reservation') loadData(newVal)
    })
</script>

<style scoped>

</style>