<template>
	<!-- <RegistrationKOCPlan v-if="transitionToPaid"  :email="form.email"/> -->
	<div class="min-h-screen mx-auto bg-white flex flex-col justify-center items-center px-6 pt-8 pt:mt-0">
		<div class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3 mb-5 px-8">
			<a href="/" >
				<img v-if="route.query.mode && route.query.mode === 'ei'" alt="App Logo" src="../../assets/el-logo.png" class="w-full">
				<img v-else alt="App Logo" src="../../assets/kredo-logo.png" class="w-full">
			</a>
		</div>
		<form @submit.prevent="login" class="mt-8 space-y-6 w-full md:w-1/2 lg:w-1/3" action="#">
			<InputField v-model="form.email" type="email"  id="email" label="メールアドレス" 
				input-class="h-[50px] md:h-[60px]" :error-message="form.errors.email ? form.errors.email[0] : ''" 
			/>

			<InputField v-model="form.password" type="password"  id="password" label="パスワード" 
				input-class="h-[50px] md:h-[60px]" :error-message="form.errors.password ? form.errors.password[0] : ''"
			/>

			<div class="flex flex-col lg:flex-row gap-2 items-center lg:items-start">
				<label for="remember-me" class="flex text-xs md:text-sm font-medium text-gray-900 block mb-2 items-center">
					<input v-model="form.remember" class="mr-1 rounded leading-tight" type="checkbox" id="remember-me">
					<span class="text-xs md:text-sm">
						ログインしたままにする
					</span>
				</label>
				<router-link :to="{name: 'forgot_password'}" class="flex-end text-xs md:text-sm text-blue-600">
					パスワードを忘れてしまった方はこちら
				</router-link>
			</div>
			
			<ButtonInnerBlue 
				type="submit"
				add-class="w-full h-[50px] md:h-[60px]"
				:show-spinner="showSpinner"
			>
				ログイン
			</ButtonInnerBlue>

			<!-- <div class="text-center ">
				<router-link :to="{ name: 'register_paid' }" class="text-sm text-blue-600">
					会員登録はこちら
				</router-link>
			</div> -->
		</form>
	</div>
</template>

<script setup>
	import { useStore } from 'vuex'
	import { computed, ref , onMounted} from 'vue'
	import { useRouter, RouterLink, useRoute } from 'vue-router'
	import RegistrationKOCPlan from '@/views/auth/student/koc/RegistrationKOCPlan.vue'
	import ButtonInnerBlue from '@/components/common/ButtonInnerBlue.vue'
	import InputField from '@/components/common/InputField.vue'

	const store = useStore()
	const router = useRouter()
	const route = useRoute()
	const showSpinner = ref(false)
	const demoLogo = ref(false)
	
	const form = ref({
		email: '',
		password: '',
		remember: false,
		errors: {}
	})

	async function login() {
		showSpinner.value = true

		await axios.post('/login', form.value).then(async(responseLogin) =>{

			if(responseLogin.data.success) {
				localStorage.setItem('kl_access_token', responseLogin.data.token)
				
				await store.dispatch('getUser').then((response) => {

					if(route.query.redirect_to)
						location.href = '/' + route.query.redirect_to + '?subscription=1'
					else
						location.href= '/'

				}).catch(async (error) => {
					await store.dispatch('logout')
					router.push({path: '/resend-verification-link?email=', query:{email: form.value.email} });
				})
			}else{
				if(responseLogin.data.pw_update_req) {
					await store.dispatch('showToaster', {
                        open: true,
                        type: 'error',
                        message: 'Please Update Your Password'
                    })
					router.push({path: '/reset-password/'+responseLogin.data.pw_token, query:{email: form.value.email, token: responseLogin.data.pw_token}});
				}
				
				form.value.errors = responseLogin.data.errors
			}
			
			
		}).catch((error) =>{
			if(error.response.status === 302 && error.response.data.errors.ban_reason === 'graduated_koc'){
				form.value.errors.email = [error.response.data.errors.login] 
			}else{
				form.value.errors = error.response.data.errors
			}
		})
	
		showSpinner.value = false
	}
</script>