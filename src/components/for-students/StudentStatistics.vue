<template>
    <div :class="wrapper">
        <h2 class="font-[600] text-[20px] leading-[27px] tracking-[0.1em] mb-5 text-black">最近のアクティビティ</h2>
    
        <div class="flex flex-col lg:flex-row w-full gap-6">
            
            <div class="flex w-full lg:w-4/12 items-center border border-default-border rounded-lg h-[116px] p-6 gap-3">
                <div class="p-3 rounded-full bg-green-100">
                    <svg width="26" height="22" viewBox="0 0 26 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.73221 17.6H19.8966C20.0685 17.6 20.2346 17.5399 20.3664 17.4303C20.5505 17.2761 24.7494 13.664 25.0054 5.8667H4.42322C4.16816 12.9445 0.301157 16.2713 0.26097 16.3045C0.0253753 16.5036 -0.0613045 16.8287 0.0446864 17.1181C0.149944 17.4067 0.424259 17.6 0.73221 17.6Z" fill="#20C98C"/>
                        <path d="M24.2965 1.46666H20.6298V0.733332C20.6298 0.322666 20.3072 0 19.8965 0C19.4858 0 19.1632 0.322666 19.1632 0.733332V1.46666H15.4476V0.733332C15.4476 0.322666 15.1249 0 14.7143 0C14.3036 0 13.9809 0.322666 13.9809 0.733332V1.46666H10.3143V0.733332C10.3143 0.322666 9.99162 0 9.58095 0C9.17029 0 8.84762 0.322666 8.84762 0.733332V1.46666H5.18096C4.7703 1.46666 4.44763 1.78933 4.44763 2.2V4.39999H25.0298V2.2C25.0298 1.78933 24.7071 1.46666 24.2965 1.46666Z" fill="#20C98C"/>
                        <path d="M21.3081 18.5545C20.9099 18.8861 20.4101 19.0666 19.8966 19.0666H4.44775V21.2666C4.44775 21.6719 4.77575 21.9999 5.18109 21.9999H24.2966C24.7019 21.9999 25.0299 21.6719 25.0299 21.2666V13.0461C23.6161 16.5149 21.6431 18.2742 21.3081 18.5545Z" fill="#20C98C"/>
                    </svg>
                </div>
                
                <div class="flex flex-col justify-center">
                    <span class="control-label leading-[18px]">連続ログイン日数</span>
                    <span class="font-[600] text-[24px] leading-[36px] text-black">{{ statistics.login_streak }} days</span>
                </div>
            </div>

             <div class="flex w-full lg:w-4/12 items-center border border-default-border rounded-lg h-[116px] p-6 gap-3">
                <div class="p-3 rounded-full bg-yellow-100">
                    <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.5 0C6.05587 0 0 6.05587 0 13.5C0 20.9441 6.05587 27 13.5 27C20.9441 27 27 20.9441 27 13.5C27 6.05587 20.9441 0 13.5 0ZM19.9204 20.4829C19.701 20.7023 19.413 20.8125 19.125 20.8125C18.837 20.8125 18.549 20.7023 18.3296 20.4829L12.7046 14.8579C12.4931 14.6475 12.375 14.3617 12.375 14.0625V6.75C12.375 6.12787 12.879 5.625 13.5 5.625C14.121 5.625 14.625 6.12787 14.625 6.75V13.5968L19.9204 18.8921C20.3603 19.332 20.3603 20.043 19.9204 20.4829Z" fill="#F2AD24"/>
                    </svg>
                </div>
                
                <div class="flex flex-col justify-center">
                    <span class="control-label leading-[18px]">合計動画視聴時間</span>
                    <span class="font-[600] text-[24px] leading-[36px] text-black">{{ statistics.watch_history_total_time }} minutes</span>
                </div>
            </div>

            <div class="flex w-full lg:w-4/12 items-center border border-default-border rounded-lg h-[116px] p-6 gap-3">
                <div class="p-3 rounded-full bg-blue-100">
                    <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.11653 19.7528H25.8835C27.0527 19.7528 28 18.805 28 17.6363V2.11653C28 0.947792 27.0527 0 25.8835 0H2.11653C0.947792 0 0 0.947792 0 2.11653V17.6363C0 18.805 0.947792 19.7528 2.11653 19.7528ZM15.6294 18.2671H12.3696V16.2532H15.6294V18.2671ZM23.3977 1.53394H26.6575V3.54787H23.3977V1.53394ZM23.3012 16.2532H26.5616V18.2671H23.3012V16.2532ZM17.9314 1.53394H21.1917V3.54787H17.9314V1.53394ZM17.8354 16.2532H21.0957V18.2671H17.8354V16.2532ZM12.4661 1.53394H15.7259V3.54787H12.4661V1.53394ZM11.5518 6.39938L16.4477 8.84759C17.5839 9.41596 17.5839 10.3373 16.4477 10.9052L11.5518 13.3539C10.4156 13.9218 9.49367 13.3524 9.49367 12.0811V7.67173C9.49316 6.4009 10.415 5.83151 11.5518 6.39938ZM7.00025 1.53394H10.2606V3.54787H7.00025V1.53394ZM6.90426 16.2532H10.1641V18.2671H6.90426V16.2532ZM1.53445 1.53394H4.79483V3.54787H1.53445V1.53394ZM1.43845 16.2532H4.69884V18.2671H1.43845V16.2532Z" fill="#1F70D2"/>
                    </svg>
                </div>
                
                <div class="flex flex-col justify-center">
                    <span class="control-label leading-[18px]">合計レッスン受講数</span>
                    <span class="font-[600] text-[24px] leading-[36px] text-black">{{ statistics.lessons_attended_count }} lessons</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted, computed } from 'vue'
    import { useStore } from 'vuex'

    const props = defineProps({
		class: {
			type: String,
			default: null
		},
        user:{
            type: Object,
            default: null
        }
	})

    const store = useStore()
	const user = computed(() => {
		return props.user ? props.user : store.state.global.user
	})

    const statistics = ref({})

    const wrapper = computed(() => {
		return [
			'flex flex-col bg-white',
			props.class
		]
	})

    onMounted(async() => {
        const appendUrl = props.user ? '/' + user.value.uuid : ''
        await axios.get('/v2/stats' + appendUrl).then((response) => {
            statistics.value = response.data
        })
    })

</script>