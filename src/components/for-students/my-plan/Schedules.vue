<template>
    <div :class="wrapper">
        <EventCalendar
            :initial-date="form.start_date"
            :show-spinner="spinnerSchedule"
            :events="schedules"
            @getDateRange="getDateRange"
            @onClick="onClickEvent"
            display-timezone="JST"
        />

        <div class="flex flex-wrap w-full justify-center items-center mt-6 gap-6">
            <div class="flex items-center gap-1 control-label">
                <div class="rounded-full bg-blue-500 w-3 h-3"></div>
                <span>予約済み</span>
            </div>
            <div class="flex items-center gap-1 control-label">
                <div class="rounded-full bg-green-500 w-3 h-3"></div>
                <span>出席済み</span>
            </div>
            <div class="flex items-center gap-1 control-label">
                <div class="rounded-full bg-[#EBB305] w-3 h-3"></div>
                <span>欠席</span>
            </div>
            <div class="flex items-center gap-1 control-label">
                <div class="rounded-full bg-black w-3 h-3"></div>
                <span>フィードバック待ち</span>
            </div>
        </div>
    </div>

    <ModalContainer :is-open="lesson.modal" :close-click="closeModal">
        <h2 class="header-title text-center pb-6 border-b border-gray-200">レッスンの詳細</h2>

        <div v-if="lesson.details" class="flex flex-col">
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Course</label>
                <label class="control-label-bold tracking-wide">{{ lesson.details.subject.course.name }}</label>
            </div>
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Subject</label>
                <label class="control-label-bold tracking-wide">{{ lesson.details.subject.name }}</label>
            </div>
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Date</label>
                <label class="control-label-bold tracking-wide">{{ moment(lesson.details.schedule.start).tz('Asia/Tokyo').format('M/DD/YYYY - dddd') }}</label>
            </div>
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Time</label>
                <label class="control-label-bold tracking-wide">{{ moment(lesson.details.schedule.start).tz('Asia/Tokyo').format('HH:mm')  }} ~ {{ moment(lesson.details.schedule.end).tz('Asia/Tokyo').format('HH:mm') }} (JST)</label>
            </div>
            <div class="flex items-center w-full p-8">
                <ButtonInnerBlue @click="join(lesson.details.zoom_link)" add-class="w-full" :disabled="showJoin ? false : true">参加する</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="mentoring.modal"  :close-click="closeModal">
        <h2 class="header-title text-center pb-6 border-b border-gray-200">メンタリング詳細</h2>
        <div v-if="mentoring.details" class="flex flex-col">
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Date</label>
                <label class="control-label-bold tracking-wide">{{ moment(mentoring.details.schedule.start).tz('Asia/Tokyo').format('M/DD/YYYY') }}</label>
            </div>
            <div class="flex items-center justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label tracking-wide">Time</label>
                <label class="control-label-bold tracking-wide">{{ moment(mentoring.details.schedule.start).tz('Asia/Tokyo').format('HH:mm') }} ~ {{ moment(mentoring.details.schedule.end).tz('Asia/Tokyo').format('HH:mm') }} (JST)</label>
            </div>
            <div class="flex items-start justify-between px-8 py-4 border-b border-gray-200">
                <label class="control-label w-1/4 tracking-wide">Topic</label>
                <label class="control-label-bold w-3/4 h-16 overflow-y-auto text-right tracking-wide">
                    {{ mentoring.details.topic }}
                </label>
            </div>
            <div class="flex items-center w-full p-8">
                <ButtonInnerBlue @click="join(mentoring.details.zoom_link)" add-class="w-full" :disabled="showJoin ? false : true">参加する</ButtonInnerBlue>
            </div>
        </div>

    </ModalContainer>

    <ModalContainer :is-open="event.modal"  :close-click="closeModal">
        <template v-if="event.details">
            <h2 class="header-title text-center pb-6 border-b border-gray-200 bg-white z-30">{{ event.details.title }}</h2>

            <div class="p-8 max-h-[calc(100vh-350px)] overflow-y-auto">
                <RichTextEditor v-model="event.details.description" class="preview-rich-text-box" id="richEventPreview" :editable="false"/>
            </div>

            <div class="flex flex-col bg-gray-200 gap-2 py-4 px-4 lg:px-9">
                <div class="flex w-full gap-2">
                    <div class="flex w-auto mt-1">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 1C4.13542 1 1 4.13542 1 8C1 11.8646 4.13542 15 8 15C11.8646 15 15 11.8646 15 8C15 4.13542 11.8646 1 8 1Z" stroke="#051222" stroke-miterlimit="10"/>
                            <path d="M8 3.3335V8.5835H11.5" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="flex flex-col">
                        <label class="control-label">{{ eventSchedule }} (JST)</label> 
                        <a :href="'https://calendar.google.com/calendar/render?action=TEMPLATE&dates=' + moment(event.details.start).tz('Asia/Manila').format('YYYYMMDD') + getTimeforCalendar(event.details.start) +'%2F' + moment(event.details.end).tz('Asia/Manila').format('YYYYMMDD') + getTimeforCalendar(event.details.end) + '&details=' + event.details.description + '&location='+ event.details.link + '&text=' + event.details.title" 
                            :title="event.details.title"
                            target="_blank"
                            class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer"
                        >
                            Add to calendar
                        </a>
                    </div> 
                </div>

                <div class="flex w-full gap-2">
                    <template v-if="event.details.link && event.details.reserved">
                        <a :href="event.details.link" 
                            target="_blank"
                            class="font-[400] text-[11px] md:text-[13px]"
                            :class="showJoin ? 'cursor-pointer' : 'pointer-events-none'"
                        >
                            <div class="flex w-auto">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.65405 8.77099C6.95668 9.17556 7.34277 9.51032 7.78614 9.75255C8.22952 9.99479 8.71981 10.1388 9.22375 10.1749C9.72769 10.211 10.2335 10.1383 10.7069 9.96173C11.1802 9.78515 11.6101 9.50883 11.9673 9.15151L14.0813 7.03749C14.7231 6.37298 15.0782 5.48297 15.0702 4.55915C15.0622 3.63534 14.6916 2.75164 14.0384 2.09838C13.3851 1.44512 12.5014 1.07457 11.5776 1.06654C10.6538 1.05851 9.76378 1.41365 9.09927 2.05546L7.88723 3.26045" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9.47276 7.36168C9.17014 6.9571 8.78404 6.62234 8.34067 6.38011C7.89729 6.13787 7.40701 5.99382 6.90306 5.95773C6.39912 5.92164 5.89331 5.99435 5.41994 6.17093C4.94657 6.34751 4.51671 6.62383 4.15953 6.98115L2.04551 9.09517C1.4037 9.75968 1.04856 10.6497 1.05659 11.5735C1.06462 12.4973 1.43517 13.381 2.08843 14.0343C2.74169 14.6875 3.62539 15.0581 4.54921 15.0661C5.47302 15.0742 6.36303 14.719 7.02754 14.0772L8.23253 12.8722" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <label class="ml-2 text-btn-blue">{{ event.details.link }}</label>
                            </div>
                        </a>
                    </template>
                    
                    <template v-else>
                        <div class="flex w-auto">
                            <svg width="12" height="17" viewBox="0 0 12 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.19257 1C3.32584 1 1 3.21369 1 5.94015C1 9.07732 4.46171 14.0488 5.73281 15.766C5.78557 15.8385 5.85472 15.8975 5.93462 15.9381C6.01453 15.9788 6.10291 16 6.19257 16C6.28222 16 6.37061 15.9788 6.45051 15.9381C6.53041 15.8975 6.59956 15.8385 6.65232 15.766C7.92342 14.0496 11.3851 9.07985 11.3851 5.94015C11.3851 3.21369 9.05929 1 6.19257 1Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M6.19259 7.92362C7.14851 7.92362 7.92344 7.14869 7.92344 6.19277C7.92344 5.23684 7.14851 4.46191 6.19259 4.46191C5.23666 4.46191 4.46173 5.23684 4.46173 6.19277C4.46173 7.14869 5.23666 7.92362 6.19259 7.92362Z" stroke="#1F70D2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <a class="font-[400] text-[11px] md:text-[13px] text-btn-blue cursor-pointer">{{ event.details.address }}</a>
                    </template>
                </div>

            </div>
        </template>
    </ModalContainer>
