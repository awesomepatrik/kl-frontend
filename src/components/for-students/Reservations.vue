<template>
    <div :class="containerClass">
        <div class="flex flex-col lg:flex-row w-full lg:space-x-3 mb-8">
            <DropDown 
                @onChange="categoryChanged" 
                :options="categoryOptions" 
                id="ddlCategories"
                v-model="form.category_id" 
                label="カテゴリー" 
                wrapper-class="mb-3 lg:mb-0"
                input-class="h-[40px] w-full lg:min-w-[200px] "
            />
            <DropDown 
                @onChange="courseChanged" 
                :options="courseOptions"
                id="ddlCourses"
                v-model="form.course_uuid" 
                :label="courseDropdownLabel"
                wrapper-class="mb-3 lg:mb-0"
                input-class="h-[40px] w-full lg:min-w-[200px]"
            />
            <DropDown 
                @onChange="subjectChanged" 
                :options="subjectOptions"
                id="ddlSubjects" 
                v-model="form.subject_uuid" 
                label="サブジェクト" 
                wrapper-class="mb-3 lg:mb-0"
                input-class="h-[40px] w-full lg:min-w-[200px]"
            />
        </div>
        
        <EventCalendar
            :initial-date="form.start_date"
            :show-spinner="spinnerSchedule"
            :events="events"
            @onClick="onClickEvent"
            @getDateRange="getDateRange"
            display-timezone="JST"
        />
      
        <ModalContainer :is-open="showModal" wrapper-class="w-full md:w-3/6 lg:w-3/6" :close-click="onCancel">
            <div class="flex flex-col w-full items-center">
                <h2 class="text-center text-xl font-semibold tracking-wide mb-5 text-black">予約しますか？</h2>
                <LessonDetails :lesson="selectedLesson"/>

                <div v-if="user.account_type.is_subscription_based" class="flex w-full flex-col px-6">
                    <span class="control-label leading-[20px] text-black mb-3 ml-1">質問事項 (英語で記載をお願いします)</span>
                    <RichTextEditor
                        v-if="renderEditorComponent"
                        id="editor2"
                        wrapper-class="mb-3 h-64"
                        v-model="lessonComment.body" 
                        placeholder="ex) I want to know what OOP is. I would like to know more about the ‘〇〇’ in Chapter 2-3 of the Web Design Standards…"
                    />
                </div>

                <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 pb-0 gap-3">
                    <ButtonInnerBlue :show-spinner="spinnerConfirmReservationNoRedirect" add-class="w-full" @click="onConfirm(false)">確定して予約画面に戻る</ButtonInnerBlue>
                    <ButtonInnerBlue :show-spinner="spinnerConfirmReservation" add-class="w-full" @click="onConfirm(true)">確定して管理画面に進む</ButtonInnerBlue>
                </div>

                <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                    <ButtonOuterBlue add-class="w-full" @click="onCancel">キャンセル</ButtonOuterBlue>
                </div>
            </div>
        </ModalContainer>

    </div>
</template>

