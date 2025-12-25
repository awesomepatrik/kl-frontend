<template>
    <div class="flex flex-col w-full xl:w-[248px] bg-gray-100 border border-green-500 rounded-lg relative">
        <img class="w-full h-[100px] lg:object-contain -mt-[0.2em] rounded-lg" src="../../../assets/plan-card-header-trial.png"/>

        <div class="absolute top-0 flex flex-col w-full justify-center items-center p-2">
            <p class="text-white text-[11px] text-center">現在のプラン</p>
            <h2 class="text-white text-[26px] text-center">{{user.account_type.name}}<span class="font-[400] text-[13px] font-[400] text-white"></span></h2>
        </div>

        <div class="p-4 w-full flex justify-center items-center">
            <ul class="mt-4 text-center">
                <li class="flex items-center font-[400] text-[10px]">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                    </svg>
                    ご受講いただいたITレッスン録画
                </li>
                <li class="flex items-center font-[400] text-[10px]">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                    </svg>
                    約300本のプログラミング学習動画
                </li>
                <li class="flex items-center font-[400] text-[10px]">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                    </svg>
                    英語マンツーマンレッスン予約
                </li>
                <li class="flex items-center font-[400] text-[10px]">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                    </svg>
                    英語マンツーマンレッスンポイント購入
                </li>
            </ul>
        </div>
        
        <div class="flex items-end h-full p-4">
            <button class="h-[50px] w-full text-center bg-red-100 text-red-600 text-[13px] font-[500] rounded-lg">
                Expires on {{ momentTimezone(user.enrollment.graduation_date).tz('Asia/Tokyo').format('MM/DD/YYYY') }}
            </button>
        </div>
    </div>
</template>

<script setup>
    import momentTimezone from 'moment-timezone'
    import { computed } from 'vue'
    import { useStore } from 'vuex'

    const store = useStore()

    const user = computed(() => store.state.global.user)
</script>