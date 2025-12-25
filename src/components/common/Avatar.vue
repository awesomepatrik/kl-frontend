<template>
    <div v-if="user" class="relative flex flex-col z-0">
        <div 
            v-if="props.modelValue.profile_picture && props.modelValue.profile_picture != null"
            :class="'flex items-center justify-center rounded-full'" 
            v-bind:style="{ 'background-image': 'url(' + props.modelValue.profile_picture + ')', 'background-size': 'cover', 'width': props.size + 'px', 'height': props.size + 'px' }"
        ></div>
        <div v-else-if="props.modelValue.profile_picture == null && props.modelValue.avatar != null" :class="'flex w-[' + props.size + 'px] h-[' + props.size + 'px] items-center justify-center rounded-full'" v-html="resizeAvatar(props.modelValue.avatar, props.size)"></div>
        <div 
            v-else :class="'flex justify-center items-center rounded-full bg-purple-500 font-[600] text-white uppercase group-hover:border-[4px] border-bg-white'"
            v-bind:style="{ 'width': props.size + 'px', 'height': props.size + 'px', 'font-size': (props.size * 0.4) + 'px'}"
        >
            {{ props.modelValue.name_en.substring(0,2) }}
        </div>

        <div v-if="props.editable" class="absolute z-10 w-full h-full">
            <div class="relative h-full w-full">
                <a v-if="user.profile_picture && user.profile_picture != null"  class="absolute z-20 -top-2 -right-3" href="#" @click="deleteAvatarModal = true">
                    <img class="w-[60px] h-[60px]" alt="Upload Icon" src="../../assets/close-icon.png">
                </a>
                <a class="absolute z-20 -bottom-2 -right-3" href="#" @click="openSettings">
                    <img class="w-[60px] h-[60px]" alt="Upload Icon" src="../../assets/upload-icon.png">
                </a>
            </div>
        </div>
    </div>

    <avatar-cropper
        v-model="showCropper"
        :upload-handler="handleProfilePicChange"
        :mimes="accept"
    />

    <ModalContainer :is-open="avatarSettingsModal" :close-click="closeAvatarSettingsModal" wrapper-class="w-full lg:w-7/12">
        <div class="flex flex-col gap-4 px-4 lg:px-10 pb-4 lg:pb-10">
            <h2 class="header-title mb-4">Avatar Settings</h2>
            
            <!--Avatar Settings-->
            <div class="flex flex-col lg:flex-row w-full h-[500px] lg:h-[250px] gap-4 lg:gap-0">

                <!--Avatar Photo-->
                <div class="w-full lg:w-[350px] h-[250px] flex flex-col lg:flex-row">
                    <div class="flex w-full flex-col items-center justify-between gap-4">
                        <div 
                            v-if="props.modelValue.profile_picture && props.modelValue.profile_picture != null"
                            :class="'flex items-center justify-center rounded-full'" 
                            v-bind:style="{ 'background-image': 'url(' + props.modelValue.profile_picture + ')', 'background-size': 'cover', 'width': '140px', 'height': '140px' }"
                        >
                        </div>
                        <div v-else-if="props.modelValue.profile_picture == null && props.modelValue.avatar != null" 
                            :class="'flex w-[140px] h-[140px] items-center justify-center rounded-full'" 
                            v-html="resizeAvatar(props.modelValue.avatar, props.size)">
                        </div>
                        <div 
                            v-else :class="'flex justify-center items-center rounded-full bg-purple-500 font-[600] text-white uppercase group-hover:border-[4px] border-bg-white'"
                            v-bind:style="{ 'width': '140px', 'height': '140px', 'font-size': (140 * 0.4) + 'px'}"
                        >
                            {{ props.modelValue.name_en.substring(0,2) }}
                        </div>

                        <div class="flex flex-col items-center gap-4">
                            <ButtonInnerBlue add-class="w-[180px] h-[43px]" :show-spinner="profilePictureSpinner.upload_button" @click="showCropper = true">Upload New Image</ButtonInnerBlue>
                            <a class="font-[400] text-[14px] text-[#D24B46]" v-if="props.modelValue.profile_picture != null" href="#" @click="deleteAvatarModal = true">Remove</a>
                        </div>
                    </div>

                    <div class="flex flex-row lg:flex-col justify-center lg:items-center w-full gap-2 mt-2 lg:mt-0">
                        <div class="w-full lg:w-auto h-full border-b lg:border-r border-[#CBD0DA]"></div>
                        <span class="control-label -mb-2 lg:mb-0">or</span>
                        <div class="w-full lg:w-auto h-full border-b lg:border-r border-[#CBD0DA]"></div>
                    </div>
                </div>
                <!--End Avatar Photo-->
               
                <!--Avatar Selection-->
                <div class="w-full flex flex-col lg:flex-row h-[300px] lg:h-[250px] overflow-y-auto">
                    <div class="w-full flex flex-col gap-4">
                        <h2 class="font-[600] text-[12px] md:text-[14px]">Select image</h2>
                        <div v-if="profilePictureSpinner.retrieving" class="flex w-full h-32 justify-center items-center">
                            <Spinner spinner-color="#1F70D2"/>
                        </div>
                        <div v-else class="w-full flex flex-wrap gap-6">
                            <div v-for="(profPic, index) in profilePictures" :key="index">
                                <div class="flex w-full relative cursor-pointer" @click="selectProfilePicture(profPic)">
                                    <div class="z-0 w-[80px] h-[80px] items-center justify-center rounded-full" v-bind:style="{ 'background-image': 'url(' + profPic.original_url + ')', 'background-size': 'cover' }"></div>
                                    <a class="absolute z-10 w-4 h-4 top-0 right-1">
                                        <input v-if="props.modelValue.profile_picture == profPic.original_url" checked="checked" class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-[#86BA05] checked:border-[#86BA05] focus:outline-none transition duration-200 bg-no-repeat cursor-pointer" type="radio" name="flexRadioDefault" :id="'profile-pic-'+profPic.uuid">
                                        <input v-else class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-[#86BA05] checked:border-[#86BA05] focus:outline-none transition duration-200 bg-no-repeat cursor-pointer" type="radio" name="flexRadioDefault" :id="'profile-pic-'+profPic.uuid">
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!--End Avatar Selection-->
            </div>
            <!--End Avatar Settings-->

            <div class="flex w-full justify-end gap-2 mb-4 lg:mb-0">
                <ButtonOuterBlue add-class="w-full lg:w-[150px]" @click="closeAvatarSettingsModal">Cancel</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full lg:w-[150px]" :show-spinner="profilePictureSpinner.apply_button" @click="saveProfilePicture">Apply</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :is-open="deleteAvatarModal" :close-click="closeDeleteAvatarModal" wrapper-class="w-full lg:w-4/12">

        <h2 class="text-center mb-4 font-semibold">Are you sure you want to delete your avatar?</h2>

        <div class="flex flex-col lg:flex-row items-center w-full py-6 px-4 lg:px-10 gap-2">
            <ButtonOuterBlue @click="closeDeleteAvatarModal" add-class="w-full">Cancel</ButtonOuterBlue>
            <ButtonInnerBlue :show-spinner="profilePictureSpinner.deleting" @click="deleteProfilePicture" add-class="w-full">Yes, Delete it!</ButtonInnerBlue>
        </div>
    </ModalContainer>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { computed, ref, watch } from 'vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Spinner from '@/components/Spinner.vue'
    import { resizeAvatar } from '@/helpers/formats'
    import AvatarCropper from "vue-avatar-cropper";

    const props = defineProps({
        modelValue:{
            type:Object,
            default: {}
        },
        size:{
            type:Number,
            default: 140
        },
        editable:{
            type: Boolean,
            default: false
        }
    })
    const avatarSettingsModal = ref(false)
    const deleteAvatarModal = ref(false)
    const profilePictures = ref([])
    const selectedProfilePicture = ref(null)
    const profilePictureSpinner = ref({
        apply_button: false,
        upload_button: false,
        retrieving: false,
        deleting: false
    })
    const accept = ref('image/jpeg, image/png, image/svg')
    const showCropper = ref(false)

    const store = useStore()

    const user = computed(() => store.state.global.user)

    const emit = defineEmits(['closeAvatarSettingsModal', 'closeDeleteAvatarModal'])

    function closeAvatarSettingsModal() {
        avatarSettingsModal.value = false
        emit('closeAvatarSettingsModal')
    }

    function closeDeleteAvatarModal() {
        deleteAvatarModal.value = false
        emit('closeDeleteAvatarModal')
    }

    function selectProfilePicture(profPic) {
        document.getElementById("profile-pic-" + profPic.uuid).click()
        selectedProfilePicture.value = profPic
    }

    async function getProfilePictures() {
        profilePictureSpinner.value.retrieving = true
        await axios.get('/v2/students/' + props.modelValue.uuid + '/profile-pictures').then((response) => {
            profilePictures.value = response.data
            profilePictureSpinner.value.retrieving = false
        })
    }

    async function handleProfilePicChange(e) {
        profilePictureSpinner.value.upload_button = true
        profilePictures.value = []

        let imgDataUrl = e.getCroppedCanvas().toDataURL('image/jpeg');
        let randName = (Math.random() + 1).toString(36).substring(2);

        urltoFile(imgDataUrl, randName+'.jpg', 'image/jpeg').then(async function(file) {
            let formData = new FormData()
            formData.append('profile_pic', file)

            await axios.post('/v2/students/' + props.modelValue.uuid + '/upload-profile-pic', formData)
            .then((response) => {
                profilePictureSpinner.value.apply_button = true
                store.dispatch('getUser')
                getProfilePictures()

                profilePictureSpinner.value.upload_button = false
            })
        })
    }

    function urltoFile(url, filename, mimeType){
        if (url.startsWith('data:')) {
            var arr = url.split(','),
                mime = arr[0].match(/:(.*?);/)[1],
                bstr = atob(arr[arr.length - 1]), 
                n = bstr.length, 
                u8arr = new Uint8Array(n);
            while(n--){
                u8arr[n] = bstr.charCodeAt(n);
            }
            var file = new File([u8arr], filename, {type:mime || mimeType});
            return Promise.resolve(file);
        }
        return fetch(url)
            .then(res => res.arrayBuffer())
            .then(buf => new File([buf], filename,{type:mimeType}));
    }

    async function saveProfilePicture() {
        profilePictureSpinner.value.apply_button = true
        
        if(selectedProfilePicture.value == null) {
            store.dispatch('showToaster',{
                open:true,
                type:'error',
                message: "No Image Selected"
            })

            profilePictureSpinner.value.apply_button = false
            return false
        }

        let param = {
            profile_picture: selectedProfilePicture.value.original_url
        }

        await axios.put('/v2/students/' + props.modelValue.uuid, param)
        .then((response) => {
            store.dispatch('getUser')
            profilePictureSpinner.value.apply_button = false
            closeAvatarSettingsModal()
        })
    }

    async function deleteProfilePicture() {
        profilePictureSpinner.value.deleting = true

        let param = {
            profile_picture: null
        }

        await axios.put('/v2/students/' + props.modelValue.uuid, param)
        .then((response) => {
            store.dispatch('getUser')
            profilePictureSpinner.value.deleting = false
            closeDeleteAvatarModal()
        })
    }

    function openSettings(){
        if(user.value.profile_picture !== null) {
            selectedProfilePicture.value = {
                original_url: user.value.profile_picture
            }
        }
        avatarSettingsModal.value = true
        getProfilePictures()
    }

    watch(() => props.openDeleteAvatar, (newVal, oldVal) => {
        if(newVal == true) {
            deleteAvatarModal.value = true
        }
    })

    watch(() => user.value.profile_picture, (newVal, oldVal) => {
        selectedProfilePicture.value = {
            original_url: newVal
        }
        profilePictureSpinner.value.apply_button = false
    })

</script>

<style scoped>
</style>