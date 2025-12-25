<template>
    <div class="flex flex-col w-full">
        <h2 class="header-title mb-4">アカウント設定</h2>
        <div class="flex flex-col lg:flex-row w-full lg:space-x-5 space-y-3 lg:space-y-0">
            <div class="w-full space-y-4">
                <vue-collapsible-panel :expanded="generalTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    @click="generalTab =! generalTab"
                    id="generalTab"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">一般</h1>
                    </template>
                    <template #content>
                        <div class="grid  lg:grid-cols-2 gap-4 w-full">
                            <InputField label="名前 (日本語)" v-model="general.name_ja"/>
                            <InputField label="名前 (英語)" v-model="general.name_en"/>

                            <div class="grid grid-flow-col gap-4 w-full">
                                <DropDown label="性別" :options="gender" v-model="general.gender"/>
                                <DatePicker label="生年月日" v-model="general.birthdate"/>
                            </div>
                        </div>
                        <div class="mt-6">
                            <ButtonInnerBlue 
                                class="w-full" 
                                @click="generalUpdate"
                                :show-spinner="spinner.general"
                            >
                                Update
                            </ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="changeEmailTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    @click="changeEmailTab =! changeEmailTab"
                    id="changeEmailTab"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">メールアドレス変更</h1>
                    </template>
                    <template #content>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
                            <InputField label="現在の登録メールアドレス" v-model="email.current_email"/>
                            <InputField label="新しいメールアドレス" 
                                v-model="email.new_email" 
                                :error-message="email.errors.new_email ? email.errors.new_email[0]: null"
                            />
                            <InputField label="パスワード" 
                                type="password" class="lg:col-span-1" 
                                v-model="email.password"
                                :error-message="email.errors.password ? email.errors.password[0]: null"
                            />
                        </div>
                        <div class="mt-6">
                            <ButtonInnerBlue 
                                class="w-full" 
                                @click="updateEmail"
                                :show-spinner="spinner.email"
                            >
                                メールアドレスを更新する
                            </ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="changePasswordTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    @click="changePasswordTab =! changePasswordTab"
                    id="changePasswordTab"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">パスワード変更</h1>
                    </template>
                    <template #content>
                        <div class="flex w-full flex-col">
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
                                <InputField label="現在のパスワード" id="current-password" type="password" v-model="password.old_password"/>
                                <div></div>
                                <InputField label="新しいパスワード" id="new-password" type="password" v-model="password.new_password"/>
                                <InputField label="新しいパスワード確認" id="confirm-password" type="password" v-model="password.new_password_confirmation"/>
                            </div>
                            <div class="mt-6">
                                <ButtonInnerBlue 
                                    class="w-full"
                                    :show-spinner="spinner.password" 
                                    @click="passwordUpdate"
                                >
                                    Update
                                </ButtonInnerBlue>
                            </div>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>

            <div class="w-full space-y-4">
                <vue-collapsible-panel :expanded="planTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    @click="planTab =! planTab"
                    id="planTab"
                    v-if="(user.account_type.is_subscription_based === 0 || user.account_type.id === 5 || (user.previous_account_type_id === 5 && user.account_type_id === 7)) && user.account_type.name !== 'Kredo Video Plan'"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">プラン</h1>
                    </template>
                    <template #content>
                        <div class="flex flex-col mb-3 gap-1 control-label">
                            <span>※購入するボタンを一度のみ押してください</span>
                            <span>複数回押すと重複して金額が請求される場合があります</span>
                        </div>
                        <div v-if="user" class="flex flex-col xl:flex-row gap-4 justify-center w-full">
                            <!--Subscription based accounts-->
                            <template v-if="user.account_type.is_subscription_based === 1 && !(user.previous_account_type_id === 5 && user.account_type_id === 7)">
                                <SubscribedCard/>
                            </template>
                            
                            <!--KOC Account-->
                            <template v-else>
                                <SubscribedCard/>
                                <SubscriptionCard 
                                    :graduated="
                                        (
                                            hasReachedGraduationActivationDate ||
                                            (user.previous_account_type_id === 5 && user.account_type_id === 7)
                                        ) &&
                                        !store.state.global.isSubscriptionProcess
                                    "
                                    :showCommunityPlan="
                                        (
                                            (user.previous_account_type_id === 5 && user.account_type_id === 7) ||
                                            user.account_type.name == 'KOC (English)' ||
                                            user.account_type.name == 'KOC (IT)' ||
                                            user.account_type.name == 'KOC NEXT' ||
                                            user.account_type.name == 'Private Lessons (IT)'
                                        ) &&
                                        !hideCommunityPlanEmails.includes(user.email)
                                    "
                                    @onSubscribe="toggleCreditCardFormModal"/>
                            </template>
                        </div>
                    </template>
                </vue-collapsible-panel>

                <vue-collapsible-panel :expanded="paymentInfoTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    @click="paymentInfoTab =! paymentInfoTab"
                    id="paymentInfoTab"
                    v-if="user.account_type.name !== 'Kredo Video Plan'"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">決済情報</h1>
                    </template>
                    <template #content>
                        <div class="grid justify-items-end w-full">
                            <img src="../../assets/images/payment-logo.png" alt="Payment Logo" class="">
                        </div>
                        <div class="grid grid-cols-1 gap-4 w-full -mt-4">
                            <InputField label="登録済みのカード番号" name="card-number" v-model="lastFour" input-class="card-number"/>
                        </div>
                        
                        <div class="mt-6">
                            <ButtonInnerBlue 
                                @click="toggleAddPaymentModal"
                                :show-spinner="stripeLoading"
                                class="w-full"
                            >
                                クレジットカードを変更する
                            </ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>

                
                <vue-collapsible-panel :expanded="withdrawalTab"
                    class="rounded-lg bg-white border border-default-border text-black"
                    :class="{'hidden': !user.account_type.is_subscription_based}"
                    @click="withdrawalTab =! withdrawalTab"
                    id="withdrawalTab"
                >
                    <template #title>
                        <h1 class="control-label tracking-[0.1em]">退会</h1>
                    </template>
                    <template #content>
                        <div class="mt-6">
                            <ButtonInnerBlue 
                                @click="verifyCancelation"
                                class="w-full"
                                :show-spinner="spinner.wtithdrawal"
                                :disabled="(user.subscriptions.length > 0 && user.subscriptions.some((subscription) => subscription.stripe_status === 'active')) ? false : true "
                            >
                                退会する
                            </ButtonInnerBlue>
                        </div>
                    </template>
                </vue-collapsible-panel>
            </div>   
        </div>
    </div>

    <ModalContainer :isOpen="alertEmailChangeModal" :close-click="hideAlertEmailChangeModal" wrapper-class="w-full md:w-3/6 lg:w-2/6">
        <div class="flex w-full flex-col justify-center items-center px-10 pb-10">
            <h2 class="header-title mb-5">メールが正常に変更されました</h2>
            <p class="control-label mb-5">あなたの電子メールは {{ route.query.email }} に更新されました。これで、このメールを使用してログインできるようになります</p>

            <ButtonInnerBlue class="w-auto px-5" @click="hideAlertEmailChangeModal">近い</ButtonInnerBlue>

        </div>
    </ModalContainer>

    <CreditCardFormModal
        v-if="
            (user.account_type.is_subscription_based === 0 && user.account_type.name !== 'KOC NEXT') ||
            user.account_type.id === 5 || 
            (user.previous_account_type_id === 5 && user.account_type_id === 7)
        "
        :open="creditCardFormModal"
        :stripe="stripe"
        :processing="onProcessCreditCard"
        :for-change-card="false"
        @onProcess="subscribeToPlan"
        @closeModal="toggleCreditCardFormModal"
    />

    <CreditCardFormModal
        v-else
        :open="addPaymentModal"
        :stripe="stripe"
        :for-processing="false"
        :for-change-card="true"
        @closeModal="toggleAddPaymentModal"
    />

    <SubscriptionCancellationModal :open="verifyCancelationModal" @closeModal="hideCancelationModal" />
