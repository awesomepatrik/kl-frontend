<template>
    <div class="flex flex-col gap-6">
        <div class="flex items-center justify-between w-full">
            <h2 class="header-title">1-on-1 Mentoring</h2>
            <ButtonInnerBlue @click="createModal = true" add-class="h-[40px] px-4">
                <span class="text-[11px]">Add Mentoring Schedule</span>
            </ButtonInnerBlue>
        </div>
        
        <div class="content-section flex flex-col bg-white relative gap-5 lg:gap-0 items-end lg:justify-start">
            <span class="control-label mb-0 lg:-mb-7">Philippine Time Zone</span>
            <EventCalendar 
                :events="events"
                @onClick="onClickEvent"
                @getDateRange="getDateRange"
                @onClickDelete="onClickDeleteEvent"
                :show-spinner="showSpinnerSchedule"
            />
        </div>
    </div>
    
    <ModalContainer wrapper-class="w-full md:w-6/12 lg:w-4/12" :is-open="createModal" :close-click="closeCreateModal">
        <div class="flex flex-col px-4 lg:px-10 gap-6 mb-20">
            <h2 class="header-title text-center">Create 1-on-1 Schedule</h2>

            <div class="flex flex-col w-full gap-6">
                <div class="flex w-full gap-4 ">
                    <DatePicker
                        v-model="form.date"
                        wrapper-class="w-full"
                        label="Date (PH)"
                        id="dtpDate"
                        :disabled-dates="disableDates"
                    />
                    <TeacherTimeDropdown
                        v-model="form.times"
                        wrapper-class="w-full"
                        label="Time (PH)"
                        id="chkdTime"
                    />
                </div>
                <div class="flex items-end h-full w-full gap-4">
                    <ButtonOuterBlue @click="createModal = false" add-class="w-full">Cancel</ButtonOuterBlue>
                    <ButtonInnerBlue @click="createSchedule" add-class="w-full" :show-spinner="showSpinner">Create</ButtonInnerBlue>
                </div>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="detailsModal" :close-click="closeDetailsModal" wrapper-class="w-full lg:w-4/12">
        <h2 class="header-title text-center mb-6">1-on-1 Mentor Schedule</h2>

        <div class="flex flex-col w-full mb-6">
            <div class="flex items-center justify-between px-4 lg:px-10 py-4 border-t border-b border-gray-200">
                <label class="control-label w-1/4">Date</label>
                <label class="control-label-bold text-right  w-3/4">{{ selectedSchedule.schedule_date }}</label>
            </div>
            <div class="flex items-center justify-between px-4 lg:px-10 py-4 border-b border-gray-200">
                <label class="control-label w-1/4">Time</label>
                <label class="control-label-bold text-right w-3/4">{{ selectedSchedule.schedule_time }}</label>
            </div>
            <div class="flex w-full items-start justify-between px-4 lg:px-10 py-4 border-b border-gray-200">
                <label class="control-label w-1/4 whitespace-nowrap">Topic of discussion</label>
                <label class="control-label-bold text-right w-3/4">{{ selectedSchedule.schedule_topic }}</label>
            </div>
            <div class="flex justify-between px-4 lg:px-10 py-4 border-b border-gray-200">
                <label class="control-label w-1/4">Atendee</label>
                <div class="flex justify-end items-center gap-2 w-3/4">
                    <div v-if="selectedSchedule.schedule_reservee" class="flex items-center justify-center rounded-full w-6 h-6 bg-[#8737D8] text-white text-[10px] text-center">{{selectedSchedule.schedule_reservee.substring(0,2) }}</div>
                    <label class="control-label-bold text-right">{{ selectedSchedule.schedule_reservee }}</label>
                </div> 
            </div>
            <div class="flex items-center justify-between px-4 lg:px-10 py-4 border-b border-gray-200">
                <label class="control-label w-1/4">Zoom link</label>
                <label class="font-[600] text-[11px] md:text-[13px] text-btn-blue text-right w-3/4">{{ selectedSchedule.schedule_zoom_link }}</label>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="deleteModal" :close-click="closeDeleteModal" wrapper-class="w-full lg:w-4/12">
        <div class="flex flex-col w-full items-center justify-center">
            <Warning/>
            <h2 class="header-title mb-8">Are you sure you want to delete it?</h2>
            
            <div v-if="selectedLesson" class="flex text-black w-1/4 mb-2">
                <span class="control-label-bold">Date: &nbsp;</span>
                <span class="control-label-bold">{{moment(selectedLesson.start).format('MM/DD/YYYY')}}</span>
            </div>
            
            <div v-if="selectedLesson" class="flex flex-col bg-green-100 text-black border-l-[0.2rem] border-t-0 border-b-0 border-r-0 border-green-500 pl-2 w-1/4 mb-5">
                <span class="control-label-bold">Available</span>
                <span class="control-label">{{moment(selectedLesson.start).format('HH:mm') + ' ~ ' + moment(selectedLesson.end).format('HH:mm')}}</span>
            </div>

            <div class="flex lg:flex-row flex-col w-full p-6 lg:space-x-3 gap-2">
                <ButtonOuterBlue @click="closeDeleteModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="removeSchedule" add-class="w-full" :show-spinner="showSpinner">Yes, Delete it</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