</template>

<script setup>
    import EventCalendar from '@/components/common/EventCalendar.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import { computed, onMounted, ref, watch } from 'vue'
    import { useStore } from 'vuex'
    import moment from 'moment-timezone'

    const props = defineProps({
        class: {
            type: String,
            default: null
        },
        user: {
			type: Object,
			default: null
		}
    })

    const store = useStore()

    const form = ref({
        from: null,
        to: null,
        paginate: 0
    })
    const schedules = ref([])
    const spinnerSchedule = ref(false)

    const lesson = ref({
        modal: false,
        details: null
    })
    const mentoring = ref({
        modal: false,
        details: null
    })
    const event = ref({
        modal: false,
        details: null
    })
    const selectedType = ref(null)
    const showJoin = ref(false)

    const user = computed(() => {
        return props.user ? props.user : store.state.global.user
    })
    const wrapper = computed(() => {
        return [
            'flex flex-col gap-6"',
            props.class
        ]
    })
    const eventSchedule = computed(() => {
        if(event.value.details){
            const from = moment(event.value.details.start).tz('Asia/Manila').format('dddd, MMM DD, YYYY') + ' at ' +  moment(event.value.details.start).tz('Asia/Manila').format('hh:mm A')
            const to = moment(event.value.details.end).tz('Asia/Manila').format('dddd, MMM DD, YYYY') + ' at ' +  moment(event.value.details.end).tz('Asia/Manila').format('hh:mm A') 
            return from + ' to ' + to
        }
    })

    function getTimeforCalendar(date){
        return 'T' + moment(date).tz('Asia/Manila').format('HHmm') + '00Z+09:00'
    }

    async function getDateRange(e){
        form.value.from = e.start
        form.value.to = e.end
        await getSchedules()
    }

    function getQueryParams(){
        let queryParams = {available: 0}
        Object.keys(form.value).forEach((key) => {
            if(form.value[key]) queryParams[key] = form.value[key]
        })
        return queryParams
    }

    function closeModal(){
        switch(selectedType.value) {
            case 'lesson' :
                lesson.value.modal = false
                break
            case 'mentoring' :
                mentoring.value.modal = false
                break
            case 'event' :
                event.value.modal = false
                break
        }
    }

    function onClickEvent(e){
        let start = null
        let end = null
        let currentDate = null

        if(e.extendedProps.type === 'event'){
            start = moment(e.start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).add(-10, 'minutes')
            end = moment(e.end).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE)
            currentDate = moment(new Date).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE)
        }else{
            start = moment(e.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).add(-10, 'minutes')
            end = moment(e.end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE)
            currentDate = moment(new Date).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE)
        }
        
        selectedType.value = e.extendedProps.type
        switch(selectedType.value) {
            case 'lesson' :
                lesson.value.modal = true
                lesson.value.details = e.extendedProps.item
                break
            case 'mentoring' :
                mentoring.value.modal = true
                mentoring.value.details = e.extendedProps.item
                break
            case 'event' :
                event.value.modal = true
                event.value.details = e.extendedProps.item
                break
        }

        if(currentDate >= start && currentDate <= end) 
            showJoin.value = true
        else
            showJoin.value = false
    }

    async function getSchedules(){
        spinnerSchedule.value = true
        
        schedules.value = []
        await axios.get('/v2/students/'+ user.value.uuid + '/bookings', {params: getQueryParams()}).then((response) => {

            const lessons = response.data.bookings.lessons.filter(x => x.status !== 'cancelled').map((item) => {
                return {
                    title: item.subject ? item.subject.name : item.topic,
                    start: item.schedule.start,
                    end: item.schedule.end,
                    type: 'lesson',
                    status: getStatus(item),
                    attendance_status_id: item.attendance_status_id,
                    item: item
                }
            })

            const mentorings = response.data.bookings.mentorings.filter(x => x.status !== 'cancelled').map((item) => {
                return {
                    title: item.subject ? item.subject.name : item.topic,
                    start: item.schedule.start,
                    end: item.schedule.end,
                    type: 'mentoring',
                    status: getStatus(item),
                    attendance_status_id: item.attendance_status_id,
                    item: item
                }
            })

            const events = response.data.bookings.events.map((item) => {
                return {
                    title: item.title,
                    start: item.start,
                    end: item.end,
                    type: 'event',
                    status: 'confirmed',
                    item: item
                }
            })

            schedules.value = lessons.concat(mentorings, events)
        })

        spinnerSchedule.value = false
    }

    function getStatus(item){
        if (item.reservation && (item.status === 'attended'  || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4))
            return 'attended'
        else if(item.status === 'confirmed')
            return item.status
        else if (item.status === 'no show')
            return item.status
        else
            return 'available_student'
    }

    function join(url){
        window.open(url, '_blank')
    }

    onMounted(async() => {
        form.value.from = moment().weekday(0).format('YYYY-MM-DD')
        form.value.to = moment().weekday(6).format('YYYY-MM-DD')
        await getSchedules()
    })

</script>