<template>
    <div :class="containerClass">
        <div class="flex flex-col lg:flex-row w-full">
            <div class="flex flex-col w-full items-end">
                <div class="flex flex-row items-center">
                    <img class="flex mr-1" alt="Ticket" src="../../assets/ticket-1.png">
                    <span class="font-semibold text-[13px] pr-1">{{tickets}}</span>
                    <span class="text-[13px]">Ticket/s left</span>
                </div>
            </div>
        </div>         
        <div class="flex flex-col">
            <div class="flex flex-col xl:flex-row justify-between w-full h-auto">
                <div class="flex flex-col lg:flex-row lg:items-end gap-3 mb-5">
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
                        <tr class="shadow-sm" v-for="mentor in refs.reservationList" :key="mentor.id">
                            <td class="control-label h-[50px] border-t px-2 border-t-default-border border-b border-b-default-border rounded-l-[10px] lg:h-[48px] border-l-[6px] py-4 whitespace-nowrap" :class="getBorderCorlor(mentor)" >
                                <div class="md:w-64">
                                    {{mentor.start}} 
                                </div>
                            </td>
                            <td class="control-label h-[50px] border-t px-2 border-b border-default-border whitespace-nowrap">
                                <div class="md:w-40">
                                    {{mentor.ref}} 
                                </div>
                            </td>
                            <td class="control-label-bold h-[50px] px-2 border-t border-b border-default-border whitespace-nowrap md:w-full">
                                {{mentor.topic}}
                            </td>
                            <td class="control-label h-[50px] border-t px-2 border-b border-r border-default-border rounded-r-[10px] whitespace-nowrap w-full">
                                <div class="flex w-full lg:w-auto justify-end items-center gap-4 text-right">
                                    <div class="flex flex-col lg:flex-row w-full gap-2 my-1 lg:my-0">
                                        <ButtonOuterBlue 
                                            @click="notes(mentor)"
                                            add-class="h-[30px] w-[120px] font-normal"
                                        >
                                            Feedback <span v-if="mentor.has_new_notification" style="font-size:2rem;margin-top:5px"><sup>&bull;</sup></span>
                                        </ButtonOuterBlue>

                                        <ButtonInnerBlue 
                                            @click.prevent="participate(mentor)"
                                            add-class="h-[30px] w-[120px] font-normal"
                                            :class="(getJoinButtonStatus(mentor) == false) ? 'opacity-100 cursor-pointer' : 'opacity-30 cursor-not-allowed'"
                                            :disabled="getJoinButtonStatus(mentor)"
                                        >
                                            参加する
                                        </ButtonInnerBlue>
                                    </div>
                                
                                    <a @click.prevent="cancel(mentor)" v-if="mentor.status === 'confirmed' && !mentor.isPast" href="#" class="text-[13px] font-[300] text-red-600">取消</a>
                                    <a v-else class="text-[13px] font-[300] text-red-600" :class="getDisableZoomStatus('cancelled')">取消</a>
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

    <MentorStudentNoteModal
        :for-mentoring="filters.for_mentoring"
        :lesson="refs.reservation"
        :open="refs.listeningNoteModal"
        wrapper-class="w-full md:w-3/4 lg:w-2/4"
        @close="toggleNoteModal"
        @saved="loadDataForNotes"
        @hasNewComment="hasNewNotification"
    />

    <ModalContainer :is-open="refs.cancelModal" :close-click="closeCancelModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex flex-col w-full items-center">
            <h2 class="header-title text-center mb-3">1-on-1 Mentor Schedule</h2>

            <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
            <div class="flex w-full lg:flex-row justify-between px-10">
                <span class="control-label-bold">Date</span>
                <span class="control-label">{{ refs.scheduleDate }}</span>
            </div>
            
            <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
            <div class="flex w-full lg:flex-row justify-between px-10">
                <span class="control-label-bold">Time</span>
                <span class="control-label">{{ refs.scheduleTime }}</span>
            </div>
            
            <hr class="w-full my-4 h-0.5 bg-gray-100 dark:bg-gray-300">
            <div class="flex flex-row justify-between w-full px-10">
                <span class="control-label-bold flex w-full flex-row mb-3">
                    Topic of discussion
                </span>
                <span class="flex w-full">
                    <textarea
                        class="bg-white p-2 text-[11px] md:text-[13px] tracking-[0.1em] rounded-lg resize-none w-full items-center text-right"
                        :rows="3"
                        :value="refs.scheduleTopic"
                        :disabled="true"
                    ></textarea>
                </span>                
            </div>            

            <hr class="w-full my-8 h-0.5 bg-gray-100 dark:bg-gray-300">            
            <div class="flex flex-col lg:flex-row px-10 w-full gap-4 mb-8">
                <ButtonInnerRed :show-spinner="refs.showSpinner" add-class="w-full" :handle-click="cancelReservation">
                    Cancel Mentoring Schedule
                </ButtonInnerRed>
            </div>            

        </div>
    </ModalContainer> 


