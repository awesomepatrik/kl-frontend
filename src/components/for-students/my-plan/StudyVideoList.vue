<template>
    <div :class="wrapper">
        <h2 class="header-title mx-4 lg:mx-8">学習動画一覧</h2>

        <div v-if="!courseList"  class="flex w-full h-32 items-center justify-center">
            <Spinner spinner-color="#1F70D2"/>
        </div>
        
        <template v-else>
            <div v-for="course in courseList" :key="course.id" class="flex flex-col w-full">
                <h3 class="font-[600] text-[16px] mx-4 lg:mx-8 mb-2 mt-7">{{ course.name }}</h3>

                <vue-collapsible-panel
                    v-for="subject in course.subjects.filter(x => !x.locked)"
                    :key="subject.id"
                    :expanded="false" 
                    class="study-video-list-collapsible"
                >
                    <template #title>
                        <div class="flex w-full gap-1 items-center mx-4 lg:mx-8">
                            <h1 class="control-label-bold">{{ subject.name }}</h1> <span class="text-[11px] text-black opacity-50"> {{ subject.videos.length }} lectures • {{ computeOverallDuration(subject.videos) }}</span>
                        </div>
                    </template>
                    <template #content>
                        <div class="flex flex-col w-full">
                            <div v-for="video in subject.videos" :key="video.id" class="flex w-full items-center justify-between">
                                
                                <div class="flex gap-2 items-center">
                                    <div v-if="video.progress_percent < 1" class="flex items-center justify-center -ml-3 relative">
                                        <CircleProgress size="10" :percent="video.progress_percent"/>
                                        <div class="absolute play-blue"></div>
                                    </div>

                                    <div v-else class="flex items-center justify-center rounded-full bg-btn-blue w-7 h-7 p-4 cursor-pointer -ml-2">
                                        <div class="play-white"></div>
                                    </div>

                                    <router-link :to="{
                                            name:'video_learning_subject',
                                            params:{
                                                course: course.slug,
                                                subject: subject.slug
                                            },
                                            query:{
                                                subject_uuid: subject.uuid, 
                                                video_uuid: video.uuid
                                            }
                                        }" 
                                        class="font-[400] text-[10px] lg:text-[13px] tracking-[0.1em] text-black hover:text-btn-blue hover:underline"
                                    >
                                        {{ video.title }}
                                    </router-link>
                                </div>
                               
                                <span class="text-[10px] lg:text-[11px] tracking-[0.1em] text-gray-400 group-hover:text-white">{{ moment.utc(video.duration * 1000).format('mm:ss') }}</span>
                            </div>
                        </div>
                    
                    </template>
                </vue-collapsible-panel>
            </div>
        </template>
        
    </div>
</template>

<script setup>
    import CircleProgress from '@/components/common/CircleProgress.vue'
    import Spinner from '@/components/Spinner.vue'
    import { study_video } from '@/enums/restriction-types'
    import { ref, computed, onMounted } from 'vue'
    import { useStore } from 'vuex'
    import moment from 'moment'

    const props = defineProps({
        class: {
            type: String,
            default: null
        },
        user: {
			type: Object,
			default: null
		},
        disabled: {
            type: Boolean
        }
    })

    const store = useStore()

    const wrapper = computed(() => {
        return [
            'flex flex-col bg-white rounded-lg py-4 lg:py-8',
            props.class
        ]
    })

    const user = computed(() => {
        return props.user ? props.user : store.state.global.user
    })

    const courseList = ref(null)

    function checkCourseWithVideo(course){
    
        let skip = false

        course.subjects.forEach((item) => {
            if(skip) return

            if(item.videos.length > 0){
                skip = true
            }  
        })

        return skip
    }

    function computeOverallDuration(videos){
        let durations = []
        let totalDurations = null

        videos.forEach((item) => {
            durations.push(moment.utc(item.duration * 1000).format('hh:mm:ss'))
        })

        totalDurations = durations.slice(1).reduce((prev, cur) => moment.duration(cur).add(prev), moment.duration(durations[0]))

        return moment.utc(totalDurations.asMilliseconds()).format("HH:mm:ss")
    }

    onMounted(async() => {
        courseList.value = []
        user.value.restrictions.find(x => x.id === study_video).categories.forEach(category => {
            category.courses.forEach((item) => {
                item.subjects = item.subjects.filter(x => x.videos.length > 0)
                
                if(checkCourseWithVideo(item) && !item.locked) {
                    courseList.value.push(item)   
                }
            })
        })
    })
</script>

<style scoped>
    .play-white {
        width: 0;
        height: 0;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 8px solid white;
    }

    .play-blue {
        width: 0;
        height: 0;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 8px solid #1F70D2;
    }

    .pause {
        width: 8px;
        height: 10px;
        border-left: 3px solid #1F70D2;
        border-right: 3px solid #1F70D2;
    }
</style>