<template>
    <div class="flex flex-col min-h-[500px]">
        <h2 class="header-title w-full text-black mb-5">Reserved Lesson Schedule</h2>
        <div class="content-container">
            <div class="flex flex-col lg:flex-row gap-3 mb-5">
                <DropDown 
                    v-model="form.course_uuid"
                    :options="courseOptions" 
                    label="Course" 
                    wrapper-class="w-full lg:w-[160px]"
                    input-class="h-[40px]"
                    id="ddlCourse"
                    @onChange="courseChange"
                />
                <DropDown 
                    v-model="form.subject_uuid"
                    :options="subjectOptions" 
                    label="Subject" 
                    wrapper-class="w-full lg:w-[160px]"
                    input-class="h-[40px]"
                    id="ddlSubject"
                    @onChange="subjectChange"
                />
                <DatePicker v-model="date" 
                    label="Lesson Date" 
                    wrapper-class="w-full lg:w-[210px]"
                    input-class="h-[40px]"
                    id="lessonDate"
                    :range="true"
                    :multi-calendars="true"
                    @onChange="dateChange"
                />
            </div>

            <div v-if="showSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <div v-else-if="!showSpinner && reservationList.length > 0" v-for="item in reservationList" :key="item.id" class="flex flex-col mb-5" >
                <h2 class="control-label-bold tracking-[0.1em] mb-4">{{item.date}}</h2>

                <div v-for="lesson in item.lessons" :key="lesson.id" class="border-t border-b border-r border-default-border rounded-lg mb-2">

                    <div class="flex flex-col lg:flex-row justify-between w-full h-auto lg:h-[48px] border-l-[6px] rounded-lg shadow-sm py-2 lg:py-0 px-5 lg:px-10"
                         :class="getBorderCorlor(lesson)"
                    >

                        <div class="flex flex-col lg:flex-row justify-between lg:justify-start items-center mb-3 lg:mb-0 w-full gap-3">
                            <div class="flex justify-between lg:justify-start w-full items-center">
                                <span class="control-label w-44 text-black">{{lesson.time}}</span>
                                <span class="control-label-bold text-right lg:text-left px-1">{{lesson.title}}</span>
                            </div>

                            <div class="flex w-full items-center">
                                <span class="control-label px-1 text-center">{{lesson.student}} </span>
                            </div>
                           
                        </div>

                        <div class="flex w-full lg:w-auto justify-end items-center gap-4">
                            <ButtonOuterBlue @click="notes(lesson)" add-class="h-[30px] w-full lg:w-[120px] font-normal">
                                Hearing Note
                            </ButtonOuterBlue>

                            <ButtonInnerBlue @click.prevent="participate(lesson)"
                                add-class="h-[30px] w-full lg:w-[120px] font-normal"
                                :class="getDisableZoomStatus(lesson.status)"
                            >
                                Join the lesson
                            </ButtonInnerBlue>
                            
                            <!-- TODO: this modal should be detail modal not absent modal -->
                            <!-- <a @click.prevent="change(lesson)" v-if="lesson.status === 'confirmed'" href="#" class="text-[13px] font-[300] text-blue-600">Edit</a> -->
                        </div>

                    </div>

                </div>
            </div>

            <div v-else class="flex w-full h-32 items-center justify-center control-label-bold">
                - No Results -
            </div>
        </div>
    </div>

    <LessonStudentNoteModal
        :lesson="reservation"
        :open="noteModal"
        @close="toggleNoteModal"
    />

    <LessonChangeModal 
        :is-open="editModal" 
        :reservation="reservation" 
        @cancelledReservation="cancelledReservation"
        @close="toggleEditModal" 
    >
    </LessonChangeModal>
</template>

