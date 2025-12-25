<template>
    
    <Links :links="links" />

    <div class="flex flex-col w-full h-full items-center justify-center ">        
        <Links :links="links2"/>
        <div class="flex w-full px-6 mb-5">
            <ButtonInnerBlue :to="'add_course'" add-class="w-full h-[40px] font-normal">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="20" height="20" rx="4" fill="white"/>
                    <line x1="10" y1="5" x2="10" y2="15" stroke="#1F70D2" stroke-width="2"/>
                    <line x1="15" y1="10" x2="5" y2="10" stroke="#1F70D2" stroke-width="2"/>
                </svg>
                <span class="text-sm ml-1">Add Course</span>
            </ButtonInnerBlue>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted, computed, watch} from 'vue'
    import { useStore } from 'vuex'
    import { useRoute, onBeforeRouteUpdate, onBeforeRouteLeave } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Links from '@/components/layouts/dashboard/links/Links.vue'

    const store = useStore()
    const route = useRoute()
    const role = computed(() => store.state.global.role)
    const isSidebarReady = computed(() => store.state.global.isSidebarReady)
    const courses = computed(() => store.state.global.courses)
    const links = ref([])
    const links2 = ref([])

    function renderLinks(){
     
        links.value = [
            {
                name:'Home',
                route_name: role.value +  '_home',
                selected: false,
                icon:'home',
            },
            {
                name:'Online Course',
                route_name: role.value +'_online_course',
                icon:'lesson-icon',
                selected: false,
                collapse: false,
                sub_links: courses.value.map((item) =>{
                    return {
                        name: item.name,
                        route_name: role.value +  '_online_course',
                        selected: false ,
                        params: {slug: item.slug}
                    }
                })
            },
            {
                name: 'Mentoring',
                route_name: role.value +  '_mentoring',
                icon:'mentoring',
                selected: false
            },
            {
                name: 'Skill Level Management',
                route_name: role.value +  '_skill_management',
                icon:'skill-management',
                selected: false
            },
            {
                name: 'Lesson History',
                route_name: role.value + '_lesson_history',
                icon: 'lesson-icon',
                selected: false,
            }
        ]

        links2.value = [
            {
                name: 'Online Study Abroad',
                icon:'lesson-icon',
                selected: false,
                collapse: false,
                sub_links: [
                    {
                        name: 'Courses',
                        route_name: role.value + '_courses',
                        selected: false
                    },
                    {
                        name: 'Review Video Upload',
                        route_name: 'lesson_abroad_videos',
                        selected: false
                    }
                ]
            }
        ]
    }

    watch(() => isSidebarReady.value, (newVal, oldVal) => {
        if(newVal) renderLinks()
    })
</script>