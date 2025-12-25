<template>
     <div 
        class="flex flex-col w-full xl:w-[248px] bg-gray-100 rounded-lg shadow-lg relative"
        :class="graduated ? 'opacity-100' : 'opacity-50 cursor-not-allowed'"
    >
                                    
        <img class="w-full h-[100px] lg:object-contain -mt-[0.2em] rounded-lg" src="../../../assets/plan-card-header-paid.png"/>
        <div class="absolute top-0 flex flex-col w-full justify-center items-center p-2">
            <p class="text-white text-[11px] text-center">月額プランサービス</p>
            <h2 v-if="showCommunityPlan" class="font-[600] text-white text-[26px]">¥4,980<span class="font-[400] text-[13px] font-[400] text-white">（税込）/ 月額</span></h2>
            <h2 v-else class="font-[600] text-white text-[26px]">¥1,980<span class="font-[400] text-[13px] font-[400] text-white">（税込）/ 月額</span></h2>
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

        <div class="flex w-full items-center justify-center gap-2 font-[400] text-[10px]">
            <input type="checkbox" name="chkConfirm"/> 利用規約に同意する
        </div>
       
        <div class="p-4 flex items-end h-full">
            <ButtonInnerBlue @click="onSubscribe" add-class="w-full" :disabled="graduated ? false : true">購入する</ButtonInnerBlue>
        </div>
    </div>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

    const props = defineProps({
        graduated: {
            type: Boolean,
            default: false
        },
        showCommunityPlan: {
            type: Boolean,
            default: false
        }
    })
    const emit = defineEmits(['onSubscribe'])

    function onSubscribe(){
        emit('onSubscribe')
    }
</script>