</template>
<script setup>
    import { computed, onMounted, ref, watch } from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import { holidays } from '../../helpers/dropdown'
    import momentTimezone from 'moment-timezone'
    import moment from 'moment'

    import EventCalendar from '@/components/common/EventCalendar.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import TeacherTimeDropdown from '@/components/common/TeacherTimeDropdown.vue'
    import Warning from '@/components/common/svg/Warning.vue'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const createModal = ref(false)
    const deleteModal = ref(false)
    const detailsModal = ref(false)
    const user = computed(() => store.state.global.user)
    
    const showSpinner = ref(false)
    const showSpinnerSchedule = ref(false)
    const form = ref({
        start_date: null,
        end_date: null,
        date: null,
        times: []
    })
    const events = ref([])
    const selectedSchedule = ref({})
    const selectedLesson = ref(null)
    const disableDates = ref([])

    async function getSchedules() {
        showSpinnerSchedule.value = true
        let queryParams = {
            start_date: form.value.start_date,
            end_date: form.value.end_date,
            for_mentoring: 1
        }

        await axios.get('/v2/teachers/' + user.value.uuid + '/schedules', {params: queryParams}).then(async (response) => {
            events.value = response.data.map(item =>{
   
                return {
                    id: item.id,
                    uuid: item.uuid,
                    attendance_status_id: item.reservation ? item.reservation.attendance_status_id : null,
                    title: item.reservation ? item.reservation.reservee.name_en : 'Available',
                    start: item.start,
                    end: item.end,
                    allDay: false,
                    zoom_link: item.teacher.zoom_link,
                    topic: item.reservation ? item.reservation.topic : null,
                    reservee: item.reservation ? item.reservation.reservee.name_en : null,
                    status: item.reservation ? 'confirmed' : 'available',
                    allDay: false,
                    
                }
            })

            showSpinnerSchedule.value = false
        })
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
        form.value.start_date = e.start
        form.value.end_date = e.end

        router.push({
            name:'teacher_mentoring',
            query: getPayload()
        })
    }

    function closeCreateModal(){
        createModal.value = false
        form.value.date = null
        form.value.times = []
    }

    function closeDetailsModal(){
        selectedSchedule.value = []

        detailsModal.value = false
    }

    function closeDeleteModal(){
        deleteModal.value = false
    }

    function onClickEvent(e){
        selectedSchedule.value.schedule_date = momentTimezone(e.start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('MM/DD/YYYY')
        selectedSchedule.value.schedule_time = momentTimezone(e.start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('HH:mm') + ' ~ ' + momentTimezone(e.end).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('HH:mm') + ' (PST)'
        selectedSchedule.value.schedule_topic = e.extendedProps.topic
        selectedSchedule.value.schedule_reservee = e.extendedProps.reservee
        selectedSchedule.value.schedule_zoom_link = e.extendedProps.zoom_link
        selectedSchedule.value.id = e.id

        detailsModal.value = true
    }

    function onClickDeleteEvent(e){
        selectedLesson.value = e
        deleteModal.value = true
    }

    async function createSchedule() {
        showSpinner.value = true

        let formSchedule = {
            multiple: 1,
            date: form.value.date,
            times: form.value.times,
            user_id: user.value.id,
            for_mentoring: 1
        }

        await axios.post('/v2/schedules', formSchedule).then(async (response) => {
            await store.dispatch('showToaster',{
                open:true,
                type:'success',
                message: 'Schedule added successfully'
            })

            await getSchedules()
            closeCreateModal()
            showSpinner.value = false
        }).catch((error) => {
            showSpinner.value = false
        })
    }

    async function loadData(queryParam){
        console.log('load data is called')
        if(queryParam.start_date){
            form.value.start_date = queryParam.start_date
        }else{
            form.value.start_date = momentTimezone().tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).startOf('isoweek').subtract(1, 'd').format('YYYY-MM-DD')
        }

        if(queryParam.end_date){
            form.value.end_date = queryParam.end_date
        }else{
            form.value.end_date =  momentTimezone().tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).endOf('week').format('YYYY-MM-DD')
        }

        await getSchedules()
    }

    async function removeSchedule(){
        showSpinner.value = true
        await axios.delete('/v2/schedules/'+ selectedLesson.value.id).then(async (response) =>{
            
            await store.dispatch('showToaster',{
                open:true,
                type:'success',
                message: 'Schedule deleted successfully'
            })
            showSpinner.value = false
            deleteModal.value = false

            await getSchedules()
        }).catch(async (error) =>{
            deleteModal.value = false
            showSpinner.value = false
        })  
    }

    onMounted(async() => {
        loadData(route.query)

        // events.value = [
        //     {
        //         start: '2023-06-30 14:00',
        //         end: '2023-06-30 14:50',
        //         status: 'available'
        //     },
        //     {
        //         title: 'asdasdasdasd',
        //         start: '2023-06-30 15:00',
        //         end: '2023-06-30 15:50',
        //         status: 'reserved'
        //     }
        // ]
        disableDates.value = await holidays()
    })

    watch(() => route.query, (newVal, oldVal)=>{
        if(route.name === 'teacher_mentoring') loadData(newVal)
    })

</script>