<template>
    <div class="flex flex-col">
        <h2 class="header-title leading-[27.24px] w-full mb-5">レッスン管理</h2>
        <div class="content-container">
            <div class="flex flex-col xl:flex-row justify-between w-full h-auto">
                <div class="flex flex-col lg:flex-row lg:items-end gap-3 mb-5">
                    <DropDown 
                        :options="refs.courseOptions"
                        id="ddlCourse"
                        v-model="refs.form.course_uuid" 
                        @onChange="courseChange"
                        label="コース" 
                        input-class="h-[40px] w-full lg:min-w-[160px]"
                    />
                    <DropDown 
                        :options="refs.subjectOptions" 
                        id="ddlSubject"
                        v-model="refs.form.subject_uuid" 
                        @onChange="subjectChange"
                        label="サブジェクト" 
                        input-class="h-[40px] w-full lg:min-w-[160px]"
                    />
                    <DatePicker 
                        v-model="refs.date"
                        label="日付: 開始 - 終了" 
                        wrapper-class="w-full lg:w-[220px]"
                        input-class="h-[40px]"
                        @onChange="dateChange"
                        :range="true"
                        :multi-calendars="true"
                    />
                </div>

                <div class="flex flex-wrap w-full lg:w-auto justify-center lg:justify-end items-center gap-4 sm:justify-center md:justify-center lg:justify-center mb-3 lg:mb-0">
                    <div class="flex items-center gap-1 control-label whitespace-nowrap">
                        <div class="rounded-full bg-blue-600 w-3 h-3"></div>
                        <span>予約済み</span>
                    </div>
                    <div class="flex items-center gap-1 control-label whitespace-nowrap">
                        <div class="rounded-full bg-green-600 w-3 h-3"></div>
                        <span>出席済み</span>
                    </div>
                    <div class="flex items-center gap-1 control-label whitespace-nowrap">
                        <div class="rounded-full bg-yellow-500 w-3 h-3"></div>
                        <span>欠席</span>
                    </div>
                    <div class="flex items-center gap-1 control-label whitespace-nowrap">
                        <div class="rounded-full bg-pink-600 w-3 h-3"></div>
                        <span>キャンセル</span>
                    </div>
                    <div class="flex items-center gap-1 control-label whitespace-nowrap">
                        <div class="rounded-full bg-black w-3 h-3"></div>
                        <span>フィードバック待ち</span>
                    </div>
                </div>                
            </div>

            <div class="overflow-auto rounded-lg min-h-[400px]">
                <TableLayout :show-spinner="refs.showSpinner" :columns="columns" :sort="sort" @onSort="sortChange">
                
                    <template #rows>
                        <tr class="shadow-sm" v-for="lesson in refs.reservationList" :key="lesson.id">
                            <td class="control-label h-[50px] border-t px-2 border-t-default-border border-b border-b-default-border rounded-l-[10px] lg:h-[48px] border-l-[6px] py-4 whitespace-nowrap" :class="getBorderCorlor(lesson)" >
                                <div class="md:w-64">
                                    {{lesson.start}} 
                                </div>
                            </td>
                            <td class="control-label h-[50px] border-t px-2 border-b border-default-border whitespace-nowrap">
                                <div class="md:w-40">
                                    {{lesson.ref}} 
                                </div>
                            </td>
                            <td class="control-label-bold h-[50px] px-2 border-t border-b border-default-border whitespace-nowrap md:w-full">
                                {{lesson.name}}
                            </td>
                            <td class="control-label h-[50px] border-t px-2 border-b border-r border-default-border rounded-r-[10px] whitespace-nowrap w-full">
                                <div class="flex w-full lg:w-auto justify-end items-center gap-4 text-right">
                                    <div class="flex flex-col lg:flex-row w-full gap-2 my-1 lg:my-0">
                                        <ButtonOuterBlue 
                                            @click="notes(lesson)"
                                            add-class="h-[30px] w-[120px] font-normal"
                                        >
                                            レッスンメモ <span v-if="lesson.has_new_notification" style="font-size:2rem;margin-top:5px"><sup>&bull;</sup></span>
                                        </ButtonOuterBlue>

                                        <ButtonInnerBlue 
                                            @click.prevent="participate(lesson)"
                                            add-class="h-[30px] w-[120px] font-normal"
                                            :class="(getJoinButtonStatus(lesson) == false) ? 'opacity-100 cursor-pointer' : 'opacity-30 cursor-not-allowed'"
                                            :disabled="getJoinButtonStatus(lesson)"
                                        >
                                            参加する
                                        </ButtonInnerBlue>
                                    </div>
                                   
                                    <a @click.prevent="change(lesson)" v-if="lesson.status === 'confirmed' && !lesson.isPast" href="#" class="text-[13px] font-[300] text-blue-600">取消</a>
                                    <a v-else class="text-[13px] font-[300] text-blue-600" :class="getDisableZoomStatus('cancelled')">取消</a>
                                </div>
                                
                            </td>
                        </tr>
                    </template>
                </TableLayout>
    
                <div v-if="!refs.showSpinner && refs.reservationList.length == 0"  class="flex w-full items-center justify-center control-label-bold h-[200px]">
                    - No Results -
                </div>

                <Pagination :pagination="pagination" @paginate="paginate"/>
                   
            </div>               
        </div>
    </div>


    <LessonStudentNoteModal
        :lesson="refs.reservation"
        :open="refs.listeningNoteModal"
        wrapper-class="w-full md:w-3/4 lg:w-2/4"
        @close="toggleNoteModal"
        @saved="loadDataForNotes"
        @hasNewComment="hasNewNotification"
    />

    <LessonChangeModal 
        :is-open="refs.changeModal" 
        :reservation="refs.reservation" 
        @cancelledReservation="cancelledReservation"
        @unableToCancelReservation="unableToCancelReservation"
        @close="toggleChangeModal" 
    >
    </LessonChangeModal>

