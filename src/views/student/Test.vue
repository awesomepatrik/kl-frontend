<template>
<div class="mb-2">
	<div class="w-full">
        <div class="flex mb-4">
            <h2 class="flex text-[20px] font-[600] text-black tracking-[0.1em] ">テスト： {{ testQuestionare.title }}</h2>
        </div>
        <ul class="w-full overflow-hidden overflow-y-auto mb-8">
            <li class="p-4 lg:p-6 rounded-md mb-4 border border-default-border bg-white" v-for="(item, index) in testQuestionare.questions" :key="index">
                <p class="control-label-bold leading-[22px]">{{ item.question }}</p>
                <div class="grid grid-cols-12 gap-2 mt-3 px-4 w-full items-center">
                    <div class="flex col-span-6 lg:col-span-3"  v-for="(choice, j) in item.choices" :key="j">
                        <input type="radio" class="cursor-pointer" :name="'question_'+index" :id="'choice_'+j"> 
                        <label :for="'choice_'+j" class="ml-3 control-label leading-[18px] cursor-pointer">{{ choice }}</label>
                    </div>
                </div>
            </li>
        </ul>
        <div class="text-center">
            <router-link :to="{name: 'test_result'}" class="text-sm text-white bg-blue-600 hover:bg-blue-700 py-3 rounded-md px-16">
                回　答
            </router-link>
        </div>
    </div>
</div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, watch, onMounted } from 'vue'
import $ from 'jquery'

const store = useStore()
const testQuestionare = computed(() => store.state.student.testQuestionare)

onMounted(() => {
    // Get questionare
	store.dispatch('getTestQuestionare')
})

</script>