<template>
    <div  class="flex flex-col w-full lg:w-auto relative items-end">
        <button @click="openFilter =! openFilter" class="flex items-center bg-control-blue justify-center rounded-lg border border-default-border w-full lg:w-[95px] h-[40px] control-label gap-1">
            <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.10557 1.72252L6.37601 7.86142C6.45482 7.95193 6.49861 8.06767 6.49945 8.18768V11.9165C6.49894 11.9688 6.51495 12.0198 6.5452 12.0624C6.57546 12.105 6.6184 12.137 6.66789 12.1537L9.17264 12.9872C9.21008 12.9997 9.24996 13.0031 9.28898 12.9971C9.328 12.9912 9.36503 12.976 9.397 12.9528C9.42896 12.9296 9.45494 12.8992 9.47277 12.8639C9.4906 12.8287 9.49978 12.7898 9.49952 12.7503V8.18768C9.5008 8.06747 9.54515 7.9517 9.62453 7.86142L14.8934 1.72252C14.9479 1.65906 14.9831 1.5813 14.9947 1.49847C15.0064 1.41564 14.994 1.33121 14.9592 1.25517C14.9243 1.17914 14.8684 1.11469 14.798 1.06946C14.7276 1.02424 14.6458 1.00013 14.5621 1H1.43839C1.35461 0.999833 1.27254 1.02372 1.20195 1.06883C1.13135 1.11394 1.07519 1.17837 1.04013 1.25446C1.00508 1.33056 0.992614 1.41511 1.00421 1.49809C1.01581 1.58106 1.05099 1.65895 1.10557 1.72252Z" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Filters
        </button>

        <div v-if="openFilter" v-click-outside="clickedOutside"  class="absolute flex flex-col bg-white shadow-lg w-full lg:w-[340px] p-5 rounded-md top-12 gap-3 z-10 border border-default-border">
            <DropDown
                v-model="filters.category"
                :options="categoryOptions"
                label="Category"
                placeholder="Select"
                id="ddlCategory"
            />

            <DropDown
                v-model="filters.location"
                :options="locationOptions"
                label="Location"
                placeholder="5 miles"
                id="ddlLocation"
            />

            <DatePicker
                v-model="filters.event_date"
                label="Date"
                placeholder="Any day"
                id="ddlDate"
            />

            <div class="flex flex-col gap-2 w-full mt-2">
                <ButtonInnerBlue @click="applyFilters" add-class="w-full h-[40px]">Apply Filters</ButtonInnerBlue>
                <ButtonOuterBlue @click="clearFilters" add-class="w-full h-[40px]">Clear Filters</ButtonOuterBlue>
            </div>
        </div>
    </div>
</template>

<script>
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from "@/components/common/ButtonInnerBlue.vue"
    import ButtonOuterBlue from "@/components/common/ButtonOuterBlue.vue"
    import vClickOutside from 'click-outside-vue3'
    import { onMounted, ref, watch } from 'vue'

    export default {
        directives:{
            clickOutside: vClickOutside.directive
        },
        components:{
            DropDown, ButtonOuterBlue, DatePicker, ButtonInnerBlue
        },
        props:{
            modelValue:{
                type: Object,
                default: null
            }
        },
        emits: ['update:modelValue', 'onChange'],
        setup( props, {emit} ){

            const openFilter = ref(false)
            const categoryOptions = ref([
                {value: 1, text: 'Language Learning'},
                {value: 2, text: 'Social Gathering'},
                {value: 3, text: 'Food and Drink'},
                {value: 4, text: 'Networking'},
                {value: 5, text: 'Cultural Exchange'}
            ])
            const locationOptions = ref([])
            const courseOptions = ref([])
            const filters = ref({
                category: null,
                location: null,
                event_date: null
            })

            function getFilters(){
                let currentObject = {
                    // paginate: 1
                }

                Object.keys(filters.value).forEach((key) =>{
                    if(filters.value[key] !== null) 
                        currentObject[key] = filters.value[key]
                })

                return currentObject
            }

            function clickedOutside(){
                openFilter.value =! openFilter.value
            }

            function clearFilters(){
                Object.keys(filters.value).forEach((key) =>{
                    filters.value[key] = null
                })
                emit('update:modelValue', getFilters())
            }

            function applyFilters(){
                emit('update:modelValue', getFilters())
                emit('onChange', getFilters())
                openFilter.value = false
            }

            watch(() => props.modelValue, (newVal, oldVal) =>{
                filters.value = newVal
            })

            return{
                props,
                categoryOptions,
                locationOptions,
                courseOptions,
                openFilter,
                filters,
                clickedOutside,
                clearFilters,
                applyFilters
            }
        }
    }
</script>