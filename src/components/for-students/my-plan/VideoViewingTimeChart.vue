<template>
	<div :class="wrapper">
		<div class="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-2 mb-5">
			<h2 class="font-[600] text-[20px] leading-[27px] tracking-[0.1em] text-black">動画視聴時間</h2>
			<div class="flex gap-3">
				<div class="flex flex-col">
					<span class="font-[400] text-[10px] leading-[15px] tracking-[0.05em] text-gray-600">Daily average</span>
					<span class="control-label leading-[19px] text-black">{{ averageDailyTimes }}</span>
				</div>
				<div class="flex flex-col">
					<span class="font-[400] text-[10px] leading-[15px] tracking-[0.05em] text-gray-600">Total this week</span>
					<span class="control-label leading-[19px] text-black">{{ averageTotalTimes }}</span>
				</div>
			</div>
		</div>

		<div class="flex w-full flex-col lg:flex-row gap-2 mb-5 items-center">
			
			<div class="w-full lg:w-2/6">
				<DropDown 
					:options="categoryOptions"
					placeholder="コース"
					wrapper-class="h-[40px] w-full lg:w-[200px]" 
					input-class="border-none"
					id="ddlCourses"
					@onChange="onChangeCategory"
				/>
			</div>
			
			<div class="w-2/6 hidden lg:flex justify-center">
				<DatePickerInterval
					v-model="range"
					:type="rangeType"
					@onChange="onChangeRange"
				/>
			</div>	
			
			<div class="flex justify-end w-full lg:w-2/6">
				<DropDown
					v-model="rangeType"
					:options="rangeOptions"
					placeholder="範囲を選択"
					wrapper-class="h-[40px] w-full lg:w-1/3" 
					input-class="border-none"
					id="ddlRanges"
					@onChange="onChangeRangeType"
				/>
			</div>
			

			<div class="w-full flex justify-center items-center lg:hidden">
				<DatePickerInterval 
					v-model="range"
					:type="rangeType"
					@onChange="onChangeRange"
				/>
			</div>
			
		</div>

		<div class="hidden lg:flex w-full h-full">
			<div v-if="!renderComponent" class="flex justify-center items-center w-full h-[calc(60vh-52px)]">
				<Spinner spinner-color="#1F70D2"/>
			</div>
			<vue3-chart-js v-if="renderComponent" :height="100"  v-bind="{ ...barChart }" />
		</div>

		<div class="flex lg:hidden flex w-full h-full">
			<div v-if="!renderComponent" class="flex justify-center items-center w-full h-[calc(60vh-60px)]">
				<Spinner spinner-color="#1F70D2"/>
			</div>
			<vue3-chart-js v-if="renderComponent" :height="300"  v-bind="{ ...barChart }" />
		</div>
	</div>
	
</template>

