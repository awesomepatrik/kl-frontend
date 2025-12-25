<template>
<div class="mb-2">
	<div class="w-full">
        <div class="flex mb-4">
            <h2 class="flex-1 text-2xl font-medium text-gray-900">テスト結果</h2>
        </div>
        <div class="content-container">
           
            <div class="flex flex-col xl:flex-row w-full items-center p-3  gap-6">

                <div class="flex flex-col w-full xl:w-auto border border-default-border rounded-lg px-5 py-10 ">
                     <div class="flex mx-auto mt-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                    </div>
                    <div class="flex w-full items-end justify-center mt-4 mb-5">
                        <h1 class="text-blue-700 text-7xl font-semibold">57</h1>
                        <h5 class="text-gray-500 ">/80</h5>
                    </div>
                    <div class="text-gray-400 text-sm text-center mb-5">
                        <p class="mb-2">
                            Result last 06/07/2021
                        </p>
                    </div>
                </div>
               
                 
                <div class="flex w-full xl:px-10 py-10 bar-chart justiy-center items-center">
                    <vue3-chart-js height="340"  v-bind="{ ...barChart }" />
                </div>
            </div>
        </div>
    </div>
</div>
</template>

<script setup>
import { useStore } from 'vuex'
import { ref, computed, watch, onMounted } from 'vue'
import Vue3ChartJs from "@j-t-mcc/vue3-chartjs"

const store = useStore()

const barChart = {
	type: "bar",
	options: {
		min: 0,
		max: 100,
		responsive: true,
        maintainAspectRatio: false,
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
		labels: ["Photoshop 10/20", "Wordpress 15/20", "HTML 15/20", "Photoshop 10/20", "Wordpress 15/20", "HTML 15/20", "Photoshop 10/20", "Wordpress 15/20", "HTML 15/20"],
		datasets: [
			{
				backgroundColor: ["#20C98C", "#F2AD24", "#B64CE9", "#20C98C", "#F2AD24", "#B64CE9", "#20C98C", "#F2AD24", "#B64CE9"],
				data: [2, 4, 3, 2, 4, 3, 2, 4, 3],
			},
		],
	},
}

</script>

<style scoped>
    .bar-chart > canvas{
        width:100% !important;
    }
</style>