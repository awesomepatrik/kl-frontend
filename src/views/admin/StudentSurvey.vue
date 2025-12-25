<template>
    <div class="w-full relative">
        <div class="flex w-full justify-between items-end">
            <h2 class="header-title leading-[27.24px] mb-5">Student Survey</h2>            

            <div class="flex gap-3">
                <StudentSurveyFilter v-model="filters" @onChange="onChangeFilter"/>
            </div>
        </div>

        <TableLayout :show-spinner="showSpinner" :columns="columns">
            <template #rows >
                <tr class="shadow-sm" v-for="item in data" :key="item.id">
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-l border-b border-default-border">
                        {{ item.id }} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-b border-default-border">
                        {{ moment(item.lesson_date).format('YYYY-MM-DD') }} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.lesson_start ? moment(item.lesson_start).format('HH:mm') + ' - ' + moment(item.lesson_end).format('HH:mm') : '' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.teacher_id ? item.teacher.name_en : 'None' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.course ? item.course.name : 'None' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.lesson_ratings }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.curriculum_ratings }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.student_id ? item.student.name_en : 'None' }}                        
                    </td>
                    <td class="control-label h-[50px] p-2 border-t  border-t border-r border-b border-default-border">
                        <div class="flex gap-3">
                            <button @click="toggleDetailsModal(item)" class="text-sm px-3 py-1 border border-default-border rounded-md">Detail</button>
                        </div>
                    </td>
                </tr>
                <tr v-if="!showSpinner && data.length !== 0" class="shadow-sm">
                    <td class="control-label-bold p-2" colspan="4"></td>
                    <td class="control-label-bold p-2">Total Ratings ===></td>
                    <td class="control-label-bold p-2">{{ total.lesson }}</td>
                    <td class="control-label-bold p-2">{{ total.curriculum }}</td>
                    <td class="control-label-bold p-2" colspan="2"></td>
                </tr>
            </template>
        </TableLayout>

        <div v-if="!showSpinner && data.length == 0" class="flex w-full items-center justify-center control-label-bold">
            - No Results -
        </div>
        
        <Pagination :pagination="paginationLinks" @paginate="paginate" v-else/>
    </div>

    <ModalContainer :is-open="openDetailsModal" :close-click="toggleDetailsModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <h2 class="header-title text-center mb-5">Detail Information</h2>

        <div v-if="selectedItem" class="flex w-full mb-10">
            <div class="flex w-full flex-col">
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Date</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{  moment(selectedItem.lesson_date).format('YYYY-MM-DD') }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Time</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.lesson_start ?  moment(selectedItem.lesson_start).format('HH:mm') + ' - ' + moment(selectedItem.lesson_end).format('HH:mm') : '' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Teacher</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.teacher.name_en }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Course</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.course ? selectedItem.course.name  : 'None'}}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Student</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.student.name_en }}</span>
                </div>
            </div>

            <div class="flex w-full flex-col">
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Lesson Ratings</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.lesson_ratings ? selectedItem.lesson_ratings : 'None' }}</span>
                </div>        
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Lesson Comments</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.lesson_comments ? selectedItem.lesson_comments : 'None' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Curriculum Ratings</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.curriculum_ratings ? selectedItem.curriculum_ratings : 'None' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Curriculum Comments</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.curriculum_comments ? selectedItem.curriculum_comments : 'None' }}</span>
                </div>
            </div>
        </div>
        
    </ModalContainer>
</template>

<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import StudentSurveyFilter from '@/components/common/filters/StudentSurveyFilter.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { columnHeaders } from '../../helpers/table-columns'
    import { studentIdOptions } from '../../helpers/dropdown'
    import { onMounted, ref, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import moment  from 'moment'
    import { useStore } from 'vuex'

    const router = useRouter()
    const route = useRoute()
    const store = useStore()
    const user = store.state.global.user;

    const columns = columnHeaders().student_survey;
    const data = ref([])
    const filters = ref({
        start_date: null,
        end_date: null,
        teacher_id: null,
        student_id: null,
        course_id: null,
        per_page: 10,
        sort_by: 'lesson_date',
        sort_dir: 'desc'
    })
    const paginationLinks = ref({})
    const showSpinner = ref(false)
    const openDetailsModal = ref(false)
    const selectedItem = ref(null)
    const studentValues = ref([])

    const total = ref({
        lesson: 0,
        curriculum: 0
    })

    function toggleDetailsModal(item = null){
        openDetailsModal.value =! openDetailsModal.value
        if (openDetailsModal.value) selectedItem.value = item
    }

    function paginate(e){
        filters.value.page = e.current_page
        
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function onChangeFilter(e){
        filters.value.sort_by = 'lesson_date'
        filters.value.sort_dir = 'desc'
        filters.value.per_page = 10
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function createQueryParams(){
        const numericValues = ['teacher_id', 'student_id', 'course_id', 'paginate', 'page', 'per_page']
        let param = {}
        
        Object.keys(filters.value).forEach((key) => {
            if(filters.value[key] && numericValues.includes(key))
                param[key] = parseInt(filters.value[key])
            else if(filters.value[key])
                param[key] = filters.value[key] 
        })

        param.paginate = 1
       
        return param
    }

    function getQueryParams(){
        const numericValues = ['teacher_id', 'student_id', 'course_id', 'paginate', 'page', 'per_page']
        
        if(Object.keys(route.query).length > 0){
            Object.keys(route.query).forEach((key) => {
                if(route.query[key] && numericValues.includes(key)) filters.value[key] = parseInt(route.query[key])
                else if(route.query[key]) filters.value[key] = route.query[key]
            })
        }else{
            filters.value.paginate = 1
            filters.value.page = 1
            filters.value.per_page = 10
            filters.value.sort_by = 'lesson_date'
            filters.value.sort_dir = 'desc'
        }
    }

    async function getSurveys(){
        showSpinner.value = true

        data.value = []
        await axios.get('/v2/survey-feedback-rating', {params: filters.value}).then((response) => {
            paginationLinks.value = response.data.surveys
            data.value = response.data.surveys.data

            total.value.lesson = 0
            total.value.curriculum = 0
            data.value.forEach((item, index) => {
                total.value.lesson += item.lesson_ratings
                total.value.curriculum += item.curriculum_ratings
            })
        })

        showSpinner.value = false        
    }

    onMounted(async () => {
        filters.value.paginate = 1
        onChangeFilter()
        getSurveys()

        showSpinner.value = true
        studentValues.value = await studentIdOptions()
        showSpinner.value = false
    })

    watch(() => route.query, (newVal, oldVal) => {
        getQueryParams()
        getSurveys()
    })
</script>

<style scoped>
    td:first-child,
    th:first-child {
        border-radius: 10px 0 0 10px;
    }
    td:last-child,
    th:last-child {
        border-radius: 0 10px 10px 0;
    }
</style>