<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-3 lg:px-0 pb-32">
        <div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3 mb-14 px-8">
            <a href="/" >
                <img alt="App Logo" src="../../../../assets/kredo-logo.png" class="w-full">
            </a>
        </div>

        <h1 class="font-[600] text-[20px] text-center mb-7">月額プランサービスへの登録</h1>

        <div class="flex flex-col items-center w-full mb-14">
            <p class="control-label text-center">卒業アカウントに切り替わりました。</p>
            <p class="control-label text-center">引き続きご利用の場合には、月額プランサービスへの登録が必要となります。</p>
        </div>

        <div class="flex flex-col lg:flex-row w-full xl:w-1/3 items-center justify-center gap-4 mb-7 relative">
            <div class="flex flex-col w-full lg:w-1/2 bg-gray-100 border border-green-500 rounded-lg shadow-lg relative">
                <img class="w-full h-[100px] lg:object-contain -mt-[0.2em] rounded-lg" src="../../../../assets/plan-card-header-trial.png"/>
                <div class="absolute top-0 flex flex-col w-full justify-center items-center p-2">
                    <p class="text-white text-[11px] text-center">　</p>
                    <h2 class="font-[600] text-white text-center text-[30px]">KOC</h2>
                </div>

                <div class="p-4 w-full flex justify-center items-center mb-4">
                    <ul class="mt-4 text-center">
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            ご受講いただいたITレッスン録画
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            約180本のプログラミング学習動画
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            英語マンツーマンレッスン予約
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            英語マンツーマンレッスンポイント購入
                        </li>
                    </ul>
                </div>
                
                <div class="flex items-end h-full p-4 invisible">
                    <button class="h-[50px] w-full text-center bg-red-100 text-red-600 text-[13px] font-[500] rounded-lg"></button>
                </div>
            </div>

            <div class="flex flex-col w-full lg:w-1/2 bg-gray-100 rounded-lg shadow-lg relative">
                <img class="w-full h-[100px] lg:object-contain -mt-[0.2em] rounded-lg" src="../../../../assets/plan-card-header-paid.png"/>
                <div class="absolute top-0 flex flex-col w-full justify-center items-center p-2">
                    <p class="text-white text-[11px] text-center">月額プランサービス</p>
                    <h2 class="font-[600] text-white text-[30px]">¥1,980<span class="font-[400] text-[13px] font-[400] text-white">（税込）/ 月額</span></h2>
                </div>

                <div class="p-4 w-full flex justify-center items-center">
                    <ul class="mt-4 text-center">
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            ご受講いただいたITレッスン録画
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            約300本のプログラミング学習動画
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            英語マンツーマンレッスン予約
                        </li>
                        <li class="flex items-center font-[400] text-[11px]">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                            </svg>
                            英語マンツーマンレッスンポイント購入
                        </li>
                    </ul>
                </div>

                <div class="flex w-full items-center justify-center gap-2 font-[400] text-[10px]">
                    <input type="checkbox" name="chkConfirm"/> 利用規約に同意する
                </div>
                
                <div class="p-4">
                    <ButtonInnerBlue to="register_koc_credit_card" add-class="w-full">購入する</ButtonInnerBlue>
                </div>
            </div>
        </div>

        <div class="flex flex-col w-full items-center justify-center gap-1">
            <p class="flex items-center font-[400] text-[11px]">
                ※利用料金は、月額プランサービスへの登録日より発生いたします。
            </p>
            <p class="flex items-center font-[400] text-[11px]">
                ※退会手続きをするまでご指定のお支払い方法にて毎月自動引き落としいたします。
            </p>
            <p class="flex items-center font-[400] text-[11px]">
                ※その他の条件は&nbsp;
                <a href="https://6283663.fs1.hubspotusercontent-na1.net/hubfs/6283663/Kredo%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%97/Kredo%20%E3%82%AA%E3%83%B3%E3%83%A9%E3%82%A4%E3%83%B3%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%95%E3%82%9A_%E3%83%A9%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%AF%E3%82%99%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84%E3%80%902022%E5%B9%B46%E6%9C%8823%E6%97%A5%E6%94%B9%E5%AE%9A%E3%80%91.pdf" 
                    target="_blank" class="text-blue-500 underline">利用規約
                </a>
                &nbsp;をご参照ください。
            </p>
        </div>
    </div>
</template>

<script setup>
    import { useRouter, useRoute } from 'vue-router'
    import { computed, onMounted } from 'vue'
    import { useStore } from 'vuex';
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

    const props = defineProps({
        email: {
            type: String,
            default: null
        }
    })
    const store = useStore()
    const route = useRoute()
    
    onMounted(() => {
        store.dispatch('setKOCUUid', route.query.user_uuid)
    })

</script>