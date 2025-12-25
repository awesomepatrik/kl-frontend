<template>
    <div class="flex flex-col justify-center w-full relative " v-if="isActive">
        <div class="content-container justify-center items-center">
            
            <div  class="flex w-full justify-between items-center mb-5">
                <h2 class="header-title">{{headerTitle}}</h2>
                <ButtonOuterRed v-if="route.params.id" add-class="w-auto px-3 lg:px-10" :handle-click="showModal" @click="removeCode=1">Delete Course</ButtonOuterRed>
            </div>

            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-5 w-full">
                <InputField v-model="form.course" label="Title" id="title" type="text" wrapper-class="mb-3 col-span-1 lg:col-span-3 flex flex-col w-full text-black" />
                <!--
                    <InputField v-model="form.slug" label="Slug" id="slug" type="text" wrapper-class="mb-3" />
                    <InputField v-model="form.days" label="Days" id="days" type="text" wrapper-class="mb-3"/>
                -->
                <InputFieldMultipleContainer v-model="form.tags"
                    :selection-items="refs.subjectOptions"
                    wrapper-class="mb-3 col-span-1 lg:col-span-3 flex flex-col w-full text-black"
                    label="Subjects"
                    id="subjects"
                    placeholder="Search Subject Tags"
                    add-button-text="Add Tags"
                />
            </div>

            <div class="flex w-full justify-end">
                <div class="flex flex-col lg:flex-row w-full lg:w-1/2 justify-end gap-2 lg:gap-4">
                    <ButtonOuterBlue add-class="w-full text-center flex" to="teacher_courses"><span class="w-full flex justify-center items-center" to="teacher_courses">Cancel</span></ButtonOuterBlue>
                    <ButtonInnerBlue type="submit" add-class="w-full" @click="submitCourse()" :show-spinner="showSpinner">{{route.params.id ? 'Update Course' : 'Create Course'}}</ButtonInnerBlue>
                </div>
            </div>
            
        </div>
    </div>

    <ModalContainer :is-open="showModalConfirm" :close-click="closeModal"  wrapper-class="w-full lg:w-2/6">
        <div class="flex flex-col w-full justify-center items-center">
            <Warning/>
            <h2 class="font-[600] text-[20px] leading-[27px] tracking-[0.1em] text-center mt-5">削除しますか？</h2>

            <div class="flex flex-col lg:flex-row w-full items-center gap-2 justify-center p-7">
                <ButtonOuterBlue :handle-click="closeModal" add-class="w-full">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :handleClick="removeCourse">Confirm</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputField from '@/components/common/InputField.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import InputFieldMultipleContainer from '@/components/common/InputFieldMultipleContainer.vue'
    import {subjectTagOptions} from '../../helpers/dropdown'
    import {ref, computed, onMounted, watch,} from 'vue'
    import { useStore } from 'vuex'
    import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
    import $ from 'jquery'
    import Teacher from '@/helpers/teacher';

    const route = useRoute()
    const router = useRouter()
    const store = useStore()
    const headerTitle = ref(null)
    const subjectEntries = ref([])
    const subjectEntry = ref(null)
    const currentCourse = computed(() => store.state.teacher.teacherCourse)
    const showModalConfirm = ref(false)
    const selectedDeleteIndex = ref(null)
    const showSpinner = ref(false)
    let isActive = ref(false);
    let removeCode = ref(0);

    Teacher.dependencies({router,store});

    const form = ref({
        id: 0,
        course: null,
        tags: [],
        edit:false,
        errors:{}
    });

    const refs = ref({ subjectOptions: [] });

    onMounted(async () => {
        await new Teacher('courses').data({id:route.params.id}).checker();
        if(Teacher.notFound && route.params.id ) return false;

        isActive.value = true;
        
        await store.dispatch('toggleLoader')
        if(route.params.id){
            headerTitle.value = 'Edit Course'
            await store.dispatch('getTeacherCourses')
            await store.dispatch('getTeacherCourse', route.params.id)
            
            form.value.id = route.params.id
            form.value.course = currentCourse.value.name
            form.value.tags = currentCourse.value.tags.map(e => e.name.en || e.name.ja)
        } else {
            resetData()
            headerTitle.value = 'Create Course'
        }

        refs.value.subjectOptions = await subjectTagOptions()
        await store.dispatch('toggleLoader')
    })

    function resetData(){
        subjectEntries.value = []
        form.value.id = null
        form.value.course = null
        form.value.tags = []
    }

    function removeSubjectEntry(item){
        subjectEntries.value = subjectEntries.value.filter((entry, key) => entry !== item)
        form.value.tags = form.value.tags.filter((entry, key) => entry !== item)
    }

    function removeSubjectEntryList(index){
        selectedDeleteIndex.value = index
        showModal()
    }

    function focusField(){
        $('#subject').focus();
    }

    async function addEntry(e){
        let subject = subjectEntry.value.trim()
        if (subject.length === 0) return true;

        if(checkSubjectIfExists()){
            await store.dispatch('showToaster',{
                open:true,
                type:'error',
                message:'件名はすでに追加されています'
            })
        }else{
            subjectEntries.value.push(subject)
            // form.value.tags.push(subject)
            subjectEntry.value = ''
        }
    }

    async function addSubjects(e) {
        if (subjectEntries.value.length === 0) return true;
        if (!checkSubjectIfExists()) {
            subjectEntries.value.forEach(entry => {
                form.value.tags.push(entry);
            });
            subjectEntries.value = [];
        }
    }

    function addSubjectsEntry() {
        if(form.value.tags.length > 0){
            subjectEntries.value.forEach(function(item){
                form.value.tags.push(item)
            })
        }else{
            form.value.tags[subjectEntries.value]
        }
        subjectEntries.value = []
    }

    function submitForm(){
        store.dispatch('updateTeacherCourse', form.value);
        store.dispatch('showToaster',{
            open:true,
            type:'success',
            message:'コース保存成功'
        })
    }

    function closeModal(){
        showModalConfirm.value = false
    }

    function showModal(){
        showModalConfirm.value = true
    }

    function checkSubjectIfExists(){
        let result = false

        // subjectEntries.value.forEach(function(e){
        //     if(e === subjectEntry.value){
        //         result = true;
        //     }
        // })

        // form.value.tags.forEach(function(e){
        //     if(e === subjectEntry.value){
        //         result = true;
        //     }
        // })
        if (subjectEntries.value.length) 
            return subjectEntries.value.filter((e)=>{
                return e.toUpperCase() === subjectEntry.value.toUpperCase()
            }).length ? true : false;

        if (form.value.tags.length)
            return form.value.tags.filter((e)=>{
                return e.toUpperCase() === subjectEntry.value.toUpperCase() 
            }).length ? true : false;

        return result
    }
    async function removeCourse(){
        if(removeCode.value == 1) {
            await new Teacher('courses').data({id:route.params.id}).remove();
            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Course successfully deleted.'
            })
        }
        // else{
        //     removeCourseSubject();
        // }
    }

    async function removeCourseSubject(){
        let subjects = form.value.subjects;
        let subject = subjects[selectedDeleteIndex.value];
        let {uuid:targetUuid} = subject;
        await new Teacher('subjects').data({uuid:targetUuid}).remove();
        form.value.subjects = subjects.filter(({uuid}) => uuid !== targetUuid);
        closeModal();
        store.dispatch('showToaster', {
            open: true,
            type: 'success',
            message: 'Subject successfully deleted.'
        })
    }

    async function showErrorToast(msg) {
        await store.dispatch('showToaster',{
            open: true,
            type: 'error',
            message: msg
        })
    }

    async function submitCourse() {
        let courseName = form.value.course;
        if (!courseName || courseName.trim().length === 0) {
            showErrorToast('The title field is required.');
            return true;
        }

        showSpinner.value = true;
        let endpoint = route.params.id ?
            '/v2/courses/' + currentCourse.value.uuid + '?_method=PUT&is_study_abroad_course=1'
          : '/v2/courses?is_study_abroad_course=1';

        let formData = new FormData();
        formData.append("name", form.value.course);        
        form.value.tags.forEach(function (element) {
            formData.append("tags[]", element);
        })
        
        await apiPost(endpoint, formData);

        showSpinner.value = false
    }

    async function apiPost(endpoint, payload) {
        await axios.post(endpoint, payload).then(async(response) =>{
            store.dispatch('showToaster',{
                open:true, 
                type:'success',
                message:'コース保存成功'
            })

            router.push({path: '/teacher/courses', replace: true });
        }).catch((error) =>{
            form.value.errors = error.response.data.errors
        })
    }
</script>

<style scoped>
</style>