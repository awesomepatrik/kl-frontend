<template>
    <div class="flex flex-col w-full">
        <h2 class="flex-1 text-2xl font-bold text-gray-900 mb-4">プラン変更</h2>

        <div class="flex flex-col justify-center items-center bg-white w-full p-4 mb-8 rounded-lg">
            <div class="flex flex-col lg:flex-row w-full h-[300px] lg:h-[150px] gap-4 lg:gap-0">
                <div v-if="planInfoSpinner" class="flex w-full h-32 justify-center items-center">
                    <Spinner spinner-color="#1F70D2"/>
                </div>

                <div v-if="form.plan" class="w-full lg:w-[350px] flex flex-col lg:flex-row">
                    <div class="flex w-full flex-col items-center gap-3">
                        <h2 class="header-title mt-2">{{form.plan.name}}</h2>
                        <div><span>{{form.plan.price}} / 月額</span> <span v-if="form.plan.extra" class="text-sm bg-[#F0F2F5] px-1 rounded-sm">{{form.plan.extra}}</span></div>
                        <span class="text-sm cursor-pointer text-[#1F70D2]" @click="moveToUpgradePlanPage">プラン選択画面に戻る</span>
                        <span class="text-xs text-[#6A7996] mb-2">Next billing: {{ subscription.date }}</span>
                    </div>

                    <div class="flex flex-row lg:flex-col justify-center lg:items-center lg:mt-0">
                        <div class="w-full lg:w-auto h-full border-b lg:border-r border-[#CBD0DA]"></div>
                    </div>
                </div>

                <div v-if="form.plan" class="w-full flex flex-col lg:flex-row h-[300px] lg:h-[250px] overflow-y-auto">
                    <div v-if="showBenefits()" class="flex w-full flex-row">
                        
                        <div class="w-full flex flex-col items-left gap-3 ml-5">
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">学習動画（350本）</span>
                            </div>
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">学習進捗ダッシュボード</span>
                            </div>
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">学習進捗ダッシュボード</span>
                            </div>
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">コミュニティイベント</span>
                            </div>
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">質問チャットサポート</span>
                            </div>
                        </div>
                        <div class="w-full flex flex-col items-left gap-3 ml-3">
                            <div class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">アウトプットアクティビティ</span>
                            </div>
                            <div v-if="form.plan.name == 'Standard' || form.plan.name == 'Premium'" class="flex flex-row">
                                <img class="w-[16px] h-[16px]" src="../../assets/green-check.svg" />
                                <span class="text-xs ml-1">アクティビティの録画視聴</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col justify-center items-left bg-white w-full p-4 px-5 rounded-lg">
            <div v-if="user.pm_last_four" class="flex flex-col w-full mb-3">
                <h2 class="header-title mb-3">My Card</h2>
                <div 
                    @click="toggleSavedCard" 
                    class="flex w-full flex-row mb-6 border border-[#CBD0DA] rounded-lg lg:w-2/4 items-center h-[80px] p-4 gap-4 cursor-pointer"
                    :class="{ 'bg-[#F3F8E6] border-lime-500': useSavedCard}"
                >
                    <div class="flex w-full gap-4 items-center">
                        <input id="my_saved_card" @click="toggleSavedCard" class="form-check-input appearance-none rounded-full h-4 w-4 border border-gray-300 bg-white checked:bg-[#86BA05] checked:border-[#86BA05] focus:outline-none transition duration-200 bg-no-repeat cursor-pointer" type="radio" name="flexRadioDefault"> 
                        <h2 class="header-title">{{ computedProps.user.defaultPaymentMethod.billing_details?.name }}</h2>
                    </div>
                    <div class="flex w-full flex-col">
                        <span class="font-bold">{{ form.pm_type }} •••• {{ user.pm_last_four }}</span>
                        <span class="text-xs text-[#6A7996]">Card expires at {{ computedProps.user.defaultPaymentMethod.card?.exp_month + ' / ' + computedProps.user.defaultPaymentMethod.card?.exp_year }}</span>
                    </div>
                </div>
            </div>

            <h2 v-if="user.pm_last_four" class="header-title mb-3">or クレジットカード情報の入力</h2>
            <h2 v-else class="header-title mb-3">クレジットカード情報の入力</h2>
            <form id="payment-form" >
                <div class="flex w-full flex-row gap-3 lg:gap-4 mb-6">
                    <div class="flex flex-col xl:flex-row w-full items-end h-full gap-4">
                        <div class="flex w-full flex-col gap-2">
                            <InputField 
                                label="カード名義" 
                                id="card_name"
                                v-model="refs.form.billing_details.name"
                                @input= "setToUpperCase()"
                            />
                        </div>
                        <div class="flex w-full flex-col gap-2">
                            <label id="card_number" class="control-label tracking-[0.1em]">カード番号</label>
                            <div class="flex items-center w-full space-y-2 bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black h-[50px] border border-default-border">
                                <div id="card-number-new"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="flex w-ful flex-row gap-4 mb-6">
                    <div class="flex flex-col xl:flex-row w-full items-end h-full gap-4">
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
                </div>
            </form>

            <div class="flex w-full flex-row gap-4">
                <div class="flex flex-col w-full justify-end">
                    ※クレジットカード情報を保存する
                    <!-- <ToggleButton2 id="active-toggle" label="Save Card for further billing" v-model="form.toggle"/> -->
                </div>
                <div class="flex w-full gap-2 lg:gap-4 justify-end">
                    <ButtonOuterBlue
                        add-class="w-full lg:w-2/4"
                        @click="moveToUpgradePlanPage"
                    >
                        キャンセル
                    </ButtonOuterBlue>
                    <ButtonInnerBlue
                        add-class="w-full lg:w-2/4"
                        @click="createPaymentMethod"
                        :show-spinner="confirmButtonSpinner"
                    >
                        確認
                    </ButtonInnerBlue>
                </div>
            </div>
            
        </div>
    </div>

    <ModalContainer :is-open="paymentConfimModal" v-if="form.plan" :close-click="closePaymentConfirmModal" wrapper-class="w-full lg:w-5/12">
        <div class="flex flex-col w-full items-center">
            <h2 class="header-title mb-4">お申込み内容の確認</h2>
            
            <div class="flex flex-col w-full">
                <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="control-label leading-[20px] text-black">カード番号</span>
                    <span v-if="useSavedCard == true" class="control-label-bold leading-[20px] text-black">•••• •••• •••• {{ computedProps.last_four }}</span>
                    <span v-else class="control-label-bold leading-[20px] text-black">{{ (paymentMethod) ? '•••• •••• •••• '+paymentMethod.card.last4 : 'No card info yet' }}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="control-label leading-[20px] text-black">プラン</span>
                    <div class="flex flex-row items-center">
                        <span class="text-xs text-[#6A7996] mr-1">{{ (user.account_type.name == 'Trial') ? 'Free' : user.account_type.name }}</span>
                        <span class="control-label-bold leading-[20px] text-black">→ {{ form.plan.name }}</span>
                    </div>
                </div>
                <div v-if="user.paid_admission_fee_at == null" class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="control-label leading-[20px] text-black">入学金</span>
                    <span class="control-label-bold leading-[20px] text-black">{{ enrollmentFee.fee }}</span>
                </div>
                <div v-if="user.paid_admission_fee_at == null" class="flex justify-between items-center py-3 px-8 border-t border-gray-200">
                    <span class="control-label leading-[20px] text-black">月額</span>
                    <span class="control-label-bold leading-[20px] text-black">{{ form.plan.price }}</span>
                </div>
                <div class="flex justify-between items-center py-3 px-8 border-t border-b border-gray-200">
                    <span class="control-label leading-[20px] text-black">お支払い金額（税込み）</span>
                    <span v-if="user.paid_admission_fee_at == null" class="control-label-bold leading-[20px] text-black">¥{{ (form.plan.price_int + enrollmentFee.fee_int).toLocaleString() }}</span>
                    <span v-else class="control-label-bold leading-[20px] text-black">{{ form.plan.price }}</span>
                </div>
            </div>


            <div class="flex w-full justify-end gap-2 mb-4 lg:mb-0 p-6">
                <ButtonOuterBlue add-class="w-full" @click="closePaymentConfirmModal">戻る</ButtonOuterBlue>
                <ButtonInnerBlue add-class="w-full" :show-spinner="payButtonSpinner" @click="updateCardInfo">お支払いの確定</ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>
