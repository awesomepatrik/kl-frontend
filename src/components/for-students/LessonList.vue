<template>
	<div class="content-section w-full bg-white ">
		<div v-if="demoEIAccounts.includes(computedProps.user.email)" class="flex flex-col lg:flex-row lg:justify-between w-full gap-4">
			<h2 class="header-title text-black">Schedule</h2>
		</div>
		<div v-else class="flex flex-col lg:flex-row lg:justify-between w-full gap-4">
			<h2 class="header-title text-black">レッスン情報</h2>
			<p class="control-label">教室への参加は10分前からできます</p>
		</div>
		<div class="mt-5 mb-6">
			<ul class="flex gap-5">
				<li  v-for="tab in refs.tabs" :key="tab.id" @click="selectTab(tab)" class="flex flex-col w-full lg:w-auto pt-3 cursor-pointer">
					<span class="control-label text-center mb-3 mx-2 lg:mx-10 text-black">{{tab.title}}</span>
					<div class="w-full h-0.5 bg-blue-600" :class="tab.open ? '' : 'hidden'"></div>
				</li>
			</ul>
			<div class="-mx-8 border-b border-gray-300"></div>
		</div>
		<!-- Today's Lesson -->
		<div class="flex flex-col w-full"  :class="refs.tabs[0].open ? '': 'hidden'">

			<div v-if="refs.showSpinner" class="flex w-full h-32 justify-center items-center">
				<Spinner spinner-color="#1F70D2"/>
			</div>
			
			<div v-else>
				<div v-if="refs.todaysLessons.data.length > 0" class="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full">
					<div class="col-span-1 w-full p-3 bg-white rounded-lg border border-default-border" v-for="lesson in refs.todaysLessons.data" :key="lesson.id">
						<div class="flex flex-col justify-center lg:flex-row lg:justify-between gap-2">
							<div class="flex items-center">
								<p class="control-label mr-3 text-black">{{ momentTimezone(lesson.schedule.start).tz(refs.timeZone).format('HH:mm') }}</p>
								<p class="control-label-bold">{{ lesson.subject.name }}</p>
							</div>

							<div class="flex items-center">
								<button 
									@click="participate(lesson)" 
									class="flex items-center justify-center text-sm text-white bg-btn-blue hover:bg-blue-700 rounded-md mr-4 w-[95px] h-[30px] text-center"
									:class="(getJoinButtonStatus(lesson) == false) ? 'opacity-100 cursor-pointer' : 'opacity-30 cursor-not-allowed'"
                                    :disabled="getJoinButtonStatus(lesson)"
								>
									参加する
								</button>
								<button @click="change(lesson)" class="text-sm text-gray-500 hover:bg-gray-100 py-1.5 px-4 rounded-md" :disabled="lesson.isPast" :class="{'bg-gray-100': lesson.isPast}">
									取消する
								</button>
							</div>
						</div>
					</div>
				</div>

				<div v-else class="flex w-full h-32 justify-center items-center" >
					<span class="text-black control-label-bold">No Lesson for today</span>
				</div>
			</div>
			<Pagination :pagination="refs.todaysLessons.pagination" cancelledReservation=""/>
		</div>

		<!-- Reserved Lesson -->
		<div class="flex flex-col w-full"  :class="refs.tabs[1].open ? '' : 'hidden'">
			<div v-if="refs.showSpinner" class="flex w-full h-32 justify-center items-center">
				<Spinner spinner-color="#1F70D2"/>
			</div>
			
			<div v-else>
				<div v-if="refs.reservedLessons.data.length > 0" class="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full" >
					<div class="col-span-1 w-full p-3 bg-white rounded-lg border border-default-border" v-for="lesson in refs.reservedLessons.data" :key="lesson.id">
						<div class="flex flex-col justify-center lg:flex-row lg:justify-between gap-2">
							<div class="flex items-center">
								<div class="flex flex-col items-center">
									<p class="control-label mr-3 text-black">{{ momentTimezone(lesson.schedule.start).tz(refs.timeZone).format('MM/DD/YYYY') }}</p>
									<p class="control-label mr-3 text-black">{{ momentTimezone(lesson.schedule.start).tz(refs.timeZone).format('HH:mm') }}</p>
								</div>
								<p class="control-label-bold">{{ lesson.subject.name }}</p>
							</div>

							<div class="flex items-center">
								<button 
									@click="participate(lesson)" 
									class="flex items-center justify-center text-sm text-white bg-btn-blue hover:bg-blue-700 rounded-md mr-4 w-[95px] h-[30px] text-center"
									:class="(getJoinButtonStatus(lesson) == false) ? 'opacity-100 cursor-pointer' : 'opacity-30 cursor-not-allowed'"
                                    :disabled="getJoinButtonStatus(lesson)"
								>
									参加する
								</button>
								<button @click="change(lesson)" class="text-sm text-gray-500 hover:bg-gray-100 py-1.5 px-4 rounded-md"  :disabled="lesson.isPast" :class="{'bg-gray-100': lesson.isPast}">
									取消
								</button>
							</div>
						</div>
					</div>
				</div>
				
				<div v-else class="flex w-full h-32 justify-center items-center" >
					<span class="text-black control-label-bold">No reserved lessons</span>
				</div>
			</div>
			<Pagination :pagination="refs.reservedLessons.pagination" @paginate="paginate"/>
		</div>
	</div>

	<LessonChangeModal 
		:is-open="refs.changeModal" 
		:reservation="refs.selectedReservation" 
		@close="toggleLessonChange" 
		@cancelledReservation="cancelledReservation"
        @unableToCancelReservation="unableToCancelReservation"
	>
	</LessonChangeModal>

	<ModalContainer :is-open="refs.banTeacherModal" wrapper-class="w-full md:w-3/6 lg:w-1/2" :close-click="toggleBanTeacherModal">
        <div class="flex flex-col w-full items-center">
            <h2 class="text-center text-xl font-semibold tracking-wide mb-5 text-black">Would you like to continue having lessons with this teacher in the future?</h2>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" :handle-click="toggleBanTeacherModal">Yes</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :handle-click="toggleBanTeacherAreYouSureModal">No</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="refs.banTeacherAreYouSureModal" wrapper-class="w-full md:w-3/6 lg:w-2/6" :close-click="toggleBanTeacherAreYouSureModal">
        <div class="flex flex-col w-full items-center">
            <h2 class="text-center text-xl font-semibold tracking-wide mb-5 text-black">You will no longer be assigned lessons from this teacher. Are you sure?</h2>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" :show-spinner="refs.spinnerConfirmReservation" :handle-click="banTeacher">Yes</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full"  :handle-click="toggleBanTeacherAreYouSureModal">No</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
	import { useStore } from 'vuex'
	import { ref, computed, watch, onMounted, reactive } from 'vue'
	import moment from 'moment'
	import momentTimezone from 'moment-timezone'
	import Pagination from '@/components/common/Pagination.vue'
	import Spinner from '@/components/Spinner.vue'
	import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
	import LessonChangeModal from '@/components/modals/LessonChangeModal.vue'
	import ModalContainer from '@/components/common/ModalContainer.vue'

	const store = useStore()

	const computedProps = reactive({
		user: computed(()=> store.state.global.user)
	})

	const demoEIAccounts = [
		'demo-english-innovations@mail.com'
	]	
	
	const refs = ref({
		activeTab: 1,
		tabs: [
			{
				id:1, 
				title: !demoEIAccounts.includes(computedProps.user.email) ? '本日のレッスン' : 'Lesson for today', 
				open:true
			},
			{
				id:2, 
				title: !demoEIAccounts.includes(computedProps.user.email) ? '予約済みレッスン一覧' : 'Upcoming lessons', 
				open:false
			}
		],
		todaysLessons: {
			data:[],
			pagination:{}
		},
		reservedLessons: {
			data:[],
			pagination:{}
		},
		changeModal: false,
		banTeacherModal: false,
		banTeacherAreYouSureModal: false,
        spinnerConfirmReservation: false,
		selectedReservation: {},
		showSpinner: false,
		timeZone: import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE,
		selectedLesson: {}
	})

	async function getTodayLessons(url = null){
		const queryParams = {
			from: moment(new Date()).format('YYYY-MM-DD'),
			to: moment(new Date()).format('YYYY-MM-DD'),
			paginate: 1,
			status:'confirmed'
		}

		refs.value.showSpinner = true
		await axios.get(url ? url :'/v2/students/' + computedProps.user.uuid + '/reservations', {params: queryParams}).then((response) =>{
			refs.value.todaysLessons.data = response.data.reservations.data
			refs.value.todaysLessons.pagination = response.data.reservations
		})
		refs.value.showSpinner = false
	}

	async function getReservedLessons(url = null){
		const queryParams = {
			from: moment(new Date()).format('YYYY-MM-DD'),
			paginate: 1,
			status:'confirmed'
		}

		refs.value.showSpinner = true
		await axios.get(url ? url : '/v2/students/' + computedProps.user.uuid + '/reservations', {params: queryParams}).then((response) =>{
			refs.value.reservedLessons.data = response.data.reservations.data
			refs.value.reservedLessons.pagination = response.data.reservations
		})
		refs.value.showSpinner = false
	}

	function paginate(e){
		if(refs.value.tabs[0].open) getTodayLessons(e.url)
		else if(refs.value.tabs[1].open) getReservedLessons(e.url)
	}

	function selectTab(tab){
		refs.value.previousSelectedTab.open = false
		tab.open = true
		refs.value.previousSelectedTab = tab
	}

	function change(lesson){
		refs.value.selectedReservation = lesson
		refs.value.changeModal = true
	}

	function cancelledReservation(){
		getTodayLessons()
		getReservedLessons()
	}

    function unableToCancelReservation(lessonUuid){
        refs.value.todaysLessons.data.map( (each) => {
            if(each.uuid == lessonUuid) {
                each['isPast'] = true;
            }
        });
        
        refs.value.reservedLessons.data.map( (each) => {
            if(each.uuid == lessonUuid) {
                each['isPast'] = true;
            }
        });
	}

	function toggleLessonChange(){
		refs.value.changeModal =! refs.value.changeModal
	}

	function toggleBanTeacherModal(){
        refs.value.banTeacherModal =! refs.value.banTeacherModal
    }

	function toggleBanTeacherAreYouSureModal(){
        refs.value.banTeacherAreYouSureModal =! refs.value.banTeacherAreYouSureModal
    }

	async function participate(lesson){
		let participateParams = {
			id: lesson.id,
			schedule_id: lesson.schedule_id
		}

        await axios.get('/v2/students/'+ computedProps.user.uuid + '/zoom-link',{params: participateParams}).then((response) =>{
            if(response.data.reservation !== undefined) {
				setTimeout(() => {
					window.open(response.data.reservation.zoom_link, '_blank')
					// if(lesson.schedule.teacher.student_banned == null) {
					// 	refs.value.selectedLesson = lesson
					// 	toggleBanTeacherModal()
					// }
				})
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: response.data.message
                });
            }
        }).catch((error =>{
            refs.value.showSpinner = false
        }));
    }

	function getJoinButtonStatus(lesson) {
        let timeNow = momentTimezone(new Date()).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')
        let schedStart = momentTimezone(lesson.schedule.start).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).subtract(10, "minutes").format('YYYY-MM-DD HH:mm')
        let schedEnd = momentTimezone(lesson.schedule.end).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD HH:mm')

        if(timeNow >= schedStart && timeNow <= schedEnd) {
            return false
        } else {
            return true
        }
    }

	async function banTeacher() {
        refs.value.spinnerConfirmReservation = true;
        await axios.post('/v2/students/'+ computedProps.user.uuid + '/ban-teacher',{teacher_id: refs.value.selectedLesson.schedule.teacher.id}).then((response) =>{
            if(response.data.teacher_id !== undefined) {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: "You will no longer receive lessons from this teacher."
                });
                refs.value.spinnerConfirmReservation = false;
                toggleBanTeacherModal()
				toggleBanTeacherAreYouSureModal()
				refs.value.selectedLesson = {}
            } else {
                store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "Something went wrong. Please contact the administrator."
                });
                refs.value.spinnerConfirmReservation = false;
            }
        }).catch((error =>{
            refs.value.showSpinner = false
        }))
    }

	function getDisableZoomStatus(status){
        return [
            {'opacity-100 cursor-pointer': status === 'confirmed'}, 
            {'opacity-30 cursor-not-allowed': status === 'attended'}, 
            {'opacity-30 cursor-not-allowed': status === 'no show'},
            {'opacity-30 cursor-not-allowed ': status === 'cancelled'},
        ]
    }

	onMounted(() =>{
		getTodayLessons()
		getReservedLessons()
		refs.value.previousSelectedTab = refs.value.tabs[0]
	})
	
</script>