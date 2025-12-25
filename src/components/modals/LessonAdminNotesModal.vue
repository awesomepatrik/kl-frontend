<template>
    <ModalContainer :is-open="modalOpen" :close-click="closeModal">
        <h2 class="header-title text-center mb-5">{{isEdit ? 'Edit Detail' : 'Detail'}}</h2>
        <div v-if="selectedLesson" class="flex w-full flex-col divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300">
            <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                <span class="control-label leading-[20px] text-black">Course</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.course}}</span>
            </div>
            <div class="flex justify-between items-center py-3 px-8">
                <span class="control-label leading-[20px] text-black">Subject</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.subject}}</span>
            </div>
            <div class="flex justify-between items-center py-3 px-8">
                <span class="control-label leading-[20px] text-black">Date</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.date}}</span>
            </div>

            <div class="flex justify-between items-center py-3 px-8">
                <span class="control-label leading-[20px] text-black">Student</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.name_en}}</span>
            </div>

            <div class="flex justify-between items-center py-3 px-8">
                <span class="control-label leading-[20px] text-black">Time</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.time}}</span>
            </div>

            <div class="flex justify-between items-center py-3 px-8">
                <span class="control-label leading-[20px] text-black">Student's Email</span>
                <span class="control-label-bold leading-[20px] text-black">{{selectedLesson.student_email}}</span>
            </div>

            <div class="flex justify-between items-start py-3 px-8 w-full max-h-[95px] overflow-hidden">
                <span class="control-label leading-[20px] text-black w-1/3">Student's Memo</span>
                <RichTextEditor 
                    v-if="renderComponent"
                    v-model="feedBackDataPreview.student_comment"
                    id="editor1"
                    wrapper-class="flex items-end w-2/3 text-right control-label-bold text preview-rich-text-box"
                    :editable="false"
                />
            </div>

            <div v-if="!isEdit" class="flex justify-between items-start py-3 px-8 w-full max-h-[105px] overflow-hidden">
                <span class="control-label leading-[20px] text-black w-1/3">Teacher's Feedback</span>

                <div class="flex flex-col items-end w-2/3">
                    <div
                        v-if="selectedLesson"
                        class="rounded-md text-center font-[500] text-[13px] mb-2 capitalize p-2 px-3"
                        :class="getStatusColor(selectedLesson)"
                    >
                        {{ attendanceStatuslabel }}
                    </div>
                    <RichTextEditor
                        v-if="renderComponent"
                        v-model="feedBackDataPreview.comment"
                        id="editor2"
                        wrapper-class="flex items-end control-label-bold text preview-rich-text-box"
                        :editable="false"
                    />
                </div>
            </div>

            <div v-else class="flex flex-col items-start py-3 px-8 w-full gap-2">
                <span class="control-label leading-[20px] text-black w-1/3">Teacher's Feedback</span>

                <div v-if="selectedLesson.status !== 'cancelled'" class="flex justify-between w-full">
                    <div class="form-check" v-for="label in attendaceLabelList" :key="label.value">
                        <input class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-green-600 checked:border-green-600 focus:outline-none transition duration-200 mt-1 align-top bg-no-repeat bg-center bg-contain float-left mr-1 cursor-pointer" type="radio" :value="label.value" name="flexRadioDefault" :id="label.name" v-model="feedbackData.attendanceStatus">
                        <label class="control-label inline-block " for="flexRadioDefault2">
                            {{ label.text }}
                        </label>
                    </div>
                </div>

                <RichTextEditor
                    v-if="renderComponent"
                    v-model="feedbackData.comment"
                    id="editor3"
                    input-class="h-32"
                    placeholder="Please leave a comment for this lesson."
                />
            </div>
        </div>

        <div class="flex flex-col w-full gap-3 px-8 my-5">
            <div class="flex w-full gap-3">
                <ButtonOuterBlue @click="closeOrCancel" add-class="w-full">{{isEdit ? 'Cancel Edit' : 'Close'}}</ButtonOuterBlue>
                <ButtonInnerBlue @click="saveOrEdit" :show-spinner="feedbackData.showSpinner" add-class="w-full" v-if="editable">{{isEdit ? 'Save' : 'Edit'}}</ButtonInnerBlue>
            </div>
            <div v-if="isEdit" class="flex w-full items-center justify-center p-2">
                <button class="text-[13px] tracking-wide text-red-500 underline"
                    v-if="selectedLesson && selectedLesson.status !== 'cancelled'"
                    @click="toggleCancelModal"
                > 
                    Cancel Reservation
                </button>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="cancellationModal" :close-click="toggleCancelModal">
        <h2 class="header-title text-center">Are you sure you want to cancel?</h2>
        <div class="flex flex-col lg:flex-row gap-4 p-7">
            <ButtonOuterBlue @click="toggleCancelModal" add-class="w-full" >No, go back</ButtonOuterBlue>
            <ButtonInnerBlue @click="cancelReservation" add-class="w-full" :show-spinner="showCancelSpinner">Yes, cancel it</ButtonInnerBlue>
        </div>
    </ModalContainer>
   
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonInnerLightBlue from '@/components/common/ButtonInnerLightBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import momentTimezone from 'moment-timezone'
    import { ref, watch, computed, nextTick } from 'vue'
    import { useStore } from 'vuex'

    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        },
        lesson: {
            typ: Object,
            default: null
        },
        schedule: {
            type: Object,
            default: null
        },
        editable: {
            type: Boolean,
            default: true
        }
    })
    const emit = defineEmits(['saved', 'cancelledLesson', 'closed'])

    const store = useStore()

    const modalOpen = ref(props.open)
    const selectedLesson = ref(props.lesson)
    const attendaceLabelList = [
        {value: 1, text: 'Absent', name:'state1'},
        {value: 2, text: 'Attended', name:'state2'},
        {value: 3, text: 'Leave in the middle', name:'state3'},
        {value: 4, text: 'Late', name:'state4'}
    ]
    const feedbackData = ref({
        showSpinner : false,
        attendanceStatus : null,
        comment: '',
        uuid: null
    })
    const feedBackDataPreview = ref({
        attendanceStatusId: null,
        attendanceStatus: null,
        comment: '',
        student_comment: ''
    })
    const isEdit = ref(false)
    const showCancelSpinner = ref(false)
    const attendanceStatuslabel = ref(null)
    const renderComponent = ref(true)
    const feedBackNoteData = ref({})
    const cancellationModal = ref(false)


    function resetFeedbackData() {
        Object.keys(feedbackData.value).forEach(key => { feedbackData.value[key] = null })
        Object.keys(feedBackDataPreview.value).forEach(key => { feedBackDataPreview.value[key] = null })

        feedBackDataPreview.value.comment = ''
        feedBackDataPreview.value.student_comment = ''
        feedbackData.value.comment = ''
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

    async function submitFeedback() {
        let endpoint = '/v2/reservations/'+ feedbackData.value.uuid +'/status';
        let payload = {
            'status_id' : feedbackData.value.attendanceStatus,
            'comment' : feedbackData.value.comment
        };

        feedbackData.value.showSpinner = true
        await axios.patch(endpoint, payload).then(async(response) =>{

            store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:'Feedback saved successfully.'
            })

            emit('saved', {
                id: props.lesson ? props.lesson.id : props.schedule.id,
                body: feedbackData.value.comment,
                attendance: feedbackData.value.attendanceStatus
            })

            isEdit.value = false
            feedbackData.value.showSpinner = false
        }).catch((error) =>{
            feedbackData.value.showSpinner = false
        })
        
    }

    function closeModal(){
        isEdit.value = false
        emit('closed' )
    }

    function toggleCancelModal(){
        cancellationModal.value =! cancellationModal.value
    }

    async function cancelReservation(){
        const payload = {
            reservation_uuid: selectedLesson.value.uuid,
            should_refund: true,
            cancelled_by_teacher: true
        }

        showCancelSpinner.value = true
        await axios.post('/v2/reservations/cancel', payload).then((response) =>{

            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Reservation cancelled successfully'
            })

            emit('cancelledLesson')
            isEdit.value = false
            showCancelSpinner.value = false
            cancellationModal.value = false
            detailsModal.value = false

        }).catch((error) =>{
            showCancelSpinner.value = false
        })
    }

    function saveOrEdit(){
        if(isEdit.value){
            submitFeedback()
        }else{
            isEdit.value = true
            feedbackData.value.comment = feedBackDataPreview.value.comment
        }
    }

    function closeOrCancel(){
        if(isEdit.value)
            isEdit.value = false
        else
            emit('closed' )
    }

    async function forceRerender(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    watch(() => props.lesson, (newVal) => {
        feedBackNoteData.value = newVal
    }, {deep:true})

    watch(() => props.schedule, (newVal, oldVal) => {
        feedBackNoteData.value = newVal
    })

    watch(() => feedBackNoteData.value, async (newVal, oldVal) =>{
        
        let reservation = null
        let start = null
        let end = null

        if(newVal.reservation){
            reservation = newVal.reservation
            start = newVal.start
            end = newVal.end
        }else{
            reservation = newVal
            start = newVal.schedule.start
            end = newVal.schedule.end
        }
            
        const teacherNotesLength = reservation.teacher_notes.length

        resetFeedbackData()

        selectedLesson.value = {
            uuid: reservation.uuid,
            course :  reservation.subject.course.name,
            subject : reservation.subject.name,
            start: start,
            end: end,
            date : momentTimezone(start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('MM/DD/YYYY - dddd'),
            time: momentTimezone(start).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('HH:mm') + ' - '  + momentTimezone(end).tz(import.meta.env.VITE_MOMENT_TEACHER_TIME_ZONE).format('HH:mm'),
            status: reservation.status,
            attendance_status_id: reservation.attendance_status_id,
            name_en: reservation.reservee.name_en ?? null,
            student_email: reservation.reservee.email ? reservation.reservee.email : null
        }

        isEdit.value = false

        feedbackData.value.attendanceStatus = reservation.attendance_status_id
        feedbackData.value.uuid = reservation.uuid

        if (teacherNotesLength !== 0){
            feedbackData.value.comment = reservation.teacher_notes[teacherNotesLength - 1].body
            feedBackDataPreview.value.comment = reservation.teacher_notes[teacherNotesLength - 1].body
        } 
        
        if (reservation.student_notes.length !== 0) feedBackDataPreview.value.student_comment = reservation.student_notes[0].body
        
        attendanceStatuslabel.value = getAttendance(reservation)

        await forceRerender()
    }, {deep:true})

    watch(() => props.open, (newVal, oldVal) =>{
        modalOpen.value = newVal
    })

</script>