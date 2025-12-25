import Dashboard from '@/views/Dashboard.vue'
import Home from '@/views/admin/Home.vue'
import Notifications from '@/views/admin/Notifications.vue'
import TeacherInvitation from '@/views/admin/TeacherInvitation.vue'
import StudentInvitation from '@/views/admin/StudentInvitation.vue'
import TeacherSchedule from '@/views/admin/TeacherSchedule.vue'
import StudentManagement from '@/views/admin/StudentManagement.vue'
import TeacherManagement from '@/views/admin/TeacherManagement.vue'
import OnlineCampRestrictions from '@/views/admin/OnlineCampRestrictions.vue'
import Invitations from '@/views/admin/Invitations.vue'
import Transactions from '@/components/common/points/Transactions.vue'
import EventCardList from '@/components/common/events/EventCardList.vue'
import EventListView from '@/components/common/events/EventListView.vue'
import EventDetails from '@/components/common/events/EventDetails.vue'
import EventAddEdit from '@/components/common/events/EventAddEdit.vue'
import AccountRestrictions from '@/views/admin/AccountRestrictions.vue'
import Announcements from '@/views/admin/Announcements.vue'
import AdminLessonHistory from '@/views/admin/AdminLessonHistory.vue'
import AdminLessonFeedback from '@/views/admin/AdminLessonFeedback.vue'
import AdminLessonFeedbackTopics from '@/views/admin/AdminLessonFeedbackTopics.vue'
import OnlineCancelledLessons from '@/views/admin/OnlineCancelledLessons.vue'
import Holidays from '@/views/admin/Holidays.vue'
import StudentSurvey from '@/views/admin/StudentSurvey.vue'

const routes = [
    {
        path: '/admin',
        name: 'admin_dashboard',
        component: Dashboard,
        meta: {
            authRequired: true,
            role: 'admin'
        },
        children: [
            {
                path: '',
                name: 'admin_home',
                component: Home,
                meta: {
                    metaTitle: 'Home'
                }
            }, {
                path: 'notifications',
                name: 'admin_notifications',
                component: Notifications,
                meta: {
                    metaTitle: 'Notifications'
                }
            }, {
                path: 'teacher-invitation',
                name: 'admin_teacher_invitation',
                component: TeacherInvitation,
                meta: {
                    metaTitle: 'Teacher Invitation'
                }
            },{
                path: 'student-invitation',
                name: 'admin_student_invitation',
                component: StudentInvitation,
                meta: {
                    metaTitle: 'Student Invitation'
                }
            },{
                path: 'teacher-schedule',
                name: 'admin_teacher_schedule',
                component: TeacherSchedule,
                meta: {
                    metaTitle: 'Teacher Schedule'
                }
            },{
                path: 'student-management',
                name: 'admin_student_management',
                component: StudentManagement,
                meta: {
                    metaTitle: 'Student Management'
                }
            },{
                path: 'teacher-management',
                name: 'admin_teacher_management',
                component: TeacherManagement,
                meta: {
                    metaTitle: 'Teacher Management'
                }
            },{
                path: 'online-camp-restrictions',
                name: 'admin_online_camp_restrictions',
                component: OnlineCampRestrictions,
                meta: {
                    metaTitle: 'Online Camp Account Restrictions'
                }
            },{
                path: 'invitations',
                name: 'admin_invitations',
                component: Invitations,
                meta: {
                    metaTitle: 'Invitations'
                }
            },{
                path: 'transactions/:user_id',
                name: 'admin_transactions',
                component: Transactions,
                meta: {
                    metaTitle: 'Transactions'
                }
            },{
                path: 'events-old',
                component: EventCardList,
                name:'admin_events2',
                meta: {
                    metaTitle: 'Events'
                }
            },{
                path: 'events',
                component: EventListView,
                name:'admin_events',
                meta: {
                    metaTitle: 'Events'
                }
            },{
                path: 'event-details/:uuid',
                component: EventDetails,
                name:'admin_event_details',
                meta: {
                    metaTitle: 'Event Details'
                }
            },{
                path: 'add-event',
                component: EventAddEdit,
                name:'admin_add_event',
                meta: {
                    metaTitle: 'Add Event'
                }
            },{
                path: 'edit-event/:uuid',
                component: EventAddEdit,
                name:'admin_edit_event',
                meta: {
                    metaTitle: 'Edit Event'
                }
            },{
                path: 'account-restrictions',
                component: AccountRestrictions,
                name:'admin_account_restrictions',
                meta: {
                    metaTitle: 'Account Restrictions'
                }
            },{
                path: 'announcements',
                component: Announcements,
                name:'admin_announcements',
                meta: {
                    metaTitle: 'Announcements'
                }
            },{
                path: 'lesson-history',
                component: AdminLessonHistory,
                name:'admin_lesson_history',
                meta: {
                    metaTitle: 'Lesson History'
                }
            },{
                path: 'lesson-feedback/:uuid',
                component: AdminLessonFeedback,
                name:'admin_lesson_feedback',
                meta: {
                    metaTitle: 'Lesson Feedback Log'
                }
            },{
                path: 'lesson-feedback-topics',
                component: AdminLessonFeedbackTopics,
                name:'admin_lesson_feedback_topics',
                meta: {
                    metaTitle: 'Topic Management'
                }
            },{
                path: 'online-cancelled-lessons',
                name: 'admin_online_cancelled_lessons',
                component: OnlineCancelledLessons,
                meta: {
                    metaTitle: 'Online Cancelled Lessons'
                }
            },{
                path: 'holidays',
                name: 'admin_holidays',
                component: Holidays,
                meta: {
                    metaTitle: 'Holidays'
                }
            },{
                path: 'student-survey',
                component: StudentSurvey,
                name:'admin_student_survey',
                meta: {
                    metaTitle: 'Student Survey'
                }                
            }
        ]
    }
]

export default routes