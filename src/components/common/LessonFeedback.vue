<template>
    <div class="flex flex-col w-full">
        <h2 class="header-title mb-5"> </h2>
        <form class="flex flex-col gap-8">

            <div class="grid grid-cols-1 xl:grid-cols-5 gap-16">
                <div class="col-span-1 xl:col-span-2 flex flex-col gap-5">
                    <div class="grid grid-cols-2 gap-5">
                        <DatePicker 
                            label="Date"
                            id="date-schedule"
                            wrapper-class="w-full" 
                            v-model="refs.form.date"
                            :error-message="refs.form.errors.date ? refs.form.errors.date[0] : null"
                        />
                        <DropDown 
                            v-model="refs.form.period"
                            :options="refs.timePeriodOptions"
                            label="Period"
                            wrapper-class="w-full"
                            id="ddlPeriod"
                        />
                        <DropDown 
                            v-model="refs.form.lesson_type"
                            :options="refs.lessonTypeOptions"
                            label="LessonType"
                            wrapper-class="col-span-2"
                            id="ddlLessonType"
                        />
                        <DropDown 
                            v-model="refs.form.assigned_teacher_id"
                            :options="refs.teacherOptions"
                            label="Assigned Teacher"
                            wrapper-class="col-span-2"
                            id="ddlAssignedTeacher"
                        />
                        <div class="col-span-2">
                            <label class="control-label lg:whitespace-nowrap text-center">Student Attendance </label>
                            <div class="border-b border-gray-300 w-full h-[10px]"></div>
                        </div>

                        <InputFieldMultipleSelection
                            v-model="refs.form.present_student_ids"
                            :selection-items="refs.studentOptions1"
                            wrapper-class="col-span-2"
                            label="Attended"
                            id="attended"
                            placeholder="Search Student"
                        />

                        <InputFieldMultipleSelection 
                            v-model="refs.form.late_student_ids"
                            :selection-items="refs.studentOptions2"
                            wrapper-class="col-span-2"
                            label="Late"
                            id="late"
                            placeholder="Search Student"
                        />

                        <InputFieldMultipleSelection 
                            v-model="refs.form.absent_student_ids"
                            :selection-items="refs.studentOptions3"
                            wrapper-class="col-span-2"
                            label="Absent"
                            id="absent"
                            placeholder="Search Student"
                        />
                    </div>
                </div> 
                <div class="col-span-1 xl:col-span-3 flex flex-col gap-5 border-t border-gray-300 xl:border-none pt-8 xl:pt-0">
                    <div class="grid grid-cols-3 gap-5 w-full">
                        <DropDown 
                            v-model="refs.form.course_id"
                            :options="refs.courseOptions"
                            label="Course"
                            wrapper-class="col-span-3 lg:col-span-1"
                            id="ddlCourse"
                            @onChange="courseChange"
                        />
                        <DropDown 
                            v-model="refs.form.subject_id"
                            :options="refs.subjectOptions"
                            label="Subject"
                            wrapper-class="col-span-3 lg:col-span-1"
                            id="ddlSubject"
                            @onChange="subjectChange"
                        />

                        <DropDown 
                            v-model="refs.form.topic_id"
                            :options="refs.topicOptions"
                            label="Topic"
                            wrapper-class="col-span-3 lg:col-span-1"
                            id="ddlTopic"
                        />

                        <TextArea
                            v-model="refs.form.next_lesson_notes"
                            :input-class="'border border-default-border bg-white'"
                            label="About Next Lesson"
                            wrapper-class="col-span-3"
                            label-class="control-label-bold"
                        />
                        <TextArea
                            v-model="refs.form.progress_and_homework_notes"
                            :input-class="'border border-default-border bg-white'"
                            label="Lesson Progress and Homework"
                            wrapper-class="col-span-3"
                            label-class="control-label-bold"
                        />
                        <TextArea
                            v-model="refs.form.comments"
                            :input-class="'border border-default-border bg-white'"
                            label="Comment"
                            wrapper-class="col-span-3"
                            label-class="control-label-bold"
                        />
                    </div>
                    
                </div>
            </div>
    
            <div class="flex w-full justify-end my-3 lg:pl-5">
                <div class="flex w-full xl:w-auto gap-5">
                    <ButtonOuterBlue @click="router.back()" add-class="w-full lg:w-[200px]">Cancel</ButtonOuterBlue>
                    <ButtonInnerBlue @click="submitForm" :show-spinner="refs.showSpinner" add-class="w-full lg:w-[200px]">{{ route.params.uuid != 0 ? 'Update ' : 'Add ' }} Feedback</ButtonInnerBlue>
                </div>
            </div>
        </form>
    </div>
    
</template>

