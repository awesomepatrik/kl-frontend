<template>
    <div class="flex flex-col w-full ">
        <div class="content-container mb-5">
            <h2 class="header-title leading-[27.24px] w-full mb-5">{{ route.params.option }} Textbook</h2>
            
            <template v-if="curriculumList.length" >
                <div v-for="topic in curriculumList" :key="topic.id">
                    <h3 class="text-base text-[20px] text-black font-semibold mb-5 mt-8 ">{{ topic.parent_name }}</h3>

                    <div class="border-b-2 flex flex-col lg:w-full bg-white gap-2 p-5 hover:bg-slate-100" v-for="list in topic.list" :key="list.id">
                        <router-link :to="{name:'curriculum_lesson_list', params: {'lesson_id' : list.id}}" >
                            
                            <div class="flex items-center w-full cursor-pointer">
                                <img v-if="list.image" :alt="list.name" :src="list.image" class="w-[100px]">
                                <img v-else :src="getImageUrl('no-image-icon')"/>
                                <div class="ml-2">
                                    <h5 class="font-[600] text-black mb-2">{{ list.name }}</h5>
                                    <span class="control-label text-gray-500">{{ list.total_time }}</span>
                                </div>
                            </div>
                        </router-link>
                    </div>
                </div>
            </template>
           
            <div v-else-if="spinner" class="flex w-full h-32 justify-center items-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>
            
            <div v-else class="text-md text-gray-500 tracking-wide flex justify-center items-center w-full h-32">
                - No Curriculum Yet -
            </div>
        </div>
    </div>
</template>

<script setup>
    import {ref, computed, watch, onMounted} from 'vue'
    import { onBeforeRouteUpdate, useRoute } from 'vue-router';
    import { useStore } from 'vuex';
    import { curriculum } from '../../enums/restriction-types';
    import Spinner from '@/components/Spinner.vue'

    const store = useStore()
    const route = useRoute()
    const categories = computed(() => store.state.global.user.restrictions.find(x => x.id === curriculum).categories)
    const isSidebarReady = computed(() => store.state.global.isSidebarReady)
    const curriculumList = ref([]);
    const spinner = ref(false)

    async function getCurriculumListByCategoryId(params){
        let category = categories.value.find((catergory) => { return catergory.name == params.option});
        
        spinner.value = true
        if (category) {
            await axios.get('/v2/students/curriculum-list/' + category.id).then((response) =>{
                curriculumList.value = response.data;
            }).catch( async(error) => {
                spinner.value = false
            });
        }
        spinner.value = false
    }

    function getImageUrl(name) {
        return new URL(`../../assets/${name}.svg`, import.meta.url).href
    }

    onMounted(async() => {
        if(isSidebarReady.value){
            await getCurriculumListByCategoryId(route.params);
        }else
            spinner.value = true
    })

    onBeforeRouteUpdate(async (to, from) => {
        if (to.params.hasOwnProperty('option')) {
            curriculumList.value = [];
            getCurriculumListByCategoryId(to.params);
        }
    })

    watch(() => isSidebarReady.value, async (newVal, oldVal) => {
        if(newVal)
            await getCurriculumListByCategoryId(route.params)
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