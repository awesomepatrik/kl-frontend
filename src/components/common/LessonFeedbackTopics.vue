<template>
    <div class="w-full relative">
        <div class="flex flex-col lg:flex-row w-full items-end lg:justify-between gap-4">
            <div class="flex flex-col lg:flex-row w-full gap-5 border-b border-gray-300 lg:border-none pb-5 lg:pb-0">
                <DropDown
                    v-model="filters.topic_id"
                    :options="topicOptions"
                    wrapper-class="w-full lg:w-[250px]"
                    input-class="h-[40px]"
                    label="Topic" 
                    id="ddlTopic"
                    @onChange="onChangeTopic"
                />
                <DropDown 
                    v-model="filters.subject_id"
                    :options="subjectOptions"
                    wrapper-class="w-full lg:w-[250px]"
                    input-class="h-[40px]"
                    label="Subject" 
                    id="ddlSubject"
                    @onChange="onChangeSubject"
                />
            </div>
            <ButtonInnerBlue @click="createTopic()" add-class="h-[40px] w-full lg:w-[120px]">+ Add Topic</ButtonInnerBlue>
        </div>
        <TableLayout :show-spinner="showSpinner" :columns="columns">
            <template #rows >
                <tr class="shadow-sm" v-for="item in topics" :key="item.id">
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-l border-b border-default-border">
                        {{item.id}} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t border-b border-default-border">
                        {{ item.name }} 
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ item.subject ? item.subject.name : '' }}
                    </td>
                    <td class="control-label whitespace-nowrap h-[50px] p-2 border-t  border-b border-default-border">
                        {{ moment(item.created_at).format('YYYY-MM-DD hh:mm A') }}
                    </td>
                    <td class="control-label h-[50px] p-2 border-t  border-t border-r border-b border-default-border flex justify-end items-center gap-3">
                        <ButtonInnerBlue @click="editTopic(item)" add-class="h-[30px] w-[80px]">Edit</ButtonInnerBlue>
                        <ButtonOuterRed @click="deleteTopic(item)" add-class="h-[30px] w-[80px]">Delete</ButtonOuterRed>
                    </td>
                </tr>
            </template>
        </TableLayout>

        <div v-if="!showSpinner && topics.length == 0"  class="flex w-full items-center justify-center control-label-bold">
            - No Results -
        </div>
        
        <Pagination :pagination="paginationLinks" @paginate="paginate"/>
    </div>

    <ModalContainer :is-open="openTopicModal" :close-click="closeTopic"  wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="px-5 pb-3">
            <h2 class="header-title">{{ selectedItem ? 'Edit Topic' : 'Add Topic' }}</h2>
        </div>
        
        <div class="flex flex-col w-full py-7 border-t border-b border-gray-300 px-5 gap-7 h-[370px]">
            <DropDown
                v-model="form.subject_id"
                :options="subjectOptions"
                input-class="h-[40px]"
                label="Subject" 
                id="ddlFormSubject"
            />

            <InputField
                v-model="form.name"
                input-class="h-[40px]"
                label="Topic Name"
                id="inputName"
            />
        </div>

        <div class="flex w-full justify-end p-5 gap-3">
            <ButtonOuterBlue @click="openTopicModal = false" add-class="h-[40px] w-[150px]">Close</ButtonOuterBlue>
            <ButtonInnerBlue @click="saveTopic" :show-spinner="showSpinnerSave" add-class="h-[40px] w-[150px]">{{ selectedItem ? 'Edit' : 'Add'}}</ButtonInnerBlue>
        </div>
    </ModalContainer>

    <ConfirmationAlertModal :open="openDeleteModal" @confirm="removeTopic" @close="closeDelete" message="Are you sure to delete this topic?"/>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import TableLayout from '@/components/common/TableLayout.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputField from '@/components/common/InputField.vue'
    import Pagination from '@/components/common/Pagination.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue'
    import { columnHeaders } from '../../helpers/table-columns'
    import {subjectIdOptions, topicIdOptions } from '../../helpers/dropdown'
    import { onMounted, ref, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import moment from 'moment'
    

    const router = useRouter()
    const route = useRoute()
    const store = useStore()

    const columns = columnHeaders().topic_list;
    const topics = ref([])
    const filters = ref({
        topic_id: null,
        subject_id: null,
        paginate: 1,
        per_page: 10,
        page:1,
        sort_by: 'id',
        sort_dir: 'desc'
    })
    const form = ref({
        name: null,
        subject_id: null,
        errors: {}
    })
    const paginationLinks = ref({})
    const showSpinner = ref(false)
    const showSpinnerSave = ref(false)
    const openTopicModal = ref(false)
    const openDeleteModal = ref(false)
    const selectedItem = ref(null)
    const subjectOptions = ref([])
    const topicOptions = ref([])

    function closeTopic(){
        openTopicModal.value = false
    }

    function closeDelete(){
        openDeleteModal.value = false
    }

    function createTopic() {
        selectedItem.value = null
        form.value.name = null
        form.value.subject_id = null
        openTopicModal.value = true
    }

    function editTopic(item) {
        selectedItem.value = item
        form.value.name = item.name
        form.value.subject_id = item.subject.id
        openTopicModal.value = true
    }

    function deleteTopic(item){
        selectedItem.value = item
        openDeleteModal.value = true
    }

    async function saveTopic(){
        const payload = form.value
        delete payload.errors

        const axiosConfig = {
            url: selectedItem.value ? '/v2/topics/' + selectedItem.value.uuid :'/v2/topics',
            method: selectedItem.value ? 'put' : 'post',
            data: payload
        }

        showSpinnerSave.value = true
        await axios(axiosConfig).then((response) =>{
            const action =  selectedItem.value ? 'updated': 'created' 
            
            store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Topic '+ action +' successfully'
            })

            openTopicModal.value = false
            getTopics()            
        }).catch(async(e) => {
            form.value.errors = e.response.data.errors
            showSpinnerSave.value = false
        })

        showSpinnerSave.value = false
    }

    async function removeTopic(){
        axios.delete('/v2/topics/' + selectedItem.value.uuid).then(() => {
            store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Topic removed successfully'
            })

            openDeleteModal.value = false
            getTopics()
        })
    }

    function paginate(e){
        filters.value.page = e.current_page
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function onChangeTopic(e){
        filters.value.topic_id = e
        filters.value.page = 1
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function onChangeSubject(e){
        filters.value.subject_id = e
        filters.value.page = 1
        router.push({
            name: route.name,
            query: createQueryParams()
        })
    }

    function createQueryParams(){
        const numericValues = ['topic_id', 'subject_id']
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
        const numericValues = ['topic_id','subject_id']
        
        if(Object.keys(route.query).length > 0){
            Object.keys(route.query).forEach((key) => {
                if(route.query[key] && numericValues.includes(key)) filters.value[key] = parseInt(route.query[key])
                else if(route.query[key]) filters.value[key] = route.query[key]
            })
        }else{
            filters.value.paginate = 1
            filters.value.page = 1
            filters.value.per_page = 10
            filters.value.sort_by = 'id'
            filters.value.sort_dir = 'desc'
        }
    }

    async function getTopics(){
        showSpinner.value = true
        
        topics.value = []
        await axios.get('/v2/topics', {params: filters.value}).then((response) => {
            paginationLinks.value = response.data.topics
            topics.value = response.data.topics.data
        })
        showSpinner.value = false
    }

    onMounted(async () => {
        showSpinner.value = true
        subjectOptions.value = await subjectIdOptions()
        topicOptions.value = await topicIdOptions()
        getQueryParams()
        getTopics()
        showSpinner.value = false
    })

    watch(() => route.query, (newVal, oldVal) => {
        getQueryParams()
        getTopics()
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