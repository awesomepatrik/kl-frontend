<template>
    <div class="content-container items-center justify-center">
        <h2 class="header-title mb-3 text-center">Invite Student</h2>
        <span class="font-[400] text-[13px] leading-[20px] tracking-[0.05em] text-black opacity-50 mb-10 text-center">
            Send a direct invitation to students by filling the information below.
        </span>
        <MailInvitation/>
        <form @submit.prevent="submitForm" class="flex flex-col w-full items-center">
            <div class="grid grid-cols-1 w-full lg:w-[400px] mb-7 gap-4">
                <div class="col-span-1">
                    <InputField v-model="form.name_en" label="English Name (Optional)" id="name_en" type="name_en" />
                    <span class="text-[13px]">This field is required for the following account types: Kredo Video Plan, Kredo-IELTS, and EI-IELTS (Native)</span>
                </div>
                <div class="col-span-1">
                    <InputField v-model="form.recipient_email" label="Email" id="email" type="email" />
                </div>
                <div class="col-span-1">
                    <InputField v-model="form.points_to_receive" label="Points to receive" id="points" type="number" />
                </div>
                
                <div class="col-span-1">
                    <DropDown 
                        v-model="form.account_type"
                        :options="accountTypes" 
                        label="Account Type"
                        placeholder="Select Account Type"
                        wrapper-class="w-full"
                        input-class="h-[40px]" />
                </div>
            </div>

            <ButtonInnerBlue :show-spinner="showSpinner" type="submit" add-class="w-full lg:w-[400px] mb-24 h-[50px]">
                Send Invitation
            </ButtonInnerBlue>
        </Form>
    </div>

</template>

<script setup>
    import MailInvitation from '@/components/common/svg/MailInvitation.vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import Toaster from '@/components/common/Toaster.vue'
    import {ref, onMounted} from 'vue'
    import { useStore } from 'vuex'
    import { accountTypeOptions } from '../../helpers/dropdown'
    import {defaultToZero} from '@/helpers/defaults'

    const toastType = ref(false)
    const store = useStore()
    const showSpinner = ref(false)
    const form = ref({
        recipient_email: '',
        recipient_role: 'student',
        points_to_receive: null,
        account_type: '',
        name_en: null
    })
    const accountTypes = ref([])

    async function submitForm(){
        showSpinner.value = true
        const filtered = defaultToZero({data: form.value, key: 'points_to_receive'})
        await axios.post('/v2/students/invite', filtered).then(async (response) =>{
             store.dispatch('showToaster',{
                open:true,
                type:'success',
                message:response.data.message
            })
            showSpinner.value = false
            
        }).catch((error) =>{
            showSpinner.value = false
        })
    }

    onMounted(async () => {
        accountTypes.value = await accountTypeOptions({ is_subscription_based: 0 })
    })
</script>

<style scoped>
</style>