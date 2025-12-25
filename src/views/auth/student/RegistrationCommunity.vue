<template>
    <div class="flex flex-col items-center min-h-screen bg-white w-full lg:my-8 ">

        <div id="registerForm" class="flex flex-col items-center w-full p-4 lg:p-0 md:w-[1100px]">
            <div class="flex w-full md:w-[550px] px-10 lg:px-14 justify-center my-12">
                <img alt="App Logo" src="../../../assets/logo_b.png" class="w-full"/>
            </div>
            <div class="flex flex-col md:flex-row">
                <div class="flex flex-col w-full">
                    <div class="pt-7 md:pr-5">
                        <span class="font-[400] text-[24px] leading-[33px] text-left">外貨獲得ラボを定期購入</span>
                        <div class="flex flex-row">
                            <h1 class="text-black text-5xl font-semibold pt-7">¥4,980</h1>
                            <h5 class="text-gray-700 self-end ml-2">per month</h5>
                        </div>
                        <div class="border-t border-gray-200 col-span-1 lg:col-span-2 mt-5 mb-5 md:mr-5"></div>
                        <div class="flex flex-row md:mr-5">
                            <span class="font-bold">Subtotal</span>
                            <span class="font-bold w-full text-right">¥4,980</span>
                        </div>
                        <div class="border-t border-gray-200 col-span-1 lg:col-span-2 mt-5 mb-5 md:mr-5"></div>
                        <div class="flex flex-row md:mr-5">
                            <span class="font-bold">Total</span>
                            <span class="font-bold w-full text-right">¥4,980</span>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col w-full">
                    <form>
                        <div class="grid grid-cols-1 lg:grid-cols-2  gap-5 pt-7 w-full">
                            <InputField label="名" 
                                id="roamji-first-name" 
                                placeholder="TARO"
                                input-class="h-[50px] md:h-[60px]"
                                v-model="refs.form.first_name_en"
                                :error-message="refs.form.errors.first_name_en ? refs.form.errors.first_name_en[0] : ''"
                                @input="setFirstNameUpperCase"
                            />
                            <InputField label="姓" 
                                id="roamji-last-name" 
                                placeholder="SUZUKI"
                                input-class="h-[50px] md:h-[60px]"
                                v-model="refs.form.last_name_en"
                                :error-message="refs.form.errors.last_name_en ? refs.form.errors.last_name_en[0] : ''"
                                @input="setLastNameUpperCase"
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
                            <span class="font-[600] text-[11px] md:text-[13px] leading-[18px] text-btn-blue">パスワードは自動作成されて、ご登録いただいたメールアドレスに送信されます。</span>
    
                            <div class="border-t border-gray-300 col-span-1 lg:col-span-2 mt-4 mb-2"></div>
    
                            <!-- Payment Section -->
                            <div class="mb-5">
                                <form id="payment-form" >
                                    <div class="flex w-full flex-col gap-2">
                                        <InputField 
                                            label="カード名義" 
                                            id="card_name"
                                            v-model="refs.form.cardForm.billing_details.name"
                                            @input= "setToUpperCase()"
                                        />
                                    </div>
                                    <div class="flex w-full flex-col gap-2">
                                        <label id="card_number" class="control-label tracking-[0.1em]">カード番号</label>
                                        <div class="flex items-center w-full space-y-2 bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black h-[50px] border border-default-border">
                                            <div id="card-number-new"></div>
                                        </div>
                                    </div>
                                    
                                    <div class="col-span-1 lg:col-span-2 flex flex-col lg:flex-row w-full gap-3 lg:gap-5 mb-2">
        
                                        <div class="flex w-full flex-col gap-2">
                                            <label id="card_number" class="control-label tracking-[0.1em]">有効期限</label>
                                            <div class="flex items-center w-full space-y-2 bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black h-[50px] border border-default-border">
                                                <div id="card-expiry"></div>
                                            </div>
                                        </div>
                                        <div class="flex w-full flex-col gap-2">
                                            <label id="card_number" class="control-label tracking-[0.1em]">セキュリティコード</label>
                                            <div class="flex items-center w-full space-y-2 bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black h-[50px] border border-default-border">
                                                <div id="card-cvc"></div>
                                            </div>
                                        </div>
                                    
                                    </div>
                                </form>
                            </div>
                            <!-- End Payment Section -->
    
                            <div class="col-span-1 lg:col-span-2 flex flex-col items-center">
                                <div class="flex flex-col w-full gap-1 mb-10">
                                    <div class="flex gap-1">
                                        <input v-model="refs.terms" type="checkbox" class="rounded-lg"/>
                                        <div class="flex">
                                            <a href="https://6283663.fs1.hubspotusercontent-na1.net/hubfs/6283663/%E5%A4%96%E8%B2%A8%E7%8D%B2%E5%BE%97%E3%83%A9%E3%83%9C/%E5%A4%96%E8%B2%A8%E7%8D%B2%E5%BE%97%E3%83%A9%E3%83%9C_%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf" target="_blank" class="font-[400] text-[11px] md:text-[13px] leading-[18px] text-btn-blue">利用規約に同意する</a>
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
                                    申込む
                                </ButtonInnerBlue>
                            </div>
                        
                        </div>
                    </form>
                </div>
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
    import {loadStripe} from '@stripe/stripe-js';

    const props = defineProps({
        accountType:{
            type: String,
            default: null
        }
    })

    const store = useStore()
    const router = useRouter()
    const route = useRoute()

    let stripe = null
    let elements = null
    let cardNumber = null
    const cardNumberValid = ref(false)
    let cardExpiry = null
    const cardExpiryValid = ref(false)
    let cardCvc = null
    const cardCvcValid = ref(false)
    const clientSecret = ref(null)
    const paymentMethod = ref(null)
    const subscription = computed(() => getSubscription())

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
            // password: null,
            // password_confirmation: '',
            payment_method:'',
            account_type: 'trial',
            errors:{},
            cardForm: {
                card:{
                    number: null,
                    exp_month: null,
                    exp_year: null,
                    cvc: null
                },
                billing_details: {
                    name: null
                },
                type: 'card',
                errors:{}
            },
            auto_generate_password: true
        },
        birthdate: null,
        duplicateEmailModal: false,
        terms: false,
        termsMessage: false,
        showSpinner: false,
        showExtraText: false
    })

    async function initializeStripe() {
        await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY).then(async (result) => {
            stripe = result;

            // await axios.get('/v2/subscriptions/setup-intent/create?register=1').then((response) => {
            //     clientSecret.value = response.data.client_secret
                elements = stripe.elements()
                
                cardNumber = elements.create('cardNumber', {
                    showIcon: true,
                    placeholder: 'カード番号',
                    disableLink: true,
                    classes: {
                        base: 'w-full'
                    }
                });
                cardNumber.mount('#card-number-new')
                
                // for validation
                cardNumber.on('change', function(event) {
                    if(event.complete == true && event.empty == false) {
                        cardNumberValid.value = true
                    } else {
                        cardNumberValid.value = false
                    }
                });

                cardExpiry = elements.create('cardExpiry', {
                    placeholder: 'MM/YY',
                    classes: {
                        base: 'w-full'
                    }
                });
                cardExpiry.mount('#card-expiry')
                
                // for validation
                cardExpiry.on('change', function(event) {
                    if(event.complete == true && event.empty == false) {
                        cardExpiryValid.value = true
                    } else {
                        cardExpiryValid.value = false
                    }
                });
                
                cardCvc = elements.create('cardCvc', {
                    placeholder: 'セキュリティコード',
                    classes: {
                        base: 'w-full'
                    }
                });
                cardCvc.mount('#card-cvc')

                // for validation
                cardCvc.on('change', function(event) {
                    if(event.complete == true && event.empty == false) {
                        cardCvcValid.value = true
                    } else {
                        cardCvcValid.value = false
                    }
                });
            // })
        })
    }

    async function createPaymentMethod() {
        refs.value.showSpinner = true

        if(!cardNumberValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "Card Number is Invalid"
            })
            refs.value.showSpinner = false
            return false
        }

        if(!cardExpiryValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "Card Expiry is Invalid"
            })
            refs.value.showSpinner = false
            return false
        }

        if(!cardCvcValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "CVC is Invalid"
            })
            refs.value.showSpinner = false
            return false
        }

        let cardNumber = elements.getElement('cardNumber');

        elements.submit().then((result) => {
            stripe.createPaymentMethod({
                type: 'card',
                card: cardNumber,
                billing_details: {
                    name: refs.value.form.cardForm.billing_details.name,
                },
            })
            .then(function(result) {
                paymentMethod.value = result.paymentMethod
                refs.value.form.payment_method = result.paymentMethod.id
                registerStudent()
            }).catch((error) =>{
                refs.value.showSpinner = false
            });
        })
    }

    const plan = ref({
        name: 'Community',
        price: '¥4,980',
        price_int: 4980,
        extra: null,
        benefits: [
            '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング'
        ]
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

            if(props.accountType != 'trial') {
                // const stripePaymentMethodConfig = {
                //     url: import.meta.env.VITE_STRIPE_PAYMENT_METHOD_ENDPOINT,
                //     method: 'post',
                //     headers: {
                //         'Authorization': 'Bearer '+ import.meta.env.VITE_STRIPE_SECRET_KEY,
                //         'Content-type': 'application/x-www-form-urlencoded'
                //     },
                //     data: qs.stringify(refs.value.form.cardForm)
                // }

                createPaymentMethod()
            } else {
                registerStudent()
            }
        }else{
            refs.value.termsMessage = true
        }
    }

    async function registerStudent() {
        // stripe.confirmCardSetup(
        //     clientSecret.value,
        //     {payment_method: paymentMethod.value.id},
        //     {redirect: 'if_required'}
        // ).then(async (result)=> {
        //     if(Object.hasOwn(result, 'error')) {
        //         await store.dispatch('showToaster',{
        //             open: true,
        //             type: 'error',
        //             message: result.error.message
        //         })
        //         refs.value.showSpinner = false
        //     } else {
        await axios.get('/v2/sanctum/csrf-cookie').then(async(responseCookie) => {

            // register the user as a trial account
            await axios.post('/v2/students/register', refs.value.form).then(async(responseRegister) => {
                
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'success',
                    message: 'Successfully register account! Please check your email for activation.'
                })
                
                let requestData = {
                    use_default_payment_method: 1,
                    user_uuid: responseRegister.data.user.uuid,
                    plan: "Community"
                }

                // subscribe user to community plan to update account type
                await axios.post('/v2/subscriptions/subscribe', requestData)
                .then(async (response) => {
                    if (Object.hasOwn(response.data, 'original')) {
                        if (Object.hasOwn(response.data.original, 'requires_action')) {
                            await stripe.confirmCardPayment(
                                response.data.original.payment_intent.client_secret
                            ).then(async (result) => {
                                if (result.error) {
                                    await store.dispatch('showToaster',{
                                        open: true,
                                        type: 'error',
                                        message: result.error.message
                                    })
                                } else {
                                    store.commit('UPDATE_SUBSCRIPTION_PROCESS', true);
                                    refs.value.showSpinner = false

                                    await router.push({path: '/registration-success?email=', query:{email: refs.value.form.email} });
                                }
                            });
                        }
                    } else {
                        store.commit('UPDATE_SUBSCRIPTION_PROCESS', true);
                        refs.value.showSpinner = false

                        await router.push({path: '/registration-success?email=', query:{email: refs.value.form.email} });
                    }
                    
                    
                })
                .catch((error => {
                    refs.value.showSpinner = false
                }))

            }).catch((error) =>{
                refs.value.showSpinner = false
            })

        })
        //     }
        // })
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

    onMounted(async () => {
        initializeStripe()
    })
</script>