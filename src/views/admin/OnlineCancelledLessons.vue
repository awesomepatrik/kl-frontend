<template>
    <div class="flex flex-col w-full min-h-[430px]">
        <div class="flex flex-col lg:flex-row justify-between items-center mb-5 gap-3">
            <div class="flex flex-col lg:flex-row w-full lg:items-center gap-4">
                <h2 class="header-title ">Online Cancelled Lesson</h2>
            </div>
            <AdminCancelledLessonFilter v-model="filters" @onChange="filterChange" />
        </div>

        <div class="content-container">
            <div v-if="showListSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <template v-else-if="!showListSpinner && cancelledLessonList.length > 0" >
                <TableLayout :show-spinner="showListSpinner" :columns="columns" :sort="sort" @onSort="sortChange">
                    <template #rows>
                        <tr class="shadow-sm" v-for="item in cancelledLessonList" :key="item.id">
                            <td class="control-label h-[50px] border-t px-2 border-t-default-border border-b border-b-default-border rounded-l-[10px] lg:h-[48px] border-l-[6px] py-4 whitespace-nowrap border-pink-600">
                                {{ item.ref }}
                            </td>
                            <td class="h-[50px] p-2 border-t  border-b border-default-border">
                                <div class="flex flex-col">
                                    <span class="control-label">{{ item.reservee.code ?? '' }}</span>
                                    <span class="control-label">{{ item.reservee.email ?? '' }}</span>
                                </div>
                            </td>
                            <td class="h-[50px] p-2 border-t  border-b border-default-border">
                                <div class="flex flex-col">
                                    <span class="control-label">{{ item.reservee.name_en ?? '' }}</span>
                                    <span class="control-label">{{ item.reservee.name_ja ?? '' }}</span>
                                </div>
                            </td>
                            <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                                {{ item.name }}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                                {{ setDateTimeFormat(item.schedule_start) }}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                                {{ setDateTimeFormat(item.cancelled_at) }}
                            </td>
                            <td class="control-label h-[50px] p-2 border-t border-b border-default-border">
                                {{ setDateTimeFormat(item.created_at) }}
                            </td>
                        </tr>
                    </template>
                </TableLayout>
            </template>

            <div v-else class="flex w-full h-32 items-center justify-center control-label-bold">
                - No Results Found -
            </div>

            <!-- Pagination -->
            <Pagination :pagination="pagination" @paginate="paginate"/>
        </div>
    </div>

</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import InputField from '@/components/common/InputField.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import AdminCancelledLessonFilter from '@/components/common/filters/AdminCancelledLessonFilter.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import Spinner from '@/components/Spinner.vue'
    import { teacherIdOptions } from '../../helpers/dropdown'
    import { columnHeaders } from '../../helpers/table-columns'
    import {ref, onMounted, watch} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'

    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    const cancelledLessonList = ref([])
    const pagination = ref({})
    const currentDate = moment(new Date());
    const filters = ref({
        paginate: 1,
        from: currentDate.clone().startOf('month').format('YYYY-MM-DD'),
        to: currentDate.clone().endOf('month').format('YYYY-MM-DD'),
        name_en: null,
        name_ja: null,
        email: null,
        subject_uuid: null
    })
    const showListSpinner = ref(false)
    const showBannedListSpinner = ref(false)
    const showButtonSpinner = ref(false)
    const sort = ref(null)
    const columns = ref(columnHeaders().online_cancelled_lesson)

    async function getCancelledLessonList(url = null) {
        showListSpinner.value = true;
        filters.value.from = filters.value.from ?? currentDate.clone().startOf('month').format('YYYY-MM-DD');
        filters.value.to = filters.value.to ?? currentDate.clone().endOf('month').format('YYYY-MM-DD');
        filters.value.status = 'cancelled';
        filters.value.sort_by = filters.value.sort_by ?? 'created_at';
        filters.value.sort_dir = filters.value.sort_dir ?? 'ASC';
        
        await axios.get(url ?? '/v2/reservations', {params: filters.value}).then((response) => {
            pagination.value = response.data.reservations
            cancelledLessonList.value = response.data.reservations.data
        })
        showListSpinner.value = false;
    }

    async function paginate(e) {
        await getCancelledLessonList(e.url)
    }

    async function filterChange(e) {
        await router.push({
            name: 'admin_online_cancelled_lessons',
            query: e
        })
    }

    function setDateTimeFormat(datetime) {
        return momentTimezone(datetime).format('YYYY-MM-DD | HH:mm');
    }

    function getQueryParams(){
        let queryParams = {}

        Object.keys(filters.value).forEach(key => {
            if(filters.value[key])
            queryParams[key] = filters.value[key]
        })

        return queryParams
    }

    function sortChange(e){
        let queryParams = getQueryParams()
        queryParams.sort_by = e.sort_by
        queryParams.sort_dir = e.sort_dir

        router.push({
            name: 'admin_online_cancelled_lessons',
            query: queryParams
        })
    }

    onMounted(async () => { 
        if(Object.keys(route.query).length > 0){
            filters.value = route.query
        }

        await getCancelledLessonList()
    })


    watch(() => route.query, async (newVal, oldVal) => {
        if(Object.keys(newVal).length > 0){
            filters.value = newVal
            await getCancelledLessonList()
        }
    })

</script>

<style scoped>
    .lesson-table {
        border-collapse: separate;
        border-spacing: 0 8px;
    }

    td:first-child,
    th:first-child {
        border-radius: 10px 0 0 10px;
    }
    td:last-child,
    th:last-child {
        border-radius: 0 10px 10px 0;
    }
    .label{
        @apply font-[400] text-[13px] leading-[20px];
        color:#051222;
    }
    .label-bold{
        @apply font-[500] text-[13px] leading-[20px];
    }

    .scrollbar::-webkit-scrollbar {
        width: 5px;
        height: 5px;
    }

    .scrollbar::-webkit-scrollbar-track {
        /* background: #f7f4ed; */
        background-color: #fff;
    }

    .scrollbar::-webkit-scrollbar-thumb {
        @apply bg-blue-500;
        border-radius: 10px;
    }

    .scrollbar::-webkit-scrollbar-thumb:hover {
        /* background: #c0a0b9; */
    }
</style>