<template>
    <div class="content-container gap-6">
        <h2 class="header-title">{{ route.params.uuid ? 'Edit Event' : 'Add Event' }}</h2>
        <div class="grid grid-cols-12 gap-4">
            <ImageUploader
                v-model="images"
                label="Drop your thumbnail image here"
                @onChange="imageChange"
                wrapper-class="col-span-12"
                input-class="h-[150px]"
                :multiple="true"
            />
            <InputField 
                v-model="form.title"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Event Name"
                id="txtTitle"
                :error-message="errors && errors.title ? errors.title[0] : null"
            />
            <DropDown
                v-model="form.category_id"
                :options="categoryOptions"
                label="Category"
                wrapper-class="col-span-12 lg:col-span-4"
                :error-message="errors && errors.category_id ? errors.category_id[0] : null"
            />
            <InputField
                v-model="form.slots"
                type="number"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Slots"
                id="ddlSlots"
                :error-message="errors && errors.slots ? errors.slots[0] : null"
            />
            <DatePicker
                v-model="eventDate"
                @onChange="eventDateChange"
                label="Event Date"
                wrapper-class="col-span-12 lg:col-span-2"
                id="dtEventDate"
                :error-message="errors && errors.start ? errors.start[0] : null"
            />
            <DatePicker
                v-model="form.publish_date"
                label="Publish Date"
                wrapper-class="col-span-12 lg:col-span-2"
                id="dtPublishDate"
                :error-message="errors && errors.publish_date ? errors.publish_date[0] : null"
            />
            <DatePicker
                v-model="timeFrom"
                @onChange="timeFromChange"
                label="Start Time"
                :is-time-picker="true"
                wrapper-class="col-span-12 lg:col-span-2"
                id="dtTimeStart"
                :error-message="errors && errors.start ? errors.start[0] : null"
            />
            <DatePicker
                v-model="timeTo"
                @onChange="timeToChange"
                label="End Time"
                :is-time-picker="true"
                wrapper-class="col-span-12 lg:col-span-2"
                id="dtTimeEnd"
                :error-message="errors && errors.end ? errors.end[0] : null"
            />
            <InputField 
                v-model="form.link"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Meeting Link"
                id="txtLink"
                :error-message="errors && errors.link ? errors.link[0] : null"
            />
            <DropDown 
                v-model="form.prefecture_id"
                @onChange="prefectureChange"
                :options="locationOptions"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Location"
                id="txtLoc"
                :error-message="errors && errors.prefecture_id ? errors.prefecture_id[0] : null"
            />

            <InputField 
                v-model="form.address"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Address"
                id="txtAddress"
                :error-message="errors && errors.address ? errors.address[0] : null"
            />

            <DropDown 
                v-model="form.is_published"
                :options="statusOptions"
                wrapper-class="col-span-12 lg:col-span-2"
                label="Status"
                id="txtStatus"
                :error-message="errors && errors.is_published ? errors.is_published[0] : null"
            />
            <CheckboxDropDown  
                v-model="form.account_types"
                :options="visibilityOptions"
                wrapper-class="col-span-12 lg:col-span-2"
                label="Visibility"
                id="txtVisibility"
                :error-message="errors && errors.account_types ? errors.account_types[0] : null"
            />

            <div class="col-span-12 border-b border-gray-300"></div>

            <DropDown
                v-model="guestId"
                :options="guestOptions"
                wrapper-class="col-span-12 lg:col-span-4"
                label="Guest"
                id="ddlGuest"
                :error-message="errors && errors.guestId ? errors.guestId : null"
            />
            <DropDown
                v-model="guestRole"
                :options="roleOptions"
                wrapper-class="col-span-12 lg:col-span-2"
                label="Guest Role"
                id="ddlGuestRole"
                :error-message="errors && errors.guestRole ? errors.guestRole : null"
            />

            <div class="col-span-12 lg:col-span-2 flex h-full lg:mt-7">
                <ButtonInnerBlue @click="addGuest" add-class="w-full"> Add </ButtonInnerBlue>
            </div>

            <div v-if="attendees.length > 0" class="col-span-12 flex flex-wrap gap-6">
                <div v-for="attendee in attendees" :key="attendee.user_id" class="flex flex-col items-center justify-center group cursor-pointer">
                    <div class="flex relative mb-1">
                        <div class="flex justify-center items-center rounded-full bg-purple-500 w-16 h-16 text-white text-[20px] uppercase">{{ attendee.name.substring(0,2) }}</div>
                        <div @click="removeGuest(attendee)" v-if="attendee.role_id !== 3" class="flex justify-center items-center absolute -right-1 w-6 h-6 bg-white rounded-full shadow-xl text-xs text-gray-600 border border-default-border">x</div>
                    </div>
                    <span class="font-[600] text-[11px] md:text-[13px]">{{ attendee.name }}</span>
                    <span class="text-[11px] text-gray-600">{{attendee.role }}</span>
                </div>
            </div>
           
            <RichTextEditor
                v-if="renderComponent"
                v-model="form.description"
                wrapper-class="col-span-12 lg:col-span-12 h-[400px]"
                input-class="bg-control-blue"
                label="Description"
                id="txtDesc"
            />
        </div>
        <div class="flex lg:justify-end w-full">
            <div class="flex flex-col lg:flex-row w-full lg:w-auto gap-4">
                <ButtonOuterBlue 
                    @click="router.back()" 
                    add-class="w-full lg:w-[247px]"
                >
                    Cancel
                </ButtonOuterBlue>

                <ButtonInnerBlue
                    @click="saveEvent" 
                    add-class="w-full lg:w-[247px]"
                >
                    {{ route.params.uuid ? 'Update event' : 'Create event' }}
                </ButtonInnerBlue>
            </div>
        </div>
    </div>