</template>

<script setup>
    import {computed, onMounted, ref} from 'vue'
    import {useStore} from 'vuex'
    import { useRoute, useRouter } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import DropDown from '@/components/common/DropDown.vue'
    import InputField from '@/components/common/InputField.vue'
    import SubscribedCard from '@/components/common/cards/SubscribedCard.vue'
    import SubscriptionCard from '@/components/common/cards/SubscriptionCard.vue'
    import ModalContainer from '@/components/common/ModalContainer.vue'
    import DatePicker from '@/components/common/DatePicker.vue'
    import CreditCardFormModal from '@/components/modals/CreditCardFormModal.vue'
    import {setToDefaultUnNestedObject} from '@/helpers/formats.js'
	import SubscriptionCancellationModal from '@/components/modals/SubscriptionCancellationModal.vue'
    import moment from 'moment'
    import momentTimezone from 'moment-timezone'
    import {loadStripe} from '@stripe/stripe-js';

    const route = useRoute()
    const store = useStore()
    const user = computed(() => {
        let info = store.state.global.user;
        general.value = {
            name_en: info.name_en,
            name_ja: info.name_ja,
            gender: info.gender === '男性' ? 'M' : 'F',
            birthdate: momentTimezone(info.birthdate).tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE).format('YYYY-MM-DD')
        }
        return info;
    })
    const schema = {
        email: 'required|email',
        japanese_name:'required',
        name: 'required',
        birthday: 'required',
        password: 'required|minLength:8',
        confirm_password: 'required|minLength:8|confirmed:password'
    }

    // please only add student who have graduated
    const hideCommunityPlanEmails = ['kusumotochi@gmail.com', 'bloomfsk@gmail.com', 'j.egamihawks@gmail.com', 'chiakianich@gmail.com'];

    const generalTab = ref(false)
    const planTab = ref(route.query.subscription ? true : false)
    const changeEmailTab = ref(false)
    const paymentInfoTab = ref(false)
    const changePasswordTab = ref(false)
    const withdrawalTab = ref(false)
    const alertEmailChangeModal = ref(false)
    const addPaymentModal = ref(false)
    const verifyCancelationModal = ref(false)
    const onProcessCreditCard = ref(false)
    const creditCardFormModal = ref(false)
    const stripeLoading = ref(true);
    let stripe = null

    const gender = ref([
        {value: 'M', text: '男'},
        {value: 'F', text: '女'}
    ])
    const cardValue = ref(null);
    
    let lastFour = computed( () => {
        let {pm_last_four} = store.state.global.user;
        if (!!pm_last_four) {
            return  `**** **** **** ${pm_last_four}`;
        } else {
            return  ``;
        }
    })
    
    const general = ref({
        name_en:null,
        name_ja:null,
        gender:null,
        birthdate:null,
    });

    const password = ref({
        'old_password':null,
        'new_password':null,
        'new_password_confirmation':null,
    });

    const email = ref({
        current_email:null,
        new_email:null,
        password:null,
        errors:{}
    });

    const form = ref({
        card_name: null,
        card_number: null,
        card_expiry_month: null,
        card_expiry_year: null,
        card_csv: null
    })

    const spinner = ref({
        general: false,
        email: false,
        password: false,
        plan: false,
        payment: false,
        wtithdrawal: false

    })

    const hasReachedGraduationActivationDate = computed(() =>
        isWithinOneMonthBeforeOrAfterGraduation(user.value.enrollment.graduation_date)
    );

    function isWithinOneMonthBeforeOrAfterGraduation(graduationDate) {
        const gradDate = momentTimezone(graduationDate)
                        .tz(import.meta.env.VITE_MOMENT_STUDENT_TIME_ZONE)
                        .format('MM/DD/YYYY');

        const oneMonthBefore = new Date(gradDate);
        oneMonthBefore.setMonth(oneMonthBefore.getMonth() - 1);

        const today = new Date();
        today.setHours(0, 0, 0, 0); //to avoid time mismatches

        return today >= oneMonthBefore;
    }

    async function initializeStripe() {
        await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY).then(async (result) => {
            stripe = result;
            stripeLoading.value = false
        })
    }

    function hideCancelationModal(){
        verifyCancelationModal.value = false
    }
    function showCancelationModal(){
        verifyCancelationModal.value = true
    }
    function hideAlertEmailChangeModal(){
        alertEmailChangeModal.value = false
    }
    function toggleAddPaymentModal(){
        addPaymentModal.value =! addPaymentModal.value
    }
    function toggleCreditCardFormModal(){
        creditCardFormModal.value =! creditCardFormModal.value
    }

    async function setPaymentMethod(id,callback){
        await axios.post(`/v2/subscriptions/update-payment-method`,{id})
        .then(async ({status=false}) =>{
            if(status){
                  await store.dispatch('getUser')
                  addPaymentModal.value = false;
                  toaster({message:'Credit card successfully updated.'});
                  callback();
            }
        });
    }

    async function subscribeToPlan(){
        onProcessCreditCard.value = true
        let requestData = {
            use_default_payment_method: 1,
            user_uuid: user.value.uuid
        }

        if(
            (
                user.value.account_type.name == 'KOC (English)' ||
                user.value.account_type.name == 'KOC (IT)' ||
                user.value.account_type.name == 'KOC NEXT' ||
                user.value.account_type.name == 'Private Lessons (IT)' ||
                (user.value.previous_account_type_id === 5 && user.value.account_type_id === 7)
            ) &&
            !hideCommunityPlanEmails.includes(user.value.email)
        ) {
            requestData.plan = "Community"
        }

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
                            onProcessCreditCard.value = false
                        } else {
                            await store.dispatch('getUser')
                
                            toaster({type:'success',message:'Subscribed successfully!'})
                            creditCardFormModal.value = false
                            onProcessCreditCard.value = false
                            store.commit('UPDATE_SUBSCRIPTION_PROCESS', true);
                        }
                    });
                }
            } else {

                await store.dispatch('getUser')
                
                toaster({type:'success',message:'Subscribed successfully!'})
                creditCardFormModal.value = false
                onProcessCreditCard.value = false
                store.commit('UPDATE_SUBSCRIPTION_PROCESS', true);
            }
        })
        .catch((error => {
            onProcessCreditCard.value = false
        }))
    
    }

    async function generalUpdate(){
        const filtered = Object.fromEntries(Object.entries(general.value).filter(([key,val])=>!!val));
        const length   = Object.keys(filtered).length;
        
        spinner.value.general = true
        if(length > 0){
            await axios.put(`/v2/students/${user.value.uuid}`,general.value)
                .then(async(result)=>{
                    await store.dispatch('getUser')
                    spinner.value.general = false
                    toaster({message:'Basic information successfully updated.'})
                })
        }else{
            spinner.value.general = false
            toaster({type:'error',message:'No data to update!.'})
        }
    }

    async function passwordUpdate(){
        spinner.value.password = true
        await axios.put(`/v2/students/password-update`,password.value)
            .then(async(result)=>{ 
                await store.dispatch('getUser');
                password.value = setToDefaultUnNestedObject(password)
                spinner.value.password = false
                toaster({message:'Password successfully updated'})
            })
            .catch((err)=>{
                spinner.value.password = false
                if(err.response.status == 422) toaster({type:'error',message:'No data to update!.'})
                else toaster({type:'error',message:'Password mismatch.'})
            })
    }

    function verifyCancelation(){
        if(user.value.account_type.is_subscription_based) showCancelationModal();
    }

    async function updateEmail(){
        spinner.value.email = true
        await axios.put(`/v2/account/change-email`,email.value)
        .then(async(result)=>{
            spinner.value.email = false
            email.value = setToDefaultUnNestedObject(email);
            toaster({message:'An email change request sent. Please check your email'})
        })
        .catch((error) => {
            spinner.value.email = false
            if(error.response.data.errors) email.value.errors = error.response.data.errors
        })
    }

    function toaster({type='success',message=null}={}){
        store.dispatch('showToaster', {
            open: true,
            type,
            message
        });
    }

    onMounted(async() => {
        await store.dispatch('getUser')
        if(route.query.update_request_email){
            alertEmailChangeModal.value = true
        }
        initializeStripe()
    })

</script>

<style scoped>
</style>