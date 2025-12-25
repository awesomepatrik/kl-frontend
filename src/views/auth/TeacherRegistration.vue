<template>
    <div class="bg-white min-h-screen w-full flex flex-col items-center">
        <a href="/">
            <img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full md:w-[309px] h-[50px] my-12"/>
        </a>
        
        <div class="w-full md:w-[550px] flex flex-col mb-12 p-5 lg:p-0">
            <span class="font-[400] text-[18px] md:text-[24px] leading-[33px] text-left text-black">Sign up</span>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-7 mb-5">
                <InputField label="Name" 
                    id="roamji_name" 
                    wrapper-class="col-span-1 lg:col-span-2" 
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.name_en"
                    :error-message="form.errors.name_en ? form.errors.name_en[0] : ''"
                />
                <DropDown :options="genderOptions" 
                    label="Gender" id="gender" 
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.gender"
                    placeholder="Choose Gender"
                    :error-message="form.errors.gender ? form.errors.gender[0] : ''"
                />
                <DatePicker label="Date of Birth" 
                    id="dob" 
                    input-class="h-[50px] md:h-[60px]"
                    @onChange="dateChange" 
                    v-model="birthdate"
                    :error-message="birthdayValidate ? birthdayValidate : ''"
                />
                <InputField label="Email" 
                    id="email" 
                    wrapper-class="col-span-1 lg:col-span-2" 
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.email" 
                    :error-message="form.errors.email ? form.errors.email[0] : ''"
                />
                <InputField label="Password" 
                    id="password"
                    type="password"
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.password"
                    :error-message="form.errors.password ? form.errors.password[0] : ''"
                />
                <InputField
                    label="Password(Confirmation)" 
                    id="password_confirmation" 
                    type="password"
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.password_confirmation"
                    :error-message="form.errors.password_confirmation ? form.errors.password_confirmation[0] : ''"
                />
                <InputField label="Zoom Link" 
                    id="zoom_link" 
                    wrapper-class="col-span-1 lg:col-span-2" 
                    input-class="h-[50px] md:h-[60px]"
                    v-model="form.zoom_link" 
                />
            </div>

            <div class="flex w-full gap-1 items-center mb-10">
                <input v-model="terms" type="checkbox" class="rounded-lg"/><span class="control-label leading-[18px] text-black">I agree to the terms of use and privacy policy</span>
            </div>

            <div class="flex flex-col items-center gap-4">
                <ButtonInnerBlue @click="register" 
                    add-class="w-full h-[50px] md:h-[60px]" 
                    :show-spinner="showSpinner"
                >
                    Register
                </ButtonInnerBlue>
                <router-link to="login" class="text-blue-400 control-label leading-[18px] text-center">Return to login</router-link>
            </div>
        </div>
        
    </div>
</template>

<script setup>
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import { getGenderOptions} from '../../helpers/dropdown'
    import { onMounted, ref, computed } from 'vue'
    import { useRoute ,useRouter} from 'vue-router'
    import { useStore } from 'vuex'

    const route = useRoute()
    const store = useStore()
    const form = ref({
        email: '',
        password: '',
        password_confirmation: '',
        birth_year: '',
        birth_month: '',
        birth_day: '',
        gender: null,
        name_en:'',
        zoom_link:null,
        invitation_uuid:route.query.invitation_uuid,
        errors:{},
    })

    const terms = ref(false)
    const birthdate = ref(null)
    const showSpinner = ref(false)

    const genderOptions = getGenderOptions()

    function dateChange(e){
        console.log(e)
        if(e !== null){
            form.value.birth_day = e.getDate()
            form.value.birth_month = e.getMonth() + 1
            form.value.birth_year = e.getFullYear()
        }else{
            form.value.birth_day = ''
            form.value.birth_month = ''
            form.value.birth_year = ''
        }
    }

    const birthdayValidate = computed(() =>{
        const result = ''

        if(form.value.errors.birth_day){
            return form.value.errors.birth_day[0]
        }
        if(form.value.errors.birth_month){
            return form.value.errors.birth_month[0]
        }
        if(form.value.errors.birth_year){
            return form.value.errors.birth_year[0]
        }

        return result
    })

    async function register(){
        showSpinner.value =  true
        await axios.get('/v2/sanctum/csrf-cookie').then(async () => {
            await axios.post('/v2/teachers/register',form.value).then(async(response) =>{
                await store.dispatch('login', {email: form.value.email, password: form.value.password})
            }).catch((error) =>{
                form.value.errors = error.response.data.errors
            })
        })
        showSpinner.value = false
       
    }

</script>
<style scoped></style>