<template>
    <div class="flex flex-col w-full lg:w-auto items-end h-full">
        <button @click="openFilter =! openFilter" class="flex items-center bg-control-blue justify-center rounded-lg border border-default-border w-full lg:w-[95px] h-[40px] control-label gap-1">
            <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.10557 1.72252L6.37601 7.86142C6.45482 7.95193 6.49861 8.06767 6.49945 8.18768V11.9165C6.49894 11.9688 6.51495 12.0198 6.5452 12.0624C6.57546 12.105 6.6184 12.137 6.66789 12.1537L9.17264 12.9872C9.21008 12.9997 9.24996 13.0031 9.28898 12.9971C9.328 12.9912 9.36503 12.976 9.397 12.9528C9.42896 12.9296 9.45494 12.8992 9.47277 12.8639C9.4906 12.8287 9.49978 12.7898 9.49952 12.7503V8.18768C9.5008 8.06747 9.54515 7.9517 9.62453 7.86142L14.8934 1.72252C14.9479 1.65906 14.9831 1.5813 14.9947 1.49847C15.0064 1.41564 14.994 1.33121 14.9592 1.25517C14.9243 1.17914 14.8684 1.11469 14.798 1.06946C14.7276 1.02424 14.6458 1.00013 14.5621 1H1.43839C1.35461 0.999833 1.27254 1.02372 1.20195 1.06883C1.13135 1.11394 1.07519 1.17837 1.04013 1.25446C1.00508 1.33056 0.992614 1.41511 1.00421 1.49809C1.01581 1.58106 1.05099 1.65895 1.10557 1.72252Z" stroke="#051222" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Filters
        </button>
        
        <div @click.self="clickedOutside" class="fixed top-[0px] right-0 w-screen top-12 transition ease-in-out h-screen flex justify-end backdrop-blur-sm z-30" :class="openFilter ? 'translate-x-0' : 'translate-x-full'">
            <div class="flex flex-col overflow-auto  bg-white shadow-lg w-[300px] lg:w-[320px] h-full p-5 gap-3">
                <div class="flex justify-between w-full">
                    <h2 class="header-title mb-4">Filter</h2>
                </div> 

                <DropDown
                    v-model="filters.teacher_uuid"
                    :options="teacherOptionsArray" 
                    label="Teacher"
                    id="ddlTeacher" 
                    placeholder="Select Teacher"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />

                <DropDown
                    v-model="filters.student_uuid"
                    :options="studentNameEnOptionsArray"
                    label="Student Name (Alphabet)"
                    id="ddlStudent"
                    placeholder="Select Student Name"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />
                
                <DropDown
                    v-model="filters.student_uuid"
                    :options="studentNameJaOptionsArray"
                    label="Student Name (Japan)"
                    id="ddlStudent"
                    placeholder="Select Student Name"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />
                
                <DropDown
                    v-model="filters.student_uuid"
                    :options="studentEmailOptionsArray"
                    label="Student Email Address"
                    id="ddlStudent"
                    placeholder="Select Email Address"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />            

                <DropDown 
                    v-model="filters.available"
                    :options="statusOptions" 
                    label="Status"
                    id="ddlStatus"  
                    placeholder="Select Status"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />

                <DropDown
                    v-model="filters.category_id"
                    :options="categoryOptionsArray"  
                    label="Category"
                    id="ddlCategory"   
                    placeholder="Select Category"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                    @onChange = "categoryChange" 
                />

                <DropDown
                    v-model="filters.course_uuid" 
                    :options="courseOptions" 
                    label="Course"
                    id="ddlCourse"
                    placeholder="Select Course"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                    @onChange = "courseChange"
                />

                <DropDown
                    v-model="filters.subject_uuid"
                    :options="subjectOptions"
                    label="Subject"
                    id="ddlSubject"
                    placeholder="Select Subject"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                />

                <div v-if="selectedView == 1" class="flex flex-col w-full gap-2">
                    <label class="control-label tracking-[0.1em]">Date</label>
                    <div class="flex w-full gap-4">
                        <DatePicker
                            v-model="filters.start_date"
                            wrapper-class="w-full" 
                            placeholder="From"
                            input-class="h-[40px]"
                        />
                        <DatePicker
                            v-model="filters.end_date"
                            wrapper-class="w-full"
                            placeholder="To"
                            input-class="h-[40px]"
                        />
                    </div>
                </div>

                <div v-if="selectedView == 1" class="flex flex-col w-full gap-2">
                    <label class="control-label tracking-[0.1em]">Time</label>
                    <div class="flex w-full gap-4">
                        <DatePicker
                            v-model="timeFrom"
                            wrapper-class="w-full"
                            @onChange="timeFromChange" 
                            placeholder="From"
                            input-class="h-[40px]"
                            :is-time-picker="true"
                        />
                        <DatePicker
                            v-model="timeTo" 
                            wrapper-class="w-full"
                            @onChange="timeToChange"
                            placeholder="To"
                            input-class="h-[40px]"
                            :is-time-picker="true"
                        />
                    </div>
                </div>

                <div class="flex flex-col gap-2 w-full mt-2">
                    <ButtonInnerBlue @click="applyFilters" add-class="w-full h-[40px]">Apply Filters</ButtonInnerBlue>
                    <ButtonOuterBlue @click="clearFilters" add-class="w-full h-[40px]">Clear Filters</ButtonOuterBlue>
                </div>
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
    import moment from 'moment'
    import { ref, onMounted, watch, nextTick } from 'vue'
    import { useStore } from 'vuex'
    import { teacherUuidOptions, studentUuidOptions, studentUuidJaOptions, studentUuidEmailOptions, categoryOptions, courseByCategoryOptions, subjectByCourseOptions } from '../../../helpers/dropdown'

    export default {
        directives:{
            clickOutside: vClickOutside.directive
        },
        components:{
            DropDown, DatePicker, ButtonOuterBlue, ButtonInnerBlue,
        },
        props:{
            modelValue:{
                type: Object,
                default: null
            },
            selectedView:{
                type: Number,
                default: 1
            }
        },
        emits: ['update:modelValue', 'onChange'],
        setup( props, {emit} ){
            const store = useStore()

            const openFilter = ref(false)
            const filters = ref({
                teacher_uuid: null,
                student_uuid: null,
                available: null,
                category_id: null,
                course_uuid: null,
                subject_uuid: null,
                start_date: null,
                end_date: null,
                start_time: null,
                end_time: null
            })

            const teacherOptionsArray = ref([])
            const studentNameEnOptionsArray = ref([])
            const studentNameJaOptionsArray = ref([])
            const studentEmailOptionsArray = ref([])
            const statusOptions = ref([
                {value: 1, text: 'Not Reserved'},
                {value: 0, text: 'Reserved'}
            ])
            const categoryOptionsArray = ref([])
            const courseOptions = ref([])
            const subjectOptions = ref([])
            const timeFrom = ref(null)
            const timeTo = ref(null)


            function getFilters(){
                let currentObject = {
                    paginate: 1
                }

                Object.keys(filters.value).forEach((key) =>{
                    if(filters.value[key] !== null) currentObject[key] = filters.value[key]
                })

                return currentObject
            }

            function clickedOutside(){
                openFilter.value =! openFilter.value
            }

            function clearFilters(){
                Object.keys(filters.value).forEach((key) =>{
                    if( (key !== 'start_date') && (key !== 'end_date') ) {
                        filters.value[key] = null
                    } else if(props.selectedView == 1) {
                        filters.value[key] = null
                    }
                })
                emit('update:modelValue', getFilters())
            }

            function applyFilters(){
                emit('update:modelValue', getFilters())
                emit('onChange', getFilters())
                clickedOutside()
            }

            async function categoryChange(e){
                filters.value.course_uuid = null
                filters.value.subject_uuid = null

                if(e === null) return
                courseOptions.value = await courseByCategoryOptions(e)
            }

            async function courseChange(e){
                filters.value.subject_uuid = null

                if(e === null) return
                subjectOptions.value = await subjectByCourseOptions(e)
            }

            function timeFromChange(e){
                filters.value.start_time = null
                if(e)
                    filters.value.start_time = e.hours + ':' + e.minutes
            }

            function timeToChange(e){
                filters.value.end_time = null
                if(e)
                    filters.value.end_time = e.hours + ':' + e.minutes
            }

            onMounted(async () => {
                teacherOptionsArray.value = await teacherUuidOptions()

                const response = await axios.get('/v2/students')

                studentNameEnOptionsArray.value = response.data.map((item) =>{
                     return {
                        value: item.uuid,
                        text: item.name_en
                    }
                });

                studentNameJaOptionsArray.value = response.data.map((item) =>{
                    return {
                        value: item.uuid,
                        text: item.name_ja
                    }
                });

               studentEmailOptionsArray.value = response.data.map((item) =>{
                    return {
                        value: item.uuid,
                        text: item.email
                    }
                });
                
                categoryOptionsArray.value = await categoryOptions()
            })

            watch(() => props.modelValue, async (newVal, oldVal) =>{
                filters.value.teacher_uuid = newVal.teacher_uuid
                filters.value.student_uuid = newVal.student_uuid                
                filters.value.available = newVal.available ? parseInt(newVal.available) : null

                if(newVal.category_id){
                    courseOptions.value = await courseByCategoryOptions(parseInt(newVal.category_id))
                    filters.value.category_id = parseInt(newVal.category_id)
                } else {
                    filters.value.category_id = null
                }

                if(newVal.course_uuid){
                    subjectOptions.value = await subjectByCourseOptions(newVal.course_uuid)
                    filters.value.course_uuid = newVal.course_uuid
                } else {
                    filters.value.course_uuid = null
                }

                filters.value.subject_uuid = newVal.subject_uuid

                if(newVal.start_date) filters.value.start_date = newVal.start_date
                if(newVal.end_date) filters.value.end_date = newVal.end_date
                if(newVal.start_time){
                    filters.value.start_time = newVal.start_time
                    timeFrom.value = {
                        hours: parseInt(newVal.start_time.split(':')[0]),
                        minutes: parseInt(newVal.start_time.split(':')[1])
                    }
                } 
                if(newVal.end_time){
                    filters.value.end_time = newVal.end_time
                    timeTo.value = {
                        hours: parseInt(newVal.end_time.split(':')[0]),
                        minutes: parseInt(newVal.end_time.split(':')[1])
                    }
                }
            })

            return{
                props,
                openFilter,
                filters,
                clickedOutside,
                clearFilters,
                applyFilters,
                teacherOptionsArray,
                studentNameEnOptionsArray,
                studentNameJaOptionsArray,
                studentEmailOptionsArray,
                statusOptions,
                categoryOptionsArray,
                courseOptions,
                subjectOptions,
                categoryChange,
                courseChange,
                timeFrom,
                timeTo,
                timeFromChange,
                timeToChange
            }
        }
    }
    


</script>