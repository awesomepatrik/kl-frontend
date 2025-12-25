<template>
    <div class="flex flex-col w-full min-h-[650px]">

        <div class="flex flex-col lg:flex-row justify-between lg:items-center mb-5 gap-3">
            <h2 class="header-title ">Invites</h2>
            <AdminInvitationFilter v-model="filters" @onChange="filterChange"/>
        </div>

        <div class="content-container">
            <div v-if="showSpinner" class="flex w-full h-32 items-center justify-center">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <TableLayout v-else-if="!showSpinner && invitations.length > 0">
                <template #columns>
                    <td class="control-label-bold p-2">E-mail</td>
                    <td class="control-label-bold p-2">Invitation Link</td>
                    <td class="control-label-bold p-2">Invitation Type</td>
                    <td class="control-label-bold p-2">Status</td>
                    <td class="control-label-bold p-2">Created at</td>
                    <td></td>
                </template>

                <template #rows>
                    <tr v-for="invitation in invitations" :key="invitation.id" class="shadow-sm">
                        <td class="control-label h-[50px] p-2 border-t border-l border-b border-default-border">
                            {{invitation.recipient_email}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                            {{invitation.url}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t  border-b border-default-border capitalize">
                            {{invitation.recipient_role}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t  border-b border-default-border capitalize">
                            {{invitation.status}}
                        </td>
                        <td class="control-label h-[50px] p-2 border-t  border-b border-default-border">
                            {{moment(invitation.created_at).format('YYYY-MM-DD HH:mm:ss')}}
                        </td>
                        <td class="control-label h-[50px] p-2  border-t border-r border-b border-default-border">
                            <ButtonInnerBlue @click="resentInvitation(invitation.uuid)" v-if="invitation.status === 'pending'" add-class="w-[100px] h-[30px]">
                                Resend
                            </ButtonInnerBlue>
                        </td>
                    </tr>
                </template>
            </TableLayout>

            <div v-else class="flex w-full h-32 items-center justify-center control-label-bold">
                - No Results Found -
            </div>

            <Pagination :pagination="pagination" @paginate="paginate"/>
        </div>
    </div>
</template>

<script setup>
    import AdminInvitationFilter from '@/components/common/filters/AdminInvitationFilter.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import Spinner from '@/components/Spinner.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import moment from 'moment'
    import { ref, onMounted } from 'vue'
    import { useStore } from 'vuex'

    const store = useStore()
    const filters = ref(null)
    const invitations = ref([])
    const pagination = ref({})
    const showSpinner = ref(false)


    function filterChange(){
        getInvitations()
    }

    function paginate(e){
        getInvitations(e.url)
    }

    async function resentInvitation(uuid){
        await store.dispatch('toggleLoader')

        await axios.post('/v2/invitations/'+ uuid + '/resend').then( async (response) =>{
            
            await store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: response.data.message
            })

        })
        
        await store.dispatch('toggleLoader')
    }

    async function getInvitations(url = null){
        showSpinner.value = true
        const params = {...filters.value,'orderBy':'created_at', 'orderDir':'DESC'}

        await axios.get(url ? url :'/v2/invitations', {params}).then((response) => {
            invitations.value = response.data.invitations.data
            pagination.value = response.data.invitations
        })
        
        showSpinner.value = false
    }

    onMounted(async () =>{
        getInvitations()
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
</style>