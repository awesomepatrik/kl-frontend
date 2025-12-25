<template>
    <div class="flex flex-col w-full">
        <div class="flex flex-col lg:flex-row w-full justify-between mb-5 ">
            <h2 class="header-title w-full mb-3 lg:mb-0">Reservations</h2>
            <div class="flex w-full justify-start lg:justify-end space-x-3 items-center">
                <DropDown v-model="form.subject_uuid" 
                    wrapper-class="w-full lg:w-40 h-[40px]" 
                    placeholder="All lessons" 
                    :options="dropDownSubjectList"
                    @onChange="subjectChange"
                    id="ddlSubject"
                />
                <DropDown v-model="form.sort_date" 
                    wrapper-class="w-full lg:w-40 h-[40px]" 
                    placeholder="All lessons"  
                    :options="dropDownDateList"
                    @onChange="dateChange"
                    id="ddlDate"
                />
            </div>
        </div>

        <div :class="containerClass">
            <h2 class="control-label-bold tracking-[0.1em] mb-5 text-black">All Lessons</h2>

            <div v-if="showSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>
            <div v-else>
                <div v-if="reservationList.length > 0" class="flex flex-col w-full gap-3">
                    <div class="flex flex-col w-full rounded-lg shadow-sm cursor-pointer border-t border-b border-r border-default-border "
                        v-for="item in reservationList" :key="item.id"
                        @click="showDetailsModal(item)"
                    >
                        <div class="grid grid-cols-6 lg:grid-cols-12 p-3 rounded-lg w-full gap-2 group hover:bg-blue-600" :class="getSideColor(item)">
                            <div class="col-span-6 flex items-center justify-between lg:justify-start gap-4 w-full " >
                                <div class="flex ">
                                    <span class="font-[400] text-[13px] leading-[18px] text-black group-hover:text-white">
                                        {{momentTimezone(item.schedule.start).tz('Asia/Manila').format('YYYY-MM-DD HH:mm')}}
                                    </span>
                                </div>
                                <span v-if="item.subject" class="font-[600] text-[13px] leading-[18px] text-black group-hover:text-white">{{item.subject.name}}</span>
                                <span v-if="item.topic" class="font-[600] text-[13px] leading-[18px] text-black group-hover:text-white">{{item.topic}}</span>
                            </div>
                            <div class="col-span-6 flex items-center justify-between lg:justify-start gap-4 w-full">
                                <div class="flex w-full  items-center">
                                    <ImgThumb/>
                                    <span class="font-[400] text-[13px] leading-[18px] text-black group-hover:text-white">{{item.reservee.name_en}}</span>
                                </div>

                                <button type="button" 
                                    class="rounded-lg font-[600] text-[13px] leading-[18px] py-1 w-32"
                                    :class="getStatusColor(item)"
                                >
                                    {{getAttendance(item)}}
                                </button>
                            </div>
                        </div>
                        
                    </div>

                    <Pagination :pagination="pagination" @paginate="paginate"/>
                </div>

                <div v-else class="flex w-full items-center justify-center h-32 text-black">
                    - No lessons found -
                </div>
                
            </div>
        </div>
    </div>

    <LessonTeacherNoteModal
        :open="detailsModal" 
        :lesson="selectedLesson" 
        @saved="saveFeedBack"
        @cancelledLesson="cancelledLesson"
        @closed="closeNoteModal"
    />
    <!-- <FeedBackModal :is-open="feedbackModal" :feedback="feedbackData" @cancel="closeFeedBackModal" @confirm="submitFeedback"/> -->

</template>

