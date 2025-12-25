<template>
      <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-3 lg:px-0 ">
        <div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3 mb-14 px-8">
            <a href="/" >
                <img alt="App Logo" src="../../../../assets/kredo-logo.png" class="w-full">
            </a>
        </div>

        <h1 class="font-[600] text-[27px] text-center mb-14 tracking-[0.1em]">有料プランへの移行</h1>

        <template v-if="creditCardPreview">
            <div v-if="card_preview" class="flex flex-col relative mb-7">
                <img class="w-full lg:w-[520px] h-[297px]" src="../../../../assets/images/card.png" alt=""/>
                <div class="absolute flex flex-col w-full top-0 p-6 w-full lg:w-[520px] h-[297px]">
                    <h2 class="text-white text-[20px]">Pay Details</h2>
                    <div class="flex flex-col w-full px-4 my-12">
                        <span class="text-[13px] font-normal text-gray-500">カード番号</span>
                        <span class="text-[11px] lg:text-[18px] font-normal text-white tracking-[0.67em]">
                            •••• •••• ••••{{ card_preview.number.substring(card_preview.number.length -4, card_preview.number.length) }}
                        </span>
                    </div>
                    <div class="flex w-full justify-between px-4">
                        <div class="flex flex-col">
                            <span class="text-[13px] font-normal text-gray-500">カード名義</span>
                            <span class="text-[11px] lg:text-[18px] font-normal text-white">{{card_preview.name}}</span>
                        </div>
                        
                        <div class="flex flex-col hidden">
                            <span class="text-[11px] lg:text-[18px] font-normal text-gray-500">有効期限</span>
                            <!-- <span class="text-[18px] font-normal text-white">{{computedProps.user.card.exp_month + ' / ' + computedProps.user.card.exp_year }}</span> -->
                        </div>
                    </div>
                </div>

                <h1 class="font-[600] text-[20px] text-center mb-7 tracking-[0.1em] my-7">このカードを使用しますか？</h1>

                <div class="flex flex-col lg:flex-row w-full gap-4">
                    <ButtonOuterBlue @click="showCardDetails" add-class="w-full">カード情報を変更する</ButtonOuterBlue>
                    <ButtonInnerBlue @click="useCreditCard" :show-spinner="showSpinner" add-class="w-full">使用する</ButtonInnerBlue>
                </div>
            </div>

            <div v-else class="flex flex-col w-full lg:w-1/3 gap-4">
                <div class="flex items-center justify-center control-label-bold h-64 border border-default-border rounded-lg">
                    No credit card info yet
                </div>
                <div class="flex flex-col lg:flex-row w-full gap-4">
                    <ButtonOuterBlue @click="showCardDetails" add-class="w-full">カード情報を変更する</ButtonOuterBlue>
                    <ButtonInnerBlue @click="useCreditCard" :show-spinner="showSpinner" add-class="w-full">使用する</ButtonInnerBlue>
                </div>
            </div>
        </template>

        <template v-if="creditCardDetails">
            <h2 class="header-title mb-5 text-center">クレジットカード情報を入力して下さい</h2>
            <div class="flex w-full lg:w-1/3 flex-col justify-center items-center px-5 lg:px-10 pb-10 gap-5">
                <InputField 
                    label="カード名義" 
                    id="card_name"
                    v-model="form.name"
                    @input= "setToUpperCase()"
                />

                <InputField label="カード番号" 
                    id="card_number"
                    type="text"
                    v-model="form.card_form.card.number" 
                    :max-length="19"
                    :is-credit-card="true"
                />

                <div class="flex flex-col xl:flex-row w-full items-end h-full gap-3">
                    <div class="flex flex-col w-full gap-2">
                        <span class="control-label tracking-[0.1em]">有効期限</span>
                        <div class="flex w-full gap-3">
                            <DropDown :options="monthOptions" 
                                wrapper-class="w-full xl:w-[100px]" 
                                v-model="form.card_form.card.exp_month"
                            />
                            <DropDown 
                                :options="yearOptions" 
                                label="" 
                                wrapper-class="w-full xl:w-[120px]" 
                                v-model="form.card_form.card.exp_year"
                            />
                        </div>
                    </div>
                
                    <InputField 
                        label="セキュリティコード" 
                        wrapper-class="w-full" 
                        id="card_csv" 
                        v-model="form.card_form.card.cvc"
                    />
                </div>
                
                <div class="flex flex-col lg:flex-row w-full justify-between gap-3 mt-5">
                    <ButtonInnerBlue 
                        @click="saveCardDetails"
                        add-class="w-3/4 m-auto"
                    >
                        アップグレードする
                    </ButtonInnerBlue>
                </div>

                <img src="../../../../assets/images/payment-logo.png" alt="Payment Logo" class="mt-6 mb-7">

                <a @click="showCardPreview" class="cursor-pointer font-[400] text-[13px] text-btn-blue">戻　る</a>
            </div>
        </template>
        
        
    </div>
</template>

<script setup>
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import ButtonOuterBlue from '@/components/common/ButtonOuterBlue.vue'
    import InputField from '@/components/common/InputField.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import qs from 'qs'
    import { upperCaseTextOnly, debounce} from '@/helpers/formats'
    import { getMonthsAsNumber, getYearsCreditCard } from '@/helpers/dropdown'
    import { computed, ref } from 'vue'
    import { useStore } from 'vuex'
    import { useRouter } from 'vue-router'

    const monthOptions = getMonthsAsNumber()
    const yearOptions = getYearsCreditCard()

    const store = useStore()
    const router = useRouter()

    const kocUUid = computed(() => store.state.global.kocUUid)

    const card_preview = ref(null)
    const form = ref({
        card_form:{
            card:{
                number: null,
                exp_month: null,
                exp_year: null,
                cvc: null,
            },
            type:'card',
        },
        name: null,
    })
    const creditCardPreview = ref(true)
    const creditCardDetails = ref(false)
    const showSpinner = ref(false)

    const setToUpperCase = debounce(() => {
        form.value.name = upperCaseTextOnly(form.value.name)
    })

    function showCardDetails(){
        creditCardPreview.value = false
        creditCardDetails.value = true
    }

    function showCardPreview(){
        creditCardPreview.value = true
        creditCardDetails.value = false
    }

    function saveCardDetails(){
        card_preview.value = form.value.card_form.card
        creditCardDetails.value = false
        creditCardPreview.value = true
    }

    async function useCreditCard(){
        showSpinner.value  = true
        if(card_preview.value){
             const stripePaymentMethodConfig = {
                url: '/v2/subscriptions/create-payment-method',
                method: 'post',
                data: form.value.card_form
            }

            await axios(stripePaymentMethodConfig).then(async(responseStripe) =>{
                
                await axios.post('/v2/subscriptions/subscribe', {
                    stripe_token: responseStripe.data.id,
                    user_uuid: kocUUid.value
                })
                .then((responseSubscription) => {
                    router.push({name: 'register_koc_success'})

                })
                .catch((error => {
                    router.push({
                        name: 'register_koc_fail', 
                        query: {
                            error_message: 'An error encountered in subscription process!'
                        }
                    })
                }))
            })
        }

        showSpinner.value  = false
            
    }
</script>