</template>

<script setup>
    import Spinner from '@/components/Spinner.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputField from '@/components/common/InputField.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import { getMonthsAsNumber, getYearsCreditCard } from '@/helpers/dropdown'
    import { upperCaseTextOnly, debounce } from '@/helpers/formats'
    import qs from 'qs'
    import {computed, onMounted, ref, reactive} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import moment from 'moment'
    import {loadStripe} from '@stripe/stripe-js';

    const route = useRoute()
    const store = useStore()
    const router = useRouter()
    const computedProps = reactive({
        user: computed(() => store.state.global.user),
        last_four: computed(() => store.state.global.user.pm_last_four)
    })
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

    const form = ref({
        plan: null,
        toggle: false,
        pm_type: null
    });

    const refs = ref({
        form: {
            card:{
                number: computedProps.user.card ? computedProps.user.card.number : null,
                exp_month: computedProps.user.card ? computedProps.user.card.exp_month : null,
                exp_year: computedProps.user.card ? computedProps.user.card.exp_year : null,
                cvc: computedProps.user.card ? computedProps.user.card.cvc : null
            },
            billing_details: {
                name: computedProps.user.card ? computedProps.user.card.name : null
            },
            type: 'card',
            errors:{}
        }
    })

    const enrollmentFee = ref({
        fee: '¥4,900',
        fee_int: 4900
    })

    const plans = ref({
        default: {
            name: 'Default',
            price: '¥1,980',
            price_int: 1980,
            extra: null,
            benefits: [
                '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング'
            ]
        },
        community: {
            name: 'Community',
            price: '¥4,980',
            price_int: 4980,
            extra: null,
            benefits: [
                '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング'
            ]
        },
        basic: {
            name: 'Basic',
            price: '¥4,980',
            price_int: 4980,
            extra: null,
            benefits: [
                '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング'
            ]
        },
        standard: {
            name: 'Standard',
            price: '¥9,800',
            price_int: 9800,
            extra: '10%引き',
            benefits: [
                '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング', 'レッスン復習動画', '先生の固定'
            ]
        },
        premium: {
            name: 'Premium',
            price: '¥29,800',
            price_int: 29800,
            extra: '25%引き',
            benefits: [
                '動画視聴', 'キャリアカウンセリング（転職）', '学習進捗管理機能', '質問', 'コミュニティ', 'マンツーマンレッスン', 'メンタリング', 'レッスン復習動画', '先生の固定'
            ]
        }
    })

    const user = computed(() => store.state.global.user)

    const planInfoSpinner = ref(true)
    const payButtonSpinner = ref(false)
    const confirmButtonSpinner = ref(false)
    const useSavedCard = ref(false)
    const paymentConfimModal = ref(false)

    async function loadPlan(routeParam) {
        if(plans.value[routeParam.plan] != null) {
            form.value.plan = plans.value[routeParam.plan]
            if(user.value.account_type.name == form.value.plan.name) {
                moveToUpgradePlanPage()
            }
            planInfoSpinner.value = false
        } else {
            moveToUpgradePlanPage()
        }

    }

    async function initializeStripe() {
        await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY).then(async (result) => {
            stripe = result;

            // await axios.get('/v2/subscriptions/setup-intent').then((response) => {
                // clientSecret.value = response.data.client_secret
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
        if(useSavedCard.value == true) {
            paymentConfimModal.value = true
        } else {
            confirmButtonSpinner.value = true
    
            if(!cardNumberValid.value) {
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "Card Number is Invalid"
                })
                confirmButtonSpinner.value = false
                return false
            }
    
            if(!cardExpiryValid.value) {
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "Card Expiry is Invalid"
                })
                confirmButtonSpinner.value = false
                return false
            }
    
            if(!cardCvcValid.value) {
                await store.dispatch('showToaster',{
                    open: true,
                    type: 'error',
                    message: "CVC is Invalid"
                })
                confirmButtonSpinner.value = false
                return false
            }
    
            let cardNumber = elements.getElement('cardNumber');
    
            elements.submit().then((result) => {
                stripe.createPaymentMethod({
                    type: 'card',
                    card: cardNumber,
                    billing_details: {
                        name: refs.value.form.billing_details.name,
                    },
                })
                .then(function(result) {
                    paymentMethod.value = result.paymentMethod
                    paymentConfimModal.value = true
                    confirmButtonSpinner.value = false
                });
            })
        }
    }

    async function updateCardInfo() {
        payButtonSpinner.value = true

        if(useSavedCard.value == true) {
            upgradeDowngradePlan()
        } else {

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
            //         payButtonSpinner.value = false
            //     } else {
            const payload = {
                id: paymentMethod.value.id
            }

            await axios.post('/v2/subscriptions/update-payment-method', payload).then(async(responsePurchase) =>{

                // await store.dispatch('getUser')
                
                resetCreditCardDetails()

                await store.dispatch('showToaster', {
                    open: true,
                    type: 'success',
                    message: 'Credit card info changed'
                })

                upgradeDowngradePlan()
                
            })
                    
            //     }
            // }).catch(async (error) =>{
            //     await store.dispatch('showToaster',{
            //         open: true,
            //         type: 'error',
            //         message: "There was an issue with the payment"
            //     })
            //     payButtonSpinner.value = false
            // })
        }
    }

    async function upgradeDowngradePlan() {
        let plan = form.value.plan.name

        await axios.post('/v2/students/upgrade-or-downgrade-plan',{plan}).then(async (response)=>{
            if (Object.hasOwn(response.data, 'original')) {
                if (Object.hasOwn(response.data.original, 'requires_action')) {
                    await stripe.confirmCardPayment(
                        response.data.original.payment_intent.client_secret
                    ).then(async (result) => {
                        // await axios.post('/v2/students/process-admission-fee',{plan}).then((resp) => {
                            // we have to do something here at some point
                        // })

                        if (result.error) {
                            await store.dispatch('showToaster',{
                                open: true,
                                type: 'error',
                                message: result.error.message
                            })
                        } else {
                            await store.dispatch('getUser');
                            await store.dispatch('showToaster', {
                                open: true,
                                type:'success',
                                message:"Purchased successful"
                            });
                            
                            router.push({
                                name: 'student_upgrade_thank_you'
                            })
                            closePaymentConfirmModal()
                            payButtonSpinner.value = false
                        }
                    });
                }
            } else {
                await store.dispatch('getUser');
                await store.dispatch('showToaster', {
                    open: true,
                    type:'success',
                    message:"Purchased successful"
                });
                
                router.push({
                    name: 'student_upgrade_thank_you'
                })
                closePaymentConfirmModal()
                payButtonSpinner.value = false
            }
        })
        .catch(()=>{payButtonSpinner.value = true})
    }

    function checkUser() {
        if(user.value.account_type.name == 'KOC (English)' || user.value.account_type.name == 'KOC (IT)') {
            if(form.value.plan.name != 'Community') {
                window.location.href = "/";
            }
        }

        if(user.value.account_type.name == 'KOC NEXT') {
            if(form.value.plan.name != 'Default') {
                window.location.href = "/";
            }
        }
    }

    function showBenefits() {
        if(form.value.plan.name == 'Default') {
            if(user.value.is_email_exception != true) {
                if(user.value.account_type.name != 'KOC (IT)' && user.value.account_type.name != 'KOC (English)') {
                    return false
                }
            }
        }
        return true
    }
    
    function getSubscription() {
        let subscriptions = user.value.subscriptions;

        if (subscriptions.length) {
            if (subscriptions[0].stripe_status == 'active') {
                return {
                    'date' : moment(user.value.next_invoice_date).format('MM/DD/YYYY'),
                    'stripe_status' : subscriptions[0].stripe_status
                };
            }

            if (subscriptions[0].stripe_status == 'canceled') {
                return {
                    'date' : moment(subscriptions[0].ends_at).format('MM/DD/YYYY'),
                    'stripe_status' : subscriptions[0].stripe_status
                };
            }
        }

        return { 'date' : null, 'stripe_status' : null};
    }

    function resetCreditCardDetails(){
        // Object.keys(refs.value.form.card).forEach((key) => {
        //     refs.value.form[key] = null
        // })
        cardNumber.clear()
        cardExpiry.clear()
        cardCvc.clear()
        refs.value.form.billing_details.name = null
    }

    function moveToUpgradePlanPage() {
        router.push({name: 'student_upgrade_plan'})
    }

    function toggleSavedCard() {
        document.getElementById("my_saved_card").checked = !document.getElementById("my_saved_card").checked
        useSavedCard.value = document.getElementById("my_saved_card").checked
    }

    function closePaymentConfirmModal() {
        paymentConfimModal.value = false 
    }

    const setToUpperCase = debounce(() => {
        refs.value.form.billing_details.name = upperCaseTextOnly(refs.value.form.billing_details.name)
    })

    function getPmType() {
        if(user.value.pm_type == 'mastercard') {
            form.value.pm_type = 'Master'
        }

        if(user.value.pm_type == 'visa') {
            form.value.pm_type = 'Visa'
        }

        if(user.value.pm_type == 'amex') {
            form.value.pm_type = 'American Express'
        }

        if(user.value.pm_type == 'discover') {
            form.value.pm_type = 'Discover'
        }
        
        if(user.value.pm_type == 'diners') {
            form.value.pm_type = 'Diners'
        }
        
        if(user.value.pm_type == 'jcb') {
            form.value.pm_type = 'JCB'
        }
    }

    onMounted(async () => {
        await loadPlan(route.query)
        getPmType()
        checkUser()
        initializeStripe()
    })
</script>

<style scoped>
</style>