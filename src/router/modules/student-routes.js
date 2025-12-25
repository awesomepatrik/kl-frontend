// Students
import Dashboard from '@/views/Dashboard.vue'
import Home from '@/views/student/Home.vue'
import MyPage from '@/views/student/MyPage.vue'
import Test from '@/views/student/Test.vue'
import TestResult from '@/views/student/TestResult.vue'
import OnlineVideoCourse from '@/views/student/OnlineVideoCourse.vue'
import OnlineVideoCourse2 from '@/views/student/OnlineVideoCourse2.vue'
import OnlineVideoCourse3 from '@/views/student/OnlineVideoCourse3.vue'
import ReservedLesson from '@/views/student/ReservedLesson.vue'
import CoursePage from '@/views/student/CoursePage.vue'
import Notifications from '@/views/student/Notifications.vue'
import HowToStudy from '@/views/student/HowToStudy.vue'
import LessonReservation from '@/views/student/LessonReservation.vue'
import LessonReview from '@/views/student/LessonReview.vue'
import LessonReviewDetails from '@/views/student/LessonReviewDetails.vue'
import BuyLessonPoints from '@/views/student/BuyLessonPoints.vue'
import HelpPage from '@/views/student/HelpPage.vue'
import AccountSettings from '@/views/student/AccountSettings.vue'
import VideoLearningCourse from '@/views/student/VideoLearningCourse.vue'
import EventCardList from '@/components/common/events/EventCardList.vue'
import EventListView from '@/components/common/events/EventListView.vue'
import EventDetails from '@/components/common/events/EventDetails.vue'
import CurriculumList from '@/views/student/CurriculumList.vue'
import CurriculumLessonList from '@/views/student/CurriculumLessonList.vue'
import MentoringReservation from '@/views/student/MentoringReservation.vue'
import MentoringManagement from '@/views/student/MentoringManagement.vue'
import Transactions from '@/components/common/points/Transactions.vue'
import UpgradePlan from '@/views/student/UpgradePlan.vue'
import UpgradePlanSummary from '@/views/student/UpgradePlanSummary.vue'
import AccessDenied from '@/views/AccessDenied.vue'
import ThankYou from '@/views/student/ThankYou.vue'
import StudentFeedback from '@/views/student/StudentFeedback.vue'

