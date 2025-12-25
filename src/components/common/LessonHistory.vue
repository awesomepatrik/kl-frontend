<template>
    <div class="w-full relative">
        <div class="flex w-full justify-between items-end">
            <DropDown 
                v-model="filters.per_page"
                :options="[
                    { value:10, text: '10' },
                    { value:50, text: '50'},
                    { value:100, text: '100'}
                ]"
                @onChange="onChangeLimit"
                id="dddlLimit"
                wrapper-class="w-[100px]"
                input-class="h-[40px]"
                placeholder="Limit"
                label="Limit"

            />
            <div class="flex gap-3">
                <ButtonInnerBlue @click="gotoCreateFeedback()" add-class="h-[40px] w-full lg:w-[160px] px-0 items-center">
                    <span class="w-full text-center">Create a Feedback</span>
                </ButtonInnerBlue>

                <LessonHistoryFilter v-model="filters" @onChange="onChangeFilter"/>
            </div>
        </div>

        <TableLayout :show-spinner="showSpinner" :columns="columns">
            <template #rows >
                <tr class="shadow-sm" v-for="item in data" :key="item.id">
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-l border-b border-default-border">
                        {{item.id}} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-b border-default-border">
                        {{ moment(item.date).format('YYYY-MM-DD') }} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.period_start ? moment(item.period_start).format('HH:mm') + ' - ' + moment(item.period_end).format('HH:mm') : '' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.assigned_teacher ? item.assigned_teacher.name_en : 'None' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.course ? item.course.name : 'None' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.subject ? item.subject.name : 'None' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.topics?.length ? item.topics[0].name : 'None' }}
                    </td>
                    <td class="control-label h-[50px] p-2 border-t  border-t border-r border-b border-default-border">
                        <div class="flex gap-3">
                            <button @click="toggleDetailsModal(item)" class="text-sm px-3 py-1 border border-default-border rounded-md">Detail</button>
                            <button @click="gotoCreateFeedback(item)" class="text-sm px-3 py-1 border border-default-border rounded-md">Edit</button>
                        </div>
                    </td>
                </tr>
            </template>
        </TableLayout>

        <div v-if="!showSpinner && data.length == 0"  class="flex w-full items-center justify-center control-label-bold">
            - No Results -
        </div>
        
        <Pagination :pagination="paginationLinks" @paginate="paginate"/>
    </div>

    <ModalContainer :is-open="openDetailsModal" :close-click="toggleDetailsModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <h2 class="header-title text-center mb-5">Detail Information</h2>

        <div v-if="selectedItem" class="flex w-full">
            <div class="flex w-full flex-col">
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Date</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{  moment(selectedItem.date).format('YYYY-MM-DD') }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Period</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.period_start ?  moment(selectedItem.period_start).format('HH:mm') + ' - ' + moment(selectedItem.period_end).format('HH:mm') : '' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Lesson Type</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.lesson_type }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Assigned Teacher</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.assigned_teacher ? selectedItem.assigned_teacher.name_en : 'None' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Course</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.course ? selectedItem.course.name  : 'None'}}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Subject</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.subject ? selectedItem.subject.name : 'None' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Topic</span>
                    <template v-if="selectedItem.topics">
                        <span v-for="(item, index) in selectedItem.topics" :key="index" class="control-label leading-[20px] text-black ml-2">{{ item.name }}</span>
                    </template>
                </div>
            </div>

            <div class="flex w-full flex-col">
                <div class="flex flex-col py-3 px-8 gap-2">
                    <span class="control-label-bold leading-[20px] text-black">- Student</span>
                    <div class="flex flex-col pl-2">
                        <span class="control-label-bold text-black">- Attended</span>
                        <span v-for="(item, index) in selectedItem.present_student_ids" :key="index" class="control-label text-black ml-2"> {{ studentValues.find(x => x.value === item).text }}</span>
                    </div>
                    <div class="flex flex-col pl-2">
                        <span class="control-label-bold text-black">- Late</span>
                        <span v-for="(item, index) in selectedItem.late_student_ids" :key="index" class="control-label text-black ml-2"> {{ studentValues.find(x => x.value === item).text }}</span>
                    </div>
                    <div class="flex flex-col pl-2">
                        <span class="control-label-bold text-black">- Absent</span>
                        <span v-for="(item, index) in selectedItem.absent_student_ids" :key="index" class="control-label text-black ml-2"> {{ studentValues.find(x => x.value === item).text }}</span>
                    </div>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Next Lesson</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.next_lesson_notes ? selectedItem.next_lesson_notes : 'None' }}</span>
                </div>
        
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Lesson Progress & Homework</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.progress_and_homework_notes ? selectedItem.progress_and_homework_notes  : 'None' }}</span>
                </div>
                <div class="flex flex-col justify-between py-3 px-8">
                    <span class="control-label-bold leading-[20px] text-black">- Comment</span>
                    <span class="control-label leading-[20px] text-black ml-2">{{ selectedItem.comments ? selectedItem.comments : 'None' }}</span>
                </div>
            </div>
        </div>
        
    </ModalContainer>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import LessonHistoryFilter from '@/components/common/filters/LessonHistoryFilter.vue'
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

    const columns = columnHeaders().lesson_history;
    const data = ref([])
    const filters = ref({
        date: null,
        assigned_teacher_id: null,
        student_id: null,
        course_id: null,
        subject_id: null,
        per_page: 10,
        sort_by: 'date',
        sort_dir: 'desc',
        email:null,
    })
    const paginationLinks = ref({})
    const showSpinner = ref(false)
    const showSpinnerStudent = ref(false)
    const openDetailsModal = ref(false)
    const selectedItem = ref(null)
    const studentValues = ref([])

    function gotoCreateFeedback(item = null) {
        router.push({
            name: user.role + '_lesson_feedback',
            params: { uuid: item != null ? item.uuid : 0 }
        })
    }

    function toggleDetailsModal(item = null){
        openDetailsModal.value =! openDetailsModal.value
        selectedItem.value = item
    }

    function paginate(e){
        filters.value.page = e.current_page
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function onChangeLimit(e){
        filters.value.per_page = e ? e : 10
        filters.value.page = 1
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function onChangeFilter(e){
        filters.value.sort_by = 'date'
        filters.value.sort_dir = 'desc'
        filters.value.per_page = 10
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function createQueryParams(){
        const numericValues = ['assigned_teacher_id', 'sub_teacher_id', 'student_id', 'course_id', 'subject_id', 'paginate', 'page', 'per_page']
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
        const numericValues = ['assigned_teacher_id', 'sub_teacher_id', 'student_id', 'course_id', 'subject_id', 'paginate', 'page', 'per_page']
        
        if(Object.keys(route.query).length > 0){
            Object.keys(route.query).forEach((key) => {
                if(route.query[key] && numericValues.includes(key)) filters.value[key] = parseInt(route.query[key])
                else if(route.query[key]) filters.value[key] = route.query[key]
            })
        }else{
            filters.value.paginate = 1
            filters.value.page = 1
            filters.value.per_page = 10
            filters.value.sort_by = 'date'
            filters.value.sort_dir = 'desc'
        }
    }

    async function getLogs(){
        showSpinner.value = true

        data.value = []
        await axios.get('/v2/feedback-log', {params: filters.value}).then((response) => {
            paginationLinks.value = response.data.logs
            data.value = response.data.logs.data
        })
        showSpinner.value = false
        
    }

    onMounted(async () => {
        getQueryParams()
        getLogs()

        showSpinnerStudent.value = true
        studentValues.value = await studentIdOptions()
        showSpinnerStudent.value = false
    })

    watch(() => route.query, (newVal, oldVal) => {
        getQueryParams()
        getLogs()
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