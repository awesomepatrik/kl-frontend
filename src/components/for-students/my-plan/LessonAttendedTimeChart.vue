<template>
	<div :class="wrapper">
		<h2 class="font-[600] text-[20px] leading-[27px] tracking-[0.1em] text-black">レッスン受講数</h2>
		
		<div class="flex w-full flex-col lg:flex-row gap-2 items-center">
			<div class="w-full lg:w-2/6">
				<DropDown
					v-model="category_id"
					@onChange="categoryChanged" 
					:options="categoriesOptions"
					placeholder="コース"
					wrapper-class="h-[40px] w-full lg:w-[200px]"
					input-class="border-none"
					id="ddlCourses"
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
					wrapper-class="h-[40px] w-full lg:w-2/5" 
					input-class="border-none"
					id="ddlRanges"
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

		<div v-if="showSpinner" class="flex w-full  h-[calc(60vh-73px)] items-center justify-center mt-6">
			<Spinner spinner-color="#1F70D2"/>
		</div>

		<div v-else>
			<div class="hidden lg:flex w-full h-full">
				<vue3-chart-js v-if="renderComponent" :height="100"  v-bind="{ ...barChart }" />

			</div>

			<div class="flex lg:hidden w-full h-full">
				<vue3-chart-js v-if="renderComponent" :height="300"  v-bind="{ ...barChart }" />
			</div>
		</div>
	</div>
	
</template>

<script setup>
	import DropDown from '@/components/common/DropDown.vue'
	import DatePickerInterval from '@/components/common/DatePickerInterval.vue'
	import { categoryRestrictionOptions } from '../../../helpers/dropdown'
	import Vue3ChartJs from "@j-t-mcc/vue3-chartjs";
	import moment from 'moment'

	import { computed, ref, onMounted, nextTick, watch } from 'vue'
	import Spinner from '@/components/Spinner.vue'
	import { useStore } from 'vuex';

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
			'flex flex-col gap-6 bg-white',
			props.class
		]
	})

	const store = useStore()
	const user = computed(() => {
		return props.user ? props.user : store.state.global.user
	})

	const showSpinner = ref(false)
	const categoriesOptions = ref([])
	const rangeOptions = ref([
		{value:1, text: '週'},
		{value:2, text: '月'},
	])
	const category_id = ref(null)
	const rangeType = ref(null)
	const range = ref(null)
	const renderComponent = ref(true)
	const lessonAttendedList = ref([])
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
					stacked: true,
					ticks: {
						fontStyle: 'bold'        
					}
				},
				y: {
					stacked: true,
					ticks: {
						stepSize: 1,
						fontStyle: 'bold'        
					}
				}
			}
		},
		data: {
			labels: [],
			datasets: [
				{
					id: 2,
					label: "英語レッスン",
					backgroundColor: "#86BA05",
					data: [],
				},
				{
					id: 4,
					label: "ITレッスン",
					backgroundColor: "#1F70D2",
					data: [],
				},
				{
					id: 8,//no use but put to prevent error
					label: "Esport",
					backgroundColor: "#E53935",
					data: [],
				}, {
					id: 9,
					label: "パーソナル",
					backgroundColor: "#FF9900",
					data: [],
				}
			],
		},
	}

	async function forceRerender(){
		renderComponent.value = false
		await nextTick()
		renderComponent.value = true
		showSpinner.value = false
	}

	function generateLabels(){
		let results = []

		for (let m = moment(range.value.from, "MM/DD/YYYY"); m.diff(range.value.to, 'days') <= 0; m.add(1, 'days')) {
			results.push(m.format('ddd MM/DD'))
		}

		return results
	}

	function generateDataSets(){
		barChart.data.datasets = []
		categoriesOptions.value.forEach((item) => {
			barChart.data.datasets.push({
				id: item.value,
				label: item.text,
				backgroundColor: '#'+ Math.floor(Math.random()*16777215).toString(16),
				data:[]
			})
		})
	}

	function generateData(){
		barChart.data.datasets.forEach((item) => {
			item.data = generateGraphData(item)
			return item.data
		})
	}

	function generateGraphData(item){
		let results = []
		let count = 0
		if(lessonAttendedList.value.length > 0 && lessonAttendedList.value ){
			for (let m = moment(range.value.from, "MM/DD/YYYY"); m.diff(range.value.to, 'days') <= 0; m.add(1, 'days')) {			
				lessonAttendedList.value.forEach(lesson => {
					if( (moment(lesson.start).format('YYYY-MM-DD') == m.format('YYYY-MM-DD')) && (lesson.category_id == item.id) )	{
						count++
					}			 
				})
				results.push(count)
				count = 0
			}
		}
		
		return results
	}

	async function commonProcess() {
		showSpinner.value = true
		await getAttendedList()				
		barChart.data.labels = generateLabels()
		generateData()
		await forceRerender()
	}

	async function onChangeRange(){
		await commonProcess()
	}

	watch(() => range.value, async (newVal, oldVal) => {
		await commonProcess()
	})

	async function categoryChanged(e) {
		category_id.value = e
		await commonProcess()
	}

	async function getAttendedList() {
		let params = {
			from: moment(new Date(range.value.from)).format('YYYY-MM-DD'),
			to: moment(new Date(range.value.to)).format('YYYY-MM-DD'),
			category_id: category_id.value ?? 0,
		}

		await axios.get('/v2/stats/' + user.value.uuid + '/lessons-attended-list', {params: params} ).then(async (response) => {
			lessonAttendedList.value = response.data
		})
	}

	onMounted(async () => {
		categoriesOptions.value = await categoryRestrictionOptions('online+lesson')
		// generateDataSets() remove random
		generateGraphData()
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