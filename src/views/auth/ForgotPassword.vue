<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
        <div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
            <a href="/" class="">
                <img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
            </a>
        </div>
        <form @submit.prevent="submitForm" class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3" action="#">
            <InputField v-model="form.email" type="email"  id="email" label="メールアドレス" 
                input-class="h-[50px] md:h-[60px]" :error-message="form.errors.email ? form.errors.email[0] : ''" 
            />

            <ButtonInnerBlue 
                type="submit"
                add-class="w-full h-[60px]"
                :show-spinner="showSpinner"
            >
                Send Reset Link
            </ButtonInnerBlue>
            
            <div class="text-center ">
                <router-link :to="{ name: 'login' }" class="text-xs md:text-sm text-blue-600">
                    ログインに戻る
                </router-link>
            </div>
        </form>
    </div>
</template>
    
<script setup>
    import { useStore } from 'vuex'
    import { computed, ref } from 'vue'
    import { useRouter, RouterLink } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
    import InputField from '@/components/common/InputField.vue'

    const store = useStore()
    const router = useRouter()
	const showSpinner = ref(false)

    const form = ref({
		email: '',
		errors:{}
	})

    async function submitForm() {
        showSpinner.value = true;

        await axios.get('/v2/sanctum/csrf-cookie').then(async (response) => {
			if (response.status === 204) {
				await axios.post('/password/email', {'email': form.value.email})
                .then(async(response) => {
                    await store.dispatch('showToaster',{
                        open: true,
                        type: 'success',
                        message: response.data.message
                    });

                    router.push({path: '/reset-password-confirmation?email=', query:{email: form.value.email} });
                }).catch((error) =>{
                    form.value.errors = error.response.data.errors
                })
			}
		})

        showSpinner.value = false;
    }

</script>