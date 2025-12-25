<template>
    <div class="flex flex-col w-full">

        <div class="flex flex-col lg:flex-row w-full lg:space-x-5 space-y-3 lg:space-y-0">
            <div class="w-full border-none space-y-3">
                <vue-collapsible-panel :expanded="howToBookALessonTab"
                    class=" rounded-lg bg-white border border-default-border text-black"
                    @click="howToBookALessonTab =! howToBookALessonTab"
                    id="howToBookTab"
                >
                    <template #title>
                        <h1 class="mx-1 lg:mx-4 control-label tracking-[0.1em] text-black"> {{ user.account_type.is_subscription_based ? 'アウトプットアクティビティ予約方法' : 'レッスン予約方法' }} </h1>
                    </template>
                    <template #content>
                        <div class="flex w-full">
                            <div class="flex flex-col lg:flex-row w-full gap-4 border-t border-gray-300 py-5 mx-1 lg:mx-4 -mt-2">

                                <div class="flex flex-col w-full lg:w-1/2 bg-control-blue rounded-lg py-3 px-8">
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">Step 01:</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">カテゴリーを選択しましょう！</span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">Step 02:</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">コースを選択しましょう！</span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">Step 03:</span>
                                        <span class="control-label  leading-[35px] tracking-[0.1em] w-full">サブジェクトを選択しましょう！</span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">Step 04:</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">
                                            {{ user.account_type.is_subscription_based ? 'カレンダーをみてアウトプットアクティビティを予約しましょう！' : 'カレンダーをみてレッスンを予約しましょう！' }}
                                        </span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">Step 05:</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">予約内容を確認し、問題なければ予約を確定しよう！</span>
                                    </div>
                                </div>

                                <div class="flex flex-col w-full lg:w-1/2 h-auto bg-control-blue rounded-lg py-3 px-8">
                                    <h2 class="font-[600] text-[16px] leading-[22px] tracking-[0.1em] my-5 text-black">消費ポイント</h2>
                                    <div v-for="category in categories" :key="category.id" class="flex justify-between w-full">
                                        <span class="control-label leading-[35px] tracking-[0.1em]">{{category.name}}</span>
                                        <span class="font-[600] text-[13px] leading-[35px] tracking-[0.1em] text-btn-blue">{{category.points_cost}} pt</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>
        </div>

        <div class="content-section w-full bg-white mt-6">
            <div class="flex flex-col lg:flex-row w-full lg:items-center">
                <h1 v-if="user.account_type.is_subscription_based === 0" 
                    class="control-label tracking-[0.1em] text-black mb-5 w-full lg:w-1/2"
                > 
                    ※最適なレッスンをご提供するため、英語レッスンでは初回に「LEVEL CHECK TEST & COUNSELING」をご受講ください
                </h1>
                <h1 v-else-if="user.account_type.id === 7" 
                    class="control-label tracking-[0.1em] text-black mb-5 w-full lg:w-1/2"
                > 
                    ※レッスン予約に必要なポイントは有料化後に付与されるか購入できます。
                </h1>

                <div 
                    class="flex flex-wrap lg:flex-row justify-center lg:justify-end items-center mb-5 gap-6"
                    :class="user.account_type.id === 1 || user.account_type.id === 2 ? 'w-full lg:w-1/2 ': 'w-full' "
                >
                    <div class="flex items-center gap-1 control-label">
                        <div class="rounded-full border-[0.1rem] border-blue-500 w-3 h-3"></div>
                        <span>予約可能</span>
                    </div>
                    <div class="flex items-center gap-1 control-label">
                        <div class="rounded-full bg-blue-500 w-3 h-3"></div>
                        <span>予約済み</span>
                    </div>
                    <div class="flex items-center gap-1 control-label">
                        <div class="rounded-full bg-green-500 w-3 h-3"></div>
                        <span>出席済み</span>
                    </div>
                    <div class="flex items-center gap-1 control-label">
                        <div class="rounded-full bg-[#EBB305] w-3 h-3"></div>
                        <span>欠席</span>
                    </div>
                    <div class="flex items-center gap-1 control-label">
                        <div class="rounded-full bg-black w-3 h-3"></div>
                        <span>フィードバック待ち</span>
                    </div>
                </div>
            </div>
           
            <Reservation :show-container="false"/>
        </div>
    </div>
</template>

<script setup>
    import {computed, onMounted, ref} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Reservation from '@/components/for-students/Reservations.vue'

    const route = useRoute()
    const store = useStore()
    const categories = computed(() => store.state.global.categories)
    const user = computed(() => store.state.global.user)

    const howToBookALessonTab = true

    onMounted(async () => {
        await store.dispatch('getCategoriesByRestriction', 'online+lesson');
    })

</script>

<style scoped>

</style>