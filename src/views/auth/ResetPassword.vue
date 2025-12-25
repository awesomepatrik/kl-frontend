<template>
<div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
	<div class="mt-8 space-y-6 w-1/2 md:w-1/3 lg:w-3/12 mb-5">
		<a href="/" class="">
			<img alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
		</a>
	</div>
	<form @submit.prevent="resetPassword" class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3" action="#">
		<InputField v-model="form.new_password" type="password"  id="new_password" label="新しいパスワード" 
			input-class="h-[50px] md:h-[60px]" :error-message="form.errors.new_password ? form.errors.new_password[0] : ''"
		/>

		<InputField v-model="form.new_password_confirmation" type="password"  id="new_password_confirmation" label="新しいパスワード (確認)" 
			input-class="h-[50px] md:h-[60px]" :error-message="form.errors.new_password_confirmation ? form.errors.new_password_confirmation[0] : ''"
		/>

		<ButtonInnerBlue 
			type="submit"
			add-class="w-full h-[60px]"
			:show-spinner="showSpinner"
		>
			変更する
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
	import { computed, ref , onMounted} from 'vue'
	import { useRouter, RouterLink, useRoute } from 'vue-router'
	import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
	import InputField from '@/components/common/InputField.vue'

	const store = useStore()
	const router = useRouter()
	const route = useRoute()
	const showSpinner = ref(false)

	const form = ref({
		new_password:'',
		new_password_confirmation:'',
		errors:{}
	})

	async function resetPassword() {
		showSpinner.value = true;
		let jsonData = {
			'email' : route.query.email,
			'token' : route.params.token,
			'password': form.value.new_password,
			'password_confirmation': form.value.new_password_confirmation
		}

        await axios.get('/v2/sanctum/csrf-cookie').then(async (response) => {
			if (response.status === 204) {
				await axios.post('/password/reset', jsonData)
                .then(async(response) => {
                    await store.dispatch('showToaster',{
                        open: true,
                        type: 'success',
                        message: response.data.message
                    });

                    store.dispatch('logout').then(() => {
						location.href = '/login'
					})
                }).catch((error) =>{
                    form.value.errors = error.response.data.errors
                })
			}
		})

        showSpinner.value = false;
	}
</script>