import Dashboard from '@/views/Dashboard.vue'
import Home from '@/views/teacher/Home.vue'
import AddTeacher from '@/views/teacher/AddTeacher.vue'
import AddCourse from '@/views/teacher/AddCourse.vue'
import Notifications from '@/views/teacher/Notifications.vue'
import LessonAbroadVideos from '@/views/teacher/LessonAbroadVideos.vue'
import AccountSettings from '@/views/teacher/AccountSettings.vue'
import Reservations from '@/components/for-teachers/Reservations.vue'
import Schedule from '@/components/for-teachers/Schedule.vue'
import Courses from '@/views/teacher/Courses.vue'
import AddEditCourse from '@/views/teacher/AddEditCourse.vue'
import Help from '@/views/teacher/Help.vue'
import LessonAbroadVideoDetails from '@/views/teacher/LessonAbroadVideoDetails.vue'
import Mentoring from '@/views/teacher/Mentoring.vue'
import SkillManagement from '@/views/teacher/SkillManagement.vue'
import MyPage from '@/views/student/MyPage.vue'
import TeacherLessonHistory from '@/views/teacher/TeacherLessonHistory.vue'
import TeacherLessonFeedback from '@/views/teacher/TeacherLessonFeedback.vue'

const routes = [
    {
        path: '/teacher',
        name: 'teacher_dashboard',
        component: Dashboard,
        meta: {
            authRequired: true,
            role: 'teacher'
        },
        children: [
            {
                path: '',
                name: 'teacher_home',
                component: Home,
                meta: {
                    metaTitle: 'Home'
                }
            }, {
                path: 'add-teacher',
                name: 'add_teacher',
                component: AddTeacher,
                meta: {
                    metaTitle: 'Add Teacher'
                }
            }, {
                path: 'add-course',
                name: 'add_course',
                component: AddCourse,
                meta: {
                    metaTitle: 'Add Course'
                }
            }, {
                path: 'notifications',
                name: 'teacher_notifications',
                component: Notifications,
                meta: {
                    metaTitle: 'Notifications'
                }
            }, {
                path: 'reservations',
                name: 'teacher_reservations',
                component: Reservations,
                meta: {
                    metaTitle: 'Reservations',
                    authRequired: true
                }
            },
            {
                path: 'lesson-abroad-videos',
                name: 'lesson_abroad_videos',
                component: LessonAbroadVideos,
                meta: {
                    metaTitle: 'Online Study Abroad Videos',
                    authRequired: true
                }
            },
            {
                path: 'lesson-abroad-video-details',
                name: 'lesson_abroad_video_details',
                component: LessonAbroadVideoDetails,
                meta: {
                    metaTitle: 'Create Online Study Abroad Video',
                    authRequired: true
                }
            },
            {
                path: 'lesson-abroad-video-details/:uuid',
                name: 'lesson_abroad_video_details_edit',
                component: LessonAbroadVideoDetails,
                meta: {
                    metaTitle: 'Edit Online Study Abroad Video',
                    authRequired: true
                }
            },
            {
                path: 'account-settings',
                name: 'teacher_account_settings',
                component: AccountSettings,
                meta: {
                    metaTitle: 'Account Settings',
                    authRequired: true
                }
            },
            {
                path: 'schedule',
                name: 'teacher_schedule',
                component: Schedule,
                meta: {
                    metaTitle: 'Schedule',
                    authRequired: true
                }
            },
            {
                path: '/online-course/:slug',
                component: Home,
                name: 'teacher_online_course',
                meta: {
                    metaTitle: 'Home'
                }
            },
            {
                path: 'courses',
                name: 'teacher_courses',
                component: Courses,
                meta: {
                    metaTitle: 'Course',
                    authRequired: true
                }
            },
            {
                path: 'create-course',
                name: 'teacher_create_course',
                component: AddEditCourse,
                meta: {
                    metaTitle: 'Edit Course',
                    authRequired: true
                },
            },
            {
                path: 'edit-course/:id',
                name: 'teacher_edit_course',
                component: AddEditCourse,
                meta: {
                    metaTitle: 'Edit Course',
                    authRequired: true
                }
               
            },
            {
                path: 'help',
                name: 'teacher_help',
                component: Help,
                meta: {
                    metaTitle: 'Course',
                    authRequired: true
                }
            },
            {
                path: 'mentoring',
                name: 'teacher_mentoring',
                component: Mentoring,
                meta: {
                    metaTitle: 'Mentoring',
                    authRequired: true
                }
            },
            {
                path: 'skill-management',
                name: 'teacher_skill_management',
                component: SkillManagement,
                meta: {
                    metaTitle: 'Skill Level Management',
                    authRequired: true
                }
            }, 
            {
                path: 'my-page/:uuid',
                name: 'teacher_my_page',
                component: MyPage,
                props: true,
                meta: {
                    metaTitle: 'My Page'
                }
            },
            {
                path: 'lesson-history',
                component: TeacherLessonHistory,
                name:'teacher_lesson_history',
                meta: {
                    metaTitle: 'Lesson History'
                }
            },
            {
                path: 'lesson-feedback/:uuid',
                component: TeacherLessonFeedback,
                name:'teacher_lesson_feedback',
                meta: {
                    metaTitle: 'Lesson Feedback Log'
                }
            }

        ]
    }
]

// function courseCheck({to,next}={}){
//     let {id} = to.params;
//     (new Teacher).isCourseExist(id).then((result)=>{ 
//         if(!!result){
//             next();
//         }else{ console.log(next)
//             next({name:'teacher_courses'})
//             return true
//         }
       
//     });
     
// }
export default routes