<template>
	<div class="flex items-center mb-5">
		<h2 class="font-[600] text-[20px] leading-[27px] mr-5 text-black">テスト結果</h2>
        <span class="px-4 py-0.5 border border-gray-300 rounded-md control-label leading-[18px] tracking-[0.1em] mr-3 text-black">IT</span>
        <span class="px-4 py-0.5 border border-gray-300 rounded-md control-label leading-[18px] tracking-[0.1em] text-black">英語</span>
	</div>
	<div class="flex flex-col xl:flex-row w-full justify-between mb-5 gap-4">
        <div class="w-full xl:w-4/12">
            <v-select class="style-chooser" :options="videoList" :reduce="videoList => videoList.id" label="title" v-model="selectedLesson"></v-select>
        </div>
        <button @click="emit('onClickTest')" class="text-sm text-white bg-blue-600 hover:bg-blue-700 py-1.5 px-4 rounded-md w-full xl:w-auto">
            テストを受ける
        </button>
	</div>
    <div class="grid grid-cols-12 gap-4 w-full min-h-max">
        <div class="col-span-12 xl:col-span-4 flex h-full w-full py-10 px-6 bg-white rounded-lg border border-default-border">
            <TestResultScore @onClickDetail="emit('onClickDetails')"/>
        </div>
        <div class="content-section col-span-12 xl:col-span-8 flex w-full items-end h-full bg-white">
            <vue3-chart-js :height="300" v-bind="{ ...barChart }" />
        </div>
    </div>
</template>


<script setup>
    import { useStore } from 'vuex'
    import { computed, ref, onMounted } from 'vue'
    import Vue3ChartJs from "@j-t-mcc/vue3-chartjs"
    import TestResultScore from '@/components/for-students/TestResultScore.vue'

    const store = useStore()
    const videoList = computed(() => store.state.student.videoList)
    const selectedLesson = ref(1)
    const filterOptions = ref(['週', '月', '全体'])
    const selectedFilter = ref('月')
    const emit = defineEmits([ 'onClickDetails','onClickTest'])

    const barChart = {
        type: "bar",
        options: {
            min: 0,
            max: 100,
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        display: false,
                    }
                }
            },
            offset: false,
            barThickness: 40
        },
        data: {
            labels: ["Photoshop 10/20", "Wordpress 15/20", "HTML 15/20"],
            datasets: [
                {
                    backgroundColor: ["#20C98C", "#F2AD24", "#B64CE9"],
                    data: [2, 4, 3],
                },
            ],
        },
    }

    onMounted(() => {
        // Get lessons
        store.dispatch('getVideoList')
    })
</script>

<style>
.v-select .vs__selected-options {
    flex-wrap: nowrap;
	max-width: calc(100% - 25px);
}
.style-chooser .vs__search::placeholder,
.style-chooser .vs__dropdown-toggle,
.style-chooser .vs__dropdown-menu {
  background: #e6e8ea;
  border: none;
  color: #394066;
  text-transform: lowercase;
  font-variant: small-caps;
  border: solid 1px #b7b8be;
}

.style-chooser .vs__clear,
.style-chooser .vs__open-indicator {
  fill: #bdc3c7;
}
</style>