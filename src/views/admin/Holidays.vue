<template>
    <div class="flex flex-col gap-4">
        <h2 class="header-title ">Holidays ({{ moment().year() }})</h2>

        <div v-if="loading" class="flex min-h-[calc(100vh-300px)] w-full justify-center items-center">
            <Spinner spinner-color="#1F70D2"/>
        </div>
        <div v-else class="flex flex-col w-full gap-6">
            <div v-for="(holiday, index) in holidays" :key="index" class="flex flex-col w-full border-b border-default-border">
                <h3 class="font-semibold">{{ holiday.month }}</h3>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 xl:grid-cols-8 py-3 gap-4">
                    <a @click="editHoliday(item)" v-for="(item, itemindex) in holiday.items" :key="itemindex" href="#" class="flex flex-col py-3 rounded-lg bg-gray-900 justify-center items-center">
                        <h4 class="text-center font-semibold text-white">
                            {{ moment(item.date).format('D') }}
                        </h4>
                        <span class="text-white font-[400] text-sm text-center">{{ item.name }}</span>
                    </a>
                    <div class="flex items-center">
                        <button @click="addHoliday(holiday.start)" class="border-2 border-dashed border-default-border rounded-full w-10 h-10 shadow-lg text-center text-lg font-[400]">+</button>
                    </div>
                </div>

            </div>
        </div>

        <ModalContainer :is-open="modalOpen" :close-click="toggleModal" content-class="p-3 lg:p-6 flex flex-col gap-4">
            <h2 class="header-title text-center">{{ payload.id ? 'Edit Holiday' : 'Add Holiday' }}</h2>
            <div class="flex flex-col w-full mb-6">
                <div class="flex flex-col w-full gap-4">
                    <DatePicker v-model="payload.date" id="dtDate" label="Date"/>
                    <InputField v-model="payload.name" id="txtName" label="Name"/>
                </div>
            </div>
            <div class="flex flex-row w-full gap-4">
                <ButtonInnerBlue 
                    @click="saveHoliday" 
                    :show-spinner="onProcessSave" 
                    add-class="w-full h-[40px] lg:h-[50px]"
                >
                    Save
                </ButtonInnerBlue>

                <ButtonOuterRed
                    v-if="payload.id" 
                    @click="toggleDeleteModal" 
                    :show-spinner="onProcessDelete" 
                    add-class="w-full h-[40px] lg:h-[50px]"
                >
                    Delete
                </ButtonOuterRed>
            </div>
        </ModalContainer>

        <ConfirmationAlertModal 
            :open="modalConfirm" 
            message="Are you sure to delete this holiday? This cannot be undone."
            @confirm="deleteHoliday()" 
            @close="toggleDeleteModal()"
        />
    </div>
</template>

<script setup>
    import moment from 'moment';
    import { ref } from 'vue';
    import { onMounted } from 'vue';
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ConfirmationAlertModal from '@/components/modals/ConfirmationAlertModal.vue';
    import DatePicker from '@/components/common/DatePicker.vue'
    import InputField from '@/components/common/InputField.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
    import Spinner from '@/components/Spinner.vue'
    import { useStore } from 'vuex';


    const loading = ref(false);
    const holidays = ref([]);
    const modalOpen = ref(false)
    const modalConfirm = ref(false)
    const payload = ref({
        id: null,
        date: null,
        name: null
    })
    const onProcessSave = ref(false)
    const onProcessDelete = ref(false)

    const store = useStore()

    onMounted(async () => {
        await getHolidays()
    })

    async function getHolidays(){
        holidays.value = []
        loading.value = true

        for (let i = 0; i <= 11; i++){
            holidays.value.push({
                        month: moment(moment().year() + '-01-01').add(i,'month').format('MMM'),
                        start: moment(moment().year() + '-01-01').add(i,'month').startOf('month').format('YYYY-MM-DD'),
                        items: []
                    })
        }

        await axios.get('/v2/holidays').then(response => {
            response.data.holidays.forEach((item) => {
                let findGroup = holidays.value.find( x=> x.month === moment(item.date).format('MMM'))
                
                // if(findGroup){
                    findGroup.items.push({
                        id: item.id,
                        date: item.date,
                        name: item.name
                    })
                // }else{
                //     holidays.value.push({
                //         month: moment(item.date).format('MMM'),
                //         start: moment(item.date).startOf('month'),
                //         items:[
                //             {
                //                 id: item.id,
                //                 date: item.date,
                //                 name: item.name
                //             }
                //         ]
                //     })
                // }
            })

        })
        loading.value = false
    }

    function toggleModal(){
        modalOpen.value =! modalOpen.value
    }

    function addHoliday(date){
        clearFields()
        modalOpen.value = true
        payload.value.date = date
    }

    function editHoliday(item){
        clearFields()
        modalOpen.value = true
        payload.value.id = item.id
        payload.value.date = item.date
        payload.value.name = item.name
    }

    function saveHoliday(){
        onProcessSave.value = true
        let axiosConfig = {}
        let apiEndpoint = payload.value.id ? payload.value.id + '/update' : 'create'
        axiosConfig = {
            url:  '/v2/holidays/'+ apiEndpoint ,
            method: 'post',
            data: payload.value
        }

        axios(axiosConfig).then(async(response) =>{
            await store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Holiday Saved'
            })
        })
        onProcessSave.value = false
        modalOpen.value = false
        getHolidays()
    }

    async function deleteHoliday(){
        await axios.delete('/v2/holidays/' + payload.value.id + '/delete').then((response) => {
            store.dispatch('showToaster',{
                open: true,
                type: 'success',
                message: 'Holiday Deleted'
            })
        })

        toggleDeleteModal();
        modalOpen.value = false
        getHolidays()
    }

    function toggleDeleteModal(){
        modalConfirm.value =! modalConfirm.value
    }

    function clearFields(){
        payload.value.id = null
        payload.value.date = null
        payload.value.name = null
    }
</script>