<template>
    <div :class="containerClass">
        <div class="flex flex-col lg:flex-row justify-between items-center mb-5 gap-3">
            <div v-if="!homePage" class="flex w-full gap-4 justify-end flex lg:hidden">
                <div class="whitespace-nowrap">
                    <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://docs.google.com/spreadsheets/d/1UkQKR4JedvawoawbHAiyEp1ZHWf5DwN7qgeOAkbQkWU/edit#gid=0" target="_blank">
                        Milestone sheet
                    </a>
                </div>
                <div class="whitespace-nowrap">
                    <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://kredo-portal.herokuapp.com/feedback" target="_blank">
                        Kredo Portal
                    </a>
                </div>                
            </div>

            <div class="flex flex-col lg:flex-row w-full lg:space-x-3 mb-8 lg:items-end">
                <DatePicker 
                    label="Date"
                    id="date-schedule"
                    wrapper-class="w-full lg:w-[160px] mb-3 lg:mb-0" 
                    input-class="h-[40px]"
                    v-model="formSchedule.date"
                    :disabled-dates="disableDates.map(x => x.date)"
                />
                <TeacherTimeDropdown 
                    wrapper-class="w-full lg:w-[160px] mb-3 lg:mb-0"
                    input-class="h-[40px]"
                    v-model="formSchedule.times"
                />
                <ButtonInnerBlue @click="saveSchedule" :show-spinner="showSpinner" add-class="w-full lg:w-[160px] h-[40px] ">Add Schedule</ButtonInnerBlue>
            </div>
            
            <div v-if="!homePage" class="flex gap-4 items-center hidden lg:flex">
                <div class="whitespace-nowrap">
                    <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://docs.google.com/spreadsheets/d/1UkQKR4JedvawoawbHAiyEp1ZHWf5DwN7qgeOAkbQkWU/edit#gid=0" target="_blank">
                        Milestone sheet
                    </a>
                </div>
                <div class="whitespace-nowrap">
                    <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://kredo-portal.herokuapp.com/feedback" target="_blank">
                        Kredo Portal
                    </a>
                </div>                
            </div>
        </div>

        <EventCalendar
            :events="events"
            :show-spinner="showSpinnerSchedule"
            :initial-date="form.start"
            @onClick="onClickEvent"
            @onClickDelete="onClickDeleteEvent"
            @getDateRange="getDateRange"
            display-timezone="PST"
        />
    </div>

    <ModalContainer :is-open="deleteModal" :close-click="closeDeleteModal" wrapper-class="w-full lg:w-2/6">
        <div class="flex flex-col w-full items-center justify-center">
            <Warning/>
            <span class="font-[600] text-[20px] leading-[27px] mb-5">
                Are you sure you want to delete it?
            </span>
            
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

    <LessonTeacherNoteModal 
        :open="detailsModal"
        :schedule="selectedFeedbackLesson"
        @saved="saveFeedBack"
        @cancelledLesson="cancelledLesson"
        @closed="closeDetailsModal"
    />

</template>

<script setup>
    import EventCalendar from '@/components/common/EventCalendar.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import TeacherTimeDropdown from '@/components/common/TeacherTimeDropdown.vue'
    import LessonTeacherNoteModal from '@/components/modals/LessonTeacherNoteModal.vue'
    import Spinner from '@/components/Spinner.vue'
    import {computed, ref, onMounted} from 'vue'
    import {useStore} from 'vuex'
    import { holidays } from '../../helpers/dropdown'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'

    const props = defineProps({
        showContainer: {
            type: Boolean,
            default: true
        },
        homePage: {
            type: Boolean,
            default: false
        }, 
    })

    const containerClass = computed(() => {
        return props.showContainer ? 'content-container' : 'flex flex-col w-full'
    })  

    const store = useStore()
    const role = computed(() => store.state.global.user.role)
    const currentTimezone = momentTimezone.tz.guess()
    const events = computed(() => {
        return store.state.teacher.teacherSchedules.map(item =>{

            const currentDate = new Date()
            const itemDate = new Date(item.start)

            let schedule = {}
            let title = null
            let status = null

            if(item.reservation === null && itemDate > currentDate) {
                title = 'Available'
                status = 'available'

            }else if(item.reservation === null && itemDate < currentDate){
                title = 'Not Reserved'
                status = 'available'
            }else{
                title = item.reservation.subject.name
                status =  item.reservation.status
            }

            schedule = {
                id: item.id,
                uuid: item.uuid,
                title: title,
                start: item.start,
                end: item.end,
                allDay: false,
                status: status
            }

            if(item.reservation){
                schedule.attendance_status_id = item.reservation.attendance_status_id
            }

            return schedule
        }) 
    })
    const eventScheduleList = computed(() => store.state.teacher.teacherSchedules)
    const user = computed(() => store.state.global.user)
    
    const form = ref({
        start: null,
        end: null,
        user_id: user.value.uuid
    })
    const formSchedule = ref({
        multiple: 1,
        date: null,
        times: [],
        user_id: user.value.id,
        
    })
    const deleteModal = ref(false)
    const detailsModal = ref(false)
    const showSpinner = ref(false)
    const showSpinnerSchedule = ref(false)
    const date = ref(null)
    const time = ref([
        {
            hours: '09',
            minutes: '00'
        },{
            hours: '10',
            minutes: '00'
        }
    ])
   
    const selectedLesson = ref(null)
    const selectedFeedbackLesson = ref(null)
    const disableDates = ref([])

    function onClickEvent(e) {
        const scheduleDetails = eventScheduleList.value.find(x => x.id === parseInt(e.id))
        selectedFeedbackLesson.value = scheduleDetails
        detailsModal.value = true
    }

    function onClickDeleteEvent(e){
        selectedLesson.value = e
        deleteModal.value = true
    }

    async function saveFeedBack(e){
       await showSchedules()
       selectedFeedbackLesson.value =  eventScheduleList.value.find(x => x.id === e.id)
    }

    function cancelledLesson(){
        showSchedules()
        detailsModal.value = false
    }

    function closeDetailsModal() {
        detailsModal.value = false  
    }

    function closeDeleteModal(){
        deleteModal.value = false
    }

    function getDateRange(e){
        form.value.start = e.start
        form.value.end = e.end
        showSchedules()
    }

    async function saveSchedule(){
        showSpinner.value = true
        await axios.post('/v2/schedules', formSchedule.value).then(async (response) => {
            await store.dispatch('showToaster',{
                open:true,
                type:'success',
                message: 'Schedule added successfully'
            })

            await showSchedules()
            showSpinner.value = false
        }).catch((error) => {
            showSpinner.value = false
        })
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

            await showSchedules()
        }).catch(async (error) =>{
            deleteModal.value = false
            showSpinner.value = false
        })  
    }

    async function showSchedules(){
        showSpinnerSchedule.value = true 
        await store.dispatch('getTeacherSchedules', form.value)
        showSpinnerSchedule.value = false
    }

    onMounted(async() =>{
        form.value.start = moment().startOf('isoweek').subtract(1, 'd').format('YYYY-MM-DD')
        form.value.end =  moment().endOf('week').format('YYYY-MM-DD')
        await showSchedules()
        disableDates.value = await holidays()
    })


</script>

<style scoped>

</style>