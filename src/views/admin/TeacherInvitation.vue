<template>
    <div class="content-container items-center justify-center">
        <h2 class="header-title mb-3 text-center">Teacher Invitation</h2>
        <span class="font-[400] text-[13px] leading-[20px] tracking-[0.05em] text-black opacity-50 mb-10 text-center">
            Send a direct invitation to any Kredo teachers by entering their email below.
        </span>
        <MailInvitation/>
        <div class="flex flex-col w-full items-center">
            <form @submit.prevent="submitForm" class="flex flex-col items-center w-full">
                <InputField label="Email" id="email" type="email" wrapper-class="lg:w-[400px] mb-7" v-model="form.recipient_email" />
                <ButtonInnerBlue type="submit" 
                    add-class="w-full lg:w-[400px] mb-24 h-[50px]"
                    :show-spinner="showSpinner"
                >
                    Send Invitation
                </ButtonInnerBlue>
            </form>
        </div>
    </div>
</template>

<script setup>
    import MailInvitation from '@/components/common/svg/MailInvitation.vue'
    import InputField from '@/components/common/InputField.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import {ref, watch} from 'vue'
    import { useStore } from 'vuex'

    const showSpinner = ref(false)
    const store = useStore()
    
    const form = ref({
        recipient_email:'',
        recipient_role:'teacher'
    })

    async function submitForm(){
        showSpinner.value = true
        await axios.post('/v2/teachers/invite', form.value).then(async(response) =>{
            store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:response.data.message
            })
           
            showSpinner.value = false
        }).catch((error) => {
            showSpinner.value = false
        })
        
    }
</script>

<style scoped>

</style>