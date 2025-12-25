<template>
    <div class="content-section flex flex-col bg-white">
        <h2 class="header-title mb-5">{{ route.query.name ? route.query.name : '' }} Transactions</h2>

        <TableLayout :show-spinner="showSpinner" :columns="columns" :sort="sort" @onSort="sortChange">
            <template #rows>
                <tr class="shadow-sm" v-for="item in transactions" :key="item.id">
                    <td class="control-label h-[50px] p-2 border-t border-l border-b border-default-border">
                        {{ momentTimezone(item.created_at).tz(studentTimezone).format('YYYY-MM-DD HH:mm:ss') }}
                    </td>
                    <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.message }}
                    </td>
                    <td class="font-normal text-[13px] h-[50px] p-2 border-t border-b border-default-border" 
                        :class="item.amount > 0 ? 'text-green-500' : 'text-red-500'"
                    >
                       {{ item.amount > 0 ? '+' : '' }}{{item.amount}}
                    </td>
                    <td class="control-label h-[50px] p-2  border-t border-b border-default-border">
                        {{item.current}}
                    </td>
                    <td class="control-label h-[50px] p-2 border-t border-b  border-r border-default-border">
                        <div class="flex items-center justify-end gap-2">
                            <ToggleButton2 v-if="role === 'admin'"  v-model="item.is_public" @onChange="toggleShow(item)"/>
                            <ButtonInnerBlue v-if="item.point_reservation" @click="openDetails(item)" add-class="h-[35px] px-3">Details</ButtonInnerBlue>
                        </div>
                    </td>
                </tr>
            </template>
        </TableLayout>

        <Pagination :pagination="pagination" @paginate="paginate"/>
    </div>

    <ModalContainer :is-open="openDetailsModal" wrapper-class="w-full md:w-3/6 lg:w-2/6" :close-click="closeDetails">
        <div class="flex flex-col w-full items-center">
            <h2 class="text-center text-xl font-semibold tracking-wide mb-5 text-black">レッスンの詳細</h2>

            <LessonDetails :lesson="selectedDetails"/>

            <div class="flex flex-col lg:flex-row w-full justify-center items-center p-6 gap-3">
                <ButtonOuterBlue add-class="w-full" @click="closeDetails">キャンセル</ButtonOuterBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import ToggleButton2 from '@/components/common/ToggleButton2.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import LessonDetails from '@/components/common/LessonDetails.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import { ref, onMounted, watch, computed } from 'vue'
    import { useStore } from 'vuex'
    import momentTimezone from 'moment-timezone'
    import { useRoute, useRouter } from 'vue-router'
    import { columnHeaders } from '../../../helpers/table-columns'

    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    const studentTimezone = import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE

    const role = computed(() => store.state.global.role)
    const user = computed(() => store.state.global.user)

    const transactions = ref([])
    const pagination = ref({})
    const showSpinner = ref(false)

    const columns = ref(role.value === 'student' ? columnHeaders().student_point_transactions : columnHeaders().admin_point_transactions)
    const sort = ref({})
    const params = ref({
        name: route.query.name,
        paginate: 1,
        per_page: 10,
        page: null,
        sort_by: null,
        sort_dir: null
    })
    const openDetailsModal = ref(false)
    const selectedDetails = ref({})

    function openDetails(details){
        selectedDetails.value = {
            course: details.point_reservation.reservation.subject.course.name,
            subject: details.point_reservation.reservation.subject.name,
            date: momentTimezone(details.point_reservation.reservation.schedule.start).format('MM/DD/YYYY - ddd'),
            time: momentTimezone(details.point_reservation.reservation.schedule.start).tz(studentTimezone).format('HH:mm') + ' ~ ' + momentTimezone(details.point_reservation.reservation.schedule.end).tz(studentTimezone).format('HH:mm'),
            points_from: details.current + Math.abs(details.amount),
            points_to: details.current
        }
        openDetailsModal.value = true
    }

    function closeDetails(){
        openDetailsModal.value = false
    }

    function getQueryParams(){
        let result = {}

        if(route.query.name) result.name = route.query.name
        result.paginate = 1
        result.per_page = 10

        if(params.value.sort_by && params.value.sort_dir){
            result.sort_by = params.value.sort_by
            result.sort_dir = params.value.sort_dir
        }else{
            result.sort_by = 'created_at'
            result.sort_dir = 'desc'
        }

        if(params.value.page)
            result.page = params.value.page
        
        return result
    }

    async function getTransactions(){

        const queryParams = getQueryParams()
        queryParams.user_id = route.params.user_id ? parseInt(route.params.user_id) : user.value.id

        showSpinner.value = true
        transactions.value = []
        await axios.get('/v2/points/transactions', {params: queryParams}).then((response) =>{
            transactions.value = response.data.data
            pagination.value = response.data
        })
        showSpinner.value = false
    }

    async function toggleShow(item){
        await axios.put('/v2/points/' + item.id + '/transaction',{is_public: item.is_public})
    }

    async function paginate(e){
        params.value.page = e.current_page
        console.log(getQueryParams())

        router.push({
            name: role.value === 'admin' ? 'admin_transactions' : 'student_point_history',
            query: getQueryParams()
        })
    }

    function sortChange(e){
        params.value.sort_by = e.sort_by
        params.value.sort_dir = e.sort_dir

        router.push({
            name: role.value === 'admin' ? 'admin_transactions' : 'student_point_history',
            query: getQueryParams()
        })
    }

    async function loadData(){
        if(route.query.sort_by && route.query.sort_dir){
            sort.value = {
                sort_by: route.query.sort_by,
                sort_dir:  route.query.sort_dir
            }
        }

        if(route.query.page){
            params.value.page = route.query.page
        }

        await getTransactions()
    }

    onMounted(async() =>{
        await loadData()
    })

    watch(() => route.query, async(newVal, oldVal) => {
        await loadData()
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