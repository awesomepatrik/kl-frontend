<template>
    <ModalContainer :isOpen="refs.paymentModal" :close-click="closeModal" wrapper-class="w-full lg:w-[600px]">
        <div class="flex w-full flex-col justify-center items-center px-10 pb-10">
            <div v-if="computedProps.last_four" class="relative">
                <img class="w-full lg:w-[520px] h-[297px]" src="../../assets/images/card.png" alt="">
                <div class="absolute flex flex-col w-full top-0 p-6 w-full lg:w-[520px] h-[297px]">
                    <h2 class="text-white">Pay Details</h2>
                    <div class="flex flex-col w-full px-4 my-12">
                        <span class="text-[13px] font-normal text-gray-500">カード番号</span>
                        <span class="text-[18px] font-normal text-white tracking-[0.67em]">•••• •••• •••• {{computedProps.last_four}}</span>
                    </div>
                    <div class="flex w-full justify-between px-4">
                        <div class="flex flex-col">
                            <span class="text-[13px] font-normal text-gray-500">カード名義</span>
                            <span class="text-[18px] font-normal text-white">{{computedProps.user.defaultPaymentMethod.billing_details?.name }}</span>
                        </div>
                        
                        <div class="flex flex-col">
                            <span class="text-[13px] font-normal text-gray-500">有効期限</span>
                            <span class="text-[18px] font-normal text-white">{{computedProps.user.defaultPaymentMethod.card?.exp_month + ' / ' + computedProps.user.defaultPaymentMethod.card?.exp_year }}</span>
                        </div>
                    </div>
                </div>
            </div>

            
            <div v-else class="flex w-full justify-center items-center h-[297px] flex-col">
                No card info yet
            </div>
            
            <h2 v-if="computedProps.last_four" class="mt-4 text-lg font-semibold text-black">このカードで購入しますか？</h2>
            <h2 v-else class="mt-4 text-lg font-semibold text-black">カード情報を追加して購入しますか？</h2>

            <div class="flex flex-col lg:flex-row w-full justify-between gap-3 mt-5">
                <ButtonOuterBlue v-if="computedProps.last_four" @click="showCardDetails" add-class="w-full" >カード情報を変更する</ButtonOuterBlue>
                <ButtonOuterBlue v-else @click="showCardDetails" add-class="w-full" >カード情報を追加</ButtonOuterBlue>
                
                <ButtonInnerBlue 
                    @click="useCard"
                    :show-spinner="refs.onProcess"  
                    add-class="w-full"
                >
                    購入する
                </ButtonInnerBlue>
            </div>
        </div>
    </ModalContainer>

    <ModalContainer :isOpen="refs.cardDetailsModal" :close-click="hideCardDetails" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex w-full flex-col justify-center items-center px-10 pb-10 gap-5">
            <InputField 
                label="カード名義" 
                id="card_name" 
                v-model="refs.form.billing_details.name"
                @input= "setToUpperCase()"
            />

            <div class="flex w-full flex-col gap-2">
                <label id="card_number" class="control-label tracking-[0.1em]">カード番号</label>
                <div class="flex items-center w-full space-y-2 bg-control-blue font-semibold text-[11px] md:text-[13px] tracking-[0.1em] p-2 rounded-md shadow-sm text-black h-[50px] border border-default-border">
                    <div id="card-number-new"></div>
                </div>
            </div>

            <div class="flex flex-col xl:flex-row w-full items-end h-full gap-3">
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
            
            <div class="flex flex-col lg:flex-row w-full justify-between gap-3 mt-5">
                <ButtonInnerBlue @click="createPaymentMethod()"
                    :show-spinner="refs.showSpinnerBuyPoints"  
                    add-class="w-3/4 m-auto"
                >
                    <span v-if="forChangeCard">カード情報を更新する</span>
                    <span v-else>アップグレードする</span>
                </ButtonInnerBlue>
            </div>

            <img src="../../assets/images/payment-logo.png" alt="Payment Logo" class="mt-6">

            <span v-if="forChangeCard" class="text-[11px] text-center">システム側でのお支払い方法確認のため、一時的に50円が請求されますが、数日以内に返金されますのでご安心ください。</span>
        </div>
    </ModalContainer>
</template>