</template>
<script setup>
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import RichTextEditor from '@/components/common/RichTextEditor.vue'
    import CheckboxDropDown from '@/components/common/CheckboxDropDown.vue'
    import ImageUploader from '@/components/common/ImageUploader.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import { ref, onMounted, nextTick, computed } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { useStore } from 'vuex'
    import { eventCategoryOptions, prefectureOptions, accountTypeIdOptions, teacherIdOptions } from '../../../helpers/dropdown'
    import moment from 'moment-timezone'
    

    const route = useRoute()
    const router = useRouter()

    const store = useStore()

    const role = computed(() => store.state.global.role)

    const form = ref({
        id:null,
        category_id: null,
        title: '',
        description: '',
        slots: '',
        start: '',
        end: '',
        publish_date: moment(new Date()).format('YYYY-MM-DD'),
        link: '',
        prefecture_id: '',
        is_published: '',
        account_types: [],
        attendees: [],
        address: '',
        update_image: 0
    })
    const images = ref([])
    const errors = ref({})
    const attendees = ref([])
    const eventDate = ref(null)
    const timeFrom = ref(null)
    const timeTo = ref(null)
    const guestId = ref(null)
    const guestRole = ref(null)
    const categoryOptions = ref([])
    const locationOptions = ref([])
    const visibilityOptions = ref([])
    const guestOptions = ref([])
    const statusOptions = ref([
        {value: 1, text: 'Published'},
        {value: 0, text: 'Draft'}
    ])
    const roleOptions = ref([
        {value: 1, text: 'Organizer'},
        {value: 2, text: 'Guest'}
    ])
    const renderComponent = ref(true)
   
    async function reRenderComponent(){
        renderComponent.value = false
        await nextTick()
        renderComponent.value = true
    }

    function resetField(){
        Object.keys(form.value).forEach((key) => {
            if(key === 'publish_date')
                form.value[key] = moment(new Date()).format('YYYY-MM-DD')
            else if(Array.isArray(form.value[key]))
                form.value[key] = []
            else
                form.value[key] = ''
        })
        form.value.update_image = 0
    }

    function getFormData(){
        let formData = new FormData()

        Object.keys(form.value).forEach((key) => {
            if(Array.isArray(form.value[key]))
                form.value[key].forEach((item) => {

                    if(typeof item === "object")
                        formData.append(key + '[]', JSON.stringify(item))
                    else
                        formData.append(key + '[]', item)

                })
            else
                formData.append(key, form.value[key])
        })

        images.value.forEach((item) => {
            formData.append('images[]', item)
        })
       
        return formData
    }

    function bindValuesDateTime(){
        form.value.start = null
        form.value.end = null
        
        if(timeFrom.value)
            form.value.start = eventDate.value + ' ' + timeFrom.value.hours + ':' + timeFrom.value.minutes
        
        if(timeTo.value)
            form.value.end = eventDate.value + ' ' + timeTo.value.hours + ':' + timeTo.value.minutes
               
        form.value.start = moment(form.value.start).format('YYYY-MM-DD HH:mm')
        form.value.end = moment(form.value.end).format('YYYY-MM-DD HH:mm')
    }

    function timeFromChange(e){
        bindValuesDateTime()
    }

    function timeToChange(e){
        bindValuesDateTime()
    }

    function eventDateChange(e){
        bindValuesDateTime()
    }

    function imageChange(e){
        form.value.update_image = 1
    }

    function prefectureChange(e){
        form.value.prefecture_id = e ? e : ''
    }

    function addGuest(){
        const object = {}
        errors.value = {}

        if(guestId.value)
            object.user_id = guestId.value
        else{
            errors.value.guestId = 'Required Guest'
            return
        }

        if(attendees.value.find(x => x.user_id === guestId.value)){
            errors.value.guestId = 'Guest Already Exists'
            return
        }
           
        if(guestRole.value)
            object.role_id = guestRole.value
        else{
            errors.value.guestRole = 'Required Role'
            return
        }
            
        form.value.attendees.push(object)
        attendees.value.push({
            user_id: guestId.value,
            name: guestOptions.value.find(x => x.value === guestId.value).text,
            role_id: guestRole.value,
            role: roleOptions.value.find(x => x.value === guestRole.value) ? roleOptions.value.find(x => x.value === guestRole.value).text : 'Student'
        })

        guestId.value = null
        guestRole.value = null
    }

    function removeGuest(item){
        attendees.value = attendees.value.filter(x => x.user_id !== item.user_id)
        form.value.attendees = form.value.attendees.filter(x => x.user_id !== item.user_id )
    }

    async function getDetails(){
        await axios.get('/v2/events/'+ route.params.uuid + '/details').then((response) => {
            const event = response.data.event
            const formVal = form.value

            formVal.id = event.id
            formVal.category_id = event.category_id
            formVal.title = event.title
            formVal.description = event.description
            formVal.slots = event.slots
            formVal.start = moment(event.start).tz('Asia/Manila').format('YYYY-MM-DD HH:mm')
            formVal.end = moment(event.end).tz('Asia/Manila').format('YYYY-MM-DD HH:mm')
            formVal.publish_date = event.publish_date
            formVal.link = event.link
            formVal.prefecture_id = event.prefecture_id ? event.prefecture_id : ''
            formVal.address = event.address ? event.address : ''
            formVal.account_types = event.event_account_types.map((item) => item.account_type_id)
            formVal.attendees = event.attendees.map((item) => {
                return {
                    user_id: item.user_id,
                    role_id: item.role_id
                }
            })
            formVal.is_published = event.is_published
            timeFrom.value = {
                hours:  moment(event.start).tz('Asia/Manila').format('HH'),
                minutes:  moment(event.start).tz('Asia/Manila').format('mm')
            }
            timeTo.value = {
                hours:  moment(event.end).tz('Asia/Manila').format('HH'),
                minutes:  moment(event.end).tz('Asia/Manila').format('mm')
            }
            eventDate.value = moment(event.start).tz('Asia/Manila').format('YYYY-MM-DD')
            attendees.value = event.attendees.map((item) =>{
                return {
                    user_id: item.user.id,
                    name: item.user.name_en,
                    role_id: item.role_id,
                    role: item.role
                }
            })
            images.value = event.media.length > 0 ? event.media.map((item) => item.original_url): []

            form.value = formVal
        })
    }

    async function saveEvent(){
        let axiosConfig = {}

        await store.dispatch('toggleLoader')
        
        if(route.params.uuid){
            axiosConfig = {
                url: '/v2/events/' + route.params.uuid +'/update',
                method: 'post',
                data: getFormData()
            }
        }else{
            delete form.value.id
            axiosConfig = {
                url: '/v2/events/create',
                method: 'post',
                data: getFormData()
            }
        }

        await axios(axiosConfig).then(async(response) =>{
            await store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: route.params.uuid ? 'Event details sucessfully updated': 'Event successfully created.'
            })

            router.push({
                name: role.value + '_event_details',
                params: {
                    uuid: route.params.uuid ?  route.params.uuid : response.data.event.uuid
                }
            })
        }).catch(async(error) => {
            errors.value = error.response.data.errors
        })

        await store.dispatch('toggleLoader')
    }

    onMounted(async() => {
        await store.dispatch('toggleLoader')
        
        categoryOptions.value = await eventCategoryOptions()
        locationOptions.value = await prefectureOptions()
        visibilityOptions.value = await accountTypeIdOptions()
        guestOptions.value = await teacherIdOptions()

        if(route.params.uuid){
            await getDetails()
            await reRenderComponent()
        }else{
            resetField()
        }

        await store.dispatch('toggleLoader')
        
    })
</script>