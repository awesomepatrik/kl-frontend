<template>
    <div class="flex flex-col gap-4">

        <div class="flex w-full justify-end items-center w-full">
            <ButtonInnerBlue @click="openAddEditModal" add-class="px-4 w-full lg:w-auto h-[40px]">Add Announcement</ButtonInnerBlue>
        </div>
        
        <div class="content-container bg-white">
            <h2 class="header-title">Announcements</h2>

            <div v-if="showSpinner" class="flex justify-center items-center w-full h-[400px]">
                <Spinner spinner-color="#1F70D2"/>
            </div>

            <div v-else-if="!showSpinner && announcements.length === 0" class="flex justify-center items-center w-full h-[400px] control-label-bold">
                - No results found -
            </div>

            <div v-else class="flex flex-col gap-2 w-full">
                <TableLayout>
                    <template #columns>
                        <tr>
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
                                <div v-if="announcement.announcement_category" class="flex w-20 min-w-20">
                                    <div class="rounded-lg py-1 px-2 bg-gray-200 control-label">{{ announcement.announcement_category.name }}</div>
                                </div>
                            </td>
                            <td class="border-t border-b border-default-border py-3 w-full">
                                <div class="w-full control-label group-hover:text-white">{{ announcement.title }}</div>
                            </td>
                            <td class="rounded-r-lg border-r border-t border-b border-default-border pr-3 py-3">
                                <div class="control-label opacity-70 w-20 group-hover:text-white">{{ moment(announcement.publish_date).format('YYYY-MM-DD') }}</div>
                            </td>
                        </tr>
                    </template>
                </TableLayout>

                <Pagination :pagination="pagination" @paginate="paginate"/>
            </div>
        </div>
    </div>
    

    <ModalContainer :is-open="detailsModal" :close-click="closeDetails"  wrapper-class="w-full md:w-9/12 xl:w-6/12">
        <div v-if="selectedDetailsPrev" class="flex flex-col px-10 mb-10">
            <h2 class="header-title mb-4">{{ selectedDetailsPrev.title }}</h2>

            <div class="border-t border-gray-300 pt-6 mb-10 overflow-hidden ">
                <RichTextEditor
                    v-if="renderComponent"
                    v-model="selectedDetailsPrev.content"
                    :editable="false"
                    class="control-label preview-rich-text-box max-h-[350px] overflow-auto"
                    id="richMessageDetails"
                />
            </div>

            <div class="flex w-full mb-10">
                <label class="control-label">Visibility : {{ visibilityLabel }}</label>
            </div>

            <div class="flex lg:flex-row flex-col w-full justify-end items-center gap-8">
                <a @click="deleteModal = true" class="font-[600] text-[11px] md:text-[13px] text-red-500 cursor-pointer">Delete</a>
                <ButtonInnerBlue @click="openAddEditModal" add-class="w-full lg:w-[150px]">Edit</ButtonInnerBlue>
            </div>
        </div>
        
    </ModalContainer>

    <ModalContainer :is-open="addEditModal" :close-click="closeAddEditModal"  wrapper-class="w-full md:w-9/12 xl:w-5/12">
        <h2 class="header-title text-center">{{selectedDetails ? 'Edit ' : 'Create '}} Announcement</h2>
        <div class="flex flex-col px-10 mb-10">
            <div class="grid grid-cols-12 gap-4 mb-10">
                <InputField
                    v-model="form.title"
                    label="Title"
                    wrapper-class="col-span-12"
                />
                <CheckboxDropDown
                    v-model="form.account_types"
                    :options="visibilityOptions"
                    label="Visibility"
                    wrapper-class="col-span-12 lg:col-span-4"
                    id="ddlVisibility"
                />
                <DropDown
                    v-model="form.announcement_category_uuid"
                    :options="categoryOptions"
                    label="Category"
                    wrapper-class="col-span-12 lg:col-span-4"
                    id="ddlCategory"
                />
                <DatePicker
                    v-model="form.publish_date"
                    label="Publish Date"
                    wrapper-class="col-span-12 lg:col-span-4"
                    id="ddlDatePublish"
                />
                <RichTextEditor
                    v-if="renderComponent"
                    v-model="form.content"
                    label="Message"
                    wrapper-class="col-span-12 h-[250px]"
                    input-class="bg-control-blue border-b border-r border-l rounded-b-lg border-default-border"
                    id="richMessageAddEdit"
                />
            </div>

            <div class="flex flex-col lg:flex-row w-full gap-4 lg:justify-center lg:items-center">
                <ButtonOuterBlue @click="closeAddEditModal" add-class="w-full lg:w-[250px]">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue @click="save" :show-spinner="saveSpinner" add-class="w-full lg:w-[250px]">{{selectedDetails ? 'Update' : 'Create'}}</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ConfirmationAlertModal 
        :open="deleteModal"
        message="Are you sure you want to delete it?"
        @close="deleteModal = false"
        @confirm="deleteAnnouncement"
    />