<script setup>
    import DropDown from '@/components/common/DropDown.vue'
    import ImgThumb from '@/components/common/svg/reservations/ImgThumb.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import LessonTeacherNoteModal from '@/components/modals/LessonTeacherNoteModal.vue'
    import Spinner from '@/components/Spinner.vue'
    import {ref, computed, onMounted, nextTick, watch} from 'vue'
    import {useStore} from 'vuex'
    import momentTimezone from 'moment-timezone'

    const dropDownDateList = ref([
        {value: 'DESC', text: 'Latest Date'},
        {value: 'ASC', text: 'Recent Date'}
    ])

    const props = defineProps({
        showContainer:{
            type:Boolean,
            default:true
        }
    })

    const store = useStore()

    const user = computed(() => store.state.global.user)
    const dropDownSubjectList = computed(() => {
        return store.state.global.subjects.map((item) =>{
            return {
                value: item.uuid,
                text: item.name
            }
        })
    })
    const containerClass = computed(() =>{
        return props.showContainer ? 'flex flex-col shadow-md rounded-lg p-10 bg-white': 'flex flex-col'
    })

    const notifications = computed(() => store.state.global.privateNotifications)
    
    const detailsModal = ref(false)
    const feedbackModal = ref(false)
    const form = ref({
        subject_uuid: null,
        sort_date: 'DESC'
    })
    const reservationList = ref([])
    const pagination = ref({})
    const showSpinner = ref(false)
    const selectedLesson = ref({})
    let currentPage = 1
   

    function getSideColor(item){
        if(item.status === 'confirmed')
            return 'border-l-4 border-blue-600'
        else if(item.status === 'cancelled')
            return 'border-l-4 border-pink-600'
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'border-l-4 border-green-600'
        else if(item.status === 'no show' || item.attendance_status_id === 1)
            return 'border-l-4 border-yellow-500'
    }

    function getStatusColor(item){
        if(item.status === 'cancelled')
            return 'text-red-600 bg-red-100'
        else if(item.status === 'attended' || item.attendance_status_id === 2 ||  item.attendance_status_id === 3 ||  item.attendance_status_id === 4)
            return 'text-green-600 bg-green-100'
        else if(item.status === 'no show' || item.attendance_status_id === 1)
            return 'text-yellow-500 bg-yellow-100'
        else if(item.status === 'confirmed')
            return 'text-blue-600 bg-blue-100'
    }

    function getAttendance(item){
        if(item.status === 'cancelled')
            return 'Cancelled'
        else if(item.attendance_status_id === 1)
            return 'Absent'
        else if(item.attendance_status_id === 2)
            return 'Attended'
        else if(item.attendance_status_id === 3)
            return 'Leave in the Middle'
        else if(item.attendance_status_id === 4)
            return 'Late'
        else if (item.status === 'confirmed')
            return 'Reserved'
        else if(item.status === 'attended')
            return 'Attended'
        else if (item.status === 'no show')
            return 'Pending for feedback'
    }

    function paginate(e){
        getReservations(e.url)
    }

    function subjectChange(e){
        form.value.subject_uuid = e
        getReservations()
    }

    function dateChange(e){
        form.value.sort_date = e
        getReservations()
    }

    function showDetailsModal(item) {
        selectedLesson.value = item
        detailsModal.value = true
    }

    function closeDetailsModal(){
        detailsModal.value = false
    }

    function showFeedBackModal(){
        detailsModal.value = false
        feedbackModal.value = true
    }

    function closeFeedBackModal(){
        feedbackModal.value = false
    }
    
    function closeNoteModal(){
        detailsModal.value = false
    }

    async function saveFeedBack(e){
        await getReservations()    
        selectedLesson.value =  reservationList.value.find(x => x.id === e.id)
    }

    function cancelledLesson(){
        getReservations()
        detailsModal.value = false
    }

    async function getReservations(url = null){

        if(getParameterByName('page', url) )
            currentPage = getParameterByName('page', url)

        const queryParams = {
			paginate: 1,
			limit:6,
            sort_date: 'DESC',
            page: currentPage
		}

        if(form.value.subject_uuid) queryParams.subject_uuid = form.value.subject_uuid
        if(form.value.sort_date) queryParams.sort_date = form.value.sort_date

        showSpinner.value = true
        await axios.get(url ? url : '/v2/teachers/' + user.value.uuid + '/reservations', {params: queryParams}).then((response) =>{
            reservationList.value = response.data.reservations.data
            pagination.value = response.data.reservations
        })
        showSpinner.value = false
    }

    function getParameterByName(name, url = window.location.href) {
        name = name.replace(/[\[\]]/g, '\\$&');
        var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
            results = regex.exec(url);
        if (!results) return null;
        if (!results[2]) return '';
        return decodeURIComponent(results[2].replace(/\+/g, ' '));
    }

    async function updateCommentLists(newData) {
        reservationList.value.map( (each) => {
            if(each.id == newData.reservation_id) {
                each.student_notes.unshift(newData.comment)
            }
        })
    }

    watch(notifications, async (newData) => {
        if(newData.type.includes("studentFeedback")) {
            await updateCommentLists(newData)
        }
    })

    onMounted(async ()=>{
        await store.dispatch('getSubjects')
        getReservations()
    })

</script>

<style scoped>
    
</style>