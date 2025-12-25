<template>
  <div>
    <div class="d-flex flex-column p-3" style="width:300px">
        <div><h3>Credit Card Details:</h3><br></div>
        <div class="mb-2 flex-fill">
           <input 
            id="card-holder-name" 
            type="text" 
            placeholder="Card name" 
            v-model="cardName" 
            style="border-width:1px;width:100%;padding:3px"
            @input="setToUpperCase()"
            >
        </div>
        <div id="card-element"></div>
        <img src="../../assets/images/payment-logo.png" alt="Payment Logo" class="mt-6">
        <div class="flex flex-col lg:flex-row w-full justify-between gap-3 mt-5">
            <ButtonInnerBlue @click="paymentMethod" :disabled="processing" add-class="w-3/4 m-auto">アップグレードする</ButtonInnerBlue>
        </div>
    </div>
  </div>
</template>

<script>
import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
import {upperCaseTextOnly, debounce} from '@/helpers/formats'

export default {
    components:{
        ButtonInnerBlue
    },
    data(){
        return{
            cardElement:null,
            cardName:null,
            stripe:null,
            clientSecret:null,
            processing:false,
            setToUpperCase: debounce(() => {
                this.cardName = upperCaseTextOnly(this.cardName)
            })
        }
    },
    methods:{
        async setupIntent(){
            await axios.get('/v2/subscriptions/setup-intent')
            .then(({data})=>{
                const intent = data.stripePublicKey;
                this.clientSecret = data.client_secret;
                    
                    this.stripe = Stripe(intent);

                    const elements = this.stripe.elements();
                     this.cardElement = elements.create('card',
                          {
                            hidePostalCode: true,
                            iconStyle: 'solid',
                           
                          });

                    this.cardElement.mount('#card-element');
            });
        },
        async paymentMethod(){
            this.processing = true;
            const { setupIntent, error } = await this.stripe.confirmCardSetup(
                this.clientSecret, {
                    payment_method: {
                        card: this.cardElement,
                        billing_details: { name: this.cardName }
                    }
                }
            );
            if(error){
                console.log('Not verified')
                this.processing = false;
            }else{
                let {payment_method} = setupIntent;
                this.$emit("getPaymentMethod",payment_method,()=>{
                    this.cardName = null;
                    this.processing = false;
                    this.setupIntent();
                    
                });
            }
        },
        // setToUpperCase() {
        //     debounce(() => {
        //         this.cardName = upperCaseTextOnly(this.cardName);
        //     })();
        // }
    },
    mounted(){
        let externalScript = document.createElement('script')
            externalScript.setAttribute('src', 'https://js.stripe.com/v3/')
            document.head.appendChild(externalScript);
            this.setupIntent();
    },
}
</script>

<style>

</style>