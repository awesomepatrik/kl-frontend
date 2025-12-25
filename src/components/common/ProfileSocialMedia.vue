<template>
    <div class="flex gap-2 justify-center items-center mb-4">
        <div v-for="(item, index) in socialMediaAccounts" :key="index">
            <Facebook v-if="item.type == 'facebook'" class="cursor-pointer" @click="editSocialMediaAccount(item)"/>
            <Twitter v-else-if="item.type == 'twitter'" class="cursor-pointer" @click="editSocialMediaAccount(item)"/>
        </div>
        <a v-if="currentUser.id === user.id" class="flex items-center justify-center w-[29px] h-[29px] border-dashed border border-btn-blue rounded-full text-btn-blue cursor-pointer" @click="socialMediaModal = true"> + </a>
    </div>

     <ModalContainer :is-open="socialMediaModal" :close-click="closeSocialMediaModal" wrapper-class="w-full lg:w-4/12">
        <h2 class="header-title text-center mb-4">Social Media Account</h2>

        <div class="flex items-center w-full flex-col divide-y border border-gray-200">
            <div class="flex w-full py-4 px-4 lg:px-10 gap-2 items-center">
                <span class="control-label w-3/12">Type</span>
                <DropDown
                    v-model="socialMediaTypeForm.type"
                    :options="typeOptions"
                    placeholder="Select Type"
                    wrapper-class="w-full"
                    input-class="h-[40px]"
                    id="ddlType"
                />
            </div>
            <div class="flex w-full py-4 px-4 lg:px-10 gap-2 items-center">
                <span class="control-label w-3/12">Url Link</span>
                <InputField
                    v-model="socialMediaTypeForm.url_link"
                    input-class="h-[40px]"
                    :error-message="socialMediaFieldErrors.url_link ? socialMediaFieldErrors.url_link[0] : null"
                />
            </div>
        </div>

        <div class="flex flex-col lg:flex-row items-center w-full py-6 px-4 lg:px-10 gap-2">
            <ButtonOuterBlue @click="socialMediaModal = false" add-class="w-full">キャンセル</ButtonOuterBlue>
            <ButtonInnerBlue :show-spinner="socialMediaTypeSpinner.saving" @click="saveSocialMediaAccount" add-class="w-full">完了</ButtonInnerBlue>
            <ButtonOuterRed :show-spinner="socialMediaTypeSpinner.deleting" v-if="isEditSocialMediaAccount" @click="deleteSocialMediaAccount" add-class="w-full">Delete</ButtonOuterRed>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { onMounted, ref, watch, computed } from 'vue'
    import { useStore } from 'vuex'
    import Facebook from '@/components/common/svg/social/Facebook.vue'
    import Twitter from '@/components/common/svg/social/Twitter.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputField from '@/components/common/InputField.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ButtonOuterRed from '@/components/common/ButtonOuterRed.vue'
   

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

    const store = useStore()

    const currentUser = computed(() => store.state.global.user)

    const user = ref(props.user)
    const isEditSocialMediaAccount = ref(false)
    const socialMediaAccounts = ref([])
    const socialMediaModal = ref(false)
    const socialMediaTypeForm = ref({
        'type' : null,
        'url_link' : null,
        'uuid' : null
    })
    const typeOptions = ref([
        {
            value: 'facebook',
            text: 'Facebook'
        },
        {
            value: 'twitter',
            text: 'Twitter'
        },
    ])
    const socialMediaTypeSpinner = ref({
        saving: false,
        deleting: false,
        processing: false
    })
    const socialMediaFieldErrors = ref({})


    async function getSocialMediaAccount() {
        await axios.get('/v2/students/social-media-account/' + user.value.uuid).then((response) => {
            if(response.data.social_media_account) {
                socialMediaAccounts.value = response.data.social_media_account;
            }
        })
    }

    function editSocialMediaAccount(data) {
        if(currentUser.value.id === user.value.id){
            socialMediaTypeForm.value.type = data.type;
            socialMediaTypeForm.value.url_link = data.url_link;
            socialMediaTypeForm.value.uuid = data.uuid;

            isEditSocialMediaAccount.value = true;
            socialMediaModal.value = true;
        }else
            window.open(data.url_link, "_blank")
    }

    async function saveSocialMediaAccount() {
        socialMediaTypeSpinner.value.saving = true;
        await axios.post('/v2/students/social-media-account/' + user.value.uuid, socialMediaTypeForm.value).then(async (response) => {
            await reloadSocialMediaAccount();
            socialMediaTypeSpinner.value.saving = false;
        }).catch(async (error) =>{
            // Handle error
            socialMediaFieldErrors.value = error.response.data.errors;
            socialMediaTypeSpinner.value.saving = false;
        });
    }

    async function deleteSocialMediaAccount() {
        socialMediaTypeSpinner.value.deleting = true;
        await axios.delete('/v2/students/social-media-account/'+ socialMediaTypeForm.value.uuid).then(async (response) => {
            await reloadSocialMediaAccount();
            socialMediaTypeSpinner.value.deleting = false;

            store.dispatch('showToaster', {
                open: true,
                type: 'success',
                message: 'Successfully deleted social media account'
            });
        }).catch(async (error) =>{
            // Handle error
            socialMediaTypeSpinner.value.deleting = false;
        });
    }

    function closeSocialMediaModal() {
        socialMediaModal.value = false
        isEditSocialMediaAccount.value = false;
        setObjectValuesToNull(socialMediaTypeForm.value);
    }

    async function reloadSocialMediaAccount() {
        await getSocialMediaAccount();
        setObjectValuesToNull(socialMediaTypeForm.value);
        socialMediaModal.value = false;
        isEditSocialMediaAccount.value = false;
    }

    function setObjectValuesToNull(obj) {
        Object.keys(obj).forEach((i) => obj[i] = null);
    }

    onMounted(async() => {
        if(Object.keys(user.value).length > 0){
            await getSocialMediaAccount()
        }
    })

</script>