<script setup>
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Spinner from '@/components/Spinner.vue'
    import LessonChangeModal from '@/components/modals/LessonChangeModal.vue'
    import LessonStudentNoteModal from '@/components/modals/LessonStudentNoteModal.vue'
    import { useStore } from 'vuex'
    import { ref, onMounted} from 'vue'
    import { courseUidOptions, subjectByCourseOptions } from '../../helpers/dropdown'
    import { useRoute, useRouter } from 'vue-router'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'

    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    const courseOptions = ref([])
    const subjectOptions = ref([])
    const reservationList = ref([])
    const showSpinner = ref(false)
    const editModal = ref(false)
    const noteModal = ref(false)
    const reservations = ref([])
    const reservation = ref({})

    const date = ref([])
    const form = ref({
        course_uuid: null,
        subject_uuid: null,
        from: null,
        to: null
    })
    
    function toggleEditModal(){
        editModal.value =! editModal.value
    }

    function getBorderCorlor(item){
        if(item.status === 'cancelled')
            return 'border-pink-600'
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'border-green-600 '
        else if(item.status === 'no show' || item.attendance_status_id === 1)
            return 'border-yellow-500'
        else if(item.status === 'confirmed')
            return 'border-blue-600 '
    }

    function getDisableZoomStatus(status){
        return [
            {'opacity-100 cursor-pointer': status === 'confirmed'}, 
            {'opacity-30 cursor-not-allowed': status === 'attended'}, 
            {'opacity-30 cursor-not-allowed': status === 'no show'},
            {'opacity-30 cursor-not-allowed ': status === 'cancelled'},
        ]
    }

    function participate(lesson){
        if(lesson.status === 'confirmed'){
            window.open(lesson.zoom_link, '_blank');
        }
    }

    function notes(lesson){
        reservation.value = reservations.value.find(x => x.id === lesson.id)
        console.log(reservation)
        noteModal.value = true
    }

    function change(lesson){
        reservation.value = reservations.value.find(x => x.id === lesson.id)
        editModal.value = true
    }

    function toggleNoteModal(){
        noteModal.value =! noteModal.value
    }

    function getQueryParams(){
        let queryParam = {}

        Object.keys(form.value).forEach((key) =>{
            if(form.value[key])
                queryParam[key] = form.value[key]
        })

        return queryParam
    }

    async function courseChange(e){
        let queryParam = {}

        form.value.subject_uuid = null
        subjectOptions.value = []

        if(e){
            form.value.course_uuid = e
            subjectOptions.value = await subjectByCourseOptions(e)
        }else{
            await getReservedLessonList()
        }

        queryParam = getQueryParams()
        router.push({
            name: 'admin_home',
            query: queryParam
        })

    }

    async function subjectChange(e){
        let queryParam = {}

        form.value.subject_uuid = null

        if(e)
            form.value.subject_uuid = e
        
        queryParam = getQueryParams()
        router.push({
            name: 'admin_home',
            query: queryParam
        })

        await getReservedLessonList()
    }

    async function dateChange(dates){
        let queryParam = {}
        
        form.value.from = null
        form.value.to = null

        if(dates){
            if(dates[0]) form.value.from = moment(dates[0]).format('YYYY-MM-DD')
            if(dates[1]) form.value.to = moment(dates[1]).format('YYYY-MM-DD')
        }

        queryParam = getQueryParams()
        router.push({
            name: 'admin_home',
            query: queryParam
        })

        await getReservedLessonList()
    }

    async function getReservedLessonList(){
        const queryParam = getQueryParams()

        if(queryParam.course_uuid) delete queryParam.course_uuid

        reservationList.value = []
        showSpinner.value = true
        await axios.get('/v2/reservations', {params: queryParam}).then(async (response) => {
            reservations.value = response.data.reservations

            response.data.reservations.map((item, index) => {

                const lessonObj = {
                    id: item.id,
                    subject_uuid: item.subject.uuid,
                    time: momentTimezone(item.schedule.start).tz('Asia/Manila').format('HH:mm') + ' (PH)' + ' / ' + momentTimezone(item.schedule.start).tz('Japan').format('HH:mm') + ' (JP)',
                    title: item.subject.name,
                    zoom_link: item.zoom_link,
                    status: item.status,
                    attendance_status_id: item.attendance_status_id,
                    student: item.reservee.name_en,
                    teacher: item.schedule.teacher ? item.schedule.teacher.name_en : ''
                }

                const date = momentTimezone(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('M/D (ddd)') === momentTimezone(new Date()).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('M/D (ddd)') 
                ? 'Today' 
                : momentTimezone(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('M/D (ddd)')

                if(reservationList.value.length === 0) {
                    reservationList.value.push({
                        id: index + 1,
                        date: date,
                        lessons:[ lessonObj ]
                    })

                }else{
                    const findGroup = reservationList.value.find(x => x.date === date)
                
                    if(findGroup){
                        findGroup.lessons.push(lessonObj)
                    }else{
                        reservationList.value.push({
                            id: index + 1,
                            date: date,
                            lessons:[ lessonObj ]
                        })
                    }
            }

            }) 
        })
        showSpinner.value = false
    }

    function cancelledReservation(){
        getReservedLessonList()
    }

    onMounted(async() => {
        courseOptions.value = await courseUidOptions()

        if(Object.keys(route.query).length > 0){

            if(route.query.course_uuid)
                subjectOptions.value = await subjectByCourseOptions(route.query.course_uuid)

            if(route.query.from)
                date.value.push(route.query.from)
            
            if(route.query.to)
                date.value.push(route.query.to)
            
            form.value = route.query
        }

        await getReservedLessonList()
    })

</script>