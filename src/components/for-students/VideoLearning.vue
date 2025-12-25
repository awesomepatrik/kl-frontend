<template>
<div class="content-section w-full bg-white">
	<div class="flex mb-5">
		<h2 v-if='demoEIAccounts.includes(user.email)' class="header-title">History</h2>
		<h2 v-else class="header-title">視聴中の動画学習</h2>
	</div>

	<div v-if="showSpinner" class="flex w-full items-center justify-center">
		<Spinner spinner-color="#1F70D2"/>
	</div>

	<template v-else>
		<div v-if="!showSpinner && videoList.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
			<div class="flex flex-col w-full"  v-for="video in videoList" :key="video.id"  @mouseover="showVideo(video)" @mouseleave="hideVideo(video)">
				<div class="relative w-full z-0 mb-4">
					<div class="flex w-full flex-col">
						<VideoPlayer :video="video" :id="'video-player-'+ video.id" :controls="false"></VideoPlayer>
						<div class="flex h-[7px] bg-green-500 -mt-[7px] z-10" v-bind:style="'width:' + (video.progress_percent * 100) + '%;'" ></div>
					</div>
					<div class="absolute inset-0 flex items-center justify-center h-full space-x-2 z-10" :class="video.showEye ? '' : 'hidden'">
						<router-link :to="{
								name: 'video_learning_subject' , 
								params:{
									course: video.course_slug,
									subject: video.subject_slug
								},
								query:{
									subject_uuid: video.subject_uuid,
									video_uuid: video.uuid
								}
							}"
						>
							<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
								<circle cx="25" cy="25" r="25" fill="white"/>
								<path d="M25.001 21.8C26.7683 21.8 28.201 23.2326 28.201 25C28.201 26.7673 26.7683 28.2 25.001 28.2C23.2337 28.2 21.801 26.7673 21.801 25C21.801 23.2326 23.2337 21.8 25.001 21.8Z" fill="#1F70D2"/>
								<path d="M36.743 25.87C35.42 27.916 33.7035 29.654 31.7795 30.8965C29.651 32.2725 27.301 33 24.984 33C22.858 33 20.7675 32.3925 18.7705 31.1945C16.734 29.973 14.889 28.1885 13.2865 25.891C13.1056 25.6313 13.006 25.3238 13.0003 25.0074C12.9946 24.691 13.0831 24.38 13.2545 24.114C14.575 22.0475 16.2745 20.307 18.1685 19.0815C20.301 17.7 22.596 17 24.984 17C27.3195 17 29.6745 17.7215 31.794 19.086C33.717 20.3245 35.43 22.069 36.748 24.132C36.9135 24.3918 37.001 24.6937 37.0002 25.0017C36.9993 25.3098 36.91 25.6111 36.743 25.87ZM25.001 20.2C24.0516 20.2 23.1236 20.4815 22.3343 21.0089C21.5449 21.5364 20.9297 22.286 20.5664 23.1631C20.2031 24.0402 20.108 25.0053 20.2932 25.9364C20.4784 26.8675 20.9356 27.7228 21.6069 28.3941C22.2782 29.0654 23.1335 29.5226 24.0646 29.7078C24.9957 29.893 25.9608 29.7979 26.8379 29.4346C27.715 29.0713 28.4646 28.4561 28.9921 27.6667C29.5195 26.8774 29.801 25.9494 29.801 25C29.7995 23.7274 29.2934 22.5074 28.3935 21.6075C27.4936 20.7076 26.2736 20.2015 25.001 20.2Z" fill="#1F70D2"/>
							</svg>
						</router-link>
					</div>
				</div>
				<span class="control-label-bold mb-1 text-black">{{video.title}}</span>
				<span class="font-[400] text-[11px] leading-[16px] text-gray-500">{{video.description}}</span>
			</div>
		</div>

		<div v-else class="flex w-full items-center justify-center h-32 control-label-bold">
			現在視聴中のビデオはありません
		</div>
	</template>
	
</div>
</template>

<script setup>
	import { useStore } from 'vuex'
	import { ref, computed, watch, onMounted } from 'vue'
	import { useRoute, useRouter } from 'vue-router'
	import VideoPlayer from '@/components/common/VideoPlayer.vue'
	import Spinner from '@/components/Spinner.vue'


	const store = useStore()
	const user = computed(() => store.state.global.user)
	const showSpinner = ref(false)

	const videoList = ref([])

	const demoEIAccounts = [
		'demo-english-innovations@mail.com'
	]

	async function getVideos(){
		const queryParams = {
			complete: 0
		}
		showSpinner.value = true
		await axios.get('/v2/students/'+ user.value.uuid +'/watch-history', {params: queryParams}).then((response) =>{
			videoList.value = response.data.map((item) =>{
				return {
					id: item.video.id,
					uuid: item.video.uuid,
					progress_percent: item.progress_percent,
					progress_seconds: item.progress_seconds,
					title: item.video.title,
					description: item.video.description,
					url :item.video.url,
					course_slug: item.video.subject.course.slug,
					subject_slug: item.video.subject.slug,
					subject_uuid: item.video.subject.uuid,
					video_slug: item.video.slug,
					showEye: false
				}
			})
		}).catch((error) => {
			showSpinner.value = false
		})
		showSpinner.value = false
	}

	function showVideo(item){
		item.showEye = true;
	}

	function hideVideo(item){
		item.showEye = false;
	}

	function getImageUrl(name) {
		return new URL(`../../assets/images/${name}.svg`, import.meta.url).href
	}

	onMounted(() => {
		getVideos()
	})
</script>

<style scoped>
</style>