</template>

<script setup>
    import { useStore } from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import { columnHeaders } from '../../helpers/table-columns'
    import { ref, computed, onMounted, reactive, watch } from 'vue'
    import { FEEDBACK, addNewNotification, markAsRead, unreadNotifications } from '@/helpers/notification.js'    
    import momentTimezone from 'moment-timezone'
    import moment from 'moment-timezone'

    import MentorStudentNoteModal from '@/components/modals/LessonStudentNoteModal.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonInnerRed from '@/components/common/ButtonInnerRed.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'     
    import TableLayout from '@/components/common/TableLayout.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import DropDown from '@/components/common/DropDown.vue'

    const props = defineProps({
        showContainer: {
            type: Boolean,
            default: true
        }
    })    

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const containerClass = computed(() => {
        return props.showContainer ? 'content-container' : 'flex flex-col w-full'
    })    

    const pagination = ref({})
    const filters = ref({
        for_mentoring: 1,
        paginate: 1,
        page: 1,
        limit: 20,        
        sort_by: null,
        sort_dir: null
    })    

    const refs = ref({
        reservation:{},
        reservations: [],
        reservationList: [],
        date: [],
        form: {
            date_from: null,
            date_to: null,
        },
        listeningNoteModal: false,
        showSpinner: false,
        cancelModal: false,
        scheduleDate: null,
        scheduleTime: null,
        scheduleTopic: null,
        scheduleId: null,
    })

    const computedProps = reactive({
        user: computed(() =>store.state.global.user)
    })
    
    const notifications = computed(() => store.state.global.privateNotifications)
    const comments = ref({
        entries: [],
        filtered_by_reservation_id: []
    })

    const columns = ref(columnHeaders().mentoring_management_schedule)
    const sort = ref({})
    const tickets = ref(0)

    function getQueryParams(){
        let queryParam = {}

        if(refs.value.form.date_from) queryParam.from = refs.value.form.date_from
        if(refs.value.form.date_to) queryParam.to = refs.value.form.date_to

        if(filters.value.page) queryParam.page = filters.value.page
        if(filters.value.paginate) queryParam.paginate = filters.value.paginate
        if(filters.value.limit) queryParam.limit = filters.value.limit
        if(filters.value.sort_by) queryParam.sort_by = filters.value.sort_by
        if(filters.value.sort_dir) queryParam.sort_dir = filters.value.sort_dir        
        if(filters.value.for_mentoring) queryParam.for_mentoring = filters.value.for_mentoring        

        return queryParam
    }

    function paginate(e){
        filters.value.page = e.current_page
        let queryParams = getQueryParams()
        router.push({
            name: 'mentoring_management',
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
            name: 'mentoring_management',
            query: queryParams
        })
    }

    function sortChange(e){
        let queryParams = getQueryParams()

        queryParams.sort_by = e.sort_by
        queryParams.sort_dir = e.sort_dir

        router.push({
            name: 'mentoring_management',
            query: queryParams
        })
    }

    function toggleNoteModal(){
        refs.value.listeningNoteModal =! refs.value.listeningNoteModal
    }

    function getBorderCorlor(item){
        if(item.status === 'cancelled')
            return 'border-pink-600 '
        if(!item.attendance_status_id && moment(item.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE) <= moment(new Date()))
            return 'border-black '
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'border-green-600 '
        else if(item.attendance_status_id === 1)
            return 'border-yellow-500'
        else if(item.status === 'confirmed')
            return 'border-blue-600 '
    }

    function getJoinButtonStatus(mentor) {
        let timeNow = momentTimezone(new Date()).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')
        let schedStart = momentTimezone(mentor.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).subtract(10, "minutes").format('YYYY-MM-DD HH:mm')
        let schedEnd = momentTimezone(mentor.schedule_end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')
        
        if(mentor.status == "confirmed") {
            if(timeNow >= schedStart && timeNow <= schedEnd) {
                return false
            } else {
                return true
            }
        } else {
            return true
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

    function notes(mentor){
        refs.value.reservation = refs.value.reservations.find(x => x.id === mentor.id)
        hasNewNotification([mentor.id], false, true)
        refs.value.listeningNoteModal = true
    }

    async function participate(mentor){
        await axios.get('/v2/students/'+ computedProps.user.uuid + '/zoom-link',{params: mentor}).then((response) =>{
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

    function closeCancelModal() {
        refs.value.cancelModal = false
    }        

    function cancel(mentor){
        try {
            refs.value.reservation = refs.value.reservations.find(x => x.id === mentor.id)
            if(typeof refs.value.reservation == "object") {
                refs.value.scheduleDate = momentTimezone(mentor.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('MM/DD/YYYY')
                refs.value.scheduleTime = momentTimezone(mentor.schedule_start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('HH:mm') + ' ~ ' + 
                                        momentTimezone(mentor.schedule_end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('HH:mm') + ' (JST)'
                refs.value.scheduleTopic = mentor.topic
                refs.value.scheduleId = mentor.id
                refs.value.cancelModal = true
            }
        } catch(e) {
            console.log(e)
        }
    }    

    async function cancelReservation() {
        try {
            let schedule = refs.value.reservations.find((x) => { return x.id == refs.value.scheduleId; });

            const payload = {
                reservation_uuid: schedule.uuid,
                should_refund: true,
                cancelled_by_admin: false,
                cancelled_by: computedProps.user.name_en,
                for_mentoring: filters.value.for_mentoring,
            }

            refs.value.showSpinner = true
            await axios.post('/v2/reservations/cancel', payload).then(async(response) =>{

                store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'Reservation cancelled successfully'
                })

                refs.value.showSpinner = false
                refs.value.cancelModal = false
                await performReservationFunctions()              

            }).catch((error) =>{
                refs.value.showSpinner = false
            })
        } catch(e) {
            console.log(e)
        }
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
                    start: momentTimezone(item.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD | HH:mm') + ' (JST)',
                    schedule_start: item.schedule.start,
                    schedule_end: item.schedule.end,
                    topic: item.topic,
                    zoom_link: item.zoom_link,
                    status: item.status,
                    attendance_status_id: item.attendance_status_id,
                    ref: item.ref
                })
            })

        }).catch((error =>{            
            refs.value.showSpinner = false
        }))
    }

    async function getOwnTickets() {
        await axios.get('/v2/students/'+ computedProps.user.uuid + '/tickets').then(async (response) => {
            tickets.value = response.data
        })
    }
    
    async function performReservationFunctions() {
        await getOwnTickets()        
        await reservationList()
        await unreadFeedbacks()
    }

    async function loadData(routeParam){
        refs.value.showSpinner = true
        refs.value.reservationList = []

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

        if(routeParam.for_mentoring){
            refs.value.form.for_mentoring = routeParam.for_mentoring
        }else
            refs.value.form.for_mentoring = filters.value.for_mentoring       

        if(route.query.page){
            filters.value.page = route.query.page
        }

        await performReservationFunctions()
        refs.value.showSpinner = false
    }

    async function loadDataForNotes(mentor){
        if(refs.value.reservations.find(x => x.id === mentor.id).student_notes.length > 0)
            refs.value.reservations.find(x => x.id === mentor.id).student_notes.find(x => x.id === mentor.comment.id).body = mentor.comment.body 
        else{
            await loadData(route.query)
            refs.value.reservation = refs.value.reservations.find(x => x.id === mentor.id)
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
        if(route.name === 'mentoring_management') loadData(newVal)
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