</template>
<script setup>
    import TableLayout from '@/components/common/TableLayout.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import CheckboxDropDown from '@/components/common/CheckboxDropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import Spinner from '@/components/Spinner.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue'
    import { computed, nextTick, onMounted, ref, watch } from 'vue'
    import { accountTypeIdOptions, announcementCategoryUuidOptions } from '../../helpers/dropdown'
    import { useStore } from 'vuex'
    import moment from 'moment-timezone'
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()
    const router = useRouter()
    const store = useStore()

    const announcements = ref([])
    const visibilityOptions = ref([])
    const categoryOptions = ref([])
    const detailsModal = ref(false)
    const addEditModal = ref(false)
    const deleteModal = ref(false)
    const selectedDetails = ref(null)
    const selectedDetailsPrev = ref(null)
    const form = ref({
        title: null,
        content: '',
        announcement_category_uuid: null,
        account_types: [],
        publish_date: moment(new Date()).format('YYYY-MM-DD')
    })
    const pagination = ref({})
    const errors = ref({})
    const showSpinner = ref(false)
    const saveSpinner = ref(false)
    const renderComponent = ref(true)

    const visibilityLabel = computed(() => {
        let result = ''

        selectedDetailsPrev.value.account_types.map(x => x.name).forEach((item, index) => {
            if((index + 1) === selectedDetailsPrev.value.account_types.length )
                result = result + item 
            else
                result = result + item +  ', '
        })

        return result
    })
    const role = computed(() => store.state.global.role)

    async function reRenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    function resetField(){
       form.value.title = null
       form.value.content = ''
       form.value.announcement_category_uuid = null
       form.value.account_types = []
       form.value.publish_date = moment(new Date()).format('YYYY-MM-DD')
    }

    function getQueryParams(params){
        let queryParams = {
            paginate: 1
        }

        Object.keys(params).forEach((key) => {
            queryParams[key] = params[key]
        })

        return queryParams
    }

    async function openDetails(announcement){
        selectedDetails.value = announcement
        selectedDetailsPrev.value = announcement
        reRenderComponent()
        detailsModal.value = true
    }

    function closeDetails(){
        detailsModal.value = false
        selectedDetails.value = null
    }

    function openAddEditModal(){
        if(detailsModal.value)
            detailsModal.value = false

        if(selectedDetails.value){
            form.value.title = selectedDetails.value.title
            form.value.content = selectedDetails.value.content
            form.value.announcement_category_uuid = selectedDetails.value.announcement_category.uuid
            form.value.account_types = selectedDetails.value.account_types.map(x => x.id)
            form.value.publish_date = selectedDetails.value.publish_date
        }else
            resetField()

        reRenderComponent()
        addEditModal.value = true
    }

    function closeAddEditModal(){
        addEditModal.value = false
        selectedDetails.value = null
    }

    async function getAnnouncements(params){
        showSpinner.value = true
        await axios.get('/v2/announcements', {params: getQueryParams(params) }).then(response => {
            announcements.value = response.data.data
            pagination.value = response.data
        })
        showSpinner.value = false
    }


    async function paginate(e){
        router.push({
            name: role.value + '_announcements',
            query: {
                page: e.current_page
            }
        })
    }

    async function save(){
        let axiosConfig = {}

        if(selectedDetails.value){
            axiosConfig = {
                url: '/v2/announcements/' + selectedDetails.value.id,
                method: 'put',
                data: form.value
            }
        }else{
            axiosConfig = {
                url: '/v2/announcements',
                method: 'post',
                data: form.value
            }
        }

        saveSpinner.value = true

        await axios(axiosConfig).then(async(response) =>{
            await store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: selectedDetails.value ? 'Announcement sucessfully updated': 'Announcement successfully created.'
            })

            addEditModal.value = false
            await getAnnouncements(route.query)

        }).catch(async(error) => {
            errors.value = error.response.data.errors
        })

        saveSpinner.value = false
    }

    async function deleteAnnouncement(){
        await store.dispatch('toggleLoader')
        await axios.delete('/v2/announcements/'+ selectedDetails.value.id).then(async (response) => {
            await store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Announcement deleted successfully'
            })
            deleteModal.value = false
            detailsModal.value = false
            await getAnnouncements(route.query)
        })
        await store.dispatch('toggleLoader')
    }

    onMounted(async() => {
        await getAnnouncements(route.query)
        visibilityOptions.value = await accountTypeIdOptions()
        categoryOptions.value = await announcementCategoryUuidOptions()
    })

    watch(() => route.query, async (newVal, oldVal) => {
        await getAnnouncements(newVal)
    })
</script>