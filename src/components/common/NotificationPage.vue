<template>
    <div class="flex flex-col border border-default-border rounded-lg py-5 lg:py-10 bg-white">
        <h2 class="header-title mb-5 ml-5 lg:ml-10">All Notifications</h2>

        <div class="flex flex-col">
            <div class="flex mx-5 lg:mx-8 space-x-3 mb-3" v-for="item in notificationArray" :key="item.id">
                <div class="flex mt-1">
                    <template v-if="item.data.active">
                        <Check/>
                    </template>
                    <template v-else>
                        <Close/>
                    </template>
                </div>

                <div class="flex w-full border-b border-gray-200 items-center space-x-3 pb-5 hover:bg-blue-600 hover:text-white">
                    <div class="flex flex-col w-full justify-center">
                        <h2 class="font-[600] text-[13px] leading-[150%] text-black">{{item.data.message}}</h2>
                        <span class="font-[400] text-[13px] leading-[150%] text-black">{{ message(item) }}</span>
                    </div>
                    <div class="flex w-2/6 justify-end items-center gap-7 pr-5" v-if="props.user"> 
                        <span class="text-gray-400 @apply font-[400] text-[11px] leading-[150%] text-black">{{ moment(item.data.created_at).format('YYYY-MM-DD') }} at {{ moment(item.data.created_at).format('HH:mm') }} {{ item.data.timezone }}</span>
                        <button v-if="withDetail" @click="showDetailsModal(item.data.reservation_id, item.data.reservation_uuid)" class="control-label tracking-[0.1em] border border-blue-500 bg-white text-blue-500 rounded-lg p-2 w-[120px] h-[30px] hidden lg:flex justify-center items-center">Details</button>
                    </div>
                </div>
            </div>
            <!-- Pagination -->
            <Pagination :pagination="notificationsChunk" @paginate="perChunk"/>
        </div>
    </div>
    <LessonTeacherNoteModal
        :open="detailsModal" 
        :lesson="selectedLesson" 
        @cancelledLesson="cancelledLesson"
        @saved="saveFeedBack"
        @closed="closeDetailsModal"
        v-if="props.user == 'teacher'"
    />

    <LessonStudentDetailModal
    :open="detailsModal" 
    :lesson="selectedLesson" 
    @cancelledLesson="cancelledLesson"
    @saved="saveFeedBack"
    @closed="closeDetailsModal"
    v-if="props.user == 'student'"
    />
    <LessonAdminNotesModal
        :open="detailsModal" 
        :lesson="selectedLesson"
        :editable="props.editable"
        @cancelledLesson="null"
        @saved="saveFeedBack"
        @closed="closeDetailsModal"
        v-if="props.user == 'admin'"
    />
    <FeedBackModal :is-open="feedbackModal" @cancel="closeFeedbackModal"/>
</template>