const routes = [
    {
        path: '/',
        name: 'student_dashboard',
        component: Dashboard,
        meta: {
            authRequired: true,
            role: 'student'
        },
        children: [
            {
                path: 'no-access',
                name: 'student_no_access',
                component: AccessDenied,
                meta: {
                    metaTitle: 'Access Denied'
                }
            },{
                path: '',
                name: 'student_home',
                component: Home,
                meta: {
                    metaTitle: 'Home'
                }
            }, {
                path: 'notifications',
                name: 'student_notifications',
                component: Notifications,
                meta: {
                    metaTitle: 'Notifications'
                }
            }, {
                path: 'my-page',
                name: 'my_page',
                component: MyPage,
                meta: {
                    metaTitle: 'My Page'
                }
            }, {
                path: 'test',
                name: 'test',
                component: Test,
                meta: {
                    metaTitle: 'Test'
                }
            }, {
                path: 'test-result',
                name: 'test_result',
                component: TestResult,
                meta: {
                    metaTitle: 'Test Result'
                }
            }, {
                path: 'online-video-course',
                name: 'online_video_course',
                component: OnlineVideoCourse,
                meta: {
                    metaTitle: 'Online Video Course'
                }
            }, {
                path: 'online-video-course-2',
                name: 'online_video_course_2',
                component: OnlineVideoCourse2,
                meta: {
                    metaTitle: 'Online Video Course 2'
                }
            }, {
                path: 'online-video-course-3',
                name: 'online_video_course_3',
                component: OnlineVideoCourse3,
                meta: {
                    metaTitle: 'Online Video Course 3'
                }
            }, {
                path: 'reserved-lesson',
                name: 'reserved_lesson',
                component: ReservedLesson,
                meta: {
                    metaTitle: 'Scheduled Lesson',
                    parent:'online_lesson',
                    restriction: 'online lesson'
                }
            }, {
                path: 'how-to-study',
                name: 'how_to_study',
                component: HowToStudy,
                meta: {
                    metaTitle: 'How to Study'
                }
            }, {
                path: 'course-page',
                name: 'course_page',
                component: CoursePage,
                meta: {
                    metaTitle: 'Course Page'
                }
            }, {
                path: 'lesson-reservation',
                name: 'lesson_reservation',
                component: LessonReservation,
                meta: {
                    metaTitle: 'Lesson Reservation',
                    parent:'online_lesson',
                    restriction: 'online lesson'
                }
            },{
                path: 'lesson-review',
                name: 'lesson_review',
                component: LessonReview,
                meta: {
                    metaTitle: 'Lessons Review',
                    parent:'online_lesson',
                    restriction: 'online lesson'
                }
            },{
                path: 'lesson-review/:uuid',
                name: 'lesson_review_details',
                component: LessonReviewDetails,
                meta: {
                    metaTitle: 'Lessons Review Details',
                    parent:'online_lesson',
                }
            }, {
                path: 'buy-lesson-points',
                name: 'buy_lesson_points',
                component: BuyLessonPoints,
                meta: {
                    metaTitle: 'Buy Lesson Points',
                    parent:'online_lesson',
                    restriction: 'buy points'
                }
            }, {
                path: 'help',
                name: 'student_help',
                component: HelpPage,
                meta: {
                    metaTitle: 'Help'
                }
            }, {
                path: 'account-settings',
                name: 'student_account_settings',
                component: AccountSettings,
                meta: {
                    metaTitle: 'Account Settings'
                }
            },{
                path: '/video-learning/:course',
                component: VideoLearningCourse,
                name:'video_learning',
                meta: {
                    metaTitle: 'Video Learning'
                }
            },{
                path: '/video-learning/:course/:subject',
                component: OnlineVideoCourse,
                name:'video_learning_subject',
                meta: {
                    metaTitle: 'Online Video Course'
                }
            },{
                path: 'events',
                component: EventListView ,
                name:'student_events',
                meta: {
                    metaTitle: 'Events'
                }
            },{
                path: 'events-old',
                component: EventCardList,
                name:'student_events2',
                meta: {
                    metaTitle: 'Events'
                }
            },{
                path: 'event-details/:uuid',
                component: EventDetails,
                name:'student_event_details',
                meta: {
                    metaTitle: 'Event Details'
                }
            },{
                path: '/curriculum-list/:option',
                component: CurriculumList,
                name:'curriculum_list',
                meta: {
                    metaTitle: 'Curriculum List'
                }
            },{
                path: '/curriculum-list/:option/lessons/:lesson_id',
                component: CurriculumLessonList,
                name:'curriculum_lesson_list',
                meta: {
                    metaTitle: 'Curriculum Lesson List'
                }
            },{
                path: 'mentoring-reservation',
                name: 'mentoring_reservation',
                component: MentoringReservation,
                meta: {
                    metaTitle: 'Mentoring Reservation',
                    parent:'mentoring',
                    restriction: 'mentoring'
                }
            }, {
                path: 'mentoring-management',
                name: 'mentoring_management',
                component: MentoringManagement ,
                meta: {
                    metaTitle: 'Mentoring Management',
                    parent:'mentoring',
                    restriction: 'mentoring'
                }                 
            },{
                path: 'point-history',
                component: Transactions,
                name:'student_point_history',
                meta: {
                    metaTitle: 'Points History',
                    parent:'point_management',
                    restriction: 'buy points'                    
                }
            },{
                path: 'upgrade-plan',
                component: UpgradePlan,
                name:'student_upgrade_plan',
                meta: {
                    metaTitle: 'Upgrade Plan'
                }
            },{
                path: 'upgrade-plan-summary',
                component: UpgradePlanSummary,
                name:'student_upgrade_plan_summary',
                meta: {
                    metaTitle: 'Upgrade Plan'
                }
            },{
                path: 'thank-you',
                component: ThankYou,
                name:'student_thank_you',
                meta: {
                    metaTitle: 'Thank You'
                }                               
            },{
                path: 'upgrade-plan/thanks',
                component: ThankYou,
                name:'student_upgrade_thank_you',
                meta: {
                    metaTitle: 'Thank You'
                }                               
            }, {
                path: 'feedback',
                name: 'student_feedback',
                component: StudentFeedback,
                meta: {
                    metaTitle: 'Feedback'
                }                 
            }
            
        ]
    }
]

export default routes