<template>
    <ModalContainer :is-open="refs.scheduleModal" wrapper-class="overflow-hidden lg:h-[720px] w-full lg:w-4/6" :close-click="closeModal">
        <div class="flex flex-col w-full items-center px-5">
            <h2 class="text-[20px] font-[600] tracking-[0.1em] text-black mb-3">変更しますか？</h2>

            <div v-if="refs.showSpinner" class="flex items-center justify-center h-[500px]">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <div class="h-[500px] w-full overflow-hidden overflow-y-auto mb-7" :class="refs.showSpinner ? 'hidden' : ''">
                <EventCalendar
                    :events="refs.events"
                    @onClick="onClickEvent"
                    @getDateRange="getDateRange"
                    display-timezone="JST"
                ></EventCalendar>
            </div>

            <ButtonInnerBlue @click="toggleReasonAbsentModal" add-class="w-full lg:w-[350px] h-[50px] mb-3">
                取消する
            </ButtonInnerBlue>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="refs.lessonDetailsModal" :close-click="toggleLessonDetailsModal">
        <div class="flex flex-col w-full items-center">
            
            <h2 class="header-title my-5">予約情報</h2>

            <LessonDetails :lesson="refs.selectedLesson"/>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" @click="toggleLessonDetailsModal">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" @click="reScheduleReservation">Confirm</ButtonInnerBlue>
            </div>

        </div>
    </ModalContainer>

    <ModalContainer :is-open="refs.reasonAbsentModal" :close-click="toggleReasonAbsentModal">
        <div class="flex flex-col w-full px-7 pb-7 items-center">

            <Warning/>
            <h2 class="font-[600] text-[20px] text-center text-black tracking-[0.1em] mt-3 mb-6">取消しますか？</h2>
            <p class="control-label">予約したレッスンをキャンセルした場合、予約に使用したポイントの扱いは下記となります。</p>
            <div class="flex flex-col mt-3 mb-3 gap-2">
                <div class="flex gap-1">
                    <svg class="w-5" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.20569 3.28 8.40677 3.34099 8.57779 3.45527C8.74882 3.56955 8.88212 3.73197 8.96083 3.92201C9.03955 4.11204 9.06015 4.32115 9.02002 4.52289C8.97989 4.72463 8.88084 4.90994 8.73539 5.05539C8.58994 5.20084 8.40463 5.29989 8.20289 5.34002C8.00115 5.38015 7.79204 5.35955 7.60201 5.28083C7.41197 5.20212 7.24955 5.06882 7.13527 4.89779C7.02099 4.72677 6.96 4.52569 6.96 4.32C6.96 4.04417 7.06957 3.77965 7.26461 3.58461C7.45965 3.38957 7.72417 3.28 8 3.28ZM9.92 12.32H6.4C6.23026 12.32 6.06747 12.2526 5.94745 12.1325C5.82743 12.0125 5.76 11.8497 5.76 11.68C5.76 11.5103 5.82743 11.3475 5.94745 11.2275C6.06747 11.1074 6.23026 11.04 6.4 11.04H7.52V7.52H6.88C6.71026 7.52 6.54747 7.45257 6.42745 7.33255C6.30743 7.21252 6.24 7.04974 6.24 6.88C6.24 6.71026 6.30743 6.54747 6.42745 6.42745C6.54747 6.30743 6.71026 6.24 6.88 6.24H8.16C8.32974 6.24 8.49253 6.30743 8.61255 6.42745C8.73257 6.54747 8.8 6.71026 8.8 6.88V11.04H9.92C10.0897 11.04 10.2525 11.1074 10.3725 11.2275C10.4926 11.3475 10.56 11.5103 10.56 11.68C10.56 11.8497 10.4926 12.0125 10.3725 12.1325C10.2525 12.2526 10.0897 12.32 9.92 12.32Z" fill="#1F70D2"/>
                    </svg>
                    <p class="control-label w-full">受講開始時間から24時間以上前のキャンセル：<br>該当する予約済みのレッスンのKredoラーニングポイントを返還</p>
                </div>
                <div class="flex gap-1">
                    <svg class="w-5" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.20569 3.28 8.40677 3.34099 8.57779 3.45527C8.74882 3.56955 8.88212 3.73197 8.96083 3.92201C9.03955 4.11204 9.06015 4.32115 9.02002 4.52289C8.97989 4.72463 8.88084 4.90994 8.73539 5.05539C8.58994 5.20084 8.40463 5.29989 8.20289 5.34002C8.00115 5.38015 7.79204 5.35955 7.60201 5.28083C7.41197 5.20212 7.24955 5.06882 7.13527 4.89779C7.02099 4.72677 6.96 4.52569 6.96 4.32C6.96 4.04417 7.06957 3.77965 7.26461 3.58461C7.45965 3.38957 7.72417 3.28 8 3.28ZM9.92 12.32H6.4C6.23026 12.32 6.06747 12.2526 5.94745 12.1325C5.82743 12.0125 5.76 11.8497 5.76 11.68C5.76 11.5103 5.82743 11.3475 5.94745 11.2275C6.06747 11.1074 6.23026 11.04 6.4 11.04H7.52V7.52H6.88C6.71026 7.52 6.54747 7.45257 6.42745 7.33255C6.30743 7.21252 6.24 7.04974 6.24 6.88C6.24 6.71026 6.30743 6.54747 6.42745 6.42745C6.54747 6.30743 6.71026 6.24 6.88 6.24H8.16C8.32974 6.24 8.49253 6.30743 8.61255 6.42745C8.73257 6.54747 8.8 6.71026 8.8 6.88V11.04H9.92C10.0897 11.04 10.2525 11.1074 10.3725 11.2275C10.4926 11.3475 10.56 11.5103 10.56 11.68C10.56 11.8497 10.4926 12.0125 10.3725 12.1325C10.2525 12.2526 10.0897 12.32 9.92 12.32Z" fill="#1F70D2"/>
                    </svg>
                    <p class="control-label w-full">受講開始時間から24時間未満のキャンセル：<br>該当する予約済みのレッスンのKredoラーニングポイントを喪失</p>
                </div>
            </div>
            <div class="flex flex-col w-full gap-2 mb-2">
                <div class="flex w-full items-center gap-2">
                    <input type="checkbox" class="rounded-full border accent-gray-50 bg-white"/>
                    <span class="control-label">仕事の都合</span>
                </div>

                <div class="flex w-full items-center gap-2">
                    <input type="checkbox" class="rounded-full border accent-gray-50 bg-white"/>
                    <span class="control-label">プライベートの都合</span>
                </div>

                <div class="flex w-full items-center gap-2">
                    <input type="checkbox" class="rounded-full border accent-gray-50 bg-white"/>
                    <span class="control-label">体調が悪くなった</span>
                </div>

            </div>

            <div class="flex flex-col w-full gap-2 mb-3">
                <div class="flex w-full items-center gap-2">
                    <input type="checkbox" class="rounded-full border accent-gray-50 bg-white"/>
                    <span class="control-label">その他</span>
                </div>
                <TextArea></TextArea>
            </div>
            <ButtonInnerBlue @click="toggleAbsentModal" add-class="w-full lg:w-[350px] h-[50px] mt-5">取消する</ButtonInnerBlue>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="refs.absentModal" :close-click="toggleAbsentModal">
        <div class="flex flex-col w-full gap-5 items-center px-7 pb-7">
            <h2 class="font-[600] text-[20px] text-center text-black tracking-[0.1em] mt-3 mb-6">本当に取消しますか？</h2>

            <div class="flex w-full gap-3">
                <ButtonOuterBlue :show-spinner="refs.spinnerCancelReservation" @click="cancelReservation" add-class="w-full h-[50px]">はい、取消する</ButtonOuterBlue>
                <ButtonInnerBlue @click="toggleAbsentModal" add-class="w-full h-[50px]">キャンセル</ButtonInnerBlue>
            </div>

            <svg width="104" height="8" viewBox="0 0 104 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect y="2" width="20" height="4" rx="2" fill="#1F70D2"/>
                <circle opacity="0.2" cx="37" cy="4" r="4" fill="#1F70D2"/>
                <circle opacity="0.2" cx="58" cy="4" r="4" fill="#1F70D2"/>
                <circle opacity="0.2" cx="79" cy="4" r="4" fill="#1F70D2"/>
                <circle opacity="0.2" cx="100" cy="4" r="4" fill="#1F70D2"/>
            </svg>

        </div>
    </ModalContainer>