<script setup>
	import DropDown from '@/components/common/DropDown.vue'
	import DatePickerInterval from '@/components/common/DatePickerInterval.vue'
	import { useStore } from 'vuex'
	import { computed, ref, onMounted, nextTick, watch, reactive } from 'vue'
	import { categoryRestrictionOptions } from '../../../helpers/dropdown'
	import Spinner from '@/components/Spinner.vue'
	import Vue3ChartJs from "@j-t-mcc/vue3-chartjs";
	import moment from 'moment'

	const props = defineProps({
		class: {
			type: String,
			default: null
		},
		user: {
			type: Object,
			default: null
		}
	})

	const wrapper = computed(() => {
		return [
			'flex flex-col bg-white',
			props.class
		]
	})

	const computedProps = reactive({
		user: computed(() => {
            return props.user ? props.user : store.state.global.user
        }),
	})

	const store = useStore()
	const categoryOptions = ref([])
	const watchTimeCategory = ref(null)

	const filters = ref({
		start_date: moment().startOf('week').format('MM/DD/YYYY').toString(),
		end_date: moment().endOf('week').format('MM/DD/YYYY').toString()
	})

	const rangeOptions = ref([
		{value:1, text: '週'},
		{value:2, text: '月'}
	])
	const chartColors = ref([
		"#1F70D2",
		"#F2AD24",
		"#20C98C"
	])

	const rangeType = ref(null)
	const range = ref(null)
	const currentRange = ref([])
	const renderComponent = ref(true)
	const watchHistoryData = ref([])
	const watchHistoryTotals = ref([])
	const averageDailyTimes = ref('0h 0m')
	const averageTotalTimes = ref('0h 0m')

	const dataSets = ref([])

	const barChart = {
		type: "bar",
		options: {
			min: 0,
			max: 100,
			responsive: true,
			plugins: {
				legend: {
					position: "bottom",
				},
			},
			scales: {
				x: {
					stacked: true
				},
				y: {
					stacked: true,
					suggestedMax: 3,
					title: {
						display: true,
						text: 'Hours'
					}
				}
			}
		},
		data: {
			labels: [],
			datasets: [],
		},
	}

	async function forceRerender(){
		await nextTick()
		renderComponent.value = true
	}

	async function generateLabels(){
		let results = []
		currentRange.value = []

		for (let m = moment(filters.value.start_date, "MM/DD/YYYY"); m.diff(filters.value.end_date, 'days') <= 0; m.add(1, 'days')) {
			results.push(m.format('ddd MM/DD'))
			currentRange.value.push(m.format("YYYY-MM-DD"))
		}
		
		
		return results
	}

	async function onChangeRange(e){
		filters.value.start_date = e.from
		filters.value.end_date = e.to
		await loadData()
	}

	async function onChangeRangeType() {
		if(rangeType.value == 1) {
			filters.value.start_date = moment().startOf('week').format('MM/DD/YYYY').toString()
			filters.value.end_date = moment().endOf('week').format('MM/DD/YYYY').toString()
		}

		if(rangeType.value == 2) {
			filters.value.start_date = moment().startOf('month').format('MM/DD/YYYY').toString()
			filters.value.end_date = moment().endOf('month').format('MM/DD/YYYY').toString()
		}
		loadData()
	}

	async function onChangeCategory(e) {
		watchTimeCategory.value = e;
		loadData()
	}

	async function getWatchHistory () {
		renderComponent.value = false
		watchHistoryData.value = []
		watchHistoryTotals.value = []

		let queryParams = {
			for_graph: 1,
			start_date: filters.value.start_date,
			end_date: filters.value.end_date,
			category_id: watchTimeCategory.value
		}

		await axios.get('/v2/students/'+ computedProps.user.uuid + '/watch-history',{params: queryParams}).then((response) =>{
			watchHistoryData.value = response.data
			dataSets.value = []
			
			response.data.forEach((item, iIndex) => {
				if(!dataSets.value.find((object) => { return object.label === item.name})) {
					dataSets.value.push({
						label: item.name,
						data: []
					})
				}

				currentRange.value.forEach((date, index) => {
					if(moment(date).format("YYYY-MM-DD") == item.wh_date) {
						dataSets.value.find((object) => {
							if(object.label === item.name) {
								object.data[index] = ((item.wh_sum / 60) / 60).toFixed(2) //convert to hours and round up to 2 dec
							}
						})

						// for getting averages
						if(watchHistoryTotals.value[index] === undefined) {
							watchHistoryTotals.value[index] = parseFloat(item.wh_sum)
						} else {
							watchHistoryTotals.value[index] = parseFloat(watchHistoryTotals.value[index]) + parseFloat(item.wh_sum)
						}
					} else {
						dataSets.value.find((object) => {
							if(object.label === item.name) {
								if(object.data[index] === undefined) {
									object.data[index] = 0
								}
							}
						})

						// for getting averages
						if(watchHistoryTotals.value[index] === undefined) {
							watchHistoryTotals.value[index] = 0
						}
					}
				})
			})

			dataSets.value.forEach((item, index) => {
				item.backgroundColor = chartColors.value[index]
			})
			barChart.data.datasets = dataSets.value
			
        }).catch((error =>{

        }));
	}

	async function getAverageTimes() {
		if(watchHistoryTotals.value.length != 0) {
			// average daily
			let avgSeconds = watchHistoryTotals.value.reduce((a,b) => (a+b)) / watchHistoryTotals.value.length
			
			let avgDur = moment.duration(avgSeconds, 'seconds')
			let avgHours = Math.floor(avgDur.asHours())
			let avgMins  = Math.floor(avgDur.asMinutes()) - avgHours * 60
			averageDailyTimes.value = avgHours + 'h ' + avgMins + 'm'
	
			// total hours
			let totalSeconds = watchHistoryTotals.value.reduce((a,b) => (a+b))
			let totalDur = moment.duration(totalSeconds, 'seconds')
			let totalHours = Math.floor(totalDur.asHours())
			let totalMins  = Math.floor(totalDur.asMinutes()) - totalHours * 60
			
			averageTotalTimes.value = totalHours + 'h ' + totalMins + 'm'
		}
	}

	async function loadData() {
		barChart.data.datasets = []
		barChart.data.labels = []
		barChart.data.labels = await generateLabels()
		await getWatchHistory()
		await getAverageTimes()
		await forceRerender()
	}

	watch(() => range.value, async (newVal, oldVal) => {
	})

	onMounted(async () => {
		categoryOptions.value = await categoryRestrictionOptions('study+video')
		await loadData()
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