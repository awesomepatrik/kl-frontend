<template>
    <div v-if="refs.showSpinner" class="content-container flex flex-col justify-center items-center w-full h-[calc(100vh-100px)]">
        <Spinner spinner-color="#1F70D2"/>
    </div>

    <div v-else-if="refs.subject" :class="refs.showSpinner ? 'hidden' : '' " >
        <Breadcrumb :bread-crumb="refs.breadCrumb"/>

        <div class="content-section flex flex-col w-full my-7 bg-white">
            <div class="flex flex-col lg:flex-row w-full justify-between lg:items-center mb-5 gap-3">
                <h2 class="font-[600] text-[20px] text-black">{{refs.breadCrumb.title}}</h2>

                <div class="flex flex-col w-full lg:w-[200px] justify-center gap-1">
                    <span class="control-label">{{refs.subject.name}}</span>
                    <div class="relative bg-green-100 w-full h-2 rounded-lg">
                        <div class="absolute h-2 bg-green-500 rounded-lg" v-bind:style="'width:' + refs.totalProgress * 100 + '%'"></div>
                    </div>
                </div>
            </div>
            
            <div class="flex justify-center items-center w-full lg:h-[500px] bg-black">
                <VideoPlayer 
                    v-if="refs.renderComponent && Object.keys(refs.selectedVideo).length > 0"
                    @onPlay="onPlay"
                    @onPause="onPause"
                    @onEnded="onEnded"
                    @onProgress="onProgress"
                    id="video-player-1"
                    class="w-full xl:w-[888px]"
                    :video = "refs.selectedVideo"
                    :controls="!refs.subject.locked ? true : false"
                />
            </div>
            
            <div class="flex flex-col w-full items-end gap-2 mt-2">
                <div class="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-thumb-up text-btn-blue" width="24" height="24" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" fill="#1F70D2"></path>
                    </svg>
                    <span 
                        class="control-label tracking-[0.1em]"
                        v-if="refs.selectedVideo.likeDislike"
                    >{{refs.selectedVideo.likeDislike?.like_dislike_text}}</span>
                </div>
                <div class="flex gap-2">
                    <button
                        @click="likeDislike(1)"
                        class="flex justify-start"
                        :disabled="refs.disableLikeDislike"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-thumb-up text-btn-blue" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <path 
                                d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                                :fill="(refs.selectedVideo.likeDislike?.is_liked_by_user == 1) ? '#1F70D2' : ''"
                            ></path>
                        </svg>

                        <span class="control-label tracking-[0.1em]">{{(refs.selectedVideo.likeDislike?.is_liked_by_user == 1) ? 'Liked' : 'Like'}}</span>
                    </button>
                    <button
                        @click="likeDislike(0)"
                        class="flex justify-start"
                        :disabled="refs.disableLikeDislike"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-thumb-down text-btn-blue" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <path 
                                d="M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3"
                                :fill="(refs.selectedVideo?.likeDislike?.is_liked_by_user == 0) ? '#1F70D2' : ''"
                            ></path>
                        </svg>
                        <span class="control-label tracking-[0.1em]">{{(refs.selectedVideo.likeDislike?.is_liked_by_user == 0) ? 'Disliked' : 'Dislike'}}</span>
                    </button>
                </div>
            </div>
        </div>

        <div class="flex flex-col w-full item-center gap-2 mt-3">
            <div class="flex w-full justify-start gap-2">
                <svg class="w-5" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 0C3.5888 0 0 3.5888 0 8C0 12.4112 3.5888 16 8 16C12.4112 16 16 12.4112 16 8C16 3.5888 12.4112 0 8 0ZM8 3.28C8.20569 3.28 8.40677 3.34099 8.57779 3.45527C8.74882 3.56955 8.88212 3.73197 8.96083 3.92201C9.03955 4.11204 9.06015 4.32115 9.02002 4.52289C8.97989 4.72463 8.88084 4.90994 8.73539 5.05539C8.58994 5.20084 8.40463 5.29989 8.20289 5.34002C8.00115 5.38015 7.79204 5.35955 7.60201 5.28083C7.41197 5.20212 7.24955 5.06882 7.13527 4.89779C7.02099 4.72677 6.96 4.52569 6.96 4.32C6.96 4.04417 7.06957 3.77965 7.26461 3.58461C7.45965 3.38957 7.72417 3.28 8 3.28ZM9.92 12.32H6.4C6.23026 12.32 6.06747 12.2526 5.94745 12.1325C5.82743 12.0125 5.76 11.8497 5.76 11.68C5.76 11.5103 5.82743 11.3475 5.94745 11.2275C6.06747 11.1074 6.23026 11.04 6.4 11.04H7.52V7.52H6.88C6.71026 7.52 6.54747 7.45257 6.42745 7.33255C6.30743 7.21252 6.24 7.04974 6.24 6.88C6.24 6.71026 6.30743 6.54747 6.42745 6.42745C6.54747 6.30743 6.71026 6.24 6.88 6.24H8.16C8.32974 6.24 8.49253 6.30743 8.61255 6.42745C8.73257 6.54747 8.8 6.71026 8.8 6.88V11.04H9.92C10.0897 11.04 10.2525 11.1074 10.3725 11.2275C10.4926 11.3475 10.56 11.5103 10.56 11.68C10.56 11.8497 10.4926 12.0125 10.3725 12.1325C10.2525 12.2526 10.0897 12.32 9.92 12.32Z" fill="#1F70D2"/>
                </svg>
                <span class="control-label tracking-[0.1em] w-full">動画は1.25倍速での視聴を推奨します。</span>
            </div>
        </div>

        <div class= "flex flex-col lg:flex-row w-full gap-7">
            <div class="content-section flex flex-col lg:w-6/12 bg-white gap-2">
                <h2 class="font-[600] text-[20px] text-black mb-2">{{refs.subject.name}}</h2>
                <span class="control-label text-gray-500 mb-5">{{refs.subject.long_description}}</span>

                <div v-for="video in refs.videoList" :key="video.id" 
                    @click.prevent="selectVideo(video)"
                    class="flex items-center border py-2 px-5 rounded-lg gap-2 cursor-pointer hover:bg-blue-600 group"
                    :class="video.id === refs.selectedVideo.id ? 'border-blue-600 bg-blue-50': 'border-default-border'"
                >
                    <a v-if="refs.subject.locked" @click.stop="showUpgrade" class="cursor-pointer">
                        <img  src="../../assets/lock1.png" alt="Locked" />
                    </a>
                    
                    <div v-else-if="video.progress_percent < 1" class="flex items-center -ml-1 relative">
                        <CircleProgress size="10" :percent="video.progress_percent"/>
                        <div class="absolute top-[16px]" :class="video.isPlaying ? 'pause left-[16px]': 'play-blue left-[17px]'"></div>
                    </div>

                    <div v-else class="flex items-center justify-center rounded-full bg-btn-blue w-7 h-7 p-4 cursor-pointer mr-1">
                        <div class="play-white"></div>
                    </div>
                    
                    <div class="flex flex-col w-full lg:flex-row gap-2 -ml-1 lg:items-center">
                        <div class="flex flex-col justify-center w-full">
                            <h2 class="control-label tracking-[0.1em] text-black group-hover:text-white">{{ video.title }}</h2>
                            <span class="text-[11px] tracking-[0.1em] text-gray-400 group-hover:text-white">{{ moment.utc(video.duration * 1000).format('mm:ss') }}</span>
                        </div>
                    </div>
                    <svg v-if="video.progress_percent >= 1" class width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 6.51047L5.39349 12L15.75 1.48955L14.2632 0L5.39349 8.99995L1.46626 5.01042L0 6.51047Z" fill="#20C98C"/>
                    </svg>
                </div>
            </div>

            <div class="content-section flex flex-col lg:w-6/12 bg-white" id="pdfViewer">
                <h2 class="font-[600] text-[20px] text-black mb-3">テキストブック</h2>
                <div class="w-full overflow-hidden overflow-y-auto">
                    <PDFViewer v-if="refs.renderComponent && refs.pdfFile" :initial-doc="refs.pdfFile"></PDFViewer>
                </div>
                
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, reactive, computed, watch, onMounted, nextTick } from 'vue'
    import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router'
    import { study_video } from '../../enums/restriction-types'
    import Breadcrumb from '@/components/layouts/dashboard/Breadcrumb.vue'
    import CircleProgress from '@/components/common/CircleProgress.vue'
    import Spinner from '@/components/Spinner.vue'
    import PDFViewer from '@/components/common/PDFViewer.vue'
    // import VimeoPlayer from '@/components/common/VimeoPlayer.vue'
    import VideoPlayer from '@/components/common/VideoPlayer.vue'
    import moment from 'moment'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()

    const computedProps = reactive({
        user: computed(() => store.state.global.user)
    })

    const refs = ref({
        course: null,
        subject: null,
        videoList:[],
        selectedVideo:{},
        breadCrumb:{},
        totalProgress:0,
        pdfFile:null,
        renderComponent: true,
        disableLikeDislike: false,
        showSpinner: false
    })

    async function reRenderComponent(){
        refs.value.renderComponent = false
        await nextTick()
        refs.value.renderComponent  = true
    }

    async function selectVideo(video){
        if(refs.value.selectedVideo.url === video.url) return
        refs.value.selectedVideo.isPlaying = false
        refs.value.pdfFile = null
        refs.value.breadCrumb = {
            course: refs.value.course.name,
            subject: refs.value.subject.name,
            title: video.title
        }
        
        refs.value.selectedVideo = video
        
        refs.value.pdfFile = video.media.length > 0 ? video.media[0].original_url : null
        await reRenderComponent()
        window.scrollTo(0,0)
    }

    function onPlay(e){
        refs.value.selectedVideo.isPlaying = true
    }

    function onPause(e){
        refs.value.selectedVideo.isPlaying = false
    }

    function onEnded(e){
        refs.value.selectedVideo.isPlaying = false
    }

    function showUpgrade(){
        store.dispatch('setUpgradePlan', {
            open: true,
            type: 'study video'
        })
    }

    function onProgress(e){
        refs.value.selectedVideo.progress_seconds = e.seconds
        refs.value.selectedVideo.progress_percent = e.percent
    }

    function handleScroll(e){
        const element = document.querySelector('#video-player');
        var position = element.getBoundingClientRect();

        if(position.top < window.innerHeight && position.bottom >= 0){
            //still on screen
        }else{
            //offscreen
        }
    }

    async function getLikesDislikes(selectedVideoUuid){
        await axios.get('/v2/students/' + computedProps.user.uuid + '/videos/' + selectedVideoUuid + '/likes-dislikes').then(async(response) => {
            refs.value.selectedVideo.likeDislike = response.data;
        })
    }

    async function likeDislike(is_like) {
        refs.value.disableLikeDislike = true;
        let likeDislikeForm = {
            is_like: is_like
        }

        await axios.post('/v2/students/' + computedProps.user.uuid + '/videos/' + refs.value.selectedVideo.uuid + '/like-dislike-video', likeDislikeForm).then(async(response) => {
            getLikesDislikes(refs.value.selectedVideo.uuid);
            refs.value.disableLikeDislike = false;
        });
    }

    onMounted(() => {
        const categories = computedProps.user.restrictions.find(x => x.id === study_video).categories

        if(!route.params.course && !route.params.subject) return 

        refs.value.showSpinner = true

        //get course
        categories.forEach((category) => {
            const findCourse = category.courses.find(x => x.slug === route.params.course)
            if(findCourse) refs.value.course = findCourse
        })
        
        if(refs.value.course && refs.value.course.locked){
            router.push({
                name: role.value + '_no_access'
			})
        }

        //get subject
        refs.value.subject = refs.value.course.subjects.find(x => x.uuid === route.query.subject_uuid)
        
        if(refs.value.subject.videos.length > 0){
            let video = null
            refs.value.subject.videos.forEach((item) => { item.isPlaying = false })
            refs.value.videoList = refs.value.subject.videos

            if(route.query.video_uuid)
                video = refs.value.videoList.find(x => x.uuid === route.query.video_uuid)
            else
                video = refs.value.videoList[0]
            
            selectVideo(video)
            getLikesDislikes(video.uuid)
            refs.value.totalProgress = refs.value.subject.overall_progress ? refs.value.subject.overall_progress : 0
            refs.value.pdfFile = refs.value.selectedVideo.media.length > 0 ? refs.value.selectedVideo.media[0].original_url : ''
        }
        refs.value.showSpinner = false
        

        // window.addEventListener('scroll', handleScroll);
    })

    onBeforeRouteLeave(() =>{
        // window.removeEventListener('scroll', handleScroll);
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

    .border-btn-video{
        border: 2px solid rgba(31, 112, 210, 0.2);
    }


</style>