<script setup>

    import Close from '@/components/common/svg/notifications/Close.vue'
    import Check from '@/components/common/svg/notifications/Check.vue'
    import FeedBackModal from '@/components/modals/FeedBackModal.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import {useStore} from 'vuex'
    import {computed, ref, watch} from 'vue'
    import { paginate, chunk, TYPES, FEEDBACK} from '../../helpers/notification'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import LessonTeacherNoteModal from '@/components/modals/LessonTeacherNoteModal.vue'
    import LessonAdminNotesModal from '@/components/modals/LessonAdminNotesModal.vue'
    import LessonStudentDetailModal from '@/components/modals/LessonStudentDetailModal.vue'

    const store = useStore()
    const incomingNotification = computed(() => store.state.global.privateNotifications)
    const reservationCache = computed(() => store.state.teacher.reservationCache)
    const notificationArray = ref([])
    const notificationsChunk = ref({})
    const detailsModal = ref(false);
    const feedbackModal = ref(false);
    const currentPage = ref(null)
    const selectedLesson = ref({})
    const selectedLessonKey = ref(null)
    const props = defineProps({
        types_option: {
            type: Array,
            default() { return null }
        },
        user: {
            type: String,
            default: null
        },
        perPageDisplay: {
            type: Number,
            default: null
        },
        editable: {
            type: Boolean,
            default: true
        },
        withDetail: {
            type: Boolean,
            default: true
        }
    })
    let per_page_display_setting = ref(null)
    let per_page_type_setting = ref([])

    watch(() => props, async (setting) => {
        per_page_display_setting.value = setting.perPageDisplay
        per_page_type_setting.value = setting.types_option
        await getChunks(setting.perPageDisplay, setting.types_option)
    }, {immediate:true})

    async function showDetailsModal(id = null, uuid = null) {
        if(!!id) {
            let reserved_id = `reserved_${id}`
            selectedLessonKey.value = reserved_id
            if(!reservationCache.value.hasOwnProperty(reserved_id)) {
                await axios.get(`/v2/reservations/${uuid}?uuid=${uuid}`)
                .then(async ({data}) => {
                    if (!!data.reservation.schedule) {
                        await reservationCached(reserved_id, data)
                        selectedLesson.value = data.reservation;
                        detailsModal.value = true
                    } else {
                        await reservationCached(reserved_id, {})
                        detailsModal.value = false
                        await deletedSchedule()
                    }
                })
            } else {
                if(!!reservationCache.value[reserved_id].reservation) {
                    selectedLesson.value = reservationCache.value[reserved_id].reservation
                    detailsModal.value = true
                } else {
                    detailsModal.value = false
                    await deletedSchedule()
                }
            }
        }
    }

    async function deletedSchedule() {
        return await store.dispatch('showToaster',{
            open:true,
            type:'error',
            message:'Sorry, the schedule was deleted!'
        })
    }

    async function reservationCached(reserved_id, data) {
        return await store.dispatch('getReservationCache', {reserved_id, data});
    }

    function closeDetailsModal() {
        detailsModal.value = false
    }

    function saveFeedBack(data)
    { 
        let reserved_id = selectedLessonKey.value
        let {reservation} = {...reservationCache.value[reserved_id]}
        let entries = reservation.teacher_notes.length
            
            if (entries > 0) {
                reservation.teacher_notes[entries - 1].body = data.body
            } else {
                reservation.teacher_notes.push({...data})
            }
            reservation.attendance_status_id = data.attendance
            store.dispatch('getReservationCache', {reserved_id, 'data': {reservation} });
            selectedLesson.value = {reservation}
    }
    function closeFeedbackModal(){
        feedbackModal.value = false
    }

    function setChunks(response)
    {
        notificationArray.value = response.data
        notificationsChunk.value = response
    }

    async function getChunks(perPage = null, types)
    { 
        await paginate((response) => {
            setChunks(response)
        }, {per_page: perPage, types})
    }

    async function perChunk(e) 
    {
        currentPage.value = e.url;
        if(!!e.url) {
            await chunk(e.url, {per_page: per_page_display_setting.value, types: per_page_type_setting.value}, (response) => { 
                setChunks(response)
            })
        } else {
            await getChunks(per_page_display_setting.value, per_page_type_setting.value);
        }
    }

    function message(item)
    { 
        let entries = {};
        if(props.user == "teacher") {
            entries = {
                [TYPES.STUDENT_RESERVED]: `${item.data.student_name} has reserved the lesson.`,
                [TYPES.STUDENT_RESERVED_CANCELLED]: `Your reservation has been cancelled by ${item.data.student_name}`,
                [TYPES.TEACHER_RESERVED_CANCELLED]: `You have just cancelled the reservation`
            }
        } else if (props.user == "student") {
            entries = {
                [TYPES.STUDENT_RESERVED]: `You reserved a lesson.`,
                [TYPES.STUDENT_RESERVED_CANCELLED]: `You cancelled a lesson`,
                [TYPES.TEACHER_RESERVED_CANCELLED]: `Your reservation has been cancelled by ${item.data.teacher_name}`
            }
        }
        let types = {
            ...entries,
            //admin
            [TYPES.ADMIN_STUDENT_RESERVED_LESSON]: `${item.data.student_name} has reserved the lesson.`,
            [TYPES.ADMIN_STUDENT_CANCELLED_LESSON]: `${item.data.teacher_name} reservation has been cancelled by ${item.data.student_name}`,
            [TYPES.ADMIN_TEACHER_CANCELLED_LESSON]: `${item.data.teacher_name} have just cancelled the reservation`,
            
        }
        return types[item.type]
    }

    function studentFeedback(newData)
    {
        let key = `reserved_${newData.reservation_id}`;
        if(reservationCache.value.hasOwnProperty(key)) {
            let copy = {...reservationCache.value[key]}
                copy.reservation.student_notes = [newData.comment]
                cachedUpdate(key, copy.reservation)
        }
    }

    function cancelledLesson(reservation) {
        let {id} = reservation
        let key = `reserved_${id}`;
        if(reservationCache.value.hasOwnProperty(key)) {
            cachedUpdate(key, reservation)
        }
    }

    function cachedUpdate(reserved_id, reservation) {
        store.dispatch('getReservationCache', { reserved_id, data: {reservation} });
        selectedLesson.value = {reservation}
    }

    watch(incomingNotification, async (newData) => {
       let {type} = newData
       
        if(Object.values(FEEDBACK).includes(type)) {
            studentFeedback(newData)
        }

        if (Object.values(TYPES).includes(type)) {
            perChunk(currentPage.value)
        }
    })
</script>

<style scoped>

</style>