</template>

<script setup>
    import { ref, computed, reactive, onMounted, watch} from 'vue'
    import { useStore } from 'vuex';
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import LessonDetails from '@/components/common/LessonDetails.vue'
    import EventCalendar from '@/components/common/EventCalendar.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import Spinner from '@/components/Spinner.vue'

    const props = defineProps({
        reservation: {
            type: Object,
            default: {}
        },
        isOpen: {
            type: Boolean,
            default: false
        }
    })

    const emit = defineEmits(['close','cancelledReservation', 'unableToCancelReservation'])

    const store = useStore()
    const computedProps = reactive({
        user: computed(() => store.state.global.user)
    })

    const refs = ref({
        scheduleModal: false,
        lessonDetailsModal: false,
        lessonDetailsModal: false,
        reasonAbsentModal: false,
        absentModal: false,
        selectedLesson:{},
        events: [],
        schedules: [],
        reservations: [],
        formSchedule: {
            start: null,
            end: null,
            subject_uuid: null
        },
        cancelReservationPayload: {},
        showSpinner: false,
        spinnerCancelReservation: false,
    })

    const currentTimezone = momentTimezone.tz.guess()

    async function onClickEvent(e){
        // refs.value.lessonDetailsModal = true
        refs.value.selectedLesson = {
            id: props.reservation.id,
            course: props.reservation.subject.course.name,
            subject: props.reservation.subject.name,
            date: moment(e.start).format('MM/DD/YYYY - dddd'),
            time: moment(e.start).format('HH:mm') + ' ~ ' + moment(e.end).format('HH:mm'),
            zoom_link:'',
            points_from:computedProps.user.points_balance,
            points_to: computedProps.user.points_balance + props.reservation.subject.points_cost
        }
        alert('Feature will be avaiable soon')
    }

    function getDateRange(e){
        if( refs.value.scheduleModal){
            refs.value.formSchedule.start = e.start
            refs.value.formSchedule.end = e.end
            showSchedules(1)
            showSchedules(0)
            refs.value.events = refs.value.reservations.concat(refs.value.schedules)
        }
    }

    async function showSchedules(availability = 1){
        let queryParams = {
            available: 1,
            subject_uuid: props.reservation.subject.uuid
        }

        if(refs.value.formSchedule.start) queryParams.start_date = refs.value.formSchedule.start
        if(refs.value.formSchedule.end) queryParams.end_date = refs.value.formSchedule.end

        refs.value.showSpinner = true
        
        refs.value.events = []
        await axios.get('/v2/schedules', {params: queryParams}).then(async (response) => {
            if(response.data.schedules[0].length > 0){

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
                    schedule.title = props.reservation.subject.name
                    schedule.start = item.start
                    schedule.end = item.end
                    schedule.allDay = false
                    schedule.zoom_link = item.zoom_link

                    return schedule
                }) 

                if(availability)
                    refs.value.schedules = schedules
                else
                    refs.value.reservations = schedules

                refs.value.showSpinner = false
                
            }
        })
        
    }

    function reScheduleReservation(){
        //no api yet
    }

    async function cancelReservation(){
        refs.value.spinnerCancelReservation = true
        await axios.post('/v2/reservations/cancel', refs.value.cancelReservationPayload).then(async(response) =>{
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Successfully cancel reservation'
            })
            emit('cancelledReservation')
            refs.value.spinnerCancelReservation = false
        })
        .catch(() => {
            emit('unableToCancelReservation', refs.value.cancelReservationPayload.reservation_uuid)
            refs.value.spinnerCancelReservation = false
        })
        closeModal()
    }

    function closeModal(){
        if(refs.value.absentModal) refs.value.absentModal = false
        if(refs.value.reasonAbsentModal) refs.value.reasonAbsentModal = false
        if(refs.value.scheduleModal) refs.value.scheduleModal = false
        emit('close')
    }

    function toggleLessonDetailsModal(){
        refs.value.lessonDetailsModal =! refs.value.lessonDetailsModal
    }

    function toggleReasonAbsentModal(){
        refs.value.reasonAbsentModal =! refs.value.reasonAbsentModal
        
        //FIXME: once flow change
        if(refs.value.reasonAbsentModal === false){
            emit('close');
        }
    }

    function toggleAbsentModal(){
        refs.value.absentModal =! refs.value.absentModal
    }

    watch(() => props.isOpen, async(newVal, oldVal) =>{
        if(newVal){
            refs.value.cancelReservationPayload  = {
                reservation_uuid: props.reservation.uuid,
                should_refund: true,
                cancelled_by_teacher: false
            }
            // refs.value.scheduleModal = newVal
            refs.value.reasonAbsentModal = newVal //FIXME: once flow change
            refs.value.formSchedule.start = moment().startOf('isoweek').subtract(1, 'd').format('YYYY-MM-DD')
            refs.value.formSchedule.end = moment().endOf('week').format('YYYY-MM-DD')

            showSchedules(1)
            showSchedules(0)
            refs.value.events = refs.value.reservations.concat(refs.value.schedules)
        }else{
            // refs.value.scheduleModal = newVal
            refs.value.reasonAbsentModal = newVal //FIXME: once flow change
        }
       
    })


</script>