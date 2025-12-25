<template>
    <div class="flex flex-col w-full">
        <!--Header -->
        <div class="flex  relative w-full bg-btn-blue rounded-lg h-[126px] mb-10 mt-5">
            <svg class="absolute hidden xl:flex z-0" width="1110" height="126" viewBox="0 0 1110 126" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g id="Mask Group">
                    <mask id="mask0_1254_18005" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="1110" height="126">
                        <rect id="Rectangle 309" width="1110" height="126" rx="6" fill="#20C98C"/>
                    </mask>
                    <g mask="url(#mask0_1254_18005)">
                        <path id="Vector 2" d="M438.5 67.5001C308.5 45.9001 90 111.5 -3 147V-40H811C817 8.5 601 94.5001 438.5 67.5001Z" fill="#1F7CD2"/>
                    </g>
                </g>
            </svg>
            <GirlPoints class="absolute z-0 top-[67px] xl:top-9 left-0 xl:left-9  h-[92px]  xl:h-auto"/>
            <BoyPoints class="absolute z-0 top-[25px] xl:-top-2 right-0 xl:right-[65px] h-[100px] xl:h-auto"/>
            <div class=" flex flex-col w-full justify-center items-center xl:z-10">
                <span class="text-white text-center text-[13px] font-normal tracking-[0.1em]">所持ポイント</span>
                <span class="text-white text-center text-[36px] font-semibold">{{computedProps.user.points_balance}}</span>
                <span class="text-white text-center text-[13px] font-normal">points</span>
            </div>
        </div>
        <!-- End Header-->
       
        <div v-if="refs.products.length === 0" class="content-container flex flex-col justify-center items-center w-full h-[calc(100vh-200px)]">
            <Spinner spinner-color="#1F70D2"/>
        </div>

        <div v-else class="plans mt-10">
            <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-2">
                <div class="col-span-1 content-section flex flex-col items-center bg-white mt-4 relative" v-for="product in refs.products" :key="product.id">

                    <div class="absolute -top-5 border-4 border-red-500 bg-white px-6 rounded-full" v-if="product.discount > 0">
                        <p class="text-red-500 text-xs font-bold"><span class="text-2xl font-black">{{ (product.discount * 100) }}</span> % OFF</p>
                    </div>
                    
                    <div class="mt-8"></div>
                    <div class="flex flex-col items-center w-full justify-end h-full mb-8" >
                        <!-- <span class="border-2 border-yellow-500 text-yellow-500 px-4 control-label-bold leading-[18px] ml-24 text-center tracking-[0.1em] mb-5" v-if="plan.free_lessons > 0">
                            {{plan.free_lessons }} レッスン無料
                        </span> -->
                        <h2 class="text-[36px] font-semibold leading-[24px] text-center text-black">{{ product.name }}</h2>
                    </div>
                    
                    
                    <div class="flex items-center">
                        <div class="text-center" v-if="product.discount > 0">
                            <p class="text-[15px] text-center text-gray-400 line-through font-normal text-black">{{ getPrice(product.price_before_discount, product.currency) }}</p>
                        </div>
                        <div class="border-solid border-l-blue-600 border-l-8 border-y-transparent border-y-8 border-r-0 ml-6 mr-4" v-if="product.discount > 0"></div>
                        <div class="flex flex-col items-center justify-center">
                            <p class="text-[22px] text-center font-semibold text-btn-blue">{{ getPrice(product.price, product.currency) }}</p>
                            <p class="text-[13px] text-center font-normal text-btn-blue">({{ product.product_attributes[0].value }} ポイント)</p>
                        </div>
                    </div>
                    
                    <!-- <ul class="mt-8 mb-10">
                        <li v-for="(details, index) in plan.inclusions" :key="index">
                            <p class="flex items-center text-[11px] font-normal tracking-[0.1em] text-black">
                                <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10.4 17.4254L14.9659 22L23.7333 13.2413L22.4746 12L14.9659 19.5L11.6413 16.1754L10.4 17.4254Z" fill="#20C98C"/>
                                </svg>
                                {{ details }}
                            </p>
                        </li>
                    </ul> -->

                    <div class="flex items-center justify-center w-full mt-8 mb-10">
                        <a href="#" class="text-[12px] font-normal tracking-[0.1em] text-black">{{product.description}}</a>
                    </div>
                    
                    <div class="flex w-full">
                        <ButtonInnerBlue @click="togglePaymentModal(product)" add-class="w-full h-[50px]">購入する</ButtonInnerBlue>
                    </div>
                    
                </div>
            </div>
        </div>
    </div>

    <CreditCardFormModal 
        :open="refs.creditCardModal"
        :processing="refs.onProcess"
        @onProcess="buyPointsUsingThisCard"
        @closeModal="closeModal"
        :stripe="stripe"
    />
</template>

<script setup>
    import {computed, onMounted, ref, reactive } from 'vue'
    import {useStore} from 'vuex'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import BoyPoints from '@/components/common/svg/BoyPoints.vue'
    import GirlPoints from '@/components/common/svg/GirlPoints.vue'
    import CreditCardFormModal from '@/components/modals/CreditCardFormModal.vue'
    import {loadStripe} from '@stripe/stripe-js';

    let stripe = null
    
    const store = useStore()

    const currency_symbols = {
        'USD': '$', // US Dollar
        'EUR': '€', // Euro
        'CRC': '₡', // Costa Rican Colón
        'GBP': '£', // British Pound Sterling
        'ILS': '₪', // Israeli New Sheqel
        'INR': '₹', // Indian Rupee
        'JPY': '¥', // Japanese Yen
        'KRW': '₩', // South Korean Won
        'NGN': '₦', // Nigerian Naira
        'PHP': '₱', // Philippine Peso
        'PLN': 'zł', // Polish Zloty
        'PYG': '₲', // Paraguayan Guarani
        'THB': '฿', // Thai Baht
        'UAH': '₴', // Ukrainian Hryvnia
        'VND': '₫', // Vietnamese Dong
    };

    const computedProps = reactive({
        user: computed(() => store.state.global.user),
    })
    
    const refs = ref({
        selectedProduct:{},
        creditCardModal: false,
        onProcess: false,
        products: []
    })

    async function initializeStripe() {
        await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY).then(async (result) => {
            stripe = result;
            stripeLoading.value = false
        })
    }

    function getPrice(price, currency = '') {
        return currency_symbols[currency]  + ' ' +  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function getDiscountedPrice(price, discount) {
        return price - ((price * discount) / 100)
    }

    function togglePaymentModal(product = null){
        refs.value.selectedProduct = product
        refs.value.creditCardModal = true
    }

    function closeModal(){
        refs.value.creditCardModal = false
    }

    async function buyPointsUsingThisCard(){
        let {uuid} =  refs.value.selectedProduct;

        refs.value.onProcess = true
        await axios.post('/v2/students/payment/default-method',{uuid})
        .then(async (response)=>{
          
            await store.dispatch('getUser');

            refs.value.creditCardModal = false;
            refs.value.onProcess = false;
 

            await store.dispatch('showToaster', {
                open: true,
                type:'success',
                message:"Purchased successful"
            });

            localStorage.setItem('PurchaseAmount', response.data.responseData.purchase_amount)
        })
        .catch(()=>{refs.value.onProcess = true})
    }

    async function getProducts(){
        await axios.get('/v2/products').then((response) =>{
            refs.value.products = response.data.products.data
        })
    }

    onMounted(async() => {
        initializeStripe()
        await getProducts()
    })
    
</script>

<style scoped>
</style>