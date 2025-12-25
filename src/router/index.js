import { createRouter, createWebHistory } from 'vue-router'
import authRoutes from './modules/auth-routes'
import studentRoutes from './modules/student-routes'
import teacherRoutes from './modules/teacher-routes'
import adminRoutes from './modules/admin-routes'
import store from '../store'
import { ref, computed } from 'vue'

var allRoutes = []
allRoutes = allRoutes.concat(authRoutes, studentRoutes, teacherRoutes, adminRoutes)

const user = computed(() => store.state.global.user)
const demoEI = ref({
	'email' : [
		'demo-english-innovations@mail.com'
	],
	'restrictedPages' : [
		'my_page',
		'lesson_review',
		'student_help',
	]
})

const router = createRouter({
	history: createWebHistory(),
	routes: allRoutes,
	scrollBehavior(to, from, savedPosition) {
		return { left: 0, top: 0 }
	},
})

// For DemoEI
router.beforeEach((to, from, next) => {
	const userEmail = !!user.value ? user.value.email : null;
	const isAuthenticatedAsDemoEi = demoEI.value.email.includes(userEmail);

	// If trying to access a restricted route and authenticated as demoEI, redirect to home page
	if (demoEI.value.restrictedPages.includes(to.name) && isAuthenticatedAsDemoEi) {
		next('/no-access'); // Redirect to no access page
	} else {
		next(); // Continue with the navigation
	}
})

export default router