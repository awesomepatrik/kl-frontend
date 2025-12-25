<template>
    <div class="w-full min-h-[550px]">
        <div class="flex flex-col lg:flex-row w-full justify-between mb-5 lg:items-center">
            <h2 class="header-title mb-3 lg:mb-0">Online Study Abroad Videos</h2>

            <div class="flex items-center gap-3">
                <ButtonInnerBlue to="lesson_abroad_video_details" add-class="flex items-center justify-center w-full lg:w-[160px] h-[40px] ">
                    Add Video
                </ButtonInnerBlue>
                <TeacherLessonAbroadFilter v-model="filters" @onChange="filterChange"/>
            </div>
            
        </div>
        <div class="content-container">

            <div v-if="showSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <div v-else-if="!showSpinner && videoList.length > 0"  class="overflow-hidden overflow-x-auto mb-5">
                <table class="border-separate lesson-table w-full" cellspacing="0">
                    <thead>
                        <tr class="font-semibold">
                            <td class="control-label-bold px-2">Title</td>
                            <td class="control-label-bold px-2">Date</td>
                            <td class="control-label-bold px-2">Subject</td>
                            <td class="control-label-bold px-2">Video URL</td>
                            <td class="control-label-bold px-2 flex  justify-start lg:justify-center">Actions</td>
                        </tr>
                    </thead>

                    <tbody>
                        <tr class="border border-gray-300 shadow-sm cursor-pointer hover:bg-blue-600 group hover:text-white" v-for="(item, index) in videoList" :key="index" @click="showDetails(item)">
                            <td class="control-label p-2 border-t border-l border-b border-gray-300 group-hover:text-white">
                                {{item.title}}
                            </td>
                            <td class="control-label p-2 border-t border-b border-gray-300 group-hover:text-white">
                                {{item.date}}
                            </td>
                            <td class="control-label p-2 border-t border-b border-gray-300 group-hover:text-white">
                                <div class="flex flex-wrap w-full gap-2 ">
                                    <div v-for="(tag, index) in item.tags" :key="index" class="flex items-center justify-center p-1 text-center">
                                        <template v-if="index === item.tags.length -1">
                                            {{tag.name.en ? tag.name.en : tag.name.ja}}
                                        </template>

                                        <template v-else>
                                            {{tag.name.en ? tag.name.en : tag.name.ja}}, 
                                        </template>
                                        
                                    </div>
                                </div>
                            </td>
                            <td class="control-label p-2 border-t border-b border-gray-300 ">
                                <a :href="item.url" target="__blank" class="text-blue-600 group-hover:text-white"> {{item.url}} </a>
                            </td>
                            <td class="control-label p-2 border-t border-r border-b border-gray-300 flex justify-end">
                                <ButtonOuterRed add-class="h-[30px] w-[120px] font-normal">Delete</ButtonOuterRed>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-else class="flex w-full h-32 items-center justify-center control-label-bold">
                - No Results Found -
            </div>

            <!-- Pagination -->
           <Pagination :pagination="pagination" @paginate="paginate"/>
        </div>

        <ModalContainer :is-open="showModal" :close-click="closeModal" wrapper-class="w-full lg:w-2/6">
            <div class="flex w-full flex-col mb-5">
                <h2 class="text-center font-[600] text-[20px] leading-[27px] mb-5 text-black">More Details</h2>

                <div class="flex flex-col  divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300 mb-7">
                    <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                        <span class="control-label">Course</span>
                        <span class="control-label-bold">{{selectedVideo ? selectedVideo.videoable.name : ''}}</span>
                    </div>
                    <div class="flex justify-between items-center py-3 px-8">

                        <span class="control-label">Subjects</span>
                        <div v-if="selectedVideo" class="flex flex-wrap justify-end gap-1 w-4/6">
                            <div v-for="tag in selectedVideo.tags" :key="tag.id" class="flex items-center justify-center border border-gray-300 bg-gray-200 rounded-lg w-32 py-1 px-2 control-label">{{tag.name.en || tag.name.ja}}</div>
                        </div>
                        
                    </div>
                    <div class="flex justify-between items-center py-3 px-8">
                        <span class="control-label">Teacher</span>
                        <span class="control-label-bold">{{selectedVideo ? selectedVideo.assigned_teacher ?  selectedVideo.assigned_teacher.name_en : '' : ''}}</span>
                    </div>
                    <div class="flex justify-between items-start py-3 px-8">
                        <span class="control-label">Students</span>
                        <div v-if="selectedVideo " class="flex flex-col gap-1">
                            <div v-for="student in selectedVideo.students" :key="student.id" class="flex justify-between items-center space-x-2">
                                <span class="control-label-bold">{{student.name_ja}}</span>

                                <div v-if="student.pivot.attended === 1" type="button" class="rounded-lg text-green-600 bg-green-100 py-1 w-[80px] h-[30px] text-[13px] font-[500] flex items-center justify-center">Attended</div>
                                <div v-if="student.pivot.attended === 0" type="button" class="rounded-lg text-red-600 bg-red-100 py-1 w-[80px] h-[30px] text-[13px] font-[500] flex items-center justify-center">No Show</div>
                            </div>
                        </div>
                        
                    </div>
                    <div class="flex justify-between items-center py-3 px-8">
                        <span class="control-label">Date</span>
                        <span class="control-label-bold">{{selectedVideo ? selectedVideo.date : ''}}</span>
                    </div>
                    <div class="flex justify-between items-center py-3 px-8">
                        <span class="control-label">Comments</span>
                        <span class="control-label-bold"></span>
                    </div>
                </div>

                <div class="flex justify-center items-center">
                    <ButtonOuterBlue @click="goToDetails()" add-class="w-[250px]">Edit Information</ButtonOuterBlue>
                </div>
            </div>
        </ModalContainer>

    </div>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import Spinner from '@/components/Spinner.vue'
    import TeacherLessonAbroadFilter from '@/components/common/filters/TeacherLessonAbroadFilter.vue'

    import {ref, computed, onMounted, watch} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'

   
    const store = useStore()
    const router = useRouter()
    const route = useRoute()

    const videoList = ref([])
    const pagination = ref({})
    const selectedVideo = ref(null)
    const showModal = ref(false)
    const showSpinner = ref(false)
    const filters = ref({
        is_review_video: 1,
        order_by: 'date',
        order_dir: 'DESC'
    })

    async function getVideoList(url = null){
        showSpinner.value = true
        await axios.get(url ? url : '/v2/videos', {params: filters.value}).then((response) =>{
            pagination.value = response.data.videos
            videoList.value = response.data.videos.data
            window.scrollTo(0,0)
        })
        showSpinner.value = false
    }

    async function showDetails(item){
        showModal.value = true
        selectedVideo.value = item
    }

    function goToDetails(item){
        router.push({name: 'lesson_abroad_video_details_edit', params:{uuid: selectedVideo.value.uuid}})
    }

    function paginate(e){
        getVideoList(e.url)
    }

    async function filterChange(e){
        router.push({
            name: 'lesson_abroad_videos',
            query: e
        })
        
        filters.value = e
        getVideoList()
    }

    function closeModal(){
        showModal.value = false
    }

    onMounted(() =>{
        if(Object.keys(route.query).length > 0){
            filters.value = route.query
        }
        getVideoList()
    })
</script>

<style lang="scss" scoped>
    .lesson-table {
        border-collapse: separate;
        border-spacing: 0 8px;
    }

    td:first-child,
    th:first-child {
        border-radius: 10px 0 0 10px;
    }
    td:last-child,
    th:last-child {
       border-radius: 0 10px 10px 0;
    }

</style>