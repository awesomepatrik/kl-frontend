<template>
    <div class="flex w-full flex-col divide-y divide-gray-300 divide-bg-gray-300 border-b border-gray-300 mb-5">
        <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
            <span class="control-label leading-[20px] text-black">Course</span>
            <span class="control-label-bold leading-[20px] text-black">{{lesson.course}}</span>
        </div>
        <div class="flex justify-between items-center py-3 px-8">
            <span class="control-label leading-[20px] text-black">Subject</span>
            <span class="control-label-bold leading-[20px] text-black">{{lesson.subject}}</span>
        </div>
        <div class="flex justify-between items-center py-3 px-8">
            <span class="control-label leading-[20px] text-black">Date</span>
            <span class="control-label-bold leading-[20px] text-black">{{lesson.date}}</span>
        </div>

        <div class="flex justify-between items-center py-3 px-8">
            <span class="control-label leading-[20px] text-black">Time</span>
            <span class="control-label-bold leading-[20px] text-black">{{lesson.time}}</span>
        </div>
        <div class="flex justify-between items-center py-3 px-8 hidden">
            <span class="control-label leading-[20px] text-black">Zoom</span>
            <span class="text[13px] font-semibold text-blue-500">{{lesson.zoom_link}}</span>
        </div>
        <div v-if="showPointCosts.includes(route.name)" class="flex justify-between items-center py-3 px-8">
            <span class="control-label leading-[20px] text-black">Points Cost</span>
            <div class="flex items-center">
                <div class="flex items-center spacing-x-2">
                    <Coin/>
                    <span class="control-label-bold leading-[20px] text-black flex items-center ml-1"> {{lesson.points_from}}</span>
                </div>

                <div class="flex items-center mx-1">
                    <ArrowRight/>
                </div>

                <div class="flex items-center">
                    <Coin/>
                    <span class="control-label-bold leading-[20px] text-black flex items-center ml-1"> {{lesson.points_to}}</span>
                </div>
            </div>
        </div>

        <!-- TODO: if memo was done please redo it -->
        <!-- <div class="flex flex-col lg:flex-row justify-between gap-2 lg:gap-0 lg:items-center py-3 px-8">
            <span class="control-label leading-[20px] text-black">{{role === 'teacher'? "Student's Memo" : "レッスンメモ"}}</span>
            <input type="text" disabled class="control-label-bold leading-[20px] text-black w-64 focus:outline-none" :placeholder="role === 'teacher'? '' : '先生に質問したいことがあれば英語で書いてみよう！'"/>
        </div> -->
    </div>
</template>

<script setup>
    import Coin from '@/components/common/svg/Coin.vue'
    import ArrowRight from '@/components/common/svg/ArrowRight.vue'
    import { computed, ref } from 'vue'
    import { useStore } from 'vuex';
    import { useRoute } from 'vue-router';

    const store = useStore()
    const route = useRoute()
    const role = computed(() => store.state.global.role)
    const props = defineProps({
        lesson: {
            type: Object,
            default: {}
        }
    })

    const showPointCosts = ref([
        'lesson_reservation',
        'student_point_history',
        'admin_transactions'
    ])
</script>