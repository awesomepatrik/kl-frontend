<template>
    <div class="flex flex-col items-center min-h-screen bg-white w-full lg:my-8 ">

        <div class="flex flex-col items-center bg-white lg:mb-8 gap-4 lg:gap-8 p-4 lg:p-0 md:w-[550px]">
            <img src="../../../assets/images/register-trial/banner.png" alt="Picture"/>

            <button @click="goToForm" class="h-[80px] flex flex-col w-full lg:w-[400px] px-10 bg-[#86BA05] text-white items-center justify-center gap-2 hidden">
                <span class="font-[600] text-[19px] text-white text-center">簡単30秒で今すぐ登録 </span>
                <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.1575 14.4915L20 14.4915L9.99871 23.3766L-6.33442e-07 14.4915L4.84249 14.4915L4.84249 -6.62556e-07L15.1575 -2.11672e-07L15.1575 14.4915Z" fill="white"/>
                </svg>
            </button>
        </div>
        
        <div class="p-4 bg-gray-100 flex flex-col items-center py-10 lg:py-16 lg:p-0 w-full">
            <h2 class="header-title mb-10">無料体験でできること</h2>
            <div class="grid grid-cols-3 flex flex-col md:w-[450px] lg:w-[450px] justify-center gap-10 lg:gap-8">
                <img src="../../../assets/images/register-trial/middle-1.png" alt="Picture"/>
                <img src="../../../assets/images/register-trial/middle-2.png" alt="Picture"/>
                <img src="../../../assets/images/register-trial/middle-3.png" alt="Picture"/>
            </div>
        </div>        
        
        <div id="registerForm" class="flex flex-col items-center w-full p-4 lg:p-0 md:w-[550px]">
            <div class="flex w-full md:w-[550px] px-10 lg:px-14 justify-center my-12">
                <a href="/">
                    <img alt="App Logo" src="../../../assets/kredo-logo.png" class="w-full"/>
                </a>
            </div>
            
            <div class="flex flex-col w-full">
                <span class="font-[400] text-[24px] leading-[33px] text-left">無料体験登録</span>
                <form>
                    <div class="grid grid-cols-2 gap-5 pt-7 w-full">
                        <InputField label="姓" 
                            id="japanese-last-name" 
                            placeholder="(例)鈴木"
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.last_name_ja"
                            :error-message="refs.form.errors.last_name_ja ? refs.form.errors.last_name_ja[0] : ''"
                        />
                        <InputField label="名" 
                            id="japanese-first-name" 
                            placeholder="(例)太郎"
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.first_name_ja"
                            :error-message="refs.form.errors.first_name_ja ? refs.form.errors.first_name_ja[0] : ''"
                        />
                        <InputField label="First name" 
                            id="roamji-first-name" 
                            placeholder="(例)TARO"
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.first_name_en"
                            :error-message="refs.form.errors.first_name_en ? refs.form.errors.first_name_en[0] : ''"
                            @input="setFirstNameUpperCase"
                        />
                        <InputField label="Last name" 
                            id="roamji-last-name" 
                            placeholder="(例)SUZUKI"
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.last_name_en"
                            :error-message="refs.form.errors.last_name_en ? refs.form.errors.last_name_en[0] : ''"
                            @input="setLastNameUpperCase"
                        />
                        <DropDown :options="genderOptions" 
                            label="性別" 
                            id="gender" 
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.gender"
                            :error-message="refs.form.errors.gender ? refs.form.errors.gender[0] : ''"
                        />
                        <InputFieldDate
                            label="生年月日 半角数字で入力してください"
                            v-model="refs.birthdate"
                            :error-message="birthdayValidate ? birthdayValidate : ''"
                        />
                    </div>

                    <div class="grid grid-cols-1 pt-7 mb-5 w-full">
                        <InputField label="メールアドレス" 
                            id="email" 
                            wrapper-class="col-span-1 lg:col-span-2 mb-5" 
                            input-class="h-[50px] md:h-[60px]"
                            v-model="refs.form.email" 
                            :error-message="refs.form.errors.email ? refs.form.errors.email[0] : ''"
                        />
                        <div class="col-span-1 lg:col-span-2 flex w-full h-full relative mb-5">
                            <div class="absolute right-3 bottom-1/3 cursor-pointer" @click="togglePassword1">
                                <img v-if="showPassword == true" class="w-[24px] h-[24px]" alt="Upload Icon" src="../../../assets/eye.png">
                                <img v-if="showPassword == false" class="w-[24px] h-[24px]" alt="Upload Icon" src="../../../assets/eye-disabled.png">
                            </div>
                            <InputField label="パスワード 10文字以上の半角英数（大文字含む）と記号" 
                                id="password"
                                :type="passwordType"
                                wrapper-class="col-span-1 lg:col-span-2"
                                input-class="h-[50px] md:h-[60px]"
                                v-model="refs.form.password"
                                :error-message="refs.form.errors.password ? refs.form.errors.password[0] : ''"
                            />
                        </div>
                        <div class="col-span-1 lg:col-span-2 flex w-full h-full relative mb-5">
                            <div class="absolute right-3 bottom-1/3 cursor-pointer" @click="togglePassword2">
                                <img v-if="showPassword2 == true" class="w-[24px] h-[24px]" alt="Upload Icon" src="../../../assets/eye.png">
                                <img v-if="showPassword2 == false" class="w-[24px] h-[24px]" alt="Upload Icon" src="../../../assets/eye-disabled.png">
                            </div>
                            <InputField
                                label="パスワード(確認)" 
                                id="password_confirmation" 
                                :type="passwordType2"
                                wrapper-class="col-span-1 lg:col-span-2"
                                input-class="h-[50px] md:h-[60px]"
                                v-model="refs.form.password_confirmation"
                                :error-message="refs.form.errors.password_confirmation ? refs.form.errors.password_confirmation[0] : ''"
                            />
                        </div>

                        <div class="col-span-1 lg:col-span-2 flex flex-col items-center">
                            <div class="flex flex-col w-full gap-1 mb-10">
                                <div class="flex gap-1">
                                    <input v-model="refs.terms" type="checkbox" class="rounded-lg"/>
                                    <div class="flex">
                                        <a href="https://6283663.fs1.hubspotusercontent-na1.net/hubfs/6283663/%E8%A6%8F%E7%B4%84/Kredo%20Learning%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf" target="_blank" class="font-[400] text-[11px] md:text-[13px] leading-[18px] text-btn-blue">利用規約・</a>
                                        <a href="https://kredo.jp/privacy_policy/" target="_blank" class="font-[400] text-[11px] md:text-[13px] leading-[18px] text-btn-blue">プライバシーポリシー</a>
                                        <span class="font-[400] text-[11px] md:text-[13px] leading-[18px]">に同意する</span>
                                    </div>
                                </div>
                                <span v-if="refs.termsMessage" class="text-red-600 font-[400] text-[11px]">利用規約とプライバシーポリシーをご確認ください</span>
                                <div v-if="refs.showExtraText" class="flex flex-col mt-3 font-[400] text-[11px] md:text-[13px] leading-[18px]">
                                    <span>もしも「processing…」から次の画面に遷移しない場合は、</span>
                                    <span><a class="text-btn-blue" href="https://kredo-learning.com/login">https://kredo-learning.com/login</a> からログインして下さい。</span>
                                </div>
                            </div>
                            <ButtonInnerBlue @click="register" 
                                add-class="w-full h-[50px] md:h-[60px] mb-3" 
                                :show-spinner="refs.showSpinner"
                            >
                                無料で始める
                            </ButtonInnerBlue>
                            <router-link :to="{name: 'login'}" class="text-blue-400 font-[400] text-[11px] md:text-[13px] leading-[18px] text-center">ログインに戻る</router-link>
                        </div>
                    
                    </div>
                </form>
            </div>
            
        </div>
       
    </div>

    <ModalContainer :is-open="refs.duplicateEmailModal" :close-click="toggleModal" wrapper-class="w-full lg:w-2/6">
        <div class="flex flex-col w-full items-center justify-center">
            <Warning/>
            <div class="px-4 pt-5 pb-5 sm:p-6 sm:pb-6">
                <p class="text-center font-medium text-2xl mb-4">Email already been used</p>
                <p class="text-center">
                    If you want to use the Email, please retype the email and click the confirmation link on the email we sent.
                </p>
                <form @submit.prevent="resend" class="mt-4 space-y-6 w-full text-center">
                   
                    <InputField
                        id="duplicate-email" 
                        type="email"
                        input-class="h-[60px]"
                    />

                    <button 
                        type="submit"
                        class="w-3/4 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-base px-3 py-3 text-center"
                    >
                        Resend Confirmation Email
                    </button>
                </form>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import { useStore } from 'vuex'
    import { ref, computed, onMounted, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import InputField from '@/components/common/InputField.vue'
    import InputFieldDate from '@/components/common/InputFieldDate.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import Warning from '@/components/common/svg/Warning.vue'
    import qs from 'qs'
    import { getMonthsAsNumber, getYearsCreditCard, getLevelOptions, getGenderOptions } from '../../../helpers/dropdown'
    import {upperCaseTextOnly, debounce} from '@/helpers/formats'

    const props = defineProps({
        accountType:{
            type: String,
            default: null
        }
    })

    const store = useStore()
    const router = useRouter()
    const route = useRoute()

    const genderOptions = getGenderOptions()
    const monthsOptions = getMonthsAsNumber()
    const yearsOptions = getYearsCreditCard()
    const levelOptions = getLevelOptions()

    const showPassword = ref(false)
    const showPassword2 = ref(false)
    const passwordType = ref('password')
    const passwordType2 = ref('password')

    const setToUpperCase = debounce(() => {
        refs.value.form.cardForm.billing_details.name = upperCaseTextOnly(refs.value.form.cardForm.billing_details.name)
    })

    const setFirstNameUpperCase = () => {
        refs.value.form.first_name_en = refs.value.form.first_name_en.toUpperCase()
    }

    const setLastNameUpperCase = () => {
        refs.value.form.last_name_en = refs.value.form.last_name_en.toUpperCase()
    }

    const refs = ref({
        form:{
            first_name_ja: null,
            first_name_en: null,
            last_name_ja: null,
            last_name_en: null,
            name_ja: null,
            name_en: null,
            gender: null,
            birth_year: null,
            birth_month: null,
            birth_day: null,
            email: null,
            password: null,
            password_confirmation: '',
            payment_method:'',
            account_type: props.accountType,
            errors:{},
        },
        birthdate: null,
        duplicateEmailModal: false,
        terms: false,
        termsMessage: false,
        showSpinner: false,
        showExtraText: false
    })

    function goToForm(){
        document.getElementById('registerForm').scrollIntoView({
            behavior: 'smooth'
        })
    }

    function dateChange(e){
        if(e !== null){
            refs.value.form.birth_day = e.getDate()
            refs.value.form.birth_month = e.getMonth() + 1
            refs.value.form.birth_year = e.getFullYear()
        }else{
            refs.value.form.birth_day = ''
            refs.value.form.birth_month = ''
            refs.value.form.birth_year = ''
        }
    }

    const birthdayValidate = computed(() =>{
        const result = ''
        if(refs.value.form.errors.birth_day){
            return refs.value.form.errors.birth_day[0]
        }
        if(refs.value.form.errors.birth_month){
            return refs.value.form.errors.birth_month[0]
        }
        if(refs.value.form.errors.birth_year){
            return refs.value.form.errors.birth_year[0]
        }

        return result
    })

    async function register(){
        if(refs.value.terms){
            refs.value.showExtraText = true
            refs.value.showSpinner =  true
            refs.value.termsMessage = false

            refs.value.form.name_ja = refs.value.form.last_name_ja + ' ' + refs.value.form.first_name_ja
            refs.value.form.name_en = refs.value.form.first_name_en + ' ' + refs.value.form.last_name_en

            registerStudent()
        }else{
            refs.value.termsMessage = true
        }
    }

    async function registerStudent() {
        await axios.get('/v2/sanctum/csrf-cookie').then(async(responseCookie) => {

            await axios.post('/v2/students/register', refs.value.form).then(async(responseRegister) => {
                
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: 'Successfully register account! Please check your email for activation.'
                })

                refs.value.showSpinner = false
                router.push({path: '/registration-success?email=', query:{email: refs.value.form.email} });
            }).catch((error) =>{
                refs.value.showSpinner = false
            })

        })
    }

    function toggleModal() {
        refs.value.form.duplicateEmailModal = !refs.value.form.duplicateEmailModal
    }

    function togglePassword1() {
        showPassword.value = !showPassword.value
        if(showPassword.value) {
            passwordType.value = 'text'
        } else {
            passwordType.value = 'password'
        }
    }

    function togglePassword2() {
        showPassword2.value = !showPassword2.value
        if(showPassword2.value) {
            passwordType2.value = 'text'
        } else {
            passwordType2.value = 'password'
        }
    }

    function resend() {
        toggleModal()
        router.push({name: 'confirm_registration'})
    }

    watch(()=> refs.value.birthdate, (newVal, oldVal) =>{
        let bDate = new Date(refs.value.birthdate)
        refs.value.form.birth_day = bDate.getDate()
        refs.value.form.birth_month = bDate.getMonth() + 1
        refs.value.form.birth_year = bDate.getFullYear()
    })

</script>