<template>
    <div class="content-section bg-white">
        <h2 v-if='!demoEIAccounts.includes(user.email)' class="header-title mb-4">お知らせ</h2>
        <h2 v-else class="header-title mb-4">News</h2>

        <div v-if="showSpinner" class="flex justify-center items-center w-full h-full">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else-if="!showSpinner && announcements.length === 0" class="flex justify-center items-center w-full h-full control-label-bold">
            - No results found -
        </div>

        <TableLayout>
            <template #columns>
                <tr>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                </tr>
            </template>
            <template #rows>
                <tr v-for="(announcement, index) in announcements" :key="index" 
                    class="group hover:bg-btn-blue cursor-pointer"
                    @click="openDetails(announcement)"
                >
                    <td class="rounded-l-lg border-l border-t border-b border-default-border pl-3 py-3">
                        <div v-if="!announcement.announcement_students.find(x => x.user_id === user.id).is_read" class="w-2 h-2 bg-btn-blue rounded-full"></div>
                    </td>
                    <td class="border-t border-b border-default-border pl-3 py-3">
                        <div v-if="announcement.announcement_category" class="flex items-center gap-1 w-20 min-w-20">
                            <div class="rounded-lg py-1 px-2 bg-gray-200 control-label w-16 text-center">{{ announcement.announcement_category.name }}</div>
                        </div>
                    </td>
                    <td class="border-t border-b border-default-border py-3 w-full">
                        <div class="w-full control-label group-hover:text-white">{{ announcement.title }}</div>
                    </td>
                    <td class="rounded-r-lg border-r border-t border-b border-default-border pr-3 py-3">
                        <div class="control-label opacity-70 w-20 group-hover:text-white group-hover:opacity-100">{{ moment(announcement.publish_date).format('YYYY-MM-DD') }}</div>
                    </td>
                </tr>
            </template>
        </TableLayout>

        <Pagination :pagination="pagination" @paginate="paginate"/>
    </div>

    <ModalContainer :is-open="detailsModal" :close-click="closeDetails"  wrapper-class="w-full md:w-9/12 xl:w-6/12">
        <div v-if="selectedDetails" class="flex flex-col px-10 mb-10">
            <h2 class="header-title mb-4">{{ selectedDetails.title }}</h2>

            <div class="border-t border-gray-300 pt-6 mb-10 overflow-hidden ">
                <RichTextEditor
                    v-if="renderComponent"
                    v-model="selectedDetails.content"
                    :editable="false"
                    class="control-label preview-rich-text-box max-h-[350px] overflow-auto"
                    id="richMessageDetails"
                />
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import Spinner from '@/components/Spinner.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import { onMounted, ref, nextTick, computed } from 'vue'
    import moment from 'moment-timezone'
    import { useStore } from 'vuex'

    const store = useStore()

    const announcements = ref([])
    const detailsModal = ref(false)
    const selectedDetails = ref(null)
    const showSpinner = ref(false)
    const pagination = ref({})
    const renderComponent = ref(true)

    const user = computed(() => store.state.global.user)

	const demoEIAccounts = [
		'demo-english-innovations@mail.com'
	]    

    async function reRenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    async function openDetails(announcement){
        selectedDetails.value = announcement
        await reRenderComponent()
        detailsModal.value = true

        if(!announcement.announcement_students.find(x => x.user_id === user.value.id).is_read) await markAsRead()
    }

    function closeDetails(){
        detailsModal.value = false
    }

    async function paginate(e){
        await getAnnouncements(e.current_page)
    }

    async function markAsRead(){
        await axios.post('/v2/announcements/' + selectedDetails.value.uuid + '/mark-as-read')
        selectedDetails.value.announcement_students.find(x => x.user_id === user.value.id).is_read = 1
    }

    async function getAnnouncements(page = 1){
        showSpinner.value = true
        await axios.get('/v2/announcements?paginate=1&per_page=5&page=' + page).then(response => {
            announcements.value = response.data.data
            pagination.value = response.data
        })
        showSpinner.value = false
    }

    onMounted(async() => {
        await getAnnouncements()
    })
</script>