</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, computed, onMounted, reactive, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import { coursesByRestrictionOptions, subjectByCourseRetrictionOptions } from '../../helpers/dropdown'
    import { columnHeaders } from '../../helpers/table-columns'
    
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import LessonChangeModal from '@/components/modals/LessonChangeModal.vue'
    import LessonStudentNoteModal from '@/components/modals/LessonStudentNoteModal.vue'
    import {FEEDBACK, addNewNotification, markAsRead, unreadNotifications} from '@/helpers/notification.js'

    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'     

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const pagination = ref({})
    const filters = ref({
        paginate: 1,
        page: 1,
        limit: 20,        
        sort_by: null,
        sort_dir: null
    })    

    const currentTimezone = momentTimezone.tz.guess()

    const refs = ref({
        reservation:{},
        reservations: [],
        reservationList: [],
        date: [],
        form: {
            date_from: null,
            date_to: null,
            subject_uuid: null,
            course_uuid: null
        },
        cancelReservationPayload:{
            reservation_uuid: null,
            should_refund: null,
            cancelled_by_teacher: null
        },
        formSchedule: {
            start: null,
            end: null,
            subject_uuid: null,
            title: null
        },
        showSpinner: false,
        listeningNoteModal: false,
        changeModal: false,
        courseOptions: [],
        subjectOptions: []
    })

    const computedProps = reactive({
        user: computed(() =>store.state.global.user)
    })
    
    const notifications = computed(() => store.state.global.privateNotifications)
    const comments = ref({
        entries: [],
        filtered_by_reservation_id: []
    })

    const columns = ref(columnHeaders().reserved_lesson_schedule)
    const sort = ref({})

    function getQueryParams(){
        let queryParam = {}

        if(refs.value.form.course_uuid) queryParam.course_uuid = refs.value.form.course_uuid
        if(refs.value.form.subject_uuid) queryParam.subject_uuid = refs.value.form.subject_uuid
        if(refs.value.form.date_from) queryParam.from = refs.value.form.date_from
        if(refs.value.form.date_to) queryParam.to = refs.value.form.date_to

        if(filters.value.page) queryParam.page = filters.value.page
        if(filters.value.paginate) queryParam.paginate = filters.value.paginate
        if(filters.value.limit) queryParam.limit = filters.value.limit
        if(filters.value.sort_by) queryParam.sort_by = filters.value.sort_by
        if(filters.value.sort_dir) queryParam.sort_dir = filters.value.sort_dir        
        queryParam.with_trashed = 1

        return queryParam
    }

    function courseChange(e){
        refs.value.form.subject_uuid = null
        filters.value.page = null
        let queryParams = getQueryParams()
        queryParams.course_uuid = e
        router.push({
            name: 'reserved_lesson',
            query: queryParams
        })
    }

    function subjectChange(e){
        let queryParams = getQueryParams()
        filters.value.page = null
        queryParams.subject_uuid = e
        router.push({
            name: 'reserved_lesson',
            query: queryParams
        })
    }

    function paginate(e){
        filters.value.page = e.current_page
        let queryParams = getQueryParams()
        router.push({
            name: 'reserved_lesson',
            query: queryParams
        })
    }

    function dateChange(dates){
        filters.value.page = null
        let queryParams = getQueryParams()  
        
        if(dates){
            if(dates[0]) queryParams.from = moment(dates[0]).format('YYYY-MM-DD')
            if(dates[1]) queryParams.to = moment(dates[1]).format('YYYY-MM-DD')
        }else{
            delete queryParams.from
            delete queryParams.to
            var date = new Date(), y = date.getFullYear(), m = date.getMonth(); 
            refs.value.form.date_from = moment(new Date(y, m - 1, 1)).format('YYYY-MM-DD')        
            refs.value.form.date_to = moment(new Date(y, m + 1, 0)).format('YYYY-MM-DD')
        }
        router.push({
            name: 'reserved_lesson',
            query: queryParams
        })
    }

    function sortChange(e){
        let queryParams = getQueryParams()

        queryParams.sort_by = e.sort_by
        queryParams.sort_dir = e.sort_dir

        router.push({
            name: 'reserved_lesson',
            query: queryParams
        })
    }

    function toggleNoteModal(){
        refs.value.listeningNoteModal =! refs.value.listeningNoteModal
    }

    function toggleChangeModal(){
        refs.value.changeModal =! refs.value.changeModal
    }

    function getBorderCorlor(item){
        if(item.status === 'cancelled')
            return 'border-pink-600 '
        if(!item.attendance_status_id && momentTimezone(item.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE) <= momentTimezone(new Date()))
            return 'border-black '
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'border-green-600 '
        else if(item.attendance_status_id === 1)
            return 'border-yellow-500'
        else if(item.status === 'confirmed')
            return 'border-blue-600 '
    }

    function getJoinButtonStatus(lesson) {
        if(lesson.cancelled_at) {
            return true
        } else {
            let timeNow = momentTimezone(new Date()).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')
            let schedStart = momentTimezone(lesson.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).subtract(10, "minutes").format('YYYY-MM-DD HH:mm')
            let schedEnd = momentTimezone(lesson.schedule_end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')
            
            if(timeNow >= schedStart && timeNow <= schedEnd) {
                return false
            } else {
                return true
            }
        }
    }

    function getDisableZoomStatus(status){
        return [
            {'opacity-100 cursor-pointer': status === 'confirmed'}, 
            {'opacity-30 cursor-not-allowed': status === 'attended'}, 
            {'opacity-30 cursor-not-allowed': status === 'no show'},
            {'opacity-30 cursor-not-allowed ': status === 'cancelled'},
        ]
    }

    function notes(lesson){
        refs.value.reservation = refs.value.reservations.find(x => x.id === lesson.id)
        hasNewNotification([lesson.id], false, true)
        refs.value.listeningNoteModal = true
    }

    function change(lesson){
        refs.value.reservation = refs.value.reservations.find(x => x.id === lesson.id)
        refs.value.changeModal = true
    }

    async function participate(lesson){
        await axios.get('/v2/students/'+ computedProps.user.uuid + '/zoom-link',{params: lesson}).then((response) =>{
            if(response.data.reservation !== undefined) {
                setTimeout(() => {
                    window.open(response.data.reservation.zoom_link, '_blank')
                })
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: response.data.message
                });
            }
        }).catch((error =>{
            refs.value.showSpinner = false
        }))
    }

    function cancelledReservation(){
        reservationList()
    }

    function unableToCancelReservation(lessonUuid){
        const lessonId = refs.value.reservations.find( (reservation) => reservation.uuid === lessonUuid )['id'];
        refs.value.reservationList.map( (lesson) => {
            if(lesson.id == lessonId) {
                lesson['isPast'] = true;
            }
        });
    }

    async function reservationList(){
        const queryParams = getQueryParams()      

        await axios.get('/v2/students/'+ computedProps.user.uuid + '/reservations',{params: queryParams}).then((response) =>{
            refs.value.reservationList = []                      
            refs.value.reservations = response.data.reservations.data
            pagination.value = response.data.reservations

            refs.value.reservations.forEach((item, index) => {
                refs.value.reservationList.push({
                    id: item.id,
                    subject_uuid: item.subject.uuid,
                    start: momentTimezone(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD | HH:mm') + ' (JST)',
                    schedule_start: item.schedule.start,
                    schedule_end: item.schedule.end,
                    name: item.name,
                    zoom_link: item.zoom_link,
                    status: item.status,
                    attendance_status_id: item.attendance_status_id,
                    ref: item.ref,
                    cancelled_at: item.cancelled_at
                })
            })
        }).catch((error =>{            
            refs.value.showSpinner = false
        }))
    }

    async function loadData(routeParam){
        refs.value.showSpinner = true
        refs.value.reservationList = []
        refs.value.courseOptions = await coursesByRestrictionOptions('online+lesson')

        if(routeParam.course_uuid){
            refs.value.subjectOptions = await subjectByCourseRetrictionOptions(routeParam.course_uuid, 'online+lesson')
            refs.value.form.course_uuid = routeParam.course_uuid
        }else
            refs.value.form.course_uuid = null

        if(routeParam.subject_uuid){
            refs.value.form.subject_uuid = routeParam.subject_uuid
        }else
            refs.value.form.subject_uuid = null

        var date = new Date(), y = date.getFullYear(), m = date.getMonth(); 
        refs.value.date = []

        if(routeParam.from){
            refs.value.date.push(routeParam.from) 
            refs.value.form.date_from = routeParam.from
        }else{
            refs.value.form.date_from = moment(new Date(y, m - 1, 1)).format('YYYY-MM-DD')
            refs.value.date.push(refs.value.form.date_from)
        }

        if(routeParam.to){
            refs.value.date.push(routeParam.to) 
            refs.value.form.date_to = routeParam.to
        }else{
            refs.value.form.date_to = moment(new Date(y, m + 1, 0)).format('YYYY-MM-DD')
            refs.value.date.push(refs.value.form.date_to)
        }

        if(route.query.sort_by && route.query.sort_dir){
            sort.value = {
                sort_by: routeParam.sort_by,
                sort_dir:  routeParam.sort_dir
            }
            filters.value.sort_by = routeParam.sort_by
            filters.value.sort_dir = routeParam.sort_dir
        }

        if(route.query.page){
            filters.value.page = route.query.page
        }

        await reservationList()
        await unreadFeedbacks()
        refs.value.showSpinner = false
    }

    async function loadDataForNotes(lesson){
        // await loadData(route.query)
        if(refs.value.reservations.find(x => x.id === lesson.id).student_notes.length > 0)
            refs.value.reservations.find(x => x.id === lesson.id).student_notes.find(x => x.id === lesson.comment.id).body = lesson.comment.body 
        else{
            await loadData(route.query)
            refs.value.reservation = refs.value.reservations.find(x => x.id === lesson.id)
        }
    }

    async function updateCommentLists(newData) {
        refs.value.reservations.map( (each) => {
            if(each.id == newData.reservation_id) {
                each.teacher_notes.push(newData.comment)
            }
        })
        hasNewNotification([newData.reservation_id], true)
    }

    function hasNewNotification(reservation_ids = [], status = false, isRead = false) {
        refs.value.reservationList.map( (reservation) => {
            if (reservation_ids.includes(reservation.id)) {
                reservation['has_new_notification'] = status;
            }
        })

        if(isRead) {
            let [id] = reservation_ids
            if(comments.value.entries.hasOwnProperty(id)) {
                comments.value.entries[id].map( async (each) => {
                    markAsRead([each]);
                })
                comments.value.entries[id] = [];
            }
        } 
    }

    async function unreadFeedbacks()
    {
        unreadNotifications( (entries) => {
           comments.value.entries = entries;
           comments.value.filtered_by_reservation_id = Object.keys(entries).map(Number);
           hasNewNotification(comments.value.filtered_by_reservation_id, true);
        }, [FEEDBACK.TEACHER])
    }

    watch(() => route.query, (newVal, oldVal) =>{
        if(route.name === 'reserved_lesson') loadData(newVal)
    })

    watch(notifications, async (newData) => {
        if(newData.type.includes(FEEDBACK.TEACHER)) {
            comments.value.entries = {...addNewNotification(comments.value.entries, newData)}
            comments.value.filtered_by_reservation_id = Object.keys(comments.value.entries).map(Number);
            await updateCommentLists(newData)
        }
    })

    onMounted(async () => {
        await loadData(route.query)
    })

</script>

<style scoped>
    
</style>