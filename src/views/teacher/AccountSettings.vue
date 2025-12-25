<template>
    <div class="flex flex-col w-full">
        <h2 class="header-title mb-4">Account Settings</h2>

        <div class="flex flex-col lg:flex-row w-full lg:space-x-5 space-y-3 lg:space-y-0">
            <div class="w-full border-none space-y-4">
                <vue-collapsible-panel :expanded="false" class="rounded-lg bg-white border border-default-border text-black" >
                    <template #title>
                        <div class="control-label tracking-[0.1em] text-black">General</div>
                    </template>
                    <template #content>
                        <div class="flex flex-col w-full space-y-3">
                            <div class="flex flex-col w-full justify-center items-center gap-3">
                                <Avatar v-model="currentUser" :editable="true"/>
                                <ButtonOuterBlue @click="modalProfile = true" add-class="w-[150px]">プロフィールを見る</ButtonOuterBlue>
                            </div>
                            <div class="flex flex-col lg:flex-row items-center gap-3">
                                <InputField label="Full Name" id="full-name" v-model="form.general.name_en"/>

                                <div class="flex w-full gap-3 mt-3 lg:mt-0">
                                    <DropDown label="性別" :options="gender" wrapper-class="w-2/6" v-model="form.general.gender"/>
                                    <DatePicker label="Date of Birth" wrapper-class="w-full" v-model="form.general.birthdate"/>
                                </div>

                            </div>
                            <div class="flex w-full">
                                <InputField label="Zoom Link" id="zoom-link" v-model="form.general.zoom_link"/>
                            </div>
                            <ButtonInnerBlue @click="submitForm('general-details')" :show-spinner="showGeneralSpinner">Update</ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="false" class="rounded-lg bg-white border border-default-border text-black">
                    <template #title>
                        <div class="control-label tracking-[0.1em] text-black">Password</div>
                    </template>
                    <template #content>
                        <div class="flex w-full flex-col">
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3">
                                <div class="cols-span-1 -mb-4 lg:mb-0">
                                    <InputField label="Current Password" id="current-password" type="password" v-model="form.password.old_password"/>
                                </div>
                                <div class="cols-span-1 ">
                                </div>
                                <div class="col-span-1 flex">
                                    <InputField label="New Password" id="new-password" type="password" v-model="form.password.new_password"/>
                                </div>
                                <div class="col-span-1 flex">
                                    <InputField label="Confirm New Password" id="confirm-password" type="password" v-model="form.password.new_password_confirmation"/>
                                </div>
                            </div>
                            <ButtonInnerBlue @click="submitForm('password-details')" :show-spinner="showPasswordSpinner">Update</ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="false" class="rounded-lg bg-white border border-default-border text-black" hidden>
                    <template #title>
                        <div class="control-label tracking-[0.1em] text-black">Subscription</div>
                    </template>
                    <template #content>
                        <div class="flex flex-col w-full space-y-3">
                            <InputField label="Subscription Details" id="subscription-details"/>
                            <InputField label="I want to receive" id="want-to-receive"/>
                            <span class="control-label tracking-[0.1em] w-full text-black">Q & A <center>Question from Students</center></span>

                            <div class="flex w-full">
                                <RoundedCheckbox id="lorem-ipsum" label="Lorem Ipsum" add-class="mr-3" v-model="subscription.check1"/>
                                <RoundedCheckbox id="lorem-ipsum" label="Student posted a question" v-model="subscription.check2"/>
                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>

            <div class="w-full border-none  space-y-4">
                <vue-collapsible-panel :expanded="false" class="rounded-lg bg-white border border-default-border text-black">
                    <template #title>
                        <div class="control-label tracking-[0.1em] text-black">Email</div>
                    </template>
                    <template #content>
                        <div class="flex flex-col w-full">
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-3">
                                <div class="col-span-1 flex items-center">
                                    <InputField label="Current Email Address" id="current-email" v-model="form.email.current_email"/>
                                </div>
                                <div class="col-span-1 flex items-center">
                                    <InputField label="New Email Address" id="new-email" type="email" v-model="form.email.new_email"/>
                                </div>
                                <!-- <div class="col-span-1 flex items-center">
                                    <InputField label="Password" id="password" type="password"/>
                                </div> -->
                            </div>
                            <ButtonInnerBlue @click="showModal">Update</ButtonInnerBlue>
                        </div>

                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="false" class="rounded-lg bg-white border border-default-border text-black">
                    <template #title>
                        <div class="control-label tracking-[0.1em] text-black">Skills</div>
                    </template>
                    <template #content>
                        <div class="flex flex-col min-h-[380px]">
                            <div class="flex mb-3 ">
                                <DropDown 
                                    v-model="courseSkill"
                                    :options="courseList" 
                                    wrapper-class="w-auto lg:min-w-[110px]"
                                    input-class="h-[32px]"
                                    @onChange="skillChange"
                                />
                            </div>
                            <div class="flex flex-wrap w-full mb-7">
                                <template v-for="item in subjectList" :key="item.id">
                                    <RoundedCheckbox v-model="item.checked"  
                                        :label="item.text" 
                                        add-class="mr-1 mb-2"
                                        @click="checkSkill(item)" 
                                    />
                                </template>

                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>
        </div>
    </div>

    <ModalContainer :is-open="modalShow" wrapper-class="w-full md:w-3/6 lg:w-2/6" :close-click="closeModal">
        <div class="flex w-full flex-col justify-center items">
            <div class="flex flex-col w-full justify-center">
                <div class="flex w-full justify-center">
                    <Warning/>
                </div>
                <h2 class="text-center font-[600] text-[20px] leading-[27px] tracking-[0.1em] text-black">Email Address Confirmation</h2>
            </div>

            <div class="flex flex-col p-10">
                <p class="text-center font-[400] text-[13px] leading-[20px] tracking-[0.05em] mb-3 text-black">If your email address changes you will be logged out and will not be able to log in until you reconfirm your account with the new email address.</p>
                <InputField label="Password" type="password" id="alert-password" v-model="form.email.password"/>

                <div class="flex flex-col lg:flex-row w-full gap-3 mt-8">
                    <ButtonInnerBlue add-class="w-full" @click="submitForm('email-details')" :show-spinner="showEmailSpinner">Update</ButtonInnerBlue>
                    <ButtonOuterBlue add-class="w-full" @click="closeModal">Cancel</ButtonOuterBlue>
                </div>
            </div>
        </div>
    </ModalContainer>

    <ProfileViewModal :open="modalProfile" :user="currentUser" @close="closeProfileModal"/>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputField from '@/components/common/InputField.vue'
    import RoundedCheckbox from '@/components/common/RoundedCheckbox.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import Avatar from '@/components/common/Avatar.vue'
    import ProfileViewModal from '@/components/modals/ProfileViewModal.vue'

    import {computed, ref, onMounted} from 'vue'
    import {useStore} from 'vuex'

    const store = useStore()
    const currentUser = computed(() => store.state.global.user)
    const courseList = computed(() => {
        let items = [{
            value: null,
            text: 'All Skills'
        }]
        store.state.global.courses.forEach((item) =>{
            items.push({
                value: item.uuid,
                text: item.name
            })
        })

        return items
    })

    let currentSubjectList = []
    const showGeneralSpinner = ref(false)
    const showEmailSpinner = ref(false)
    const showPasswordSpinner = ref(false)
    const courseSkill = ref(null)
    const subjectList = ref([])
    const subscription = ref({
        check1: false,
        check2:true
    })
    const gender = ref([
        {value: 'M', text: '男性'},
        {value: 'F', text: '女性'}
    ])
    const modalShow = ref(false)
    const modalProfile = ref(false)
    const form = ref({
        general: {
            name_en: '',
            gender: 'M',
            birthdate: null,
            zoom_link: '',
        },
        email: {
            current_email: '',
            new_email: '',
            password: '',
        },
        password: {
            old_password: null,
            new_password: null,
            new_password_confirmation: null,
        },
        subject_uuids: []
    });
    const errors = ref({});

    function showModal(){
        modalShow.value = true;
    }

    function closeModal(){
        modalShow.value = false;
    }

    function closeProfileModal(){
        modalProfile.value = false
    }

    async function submitForm(formType = null) {
        let endpoint = null, formData = null, jsonData = null;

        switch(formType) {
            case 'general-details':
                showGeneralSpinner.value = true;

                endpoint = '/v2/teachers/details';
                jsonData = form.value.general;
                await apiPut(endpoint, jsonData);

                showGeneralSpinner.value = false;
                break;
            case 'email-details':
                showEmailSpinner.value = true;

                endpoint = '/v2/account/change-email';
                jsonData = form.value.email;
                await apiPut(endpoint, jsonData, 'isEmail');

                showEmailSpinner.value = false;
                break;
            case 'password-details':
                showPasswordSpinner.value = true;

                endpoint = '/v2/account/password';
                jsonData = form.value.password;
                await apiPut(endpoint, jsonData, 'isPassword');

                showPasswordSpinner.value = false;
                break;
        }

        return true;
    }

    async function logout() {
        await store.dispatch('logout').then( () =>{
            showEmailSpinner.value = false;
            location.href = '/';
        });
    }

    async function apiPut(endpoint, payload, formType = null) {
        await axios.put(endpoint, payload).then(async(response) =>{
            store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:'User saved successfully.'
            })

            if (formType == 'isEmail') logout();
            if (formType == 'isPassword') Object.keys(payload).forEach(key => { payload[key] = null; });
        }).catch((error) => {
            let errorData = error.response.data.errors;
            if (formType == 'isEmail' && (checkKey(errorData, 'new_email') || checkKey(errorData, 'current_email'))) closeModal();

            errors.value = errorData;
        })
    }

    function checkKey(object, keyName) {
        return Object.keys(object).some(key => key === keyName);
    }

    function bindSkill(subject){
        const findObj = currentSubjectList.find(x => x === subject.uuid)
        if(findObj)
            return true
        else 
            return false
    }

    async function skillChange(e){
       
        await axios.get(e ? '/v2/courses/'+ e + '/subjects' : '/v2/subjects').then((response) =>{
            subjectList.value = response.data.subjects.map((item) => {
                return {
                    value: item.uuid,
                    text: item.name,
                    checked: bindSkill(item)
                }
            })
        })
    }

    async function checkSkill(item){
        if(item.checked){
            currentSubjectList = currentSubjectList.filter(x => x !== item.value)
            form.value.subject_uuids = currentSubjectList
        }else{
            form.value.subject_uuids = currentSubjectList
            form.value.subject_uuids.push(item.value)
        }

        await axios.post('/v2/teachers/' + currentUser.value.uuid + '/subjects',  {subject_uuids: form.value.subject_uuids})
    }

    onMounted(async () =>{
        let general = form.value.general;
        let email = form.value.email;

        await store.dispatch('toggleLoader')
        await store.dispatch('getUser')

        //courses
        await store.dispatch('getOnlineLessonCourses')
        
        //get current subjects
        await axios.get('/v2/teachers/' + currentUser.value.uuid + '/subjects').then((response) =>{
            currentSubjectList = response.data.map((item) => item.uuid)
        })

        //list of subjects
        await axios.get('/v2/subjects').then((response) =>{
            subjectList.value = response.data.subjects.map((item) => {
                return {
                    value: item.uuid,
                    text: item.name,
                    checked: bindSkill(item)
                }
            })
        })
        
        Object.keys(general).forEach(
            (key) => general[key] = key == 'gender' ? 
            currentUser.value[key] === '男性' ? 'M' : 'F' : currentUser.value[key]
        );
        Object.keys(email).forEach((key) => email['current_email'] = currentUser.value['email']);
        await store.dispatch('toggleLoader')
    })

</script>

<style scoped>
    .vcpg {
        border: none !important;
    }
</style>