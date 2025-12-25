<template>
    <div :class="wrapper">
        <h2 class="header-title mb-5">ポイント履歴</h2>

        <TableLayout :show-spinner="showSpinner">
            <template #columns>
                <td class="control-label-bold p-2">Date</td>
                <td class="control-label-bold p-2">Description</td>
                <td class="control-label-bold p-2">Amount</td>
                <td class="control-label-bold p-2">Balance</td>
            </template>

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
                    <td class="control-label h-[50px] p-2  border-t border-r border-b border-default-border">
                        {{item.current}}
                    </td>
                </tr>
            </template>
        </TableLayout>

        <Pagination :pagination="pagination" @paginate="paginate"/>
    </div>
</template>

<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import { ref, computed, onMounted } from 'vue'
    import { useStore } from 'vuex'
    import momentTimezone from 'moment-timezone'

    const props = defineProps({
		class: {
			type: String,
			default: null
		}
	})

    const store = useStore()
    const studentTimezone = import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE

	const wrapper = computed(() => {
		return [
			'content-section flex flex-col bg-white',
			props.class
		]
	})
    const user = computed(() => store.state.global.user)

    const transactions = ref([])
    const pagination = ref({})
    const showSpinner = ref(false)

    async function getTransactions(url = null){
        showSpinner.value = true
        await axios.get(url ? url :'/v2/points/transactions', {
            params:{
                user_id: user.value.id, 
                paginate: 1,
                per_page: 10,
                sort_by:'created_at',
                sort_dir:'DESC'
            }
        }).then((response) =>{
            transactions.value = response.data.data
            pagination.value = response.data
        })
        showSpinner.value = false
    }

    function paginate(e){
        getTransactions(e.url)
    }

    onMounted(async() =>{
        await getTransactions()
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