<script setup>
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import { getMonthsAsNumber, getYearsCreditCard } from '../../helpers/dropdown'
    import { upperCaseTextOnly, debounce } from '@/helpers/formats'
    import { ref, computed, watch, reactive, onMounted } from 'vue'
    import qs from 'qs'
    import { useStore } from 'vuex'

    const props = defineProps({
        open: {
            type: Boolean,
            default: false
        },
        processing: {
            type: Boolean,
            default: false
        },
        forProcessing: {
            type: Boolean,
            default: true
        },
        forChangeCard: {
            type: Boolean,
            default: false
        },
        newPlan: {
            type: Boolean,
            default: false            
        },
        stripe: {
            type: Object,
            default: {}
        }
    })

    const emit = defineEmits(['onProcess','closeModal','onChangeCardDetails'])

    const monthOptions = getMonthsAsNumber()
    const yearOptions = getYearsCreditCard()

    const store = useStore()

    const computedProps = reactive({
        user: computed(() => store.state.global.user),
        last_four: computed(() => store.state.global.user.pm_last_four)
    })
    // let stripe = null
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
        },
        paymentModal: props.open,
        onProcess: props.onProcess,
        cardDetailsModal: false,
        showSpinnerBuyPoints: false
    })

    async function initializeStripe() {
        // await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY).then(async (result) => {
        //     stripe = result;

            // await axios.get('/v2/subscriptions/setup-intent').then((response) => {
            //     clientSecret.value = response.data.client_secret
                elements = props.stripe.elements()
                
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
        // })
    }

    async function createPaymentMethod() {
        refs.value.showSpinnerBuyPoints = true

        if(!cardNumberValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "Card Number is Invalid"
            })
            refs.value.showSpinnerBuyPoints = false
            return false
        }

        if(!cardExpiryValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "Card Expiry is Invalid"
            })
            refs.value.showSpinnerBuyPoints = false
            return false
        }

        if(!cardCvcValid.value) {
            await store.dispatch('showToaster',{
                open: true,
                type: 'error',
                message: "CVC is Invalid"
            })
            refs.value.showSpinnerBuyPoints = false
            return false
        }

        let cardNumber = elements.getElement('cardNumber');

        elements.submit().then((result) => {
            props.stripe.createPaymentMethod({
                type: 'card',
                card: cardNumber,
                billing_details: {
                    name: refs.value.form.billing_details.name,
                },
            })
            .then(function(result) {
                paymentMethod.value = result.paymentMethod
                updateCardInfo()
            });
        })
    }

    const setToUpperCase = debounce(() => {
        refs.value.form.billing_details.name = upperCaseTextOnly(refs.value.form.billing_details.name)
    })

    function showCardDetails(){
        refs.value.paymentModal = false
        refs.value.cardDetailsModal = true
    }

    function hideCardDetails(){
        if(props.forProcessing){
            refs.value.cardDetailsModal = false
            refs.value.paymentModal = true
        }else{
            refs.value.cardDetailsModal = false
            emit('closeModal')
        }
    }

    function resetCreditCardDetails(){
        Object.keys(refs.value.form.card).forEach((key) => {
            refs.value.form[key] = null
        })
        refs.value.form.billing_details.name = null

        cardNumber.clear()
        cardExpiry.clear()
        cardCvc.clear()
    }

    function closeModal(){
        emit('closeModal')
    }

    function useCard(){
        emit('onProcess')
    }

    async function updateCardInfo() {
        // props.stripe.confirmCardSetup(
        //     clientSecret.value,
        //     {payment_method: paymentMethod.value.id},
        //     {redirect: 'if_required'}
        // ).then(async (result)=> {
            const payload = {
                id: paymentMethod.value.id
            }
            await axios.post('/v2/subscriptions/update-payment-method', payload).then(async(responsePurchase) =>{
                // charge and refund if for change card
                if(props.forChangeCard) {
                    await axios.post('/v2/subscriptions/verification-charge').then(async (response) => {
                        if (Object.hasOwn(response.data, 'client_secret') && Object.hasOwn(response.data, 'requires_action')) {
                            await props.stripe.confirmCardPayment(
                                response.data.client_secret
                            ).then(async (result) => {
                                if (result.error) {
                                    await store.dispatch('showToaster',{
                                        open: true,
                                        type: 'error',
                                        message: result.error.message
                                    })
                                } else {
                                    finalizeCardInfoUpdate()
                                }
                            })
                        } else { 
                            finalizeCardInfoUpdate()
                        }
                    })
                } else {
                    finalizeCardInfoUpdate()
                }
            })
        // });
    }

    async function finalizeCardInfoUpdate() {
        await store.dispatch('getUser')
                    
        if(props.newPlan) {
            emit('onProcess')
        } else {
            refs.value.showSpinnerBuyPoints = false
        }

        if(props.forProcessing){
            refs.value.cardDetailsModal = false
            refs.value.paymentModal = true
        }else{
            refs.value.cardDetailsModal = false
            emit('closeModal')
        }
        
        resetCreditCardDetails()

        await store.dispatch('showToaster', {
            open: true,
            type: 'success',
            message: 'Credit card info changed'
        })
    }

    watch(() => props.open, (newVal, oldVal) => {
        if(props.forProcessing)
            refs.value.paymentModal = newVal
        else
            refs.value.cardDetailsModal = newVal
    })

    watch(() => props.processing, (newVal, oldVal) => {
        refs.value.onProcess = newVal
    })

    watch(() => props.stripe, (newVal, oldVal) => {
        initializeStripe()
    })

    onMounted(async () => {
    })
   
</script>