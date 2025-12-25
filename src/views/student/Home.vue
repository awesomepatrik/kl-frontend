<template>
	<Carousel v-if="user.email !== 'demo-english-innovations@mail.com' && user.account_type.name !== 'EI-IELTS (Native)'" class="mb-5"/>

	<div v-if="user.account_type_id == trial">
		<div class="flex flex-col lg:flex-row gap-6 mb-6">
			<div class="flex flex-col w-full gap-6">
				<div class="flex flex-col gap-6 w-full">
					<h2 class="header-title ml-5">動画で学ぶ</h2>
					<div class="flex w-full gap-6">
						<ButtonOuterBlue @click="goToVideoCourse('it-english')" add-class="w-full">IT 英語</ButtonOuterBlue>
						<ButtonOuterBlue @click="goToVideoCourse('web')" add-class="w-full">Web ベーシック</ButtonOuterBlue>
					</div>
				</div>
				<div class="flex flex-col gap-6 w-full">
					<h2 class="header-title ml-5">イベントに参加する</h2>
					<ButtonInnerBlue to="student_events" add-class="w-full">英語×IT 学習ロードマップイベントに参加する</ButtonInnerBlue>
				</div>
				<div class="flex flex-col gap-6 w-full">
					<h2 class="header-title ml-5">学びを深める</h2>
					<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
						<div @click="showUpgradeModal('online lesson')" class="flex border border-default-border rounded-lg h-[80px] bg-white cursor-pointer">
							<div class="bg-[#E9F1FB] w-3 h-full rounded-l-lg"></div>
							<div class="flex justify-center items-center w-full font-[600] text-[15px]">
								アウトプットアクティビティ
							</div>
						</div>
						<div @click="showUpgradeModal('mentoring')" class="flex border border-default-border rounded-lg h-[80px] bg-white cursor-pointer">
							<div class="bg-[#E9F1FB] w-3 h-full rounded-l-lg"></div>
							<div class="flex justify-center items-center w-full font-[600] text-[15px]">
								個別メンタリング
							</div>
						</div>
						<div @click="showUpgradeModal('chat support')" class="flex border border-default-border rounded-lg h-[80px] bg-white cursor-pointer">
							<div class="bg-[#E9F1FB] w-3 h-full rounded-l-lg"></div>
							<div class="flex justify-center items-center w-full font-[600] text-[15px]">
								プログラミングについて質問する
							</div>
						</div>
						<div @click="showUpgradeModal('study video')" class="flex border border-default-border rounded-lg h-[80px] bg-white cursor-pointer">
							<div class="bg-[#E9F1FB] w-3 h-full rounded-l-lg"></div>
							<div class="flex justify-center items-center w-full font-[600] text-[15px]">
								350本 動画学び放題
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="flex flex-col gap-6 pt-12">
				<a href="https://kredo.jp/online?source=kl" target="_blank">
					<img class="object-contain w-full" src="../../assets/home-trial-it.jpg" alt="Picture"/>
				</a>
				<a href="https://kredo.jp/ryugaku/?source=kl" target="_blank">
					<img class="object-contain w-full" src="../../assets/home-trial-koc.jpg" alt="Picture"/>
				</a>
			</div>
		</div>

		<div class="mb-8">
			<EventsList :home-page="true" />
		</div>

	</div>
	
	<div v-else class="">
		<div class="mb-8">
			<Announcements/>
		</div>
		
		<div class="mb-8">
			<LessonList/>
		</div>	
	</div>

	<ButtonInnerBlue to="lesson_reservation" add-class="flex items-center justify-center w-full md:hidden mb-8 tracking-[0.1em] gap-2 h-[50px]">
		<svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M16 4.24427C16 3.66328 15.7592 3.10609 15.3305 2.69526C14.9019 2.28444 14.3205 2.05364 13.7143 2.05364H13.1429V1.52139C13.1429 1.22668 12.9064 0.973727 12.5989 0.959009C12.5217 0.955441 12.4445 0.966944 12.372 0.992822C12.2995 1.0187 12.2332 1.05841 12.1772 1.10955C12.1212 1.1607 12.0766 1.2222 12.0462 1.29034C12.0157 1.35849 12 1.43185 12 1.50598V2.05364H4V1.52139C4 1.22668 3.76357 0.973727 3.45607 0.959009C3.37881 0.955441 3.30159 0.966944 3.22911 0.992822C3.15662 1.0187 3.09037 1.05841 3.03437 1.10955C2.97837 1.1607 2.93379 1.2222 2.90333 1.29034C2.87286 1.35849 2.85715 1.43185 2.85714 1.50598V2.05364H2.28571C1.67951 2.05364 1.09812 2.28444 0.66947 2.69526C0.240816 3.10609 0 3.66328 0 4.24427V4.65502C0 4.69133 0.015051 4.72615 0.0418419 4.75183C0.0686328 4.77751 0.104969 4.79193 0.142857 4.79193H15.8571C15.895 4.79193 15.9314 4.77751 15.9582 4.75183C15.9849 4.72615 16 4.69133 16 4.65502V4.24427ZM0 14.1021C0 14.6831 0.240816 15.2403 0.66947 15.6511C1.09812 16.062 1.67951 16.2928 2.28571 16.2928H13.7143C14.3205 16.2928 14.9019 16.062 15.3305 15.6511C15.7592 15.2403 16 14.6831 16 14.1021V5.98993C16 5.9627 15.9887 5.93658 15.9686 5.91732C15.9485 5.89807 15.9213 5.88725 15.8929 5.88725H0.107143C0.0787268 5.88725 0.0514747 5.89807 0.0313815 5.91732C0.0112883 5.93658 0 5.9627 0 5.98993V14.1021ZM12.2857 6.98256C12.4552 6.98256 12.621 7.03074 12.7619 7.12101C12.9029 7.21128 13.0127 7.33958 13.0776 7.48968C13.1425 7.63979 13.1595 7.80496 13.1264 7.96432C13.0933 8.12367 13.0117 8.27004 12.8918 8.38493C12.7719 8.49982 12.6192 8.57806 12.4529 8.60976C12.2867 8.64145 12.1143 8.62518 11.9577 8.56301C11.8011 8.50083 11.6672 8.39554 11.573 8.26045C11.4788 8.12535 11.4286 7.96653 11.4286 7.80405C11.4286 7.58618 11.5189 7.37723 11.6796 7.22317C11.8404 7.06911 12.0584 6.98256 12.2857 6.98256ZM12.2857 9.72086C12.4552 9.72086 12.621 9.76904 12.7619 9.8593C12.9029 9.94957 13.0127 10.0779 13.0776 10.228C13.1425 10.3781 13.1595 10.5433 13.1264 10.7026C13.0933 10.862 13.0117 11.0083 12.8918 11.1232C12.7719 11.2381 12.6192 11.3163 12.4529 11.348C12.2867 11.3797 12.1143 11.3635 11.9577 11.3013C11.8011 11.2391 11.6672 11.1338 11.573 10.9987C11.4788 10.8636 11.4286 10.7048 11.4286 10.5423C11.4286 10.3245 11.5189 10.1155 11.6796 9.96146C11.8404 9.80741 12.0584 9.72086 12.2857 9.72086ZM9.42857 6.98256C9.5981 6.98256 9.76382 7.03074 9.90477 7.12101C10.0457 7.21128 10.1556 7.33958 10.2205 7.48968C10.2853 7.63979 10.3023 7.80496 10.2692 7.96432C10.2362 8.12367 10.1545 8.27004 10.0347 8.38493C9.91479 8.49982 9.76206 8.57806 9.59579 8.60976C9.42952 8.64145 9.25718 8.62518 9.10056 8.56301C8.94394 8.50083 8.81007 8.39554 8.71588 8.26045C8.6217 8.12535 8.57143 7.96653 8.57143 7.80405C8.57143 7.58618 8.66174 7.37723 8.82248 7.22317C8.98323 7.06911 9.20124 6.98256 9.42857 6.98256ZM9.42857 9.72086C9.5981 9.72086 9.76382 9.76904 9.90477 9.8593C10.0457 9.94957 10.1556 10.0779 10.2205 10.228C10.2853 10.3781 10.3023 10.5433 10.2692 10.7026C10.2362 10.862 10.1545 11.0083 10.0347 11.1232C9.91479 11.2381 9.76206 11.3163 9.59579 11.348C9.42952 11.3797 9.25718 11.3635 9.10056 11.3013C8.94394 11.2391 8.81007 11.1338 8.71588 10.9987C8.6217 10.8636 8.57143 10.7048 8.57143 10.5423C8.57143 10.3245 8.66174 10.1155 8.82248 9.96146C8.98323 9.80741 9.20124 9.72086 9.42857 9.72086ZM9.42857 12.4591C9.5981 12.4591 9.76382 12.5073 9.90477 12.5976C10.0457 12.6879 10.1556 12.8162 10.2205 12.9663C10.2853 13.1164 10.3023 13.2815 10.2692 13.4409C10.2362 13.6003 10.1545 13.7466 10.0347 13.8615C9.91479 13.9764 9.76206 14.0546 9.59579 14.0863C9.42952 14.118 9.25718 14.1018 9.10056 14.0396C8.94394 13.9774 8.81007 13.8721 8.71588 13.737C8.6217 13.6019 8.57143 13.4431 8.57143 13.2806C8.57143 13.0628 8.66174 12.8538 8.82248 12.6998C8.98323 12.5457 9.20124 12.4591 9.42857 12.4591ZM6.57143 9.72086C6.74096 9.72086 6.90668 9.76904 7.04763 9.8593C7.18859 9.94957 7.29845 10.0779 7.36333 10.228C7.4282 10.3781 7.44518 10.5433 7.4121 10.7026C7.37903 10.862 7.29739 11.0083 7.17752 11.1232C7.05765 11.2381 6.90492 11.3163 6.73865 11.348C6.57238 11.3797 6.40004 11.3635 6.24341 11.3013C6.08679 11.2391 5.95292 11.1338 5.85874 10.9987C5.76456 10.8636 5.71429 10.7048 5.71429 10.5423C5.71429 10.3245 5.80459 10.1155 5.96534 9.96146C6.12608 9.80741 6.3441 9.72086 6.57143 9.72086ZM6.57143 12.4591C6.74096 12.4591 6.90668 12.5073 7.04763 12.5976C7.18859 12.6879 7.29845 12.8162 7.36333 12.9663C7.4282 13.1164 7.44518 13.2815 7.4121 13.4409C7.37903 13.6003 7.29739 13.7466 7.17752 13.8615C7.05765 13.9764 6.90492 14.0546 6.73865 14.0863C6.57238 14.118 6.40004 14.1018 6.24341 14.0396C6.08679 13.9774 5.95292 13.8721 5.85874 13.737C5.76456 13.6019 5.71429 13.4431 5.71429 13.2806C5.71429 13.0628 5.80459 12.8538 5.96534 12.6998C6.12608 12.5457 6.3441 12.4591 6.57143 12.4591ZM3.71429 9.72086C3.88381 9.72086 4.04953 9.76904 4.19049 9.8593C4.33145 9.94957 4.44131 10.0779 4.50618 10.228C4.57106 10.3781 4.58803 10.5433 4.55496 10.7026C4.52189 10.862 4.44025 11.0083 4.32038 11.1232C4.2005 11.2381 4.04778 11.3163 3.88151 11.348C3.71524 11.3797 3.54289 11.3635 3.38627 11.3013C3.22965 11.2391 3.09578 11.1338 3.0016 10.9987C2.90741 10.8636 2.85714 10.7048 2.85714 10.5423C2.85714 10.3245 2.94745 10.1155 3.10819 9.96146C3.26894 9.80741 3.48696 9.72086 3.71429 9.72086ZM3.71429 12.4591C3.88381 12.4591 4.04953 12.5073 4.19049 12.5976C4.33145 12.6879 4.44131 12.8162 4.50618 12.9663C4.57106 13.1164 4.58803 13.2815 4.55496 13.4409C4.52189 13.6003 4.44025 13.7466 4.32038 13.8615C4.2005 13.9764 4.04778 14.0546 3.88151 14.0863C3.71524 14.118 3.54289 14.1018 3.38627 14.0396C3.22965 13.9774 3.09578 13.8721 3.0016 13.737C2.90741 13.6019 2.85714 13.4431 2.85714 13.2806C2.85714 13.0628 2.94745 12.8538 3.10819 12.6998C3.26894 12.5457 3.48696 12.4591 3.71429 12.4591Z" fill="white"/>
		</svg>
		レッスンを予約する
	</ButtonInnerBlue>

	<div class="mb-2">
		<VideoLearning/>
	</div>
</template>

<script setup>
	import { useStore } from 'vuex'
	import { computed } from 'vue'
	import { useRouter } from 'vue-router'
	import EventsList from '@/components/common/events/EventListView.vue'
	import LessonList from '@/components/for-students/LessonList.vue'
	import VideoLearning from '@/components/for-students/VideoLearning.vue'
	import Announcements from '@/components/for-students/Announcements.vue'
	import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
	import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
	import Carousel from '@/components/common/Carousel.vue'
	import { trial } from '../../enums/account-types'		


	const store = useStore()
	const router = useRouter()
	const user = computed(() => store.state.global.user)

	function goToVideoCourse(slug){
		router.push({
			name: 'video_learning',
			params: {
				course: slug
			}
		})
	}

	function showUpgradeModal(restriction){
		store.dispatch('setUpgradePlan', {
            open: true,
            type: restriction
        })
	}
</script>

<style scoped>
	.button-red{
		background-color: #D64545;
	}
</style>