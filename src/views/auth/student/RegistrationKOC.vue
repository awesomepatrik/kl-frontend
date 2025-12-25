<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-4 lg:px-6 pt-8 pt:mt-0">
        <a href="/">
            <img alt="App Logo" src="../../../assets/kredo-logo.png" class="w-full md:w-[309px] h-[50px] my-12"/>
        </a>
        
        <!--KOC FORM-->
        <div class="w-full md:w-[550px] flex flex-col mb-12 gap-5">
             <InputField label="New Password" 
                id="email" 
                type="password"
                input-class="h-[50px] md:h-[60px]"
                v-model="form.password" 
                :error-message="form.errors.password ? form.errors.password[0] : ''"
                placeholder="@Kredo123456"
            />
            <InputField label="New password (confirm)" 
                id="password"
                type="password"
                input-class="h-[50px] md:h-[60px]"
                v-model="form.password_confirmation"
                :error-message="form.errors.password_confirmation ? form.errors.password_confirmation[0] : ''"
                placeholder="@Kredo123456"
            />

            <div class="flex w-full gap-1 items-center mb-5">
                <input v-model="terms" type="checkbox" class="rounded-lg"/><span class="font-[400] text-[11px] md:text-[13px] leading-[18px]">I agree to the terms of use and privacy policy</span>
            </div>

            <div v-if="showExtraText" class="flex flex-col font-[400] text-[11px] md:text-[13px] leading-[18px]">
                <span>もしも「processing…」から次の画面に遷移しない場合は、</span>
                <span><a class="text-btn-blue" href="https://kredo-learning.com/login">https://kredo-learning.com/login</a> からログインして下さい。</span>
            </div>

            <ButtonInnerBlue @click="register" 
                    add-class="w-full h-[50px] md:h-[60px]" 
                    :show-spinner="showSpinner"
            >
                    Register
            </ButtonInnerBlue>
        </div>
        <!--End KOC FORM-->

    </div>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, computed, onMounted } from 'vue'
    import { useRoute, useRouter, RouterLink } from 'vue-router'
    import InputField from '@/components/common/InputField.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'

    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    
    const form = ref({
        password:'',
        password_confirmation:'',
        invitation_uuid:route.query.invitation_uuid,
        errors:{},
    })
    const terms = ref(false)
    const showSpinner = ref(false)
    const showExtraText = ref(false)


    async function register(){
        showSpinner.value =  true
        showExtraText.value = true
        await axios.get('/v2/sanctum/csrf-cookie').then(async () => {

            await axios.post('/v2/students/register',form.value).then(async(response) =>{

                await store.dispatch('login', {email: response.data.user.email, password: form.value.password})
                showSpinner.value = false

            }).catch(async (error) =>{
                if(error.response.data.errors){
                    form.value.errors = error.response.data.errors
                }
            })
            
        })
        showSpinner.value = false
    }
</script>