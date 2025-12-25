<template>
	<Teleport to="head">
		<title>{{ route.meta.metaTitle }} | Kredo Learning</title>
	</Teleport>
	
	<div class="min-h-screen bg-white text-black" v-if="isAuthenticated">
		<div class="fixed top-0 h-screen flex w-full items-center justify-center" :class="loader ? 'z-50': '-z-10'">
			<Loader :show="loader"/>
		</div>

		<div class="fixed top-0 flex w-full items-center justify-center" :class="toaster.open ? 'z-50': '-z-10'">
			<Toaster :is-open="toaster.open" :type="toaster.type" :message="toaster.message" :html="toaster.html"/>
		</div>
		<div class="flex bg-gray-100 min-h-screen">
			<Sidebar/>
			<div class="flex flex-col w-full h-full overflow-x-hidden">
				<Navbar/>
				<div class="w-full p-3 lg:p-7 mt-14">
					<RouterView/>
				</div>
				<!--Event Details Float-->
				<EventFooter/>
			</div>

			<template v-if="role === 'student' && !demoEIAccounts.includes(user.email)">
				<MonthlyServiceFeedBackModal/>
				<OverallUserExperienceModal />
				<UpgradePlanModal :open="upgradePlanModal.open" :type="upgradePlanModal.type" @upgradePlan="gotoPlan"/>
			</template>
		</div>
	</div>

	<div class="bg-white text-black" v-else>
		<main>
			<div class="fixed top-0 flex w-full items-center justify-center" :class="toaster.open ? 'z-50': '-z-10'">
				<Toaster :is-open="toaster.open" :type="toaster.type" :message="toaster.message"/>
			</div>
			<RouterView />
		</main>
	</div>

</template>

<script setup>
import $ from 'jquery'
import { useStore } from 'vuex'
import { computed, ref, watch, onMounted } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'

import Sidebar from '@/components/layouts/dashboard/Sidebar.vue'
import Navbar from '@/components/layouts/dashboard/Navbar.vue'
import Toaster from '@/components/common/Toaster.vue'
import Loader from '@/components/Loader.vue'
import EventFooter from '@/components/common/events/EventFooter.vue'
import MonthlyServiceFeedBackModal from '@/components/modals/MonthlyServiceFeedBackModal.vue'
import OverallUserExperienceModal from '@/components/modals/OverallUserExperienceModal.vue'
import UpgradePlanModal from '@/components/modals/UpgradePlanModal.vue'

const store = useStore()
const route = useRoute()
const router = useRouter()
const toaster = computed(() => store.state.global.toaster)
const loader = computed(() => store.state.global.loader)
const role = computed(() => store.state.global.role)
const isAuthenticated = computed(() => store.state.global.isAuthenticated)
const upgradePlan = computed(() => store.state.student.upgradePlan)
const routeName = ref(route.name)
const upgradePlanModal = ref(false)

const user = computed(() => store.state.global.user)

const demoEIAccounts = [
  'demo-english-innovations@mail.com'
]

function gotoPlan(){
	store.dispatch('setUpgradePlan', {
		open: false,
		type: null
	})
	router.push({name: 'student_upgrade_plan'})
}

watch(()=> toaster.value.open, (newVal, oldVal) => {
	if(newVal){
		setTimeout(() =>{
			store.dispatch('showToaster',{open:false,type:'', message:''})
		},5000);
	}
})

watch(() => route.name, (newVal, oldVal) => {
	routeName.value = newVal
})

watch(() => upgradePlan.value, (newVal, oldVal) => {
	upgradePlanModal.value = newVal
})

onMounted(async() => {
	await store.dispatch('sideBarReady', false)
	
	if(role.value === 'student'){
		await store.dispatch('getUser')	
	}

	if(role.value === 'teacher'){
		await store.dispatch('getCoursesByRestriction', 'online+lesson')
	}

	await store.dispatch('sideBarReady', true)
	
})

var time = new Date().getTime();
$(document.body).bind("mousemove keypress", function(e) {
	time = new Date().getTime();
});

function refresh() {
	// check if user exists
	if(user.value !== null) {
		// check if user is teacher
		if(user.value.user_roles[0] == 'teacher') {
			if(new Date().getTime() - time >= 300000) 
				window.location.reload(true);
			else 
				setTimeout(refresh, 10000);
		}
	}
}

setTimeout(refresh, 10000);
</script>