<script setup>
    import EventCalendar from '@/components/common/EventCalendar.vue'
    import EventCalendarOld from '@/components/common/EventCalendarOld.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import LessonDetails from '@/components/common/LessonDetails.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import { categoryRestrictionOptions, courseByCategoryRestrictionOptions, subjectByCourseRetrictionOptions } from '../../helpers/dropdown'

    import {computed, ref, onMounted, watch, nextTick} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter, onBeforeRouteUpdate } from 'vue-router'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'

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
        category_id: null,
        course_uuid: null,
        subject_uuid: null,
        start_date: null,
        end_date: null
    })
    const showModal = ref(false)
    const dateRange = ref(null)
    const selectedLesson = ref({})
    const reservationPayload = ref({})
    const spinnerConfirmReservation = ref(false)
    const spinnerConfirmReservationNoRedirect = ref(false)
    const categoryOptions = ref([])
    const courseOptions = ref([])
    const subjectOptions = ref([])
    const events = ref([])
    const scheduleList = ref([])
    const reservationList = ref([])
    const isDateRangeChange = ref(false)
    const lessonComment = ref({
        body: ''
    })
    const renderEditorComponent = ref(false)

    const subject = computed(() => store.state.global.subject)
    const user = computed(() => store.state.global.user)
    const containerClass = computed(() => {
        return props.showContainer ? 'content-container' : 'flex flex-col w-full'
    })
    const currentTimezone = momentTimezone.tz.guess()
    const spinnerSchedule = ref(false)
    const courseDropdownLabel = computed(() => (user.value.account_type.name === 'EI-IELTS (Native)') ? 'ティーチャー' : 'コース')

    async function onClickEvent(e){
        const originalScheduleTimezone = scheduleList.value.find(x => x.id === parseInt(e.id)).start_origin

        renderEditorComponent.value = true
        showModal.value = true
        selectedLesson.value = {
            id: e.id,
            course: courseOptions.value.find(x => x.value === form.value.course_uuid).text,
            subject: subject.value.name,
            date: moment(e.start).format('MM/DD/YYYY - dddd'),
            time: moment(e.start).format('HH:mm') + ' ~ ' + moment(e.end).format('HH:mm'),
            zoom_link: events.value.find(x => x.id === parseInt(e.id)).zoom_link,
            points_from: user.value.points_balance,
            points_to: subject.value.name === 'IELTS TEST' ? user.value.points_balance - (subject.value.points_cost * 2) : user.value.points_balance - subject.value.points_cost
        }
        
        reservationPayload.value = {
            subject_uuid: subject.value.uuid,
            reservation_date: momentTimezone(originalScheduleTimezone).tz('Asia/Manila').format('YYYY-MM-DD HH:mm'),
            timezone: momentTimezone.tz.guess()
        }
    }

    async function onConfirm(redirect){
        toggleReservationSpinner(redirect, true)
        await axios.post('/v2/reservations/make',reservationPayload.value).then(async(response) =>{
            // if comment is not empty, create comment
            if(lessonComment.value.body != '') {
                await axios.patch('/v2/reservations/' + response.data.reservation.uuid + '/comments', lessonComment.value ).then(async (response) => {
                    await store.dispatch('getUser')
                    await store.dispatch('showToaster',{
                        open: true,
                        type: 'success',
                        message: 'Successfully made a reservation'
                    })
                    showModal.value = false
                    toggleReservationSpinner(redirect, false)
                    
                    if(redirect) {
                        router.push({name: 'reserved_lesson'})
                    } else {
                        lessonComment.value.body = ''
                        renderEditorComponent.value = false
                        loadData(getPayload());
                    }
                }).catch((error) => {
                    toggleReservationSpinner(redirect, false)
                })
            } else {
                await store.dispatch('getUser')
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: 'Successfully made a reservation'
                })
                showModal.value = false
                toggleReservationSpinner(redirect, false)

                if(redirect) {
                    router.push({name: 'reserved_lesson'})
                } else {
                    loadData(getPayload());
                }
            }
            
        }).catch(async (error) =>{
            toggleReservationSpinner(redirect, false)
        })
    }

    function toggleReservationSpinner(redirect, value) {
        if(redirect) {
            spinnerConfirmReservation.value = value
        } else {
            spinnerConfirmReservationNoRedirect.value = value
        }
    }

    function onCancel(){
        showModal.value = false
    }

    function getPayload(){
        let payload = {}

        Object.keys(form.value).forEach((key) => {
            if(form.value[key])
                payload[key] = form.value[key]
        })

        return payload
    }

    async function categoryChanged(e){
        isDateRangeChange.value = false
        form.value.course_uuid = null
        form.value.subject_uuid = null
        events.value = []
        courseOptions.value = []
        subjectOptions.value = []
        if(e){
            router.push({
                name:'lesson_reservation',
                query: getPayload()
            })
        }
    }

    async function courseChanged(e){
        isDateRangeChange.value = false
        form.value.subject_uuid = null
        events.value = []
        subjectOptions.value = []
        if(e){
            router.push({
                name:'lesson_reservation',
                query: getPayload()
            })
        }
    }

    async function subjectChanged(e){
        isDateRangeChange.value = false
        events.value = []
        if(e){
            router.push({
                name:'lesson_reservation',
                query: getPayload()
            })
        }
    }

    async function getDateRange(e){
        isDateRangeChange.value = true
        form.value.start_date = e.start
        form.value.end_date = e.end

        router.push({
            name:'lesson_reservation',
            query: getPayload()
        })
    }

    async function showSchedules(){
        let queryParams = {
            available: 1,
            present_schedules: 1
        }
        
        if(form.value.start_date) queryParams.start_date = form.value.start_date 
        if(form.value.end_date) queryParams.end_date = form.value.end_date
        if(form.value.subject_uuid) queryParams.subject_uuid = form.value.subject_uuid

        await axios.get('/v2/schedules', {params: queryParams}).then(async (response) => {

            // reset scheduleList values before populating
            scheduleList.value = [];
            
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

                    const currentDate = new Date()
                    const itemDate = new Date(momentTimezone(item.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('M/D/YYYY HH:mm:ss'))
            
                    schedule.id = item.id
                    schedule.title = item.reservation ? item.reservation.subject.name : subject.value.name
                    schedule.start = item.start
                    schedule.end = item.end
                    schedule.start_origin = item.start
                    schedule.end_origin = item.end
                    schedule.allDay = false
                    schedule.zoom_link = item.zoom_link
                    if(item.reservation)  schedule.attendance_status_id = item.reservation.attendance_status_id

                    if (item.reservation && (item.reservation.status === 'attended'  || item.reservation.attendance_status_id === 2 ||  item.reservation.attendance_status_id === 3 ||  item.reservation.attendance_status_id === 4))
                        schedule.status = 'attended_student'
                    else if(item.reservation && item.reservation.status === 'confirmed')
                        schedule.status = 'confirmed_disabled'
                    else if (item.reservation && item.reservation.status === 'no show')
                        schedule.status = 'noshow_disabled'
                    else
                        schedule.status = 'available_student'

                    return schedule
                })

                scheduleList.value = schedules
            }
        })
    }

    async function loadData(queryParam){
        spinnerSchedule.value = true

        if(!isDateRangeChange.value) categoryOptions.value = await categoryRestrictionOptions('online+lesson')

        if(queryParam.start_date){
            form.value.start_date = queryParam.start_date
        }else{
            form.value.start_date = momentTimezone().tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).startOf('week').format('YYYY-MM-DD')
        }

        if(queryParam.end_date){
            form.value.end_date = queryParam.end_date
        }else{
            form.value.end_date =  momentTimezone().tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).endOf('week').format('YYYY-MM-DD')
        }
        
        if(queryParam.category_id){
            if(!isDateRangeChange.value) courseOptions.value = await courseByCategoryRestrictionOptions(parseInt(queryParam.category_id), 'online+lesson')
            form.value.category_id = parseInt(queryParam.category_id)
        }else{
            form.value.category_id =  null
        }
        
        if(queryParam.course_uuid){
            if(!isDateRangeChange.value) subjectOptions.value = await subjectByCourseRetrictionOptions(queryParam.course_uuid, 'online+lesson')
            form.value.course_uuid =  queryParam.course_uuid
        }else{
            form.value.course_uuid = null
        }
            
        if(queryParam.subject_uuid){
            form.value.subject_uuid =  queryParam.subject_uuid

            if(!isDateRangeChange.value){
                if(form.value.subject_uuid) await store.dispatch('getSubject', form.value.subject_uuid)
            }
            
            events.value = []
            await showSchedules()

            events.value = scheduleList.value
        }else{
            form.value.subject_uuid = null
        }

        spinnerSchedule.value = false
    }

    onMounted(async () =>{
        loadData(route.query)
    })

    watch(() => route.query, (newVal, oldVal)=>{
        if(route.name === 'lesson_reservation') loadData(newVal)
    })
</script>

<style scoped>

</style>