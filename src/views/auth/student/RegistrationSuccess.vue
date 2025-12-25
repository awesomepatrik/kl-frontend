<template>
    <div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
        <div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
            <a href="/" class="">
                <img alt="App Logo" src="../../../assets/kredo-logo.png" class="w-full">
            </a>
        </div>

		<div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/2">
            <h2 class="text-center header-title mb-4">ご登録ありがとうございます。</h2>
            <span class="control-label text-center">
				本人確認メールを送信しましたので、1時間以内にメール内のボタンから本人確認をお願いします。
	※本人確認メールの件名は「Kredo Learning: Confirm your account!」と英語での記載となります。
			</span>
        </div>

        <div class="text-center mt-6">
			<button @click="resendEmail()" class="text-sm text-blue-600 user-select-auto">
				<span v-if="!showSpinner">
					Resend Email
				</span>
				<span v-else class="text-sm text-blue-600">
					Processing...
				</span>
			</button>
		</div>
    </div>
</template>
    
<script setup>
    import { useStore } from 'vuex'
    import { computed, ref, onMounted } from 'vue'
    import { useRouter, RouterLink, useRoute } from 'vue-router'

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