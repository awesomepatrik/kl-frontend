<template>
    <div class="flex flex-col w-full ">
        <div class="content-container mb-5">
            <h2 class="header-title leading-[27.24px] w-full mb-5">{{ route.params.option }} Textbook</h2>
            <div class="flex flex-col h-full w-full bg-goals rounded-lg p-5 justify-center gap-1 ">
                <p class="leading-[20px] text-base text-[20px] text-black font-semibold">{{ curriculumLessonList.name }}</p>
                <p class="control-label leading-[20px] text-gray-500">{{ curriculumLessonList.total_time }}</p>
            </div>            

            <div class="mt-5 mb-5">
                <ul class="flex w-full">
                    <li v-for="(tab, index) in Object.keys(tabs)" :key="index" @click="selectTab(tab)" 
                        class="flex flex-col w-full lg:w-auto justify-between items-center font-[400] text-[13px] pt-3 rounded-t font-normal cursor-pointer"
                        :class="tabs[tab].open ? 'text-blue-700 border-b-2 border-blue-700' : 'text-black'"
                    >
                        <span class="mb-3 lg:px-14 w-full text-center">{{tabs[tab].name}}</span>
                    </li>
                </ul>
                <div class="-mx-8 border-b border-gray-300"></div>
            </div>

            <template v-for="tab in tabs" :key="tab.num" >
                <div v-if="tab.open" class="flex flex-col w-full bg-white rounded-b-md justify-center">
                    <div class="border-b-2 flex flex-col lg:w-full bg-white gap-2 hover:bg-slate-100 p-3" v-for="(lesson, index) in filteredLessonBySet(tab.num)">
                        <div class="flex items-center w-full cursor-pointer" @click="openDocumentFile(lesson.url_of_textbook)">
                            <img v-if="lesson.image != null" class="w-[10%]" :src="getThumbnail(lesson.name)"/>
                            <img v-else :src="getImageUrl('document-file')"/>
                            <span class="control-label-bold font-[600] text-black ml-2">{{ lesson.name }}</span>
                        </div>
                    </div>
                </div>
            </template>
            
            <!-- <div class="text-md text-gray-500 tracking-wide flex justify-center items-center w-full h-32">
                - No Curriculum Lessons Yet -
            </div> -->
        </div>
    </div>
</template>

<script setup>
    import {ref, onMounted} from 'vue'
    import { onBeforeRouteUpdate, onBeforeRouteLeave, useRoute } from 'vue-router';

    const route = useRoute()
    const previousSelectedTab = ref(null)
    const curriculumLessonList = ref([]);

    const tabs = ref({
        tab_1: {
            name: 'Set 1',
            open: true,
            num: 1
        },
        tab_2: {
            name: 'Set 2',
            open: false,
            num: 2
        },
        tab_3: {
            name: 'Set 3',
            open: false,
            num: 3
        },
        tab_4: {
            name: 'Set 4',
            open: false,
            num: 4
        }
    })

    function selectTab(tab){
        previousSelectedTab.value.open = false
        tabs.value[tab].open = true
        previousSelectedTab.value = tabs.value[tab]
    }

    async function getCurriculumLessonListById(params) {
        await axios.get('/v2/students/curriculum-lesson-list/' + params.lesson_id).then((response) =>{
            curriculumLessonList.value = response.data[0];
        })
    }

    function filteredLessonBySet(set) {
        return curriculumLessonList.value.curriculum_lessons?.filter((val) => { return val.set == set });
    }

    function getImageUrl(name) {
        return new URL(`../../assets/${name}.svg`, import.meta.url).href
    }

    function getThumbnail(lesson) {
        let fileName = noNeedToReplaceFilename() ? lesson : lesson.replaceAll(' ', '-').replaceAll('/', '-').replaceAll('?', '%3F');

        return import.meta.env.VITE_S3_PRO_BASE_URL+'Curriculum+Categories/'+curriculumLessonList.value.name.trimEnd()+'/'+fileName+'.png'
    }

    function noNeedToReplaceFilename() {
        return curriculumLessonList.value.name.trimEnd() == 'INTRODUCTION TO IT ENGLISH' || curriculumLessonList.value.name.trimEnd() == 'KNOWING IT ENGLISH MORE';
    }

    function openDocumentFile(url_of_textbook) {
        return window.open(url_of_textbook, '_blank');
    }

    onMounted( async () =>{
        previousSelectedTab.value = tabs.value.tab_1
        await getCurriculumLessonListById(route.params);
    })

    onBeforeRouteUpdate(async (to, from) => {
        // await getCurriculumListByCategoryId(to.params)
    })

    onBeforeRouteLeave( async (to, from) =>{
        // await getCurriculumListByCategoryId(to.params)
    })
</script>

<style scoped>
    .header-2{
        @apply font-[600] text-[20px] leading-[27px] text-center mb-3 w-auto text-black;
        color:#D64545;
    }

    .header-2:after{
        @apply bg-green-300;
    }

    iframe {
        @apply w-full aspect-video;
    }
</style>