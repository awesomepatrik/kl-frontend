<template>
    <ModalContainer v-if="user" :is-open="props.open" :user-details="props.user" :show-thumbnail="true" :close-click="closeModal" wrapper-class="w-full lg:w-4/12">
        <h2 class="header-title text-center mb-4">{{ props.user.name_en }}</h2>

        <div v-if="showSpinner" class="flex w-full h-[200px] justify-center items-center">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <template v-else>
            <ProfileSocialMedia :user="user"/>
            <div class="flex items-center w-full flex-col divide-y border border-gray-200 mb-12">
                <div class="flex w-full py-2 px-4 lg:px-10 gap-2 items-center" :class="isEditProfile ? 'py-2' : 'py-4'">
                    <span class="control-label w-3/12">所在地</span>
                    <InputField
                        v-if="isEditProfile" 
                        v-model="publicProfile.location"
                        input-class="h-[40px]" 
                    />
                    <span v-else class="text-[11px] md:text-[13px] font-[500]">{{ publicProfile.location }}</span>
                </div>
                <div class="flex w-full py-2 px-4 lg:px-10 gap-2 items-center" :class="isEditProfile ? 'py-2' : 'py-4'">
                    <span class="control-label w-3/12">趣味</span>
                    <InputField 
                        v-if="isEditProfile" 
                        v-model="publicProfile.hobbies"
                        input-class="h-[40px]"  
                    />
                    <span v-else class="text-[11px] md:text-[13px] font-[500]">{{ publicProfile.hobbies }}</span>
                </div>
                <div class="flex w-full py-2 px-4 lg:px-10 gap-2 items-center" :class="isEditProfile ? 'py-2' : 'py-4'">
                    <span class="control-label w-3/12">海外渡航歴</span>
                    <InputField 
                        v-if="isEditProfile" 
                        v-model="publicProfile.intl_travel_history"
                        input-class="h-[40px]" 
                    />
                    <span v-else class="text-[11px] md:text-[13px] font-[500]">{{ publicProfile.intl_travel_history }}</span>
                </div>
                <div class="flex w-full py-2 px-4 lg:px-10 gap-2 items-center" :class="isEditProfile ? 'py-2' : 'py-4'">
                    <span class="control-label w-3/12">理想のキャリア</span>
                    <InputField 
                        v-if="isEditProfile" 
                        v-model="publicProfile.ideal_career"
                        input-class="h-[40px]"  
                    />
                    <span v-else class="text-[11px] md:text-[13px] font-[500]">{{ publicProfile.ideal_career }}</span>
                </div>
                <div class="flex w-full py-2 px-4 lg:px-10 gap-2 items-center" :class="isEditProfile ? 'py-2' : 'py-4'">
                    <span class="control-label w-3/12">意気込み</span>
                    <InputField 
                        v-if="isEditProfile" 
                        v-model="publicProfile.enthusiasm"
                        input-class="h-[40px]"  
                    />
                    <span v-else class="text-[11px] md:text-[13px] font-[500]">{{ publicProfile.enthusiasm }}</span>
                </div>
            </div>

            <div v-if="props.user.id === currentUser.id" class="flex flex-col lg:flex-row items-center w-full py-6 px-4 lg:px-10 gap-2">
                <template v-if="!isEditProfile">
                    <ButtonOuterBlue @click="closeModal" add-class="w-full">キャンセル</ButtonOuterBlue>
                    <ButtonInnerBlue @click="isEditProfile = true" add-class="w-full">編集</ButtonInnerBlue>
                </template>
                <template v-else>
                    <ButtonOuterBlue @click="isEditProfile = false" add-class="w-full">キャンセル</ButtonOuterBlue>
                    <ButtonInnerBlue @click="savePublic" :show-spinner="saveSpinner" add-class="w-full">完了</ButtonInnerBlue>
                </template>
            </div>
        </template>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { computed, ref, watch } from 'vue'
    import { useStore } from 'vuex'
    import Spinner from '@/components/Spinner.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputField from '@/components/common/InputField.vue'
    import ProfileSocialMedia from '@/components/common/ProfileSocialMedia.vue'


    const store = useStore()
    const currentUser = computed(() => store.state.global.user)

    const showSpinner = ref(false)
    const saveSpinner = ref(false)
    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        },
        user: {
            type: Object,
            default: null
        }
    })
    const emit = defineEmits(['close'])
    const socialMediaAccounts = ref([])
    const publicProfile = ref({
        location:'',
        hobbies: '',
        intl_travel_history: '',
        ideal_career: '',
        enthusiasm: ''
    })
    const editableValue = ref(props.editable)
    const isEditProfile = ref(false)

    async function getPublicProfile(){
        let param = { is_public: 1, user_id: props.user.id}
        await axios.get('/v2/students/user-profile',{
            params: param
        }).then((response) => {
            if(response.data.user_profile){
                const data = JSON.parse(response.data.user_profile.data);
                const publicForm = publicProfile.value;

                publicForm.location = data.location;
                publicForm.hobbies = data.hobbies;
                publicForm.ideal_career = data.ideal_career;
                publicForm.intl_travel_history = data.intl_travel_history;
                publicForm.enthusiasm = data.enthusiasm;
            }
        })
    }

    async function savePublic(){
        saveSpinner.value = true
        await axios.post('/v2/students/user-profile', {
            data: JSON.stringify(publicProfile.value),
            is_public: 1,
        }).then((response) => {
            isEditProfile.value = false
            saveSpinner.value = false
        })
    }

    function closeModal(){
        emit('close');
    }

    watch(() => props.open, async (newVal, oldVal) => {
        if (newVal) {
            showSpinner.value = true;
            socialMediaAccounts.value = [];
            Object.keys(publicProfile.value).forEach((index) => {publicProfile.value[index] = ''});
            await getPublicProfile();
            showSpinner.value = false;
        }
    })
</script>