<script setup>
    import { ref, onMounted, watch, computed} from 'vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputFieldMultipleSelection from '@/components/common/InputFieldMultipleSelection.vue'
    import TextArea from '@/components/common/TextArea.vue'
    import { useRouter, onBeforeRouteUpdate, useRoute } from 'vue-router'
    import { teacherIdOptions, courseIdNonStudyAbroadOptions, subjectIdOptions, topicIdOptions, getTImePeriodList, studentAttendanceOptions, getLessonTypeOptions} from '../../helpers/dropdown'

    import { useStore } from 'vuex'
    import moment from 'moment-timezone'

    const router = useRouter()
    const route = useRoute()
    const store = useStore()
    const user = store.state.global.user;
    
    const refs = ref({
        form:{
            id: null,
            uuid: null,
            date: null,
            period: null,
            assigned_teacher_id: null,
            lesson_type: null,
            course_id: null,
            subject_id: null,
            topic_id: null,
            next_lesson_notes: null,
            progress_and_homework_notes: null,
            comments: null,
            present_student_ids: [],
            late_student_ids: [],
            absent_student_ids: [],
            errors:{},
        },
        teacherOptions: [],
        studentOptions1: [],
        studentOptions2: [],
        studentOptions3: [],
        lessonTypeOptions: [],
        courseOptions: [],
        subjectOptionsInitial: [],
        subjectOptions: [],
        topicOptionsInitial: [],
        topicOptions: [],
        timePeriodOptions: [],
        showSpinner: false,
        renderComponent: false
    })

    async function submitForm() {
        refs.value.form.date = moment(refs.value.form.date).format('YYYY-MM-DD');
        
        const endpoint = refs.value.form.uuid ? '/v2/feedback-log/' + refs.value.form.uuid + '/update': '/v2/feedback-log'
        const axiosConfig = {
            url: endpoint,
            method: refs.value.form.uuid ? 'put' : 'post',
            data: refs.value.form
        }

        refs.value.showSpinner = true
        await axios(axiosConfig).then((response) =>{
            const action =  refs.value.form.uuid ? 'updated': 'created' 
            
            store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Feedback Log '+ action +' successfully'
            })

            refs.value.showSpinner = false

            router.push({
                name: user.role == 'teacher' ? 'teacher_lesson_history' : 'admin_lesson_history'
            })   
            
        }).catch((e) => {
            refs.value.form.errors = e.response.data.errors
            refs.value.showSpinner = false
        })
        refs.value.showSpinner = false
    }

    function courseChange(e) {
        refs.value.subjectOptions = refs.value.subjectOptionsInitial.filter( x => x.course_id === e)
    }

    function subjectChange(e) {
        refs.value.topicOptions = refs.value.topicOptionsInitial.filter( x => x.subject_id === e)
    }

    onBeforeRouteUpdate((to, from, next) =>{
        // loadDetails(to)
    })

    async function getDetails(){
        await axios.get('/v2/feedback-log/'+ route.params.uuid ).then((response) => {
            const log = response.data.log
            const formData = refs.value.form

            formData.id = log.id
            formData.uuid = log.uuid
            formData.date = log.date // moment(log.date).tz('Asia/Manila').format('Y-m-d')
            formData.period = moment(log.period_start).tz('Asia/Manila').format('HH:mm') + ' - ' + moment(log.period_end).tz('Asia/Manila').format('HH:mm')
            formData.assigned_teacher_id = log.assigned_teacher
            formData.lesson_type = log.lesson_type
            formData.course_id = log.course_id
            formData.subject_id = log.subject_id
            formData.topic_id = null
            formData.next_lesson_notes = log.next_lesson_notes
            formData.progress_and_homework_notes = log.progress_and_homework_notes
            formData.comments = log.comments
            formData.present_student_ids = log.present_student_ids
            formData.late_student_ids = log.late_student_ids
            formData.absent_student_ids = log.absent_student_ids

            if(refs.value.form.subject_id){
                refs.value.subjectOptions = refs.value.subjectOptionsInitial.filter( x => x.course_id === refs.value.form.course_id)
            }

            if(refs.value.form.topic_id){
                refs.value.topicOptions = refs.value.topicOptionsInitial.filter( x => x.subject_id === refs.value.form.subject_id)
            } 

            refs.value.form = formData


        })
    }    

    onMounted(async () =>{
        await store.dispatch('toggleLoader')

        refs.value.teacherOptions = await teacherIdOptions()
        refs.value.courseOptions = await courseIdNonStudyAbroadOptions()
        refs.value.subjectOptionsInitial = await subjectIdOptions()
        refs.value.topicOptionsInitial = await topicIdOptions()
        refs.value.timePeriodOptions = getTImePeriodList()
        refs.value.lessonTypeOptions = getLessonTypeOptions()


        if( route.params.uuid != 0 ){
            await getDetails()
        } else {          
            if (user.role == 'teacher') refs.value.form.assigned_teacher_id = user.id;

            if(refs.value.form.subject_id){
                refs.value.subjectOptions = refs.value.subjectOptionsInitial.filter( x => x.course_id === refs.value.form.course_id)
            }

            if(refs.value.form.topic_id){
                refs.value.topicOptions = refs.value.topicOptionsInitial.filter( x => x.subject_id === refs.value.form.subject_id)
            }
        }

        let studentAttendance = await studentAttendanceOptions()
        refs.value.studentOptions1 = studentAttendance
        refs.value.studentOptions2 = studentAttendance
        refs.value.studentOptions3 = studentAttendance
        
        await store.dispatch('toggleLoader')
    })
</script>

<style lang="scss">
    #ddlPeriod > ul.vs__dropdown-menu {
        overflow: auto;
        padding: 0.25rem;
        font-size: 13px;
        height: 200px;
        text-align: center;
    }
</style>