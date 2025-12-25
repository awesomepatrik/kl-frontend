<template>
   <Links :links="links"/>
</template>

<script setup>
    import { ref, onMounted, computed} from 'vue'
    import { useStore } from 'vuex'
    import { hasFeature } from '../../../../helpers/feature-flag'
    import Links from '@/components/layouts/dashboard/links/Links.vue'

    const store = useStore()
    const role = computed(() => store.state.global.role)
    const links = ref()

    onMounted(() =>{
        links.value = [
            {
                name:'Home',
                route_name: role.value +  '_home',
                icon:'home',
                selected: false
            },
            {
                name:'Teacher',
                route_name: '',
                icon:'admin-teacher-icon',
                collapse:false,
                selected: false,
                sub_links:[
                    {
                        name:'Schedule Management',
                        route_name: role.value + '_teacher_schedule',
                        selected: false
                    },
                    {
                        name:'Teacher Management',
                        route_name: role.value + '_teacher_management',
                        selected: false
                    },
                    {
                        name:'Teacher Invitation',
                        route_name: role.value +'_teacher_invitation',
                        selected: false
                    },
                ]
            },
            {
                name:'Student',
                route_name: '',
                icon:'admin-student-icon',
                collapse:false,
                selected:false,
                sub_links:[
                    {
                        name:'Student Management',
                        route_name: role.value + '_student_management',
                        selected: false
                    },
                    {
                        name:'Student Invitation',
                        route_name: role.value + '_student_invitation',
                        selected: false
                    },
                ]
            },
            {
                name:'Online Lesson',
                route_name: '',
                icon: 'lesson-icon',
                collapse: false,
                selected: false,
                sub_links:[
                    {
                        name:'Online Camp Restrictions',
                        route_name: role.value + '_online_camp_restrictions',
                        selected:false
                    },
                    {
                        name:'Online Cancelled Lessons',
                        route_name: role.value + '_online_cancelled_lessons',
                        selected:false
                    }
                ]
            },
            {
                name:'Invites',
                route_name: role.value + '_invitations',
                icon: 'admin-invites-icon',
                selected: false,
            },
            {
                name:'Events',
                route_name: role.value + '_events',
                icon:'events',
                selected: false,
            },
            {
                name:'Account Restrictions',
                route_name: role.value + '_account_restrictions',
                icon:'admin-student-icon',
                selected: false,
            },
            {
                name:'Announcements',
                route_name: role.value + '_announcements',
                icon: 'admin-announcement-icon',
                selected: false,
            },
            {
                name: 'Lesson History',
                route_name: role.value + '_lesson_history',
                icon: 'lesson-icon',
                selected: false,
            },
            {
                name: 'Topics',
                route_name: role.value + '_lesson_feedback_topics',
                icon: 'lesson-icon',
                selected: false,
            },
            {
                name: 'Holidays',
                route_name: role.value + '_holidays',
                icon: 'lesson-icon',
                selected: false
            },
            {                
                name: 'Student Survey',
                route_name: role.value + '_student_survey',
                icon: 'lesson-icon',
                selected: false,
            }
        ]
    })
</script>