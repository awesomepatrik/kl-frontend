<template>
    <div class="flex flex-col w-full ">

        <div class="content-section flex flex-col bg-white items-center mb-5">
            <span class="control-label-bold text-center mb-3 text-black">{{course.name}}</span>

            <div class="flex relative justify-end items-end">
                <span class="header-2">{{course.short_description}}</span>
                <div class="absolute h-[10px] bg-green-300  mb-3 w-full opacity-[0.2]">&nbsp;</div>
            </div>

            <p class="font-[400] text-[13px] leading-[24px] text-center tracking-[0.1em] mb-3 text-black" v-html="course.long_description">
            </p>

            <div class="flex w-full items-center justify-end mb-3">
                <DropDown :options="sortOptions" wrapper-class="w-full lg:w-[160px] h-[40px]" @onChange="sortCourse"/>
            </div>

            <!-- <div v-if="showSpinner" class="flex w-full h-[256px] items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div> -->

           
            <div v-if="subjectsByCourse.length > 0" class="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-6 xl:grid-cols-12 gap-4 w-full">
                <div class="col-span-3 mb-3" v-for="subject in subjectsByCourse" :key="subject.id" @click="subjectUuid=subject.uuid">
                    <CourseCard @removeClicked="showModalDelete" :course="subject"/>
                </div>
            </div>

             <div v-else class="text-md text-gray-500 tracking-wide flex justify-center items-center w-full h-32">
                - No Subjects Yet -
            </div>
        </div>

        <!-- Tab Layout -->
        <div class="flex flex-col border border-default-border rounded-lg bg-white mb-5">
            <div class="flex flex-col lg:flex-row w-full border-b border-gray-200">

                <div class="flex items-center justify-end lg:hidden gap-4 p-2">
                    <div class="whitespace-nowrap">
                        <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://docs.google.com/spreadsheets/d/1UkQKR4JedvawoawbHAiyEp1ZHWf5DwN7qgeOAkbQkWU/edit#gid=0" target="_blank">
                            Milestone sheet
                        </a>
                    </div>
                    <div class="whitespace-nowrap">
                        <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://kredo-portal.herokuapp.com/feedback" target="_blank">
                            Kredo Portal
                        </a>
                    </div>                
                </div>      

                <ul class="flex w-full">
                    <li class="mr-2 px-3 w-full lg:w-2/12">
                        <button @click="activeTab1" class="w-full inline-block py-4 border-b-2 font-[600] text-[13px] leading-[18px]" :class="activeTab === 1 ? 'border-blue-600' : 'border-transparent hover:text-gray-600 hover:border-gray-300'">
                            Schedule
                        </button>
                    </li>
                    <li class="mr-2 px-3 w-full lg:w-2/12">
                        <button @click="activeTab2" class="w-full inline-block py-4 border-b-2 font-[600] text-[13px] leading-[18px]" :class="activeTab === 2 ? 'border-blue-600' : 'border-transparent hover:text-gray-600 hover:border-gray-300'" >
                            Reservations
                        </button>
                    </li>                    
                </ul>

                <div class="flex items-center font-semibold hidden lg:flex">
                    <div class="w-full lg:w-[120px] whitespace-nowrap">
                        <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://docs.google.com/spreadsheets/d/1UkQKR4JedvawoawbHAiyEp1ZHWf5DwN7qgeOAkbQkWU/edit#gid=0" target="_blank">
                            Milestone sheet
                        </a>
                    </div>
                    <div class="w-full lg:w-[100px] whitespace-nowrap">
                        <a class="font-[400] text-[11px] lg:text-[13px] text-btn-blue" href="https://kredo-portal.herokuapp.com/feedback" target="_blank">
                            Kredo Portal
                        </a>
                    </div>                
                </div>                
            </div>        

            <div class="flex flex-col tabContents">
                <div class="flex flex-col w-full h-auto p-5 mb-5" v-if="activeTab === 1">
                    <Schedule :show-container="false" :home-page="true"/>
                </div>

                <div class="flex flex-col w-full h-auto p-5" v-if="activeTab === 2">
                    <Reservations :show-container="false"/>
                </div>
            </div>

        </div>
    </div>

    <ModalContainer :isOpen="showModal" :close-click="hideModalDelete" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex w-full flex-col justify-center items-center px-10 pb-10">
            <Warning/>
            <span class="font-[600] text-[20px] leading-[27px] text-center mb-5">
                Are you sure you want to delete it?
            </span>

            <div class="flex w-[248px] justify-center">
                <CourseCard :course="selectedCourse" :show-buttons="false"/>
            </div>
        
            <div class="flex flex-col lg:flex-row w-full justify-between gap-3 mt-5">
                <ButtonOuterBlue @click="hideModalDelete()" add-class="w-full" >Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :handleClick="removeCourse">Yes, Delete it</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import CourseCard from '@/components/common/CourseCard.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import Reservations from '@/components/for-teachers/Reservations.vue'
    import Schedule from '@/components/for-teachers/Schedule.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import Spinner from '@/components/Spinner.vue'

    import {ref, computed , onMounted} from 'vue'
    import { useRoute, useRouter, onBeforeRouteUpdate, onBeforeRouteLeave } from 'vue-router'
    import { useStore } from 'vuex'
    import Teacher from '@/helpers/teacher';

    const activeTab = ref(1);
    const showModal = ref(false)
    const showSpinner = ref(false)
    const sortOptions = [
        {value:'name', text:'Name'},
        {value:'created_at', text:'Date Created'}
    ]
    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const role = computed(() => store.state.global.role)
    const user = computed(() => store.state.global.user)
    const courses = computed(() => store.state.global.courses)
    const subjects = computed(() => store.state.global.subjects)

    const selectedCourse = ref({})
    const course = ref({})
    const subjectsByCourse = ref([])
    let subjectUuid = ref(null)
    Teacher.dependencies({router,store});

    function activeTab1(){
        activeTab.value = 1
    }
    function activeTab2(){
        activeTab.value = 2
    }

    function showModalDelete(id){
        selectedCourse.value = courses.value.find(x => x.id === id)
        showModal.value = true
    }

    function hideModalDelete(val){
        showModal.value = false
    }
    
    async function removeCourse(){
        await new Teacher('subjects').data({uuid:subjectUuid.value}).remove();
        await store.dispatch('getTeacherSubjects',{user_id: user.value.uuid})
        subjectsByCourse.value = subjects.value.filter(x => x.course_id === course.value.id);
        showModal.value = false;
        store.dispatch('showToaster', {
            open: true,
            type: 'success',
            message: 'Subject successfully deleted.'
        })
    }
    async function sortCourse(e){
        showSpinner.value = true
        await store.dispatch('getTeacherCourses', e)
        showSpinner.value = false
    }

    async function loadData(currentRoute){
        await store.dispatch('toggleLoader')
        await store.dispatch('getCourses')
        
        
        if(currentRoute.params.slug){
            course.value = courses.value.find(x => x.slug === currentRoute.params.slug)
        }else{
            course.value = courses.value[0]
        }

        await store.dispatch('getSubjectsByCourse', course.value.uuid)
        subjectsByCourse.value = subjects.value.filter(x => x.course_id === course.value.id)
        await store.dispatch('toggleLoader')
    }

    onMounted(async() =>{
        loadData(route)
    })

    onBeforeRouteUpdate(async (to,from) =>{
        loadData(to)
    })

    onBeforeRouteLeave(async (to,from) =>{
        if(to.name === role.value + "_online_course") loadData(to)
    })

</script>

<style lang="scss" scoped>
    .header-2{
        @apply font-[600] text-[20px] leading-[27px] text-center mb-3 w-auto;
        color:#D64545;
    }

    .header-2:after{
        @apply bg-green-300;
    }
</style>