<template>
    <div class="flex flex-col w-full">
        <div class="flex flex-col lg:flex-row w-full lg:space-x-5 space-y-3 lg:space-y-0">
            <div class="w-full border-none space-y-3">
                <vue-collapsible-panel :expanded="howToUseAMentoringTab"
                    class=" rounded-lg bg-white border border-default-border text-black"
                    @click="howToUseAMentoringTab =! howToUseAMentoringTab"
                    id="howToBookTab"
                >
                    <template #title>
                        <h1 class="mx-1 lg:mx-4 control-label tracking-[0.1em] text-black"> メンタリングとは </h1>
                    </template>
                    <template #content>
                        <div class="flex w-full">
                            <div class="flex flex-col lg:flex-row w-full gap-4 border-t border-gray-300 py-5 mx-1 lg:mx-4 -mt-2">
                                <div class="flex flex-col w-full bg-control-blue rounded-lg py-3 px-8">
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">消費チケット：</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">1枚</span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">所要時間：</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">50分</span>
                                    </div>
                                    <div class="w-full h-full space-x-1">
                                        <span class="control-label-bold leading-[35px] tracking-[0.1em] w-auto">概要：</span>
                                        <span class="control-label leading-[35px] tracking-[0.1em] w-full">ITまたは英語に精通した専属のメンターが、マンツーマンの対話形式で目標設定、目標の実現に向けた課題の明確化、学習計画の作成、日々の学習をサポートいたします。
    メンタリングを通じ、「将来自分のなりたい姿をイメージすることができない」、「将来の目標実現に向けて何をすべきかわからない」、「学習のモチベーションを維持することが難しい」といった課題を解決することができます。</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>
        </div>
        <div class="content-section w-full bg-white mt-6">
            <MentoringReservation :show-container="false"/>
        </div>
    </div>
</template>

<script setup>
    import {computed, onMounted, ref} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import MentoringReservation from '@/components/for-students/MentoringReservations.vue'

    const route = useRoute()
    const store = useStore()
    const user = computed(() => store.state.global.user)

    const howToUseAMentoringTab = false

    onMounted(async () => {
    })

</script>

<style scoped>

</style>