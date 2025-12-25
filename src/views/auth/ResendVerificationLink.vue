<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
        <div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
            <a href="/" class="">
                <img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
            </a>
        </div>

        <div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3">
            <span class="control-label text-center">
				Hello <b>{{ form.email }}</b>, if you do not receive the verification email, please click on the "Resend Verification Link" button.
			</span>

            <ButtonInnerBlue 
                @click="resendEmail()"
                add-class="w-full h-[60px]"
                :show-spinner="showSpinner"
            >
                Resend Verification Link
            </ButtonInnerBlue>

            <div class="text-center ">
                <router-link :to="{ name: 'login' }" class="text-xs md:text-sm text-blue-600">
                    ログインに戻る
                </router-link>
            </div>
        </div>
    </div>
</template>
    
<script setup>
    import { useStore } from 'vuex'
    import { computed, ref, onMounted } from 'vue'
    import { useRouter, RouterLink, useRoute } from 'vue-router'
    import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'

    const store = useStore()
    const router = useRouter()
	const showSpinner = ref(false)
	const route = useRoute()

    const form = ref({
		email: '',
		errors:{}
	})

    async function resendEmail() {
        showSpinner.value = true;

        await axios.get('/v2/sanctum/csrf-cookie').then(async (response) => {
			if (response.status === 204) {
				await axios.post('/v2/email/verify/resend', {'email': form.value.email})
                .then(async(response) => {
                    await store.dispatch('showToaster',{
                        open: true,
                        type: 'success',
                        message: response.data.message
                    });

                }).catch((error) => {
                    form.value.errors = error.response.data.errors
                })
			}
		})

        showSpinner.value = false;
    }

	onMounted(() => {
		let email = route.query.email;
		if (!email) return router.push({name: 'login'});

		form.value.email = email;
	})

</script>