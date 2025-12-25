<template>
    <Links :links="links"/>
</template>

<script setup>
    import { ref, computed, watch} from 'vue'
    import { useStore } from 'vuex'
    import { hasFeature } from '../../../../helpers/feature-flag'
    import { study_video, curriculum } from '@/enums/restriction-types'
    import Links from '@/components/layouts/dashboard/links/Links.vue'
    
    const store = useStore()
    const role = computed(() => store.state.global.role)
    const user = computed(() => store.state.global.user)
    const isSubscriptionBased = computed(() => store.state.global.user?.account_type.is_subscription_based)
    const isSidebarReady = computed(() => store.state.global.isSidebarReady)
    const studyVideoCategories = computed(() => {
        if( store.state.global.user.restrictions.find(x => x.id === study_video))
            return store.state.global.user.restrictions.find(x => x.id === study_video).categories
        else
            return null
    })
    const curriculumCategories = computed(() => {
        if( store.state.global.user.restrictions.find(x => x.id === curriculum))
            return store.state.global.user.restrictions.find(x => x.id === curriculum).categories
        else
            return null
    })
    const links = ref([])
    const demoEIAccounts = [
        'demo-english-innovations@mail.com'
    ]
    const shouldShowReviewVideosPage = computed(() => {
        if (store.state.global.user.account_type.name === 'Community') {
            // only show it to Community users coming from KOC
            return !!store.state.global.user.invitation;
        }

        return true;
    })

    async function renderLinks(){
        if(demoEIAccounts.includes(user.value.email)){
            links.value = [
                {
                    name:'Home',
                    route_name: role.value +  '_home',
                    icon:'home',
                    selected: false
                },
            ]

            if(studyVideoCategories.value){
                links.value = [
                    ...links.value.slice(0, 3),
                        {
                            name:'Class Room',
                            route_name: 'video_learning',
                            icon:'video-learning',
                            selected: false,
                            collapse: false,
                            sub_links: studyVideoCategories.value.map((item) =>{
                                return {
                                    name: item.name,
                                    route_name: 'video_learning',
                                    collapse: false,
                                    selected:false,
                                    locked: item.locked,
                                    sub_links : item.courses
                                        .filter(x => checkCourseWithVideo(x) === true)
                                        .sort((a, b) => {
                                            if(a.locked < b.locked) return -1
                                            if(a.locked > b.locked) return 1
                                        })
                                        .map((course) => {
                                            return {
                                                name: course.name,
                                                route_name: 'video_learning',
                                                selected:false,
                                                params: {course: course.slug},
                                                locked: course.locked
                                            }
                                        })
                                }
                            }).filter(item => ["TOEFL","IELTS"].includes(item.name)),
                        },
                    ...links.value.slice(3)
                ]
            }
        }else{
            links.value = [
                {
                    name:'ホーム',
                    route_name: role.value +  '_home',
                    icon:'home',
                    selected: false
                },
            ];

            if((!import.meta.env.PROD || hasFeature('STUDENT_MY_PAGE'))){
                links.value.push({
                    name:'マイページ',
                    route_name: 'my_page',
                    icon:'my-page',
                    selected: false
                })
            }

            links.value.push(
                {
                    name:'メンタリング',
                    route_name: 'mentoring',
                    icon:'mentoring',
                    collapse: false,
                    selected: false,
                    sub_links: [
                        {
                            name:'メンタリング予約',
                            route_name: 'mentoring_reservation',
                            selected: false
                        },
                        {
                            name:'メンタリング管理',
                            route_name: 'mentoring_management',
                            selected: false
                        }
                    ]                
                },          
                {
                    name: getOnlineLessonLabel(),
                    route_name: 'online_lesson',
                    icon:'lesson-icon',
                    collapse:false,
                    selected: false,
                    sub_links: [
                        {
                            name: getLessonReservationLabel(),
                            route_name: 'lesson_reservation',
                            selected:false
                        },
                        {
                            name: getReservedLessonLabel(),
                            route_name: 'reserved_lesson',
                            selected:false
                        },
                        ...(shouldShowReviewVideosPage.value ? [{
                            name: '復習動画',
                            route_name: 'lesson_review',
                            selected: false
                        }] : [])
                    ]
                },
                {
                    name: 'ポイント管理',
                    route_name: 'point_management',
                    icon: 'lesson-icon',
                    collapse: false,
                    selected: false,
                    sub_links: [
                        {
                            name: 'ポイント購入',
                            route_name: 'buy_lesson_points',
                            selected:false
                        },
                        {
                            name: 'ポイント履歴',
                            route_name: role.value + '_point_history',
                            selected: false
                        }
                    ]
                }
            )
            

            if((!import.meta.env.PROD || hasFeature('COMMUNITY_EVENTS')) && user.value.account_type.name !== 'Community') {
                links.value.push({
                    name:'コミュニティイベント',
                    route_name: role.value + '_events',
                    icon:'events',
                    selected: false
                })
            }

            if((!import.meta.env.PROD || hasFeature('CURRICULUM'))) {
                if(curriculumCategories.value){
                    links.value.push({
                        name:'カリキュラム',
                        route_name: '',
                        icon:'curriculum-icon',
                        collapse:false,
                        selected: false,
                        sub_links: curriculumCategories.value.map((item) => {
                            return {
                                name: item.name,
                                route_name: 'curriculum_list',
                                params: {
                                    option: item.name
                                },
                                selected: false,
                                locked: item.locked
                            }
                        })
                    })
                }
            }        
            
            if(studyVideoCategories.value){
                links.value = [
                    ...links.value.slice(0, 3),
                        {
                            name:'動画学習',
                            route_name: 'video_learning',
                            icon:'video-learning',
                            selected: false,
                            collapse: false,
                            sub_links: studyVideoCategories.value.map((item) =>{
                                return {
                                    name: item.name,
                                    route_name: 'video_learning',
                                    collapse: false,
                                    selected:false,
                                    locked: item.locked,
                                    sub_links : item.courses
                                        .filter(x => checkCourseWithVideo(x) === true)
                                        .sort((a, b) => {
                                            if(a.locked < b.locked) return -1
                                            if(a.locked > b.locked) return 1
                                        })
                                        .map((course) => {
                                            return {
                                                name: course.name,
                                                route_name: 'video_learning',
                                                selected:false,
                                                params: {course: course.slug},
                                                locked: course.locked
                                            }
                                        })
                                }
                            }),
                        },
                    ...links.value.slice(3)
                ]
            }
        }
    }  
    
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

    function getOnlineLessonLabel(){
        if(user.value.account_type.name === 'Community'){
            return 'オンラインレッスン'
        }else if (isSubscriptionBased.value){
            return 'アウトプットアクティビティ'
        }else{
            return 'オンラインレッスン'
        }
    }

    function getLessonReservationLabel(){
        if(user.value.account_type.name === 'Community'){
            return 'レッスン予約'
        }else if (isSubscriptionBased.value){
            return 'ウトプットアクティビティ予約'
        }else{
            return 'レッスン予約'
        }
    }

    function getReservedLessonLabel(){
        if(user.value.account_type.name === 'Community'){
            return 'レッスン管理'
        }else if (isSubscriptionBased.value){
            return 'アウトプットアクティビティ管理'
        }else{
            return 'レッスン管理'
        }
    }

    watch(() => isSidebarReady.value, (newVal, oldVal) => {
        if(newVal) renderLinks()
    })
</script>