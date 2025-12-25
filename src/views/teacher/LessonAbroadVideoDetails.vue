<template>
    <div class="flex flex-col w-full">
        
        <div class="content-container min-h-[calc(100vh-100px)]">
            <h2 class="header-title mb-5"> {{ refs.form.uuid ? 'Edit ' : 'Create ' }} Online Study Abroad Video</h2>
            <form class="flex flex-col gap-8">
                <div class="flex flex-col lg:flex-row w-full gap-5 items-start">
                    <InputField v-model="refs.form.title"
                        label="Title"
                        wrapper-class="w-full"
                        type="text"
                        id="title"
                        :error-message="refs.form.errors.title ? refs.form.errors.title[0] : null"
                    />
                    <div class="flex flex-col w-full gap-2">
                        <InputField v-model="refs.form.url"
                            wrapper-class="w-full"
                            label="Video URL"
                            type="text"
                            id="video-url"
                            :error-message="refs.form.errors.url ? refs.form.errors.url[0] : null"
                        />
                        <div v-if="refs.form.url" class="w-full lg:w-[400px]">
                            <VideoPlayer @getMetadata="getVideoMetadata" id="video-player-1" :video="refs.form.url"/>
                        </div>
                    </div>
                   
                    <DropDown v-model="refs.form.model_id"
                        :options="refs.courseOptions"
                        wrapper-class="w-full"
                        label="Online Study Abroad Course"
                        type="text"
                        id="course"
                        :error-message="refs.form.errors.model_id ? refs.form.errors.model_id[0] : null"
                    />
                </div>

                <InputFieldMultipleContainer v-model="refs.form.subjects"
                    :selection-items="refs.subjectOptions"
                    label="Subjects"
                    id="subjects"
                    placeholder="Search Subject Tags"
                    add-button-text="Add Tags"
                    :error-message="refs.form.errors.subjects ? refs.form.errors.subjects[0] : null"
                />

                <div class="flex flex-col lg:flex-row w-full gap-5 items-start">
                    <DropDown v-model="refs.form.teacher_uuid"
                        :options="refs.teacherCodes"
                        wrapper-class="w-full"
                        label="Teacher Code #"
                        type="text"
                        id="teacher-code"
                        :error-message="refs.form.errors.teacher_uuid ? refs.form.errors.teacher_uuid[0] : null"
                    />
                    <InputField v-model="refs.form.comment"
                        label="Comment from Teacher"
                        wrapper-class="w-full"
                        type="text"
                        id="comment"
                        :error-message="refs.form.errors.comment ? refs.form.errors.comment[0] : null"
                    />
                </div>
            
                <div class="flex flex-col lg:flex-row w-full gap-5 items-start">
                    
                    <InputFieldMultipleContainerCheckbox v-model="refs.form.students"
                        :selection-items="refs.studentCodes"
                        wrapper-class="w-full"
                        label="Student Code #"
                        id="student-code"
                        placeholder="Search Student"
                        add-button-text="Add Students"
                        check-box-text="Attended"
                        :error-message="refs.form.errors.students ? refs.form.errors.students[0] : null"
                    />
                
                    <DatePicker v-model="refs.form.date"
                        label="Date"
                        id="date"
                        wrapper-class="w-full"
                        :error-message="refs.form.errors.date ? refs.form.errors.date[0] : null"
                    />
                    
                </div>
        
                <div class="flex w-full justify-end my-3 lg:pl-5">
                    <div class="flex flex-col lg:flex-row w-full lg:w-1/2 gap-5">
                        <ButtonOuterBlue @click="router.back()" add-class="w-full">Cancel</ButtonOuterBlue>
                        <ButtonInnerBlue @click="submitForm" :show-spinner="refs.showSpinner" add-class="w-full">{{ refs.form.uuid ? 'Update ' : 'Add ' }} Video</ButtonInnerBlue>
                    </div>
                </div>
            </form>
            
        </div>
    </div>
    
</template>

<script setup>
    import { ref, onMounted, watch, nextTick} from 'vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputFieldMultipleContainer from '@/components/common/InputFieldMultipleContainer.vue'
    import InputFieldMultipleContainerCheckbox from '@/components/common/InputFieldMultipleContainerCheckbox.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import VideoPlayer from '@/components/common/VideoPlayer.vue'
    import { useRouter, onBeforeRouteUpdate, useRoute } from 'vue-router'
    import { studentCodeOptions, subjectTagOptions, teacherCodeOptions, courseStudyAbroadIdOptions } from '../../helpers/dropdown'
    import { useStore } from 'vuex'


    const router = useRouter()
    const route = useRoute()
    const store = useStore()
    
    const refs = ref({
        form:{
            uuid: null,
            url: null,
            model_id: null,
            subjects: [],
            teacher_uuid: null,
            students: [],
            model_type:'course',
            comment: null,
            date: null,
            is_review_video: 1,
            duration:null,
            title: null,
            errors:{},
        },
        studentCodes: [],
        teacherCodes: [],
        subjectOptions: [],
        courseOptions: [],
        showSpinner: false,
        renderComponent: false
    })

    async function submitForm(){
        const endpoint = refs.value.form.uuid ? '/v2/videos/' + refs.value.form.uuid :'/v2/videos'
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
                message: 'Review video '+ action +' successfully'
            })

            refs.value.form.uuid = response.data.video.uuid
            refs.value.showSpinner = false
            
            router.push({
                name: 'lesson_abroad_video_details_edit',
                params: {
                    uuid: response.data.video.uuid
                }
            })
            
        }).catch((e) => {
            refs.value.form.errors = e.response.data.errors
            refs.value.showSpinner = false
        })
        refs.value.showSpinner = false
    }


    async function loadDetails(routeParam){

        if(routeParam.params.uuid){
            refs.value.form.uuid = routeParam.params.uuid

            let studentObject = {}

            await axios.get('/v2/videos/'+ routeParam.params.uuid).then((response) =>{
                response.data.video.students.forEach((item) =>{
                    studentObject[item.uuid] = item.pivot.attended
                })
                refs.value.form.url = response.data.video.url
                refs.value.form.model_id = response.data.video.videoable.id
                refs.value.form.subjects = response.data.video.tags.map((item) => item.name.en || item.name.ja)
                refs.value.form.students = studentObject
                refs.value.form.teacher_uuid = response.data.video.assigned_teacher ? response.data.video.assigned_teacher.uuid : null
                //comment
                refs.value.form.date = response.data.video.date
                refs.value.form.title = response.data.video.title
            })
        }
    }

    function getVideoMetadata(e){
        if(e)
            refs.value.form.duration = e.duration
        
    }

    onBeforeRouteUpdate((to, from, next) =>{
        loadDetails(to)
    })

    onMounted(async () =>{
        await store.dispatch('toggleLoader')
        await loadDetails(route);
        refs.value.teacherCodes = await teacherCodeOptions()
        refs.value.courseOptions = await courseStudyAbroadIdOptions()
        await store.dispatch('toggleLoader')

        refs.value.subjectOptions = await subjectTagOptions()
        refs.value.studentCodes = await studentCodeOptions()
    })
</script>